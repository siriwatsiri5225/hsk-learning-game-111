import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const temp = mkdtempSync(join(tmpdir(), "academy-logic-"));
const compile = (relativePath) => {
  const input = readFileSync(join(process.cwd(), relativePath), "utf8");
  const output = ts.transpileModule(input, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
      strict: true,
    },
  }).outputText;
  const outputPath = join(temp, relativePath.split("/").at(-1).replace(/\.ts$/, ".mjs"));
  writeFileSync(outputPath, output, "utf8");
  return outputPath;
};

try {
  const reviewPath = compile("src/utils/review.ts");
  const sentencePath = compile("src/utils/sentence.ts");
  const storagePath = compile("src/utils/storage.ts");
  const review = await import(pathToFileURL(reviewPath).href);
  const sentence = await import(pathToFileURL(sentencePath).href);
  const storage = await import(pathToFileURL(storagePath).href);

  const sentenceOne = "我们一起学习中文。";
  const sentenceOneTokens = sentence.tokenizeChineseSentence(sentenceOne, ["我们", "一起", "学习", "中文"]);
  assert.deepEqual(sentenceOneTokens, ["我们", "一起", "学习", "中文", "。"]);
  assert.equal(sentenceOneTokens.join(""), sentenceOne, "Tokenization must preserve the original sentence exactly.");
  const sentenceTwo = "我爱中国！";
  const sentenceTwoTokens = sentence.tokenizeChineseSentence(sentenceTwo, ["我", "爱", "中国"]);
  assert.deepEqual(sentenceTwoTokens, ["我", "爱", "中国", "！"]);
  assert.equal(sentenceTwoTokens.join(""), sentenceTwo);
  const fresh = review.createReview(1001);
  assert.equal(fresh.state, "learning");
  assert.equal(fresh.correctCount, 0);
  assert.equal(review.isDueForReview(fresh), true);

  const good1 = review.updateReview(fresh, "good");
  assert.equal(good1.interval, 1);
  assert.equal(good1.state, "reviewing");
  const good2 = review.updateReview(good1, "good");
  assert.equal(good2.interval, 2);
  const good3 = review.updateReview(good2, "good");
  assert.equal(good3.interval, 4);
  const good4 = review.updateReview(good3, "good");
  assert.equal(good4.state, "known");
  assert.equal(good4.interval, 8);

  const hard = review.updateReview(good1, "hard");
  assert.equal(hard.interval, 2);
  const easy = review.updateReview(fresh, "easy");
  assert.equal(easy.interval, 2);
  const again = review.updateReview(good4, "again");
  assert.equal(again.interval, 0);
  assert.equal(again.state, "learning");
  assert.equal(again.wrongCount, 1);
  assert.equal(again.correctCount, good4.correctCount);
  assert.equal(review.isDueForReview(again), true);

  let progress = {
    learnedIds: [], backlogIds: [], exp: 0, goal: 7, correct: 0, attempts: 0,
    listeningCorrect: 0, listeningAttempts: 0, restDays: [0, 6], streak: 0,
    lastStudyDate: "", todayCount: 0, todayDate: "2026-12-17",
  };
  progress = storage.markStudyActivity(progress, new Date(2026, 11, 18, 12));
  assert.equal(progress.streak, 1);
  const sameDay = storage.markStudyActivity(progress, new Date(2026, 11, 18, 20));
  assert.equal(sameDay.streak, 1);
  const nextDay = storage.markStudyActivity(progress, new Date(2026, 11, 19, 12));
  assert.equal(nextDay.streak, 2);

  const beforeRest = { ...progress, streak: 4, lastStudyDate: "2026-12-18", restDays: [6, 0] };
  const afterRest = storage.markStudyActivity(beforeRest, new Date(2026, 11, 20, 12));
  assert.equal(afterRest.streak, 5, "A scheduled Saturday rest day should preserve the streak.");

  const missedDay = { ...progress, streak: 4, lastStudyDate: "2026-12-17", restDays: [0, 6] };
  const afterMissedDay = storage.markStudyActivity(missedDay, new Date(2026, 11, 19, 12));
  assert.equal(afterMissedDay.streak, 1, "A missed non-rest day should reset the streak.");

  const invalidDate = { ...progress, streak: 9, lastStudyDate: "not-a-date" };
  const afterInvalidDate = storage.markStudyActivity(invalidDate, new Date(2026, 11, 20, 12));
  assert.equal(afterInvalidDate.streak, 1);

  // Legacy vocabulary IDs must be migrated in every list that can drive a queue or statistic.
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const backupWindow = globalThis.window;
  const legacyPayload = {
    learnedIds: [1, 1, 11],
    backlogIds: [2, 2, 12],
    todayReviewedIds: [3, 3, 13],
    weekReviewedIds: [4, 4, 14],
    writingPracticedIds: [5, 5, 15],
    writingNeedsPracticeIds: [6, 6, 16],
    writingCharacterStats: {
      "我": { attempts: 3, completions: 2, mistakes: 4, strokeMistakes: { "1": 2, "0": 99, "bad": 7 }, lastPracticedAt: "2026-12-20T05:00:00.000Z" },
      "invalid": { attempts: 9, completions: 9, mistakes: 0, strokeMistakes: {}, lastPracticedAt: "" }
    },
    todayDate: today,
    weekKey: storage.getWeekKey(now),
  };
  globalThis.window = { localStorage: { getItem: (key) => key === "hsk-learning-game-progress" ? JSON.stringify(legacyPayload) : null } };
  try {
    const migrated = storage.loadProgress();
    assert.deepEqual(migrated.learnedIds, [1146, 11]);
    assert.deepEqual(migrated.backlogIds, [1221, 12]);
    assert.deepEqual(migrated.todayReviewedIds, [1200, 13]);
    assert.deepEqual(migrated.weekReviewedIds, [1204, 14]);
    assert.deepEqual(migrated.writingPracticedIds, [1071, 15]);
    assert.deepEqual(migrated.writingNeedsPracticeIds, [1188, 16]);
    assert.equal(migrated.writingAttempts, 0);
    assert.equal(migrated.writingRecognized, 0);
    assert.deepEqual(migrated.writingCharacterStats, {
      "我": { attempts: 3, completions: 2, mistakes: 4, strokeMistakes: { "1": 2 }, lastPracticedAt: "2026-12-20T05:00:00.000Z" }
    });
  } finally {
    if (backupWindow === undefined) delete globalThis.window;
    else globalThis.window = backupWindow;
  }
  let writingStatsProgress = storage.loadProgress();
  writingStatsProgress = storage.recordCharacterWritingEvent(writingStatsProgress, "汉", "attempt");
  writingStatsProgress = storage.recordCharacterWritingEvent(writingStatsProgress, "汉", "mistake", 2);
  writingStatsProgress = storage.recordCharacterWritingEvent(writingStatsProgress, "汉", "complete");
  assert.deepEqual(writingStatsProgress.writingCharacterStats["汉"], {
    attempts: 1, completions: 1, mistakes: 1, strokeMistakes: { "2": 1 },
    lastPracticedAt: writingStatsProgress.writingCharacterStats["汉"].lastPracticedAt,
  });
  assert.equal(writingStatsProgress.writingCharacterStats["汉"].lastPracticedAt.length > 0, true);
  console.log("Learning logic validation passed: spaced review, sentence tokenization, streaks, save migration, and per-character stroke analytics.");
} catch (error) {
  console.error("Learning logic validation failed:");
  console.error(error);
  process.exitCode = 1;
} finally {
  rmSync(temp, { recursive: true, force: true });
}
