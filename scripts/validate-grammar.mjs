import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const temp = mkdtempSync(join(tmpdir(), "academy-grammar-"));
const sourcePath = join(process.cwd(), "src/data/grammar.ts");
const syllabusPath = join(process.cwd(), "src/data/grammarSyllabus.ts");
const hsk2SyllabusPath = join(process.cwd(), "src/data/grammarSyllabusHsk2.ts");
const hsk3SyllabusPath = join(process.cwd(), "src/data/grammarSyllabusHsk3.ts");
const hsk3GrammarPath = join(process.cwd(), "src/data/grammarHsk3.ts");
const hsk4GrammarPath = join(process.cwd(), "src/data/grammarHsk4.ts");
const hsk5GrammarPath = join(process.cwd(), "src/data/grammarHsk5.ts");
const hsk6GrammarPath = join(process.cwd(), "src/data/grammarHsk6.ts");
const hsk6SyllabusPath = join(process.cwd(), "src/data/grammarSyllabusHsk6.ts");
const hsk5SyllabusPath = join(process.cwd(), "src/data/grammarSyllabusHsk5.ts");
const hsk4SyllabusPath = join(process.cwd(), "src/data/grammarSyllabusHsk4.ts");
try {
  const source = readFileSync(sourcePath, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
      strict: true,
    },
  }).outputText;
  const compiledPath = join(temp, "grammar.mjs");
  writeFileSync(compiledPath, compiled, "utf8");
  const { hsk1Grammar, hsk2Grammar } = await import(pathToFileURL(compiledPath).href);
  const hsk3GrammarSource = readFileSync(hsk3GrammarPath, "utf8");
  const hsk3GrammarCompiled = ts.transpileModule(hsk3GrammarSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true } }).outputText;
  const hsk3GrammarCompiledPath = join(temp, "grammarHsk3.mjs");
  writeFileSync(hsk3GrammarCompiledPath, hsk3GrammarCompiled, "utf8");
  const { hsk3Grammar } = await import(pathToFileURL(hsk3GrammarCompiledPath).href);
  const hsk4GrammarSource = readFileSync(hsk4GrammarPath, "utf8");
  const hsk4GrammarCompiled = ts.transpileModule(hsk4GrammarSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true } }).outputText;
  const hsk4GrammarCompiledPath = join(temp, "grammarHsk4.mjs");
  writeFileSync(hsk4GrammarCompiledPath, hsk4GrammarCompiled, "utf8");
  const { hsk4Grammar } = await import(pathToFileURL(hsk4GrammarCompiledPath).href);
  const hsk5GrammarSource = readFileSync(hsk5GrammarPath, "utf8");
  const hsk5GrammarCompiled = ts.transpileModule(hsk5GrammarSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true } }).outputText;
  const hsk5GrammarCompiledPath = join(temp, "grammarHsk5.mjs");
  writeFileSync(hsk5GrammarCompiledPath, hsk5GrammarCompiled, "utf8");
  const { hsk5Grammar } = await import(pathToFileURL(hsk5GrammarCompiledPath).href);
  const hsk6GrammarSource = readFileSync(hsk6GrammarPath, "utf8");
  const hsk6GrammarCompiled = ts.transpileModule(hsk6GrammarSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true } }).outputText;
  const hsk6GrammarCompiledPath = join(temp, "grammarHsk6.mjs");
  writeFileSync(hsk6GrammarCompiledPath, hsk6GrammarCompiled, "utf8");
  const { hsk6Grammar } = await import(pathToFileURL(hsk6GrammarCompiledPath).href);
  const syllabusSource = readFileSync(syllabusPath, "utf8");
  const syllabusCompiled = ts.transpileModule(syllabusSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true },
  }).outputText;
  const syllabusCompiledPath = join(temp, "grammarSyllabus.mjs");
  writeFileSync(syllabusCompiledPath, syllabusCompiled, "utf8");
  const { hsk1GrammarSyllabus } = await import(pathToFileURL(syllabusCompiledPath).href);
  const hsk2SyllabusSource = readFileSync(hsk2SyllabusPath, "utf8");
  const hsk2SyllabusCompiled = ts.transpileModule(hsk2SyllabusSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true },
  }).outputText;
  const hsk2SyllabusCompiledPath = join(temp, "grammarSyllabusHsk2.mjs");
  writeFileSync(hsk2SyllabusCompiledPath, hsk2SyllabusCompiled, "utf8");
  const { hsk2GrammarSyllabus } = await import(pathToFileURL(hsk2SyllabusCompiledPath).href);

  const levels = [
    { label: "HSK 1", lessons: hsk1Grammar, expectedCount: 70, expectedIds: Array.from({ length: 70 }, (_, i) => "G" + String(i + 1).padStart(2, "0")) },
    { label: "HSK 2", lessons: hsk2Grammar, expectedCount: 76, expectedIds: Array.from({ length: 76 }, (_, i) => "H2-" + String(i + 1).padStart(2, "0")) },
    { label: "HSK 3", lessons: hsk3Grammar, expectedCount: 73, expectedIds: Array.from({ length: 73 }, (_, i) => "H3-" + String(i + 1).padStart(2, "0")) },
    { label: "HSK 4", lessons: hsk4Grammar, expectedCount: 16, expectedIds: Array.from({ length: 16 }, (_, i) => "H4-" + String(i + 1).padStart(2, "0")) },
    { label: "HSK 5", lessons: hsk5Grammar, expectedCount: 12, expectedIds: Array.from({ length: 12 }, (_, i) => "H5-" + String(i + 1).padStart(2, "0")) },
    { label: "HSK 6", lessons: hsk6Grammar, expectedCount: 10, expectedIds: Array.from({ length: 10 }, (_, i) => "H6-" + String(i + 1).padStart(2, "0")) },
  ];
  const allIds = new Set();
  for (const level of levels) {
    assert.ok(Array.isArray(level.lessons), level.label + " lesson data must be an array.");
    assert.equal(level.lessons.length, level.expectedCount, level.label + " lesson count changed unexpectedly.");
    assert.deepEqual(level.lessons.map((lesson) => lesson.id), level.expectedIds, level.label + " IDs must be complete and ordered.");

    for (const lesson of level.lessons) {
      assert.ok(!allIds.has(lesson.id), "Duplicate lesson ID: " + lesson.id);
      allIds.add(lesson.id);
      for (const field of ["title", "category", "pattern", "explanation", "tip", "question", "feedback"]) {
        assert.ok(typeof lesson[field] === "string" && lesson[field].trim().length > 0, lesson.id + " is missing " + field + ".");
      }
      assert.ok(Array.isArray(lesson.examples) && lesson.examples.length >= 2, lesson.id + " needs at least two examples.");
      for (const [index, example] of lesson.examples.entries()) {
        for (const field of ["chinese", "pinyin", "meaning"]) {
          assert.ok(typeof example[field] === "string" && example[field].trim().length > 0,
            lesson.id + " example " + (index + 1) + " is missing " + field + ".");
        }
      }
      assert.ok(Array.isArray(lesson.options) && lesson.options.length === 4, lesson.id + " must have four answer choices.");
      assert.ok(lesson.options.every((option) => typeof option === "string" && option.trim().length > 0), lesson.id + " has an empty answer choice.");
      assert.ok(Number.isInteger(lesson.answerIndex) && lesson.answerIndex >= 0 && lesson.answerIndex < 4,
        lesson.id + " has an invalid answer index.");
      assert.equal(new Set(lesson.options).size, 4, lesson.id + " must have four distinct answer choices.");
    }
    console.log(level.label + ": " + level.lessons.length + " lessons, examples, feedback, and answer keys validated.");
  }

  assert.equal(hsk1GrammarSyllabus.length, 70, "HSK 1 syllabus must contain 70 topic points.");
  assert.deepEqual(hsk1GrammarSyllabus.map((point) => point.id), Array.from({ length: 70 }, (_, i) => "S" + String(i + 1).padStart(3, "0")), "Syllabus topic IDs must be complete and ordered.");
  const categoryCounts = new Map();
  for (const point of hsk1GrammarSyllabus) {
    assert.ok(point.title && point.category && point.lessonId, "Every syllabus point must have a title, category, and lesson link.");
    categoryCounts.set(point.category, (categoryCounts.get(point.category) ?? 0) + 1);
    assert.ok(hsk1Grammar.some((lesson) => lesson.id === point.lessonId), point.id + " links to a missing lesson: " + point.lessonId);
  }
  assert.deepEqual([...categoryCounts.values()], [2, 25, 7, 7, 20, 5, 4], "HSK 1 syllabus category totals changed unexpectedly.");
  console.log("HSK 1 syllabus: 70 topic points, 7 categories, and lesson links validated.");

  assert.equal(hsk2GrammarSyllabus.length, 72, "HSK 2 syllabus must contain 72 topic points.");
  assert.deepEqual(hsk2GrammarSyllabus.map((point) => point.id), Array.from({ length: 72 }, (_, i) => "H2S" + String(i + 1).padStart(3, "0")), "HSK 2 syllabus topic IDs must be complete and ordered.");
  const hsk2CategoryCounts = new Map();
  for (const point of hsk2GrammarSyllabus) {
    assert.ok(point.title && point.category && point.lessonId, "Every HSK 2 syllabus point must have a title, category, and lesson link.");
    hsk2CategoryCounts.set(point.category, (hsk2CategoryCounts.get(point.category) ?? 0) + 1);
    assert.ok(hsk2Grammar.some((lesson) => lesson.id === point.lessonId), point.id + " links to a missing HSK 2 lesson: " + point.lessonId);
  }
  assert.deepEqual([...hsk2CategoryCounts.values()], [34, 8, 5, 6, 16, 2, 1], "HSK 2 syllabus category totals changed unexpectedly.");
  console.log("HSK 2 syllabus: 72 topic points, 7 categories, and lesson links validated.");

  const hsk3SyllabusSource = readFileSync(hsk3SyllabusPath, "utf8");
  const hsk3SyllabusCompiled = ts.transpileModule(hsk3SyllabusSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true },
  }).outputText;
  const hsk3SyllabusCompiledPath = join(temp, "grammarSyllabusHsk3.mjs");
  writeFileSync(hsk3SyllabusCompiledPath, hsk3SyllabusCompiled, "utf8");
  const { hsk3GrammarSyllabus } = await import(pathToFileURL(hsk3SyllabusCompiledPath).href);
  assert.equal(hsk3GrammarSyllabus.length, 96, "HSK 3 syllabus must contain 96 topic points.");
  assert.deepEqual(hsk3GrammarSyllabus.map((point) => point.id), Array.from({ length: 96 }, (_, i) => "H3S" + String(i + 1).padStart(3, "0")), "HSK 3 syllabus IDs must be complete and ordered.");
  const hsk3CategoryCounts = new Map();
  const hsk3LinkedLessons = new Set();
  for (const point of hsk3GrammarSyllabus) {
    assert.ok(point.title && point.category && point.lessonId, "Every HSK 3 point must have a title, category, and lesson link.");
    hsk3CategoryCounts.set(point.category, (hsk3CategoryCounts.get(point.category) ?? 0) + 1);
    assert.ok(hsk3Grammar.some((lesson) => lesson.id === point.lessonId), point.id + " links to a missing HSK 3 lesson: " + point.lessonId);
    hsk3LinkedLessons.add(point.lessonId);
  }
  assert.deepEqual([...hsk3CategoryCounts.values()], [2, 29, 12, 10, 11, 30, 2], "HSK 3 syllabus category totals changed unexpectedly.");
  assert.equal(hsk3LinkedLessons.size, 73, "Every HSK 3 lesson should be represented in the topic map.");
  console.log("HSK 3 syllabus: 96 topic points, 7 categories, and 73 focused lessons validated.");
  const hsk4GrammarSyllabusSource = readFileSync(hsk4SyllabusPath, "utf8");
  const hsk4GrammarSyllabusCompiled = ts.transpileModule(hsk4GrammarSyllabusSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true },
  }).outputText;
  const hsk4GrammarSyllabusCompiledPath = join(temp, "grammarSyllabusHsk4.mjs");
  writeFileSync(hsk4GrammarSyllabusCompiledPath, hsk4GrammarSyllabusCompiled, "utf8");
  const { hsk4GrammarSyllabus } = await import(pathToFileURL(hsk4GrammarSyllabusCompiledPath).href);
  assert.equal(hsk4GrammarSyllabus.length, 95, "HSK 4 syllabus must contain 95 topic points.");
  assert.deepEqual(hsk4GrammarSyllabus.map((point) => point.id), Array.from({ length: 95 }, (_, i) => "H4S" + String(i + 1).padStart(3, "0")), "HSK 4 syllabus IDs must be complete and ordered.");
  const hsk4CategoryCounts = new Map();
  const hsk4LinkedLessons = new Set();
  for (const point of hsk4GrammarSyllabus) {
    assert.ok(point.title && point.category && point.lessonId, "Every HSK 4 point must have a title, category, and lesson link.");
    hsk4CategoryCounts.set(point.category, (hsk4CategoryCounts.get(point.category) ?? 0) + 1);
    assert.ok(hsk4Grammar.some((lesson) => lesson.id === point.lessonId), point.id + " links to a missing HSK 4 lesson: " + point.lessonId);
    hsk4LinkedLessons.add(point.lessonId);
  }
  assert.deepEqual([...hsk4CategoryCounts.values()], [23, 20, 11, 12, 26, 3], "HSK 4 syllabus category totals changed unexpectedly.");
  assert.equal(hsk4LinkedLessons.size, 16, "Every HSK 4 focused lesson should be represented in the topic map.");
  console.log("HSK 4 syllabus: 95 topic points, 6 groups, and 16 focused lessons validated.");
  const hsk5SyllabusSource = readFileSync(hsk5SyllabusPath, "utf8");
  const hsk5SyllabusCompiled = ts.transpileModule(hsk5SyllabusSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true },
  }).outputText;
  const hsk5SyllabusCompiledPath = join(temp, "grammarSyllabusHsk5.mjs");
  writeFileSync(hsk5SyllabusCompiledPath, hsk5SyllabusCompiled, "utf8");
  const { hsk5GrammarSyllabus } = await import(pathToFileURL(hsk5SyllabusCompiledPath).href);
  assert.equal(hsk5GrammarSyllabus.length, 70, "HSK 5 syllabus must contain 70 topic points.");
  assert.deepEqual(hsk5GrammarSyllabus.map((point) => point.id), Array.from({ length: 70 }, (_, i) => "H5S" + String(i + 1).padStart(3, "0")), "HSK 5 syllabus IDs must be complete and ordered.");
  const hsk5CategoryCounts = new Map();
  const hsk5LinkedLessons = new Set();
  for (const point of hsk5GrammarSyllabus) {
    assert.ok(point.title && point.category && point.lessonId, "Every HSK 5 point must have a title, category, and lesson link.");
    hsk5CategoryCounts.set(point.category, (hsk5CategoryCounts.get(point.category) ?? 0) + 1);
    assert.ok(hsk5Grammar.some((lesson) => lesson.id === point.lessonId), point.id + " links to a missing HSK 5 lesson: " + point.lessonId);
    hsk5LinkedLessons.add(point.lessonId);
  }
  assert.deepEqual([...hsk5CategoryCounts.values()], [18, 12, 11, 14, 11, 4], "HSK 5 syllabus category totals changed unexpectedly.");
  assert.equal(hsk5LinkedLessons.size, 12, "Every HSK 5 focused lesson should be represented in the topic map.");
  console.log("HSK 5 syllabus: 70 topic points, 6 groups, and 12 focused lessons validated.");
  const hsk6SyllabusSource = readFileSync(hsk6SyllabusPath, "utf8");
  const hsk6SyllabusCompiled = ts.transpileModule(hsk6SyllabusSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022, strict: true },
  }).outputText;
  const hsk6SyllabusCompiledPath = join(temp, "grammarSyllabusHsk6.mjs");
  writeFileSync(hsk6SyllabusCompiledPath, hsk6SyllabusCompiled, "utf8");
  const { hsk6GrammarSyllabus } = await import(pathToFileURL(hsk6SyllabusCompiledPath).href);
  assert.equal(hsk6GrammarSyllabus.length, 50, "HSK 6 syllabus must contain 50 topic points.");
  assert.deepEqual(hsk6GrammarSyllabus.map((point) => point.id), Array.from({ length: 50 }, (_, i) => "H6S" + String(i + 1).padStart(3, "0")), "HSK 6 syllabus IDs must be complete and ordered.");
  const hsk6CategoryCounts = new Map();
  const hsk6LinkedLessons = new Set();
  for (const point of hsk6GrammarSyllabus) {
    assert.ok(point.title && point.category && point.lessonId, "Every HSK 6 point must have a title, category, and lesson link.");
    hsk6CategoryCounts.set(point.category, (hsk6CategoryCounts.get(point.category) ?? 0) + 1);
    assert.ok(hsk6Grammar.some((lesson) => lesson.id === point.lessonId), point.id + " links to a missing HSK 6 lesson: " + point.lessonId);
    hsk6LinkedLessons.add(point.lessonId);
  }
  assert.deepEqual([...hsk6CategoryCounts.values()], [16, 14, 10, 2, 8], "HSK 6 syllabus category totals changed unexpectedly.");
  assert.equal(hsk6LinkedLessons.size, 10, "Every HSK 6 focused lesson should be represented in the topic map.");
  console.log("HSK 6 syllabus: 50 topic points, 5 groups, and 10 focused lessons validated.");
  console.log("Grammar validation passed: 257 structured lessons across HSK 1–6.");
} catch (error) {
  console.error("Grammar validation failed:");
  console.error(error);
  process.exitCode = 1;
} finally {
  rmSync(temp, { recursive: true, force: true });
}
