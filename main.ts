import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Office Joke-Off — one original office-life joke,
// exactly one sentence, under 200 characters.
const ENTRY =
  "The office printer works flawlessly all week, then develops performance anxiety and jams the moment the boss, a client, and a deadline are all watching.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
