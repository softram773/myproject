"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateSupportResistance = calculateSupportResistance;
function calculateSupportResistance(candles, lookback = 20) {
    if (candles.length < lookback) {
        return {
            support: 0,
            resistance: 0,
        };
    }
    const recent = candles.slice(-lookback);
    const highs = recent.map(c => c.high);
    const lows = recent.map(c => c.low);
    const resistance = Math.max(...highs);
    const support = Math.min(...lows);
    return { support, resistance };
}
