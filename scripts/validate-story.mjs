import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const storyPath = resolve(root, "src/data/story.ts");
const appPath = resolve(root, "src/App.tsx");
const playerPath = resolve(root, "src/components/StoryPlayer.tsx");
const story = readFileSync(storyPath, "utf8");
const app = readFileSync(appPath, "utf8");
const player = readFileSync(playerPath, "utf8");
const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };

const expectedScenes = ["arrival", "lin", "meiling", "lunch", "chen", "kai", "mystery", "orientation-fair", "language-club", "archive-clue", "rainy-evening", "system-message"];
const sceneIds = [...story.matchAll(/^    id: "([^"]+)",$/gm)].map((match) => match[1]);
assert(JSON.stringify(sceneIds) === JSON.stringify(expectedScenes),
  `Story scenes are missing, duplicated, or out of order: ${sceneIds.join(", ")}.`);

const allowedSpeakers = new Set(["narrator", "protagonist", "lin", "meiling", "yuqi", "chen", "kai"]);
const speakers = [...story.matchAll(/speaker: "([^"]+)"/g)].map((match) => match[1]);
for (const speaker of speakers) {
  assert(allowedSpeakers.has(speaker), `Unknown story speaker: ${speaker}.`);
}

for (const character of ["lin", "meiling", "yuqi", "chen", "kai", "protagonist"]) {
  const image = resolve(root, `public/characters/${character}.svg`);
  assert(existsSync(image), `Missing portrait asset: public/characters/${character}.svg`);
  if (character === "protagonist") {
    assert(player.includes("characters/" + "${line.speaker}" + ".svg"), "Protagonist portrait is not used by the StoryPlayer.");
  } else {
    assert(app.includes(`id:"${character}"`), `Missing character profile in App.tsx: ${character}.`);
  }
}

const chineseLines = [...story.matchAll(/chinese: "([^"]+)"/g)].map((match) => match[1]);
const pinyinLines = [...story.matchAll(/pinyin: "([^"]+)"/g)].map((match) => match[1]);
const translations = [...story.matchAll(/translation: "([^"]+)"/g)].map((match) => match[1]);
assert(chineseLines.length >= 3, `Expected at least 3 Chinese story-learning lines, found ${chineseLines.length}.`);
assert(chineseLines.length === pinyinLines.length, "A Chinese story line is missing matching pinyin.");
assert(chineseLines.length === translations.length, "A Chinese story line is missing a Thai translation.");

for (const [index, text] of chineseLines.entries()) {
  assert(Boolean(text.trim()), `Empty Chinese story line at index ${index + 1}.`);
  assert(Boolean(pinyinLines[index]?.trim()), `Empty pinyin at story line ${index + 1}.`);
  assert(Boolean(translations[index]?.trim()), `Empty Thai translation at story line ${index + 1}.`);
}

assert(story.includes('id: "mystery"'), "Chapter ending mystery scene is missing.");
assert(story.includes('id: "arrival"'), "Chapter opening scene is missing.");
assert(app.includes("<StoryPlayer onComplete={handleStoryComplete}/>"), "Story player is not connected to the app.");
assert(app.includes("progress.learnedIds.length>=5"), "Story unlock is not tied to retained vocabulary.");

if (errors.length) {
  console.error("Story/content validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Story validation passed: ${sceneIds.length} ordered scenes, ${new Set(speakers).size} speakers, ${chineseLines.length} bilingual learning lines, and 6 portrait assets.`);
}
