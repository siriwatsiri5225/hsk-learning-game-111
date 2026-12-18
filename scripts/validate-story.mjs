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

const expectedScenes = ["arrival", "lin", "meiling", "lunch", "chen", "kai", "mystery", "orientation-fair", "language-club", "archive-clue", "rainy-evening", "system-message", "study-group", "festival-committee", "hidden-archive", "festival-stage", "next-page"];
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
    assert(player.includes('src="/characters/protagonist.svg"'), "Protagonist portrait is not used by the StoryPlayer.");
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
assert(app.includes("<StoryPlayer onComplete={handleStoryComplete} onRelationshipChange={setRelationshipScores}/>"), "Story player is not connected to the app.");
assert(app.includes("progress.learnedIds.length>=5"), "Story unlock is not tied to retained vocabulary.");

// Keep every character-to-character relationship effect attached to a real story choice.
const bondPairs = [...player.matchAll(/\{ id: "([^"]+)", first: "([^"]+)", second: "([^"]+)", initialScore: (\d+)/g)];
const bondIds = bondPairs.map((match) => match[1]);
assert(bondPairs.length === 10 && new Set(bondIds).size === 10,
  `Expected 10 unique character relationship pairs, found ${bondPairs.length}.`);
for (const [, id, first, second, initialScore] of bondPairs) {
  assert(first !== second, `Relationship pair ${id} points to the same character twice.`);
  assert(Number(initialScore) >= 0 && Number(initialScore) <= 10, `Relationship pair ${id} has an invalid initial score.`);
}

const mappingBlock = player.match(/const choiceBondChanges:[\s\S]*?= \{([\s\S]*?)\n\};/);
assert(Boolean(mappingBlock), "Character relationship choice mapping is missing.");
if (mappingBlock) {
  const validChoiceKeys = new Set();
  for (let index = 0; index < sceneIds.length; index += 1) {
    const sceneStart = story.indexOf('id: "' + sceneIds[index] + '"');
    const nextSceneStart = index + 1 < sceneIds.length
      ? story.indexOf('id: "' + sceneIds[index + 1] + '"', sceneStart + 1)
      : story.length;
    const sceneText = story.slice(sceneStart, nextSceneStart < 0 ? story.length : nextSceneStart);
    const ids = [...sceneText.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
    for (const choiceId of ids.slice(1)) validChoiceKeys.add(sceneIds[index] + ":" + choiceId);
  }
  const mappedKeys = [...mappingBlock[1].matchAll(/"([^"]+):([^"]+)":\s*\{/g)]
    .map((match) => match[1] + ":" + match[2]);
  for (const key of mappedKeys) {
    assert(validChoiceKeys.has(key), `Character relationship effect references an unknown story choice: ${key}.`);
  }
}
assert(player.includes('contentVersion: 2'), "Story save version is missing.");
assert(player.includes('parsed.completed === true && parsed.contentVersion !== 2'), "Completed Chapter 1 saves are not migrated into Chapter 2.");
assert(player.includes('migratedCompletedChapterOne ? lineLimit'), "Completed Chapter 1 saves do not resume from the old final scene.");
assert(player.includes("onRelationshipChange?.(relationships)"), "Story relationship changes are not synchronized to the app.");
assert(app.includes("onRelationshipChange={setRelationshipScores}"), "App does not receive relationship updates from the story.");
if (errors.length) {
  console.error("Story/content validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Story validation passed: ${sceneIds.length} ordered scenes, ${new Set(speakers).size} speakers, ${chineseLines.length} bilingual learning lines, and 6 portrait assets.`);
}
