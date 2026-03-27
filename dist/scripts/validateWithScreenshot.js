"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const rangeBreakout_strategy_1 = require("../strategy/rangeBreakout.strategy");
const signalEngine_1 = require("../engine/signalEngine");
function makeCandle(ts, close, volume) {
    return {
        timestamp: ts,
        open: close + 6,
        high: close + 12,
        low: close - 12,
        close,
        volume,
    };
}
function createDowntrendCandles() {
    const candles = [];
    let close = 24380;
    const startTs = Date.now() - 45 * 5 * 60 * 1000;
    for (let i = 0; i < 45; i++) {
        // Simulate step-down structure similar to the screenshot.
        const step = i % 3 === 0 ? 18 : 9;
        close -= step;
        const vol = i === 44 ? 308100 : 90000 + (i % 5) * 12000;
        candles.push(makeCandle(startTs + i * 5 * 60 * 1000, close, vol));
    }
    // Force last close near screenshot value.
    candles[candles.length - 1].close = 23918;
    candles[candles.length - 1].open = 23942;
    candles[candles.length - 1].high = 23955;
    candles[candles.length - 1].low = 23898;
    return candles;
}
function createBreakoutCandles() {
    const candles = [];
    const startTs = Date.now() - 20 * 5 * 60 * 1000;
    let close = 24010;
    for (let i = 0; i < 18; i++) {
        close += i < 12 ? 1 : 6;
        const vol = i === 17 ? 260000 : 85000 + i * 3000;
        candles.push(makeCandle(startTs + i * 5 * 60 * 1000, close, vol));
    }
    // Previous close below resistance, latest close above it.
    candles[candles.length - 2].close = 24040;
    candles[candles.length - 1].close = 24105;
    return candles;
}
const screenshotResistance = [24051.75, 24079.6, 24134.6, 24295.8];
const screenshotSupport = [24051.75, 24079.6];
const screenshotRSI = 33.42;
const screenshotSpot = 23918;
const downtrendCandles = createDowntrendCandles();
console.log("=== Screenshot-like scenario (downtrend) ===");
console.log("Breakout module output:", (0, rangeBreakout_strategy_1.evaluateRangeBreakout)(screenshotSpot, screenshotRSI, downtrendCandles, screenshotResistance));
const biases = ["PUT_DOMINANT", "CALL_DOMINANT", "NEUTRAL"];
for (const bias of biases) {
    const signal = (0, signalEngine_1.generateSignal)(screenshotSpot, screenshotRSI, bias, downtrendCandles, screenshotSupport, screenshotResistance);
    console.log(`Signal with oiBias=${bias}:`, signal);
}
console.log("\n=== Positive-control breakout test ===");
const breakoutCandles = createBreakoutCandles();
const breakoutSpot = 24105;
const breakoutRSI = 58;
console.log("Breakout module output:", (0, rangeBreakout_strategy_1.evaluateRangeBreakout)(breakoutSpot, breakoutRSI, breakoutCandles, screenshotResistance));
console.log("Engine output:", (0, signalEngine_1.generateSignal)(breakoutSpot, breakoutRSI, "NEUTRAL", breakoutCandles, [23980], screenshotResistance));
