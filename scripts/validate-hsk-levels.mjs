import fs from "node:fs";
import path from "node:path";

const expected = new Map([[2,200],[3,500],[4,1000],[5,1600],[6,1800]]);
const seen = new Set();
const localizedDraftCounts = new Map();
let englishPendingCount = 0;

for (const [level,count] of expected) {
  const file = path.resolve("public/data", `hsk${level}.json`);
  const rows = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!Array.isArray(rows) || rows.length !== count) {
    throw new Error(`HSK ${level}: expected ${count} entries, found ${rows?.length ?? "invalid"}`);
  }

  for (const word of rows) {
    const label = word.sourceId || word.hanzi || "unknown entry";
    if (word.hskLevel !== level) throw new Error(`Wrong level on ${label}: expected ${level}`);
    if (word.id !== 1000 + word.sourceNo) throw new Error(`Unstable app ID on ${label}`);
    if (!word.hanzi || !word.pinyin || !word.sourceId) throw new Error(`Missing core field on ${label}`);
    if (!word.sourceDefinition) throw new Error(`Missing original source definition on ${label}`);
    if (seen.has(word.id)) throw new Error(`Duplicate app ID: ${word.id}`);
    seen.add(word.id);

    if (level === 2 || level === 3) {
      if (word.meaningLanguage !== "th" || word.exampleMeaningLanguage !== "th") {
        throw new Error(`HSK ${level} must provide Thai meaning and example translation: ${label}`);
      }
      if (!word.meaning?.trim() || !word.exampleMeaning?.trim()) {
        throw new Error(`Missing Thai translation on ${label}`);
      }
      if (word.translationStatus !== "ai-draft-needs-review") {
        throw new Error(`HSK ${level} translations must remain labelled as unreviewed drafts: ${label}`);
      }
      localizedDraftCounts.set(level, (localizedDraftCounts.get(level) ?? 0) + 1);
    } else {
      if (word.meaningLanguage !== "en" || word.exampleMeaningLanguage !== "en" ||
          word.translationStatus !== "needs-thai-review") {
        throw new Error(`HSK ${level} source meanings must remain explicitly labelled as English pending Thai review: ${label}`);
      }
      englishPendingCount += 1;
    }
  }
  console.log(`HSK ${level}: ${rows.length} entries validated`);
}

if (seen.size !== 5100) throw new Error(`Expected 5,100 Level 2–6 entries, found ${seen.size}`);
for (const [level,expectedCount] of [[2,200],[3,500]]) {
  const actual = localizedDraftCounts.get(level) ?? 0;
  if (actual !== expectedCount) throw new Error(`Expected ${expectedCount} HSK ${level} Thai draft translations, found ${actual}`);
  console.log(`HSK ${level} Thai draft translations: ${actual}/${expectedCount} (editorial review still required)`);
}
console.log(`HSK 4–6 English pending Thai localization: ${englishPendingCount} entries`);
console.log("HSK 1–6 expansion data checks passed.");
