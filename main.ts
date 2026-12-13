// Mirror note writer: writes one short bathroom-mirror note to entry.txt.
//
// The note is a single line a real person would stick on a bathroom mirror
// for someone they care about to find in the morning: specific, warm, and
// dryly funny, with no meanness and no motivational-poster energy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIRROR_NOTE =
  "Morning! Your coffee's hot, your socks are warm, and the cat still denies eating your toast.";

function validate(line: string): void {
  const length = [...line].length; // count Unicode code points, not UTF-16 units
  if (length < 1 || length > 140) {
    throw new Error(`Line must be 1-140 characters, got ${length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validate(MIRROR_NOTE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), MIRROR_NOTE + "\n", "utf8");
}

main();
