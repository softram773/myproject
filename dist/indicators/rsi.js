"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateRSI = calculateRSI;
exports.getLatestRSI = getLatestRSI;
const technicalindicators_1 = require("technicalindicators");
/**
 * Calculate RSI values
 * @param closes Array of closing prices
 * @param period RSI period (default 14)
 * @returns Array of RSI values
 */
function calculateRSI(closes, period = 14) {
    if (closes.length < period) {
        return [];
    }
    return technicalindicators_1.RSI.calculate({
        values: closes,
        period,
    });
}
/**
 * Get latest RSI value safely
 */
function getLatestRSI(closes, period = 14) {
    const rsiValues = calculateRSI(closes, period);
    if (!rsiValues.length) {
        return 0;
    }
    return rsiValues[rsiValues.length - 1];
}
