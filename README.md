# One Question Market

Three Christmas questions, one tap each: bet YES or NO on whether SOL closes above a set price.

**Live app:** https://skymiller1509-blip.github.io/one-question-market/
**Repo:** https://github.com/skymiller1509-blip/one-question-market
**Event:** Solana Perps and Prediction Markets hackathon ($51,000, submissions close Dec 8, 2026).

One question, one tap. A trader with a view on SOL should not have to learn order books first — each market asks exactly one question and the answer is one tap. The page is a Christmas night scene: 3D gift boxes and gold coins drifting behind the content, falling snow, big juicy YES/NO buttons, a Jingle Bells chime and confetti when a trade lands, and a mute toggle.

## The three live markets

All on Solana devnet, 50 mUSDC seed each, 50% start price, created from the builder wallet:

| Question | Strike | Closes | PDA | Market ID |
|---|---|---|---|---|
| Will SOL close above $75 on Dec 5? | $75 | 2026-12-05 23:59 UTC | `Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa` | 151994979752360 |
| Will SOL close above $80 on Dec 12? | $80 | 2026-12-12 23:59 UTC | `H7WNeJ8vnjMzfNBKmdp72W8DkqKkuoXf6p8z17kbf5tU` | 90313362388721 |
| Will SOL close above $70 on Dec 12? | $70 | 2026-12-12 23:59 UTC | `Dz66LqBXzBSK8uPbk4V1BToVerpEga2fqyNAJN2eAdsq` | 136525413948442 |

Trade them: https://pm-amm-devnet.vercel.app/market/151994979752360 (and the other two IDs the same way). The Dec 5 market resolves soonest and is the default on the page; the Dec 12 markets stay open for trading through judging.

**Demo video:** TODO — film now that the three markets exist (draft script: `VIDEO-SCRIPT.md`).

## Hackathon Requirements Met

Solana Perps and Prediction Markets hackathon ($51,000, submissions close 8 Dec 2026). Each requirement, with proof:

- [x] Working app anyone can open — live on GitHub Pages: https://skymiller1509-blip.github.io/one-question-market/
- [x] Public repo — https://github.com/skymiller1509-blip/one-question-market
- [x] Registered on the hackathon page (18 Nov 2026).
- [x] Test market verified end to end on devnet (18 Nov 2026) — create, buy YES, price move and link all worked on a throwaway market. The throwaway is not the entry.
- [x] Entry market created fresh 1 Dec 2026 ~14:07 UTC (window went LIVE that day) — "Will SOL close above $75 on Dec 5?", strike $75 from the live SOL price ($73.15, CoinGecko), 50 mUSDC seed, 50% start price, ends 2026-12-05T23:59:00Z. Market PDA `Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa`, market ID 151994979752360. Create tx `4XRAVsM3Do4yrnroVapDDMsX3f8c8TkkL71AFuYAWe7pVQPWURsYGxYRc1mMhXpj5QVXAvfTVxSjLfwT34GD5C9f` (finalized, slot 528329983). Wired into `src/config.ts` and republished the same day.
- [x] Two more markets created 3 Dec 2026 — "$80 on Dec 12" (PDA `H7WNeJ8vnjMzfNBKmdp72W8DkqKkuoXf6p8z17kbf5tU`, create tx `5tRAgaCngTLqFrQSrKjMfiki7LBNEpQ7KfjT8jVtJ5UjkuDhvJFHWpjYotp3w2heyTT5kbaNAGYei4xu7SgqTtYi`) and "$70 on Dec 12" (PDA `Dz66LqBXzBSK8uPbk4V1BToVerpEga2fqyNAJN2eAdsq`, create tx `4E7DwtXpGwmic4fgeSiLQthyEQgs6YE365v9pbZNBmeyCxC18R3ab3RJSPiPn7hezw975b3HNDYyvoFkdQkoMtAp`). Same 50 mUSDC seed, 50% start price.
- [x] Trades proved end to end 3 Dec 2026 on the Dec 5 market — YES buy 5 mUSDC received 9.4181 YES (tx `2BqzRoYdtu9G5CUwPumQto2e9FyZDezs5F4c1Jc3Mr8zqz4AqZJs7xTjbNaJv41UqEp45AqUZoJ1EtXj7GvV8eTw`), NO buy 5 mUSDC received 10.1794 NO (tx `4AgXxnGghMtYAHgzH1L3AN1jA1RjTej2GQkSb3NxZHSLajwNc3cXYWRMrjkEJdUJewGyRxUUvdacGXHbzpdMEhwW`). YES price moved 50.00% → 49.67%.
- [x] Automated resolution — `scripts/resolve_market.cjs` resolves any ended market from the SOL/USD price with no human pressing anything (see below). Tested for real on the throwaway market 3 Dec 2026: resolved NO (SOL $65.88 < $75 strike), tx `31xcvLL4DjBPJVfozvTaJZouyKLvBDWfKF1L4gx7vE1r2mqKhafT8vhLckesxhtszJsoBwpatDtc7Z23B1Dmt9S6`, and a re-run correctly skips it as already resolved.
- [ ] Demo video (max 3 min) — draft script in `VIDEO-SCRIPT.md`; film now that the three markets exist.
- [ ] Submit on the hackathon page before 8 Dec 2026 4:00pm ET.

Demo failure-proofing: the page reads live YES/NO prices for all three markets in one RPC call and polls every 15 seconds. If one market fails to load, its card shows its own error and the other two keep working. Every button handler catches errors and shows the real reason in plain words — a slow devnet confirmation is checked on-chain instead of declared failed, so a trade is never sent twice.

## Judging Highlights

