import fs from "fs";
import path from "path";

export function logTrade(data: any) {
  const today = new Date().toISOString().split("T")[0];
  const filePath = path.join("logs", `trade-log-${today}.json`);

  let existing: any[] = [];

  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, "utf-8");
    existing = JSON.parse(raw);
  }

  existing.push({
    timestamp: new Date().toISOString(),
    ...data,
  });

  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
}