"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runMarketCycle = runMarketCycle;
const dhan_adapter_1 = require("../data/dhan.adapter");
const rsi_1 = require("../indicators/rsi");
const oiAnalyzer_1 = require("../analysis/oiAnalyzer");
const structureAnalyzer_1 = require("../structure/structureAnalyzer");
const logger_1 = require("../utils/logger");
const signalEngine_1 = require("./signalEngine");
function getNextTuesdayExpiry(today = new Date()) {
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
async function runMarketCycle() {
    const dhan = new dhan_adapter_1.DhanAdapter();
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
    const structure = (0, structureAnalyzer_1.analyzeStructure)(candles);
    const oiBias = (0, oiAnalyzer_1.analyzeATMWindow)(chain, spot);
    if (candles.length >= 14) {
        const closes = candles.map(c => c.close);
        rsi = (0, rsi_1.getLatestRSI)(closes);
    }
    // after computing rsi, oiBias, structure...
    const tradeDecision = (0, signalEngine_1.generateSignal)(spot, rsi, oiBias, candles, structure.supportZones, structure.resistanceZones);
    const snapshot = {
        timestamp: new Date().toISOString(),
        spot,
        rsi,
        oiBias,
        resistanceZones: structure.resistanceZones,
        supportZones: structure.supportZones,
        tradeDecision: tradeDecision || null
    };
    (0, logger_1.logSnapshot)(snapshot);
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
    }
    else {
        console.log("No trade setup found.");
    }
    console.log("===================================");
}
