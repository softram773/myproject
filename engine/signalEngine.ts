// import { logTrade } from "../core/logger";

// export async function runSignalCycle(tradeOutput: any) {
//   if (tradeOutput) {
//     console.log("Trade Generated:");
//     console.log(tradeOutput);

//     logTrade(tradeOutput);
//   } else {
//     console.log("No valid setup.");
//   }
// }

import { Candle, OIBias } from "../core/types";
import { evaluateStrategy } from "../strategy/simpleIntraday.strategy";
import { evaluateFibTrend } from "../strategy/fibTrend.strategy";
import { evaluateRangeBreakout } from "../strategy/rangeBreakout.strategy";

export function generateSignal(
  spot: number,
  rsi: number,
  oiBias: OIBias,
  candles: Candle[],
  supportZones: number[],
  resistanceZones: number[]
) {

  const breakoutTrade = evaluateRangeBreakout(
    spot,
    rsi,
    candles,
    resistanceZones
  );

  if (breakoutTrade) {
    return {
      source: "RANGE_BREAKOUT",
      ...breakoutTrade,
    };
  }

  const pullbackTrade = evaluateStrategy(
    spot,
    rsi,
    oiBias,
    candles,
    supportZones,
    resistanceZones
  );

  if (pullbackTrade) {
    return {
      source: "PULLBACK",
      ...pullbackTrade,
    };
  }
  
  const fibTrade = evaluateFibTrend(
    spot,
    rsi,
    oiBias,
    candles
  );

  if (fibTrade) {
    return {
      source: "FIB_TREND",
      ...fibTrade,
    };
  }

  return null;
}