import { DhanAdapter } from "../data/dhan.adapter";
import { getLatestRSI } from "../indicators/rsi";
import { analyzeATMWindow } from "../analysis/oiAnalyzer";
import { analyzeStructure } from "../structure/structureAnalyzer";
import { evaluateStrategy } from "../strategy/simpleIntraday.strategy";
import { logSnapshot } from "../utils/logger";
import { generateSignal } from "./signalEngine";

function getNextTuesdayExpiry(today: Date = new Date()): string {
  const expiry = new Date(today);
  const day = expiry.getDay();
  const tuesday = 2;

  let daysUntilTuesday = (tuesday - day + 7) % 7;
  if (daysUntilTuesday === 0) {
    daysUntilTuesday = 7;
  }

  expiry.setDate(expiry.getDate() + daysUntilTuesday);
  return expiry.toISOString().split("T")[0];
}

export async function runMarketCycle() {
  
  const dhan = new DhanAdapter();
  
//   const spot = await dhan.fetchSpot();
  let spot = await dhan.fetchSpot();
  const candles = await dhan.fetch5MinCandles();
  const expiry = getNextTuesdayExpiry();
  const chain = await dhan.fetchOptionChain(expiry);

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
 
