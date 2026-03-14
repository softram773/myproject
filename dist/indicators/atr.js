"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateATR = calculateATR;
function calculateATR(candles, period = 14) {
    if (candles.length < period + 1)
        return 0;
    const trueRanges = [];
    for (let i = 1; i < candles.length; i++) {
        const high = candles[i].high;
        const low = candles[i].low;
        const prevClose = candles[i - 1].close;
        const tr = Math.max(high - low, Math.abs(high - prevClose), Math.abs(low - prevClose));
        trueRanges.push(tr);
    }
    const recentTR = trueRanges.slice(-period);
    const atr = recentTR.reduce((a, b) => a + b, 0) / period;
    return Number(atr.toFixed(2));
}
