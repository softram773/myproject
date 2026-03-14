"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isVolumeStrong = isVolumeStrong;
function isVolumeStrong(candles, lookback = 10, multiplier = 1.2) {
    if (candles.length < lookback + 1) {
        return false;
    }
    const recent = candles.slice(-lookback - 1, -1);
    const last = candles[candles.length - 1];
    const avgVolume = recent.reduce((sum, c) => sum + c.volume, 0) / recent.length;
    return last.volume > avgVolume * multiplier;
}
