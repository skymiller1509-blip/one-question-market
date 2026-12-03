// One Question Market — app config.
//
// DEVNET ONLY. Never point this at mainnet: the pm-AMM program ID is the
// same on devnet and mainnet, and mainnet uses real money.
export const PROGRAM_ID =
  "GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y";
export const MINT = "3WQ8hCqTNwjrh8WzE2XyoZoUrd1miPcwWfMkmFPUMEWZ";
export const RPC = "https://api.devnet.solana.com";

// Pyth SOL/USD price feed (used for the live price line and the resolver).
export const PYTH_SOL_USD_FEED =
  "ef0d8b6fda2ceba41da15d4095d1da392a0d2f8ed0c6c7bc0f4cfac8c280b56d";

export interface MarketInfo {
  /** Short label for the selector card. */
  label: string;
  question: string;
  strike: number;
  closeUtc: string;
  closeTimeMs: number;
  pda: string;
  marketId: string;
  createTx: string;
}

// Three live markets, all created 1–3 Dec 2026, 50 mUSDC seed each,
// initialPriceBps 5000 (50% YES). Default = #1, it resolves soonest.
export const MARKETS: MarketInfo[] = [
  {
    label: "Dec 5 · $75",
    question: "Will SOL close above $75 on Dec 5?",
    strike: 75,
    closeUtc: "2026-12-05",
    closeTimeMs: Date.parse("2026-12-05T23:59:59Z"),
    pda: "Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa",
    marketId: "151994979752360",
    createTx:
      "4XRAVsM3Do4yrnroVapDDMsX3f8c8TkkL71AFuYAWe7pVQPWURsYGxYRc1mMhXpj5QVXAvfTVxSjLfwT34GD5C9f",
  },
  {
    label: "Dec 12 · $80",
    question: "Will SOL close above $80 on Dec 12?",
    strike: 80,
    closeUtc: "2026-12-12",
    closeTimeMs: Date.parse("2026-12-12T23:59:59Z"),
    pda: "H7WNeJ8vnjMzfNBKmdp72W8DkqKkuoXf6p8z17kbf5tU",
    marketId: "90313362388721",
    createTx:
      "5tRAgaCngTLqFrQSrKjMfiki7LBNEpQ7KfjT8jVtJ5UjkuDhvJFHWpjYotp3w2heyTT5kbaNAGYei4xu7SgqTtYi",
  },
  {
    label: "Dec 12 · $70",
    question: "Will SOL close above $70 on Dec 12?",
    strike: 70,
    closeUtc: "2026-12-12",
    closeTimeMs: Date.parse("2026-12-12T23:59:59Z"),
    pda: "Dz66LqBXzBSK8uPbk4V1BToVerpEga2fqyNAJN2eAdsq",
    marketId: "136525413948442",
    createTx:
      "4E7DwtXpGwmic4fgeSiLQthyEQgs6YE365v9pbZNBmeyCxC18R3ab3RJSPiPn7hezw975b3HNDYyvoFkdQkoMtAp",
  },
];

// Backwards-compatible single-market exports (the Dec 5 entry market).
export const MARKET_PDA = MARKETS[0].pda;
export const QUESTION = MARKETS[0].question;
export const CLOSE_UTC = MARKETS[0].closeUtc;
export const CLOSE_TIME_MS = MARKETS[0].closeTimeMs;

// Fixed trade size for the one-tap buy buttons: 5 mUSDC.
export const TRADE_USDC = 5;