- **Innovation:** one question, one tap — times three. A trader with a view on SOL does not have to learn order books first; the whole market is a single YES/NO choice, and the page asks three live questions instead of one.
- **Technical execution:** built on the PREDICT pm-AMM kit with real `quoteSwap`/`minOutput` quotes (never hand-rolled), the live Pyth SOL/USD price on the page, an automated resolver that closes markets itself from the price, and a browser burner wallet funded with test mUSDC — devnet only.
- **Impact:** prediction markets are only useful if ordinary traders can use them; this is the one-tap version, and it resolves itself so nobody has to babysit it.
- **Completeness:** the app is live on Pages today with three markets wired in; the video and form land 1–8 Dec.

## How resolution works (automated, nobody presses anything)

When a market's clock hits zero, `scripts/resolve_market.cjs` runs on a schedule and resolves it on-chain:

1. It fetches the market. If already resolved, it stops (idempotent — safe to re-run).
2. If the market has not ended yet, it stops.
3. It reads the SOL/USD price — the Pyth Hermes API first; if Hermes is unreachable from the server (it returns 401 from this server's network), it falls back to CoinGecko and records which source decided it. The price read is never invented.
4. YES wins iff the price is above the strike ("above" is strict), otherwise NO wins. The first price read after the close decides the market.
5. It calls `resolveMarket` on-chain as the market authority (the wallet that created the markets) and verifies the resolved state and winning side on-chain afterwards. A JSON record is written per market.

Schedule: the Dec 5 market is resolved shortly after 2026-12-05 23:59 UTC; the Dec 12 markets shortly after 2026-12-12 23:59 UTC. Winners claim 1 mUSDC per winning token in the app.

## Try it yourself

Open the live link above. The three markets are live: pick a question, see live YES/NO prices and one-tap buys through a browser burner wallet funded with test mUSDC. Tap YES or NO and you get confetti, a Jingle Bells chime and a 3D scene behind it all — mute it with the Sound toggle if you like quiet.

## Tech stack

- Vite + React + TypeScript
- Solana devnet, `@solana/web3.js`, `@anchor-lang/core`
- PREDICT pm-AMM kit (`pm-amm-helpers.ts`), Pyth SOL/USD feed for the live price line and resolution
- Three.js for the floating gift boxes, gold coins and snow (lazy-loaded; if it fails, the page keeps its Christmas CSS and trading still works)
- Web Audio API for all sounds (synthesized, no audio files)

## Honest limits

- Devnet only, test mUSDC, no real money, no real users or volume.
- Resolution is automated, but there is no dispute window yet: the first price read after the close decides the market, and that is final.
- The server-side resolver reads the Pyth price from Hermes when it can; Hermes returns 401 from this server's network, so the resolver falls back to CoinGecko and logs the source in the resolution record. The app shows the Pyth price live in the browser when Hermes is reachable there, and labels the CoinGecko fallback when it is not.
- The pm-AMM faucet currently pays test mUSDC but no SOL (seen 3 Dec 2026: 1000 mUSDC, 0 SOL, "solSkipped: reserve"), so a brand-new burner wallet may have no SOL for fees. The app falls back to a standard devnet SOL airdrop, and if that also fails it says so plainly instead of letting the first trade fail.
- The three markets are the whole product: one question each, no order book, no charts.

## Status

Live. Three markets created 1–3 Dec 2026, the app reads live YES/NO prices from all three, trades proved on-chain 3 Dec 2026, and the resolver proved itself on the throwaway market the same day. No market address, price or transaction is invented anywhere.

## Run

- `npm install`
- `npm run dev` — local dev server
- `npm run build` — type-check + production build into `dist/` (copy `dist/` into `docs/` for GitHub Pages)
- `npm run preview` — serve the production build locally

## Point the app at the markets

The markets live in `src/config.ts`, field `MARKETS` (question, strike, close, PDA, market ID, create tx). The app reads live YES/NO prices from `marketState`, polls every 15 seconds, and enables one-tap buys through the burner wallet.

The strike goes in the market name when the market is created ("Will SOL close above $X on Dec 5?", 50 mUSDC seed, 50% start price), not in this app.

## How it works

- `src/burner.ts`, `src/useBurnerWallet.ts`, `src/pm-amm-helpers.ts` are
  the pm-AMM kit files, copied unchanged from `../prep/`.
- Each visitor gets a browser burner wallet (localStorage), funded with
  test mUSDC from the pm-AMM faucet. Devnet only.
- Buy buttons use `client.send.swap` with quotes from
  `pm-amm-helpers.ts` `quoteSwap` / `minOutput` — never hand-rolled
  (stored reserves date from `lastAccrualTs`; naive quotes fail with
  SlippageExceeded). Swaps take raw 6-dp units; `send.swap` creates both
  the YES and NO token accounts.
- `src/polyfills.ts` sets `Buffer` and is imported first in `main.tsx`;
  `App` is dynamically imported after it. `@anchor-lang/core` is CommonJS
  and is pre-bundled by Vite (see `vite.config.ts`).
- Exactly one copy of `@solana/web3.js` is installed; check with
  `find node_modules -name "web3.js" -maxdepth 4 -type d` after install.
- `scripts/resolve_market.cjs` resolves ended markets from the SOL/USD
  price (see "How resolution works" above). It runs from the builder
  wallet, which is the authority on all three markets.
- `src/sounds.ts` synthesizes every sound with the Web Audio API (no
  audio files). Sounds start only after a tap; the mute toggle persists.
- `src/ThreeBackground.tsx` renders the 3D Christmas scene. It is
  dynamically imported so a Three.js failure can never break trading.

## Still to do before the entry can go live

1. Demo video (max 3 minutes, pitch video) — draft script in
   `VIDEO-SCRIPT.md`; film now that the three markets exist. Then submit
   on the hackathon page before 8 Dec 2026 4:00pm ET.
