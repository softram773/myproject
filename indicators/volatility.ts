import { Candle } from "../core/types";
import { calculateATR } from "./atr";

export function isVolatilityExpanding(candles: Candle[]) {
  const atrNow = calculateATR(candles.slice(-14));
  const atrPrev = calculateATR(candles.slice(-28, -14));

  return atrNow > atrPrev;
}
