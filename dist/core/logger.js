"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logTrade = logTrade;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function logTrade(data) {
    const today = new Date().toISOString().split("T")[0];
    const filePath = path_1.default.join("logs", `trade-log-${today}.json`);
    let existing = [];
    if (fs_1.default.existsSync(filePath)) {
        const raw = fs_1.default.readFileSync(filePath, "utf-8");
        existing = JSON.parse(raw);
    }
    existing.push({
        timestamp: new Date().toISOString(),
        ...data,
    });
    fs_1.default.writeFileSync(filePath, JSON.stringify(existing, null, 2));
}
