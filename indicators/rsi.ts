import { RSI } from "technicalindicators";

/**
 * Calculate RSI values
 * @param closes Array of closing prices
 * @param period RSI period (default 14)
 * @returns Array of RSI values
 */
export function calculateRSI(
  closes: number[],
  period: number = 14
): number[] {
  if (closes.length < period) {
    return [];
  }

  return RSI.calculate({
    values: closes,
    period,
  });
}

/**
 * Get latest RSI value safely
 */
export function getLatestRSI(
  closes: number[],
  period: number = 14
): number {
  const rsiValues = calculateRSI(closes, period);

  if (!rsiValues.length) {
    return 0;
  }

  return rsiValues[rsiValues.length - 1];
}