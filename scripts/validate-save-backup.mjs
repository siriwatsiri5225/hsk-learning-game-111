import assert from "node:assert/strict";
import {
  SAVE_KEYS,
  getBackupStats,
  isValidSaveValue,
  parseBackup,
} from "../src/utils/saveBackup.mjs";

const expectedKeys = [
  "hsk-learning-game-progress",
  "hsk-learning-game-reviews",
  "love-language-academy-story-v1",
  "love-language-daily-character-talks-v1",
  "love-language-character-routes-v1",
  "love-language-campus-day-v1",
  "love-language-campus-event-hub-v1",
  "love-language-vocabulary-sets-v1",
];
assert.deepEqual([...SAVE_KEYS], expectedKeys, "Every app localStorage store must be covered exactly once.");
assert.equal(new Set(SAVE_KEYS).size, 8, "Save key list must not contain duplicates.");

const eventSave = {
  dailyDate: "2026-12-18",
  dailyChoiceId: "search-together",
  dailyHistory: [
    { date: "2026-12-18", eventId: "lost-notebook", choiceId: "search-together" },
  ],
  festivalWeek: "2026-W51",
  festivalChoiceId: null,
  festivalHistory: [],
};
assert.equal(isValidSaveValue("love-language-campus-event-hub-v1", eventSave), true);
assert.equal(isValidSaveValue("love-language-campus-event-hub-v1", {
  ...eventSave,
  dailyHistory: [{ date: "2026-12-18", eventId: "lost-notebook" }],
}), false, "History entries missing a choice ID must be rejected.");
assert.equal(isValidSaveValue("love-language-campus-event-hub-v1", {
  ...eventSave,
  festivalChoiceId: 17,
}), false, "Festival choice IDs must be nullable strings.");
assert.equal(isValidSaveValue("love-language-campus-event-hub-v1", {
  ...eventSave,
  festivalHistory: "not-an-array",
}), false);

const validSaves = {
  "hsk-learning-game-progress": JSON.stringify({ learnedIds: [1, 2] }),
  "hsk-learning-game-reviews": JSON.stringify({ "1": { state: "learning" } }),
  "love-language-academy-story-v1": JSON.stringify({ chapter: 2 }),
  "love-language-daily-character-talks-v1": JSON.stringify({}),
  "love-language-character-routes-v1": JSON.stringify({}),
  "love-language-campus-day-v1": JSON.stringify({}),
  "love-language-campus-event-hub-v1": JSON.stringify(eventSave),
  "love-language-vocabulary-sets-v1": JSON.stringify([{ id: "set-1" }]),
};
const fullBackup = parseBackup({
  format: "love-language-academy-save",
  version: 1,
  exportedAt: "2026-12-18T00:00:00.000Z",
  saves: validSaves,
});
assert.equal(Object.keys(fullBackup.saves).length, 8);
assert.equal(fullBackup.saves["love-language-campus-event-hub-v1"], validSaves["love-language-campus-event-hub-v1"]);
assert.deepEqual(getBackupStats(fullBackup.saves), {
  learned: 2,
  reviews: 1,
  studySets: 1,
  sections: 8,
});

// Backward compatibility: version-1 backups created before the campus event store
// was added must still restore their seven recognized stores.
const legacySaves = { ...validSaves };
delete legacySaves["love-language-campus-event-hub-v1"];
const legacyBackup = parseBackup({
  format: "love-language-academy-save",
  version: 1,
  saves: legacySaves,
});
assert.equal(Object.keys(legacyBackup.saves).length, 7);
assert.equal(Object.hasOwn(legacyBackup.saves, "love-language-campus-event-hub-v1"), false);

assert.throws(() => parseBackup({
  format: "love-language-academy-save",
  version: 1,
  saves: { "love-language-campus-event-hub-v1": JSON.stringify({ dailyHistory: [] }) },
}), /รูปแบบข้อมูลเซฟในหมวดนี้ไม่ถูกต้อง/);
assert.throws(() => parseBackup({
  format: "love-language-academy-save",
  version: 1,
  saves: { "love-language-campus-event-hub-v1": "{broken json" },
}), /ไฟล์อาจเสียหายหรือถูกแก้ไข/);
assert.throws(() => parseBackup({
  format: "love-language-academy-save",
  version: 1,
  saves: { "unknown-local-store": "{}" },
}), /ไม่พบข้อมูลเซฟที่รู้จัก/);
assert.throws(() => parseBackup({
  format: "love-language-academy-save",
  version: 2,
  saves: validSaves,
}), /รุ่นที่รองรับ/);

console.log("Save backup validation passed: all 8 stores, campus daily/weekly event history, malformed-data rejection, full backup stats, and 7-store legacy compatibility.");
