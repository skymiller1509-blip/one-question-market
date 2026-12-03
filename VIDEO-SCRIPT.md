# One Question Market — demo video script (READY TO FILM — updated 3 Dec 2026)

> **READY.** Three markets are live on-chain and wired into the app
> (`src/config.ts` `MARKETS`). The page is a Christmas night scene:
> 3D gift boxes and gold coins drifting, falling snow, big juicy YES/NO
> buttons, a Jingle Bells chime and confetti when a trade lands.
>
> - Market 1: **"Will SOL close above $75 on Dec 5?"** (SOL was $73.15 at creation) — PDA `Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa`, ID `151994979752360`, closes Dec 5, 23:59 UTC. **Default on the page — resolves soonest.**
> - Market 2: **"Will SOL close above $80 on Dec 12?"** — PDA `H7WNeJ8vnjMzfNBKmdp72W8DkqKkuoXf6p8z17kbf5tU`, ID `90313362388721`, closes Dec 12, 23:59 UTC.
> - Market 3: **"Will SOL close above $70 on Dec 12?"** — PDA `Dz66LqBXzBSK8uPbk4V1BToVerpEga2fqyNAJN2eAdsq`, ID `136525413948442`, closes Dec 12, 23:59 UTC.
> - Live app: https://skymiller1509-blip.github.io/one-question-market/
> - Trade size 5 mUSDC per tap. Winners claim 1 mUSDC per winning token.
> - Trades proved on-chain 3 Dec 2026: YES buy received 9.4181 YES, NO buy received 10.1794 NO on the Dec 5 market.
>
> **Live SOL price is on the page** (Pyth SOL/USD feed, CoinGecko
> labelled if Pyth is unreachable from the browser). **Resolution is
> automatic**: when a clock hits zero the market resolves itself from
> the SOL/USD price — nobody presses anything. The resolver proved
> itself on the throwaway test market 3 Dec 2026 (resolved NO, SOL
> $65.88 < $75).

**Length:** max 3 minutes (pitch video limit). Target 2 minutes 30 seconds.
**Format:** phone screen recording, landscape, captions on. Read aloud in
plain words, at a steady pace. Narrate what is happening, not the labels
on screen. **Leave the sound ON** — the Jingle Bells chime and the pop
when you tap are part of the demo.

## The one sentence a judge should repeat

"Three Christmas questions, one tap each: bet YES or NO on where SOL closes."

## Hook options (pick ONE, say it aloud, keep the clearest)

1. "Will SOL close above $75 on December 5th? I built a market where you answer with one tap — and there are three questions, not one."
2. "Three questions. Two buttons each. Real markets, real prices — and when the clock hits zero, they resolve themselves." (on screen: the three market cards)
3. "Most prediction markets drown you in charts. This one asks a single question — three times, with Christmas lights on."

## Shot-by-shot script

### 0:00–0:05 — HOOK (sound off must still work)

- **On screen (large text, bottom third):** "THREE QUESTIONS. ONE TAP. YES OR NO."
- **Show:** the live app, already open, with the three market cards, the
  3D gifts and snow behind them, and the live SOL price at the top. No
  logo, no greeting, no loading screen.
- **Say:** "Will SOL close above $75
  on December 5th? This is One Question Market — and there are three
  questions, not one."

### 0:05–0:20 — PROBLEM, one sentence, one named user

- **On screen:** the three market cards, then the countdown to the Dec 5 close.
- **Say:** "A Solana trader — say, Ada — has a view on where SOL ends the
  week, but every prediction market she opens asks her to learn order
  books, liquidity pools and charts first. She just wants to answer one
  question."
- **Say:** "So this market asks exactly one question, and the answer is
  one tap. Three questions, three taps."

### 0:20–1:50 — THE ONE LIVE FLOW (film this on the real Dec 5 market)

1. **Show the three questions.** "Three live markets: $75 on Dec 5, $80 and $70 on Dec 12. The Dec 5 one closes first, so it is open on the page."
2. **Show the live SOL price.** "That number at the top is the live SOL price from the Pyth feed. It is the price that decides every market."
3. **Tap BUY YES.** "One tap buys YES. No order book, no chart. The app gives you a burner wallet in the browser and funds it with test mUSDC, so a judge can trade in one tap too." (Let the Jingle Bells chime and the confetti play — do not talk over them.)
4. **Show your position.** "There is my position. If SOL closes above $75 on Dec 5, YES pays out. If not, NO does."
5. **Tap the Dec 12 $70 card.** "Same page, second question. The prices are live here too, and this one stays open through judging."
6. **Show the resolution rule on the page.** "The rule is written on the page before you trade — and when the clock hits zero, the market resolves itself from the SOL price. Nobody presses anything. Winners claim 1 mUSDC each."

> If the live trade stalls on filming day, do NOT keep pressing the
> button on camera. Cut to the position screen you already recorded, and
> say so plainly: "the trade went through on the earlier take."
> The app itself checks on-chain if devnet is slow, so a trade is never
> sent twice.

### 1:50–2:20 — HOW IT WORKS (30 seconds)

- **Say:** "Underneath, it runs on the PREDICT pm-AMM on Solana devnet.
  The hard part was the pricing: the AMM stores reserves from the last
  accrual time, so a naive quote fails with a slippage error. The app
  uses the pm-AMM kit's own quote function, never a hand-rolled one."
- **Say:** "The strike price goes in the market name when the market is
  created, and the app reads live prices from all three markets every
  15 seconds. A small script watches the clocks and resolves each
  market from the SOL price the moment it ends."

### 2:20–2:30 — WHAT'S NEXT

- **Say:** "Next, the same one-question format for any yes-or-no event —
  one question per market, same one-tap trade. Built with the PREDICT
  pm-AMM on Solana."
- **On screen (end card):** app link + repo link.

## Recording notes (phone)

- Android screen recorder: swipe down twice, tap Screen record,
  microphone ON, wait for the countdown. **Keep the sound on** — the
  chime and pops are part of the demo.
- **Do Not Disturb ON first** — no notification mid-take.
- Landscape, browser zoom 100–125%, full screen, bookmarks bar hidden,
  extra tabs closed.
- Record one long take (~90 seconds of the live flow), then trim in
  CapCut: a judge cut at 60–75 seconds and a social cut at 25–35 seconds
  from the same footage.
- Add captions — the video may be watched without sound.
- Never show a real private key or seed phrase on screen. Devnet only.

## Before filming — checklist

- [x] Three entry markets created (Dec 5 $75 on 1 Dec 2026; Dec 12 $80 and $70 on 3 Dec 2026)
- [x] Market PDAs in `src/config.ts` `MARKETS` (verified on-chain 3 Dec)
- [x] Live YES/NO prices on the deployed page for all three markets
- [x] YES buy and NO buy proved end to end 3 Dec 2026 (9.4181 YES, 10.1794 NO, both txs confirmed)
- [x] Resolver proved on the throwaway market 3 Dec 2026 (resolved NO, skip logic verified)
- [x] Christmas page live: 3D gifts and coins, snow, fun buttons, Jingle Bells + confetti on trade
- [ ] 60-second insurance capture of the flow working, saved separately
- [ ] Strike prices and resolution rule visible on the page (they are — check on the phone on filming day)
- [ ] Burner wallet shows SOL above 0 (it pays the fees) — if it shows 0 SOL, tap "New wallet" and wait; the page says plainly if fees are the problem. The faucet currently pays mUSDC but no SOL, so the app tries a devnet SOL airdrop as a fallback.
