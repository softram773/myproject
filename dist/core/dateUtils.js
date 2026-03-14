"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLastTradingDay = getLastTradingDay;
function getLastTradingDay() {
    const today = new Date();
    const day = today.getDay();
    // If Saturday (6) → subtract 1 day
    if (day === 6) {
        today.setDate(today.getDate() - 1);
    }
    // If Sunday (0) → subtract 2 days
    if (day === 0) {
        today.setDate(today.getDate() - 2);
    }
    return today.toISOString().split("T")[0];
}
