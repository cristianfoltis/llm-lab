// Saves the data of one run as a JSON file in results/, so every number in FINDINGS.md has evidence.
import { mkdirSync, writeFileSync } from "node:fs";

export function saveResult(name: string, data: unknown): string {
  mkdirSync("results", { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-"); // e.g. 2026-12-12T15-04-05-123Z
  const file = `results/${name}-${stamp}.json`;
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  return file;
}
