# One Question Market — submission checklist

Solana Perps and Prediction Markets hackathon (**$51,000** pool — corrected 1 Dec, not $101,000; submissions close **Tue 8 Dec 2026, 4:00pm ET / 21:00 UTC**).

## Status

- [x] App built (one question, live YES/NO prices, one-tap YES/NO buys, position, countdown, resolution rule)
- [x] GitHub Pages live: https://skymiller1509-blip.github.io/one-question-market/
- [x] Repo public: https://github.com/skymiller1509-blip/one-question-market
- [x] Registered on the hackathon page (Eddie's word, 18 Nov 2026)
- [x] **Entry market created 1 Dec 2026:** "Will SOL close above $75 on Dec 5?" — PDA `Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa`, Market ID `151994979752360`, create tx `4XRAVsM3Do4yrnroVapDDMsX3f8c8TkkL71AFuYAWe7pVQPWURsYGxYRc1mMhXpj5QVXAvfTVxSjLfwT34GD5C9f`, PDA wired into `src/config.ts` (verified 2 Dec)
- [x] **$X fix done 2 Dec:** resolution box now reads "above $75" (`src/App.tsx` line 185), rebuilt and republished the same day
- [ ] Demo video (max 3 min pitch video) — script in `VIDEO-SCRIPT.md`, updated 2 Dec with the real market; film after the $X fix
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

- [ ] Film the demo video from `VIDEO-SCRIPT.md` (phone, landscape, captions) — after the $X → $75 fix
- [ ] Upload the video to YouTube (unlisted is fine)
- [ ] Submit on the hackathon page with the live app link, repo link and video link, before 8 Dec 2026, 4:00pm ET

## Submission needs (from the kit / plan)

- Working app anyone can open and use (deployed URL on devnet, burner
  wallets so the jury trades in one tap) — done, pending the entry market
- Public repo — done
- Pitch video, max 3 minutes — todo, after 1 Dec
- Registration on the hackathon page — done (Eddie's word)

## Honest limits (say these in the submission, do not hide them)

- Entry market is live since 1 Dec (see Status above); the old DEMO-labelled 50/50 preview is gone.
- Devnet only, test mUSDC, no real money.
- Resolution is manual: the creator reads the Pyth SOL/USD feed at the Dec 5 close and resolves on-chain; winners then claim 1 mUSDC per winning token. No oracle, no dispute window yet.
- A throwaway test market was verified end to end on 18 Nov 2026; the
  entry market still has to be created fresh.
- No market address or price is invented anywhere.

## Payout / KYC

- Prize details as corrected 1 Dec: $51,000 total. No payout
  route or KYC step verified yet — check the hackathon page before
  submitting and record it here.
