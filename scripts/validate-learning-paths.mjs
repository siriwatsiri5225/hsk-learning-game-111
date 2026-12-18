import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { matchesSituation, situationTopics } from "../src/data/learningPaths.mjs";

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "academy-learning-paths-"));
try {
  const source = fs.readFileSync(path.resolve("src/data/vocabulary.ts"), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const compiledPath = path.join(temp, "vocabulary.mjs");
  fs.writeFileSync(compiledPath, compiled, "utf8");
  const { vocabulary: levelOne } = await import(pathToFileURL(compiledPath).href);

  const levels = [levelOne];
  for (let level = 2; level <= 6; level += 1) {
    const rows = JSON.parse(fs.readFileSync(path.resolve("public/data", `hsk${level}.json`), "utf8"));
    assert.ok(Array.isArray(rows), `HSK ${level} data must be an array.`);
    assert.ok(rows.every((word) => word.hskLevel === level), `HSK ${level} must contain only matching level records.`);
    levels.push(rows);
  }
  const allWords = levels.flat();
  assert.equal(allWords.length, 5400, "Learning situations must be connected to the complete HSK 1–6 dataset.");

  const ids = situationTopics.map((item) => item.id);
  assert.equal(ids.length, 8, "Expected eight curated learning situations.");
  assert.equal(new Set(ids).size, ids.length, "Situation IDs must be unique.");

  const availableTags = new Set(allWords.flatMap((word) => Array.isArray(word.tags) ? word.tags : []));
  for (const item of situationTopics) {
    assert.ok(item.label.trim(), `${item.id} must have a visible label.`);
    assert.ok(item.tags.length > 0, `${item.id} must define at least one tag.`);
    for (const tag of item.tags) {
      assert.ok(availableTags.has(tag), `Situation ${item.id} uses an unknown vocabulary tag: ${tag}`);
    }
    const matching = allWords.filter((word) => matchesSituation(word, item.id));
    assert.ok(matching.length > 0, `Situation ${item.id} must return vocabulary across HSK 1–6.`);
    assert.ok(matching.every((word) => word.tags.some((tag) => item.tags.includes(tag))));
  }

  const campus = allWords.filter((word) => matchesSituation(word, "campus"));
  const campusLevels = new Set(campus.map((word) => word.hskLevel));
  assert.ok(campusLevels.size >= 2, "Campus situation should combine records from multiple HSK levels.");
  assert.equal(matchesSituation(levelOne[0], "not-a-real-situation"), false, "Unknown filters must not silently show every word.");
  assert.equal(matchesSituation(levelOne[0], "all"), true);
  console.log(`Learning-path validation passed: ${allWords.length} HSK 1–6 records, ${situationTopics.length} situations, and tags verified across levels.`);
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
