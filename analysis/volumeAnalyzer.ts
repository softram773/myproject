import { Candle } from "../core/types";

export function isVolumeStrong(
  candles: Candle[],
  lookback: number = 10,
  multiplier: number = 1.2
): boolean {

  if (candles.length < lookback + 1) {
    return false;
  }

  const recent = candles.slice(-lookback - 1, -1);
  const last = candles[candles.length - 1];

  const avgVolume =
    recent.reduce((sum, c) => sum + c.volume, 0) / recent.length;

  return last.volume > avgVolume * multiplier;
}