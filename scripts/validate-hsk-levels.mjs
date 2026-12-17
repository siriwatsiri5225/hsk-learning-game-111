import fs from "node:fs";
import path from "node:path";

const expected = new Map([[2,200],[3,500],[4,1000],[5,1600],[6,1800]]);
const seen = new Set();
let thaiDraftCount = 0;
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

    if (level === 2) {
      if (word.meaningLanguage !== "th" || word.exampleMeaningLanguage !== "th") {
        throw new Error(`HSK 2 must provide Thai meaning and example translation: ${label}`);
      }
      if (!word.meaning?.trim() || !word.exampleMeaning?.trim()) {
        throw new Error(`Missing Thai translation on ${label}`);
      }
      if (word.translationStatus !== "ai-draft-needs-review") {
        throw new Error(`HSK 2 translations must remain labelled as unreviewed drafts: ${label}`);
      }
      thaiDraftCount += 1;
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
if (thaiDraftCount !== 200) throw new Error(`Expected 200 HSK 2 Thai draft translations, found ${thaiDraftCount}`);
console.log(`HSK 2 Thai translations: ${thaiDraftCount}/200 draft entries (editorial review still required)`);
console.log(`HSK 3–6 English pending Thai localization: ${englishPendingCount} entries`);
console.log("HSK 1–6 expansion data checks passed.");
