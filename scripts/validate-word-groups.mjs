// Structural validation for the Daily Word Groups puzzle bank.
// Run: node scripts/validate-word-groups.mjs
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/data/word-groups-puzzles.ts", import.meta.url), "utf8");
const groupRe = /\{ name: ("(?:[^"\\]|\\.)*"), clue: ("(?:[^"\\]|\\.)*"), words: \[([^\]]*)\] \}/g;
const groups = [...src.matchAll(groupRe)].map((m) => ({
  name: JSON.parse(m[1]),
  clue: JSON.parse(m[2]),
  words: [...m[3].matchAll(/"([^"]+)"/g)].map((w) => w[1]),
}));

const errors = [];
if (groups.length % 3 !== 0) errors.push(`group count ${groups.length} is not a multiple of 3`);
const puzzles = [];
for (let i = 0; i < groups.length; i += 3) puzzles.push(groups.slice(i, i + 3));

const seenPuzzles = new Map();
const seenGroups = new Map();
const wordCount = new Map();
puzzles.forEach((puzzle, pi) => {
  const words = puzzle.flatMap((g) => g.words);
  if (puzzle.length !== 3) errors.push(`puzzle ${pi + 1}: ${puzzle.length} groups`);
  for (const g of puzzle) {
    if (g.words.length !== 4) errors.push(`puzzle ${pi + 1} "${g.name}": ${g.words.length} words`);
    if (!g.clue.trim()) errors.push(`puzzle ${pi + 1} "${g.name}": missing clue`);
    const gk = [...g.words].sort().join(",");
    if (seenGroups.has(gk)) errors.push(`duplicate group "${g.name}" in puzzles ${seenGroups.get(gk)} and ${pi + 1}`);
    seenGroups.set(gk, pi + 1);
  }
  if (words.length !== 12 || new Set(words).size !== 12)
    errors.push(`puzzle ${pi + 1}: expected 12 unique words, got ${new Set(words).size} unique of ${words.length}`);
  for (const w of words) {
    if (!/^[A-Z]+$/.test(w)) errors.push(`puzzle ${pi + 1}: word "${w}" is not plain uppercase letters`);
    wordCount.set(w, (wordCount.get(w) ?? 0) + 1);
  }
  const pk = [...words].sort().join(",");
  if (seenPuzzles.has(pk)) errors.push(`duplicate puzzle: ${seenPuzzles.get(pk)} and ${pi + 1}`);
  seenPuzzles.set(pk, pi + 1);
});

console.log(
  `${puzzles.length} puzzles, ${groups.length} groups, ${wordCount.size} unique words, ` +
    `${[...wordCount.values()].reduce((a, b) => a + b, 0)} word slots, ` +
    `max word reuse ${Math.max(...wordCount.values())}, longest word ${Math.max(...[...wordCount.keys()].map((w) => w.length))} letters`,
);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("OK: 3x4 structure, 12 unique words per puzzle, no duplicate puzzles or groups, consistent casing");
