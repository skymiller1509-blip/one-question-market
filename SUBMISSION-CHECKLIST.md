# One Question Market — submission checklist

Solana Perps and Prediction Markets hackathon (**$51,000** pool — corrected 1 Dec, not $101,000; submissions close **Tue 8 Dec 2026, 4:00pm ET / 21:00 UTC**).

## Status

- [x] App built (three questions, live YES/NO prices, one-tap YES/NO buys, position, countdown, resolution rule)
- [x] GitHub Pages live: https://skymiller1509-blip.github.io/one-question-market/
- [x] Repo public: https://github.com/skymiller1509-blip/one-question-market
- [x] Registered on the hackathon page (Eddie's word, 18 Nov 2026)
- [x] **Entry market created 1 Dec 2026:** "Will SOL close above $75 on Dec 5?" — PDA `Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa`, Market ID `151994979752360`, create tx `4XRAVsM3Do4yrnroVapDDMsX3f8c8TkkL71AFuYAWe7pVQPWURsYGxYRc1mMhXpj5QVXAvfTVxSjLfwT34GD5C9f`, PDA wired into `src/config.ts` (verified 2 Dec)
- [x] **$X fix done 2 Dec:** resolution box now reads "above **$75**" (`src/App.tsx` line 185), rebuilt and republished the same day
- [x] **Two more markets created 3 Dec 2026:** "$80 on Dec 12" (PDA `H7WNeJ8vnjMzfNBKmdp72W8DkqKkuoXf6p8z17kbf5tU`, ID `90313362388721`) and "$70 on Dec 12" (PDA `Dz66LqBXzBSK8uPbk4V1BToVerpEga2fqyNAJN2eAdsq`, ID `136525413948442`). All three in `src/config.ts` `MARKETS`.
- [x] Christmas rebuild published 3 Dec 2026 (v2):** 3D gift boxes/coins/snow (Three.js, lazy-loaded), falling snow, fun YES/NO buttons, Jingle Bells chime + confetti on trade, mute toggle, live Pyth SOL/USD price on the page (CoinGecko labelled fallback), robust plain-words error handling on every button. Funding hardened the same day: the pm-AMM faucet currently pays mUSDC but no SOL, so the app falls back to a devnet SOL airdrop and says plainly if a wallet has no SOL for fees instead of hanging.
- [x] **Trades proved end to end 3 Dec 2026** on the Dec 5 market: YES buy 5 mUSDC → 9.4181 YES (tx `2BqzRoYdtu9G5CUwPumQto2e9FyZDezs5F4c1Jc3Mr8zqz4AqZJs7xTjbNaJv41UqEp45AqUZoJ1EtXj7GvV8eTw`); NO buy 5 mUSDC → 10.1794 NO (tx `4AgXxnGghMtYAHgzH1L3AN1jA1RjTej2GQkSb3NxZHSLajwNc3cXYWRMrjkEJdUJewGyRxUUvdacGXHbzpdMEhwW`). YES price moved 50.00% → 49.67%.
- [x] **Automated resolver built + proved 3 Dec 2026** (`scripts/resolve_market.cjs`): throwaway market resolved NO at SOL $65.88 < $75 (tx `31xcvLL4DjBPJVfozvTaJZouyKLvBDWfKF1L4gx7vE1r2mqKhafT8vhLckesxhtszJsoBwpatDtc7Z23B1Dmt9S6`); re-run correctly skips as already resolved. Scheduled: Dec 5 market shortly after 2026-12-05 23:59 UTC; Dec 12 markets shortly after 2026-12-12 23:59 UTC.
- [ ] Demo video (max 3 min pitch video) — script in `VIDEO-SCRIPT.md`, updated 3 Dec with the three markets, Christmas look/sounds and auto-resolve; film now
- [ ] Submit on the hackathon page before 8 Dec 2026, 4:00pm ET

## Before 1 Dec — Mabel's steps

- [x] App scaffold built and deployed to Pages (shows DEMO-labelled preview while no market exists)
- [ ] Nothing else can move until the build window opens — do not create the entry market early

## On 1 Dec — Mabel's steps (check runs 09:00 WAT)

- [x] Create the entry market fresh from the builder wallet: name "Will SOL
      close above $75 on Dec 5?", strike $75 from the live SOL price that day,
      duration until the Dec 5 close, 50 mUSDC seed, initialPriceBps 5000 — done 1 Dec
- [ ] Paste the entry market PDA into `src/config.ts` `MARKET_PDA`
- [ ] Verify live YES/NO prices show on the deployed page
- [ ] Verify one test YES buy and one test NO buy end to end
- [ ] Rebuild and republish to GitHub Pages

## After the market is live — Eddie's steps

- [ ] Film the demo video from `VIDEO-SCRIPT.md` (phone, landscape, captions, sound ON for the chime)
- [ ] Upload the video to YouTube (unlisted is fine)
- [ ] Submit on the hackathon page with the live app link, repo link and video link, before 8 Dec 2026, 4:00pm ET

## Submission needs (from the kit / plan)

- Working app anyone can open and use (deployed URL on devnet, burner
  wallets so the jury trades in one tap) — done, three live markets
- Public repo — done
- Pitch video, max 3 minutes — todo, after 1 Dec
- Registration on the hackathon page — done (Eddie's word)

## Honest limits (say these in the submission, do not hide them)

- Three entry markets live since 1–3 Dec (see Status above); the old DEMO-labelled 50/50 preview is gone.
- Devnet only, test mUSDC, no real money.
- Resolution is automated: a scheduled script resolves each market from the SOL/USD price after its close; the first price read after the close decides it. There is no dispute window yet.
- The resolver reads the Pyth price from Hermes when it can; Hermes returns 401 from the server's network, so the resolver falls back to CoinGecko and logs the source. The app shows the Pyth price live in the browser when Hermes is reachable there, and labels the CoinGecko fallback when it is not.
- A throwaway test market was verified end to end on 18 Nov 2026; the entry markets were created fresh 1–3 Dec.
- No market address or price is invented anywhere.

## Payout / KYC

- Prize details as corrected 1 Dec: $51,000 total. No payout
  route or KYC step verified yet — check the hackathon page before
  submitting and record it here.
