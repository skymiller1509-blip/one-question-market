# One Question Market

One question, one tap: bet YES or NO on whether SOL closes above a set price on Dec 5.

**Test market verified end to end on Solana devnet (18 Nov 2026). Entry market opens 1 Dec.**

**Demo video:** TODO — film after the entry market is created on 1 Dec 2026 (draft script: `VIDEO-SCRIPT.md`).

**Live app:** https://skymiller1509-blip.github.io/one-question-market/
**Repo:** https://github.com/skymiller1509-blip/one-question-market
**Event:** Solana Perps and Prediction Markets hackathon ($101,000, deadline Dec 5, 2026).

One question: "Will SOL close above $X on Dec 5?" One-tap YES/NO trades on
the PREDICT pm-AMM (Solana devnet). A trader with a view on SOL should not
have to learn order books first — this market asks exactly one question and
the answer is one tap.

## Hackathon Requirements Met

Solana Perps and Prediction Markets hackathon ($101,000, deadline 5 Dec 2026). Each requirement, with proof:

- [x] Working app anyone can open — live on GitHub Pages: https://skymiller1509-blip.github.io/one-question-market/
- [x] Public repo — https://github.com/skymiller1509-blip/one-question-market
- [x] Registered on the hackathon page (18 Nov 2026).
- [x] Test market verified end to end on devnet (18 Nov 2026) — create, buy YES, price move and link all worked on a throwaway market. The throwaway is not the entry.
- [ ] Entry market created fresh — build window opens 1 Dec 2026; a check runs 1 Dec 09:00 WAT to create it (strike from the live SOL price, 50 mUSDC seed, 50% start price), wire the PDA into `src/config.ts`, and republish.
- [ ] Demo video (max 3 min) — draft script in `VIDEO-SCRIPT.md`; film only after the entry market exists.
- [ ] Submit on the hackathon page before 5 Dec 2026.

Demo failure-proofing: while no entry market exists the page says so and shows a DEMO-labelled 50/50 layout preview — it never pretends to show live prices. After the market is created the page reads live YES/NO prices from `marketState` and polls every 15 seconds.

## Judging Highlights

- **Innovation:** one question, one tap. A trader with a view on SOL does not have to learn order books first — the whole market is a single YES/NO choice.
- **Technical execution:** built on the PREDICT pm-AMM kit with real `quoteSwap`/`minOutput` quotes (never hand-rolled), Pyth SOL/USD feed for resolution, and a browser burner wallet funded with test mUSDC — devnet only.
- **Impact:** prediction markets are only useful if ordinary traders can use them; this is the one-tap version.
- **Completeness:** the app is live on Pages today with a labelled DEMO preview; the entry market, video and form land 1–5 Dec.

## Try it yourself

Open the live link above. While no entry market exists yet, the page says
so clearly and shows a DEMO-labelled 50/50 layout preview. Once the entry
market is created (1 Dec), the page shows live YES/NO prices and one-tap
buys through a browser burner wallet funded with test mUSDC.

## Tech stack

- Vite + React + TypeScript
- Solana devnet, `@solana/web3.js`, `@anchor-lang/core`
- PREDICT pm-AMM kit (`pm-amm-helpers.ts`), Pyth SOL/USD feed for resolution

## Status

Scaffold only. The entry market is NOT created yet — it is created fresh on 1 Dec 2026 by the scheduled check. With no market, the page says so clearly and shows a DEMO-labelled 50/50 layout preview. No market address is invented anywhere.

## Run

- `npm install`
- `npm run dev` — local dev server
- `npm run build` — type-check + production build into `dist/`
- `npm run preview` — serve the production build locally

## Point the app at the entry market

When the entry market is created (once devnet SOL lands), paste its market
PDA address into `src/config.ts`, field `MARKET_PDA`. That is the only
change needed: the app reads live YES/NO prices from `marketState`, polls
every 15 seconds, and enables one-tap buys through the burner wallet.

The strike $X goes in the market name when the market is created
("Will SOL close above $X on Dec 5?", 50 mUSDC seed, 50% start price),
not in this app.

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

## Still to do before the entry can go live

1. Devnet SOL for the test wallet (faucet reserve empty; ask in the
   hackathon Discord or wait for the hackathon to open).
2. Run the throwaway test market (`node index.cjs` in `../prep/`) to
   verify create, buy YES, price and link end to end.
3. Create the entry market from the builder wallet (strike $X from the
   live SOL price then, duration until the Dec 5 close, 50 mUSDC seed).
4. Paste the entry market PDA into `src/config.ts` `MARKET_PDA`.
5. Create the GitHub repo and deploy this app to GitHub Pages.
6. Demo video (max 3 minutes, pitch video) — draft script in
   `VIDEO-SCRIPT.md`; film only AFTER the entry market is created on
   1 Dec. Then submit on the hackathon page.
