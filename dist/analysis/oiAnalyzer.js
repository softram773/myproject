"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeATMWindow = analyzeATMWindow;
function analyzeATMWindow(strikes, spot) {
    if (!strikes.length || spot === 0) {
        return "NEUTRAL";
    }
    // 1️ Sort strikes numerically
    const sorted = strikes
        .map(s => s.strikePrice)
        .sort((a, b) => a - b);
    // 2️ Find closest strike to spot (ATM)
    let closest = sorted[0];
    let minDiff = Math.abs(spot - closest);
    for (const strike of sorted) {
        const diff = Math.abs(spot - strike);
        if (diff < minDiff) {
            minDiff = diff;
            closest = strike;
        }
    }
    // 3️ Find ATM index
    const atmIndex = sorted.indexOf(closest);
    // 4️ Get ±5 strikes window
    const start = Math.max(atmIndex - 5, 0);
    const end = Math.min(atmIndex + 5, sorted.length - 1);
    const windowStrikes = sorted.slice(start, end + 1);
    // 5️ Filter original strike objects
    const filtered = strikes.filter(s => windowStrikes.includes(s.strikePrice));
    let totalCE = 0;
    let totalPE = 0;
    filtered.forEach(s => {
        totalCE += s.ce?.oi || 0;
        totalPE += s.pe?.oi || 0;
    });
    // 6️ Bias logic (20% dominance threshold)
    if (totalPE > totalCE * 1.2)
        return "PUT_DOMINANT";
    if (totalCE > totalPE * 1.2)
        return "CALL_DOMINANT";
    return "NEUTRAL";
}
