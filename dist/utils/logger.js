"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logSnapshot = logSnapshot;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function logSnapshot(data) {
    const logDir = path_1.default.join("logs");
    if (!fs_1.default.existsSync(logDir)) {
        fs_1.default.mkdirSync(logDir);
    }
    const filePath = path_1.default.join(logDir, "market-log.json");
    let existingData = [];
    if (fs_1.default.existsSync(filePath)) {
        const raw = fs_1.default.readFileSync(filePath, "utf-8");
        existingData = raw ? JSON.parse(raw) : [];
    }
    existingData.push(data);
    fs_1.default.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
}
