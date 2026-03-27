import { Candle } from "../core/types";
import { SwingPoint } from "../structure/swingDetector";

interface SweepTrade {
  type: "LONG" | "SHORT";
  entry: number;
  stopLoss: number;
  target: number;
}

function isBullishReclaimCandle(candle: Candle): boolean {
  const range = candle.high - candle.low;
  if (range <= 0) return false;

  const body = Math.abs(candle.close - candle.open);
  const lowerWick = Math.min(candle.open, candle.close) - candle.low;
  const closeNearHigh = (candle.high - candle.close) <= range * 0.25;

  return lowerWick > body && closeNearHigh;
}

function isBearishReclaimCandle(candle: Candle): boolean {
  const range = candle.high - candle.low;
  if (range <= 0) return false;

  const body = Math.abs(candle.close - candle.open);
  const upperWick = candle.high - Math.max(candle.open, candle.close);
  const closeNearLow = (candle.close - candle.low) <= range * 0.25;

  return upperWick > body && closeNearLow;
}

export function detectLiquiditySweep(
  candles: Candle[],
  swings: SwingPoint[]
): SweepTrade | null {
  if (candles.length < 20 || swings.length < 2) return null;

  const prev = candles[candles.length - 2];
  const last = candles[candles.length - 1];
  const recentWindow = candles.slice(-20);
  const avgVolume =
    recentWindow.reduce((sum, c) => sum + c.volume, 0) / recentWindow.length;

  if (last.volume < avgVolume * 1.5) {
    return null;
  }

  const lastSwingHigh = swings.filter(s => s.type === "HIGH").slice(-1)[0];
  const lastSwingLow = swings.filter(s => s.type === "LOW").slice(-1)[0];

  if (!lastSwingHigh || !lastSwingLow) return null;

  // Bullish sweep + reclaim: previous candle sweeps below swing low,
  // latest candle reclaims and closes strong above that level.
  if (
    prev.low < lastSwingLow.price &&
    last.close > lastSwingLow.price &&
    isBullishReclaimCandle(last)
  ) {
    return {
      type: "LONG",
      entry: last.close,
      stopLoss: prev.low - 5,
      target: lastSwingHigh.price,
    };
  }

  // Bearish sweep + reclaim: previous candle sweeps above swing high,
  // latest candle reclaims and closes strong below that level.
  if (
    prev.high > lastSwingHigh.price &&
    last.close < lastSwingHigh.price &&
    isBearishReclaimCandle(last)
  ) {
    return {
      type: "SHORT",
      entry: last.close,
      stopLoss: prev.high + 5,
      target: lastSwingLow.price,
    };
  }

  return null;
}
