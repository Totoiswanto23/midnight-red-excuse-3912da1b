// One-line excuse for a build that stays red past midnight.
// The agent blames the flaky test; the test blames the night shift.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse = "The build is still red because I asked the flaky test to rerun itself at midnight, and it filed a complaint about working nights.";

const problems = [];
if (excuse.length === 0 || excuse.length > 180) problems.push("length");
if (excuse !== excuse.trim()) problems.push("whitespace");
if (excuse.includes("\n")) problems.push("newline");
if (problems.length > 0) {
  console.error("bad entry: " + problems.join(", "));
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse.length + " chars written to entry.txt");
