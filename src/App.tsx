import { useCallback, useEffect, useMemo, useState } from "react";
import { PublicKey } from "@solana/web3.js";
import { getAssociatedTokenAddressSync } from "@solana/spl-token";
import type { MarketAccount } from "@pm-amm/sdk";
import {
  MARKETS,
  PYTH_SOL_USD_FEED,
  TRADE_USDC,
} from "./config";
import { fetchMarkets, marketState, minOutput, quoteSwap } from "./pm-amm-helpers";
import { useBurnerWallet } from "./useBurnerWallet";
import { burstConfetti } from "./confetti";
import {
  chime,
  error as errorSound,
  isEnabled as soundEnabled,
  jingleBells,
  pop,
  setEnabled as setSoundEnabled,
  unlock,
} from "./sounds";

// 1 mUSDC in raw 6-decimal units. send.swap takes raw units.
const RAW_PER_MUSDC = 1_000_000;
const TRADE_RAW = TRADE_USDC * RAW_PER_MUSDC;

const MARKET_PDAS = MARKETS.map((m) => new PublicKey(m.pda));

function countdownText(msLeft: number): string {
  if (msLeft <= 0) return "Closed";
  const totalSecs = Math.floor(msLeft / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
}

/** Turn a raw chain/RPC error into plain words a human can act on. */
function plainError(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  if (/SlippageExceeded|6007/.test(msg))
    return "The price moved while your trade was on its way — tap again, it usually lands the second time.";
  if (/insufficient|InsufficientFunds|Attempt to debit an account but found no record of a prior credit/.test(msg))
    return "Your burner wallet is out of test mUSDC or SOL for fees — tap “New wallet” below to get a fresh one.";
  if (/BlockhashNotFound|blockhash not found/.test(msg))
    return "Devnet was slow and the trade timed out before confirming — nothing was sent twice. Tap again.";
  if (/failed to fetch|NetworkError|network|fetch failed/i.test(msg))
    return "Could not reach devnet right now — check your connection and try again in a few seconds.";
  if (/market is resolved or expired/.test(msg))
    return "This market is closed for trading now — pick one of the other questions.";
  if (/User rejected|rejected the request/i.test(msg))
    return "You closed the wallet popup — nothing was sent. Tap again when ready.";
  return `Trade did not go through: ${msg}`;
}

const isTimeoutError = (e: unknown) =>
  /timed out|timeout|expired|blockhash/i.test(e instanceof Error ? e.message : String(e));

type SolPrice = { price: number; source: "Pyth" | "CoinGecko" } | null;

export default function App() {
  const {
    publicKey,
    client,
    connection,
    balances,
    status,
    error,
    refresh,
    reset,
  } = useBurnerWallet({ storageKey: "oqm-burner" });

  const [now, setNow] = useState(() => Date.now());
  const [selected, setSelected] = useState(0);
  const [markets, setMarkets] = useState<(MarketAccount | null)[]>([null, null, null]);
  const [marketsError, setMarketsError] = useState<string | null>(null);
  const [position, setPosition] = useState<{ yes: number; no: number }>({ yes: 0, no: 0 });
  const [buying, setBuying] = useState<"yes" | "no" | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [tradeMsg, setTradeMsg] = useState<string | null>(null);
  const [tradeOk, setTradeOk] = useState(false);
  const [solPrice, setSolPrice] = useState<SolPrice>(null);
  const [soundOn, setSoundOn] = useState(soundEnabled());
  const [ThreeBg, setThreeBg] = useState<React.ComponentType | null>(null);
  const [copied, setCopied] = useState(false);

  // Copy the burner wallet address (works in every wallet state — the
  // address exists as soon as the keypair is created, long before funding
  // finishes, so it can be handed over to be funded with SOL directly).
  const copyAddress = useCallback(async () => {
    if (!publicKey) return;
    const addr = publicKey.toBase58();
    try {
      await navigator.clipboard.writeText(addr);
    } catch {
      // Fallback for browsers without clipboard permission.
      const ta = document.createElement("textarea");
      ta.value = addr;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [publicKey]);

  // 3D background loads separately: if Three.js fails, the page keeps its
  // Christmas CSS (gradient, snow, glossy cards) and trading still works.
  useEffect(() => {
    let alive = true;
    import("./ThreeBackground")
      .then((m) => {
        if (alive) setThreeBg(() => m.default);
      })
      .catch(() => {
        /* CSS-only Christmas fallback */
      });
    return () => {
      alive = false;
    };
  }, []);

  // Sounds unlock on the first tap anywhere (browsers block audio first).
  useEffect(() => {
    const onTap = () => unlock();
    window.addEventListener("pointerdown", onTap, { once: true });
    return () => window.removeEventListener("pointerdown", onTap);
  }, []);

  const selectedMarket = MARKETS[selected];
  const marketPda = useMemo(() => MARKET_PDAS[selected], [selected]);

  // Countdown ticker.
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Live SOL/USD price: Pyth first, CoinGecko if Pyth is unreachable from
  // this browser. The label always says which source it is — never guessed.
  useEffect(() => {
    let stopped = false;
    const load = async () => {
      try {
        const res = await fetch(
          `https://hermes.pyth.network/v2/updates/price/latest?ids[]=0x${PYTH_SOL_USD_FEED}`,
        );
        if (res.ok) {
          const data = await res.json();
          const p = data?.parsed?.[0]?.price;
          if (p) {
            const price = Number(p.price) * 10 ** Number(p.expo);
            if (Number.isFinite(price) && price > 0) {
              if (!stopped) setSolPrice({ price, source: "Pyth" });
              return;
            }
          }
        }
      } catch {
        /* fall through to CoinGecko */
      }
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd",
        );
        const data = await res.json();
        const price = Number(data?.solana?.usd);
        if (Number.isFinite(price) && price > 0 && !stopped)
          setSolPrice({ price, source: "CoinGecko" });
      } catch {
        /* leave the price blank rather than inventing one */
      }
    };
    void load();
    const id = window.setInterval(() => void load(), 30000);
    return () => {
      stopped = true;
      window.clearInterval(id);
    };
  }, []);

  // Live market state for ALL THREE markets in one RPC call, every 15s.
  // One bad market never kills the page: its card shows its own error.
  useEffect(() => {
    if (!client) return;
    let stopped = false;
    const load = async () => {
      if (document.hidden) return;
      try {
        const list = await fetchMarkets(client, MARKET_PDAS);
        if (!stopped) {
          setMarkets(list);
          setMarketsError(null);
        }
      } catch (e) {
        if (!stopped)
          setMarketsError(e instanceof Error ? e.message : String(e));
      }
    };
    void load();
    const id = window.setInterval(() => void load(), 15000);
    return () => {
      stopped = true;
      window.clearInterval(id);
    };
  }, [client]);

  const market = markets[selected];
  const state = market ? marketState(market) : null;

  // Your YES / NO token balances for the selected market.
  const loadPosition = useCallback(async (): Promise<{ yes: number; no: number }> => {
    if (!marketPda || !client || !publicKey) return { yes: 0, no: 0 };
    const read = async (mint: PublicKey) => {
      const ata = getAssociatedTokenAddressSync(mint, publicKey);
      try {
        const b = await connection.getTokenAccountBalance(ata);
        return Number(b.value.uiAmount ?? 0);
      } catch {
        return 0; // no token account yet
      }
    };
    const [yes, no] = await Promise.all([
      read(client.yesMint(marketPda)),
      read(client.noMint(marketPda)),
    ]);
    const pos = { yes, no };
    setPosition(pos);
    return pos;
  }, [marketPda, client, publicKey, connection]);

  useEffect(() => {
    void loadPosition();
  }, [loadPosition, market]);

  const refreshSelectedMarket = useCallback(async () => {
    if (!client) return;
    try {
      const m = await client.fetchMarket(marketPda);
      setMarkets((prev) => {
        const next = [...prev];
        next[selected] = m;
        return next;
      });
    } catch {
      /* the 15s poll will pick it up */
    }
  }, [client, marketPda, selected]);

  const yesPrice = state ? state.price : null;
  const noPrice = state ? 1 - state.price : null;
  const resolved = state?.resolved ?? false;
  const winner = state?.winner ?? null;
  const expired = state?.expired ?? false;
  const canTrade =
    !!marketPda && !!client && !!market && !resolved && !expired && status === "ready";
  const winningBalance =
    winner === "yes" ? position.yes : winner === "no" ? position.no : 0;

  const buy = async (side: "yes" | "no") => {
    if (!marketPda || !client || !market) return;
    pop();
    const before = position;
    setBuying(side);
    setTradeMsg(null);
    setTradeOk(false);
    try {
      // Quotes come from the kit helpers, never hand-rolled: stored reserves
      // date from lastAccrualTs, so a naive quote over-promises and the swap
      // fails with SlippageExceeded. send.swap takes RAW 6-dp units and
      // creates BOTH the YES and NO token accounts if needed.
      const direction = side === "yes" ? "usdcToYes" : "usdcToNo";
      const quote = quoteSwap(market, direction, TRADE_RAW);
      const minOut = minOutput(quote, 100); // 1% slippage
      const sig = await client.send.swap(marketPda, direction, TRADE_RAW, minOut);
      setTradeOk(true);
      setTradeMsg(
        `You bought ${side.toUpperCase()} with ${TRADE_USDC} mUSDC — jingle bells! Tx: ${sig}`,
      );
      burstConfetti();
      jingleBells();
      await refresh();
      await loadPosition();
      await refreshSelectedMarket();
    } catch (e) {
      // Devnet confirmations time out sometimes while the tx actually
      // lands. Never declare failure on a timeout: check the position.
      if (isTimeoutError(e)) {
        setTradeMsg("Devnet was slow — checking whether your trade landed…");
        try {
          await refresh();
          const after = await loadPosition();
          await refreshSelectedMarket();
          const grew =
            side === "yes" ? after.yes > before.yes : after.no > before.no;
          if (grew) {
            const sig =
              (e as { signature?: string }).signature ?? "confirmed on-chain";
            setTradeOk(true);
            setTradeMsg(
              `Your ${side.toUpperCase()} buy landed — devnet was just slow confirming it. Tx: ${sig}`,
            );
            burstConfetti();
            jingleBells();
          } else {
            errorSound();
            setTradeMsg(plainError(e));
          }
        } catch (e2) {
          errorSound();
          setTradeMsg(plainError(e2));
        }
      } else {
        errorSound();
        setTradeMsg(plainError(e));
      }
    } finally {
      setBuying(null);
    }
  };

  const claim = async () => {
    if (!marketPda || !client) return;
    pop();
    setClaiming(true);
    setTradeMsg(null);
    setTradeOk(false);
    try {
      const sig = await client.send.claimWinnings(marketPda);
      setTradeOk(true);
      setTradeMsg(`Claimed winnings (1 mUSDC per winning token). Tx: ${sig}`);
      burstConfetti();
      jingleBells();
      await refresh();
      await loadPosition();
    } catch (e) {
      errorSound();
      setTradeMsg(plainError(e));
    } finally {
      setClaiming(false);
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) {
      unlock();
      chime();
    }
  };

  const pickMarket = (i: number) => {
    if (i === selected) return;
    setSelected(i);
    setTradeMsg(null);
    setTradeOk(false);
    pop();
  };

  // Falling snow: pure CSS dots, positions fixed per load.
  const flakes = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: (i * 37.7 + 11) % 100,
        delay: -((i * 1.7) % 14),
        duration: 9 + ((i * 2.3) % 9),
        size: 4 + ((i * 3) % 9),
      })),
    [],
  );

  return (
    <div className="page">
      {ThreeBg ? <ThreeBg /> : null}
      <div className="snow" aria-hidden="true">
        {flakes.map((f, i) => (
          <span
            key={i}
            className="flake"
            style={{
              left: `${f.left}%`,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
              width: f.size,
              height: f.size,
            }}
          />
        ))}
      </div>

      <div className="content">
        <div className="topbar">
          <span className="badge">SOLANA DEVNET — TEST MONEY ONLY (mUSDC)</span>
          <button className="sound-toggle" onClick={toggleSound}>
            Sound: {soundOn ? "on" : "off"}
          </button>
        </div>

        <h1>One Question Market</h1>
        <p className="sub">
          Three Christmas questions. One tap each. Built on the PREDICT
          pm-AMM for the Solana Perps and Prediction Markets hackathon.
        </p>

        <div className="price-line card">
          <span className="price-line-label">SOL price right now</span>
          <span className="price-line-value">
            {solPrice ? `$${solPrice.price.toFixed(2)}` : "loading…"}
          </span>
          <span className="muted">
            {solPrice
              ? solPrice.source === "Pyth"
                ? "· live from the Pyth SOL/USD feed — this is the price that decides every market"
                : "· live from CoinGecko (Pyth unreachable from this browser) — the resolver uses the same public price"
              : "· the price that decides every market"}
          </span>
        </div>

        <div className="market-picker">
          {MARKETS.map((m, i) => {
            const st = markets[i] ? marketState(markets[i]!) : null;
            const pct = st ? (st.price * 100).toFixed(0) : "–";
            return (
              <button
                key={m.pda}
                className={`market-card${i === selected ? " selected" : ""}`}
                onClick={() => pickMarket(i)}
              >
                <span className="market-card-tag">
                  {i === 0 ? "Resolves soonest" : m.closeUtc}
                </span>
                <span className="market-card-q">{m.question}</span>
                <span className="market-card-price">
                  YES {pct}% · closes {m.closeUtc}
                </span>
              </button>
            );
          })}
        </div>

        <div className="card question-card">
          <h2>{selectedMarket.question}</h2>
          <p className="muted">Closes {selectedMarket.closeUtc}, 23:59 UTC</p>
          <div className="countdown">{countdownText(selectedMarket.closeTimeMs - now)}</div>
          <p className="muted">until the close</p>
        </div>

        <div className="card rule">
          <h2>How this resolves — read before you trade</h2>
          <p>
            When the clock hits zero, this market resolves itself from the
            SOL/USD price — nobody presses anything. The first price read
            after the close decides it: above ${selectedMarket.strike}, YES
            wins; at or below ${selectedMarket.strike}, NO wins.
          </p>
          <p>
            Winners claim 1 mUSDC per winning token. There is no dispute
            window yet — that is an honest limit. Swap fee: 2% on the mUSDC
            leg. YES to NO swaps are free.
          </p>
        </div>

        <div className="card">
          <h2>Your burner wallet</h2>
          {publicKey ? (
            <>
              <p className="mono">{publicKey.toBase58()}</p>
              <button className="small-btn" onClick={copyAddress}>
                {copied ? "Copied!" : "Copy wallet address"}
              </button>
            </>
          ) : (
            <p>Creating your wallet…</p>
          )}
          {status === "loading" || status === "funding" ? (
            <>
              <p>Setting up your one-tap wallet…</p>
              <p className="muted">
                Copy the address above and send it to be funded with SOL for
                fees — the faucet is out of SOL right now.
              </p>
            </>
          ) : status === "error" ? (
            <>
              <p>
                Wallet could not be funded: {error ?? "unknown error"}. Try a
                fresh wallet, or come back once the hackathon faucet is
                refilled.
              </p>
              <p className="muted">
                Or copy the address above and send it to be funded with SOL
                directly — that works even when the faucet is dry.
              </p>
              <button className="small-btn" onClick={() => reset()}>
                New wallet
              </button>
            </>
          ) : (
            <>
              <p>
                Balance: {balances?.usdc ?? 0} mUSDC · {balances?.sol ?? 0} SOL
              </p>
              <p className="muted">
                A fresh wallet is created in this browser and funded with test
                mUSDC. No extension, no sign-in, no real money.
              </p>
              <button className="small-btn" onClick={() => reset()}>
                New wallet
              </button>
            </>
          )}
        </div>

        <div className="card trade-card">
          <h2>Trade — one tap</h2>
          {marketsError ? (
            <p>Could not load the markets: {plainError(marketsError)}</p>
          ) : !market || !state || yesPrice === null || noPrice === null ? (
            <p>Loading live prices…</p>
          ) : (
            <>
              <div className="prices">
                <div className="price yes">
                  <div className="label">YES</div>
                  <div className="value">{(yesPrice * 100).toFixed(1)}%</div>
                </div>
                <div className="price no">
                  <div className="label">NO</div>
                  <div className="value">{(noPrice * 100).toFixed(1)}%</div>
                </div>
              </div>
              {resolved ? (
                <p>
                  Resolved: <strong>{winner?.toUpperCase() ?? "?"}</strong> won.
                </p>
              ) : expired ? (
                <p>
                  Trading is closed. The market resolves itself from the
                  SOL/USD price — check back and claim if you won.
                </p>
              ) : (
                <div className="buttons">
                  <button
                    className="yes fun-btn"
                    disabled={!canTrade || buying !== null}
                    onClick={() => void buy("yes")}
                  >
                    <span className="btn-emoji" aria-hidden="true">YES</span>
                    <span className="btn-sub">
                      {buying === "yes" ? "Buying…" : `Buy YES — ${TRADE_USDC} mUSDC`}
                    </span>
                  </button>
                  <button
                    className="no fun-btn"
                    disabled={!canTrade || buying !== null}
                    onClick={() => void buy("no")}
                  >
                    <span className="btn-emoji" aria-hidden="true">NO</span>
                    <span className="btn-sub">
                      {buying === "no" ? "Buying…" : `Buy NO — ${TRADE_USDC} mUSDC`}
                    </span>
                  </button>
                </div>
              )}
              {buying && (
                <p className="status-line">
                  Buying {buying.toUpperCase()}… waiting for devnet, usually a
                  few seconds. Do not tap again — if it is slow, we check
                  whether it landed instead of sending it twice.
                </p>
              )}
              <p>
                Your position: {position.yes.toFixed(2)} YES ·{" "}
                {position.no.toFixed(2)} NO
              </p>
              {resolved && winner && winningBalance > 0 && (
                <button
                  className="claim fun-btn"
                  disabled={claiming}
                  onClick={() => void claim()}
                >
                  {claiming
                    ? "Claiming…"
                    : `Claim ${winningBalance.toFixed(2)} mUSDC winnings`}
                </button>
              )}
              {tradeMsg && (
                <p className={`msg${tradeOk ? " ok" : ""}`}>{tradeMsg}</p>
              )}
            </>
          )}
        </div>

        <footer>
          Program:{" "}
          <span className="mono">
            GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y
          </span>
          <br />
          Devnet only. The same program runs on mainnet with real money — this
          app never touches mainnet.
          <br />
          <span className="version">v2 · christmas · 3 markets · auto-resolve</span>
        </footer>
      </div>
    </div>
  );
}
