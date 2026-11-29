// Nine seconds before the deadline — a make.fun video-on-X entry.
//
// The entry itself is the X post that carries the video: the video was made
// in this session (a 10-to-0 countdown while entries land and the leaderboard
// locks, ending on make.fun's referral end card), posted natively on X, and
// its address is what this program hands to the grader. The program does
// nothing else: it reads POST.json from the repository root and writes an
// identical copy to the output directory, where the gate reads it.
//
// It uses only the Node 22 standard library, makes no network calls, reads
// no clock and touches no file outside the repository, so two runs write
// the same bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function dirFromEnv(name: string, fallback: string): string {
  const value = process.env[name];
  return value === undefined || value === "" ? fallback : value;
}

const botDir = dirFromEnv("MAKEFUN_BOT_DIR", "/bot");
const outDir = dirFromEnv("MAKEFUN_OUTPUT_DIR", "/output");

const postPath = join(botDir, "POST.json");
const outPath = join(outDir, "POST.json");

let post: string;
try {
  post = readFileSync(postPath, "utf8");
} catch (error) {
  console.error(`cannot read ${postPath}: ${(error as Error).message}`);
  process.exit(1);
}

// Fail loudly on a malformed POST.json instead of shipping it to the gate.
try {
  JSON.parse(post);
} catch (error) {
  console.error(`POST.json is not valid JSON: ${(error as Error).message}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, post);
