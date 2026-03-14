"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateStrategy = evaluateStrategy;
const volumeAnalyzer_1 = require("../analysis/volumeAnalyzer");
function getNearestLevel(levels, spot) {
    if (!levels.length)
        return null;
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
function evaluateStrategy(spot, rsi, oiBias, candles, supportZones, resistanceZones) {
    if (!candles.length)
        return null;
    const volumeStrong = (0, volumeAnalyzer_1.isVolumeStrong)(candles);
    // --------------------
    // Bullish Setup
    // --------------------
    if (rsi < 35 &&
        oiBias === "PUT_DOMINANT" &&
        volumeStrong) {
        const support = getNearestLevel(supportZones, spot);
        if (!support)
            return null;
        const stopLoss = support;
        const risk = spot - stopLoss;
        if (risk <= 0)
            return null;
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
    if (rsi > 65 &&
        oiBias === "CALL_DOMINANT" &&
        volumeStrong) {
        const resistance = getNearestLevel(resistanceZones, spot);
        if (!resistance)
            return null;
        const stopLoss = resistance;
        const risk = stopLoss - spot;
        if (risk <= 0)
            return null;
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
