// One Question Market — app config.
//
// DEVNET ONLY. Never point this at mainnet: the pm-AMM program ID is the
// same on devnet and mainnet, and mainnet uses real money.
export const PROGRAM_ID =
  "GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y";
export const MINT = "3WQ8hCqTNwjrh8WzE2XyoZoUrd1miPcwWfMkmFPUMEWZ";
export const RPC = "https://api.devnet.solana.com";
export const QUESTION = "Will SOL close above $75 on Dec 5?";
export const CLOSE_UTC = "2026-12-05";

// The entry market, created 2026-12-01 ~14:07 UTC when the build window
// went LIVE. Strike $75: SOL was $73.15 (CoinGecko) at creation.
// Market ID 151994979752360, ends 2026-12-05T23:59:00Z, 50 mUSDC seed,
// initialPriceBps 5000. Create tx:
// 4XRAVsM3Do4yrnroVapDDMsX3f8c8TkkL71AFuYAWe7pVQPWURsYGxYRc1mMhXpj5QVXAvfTVxSjLfwT34GD5C9f
export const MARKET_PDA = "Hp5niX9y4GtNZrSC4CjwoPmysBJ3YpBnuRZBB23M2eoa";

// Trading closes at the end of Dec 5, 2026, UTC.
export const CLOSE_TIME_MS = Date.parse("2026-12-05T23:59:59Z");

// Fixed trade size for the one-tap buy buttons: 5 mUSDC.
export const TRADE_USDC = 5;
