"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isVolatilityExpanding = isVolatilityExpanding;
const atr_1 = require("./atr");
function isVolatilityExpanding(candles) {
    const atrNow = (0, atr_1.calculateATR)(candles.slice(-14));
    const atrPrev = (0, atr_1.calculateATR)(candles.slice(-28, -14));
    return atrNow > atrPrev;
}
