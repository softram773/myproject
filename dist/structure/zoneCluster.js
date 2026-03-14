"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clusterLevels = clusterLevels;
function clusterLevels(levels, threshold = 20) {
    if (!levels || levels.length === 0) {
        return [];
    }
    const sorted = [...levels].sort((a, b) => a - b);
    const clusters = [];
    let currentCluster = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
        if (Math.abs(sorted[i] - sorted[i - 1]) <= threshold) {
            currentCluster.push(sorted[i]);
        }
        else {
            const avg = currentCluster.reduce((a, b) => a + b, 0) /
                currentCluster.length;
            clusters.push(Number(avg.toFixed(2)));
            currentCluster = [sorted[i]];
        }
    }
    // Push last cluster
    const avg = currentCluster.reduce((a, b) => a + b, 0) /
        currentCluster.length;
    clusters.push(Number(avg.toFixed(2)));
    return clusters;
}
