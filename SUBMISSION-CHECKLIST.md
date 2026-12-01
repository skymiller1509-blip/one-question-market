# One Question Market — submission checklist

Solana Perps and Prediction Markets hackathon ($101,000, deadline **5 Dec 2026**).

## Status

- [x] App built (one question, live YES/NO prices, one-tap YES/NO buys, position, countdown, resolution rule)
- [x] GitHub Pages live: https://skymiller1509-blip.github.io/one-question-market/
- [x] Repo public: https://github.com/skymiller1509-blip/one-question-market
- [x] Registered on the hackathon page (Eddie's word, 18 Nov 2026)
- [ ] **Entry market NOT created yet** — build window opens **1 Dec 2026**; a check runs 1 Dec 09:00 WAT to create it fresh
- [ ] Demo video (max 3 min pitch video) — draft script in `VIDEO-SCRIPT.md`; **film only after the entry market exists**
- [ ] Submit on the hackathon page before 5 Dec 2026

## Before 1 Dec — Mabel's steps

- [x] App scaffold built and deployed to Pages (shows DEMO-labelled preview while no market exists)
- [ ] Nothing else can move until the build window opens — do not create the entry market early

## On 1 Dec — Mabel's steps (check runs 09:00 WAT)

- [ ] Create the entry market fresh from the builder wallet: name "Will SOL
      close above $X on Dec 5?", strike $X from the live SOL price that day,
      duration until the Dec 5 close, 50 mUSDC seed, initialPriceBps 5000
- [ ] Paste the entry market PDA into `src/config.ts` `MARKET_PDA`
- [ ] Verify live YES/NO prices show on the deployed page
- [ ] Verify one test YES buy and one test NO buy end to end
- [ ] Rebuild and republish to GitHub Pages

## After the market is live — Eddie's steps

- [ ] Film the demo video from `VIDEO-SCRIPT.md` (phone, landscape, captions)
- [ ] Upload the video to YouTube (unlisted is fine)
- [ ] Submit on the hackathon page with the live app link, repo link and video link, before 5 Dec 2026

## Submission needs (from the kit / plan)

- Working app anyone can open and use (deployed URL on devnet, burner
  wallets so the jury trades in one tap) — done, pending the entry market
- Public repo — done
- Pitch video, max 3 minutes — todo, after 1 Dec
- Registration on the hackathon page — done (Eddie's word)

## Honest limits (say these in the submission, do not hide them)

- The entry market does not exist yet; the page shows a DEMO-labelled
  50/50 preview until 1 Dec.
- Devnet only, test mUSDC, no real money.
- A throwaway test market was verified end to end on 18 Nov 2026; the
  entry market still has to be created fresh.
- No market address or price is invented anywhere.

## Payout / KYC

- Prize details as listed on the hackathon page ($101,000 total). No payout
  route or KYC step verified yet — check the hackathon page before
  submitting and record it here.
