import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "src/data/vocabulary.ts");
const source = readFileSync(file, "utf8");
const pattern = /\{ id: (\d+), hanzi: "((?:\\.|[^"])*)", pinyin: "((?:\\.|[^"])*)", meaning: "((?:\\.|[^"])*)", example: "((?:\\.|[^"])*)", examplePinyin: "((?:\\.|[^"])*)", exampleMeaning: "((?:\\.|[^"])*)", exampleMeaningLanguage: "([^"]+)", exampleTranslationStatus: "([^"]+)", category: "((?:\\.|[^"])*)", hskLevel: 1, partOfSpeech: "((?:\\.|[^"])*)".*?tags: (\[[^\]]*\]), sourceId: "([^"]+)" \}/g;
const records = [...source.matchAll(pattern)].map((match) => ({
  id: Number(match[1]),
  hanzi: match[2],
  pinyin: match[3],
  meaning: match[4],
  example: match[5],
  examplePinyin: match[6],
  exampleMeaning: match[7],
  exampleMeaningLanguage: match[8],
  exampleTranslationStatus: match[9],
  category: match[10],
  partOfSpeech: match[11],
  tags: JSON.parse(match[12]),
  sourceId: match[13],
}));

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};

assert(records.length === 300, "Expected 300 HSK 3.0 Level 1 words, found " + records.length + ".");
assert(new Set(records.map((word) => word.id)).size === records.length, "Duplicate vocabulary IDs found.");
assert(new Set(records.map((word) => word.sourceId)).size === records.length, "Duplicate source IDs found.");
assert(new Set(records.map((word) => word.hanzi)).size === records.length, "Duplicate headwords found.");

for (const [index, word] of records.entries()) {
  const label = word.hanzi || (index + 1);
  assert(word.id === 1001 + index, "Unexpected or out-of-order ID at entry " + (index + 1) + ": " + word.id + ".");
  assert(Boolean(word.hanzi.trim()), "Missing Hanzi at entry " + (index + 1) + ".");
  assert(Boolean(word.pinyin.trim()), "Missing pinyin for " + label + ".");
  assert(Boolean(word.meaning.trim()), "Missing Thai meaning for " + label + ".");
  assert(Boolean(word.example.trim()), "Missing Chinese example for " + label + ".");
  assert(Boolean(word.examplePinyin.trim()), "Missing example pinyin for " + label + ".");
  assert(Boolean(word.exampleMeaning.trim()), "Missing Thai example translation for " + label + ".");
  assert(word.exampleMeaningLanguage === "th", "Example translation must be labelled Thai for " + label + ".");
  assert(word.exampleTranslationStatus === "ai-draft-needs-review",
    "Example translation must remain labelled as an unreviewed draft for " + label + ".");
  assert(Boolean(word.category.trim()), "Missing category for " + label + ".");
  assert(Boolean(word.partOfSpeech.trim()), "Missing part of speech for " + label + ".");
  assert(!/[名动数助形代量副介连前缀后缀叹]/.test(word.partOfSpeech),
    "Untranslated part-of-speech abbreviation for " + label + ": " + word.partOfSpeech + ".");
  assert(word.tags.length > 0, "Missing topic tags for " + label + ".");
  assert(word.sourceId.startsWith("hsk3-"), "Unexpected source ID for " + label + ".");
}

if (errors.length) {
  console.error("Vocabulary validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Vocabulary validation passed: " + records.length + " unique HSK 3.0 Level 1 entries with Thai glosses, Thai example drafts, pinyin, examples, and translated parts of speech.");
}
