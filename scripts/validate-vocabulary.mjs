import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "src/data/vocabulary.ts");
const source = readFileSync(file, "utf8");
const pattern = /\{ id: (\d+), hanzi: "((?:\\\\.|[^"])*)", pinyin: "((?:\\\\.|[^"])*)", meaning: "((?:\\\\.|[^"])*)".*?tags: (\[[^\]]*\]), sourceId: "([^"]+)" \}/g;
const records = [...source.matchAll(pattern)].map((match) => ({
  id: Number(match[1]),
  hanzi: match[2],
  pinyin: match[3],
  meaning: match[4],
  tags: JSON.parse(match[5]),
  sourceId: match[6],
}));

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};

assert(records.length === 300, `Expected 300 HSK 3.0 Level 1 words, found ${records.length}.`);
assert(new Set(records.map((word) => word.id)).size === records.length, "Duplicate vocabulary IDs found.");
assert(new Set(records.map((word) => word.sourceId)).size === records.length, "Duplicate source IDs found.");
assert(new Set(records.map((word) => word.hanzi)).size === records.length, "Duplicate headwords found.");

for (const [index, word] of records.entries()) {
  assert(word.id === 1001 + index, `Unexpected or out-of-order ID at entry ${index + 1}: ${word.id}.`);
  assert(Boolean(word.hanzi.trim()), `Missing Hanzi at entry ${index + 1}.`);
  assert(Boolean(word.pinyin.trim()), `Missing pinyin for ${word.hanzi || index + 1}.`);
  assert(Boolean(word.meaning.trim()), `Missing Thai meaning for ${word.hanzi || index + 1}.`);
  assert(word.tags.length > 0, `Missing topic tags for ${word.hanzi || index + 1}.`);
  assert(word.sourceId.startsWith("hsk3-"), `Unexpected source ID for ${word.hanzi || index + 1}.`);
}

if (errors.length) {
  console.error("Vocabulary validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Vocabulary validation passed: ${records.length} unique HSK 3.0 Level 1 entries.`);
}
