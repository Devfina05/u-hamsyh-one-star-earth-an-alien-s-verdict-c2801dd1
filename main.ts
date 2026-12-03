// One-Star Earth: An Alien's Verdict — make.fun entry.
// A disappointed alien tourist's one-star review of planet Earth,
// in exactly two sentences: 180 characters, 32 words.
// Node stdlib only. Writes the review to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set, for checking outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The locals call it 'rush hour' and then sit in metal boxes for two hours voluntarily. One star; would not recommend this planet's traffic, though the sunsets almost make up for it.";

// The bounty gate: at most two sentences, 1-250 characters.
const MAX_CHARS = 250;
const MAX_SENTENCES = 2;

function validateLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > MAX_CHARS) {
    problems.push(`length ${line.length} outside the 1-${MAX_CHARS} gate`);
  }
  if (/[\r\n]/.test(line)) problems.push("must be exactly one line");
  if (line.trim() !== line) problems.push("must not start or end with whitespace");
  // Count sentences by their ending marks; the review must be exactly two.
  const sentences = line.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length !== MAX_SENTENCES) {
    problems.push(`has ${sentences.length} sentences, expected ${MAX_SENTENCES}`);
  }
  return problems;
}

const problems = validateLine(LINE);
if (problems.length > 0) {
  throw new Error(`invalid review: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const sentenceCount = LINE.split(/(?<=[.!?])\s+/).filter(Boolean).length;
console.error(
  `wrote ${LINE.length}-character, ${sentenceCount}-sentence review to ${outPath}`,
);
