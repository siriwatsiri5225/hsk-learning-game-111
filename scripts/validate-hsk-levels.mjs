import fs from "node:fs";
import path from "node:path";

const expected = new Map([[2,200],[3,500],[4,1000],[5,1600],[6,1800]]);
const expectedThaiDrafts = new Map([[2,200],[3,500],[4,1000],[5,1305],[6,240]]);
const expectedEnglishPending = new Map([[5,295],[6,1560]]);
const seen = new Set();
const thaiDraftCounts = new Map();
const englishPendingCounts = new Map();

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

    if (word.translationStatus === "ai-draft-needs-review") {
      if (word.meaningLanguage !== "th" || word.exampleMeaningLanguage !== "th") {
        throw new Error(`Thai draft status requires both Thai fields: ${label}`);
      }
      if (!word.meaning?.trim() || !word.exampleMeaning?.trim()) {
        throw new Error(`Missing Thai translation on ${label}`);
      }
      thaiDraftCounts.set(level, (thaiDraftCounts.get(level) ?? 0) + 1);
    } else if (word.translationStatus === "needs-thai-review") {
      if (word.meaningLanguage !== "en" || word.exampleMeaningLanguage !== "en") {
        throw new Error(`Pending localization must remain explicitly labelled as English: ${label}`);
      }
      englishPendingCounts.set(level, (englishPendingCounts.get(level) ?? 0) + 1);
    } else {
      throw new Error(`Unexpected translation status on ${label}: ${word.translationStatus}`);
    }
  }
  console.log(`HSK ${level}: ${rows.length} entries validated`);
}

if (seen.size !== 5100) throw new Error(`Expected 5,100 Level 2–6 entries, found ${seen.size}`);
for (const [level,expectedCount] of expectedThaiDrafts) {
  const actual = thaiDraftCounts.get(level) ?? 0;
  if (actual !== expectedCount) throw new Error(`Expected ${expectedCount} HSK ${level} Thai draft translations, found ${actual}`);
  console.log(`HSK ${level} Thai draft translations: ${actual}/${expected.get(level)}`);
}
for (const [level,expectedCount] of expectedEnglishPending) {
  const actual = englishPendingCounts.get(level) ?? 0;
  if (actual !== expectedCount) throw new Error(`Expected ${expectedCount} English-pending HSK ${level} entries, found ${actual}`);
  console.log(`HSK ${level} English pending Thai localization: ${actual}/${expected.get(level)}`);
}
const englishPendingTotal = [...englishPendingCounts.values()].reduce((sum,count)=>sum+count,0);
if (englishPendingTotal !== 1855) throw new Error(`Expected 1,855 English-pending entries across HSK 5–6, found ${englishPendingTotal}`);
console.log(`HSK 5–6 English pending Thai localization: ${englishPendingTotal} entries`);
console.log("HSK 1–6 expansion data checks passed.");
