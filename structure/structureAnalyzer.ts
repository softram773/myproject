import { Candle } from "../core/types";
import { detectSwings } from "./swingDetector";
import { clusterLevels } from "./zoneCluster";

export interface StructureZones {
  resistanceZones: number[];
  supportZones: number[];
}

export function analyzeStructure(
  candles: Candle[]
): StructureZones {

  // 🔒 Guard 1: Need minimum candles for swing detection
  if (!candles || candles.length < 5) {
    return {
      resistanceZones: [],
      supportZones: [],
    };
  }

  const swings = detectSwings(candles);

  // 🔒 Guard 2: If no swings detected
  if (!swings.length) {
    return {
      resistanceZones: [],
      supportZones: [],
    };
  }

  const highs = swings
    .filter(s => s.type === "HIGH")
    .map(s => s.price)
    .filter(price => !isNaN(price));

  const lows = swings
    .filter(s => s.type === "LOW")
    .map(s => s.price)
    .filter(price => !isNaN(price));

  const resistanceZones = highs.length
    ? clusterLevels(highs)
    : [];

  const supportZones = lows.length
    ? clusterLevels(lows)
    : [];

  return {
    resistanceZones,
    supportZones,
  };
}