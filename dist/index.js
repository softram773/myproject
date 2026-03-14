"use strict";
// import { DhanAdapter } from "./data/dhan.adapter";
// import { analyzeATMWindow } from "./analysis/oiAnalyzer";
// import { getLatestRSI } from "./indicators/rsi";
// import { calculateSupportResistance } from "./indicators/supportResistance";
// import { analyzeStructure } from "./structure/structureAnalyzer";
Object.defineProperty(exports, "__esModule", { value: true });
// async function test() {
//   const dhan = new DhanAdapter();
//   const spot = await dhan.fetchSpot();
//   console.log("Spot:", spot);
//   const candles = await dhan.fetch5MinCandles();
//   console.log("Candles:", candles.length);
//   const closes = candles.map(c => c.close);
//   const rsi = getLatestRSI(closes);
//   console.log("Latest RSI:", rsi);
//   const chain = await dhan.fetchOptionChain("2026-02-17");
//   console.log("Option strikes:", chain.length);
//   const oiBias = analyzeATMWindow(chain, spot);
//   console.log("OI Bias:", oiBias);
//   const { support, resistance } =
//   calculateSupportResistance(candles);
//   console.log("Support:", support);
//   console.log("Resistance:", resistance);
//   const structure = analyzeStructure(candles);
//   console.log("Resistance Zones:", structure.resistanceZones);
//   console.log("Support Zones:", structure.supportZones);
// }
// test();
const marketCycle_1 = require("./engine/marketCycle");
(0, marketCycle_1.runMarketCycle)();
