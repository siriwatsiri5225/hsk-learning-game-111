import fs from "node:fs";
import path from "node:path";
const expected = new Map([[2,200],[3,500],[4,1000],[5,1600],[6,1800]]);
const seen = new Set();
for (const [level,count] of expected) {
  const file = path.resolve("public/data", `hsk${level}.json`);
  const rows = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!Array.isArray(rows) || rows.length !== count) throw new Error(`HSK ${level}: expected ${count} entries, found ${rows?.length ?? "invalid"}`);
  for (const word of rows) {
    if (word.hskLevel !== level) throw new Error(`Wrong level on ${word.sourceId}: expected ${level}`);
    if (word.id !== 1000 + word.sourceNo) throw new Error(`Unstable app ID on ${word.sourceId}`);
    if (!word.hanzi || !word.pinyin || !word.sourceId) throw new Error(`Missing core field on ${word.sourceId}`);
    if (word.meaningLanguage !== "en" || word.translationStatus !== "needs-thai-review") throw new Error(`English source definition must remain labelled for Thai review: ${word.sourceId}`);
    if (seen.has(word.id)) throw new Error(`Duplicate app ID: ${word.id}`);
    seen.add(word.id);
  }
  console.log(`HSK ${level}: ${rows.length} entries validated`);
}
if (seen.size !== 5100) throw new Error(`Expected 5,100 Level 2–6 entries, found ${seen.size}`);
console.log("HSK 1–6 expansion data checks passed (HSK 1 remains covered by validate-vocabulary.mjs).");
