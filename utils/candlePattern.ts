import { Candle } from "../core/types";

export function isBullishRejection(candle: Candle) {
  const body = Math.abs(candle.close - candle.open);
  const lowerWick = Math.min(candle.open, candle.close) - candle.low;

  return lowerWick > body * 2;
}

export function volumeSpike(candles: Candle[]) {
  if (candles.length < 20) return false;

  const last = candles[candles.length - 1];
  const avgVolume =
    candles.slice(-20).reduce((a, b) => a + b.volume, 0) / 20;

  return last.volume > avgVolume * 1.3;
}
