import { DhanAdapter } from "../data/dhan.adapter";
import { getLatestRSI } from "../indicators/rsi";
import { analyzeATMWindow } from "../analysis/oiAnalyzer";
import { analyzeStructure } from "../structure/structureAnalyzer";
import { evaluateStrategy } from "../strategy/simpleIntraday.strategy";
import { logSnapshot } from "../utils/logger";
import { generateSignal } from "./signalEngine";

export async function runMarketCycle() {
  
  const dhan = new DhanAdapter();
  
//   const spot = await dhan.fetchSpot();
  let spot = await dhan.fetchSpot();
  const candles = await dhan.fetch5MinCandles();
  const chain = await dhan.fetchOptionChain("2026-03-17"); // correct expiry

  if (spot === 0 && candles.length > 0) {
  spot = candles[candles.length - 1].close;
    }

  const closes = candles.map(c => c.close);
  // const rsi = getLatestRSI(closes);
  let rsi = 0;

  const structure = analyzeStructure(candles);
  const oiBias = analyzeATMWindow(chain, spot);
  
if (candles.length >= 14) {
  const closes = candles.map(c => c.close);
  rsi = getLatestRSI(closes);
}
// after computing rsi, oiBias, structure...

const tradeDecision = generateSignal(
  spot,
  rsi,
  oiBias,
  candles,
  structure.supportZones,
  structure.resistanceZones
);

const snapshot = {
  timestamp: new Date().toISOString(),
  spot,
  rsi,
  oiBias,
  resistanceZones: structure.resistanceZones,
  supportZones: structure.supportZones,
  tradeDecision: tradeDecision || null
};

logSnapshot(snapshot);

console.log("Trade Decision:", tradeDecision);
if (!candles.length) {
  console.log("No candle data available.");
  return;
}
  console.log("===================================");
  console.log("Candles:", candles.length);
  console.log("MARKET SNAPSHOT");
  console.log("Spot:", spot);
  console.log("RSI:", rsi);
  console.log("OI Bias:", oiBias);
  console.log("Resistance Zones:", structure.resistanceZones);
  console.log("Support Zones:", structure.supportZones);
  if (tradeDecision) {
  console.log("TRADE SETUP FOUND:");
  console.log(tradeDecision);
} else {
  console.log("No trade setup found.");
}
  console.log("===================================");
}
 
