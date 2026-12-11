import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// Final revision: Deadpan system error voice with exact object-missing code,
// fresh universal everyday problem, late punchline, 16 words, 114 UTF-8 bytes.
const ERROR_MESSAGE =
  'ERR_OBJECT_NOT_FOUND: Passport moved to "a safe place"; auto-restores in plain sight the morning after the flight.';

function validateEntry(text: string): void {
  const byteLength = Buffer.byteLength(text, "utf8");
  const wordCount = text.trim().split(/\s+/).length;
  if (byteLength < 1 || byteLength > 180) {
    throw new Error(`Entry byte length out of range: ${byteLength}`);
  }
  if (wordCount > 25) {
    throw new Error(`Entry word count exceeds 25: ${wordCount}`);
  }
}

function main(): void {
  validateEntry(ERROR_MESSAGE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ERROR_MESSAGE, "utf8");
}

main();
