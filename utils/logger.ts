import fs from "fs";
import path from "path";

export function logSnapshot(data: any) {
  const logDir = path.join("logs");

  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
  }

  const filePath = path.join(logDir, "market-log.json");

  let existingData: any[] = [];

  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, "utf-8");
    existingData = raw ? JSON.parse(raw) : [];
  }

  existingData.push(data);

  fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
}