"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isBullishRejection = isBullishRejection;
exports.volumeSpike = volumeSpike;
function isBullishRejection(candle) {
    const body = Math.abs(candle.close - candle.open);
    const lowerWick = Math.min(candle.open, candle.close) - candle.low;
    return lowerWick > body * 2;
}
function volumeSpike(candles) {
    if (candles.length < 20)
        return false;
    const last = candles[candles.length - 1];
    const avgVolume = candles.slice(-20).reduce((a, b) => a + b.volume, 0) / 20;
    return last.volume > avgVolume * 1.3;
}
