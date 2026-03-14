"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectSwings = detectSwings;
function detectSwings(candles) {
    const swings = [];
    for (let i = 2; i < candles.length - 2; i++) {
        const prev2 = candles[i - 2];
        const prev1 = candles[i - 1];
        const curr = candles[i];
        const next1 = candles[i + 1];
        const next2 = candles[i + 2];
        // Swing High
        if (curr.high > prev1.high &&
            curr.high > prev2.high &&
            curr.high > next1.high &&
            curr.high > next2.high) {
            swings.push({
                price: curr.high,
                index: i,
                type: "HIGH",
            });
        }
        // Swing Low
        if (curr.low < prev1.low &&
            curr.low < prev2.low &&
            curr.low < next1.low &&
            curr.low < next2.low) {
            swings.push({
                price: curr.low,
                index: i,
                type: "LOW",
            });
        }
    }
    return swings;
}
