# One Question Market — demo video script (READY TO FILM — updated 2 Dec 2026)

> **READY.** The entry market was created **1 Dec 2026** and is wired into
> the app (`src/config.ts` `MARKET_PDA`).
>
> - Question: **"Will SOL close above $75 on Dec 5?"** (SOL was $73.15 at creation)
> - Market PDA: `Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa`
> - Market ID: `151994979752360`
> - Market link: https://pm-amm-devnet.vercel.app/market/151994979752360
> - Live app: https://skymiller1509-blip.github.io/one-question-market/
> - Closes Dec 5, 23:59 UTC. Trade size 5 mUSDC per tap. Winners claim 1 mUSDC per winning token.
>
> **$X fix done 2 Dec:** the "How this resolves" box now reads
> "above **$75**" on the live page — rebuilt and republished, so the
> video never shows $X on screen.

**Length:** max 3 minutes (pitch video limit). Target 2 minutes 30 seconds.
**Format:** phone screen recording, landscape, captions on. Read aloud in
plain words, at a steady pace. Narrate what is happening, not the labels
on screen.

## The one sentence a judge should repeat

"One question, one tap: bet YES or NO on whether SOL closes above a set
price on Dec 5."

## Hook options (pick ONE, say it aloud, keep the clearest)

1. "Will SOL close above this price on December 5th? I built a market where you answer with one tap."
2. "One question. Two buttons. Real money on the answer." (on screen: the live YES/NO prices)
3. "Most prediction markets drown you in charts. This one asks a single question."

## Shot-by-shot script

### 0:00–0:05 — HOOK (sound off must still work)

- **On screen (large text, bottom third):** "ONE QUESTION. ONE TAP. YES OR NO."
- **Show:** the live app, already open, with the question and the two live
  prices visible. No logo, no greeting, no loading screen.
- **Say:** "Will SOL close above $75
  on December 5th? This is One Question Market."

### 0:05–0:20 — PROBLEM, one sentence, one named user

- **On screen:** the question on the app, then the countdown to the Dec 5 close.
- **Say:** "A Solana trader — say, Ada — has a view on where SOL ends the
  week, but every prediction market she opens asks her to learn order
  books, liquidity pools and charts first. She just wants to answer one
  question."
- **Say:** "So this market asks exactly one question, and the answer is
  one tap."

### 0:20–1:50 — THE ONE LIVE FLOW (film this on the real entry market)

1. **Show the live prices.** "These are the live YES and NO prices from
   the market on Solana devnet. They move as people trade."
2. **Tap BUY YES.** "One tap buys YES. No order book, no chart. The app
   gives you a burner wallet in the browser and funds it with test mUSDC,
   so a judge can trade in one tap too."
3. **Show your position.** "There is my position. If SOL closes above
   $75 on Dec 5, YES pays out. If not, NO does."
4. **Show the resolution rule on the page.** "The rule is written on the
   page before you trade: the market resolves on the Pyth SOL/USD price
   at the close, and winners claim 1 mUSDC each."
5. **Show the countdown.** "Trading closes at the end of Dec 5."

> If the live trade stalls on filming day, do NOT keep pressing the
> button on camera. Cut to the position screen you already recorded, and
> say so plainly: "the trade went through on the earlier take."

### 1:50–2:20 — HOW IT WORKS (30 seconds)

- **Say:** "Underneath, it runs on the PREDICT pm-AMM on Solana devnet.
  The hard part was the pricing: the AMM stores reserves from the last
  accrual time, so a naive quote fails with a slippage error. The app
  uses the pm-AMM kit's own quote function, never a hand-rolled one."
- **Say:** "The strike price goes in the market name when the market is
  created, and the app reads live prices from the market state every
  15 seconds."

### 2:20–2:30 — WHAT'S NEXT

- **Say:** "Next, the same one-question format for any yes-or-no event —
  one question per market, same one-tap trade. Built with the PREDICT
  pm-AMM on Solana."
- **On screen (end card):** app link + repo link.

## Recording notes (phone)

- Android screen recorder: swipe down twice, tap Screen record,
  microphone ON, wait for the countdown.
- **Do Not Disturb ON first** — no notification mid-take.
- Landscape, browser zoom 100–125%, full screen, bookmarks bar hidden,
  extra tabs closed.
- Record one long take (~90 seconds of the live flow), then trim in
  CapCut: a judge cut at 60–75 seconds and a social cut at 25–35 seconds
  from the same footage.
- Add captions — the video may be watched without sound.
- Never show a real private key or seed phrase on screen. Devnet only.

## Before filming — checklist

- [x] Entry market created (1 Dec 2026, "Will SOL close above $75 on Dec 5?")
- [x] Market PDA pasted into `src/config.ts` `MARKET_PDA` (verified 2 Dec)
- [x] **$X placeholder fixed 2 Dec:** resolution box now reads "$75" on the live page
- [ ] Live YES/NO prices visible on the deployed page — **not re-checked 2 Dec:** a plain page fetch returned no readable content (JS app), which proves nothing either way. Check on the phone on filming day.
- [ ] One test YES buy and one test NO buy work end to end
- [ ] Strike price and resolution rule visible on the page
- [ ] 60-second insurance capture of the flow working, saved separately
