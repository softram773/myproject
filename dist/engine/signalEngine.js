"use strict";
// import { logTrade } from "../core/logger";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSignal = generateSignal;
const simpleIntraday_strategy_1 = require("../strategy/simpleIntraday.strategy");
const fibTrend_strategy_1 = require("../strategy/fibTrend.strategy");
const rangeBreakout_strategy_1 = require("../strategy/rangeBreakout.strategy");
const swingDetector_1 = require("../structure/swingDetector");
const liquiditySweep_strategy_1 = require("../strategy/liquiditySweep.strategy");
function generateSignal(spot, rsi, oiBias, candles, supportZones, resistanceZones) {
    const swings = (0, swingDetector_1.detectSwings)(candles);
    const sweepTrade = (0, liquiditySweep_strategy_1.detectLiquiditySweep)(candles, swings);
    if (sweepTrade) {
        return {
            source: "LIQUIDITY_SWEEP",
            ...sweepTrade,
        };
    }
    const breakoutTrade = (0, rangeBreakout_strategy_1.evaluateRangeBreakout)(spot, rsi, candles, resistanceZones);
    if (breakoutTrade) {
        return {
            source: "RANGE_BREAKOUT",
            ...breakoutTrade,
        };
    }
    const fibTrade = (0, fibTrend_strategy_1.evaluateFibTrend)(spot, rsi, oiBias, candles);
    if (fibTrade) {
        return {
            source: "FIB_TREND",
            ...fibTrade,
        };
    }
    const pullbackTrade = (0, simpleIntraday_strategy_1.evaluateStrategy)(spot, rsi, oiBias, candles, supportZones, resistanceZones);
    if (pullbackTrade) {
        return {
            source: "PULLBACK",
            ...pullbackTrade,
        };
    }
    return null;
}
