"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateRangeBreakout = evaluateRangeBreakout;
const volumeAnalyzer_1 = require("../analysis/volumeAnalyzer");
function getNearestResistanceAbove(resistanceZones, price) {
    const above = resistanceZones.filter(level => level >= price);
    if (!above.length)
        return null;
    return above.reduce((nearest, level) => {
        const nearestDiff = Math.abs(nearest - price);
        const levelDiff = Math.abs(level - price);
        return levelDiff < nearestDiff ? level : nearest;
    });
}
function evaluateRangeBreakout(spot, rsi, candles, resistanceZones) {
    if (candles.length < 2 || !resistanceZones.length)
        return null;
    const lastClose = candles[candles.length - 1].close;
    const prevClose = candles[candles.length - 2].close;
    const referencePrice = Number.isFinite(spot) ? spot : lastClose;
    const breakoutLevel = getNearestResistanceAbove(resistanceZones, prevClose);
    if (breakoutLevel === null)
        return null;
    const brokeResistance = prevClose <= breakoutLevel && referencePrice > breakoutLevel;
    const volumeSpike = (0, volumeAnalyzer_1.isVolumeStrong)(candles);
    if (!(brokeResistance && volumeSpike && rsi > 55)) {
        return null;
    }
    const entry = referencePrice;
    const stopLoss = breakoutLevel;
    const risk = entry - stopLoss;
    if (risk <= 0)
        return null;
    const target = entry + risk * 2;
    const rr = (target - entry) / risk;
    return {
        type: "LONG",
        entry,
        stopLoss,
        target,
        rr: Number(rr.toFixed(2)),
    };
}
