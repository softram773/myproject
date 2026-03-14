import { Candle } from "../core/types";
import { OIBias } from "../core/types";
import { isVolumeStrong } from "../analysis/volumeAnalyzer";

export interface TradeDecision {
  bias: "BULLISH" | "BEARISH";
  entry: number;
  stopLoss: number;
  target: number;
  rr: number;
}

function getNearestLevel(levels: number[], spot: number): number | null {
  if (!levels.length) return null;

  let nearest = levels[0];
  let minDiff = Math.abs(spot - nearest);

  for (const level of levels) {
    const diff = Math.abs(spot - level);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = level;
    }
  }

  return nearest;
}

export function evaluateStrategy(
  spot: number,
  rsi: number,
  oiBias: OIBias,
  candles: Candle[],
  supportZones: number[],
  resistanceZones: number[]
): TradeDecision | null {

  if (!candles.length) return null;

  const volumeStrong = isVolumeStrong(candles);

  // --------------------
  // Bullish Setup
  // --------------------
  if (
    rsi < 35 &&
    oiBias === "PUT_DOMINANT" &&
    volumeStrong
  ) {
    const support = getNearestLevel(supportZones, spot);
    if (!support) return null;

    const stopLoss = support;
    const risk = spot - stopLoss;
    if (risk <= 0) return null;

    const target = spot + risk * 2;
    const rr = (target - spot) / risk;

    if (rr >= 2) {
      return {
        bias: "BULLISH",
        entry: spot,
        stopLoss,
        target,
        rr
      };
    }
  }

  // --------------------
  // Bearish Setup
  // --------------------
  if (
    rsi > 65 &&
    oiBias === "CALL_DOMINANT" &&
    volumeStrong
  ) {
    const resistance = getNearestLevel(resistanceZones, spot);
    if (!resistance) return null;

    const stopLoss = resistance;
    const risk = stopLoss - spot;
    if (risk <= 0) return null;

    const target = spot - risk * 2;
    const rr = (spot - target) / risk;

    if (rr >= 2) {
      return {
        bias: "BEARISH",
        entry: spot,
        stopLoss,
        target,
        rr
      };
    }
  }

  return null;
}