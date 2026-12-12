// Saves the data of one run as a JSON file, so every number in FINDINGS.md has evidence.
// Each experiment gets its own folder: results/<experiment>/<date-time>.json
import { mkdirSync, writeFileSync } from "node:fs";

export function saveResult(experiment: string, data: unknown): string {
  const folder = `results/${experiment}`;
  mkdirSync(folder, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-"); // e.g. 2026-12-12T15-04-05-123Z
  const file = `${folder}/${stamp}.json`;
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  return file;
}
