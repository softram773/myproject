"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateFibTrend = evaluateFibTrend;
const swingDetector_1 = require("../structure/swingDetector");
const atr_1 = require("../indicators/atr");
const volatility_1 = require("../indicators/volatility");
const candlePattern_1 = require("../utils/candlePattern");
function evaluateFibTrend(spot, rsi, oiBias, candles) {
    if (candles.length < 30)
        return null;
    const swings = (0, swingDetector_1.detectSwings)(candles);
    // 🔎 Swing Debug
    console.log("---- SWING DEBUG ----");
    console.log("Total Swings:", swings.length);
    console.log("Last 5 Swings:", swings.slice(-5));
    console.log("---------------------");
    if (swings.length < 4)
        return null;
    const lastHigh = swings.filter(s => s.type === "HIGH").slice(-2);
    const lastLow = swings.filter(s => s.type === "LOW").slice(-2);
    if (lastHigh.length < 2 || lastLow.length < 2)
        return null;
    const [prevHigh, currHigh] = lastHigh;
    const [prevLow, currLow] = lastLow;
    // ======================================================
    // 🔴 BEARISH TREND (LH + LL)
    // ======================================================
    if (currHigh.price < prevHigh.price &&
        currLow.price < prevLow.price) {
        const impulse = prevHigh.price - currLow.price;
        const atr = (0, atr_1.calculateATR)(candles);
        const dynamicThreshold = atr * 1.3; // multiplier = 1.3
        console.log("ATR:", atr);
        console.log("Dynamic Impulse Threshold:", dynamicThreshold.toFixed(2));
        if (impulse < dynamicThreshold) {
            console.log("Impulse too small for Fib trade.");
            return null;
        }
        const fib38 = currLow.price + impulse * 0.382;
        const fib50 = currLow.price + impulse * 0.5;
        const fib61 = currLow.price + impulse * 0.618;
        console.log("---- FIB BEARISH DEBUG ----");
        console.log("Prev High:", prevHigh.price);
        console.log("Curr High:", currHigh.price);
        console.log("Prev Low:", prevLow.price);
        console.log("Curr Low:", currLow.price);
        console.log("Impulse:", impulse.toFixed(2));
        console.log("Fib 38.2:", fib38.toFixed(2));
        console.log("Fib 50:", fib50.toFixed(2));
        console.log("Fib 61.8:", fib61.toFixed(2));
        console.log("Spot:", spot);
        console.log("---------------------------");
        const inBearishFibZone = spot >= fib50 &&
            spot <= fib61;
        if (inBearishFibZone) {
            console.log("Near Fib Pullback Detected");
        }
        if (inBearishFibZone &&
            oiBias !== "PUT_DOMINANT" &&
            rsi > 45 &&
            rsi < 65) {
            const entry = spot;
            const lastSwingHigh = currHigh.price;
            const stopLoss = lastSwingHigh + 10;
            const target = currLow.price;
            const rr = (entry - target) / (stopLoss - entry);
            if (rr >= 1.8) {
                return {
                    type: "SHORT",
                    entry,
                    stopLoss,
                    target,
                    rr: Number(rr.toFixed(2)),
                };
            }
        }
    }
    // ======================================================
    // 🟢 BULLISH TREND (HL + HH)
    // ======================================================
    if (currHigh.price > prevHigh.price &&
        currLow.price > prevLow.price) {
        const impulse = currHigh.price - prevLow.price;
        if (impulse < 80)
            return null;
        const fib38 = currHigh.price - impulse * 0.382;
        const fib50 = currHigh.price - impulse * 0.5;
        const fib61 = currHigh.price - impulse * 0.618;
        console.log("---- FIB BULLISH DEBUG ----");
        console.log("Prev High:", prevHigh.price);
        console.log("Curr High:", currHigh.price);
        console.log("Prev Low:", prevLow.price);
        console.log("Curr Low:", currLow.price);
        console.log("Impulse:", impulse.toFixed(2));
        console.log("Fib 38.2:", fib38.toFixed(2));
        console.log("Fib 50:", fib50.toFixed(2));
        console.log("Fib 61.8:", fib61.toFixed(2));
        console.log("Spot:", spot);
        console.log("---------------------------");
        const nearFib = Math.abs(spot - fib38) < 35 ||
            Math.abs(spot - fib50) < 35;
        if (nearFib) {
            console.log("Near Fib Pullback Detected");
        }
        if (!nearFib) {
            return null;
        }
        const lastCandle = candles[candles.length - 1];
        if (!(0, candlePattern_1.isBullishRejection)(lastCandle)) {
            return null;
        }
        if (!(0, candlePattern_1.volumeSpike)(candles)) {
            return null;
        }
        if (!(0, volatility_1.isVolatilityExpanding)(candles)) {
            return null;
        }
        if (oiBias !== "CALL_DOMINANT" &&
            rsi > 35 &&
            rsi < 55) {
            const entry = spot;
            const lastSwingLow = currLow.price;
            const stopLoss = lastSwingLow - 10;
            const target = currHigh.price;
            const rr = (target - entry) / (entry - stopLoss);
            if (rr >= 1.8) {
                return {
                    type: "LONG",
                    entry,
                    stopLoss,
                    target,
                    rr: Number(rr.toFixed(2)),
                };
            }
        }
    }
    return null;
}
