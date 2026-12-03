// Automated market resolver for One Question Market (devnet only).
//
//   node resolve_market.cjs <MARKET_PDA> <STRIKE_USD>
//
//   1. Fetch the market. If already resolved -> print "already-resolved"
//      and exit 0 (idempotent: safe to re-run / re-schedule).
//   2. If the market has not ended yet -> print "not-ended" and exit 0.
//   3. Fetch the SOL/USD price: try the Pyth Hermes API first; if it is
//      unreachable (it 401s from this VM's egress), fall back to CoinGecko
//      and RECORD which source decided it. Never invent a price.
//   4. YES wins iff price > strike ("above" is strict), otherwise NO.
//      The first price read after the close decides the market.
//   5. Call resolveMarket on-chain as the market authority (the test
//      wallet created all three markets). Verify on-chain afterwards.
//   6. Write a JSON record to prep/resolutions/<marketId>.json.
//
// Run with NODE_USE_ENV_PROXY=1. Devnet only; never prints the keypair.
const fs = require("fs");
const path = require("path");
const { Connection, Keypair, PublicKey } = require("@solana/web3.js");
const { AnchorProvider, Wallet } = require("@anchor-lang/core");
const { PmAmmClient } = require("@pm-amm/sdk");

const RPC = process.env.RPC_URL || "https://api.devnet.solana.com";
const PROGRAM_ID = new PublicKey("GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y");
const USDC_MINT = new PublicKey("3WQ8hCqTNwjrh8WzE2XyoZoUrd1miPcwWfMkmFPUMEWZ");
const SOL_USD_FEED = "0xef0d8b6fda2ceba41da15d4095d1da392a0d2f8ed0c6c7bc0f4cfac8c280b56d"; // Pyth SOL/USD
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url, timeoutMs = 12000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

/** SOL/USD price. Tries Pyth Hermes first, falls back to CoinGecko. */
async function fetchSolPrice() {
  try {
    const data = await fetchJson(
      `https://hermes.pyth.network/v2/updates/price/latest?ids[]=${SOL_USD_FEED}`,
    );
    const parsed = data?.parsed?.[0]?.price;
    if (!parsed) throw new Error("no parsed price in Hermes reply");
    const price = Number(parsed.price) * 10 ** Number(parsed.expo);
    if (!Number.isFinite(price) || price <= 0) throw new Error("bad Hermes price");
    return { price, source: "pyth-hermes" };
  } catch (e) {
    console.log(`Hermes unreachable (${e.message}), falling back to CoinGecko`);
  }
  const data = await fetchJson(
    "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd",
  );
  const price = Number(data?.solana?.usd);
  if (!Number.isFinite(price) || price <= 0) throw new Error("bad CoinGecko price");
  return { price, source: "coingecko" };
}

async function main() {
  const [pdaStr, strikeStr] = process.argv.slice(2);
  if (!pdaStr || !strikeStr || Number.isNaN(Number(strikeStr))) {
    console.error("usage: node resolve_market.cjs <MARKET_PDA> <STRIKE_USD>");
    process.exit(2);
  }
  const marketPda = new PublicKey(pdaStr);
  const strike = Number(strikeStr);
  const conn = new Connection(RPC, "confirmed");
  const kp = Keypair.fromSecretKey(
    Uint8Array.from(JSON.parse(fs.readFileSync(path.join(__dirname, "devnet-wallet.json"), "utf8"))),
  );
  const provider = new AnchorProvider(conn, new Wallet(kp), { commitment: "confirmed" });
  const client = PmAmmClient.fromProvider(provider, PROGRAM_ID, USDC_MINT);

  const m = await client.fetchMarket(marketPda);
  if (!m) {
    console.log(JSON.stringify({ status: "no-market", pda: pdaStr }));
    process.exit(0);
  }
  const name = Buffer.from(m.name).toString("utf8").replace(/\0.*$/, "");
  const marketId = m.marketId.toString();
  const endTs = m.endTs.toNumber();
  const record = {
    market: pdaStr,
    marketId,
    name,
    strike,
    authority: m.authority.toBase58(),
    endTs: new Date(endTs * 1000).toISOString(),
    checkedAt: new Date().toISOString(),
  };

  if (m.resolved) {
    record.status = "already-resolved";
    record.winningSide = m.winningSide === 1 ? "yes" : m.winningSide === 2 ? "no" : "unknown";
    console.log(JSON.stringify(record, null, 2));
    return;
  }
  const nowSecs = Math.floor(Date.now() / 1000);
  if (nowSecs < endTs) {
    record.status = "not-ended";
    record.secondsLeft = endTs - nowSecs;
    console.log(JSON.stringify(record, null, 2));
    return;
  }

  const { price, source } = await fetchSolPrice();
  const side = price > strike ? "yes" : "no";
  record.priceSource = source;
  record.priceUsd = price;
  record.priceAt = new Date().toISOString();
  record.decidedSide = side;
  console.log(`price $${price} (${source}) vs strike $${strike} -> ${side.toUpperCase()} wins`);

  let sig = null;
  try {
    sig = await client.send.resolveMarket(marketPda, side);
    console.log("resolveMarket sig:", sig);
  } catch (e) {
    // This VM's websockets are broken: confirmation can time out while the
    // tx actually lands. Never re-send blindly; verify instead.
    sig = e.signature || null;
    console.log(`resolve call threw (${String(e.message).split("\n")[0]}); sig=${sig}; verifying on-chain`);
  }

  // Verify on-chain: poll the market account (and the tx status if we have one).
  let verified = false;
  for (let i = 0; i < 12; i++) {
    await sleep(2500);
    const after = await client.fetchMarket(marketPda);
    if (after && after.resolved) {
      const winner = after.winningSide === 1 ? "yes" : after.winningSide === 2 ? "no" : "unknown";
      record.status = winner === side ? "resolved" : "resolved-WRONG-SIDE";
      record.winningSide = winner;
      record.resolveTx = sig;
      verified = winner === side;
      break;
    }
    if (sig) {
      const st = await conn.getSignatureStatus(sig).catch(() => null);
      if (st?.value?.err) {
        record.status = "tx-failed";
        record.resolveTx = sig;
        record.txError = JSON.stringify(st.value.err);
        break;
      }
    }
  }
  if (!verified && !record.status) record.status = "unverified";
  if (sig) record.resolveTx = sig;

  const dir = path.join(__dirname, "resolutions");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${marketId}.json`), JSON.stringify(record, null, 2));
  console.log(JSON.stringify(record, null, 2));
  if (record.status !== "resolved" && record.status !== "already-resolved") process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
