"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeStructure = analyzeStructure;
const swingDetector_1 = require("./swingDetector");
const zoneCluster_1 = require("./zoneCluster");
function analyzeStructure(candles) {
    // 🔒 Guard 1: Need minimum candles for swing detection
    if (!candles || candles.length < 5) {
        return {
            resistanceZones: [],
            supportZones: [],
        };
    }
    const swings = (0, swingDetector_1.detectSwings)(candles);
    // 🔒 Guard 2: If no swings detected
    if (!swings.length) {
        return {
            resistanceZones: [],
            supportZones: [],
        };
    }
    const highs = swings
        .filter(s => s.type === "HIGH")
        .map(s => s.price)
        .filter(price => !isNaN(price));
    const lows = swings
        .filter(s => s.type === "LOW")
        .map(s => s.price)
        .filter(price => !isNaN(price));
    const resistanceZones = highs.length
        ? (0, zoneCluster_1.clusterLevels)(highs)
        : [];
    const supportZones = lows.length
        ? (0, zoneCluster_1.clusterLevels)(lows)
        : [];
    return {
        resistanceZones,
        supportZones,
    };
}
