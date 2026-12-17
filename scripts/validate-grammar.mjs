import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.cwd(), "src/data/grammar.ts");
const source = readFileSync(file, "utf8");
const ids = [...source.matchAll(/id: "(G\d+)"/g)].map((match) => match[1]);
const lessonCount = ids.length;
const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };

assert(lessonCount === 18, "Expected 18 original starter grammar lessons, found " + lessonCount + ".");
assert(new Set(ids).size === lessonCount, "Duplicate grammar lesson IDs found.");

const requiredLessons = Array.from({ length: 18 }, (_, index) => "G" + String(index + 1).padStart(2, "0"));
assert(JSON.stringify(ids) === JSON.stringify(requiredLessons), "Grammar lesson IDs are missing or out of sequence.");

const lessonBlocks = source.split(/\n  \{\n    id: "G\d+"/).slice(1);
for (const [index, block] of lessonBlocks.entries()) {
  const id = requiredLessons[index];
  const pattern = block.match(/pattern: "([^"]+)"/)?.[1] ?? "";
  const explanation = block.match(/explanation: "([^"]+)"/)?.[1] ?? "";
  const category = block.match(/category: "([^"]+)"/)?.[1] ?? "";
  const tip = block.match(/tip: "([^"]+)"/)?.[1] ?? "";
  const question = block.match(/question: "([^"]+)"/)?.[1] ?? "";
  const feedback = block.match(/feedback: "([^"]+)"/)?.[1] ?? "";
  const answerIndex = Number(block.match(/answerIndex: (\d+)/)?.[1] ?? -1);
  const options = [...block.matchAll(/options: \[([^\]]+)\]/g)][0]?.[1] ?? "";
  const optionCount = [...options.matchAll(/"[^"]+"/g)].length;
  const examples = [...block.matchAll(/\{ chinese: "([^"]+)", pinyin: "([^"]+)", meaning: "([^"]+)" \}/g)];
  assert(Boolean(pattern), id + " is missing a grammar pattern.");
  assert(Boolean(explanation), id + " is missing its Thai explanation.");
  assert(Boolean(category), id + " is missing a category.");
  assert(Boolean(tip), id + " is missing its learning tip.");
  assert(Boolean(question), id + " is missing a quiz question.");
  assert(Boolean(feedback), id + " is missing answer feedback.");
  assert(optionCount === 4, id + " must have four answer options.");
  assert(Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex < 4, id + " has an invalid answer index.");
  assert(examples.length >= 2, id + " must include at least two examples.");
  for (const [exampleIndex, example] of examples.entries()) {
    assert(Boolean(example[1].trim()), id + " has an empty Chinese example at " + (exampleIndex + 1) + ".");
    assert(Boolean(example[2].trim()), id + " has an empty pinyin example at " + (exampleIndex + 1) + ".");
    assert(Boolean(example[3].trim()), id + " has an empty Thai translation at " + (exampleIndex + 1) + ".");
  }
}

if (errors.length) {
  console.error("Grammar validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Grammar validation passed: " + lessonCount + " original starter lessons with examples and answer keys.");
}
