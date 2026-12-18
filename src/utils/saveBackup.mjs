export const SAVE_KEYS = Object.freeze([
  "hsk-learning-game-progress",
  "hsk-learning-game-reviews",
  "love-language-academy-story-v1",
  "love-language-daily-character-talks-v1",
  "love-language-character-routes-v1",
  "love-language-campus-day-v1",
  "love-language-campus-event-hub-v1",
  "love-language-vocabulary-sets-v1",
]);

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isDailyHistoryEntry(value) {
  return isRecord(value)
    && isNonEmptyString(value.date)
    && isNonEmptyString(value.eventId)
    && isNonEmptyString(value.choiceId);
}

function isFestivalHistoryEntry(value) {
  return isRecord(value)
    && isNonEmptyString(value.week)
    && isNonEmptyString(value.festivalId)
    && isNonEmptyString(value.choiceId);
}

function isNullableString(value) {
  return value === null || isNonEmptyString(value);
}

export function isValidSaveValue(key, value) {
  switch (key) {
    case "hsk-learning-game-progress":
      return isRecord(value) && Array.isArray(value.learnedIds);
    case "hsk-learning-game-reviews":
    case "love-language-academy-story-v1":
    case "love-language-daily-character-talks-v1":
    case "love-language-character-routes-v1":
    case "love-language-campus-day-v1":
      return isRecord(value);
    case "love-language-campus-event-hub-v1":
      return isRecord(value)
        && isNonEmptyString(value.dailyDate)
        && isNullableString(value.dailyChoiceId)
        && Array.isArray(value.dailyHistory)
        && value.dailyHistory.every(isDailyHistoryEntry)
        && isNonEmptyString(value.festivalWeek)
        && isNullableString(value.festivalChoiceId)
        && Array.isArray(value.festivalHistory)
        && value.festivalHistory.every(isFestivalHistoryEntry);
    case "love-language-vocabulary-sets-v1":
      return Array.isArray(value);
    default:
      return false;
  }
}

export function parseBackup(value) {
  if (!isRecord(value) || value.format !== "love-language-academy-save" || value.version !== 1 || !isRecord(value.saves)) {
    throw new Error("ไฟล์นี้ไม่ใช่ไฟล์สำรองของ Love & Language Academy รุ่นที่รองรับ");
  }

  const saves = {};
  for (const key of SAVE_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(value.saves, key)) continue;
    const raw = value.saves[key];
    if (raw !== null && typeof raw !== "string") {
      throw new Error("ข้อมูลในไฟล์สำรองไม่ถูกต้อง กรุณาเลือกไฟล์ JSON สำรองที่สร้างจากเกมนี้");
    }
    if (typeof raw === "string") {
      try {
        const parsed = JSON.parse(raw);
        if (!isValidSaveValue(key, parsed)) {
          throw new Error("รูปแบบข้อมูลเซฟในหมวดนี้ไม่ถูกต้อง");
        }
      } catch (error) {
        throw new Error(error instanceof Error && error.message === "รูปแบบข้อมูลเซฟในหมวดนี้ไม่ถูกต้อง"
          ? error.message
          : "พบข้อมูลเซฟที่อ่านไม่ได้ ไฟล์อาจเสียหายหรือถูกแก้ไข");
      }
    }
    saves[key] = raw;
  }

  if (Object.keys(saves).length === 0) {
    throw new Error("ไม่พบข้อมูลเซฟที่รู้จักในไฟล์นี้");
  }

  return {
    format: "love-language-academy-save",
    version: 1,
    exportedAt: typeof value.exportedAt === "string" ? value.exportedAt : "",
    saves,
  };
}

export function getBackupStats(saves) {
  const read = (key) => {
    const raw = saves[key];
    if (typeof raw !== "string") return {};
    try {
      const parsed = JSON.parse(raw);
      return isRecord(parsed) ? parsed : {};
    } catch {
      return {};
    }
  };
  const progress = read("hsk-learning-game-progress");
  const reviews = read("hsk-learning-game-reviews");
  const sets = read("love-language-vocabulary-sets-v1");
  return {
    learned: Array.isArray(progress.learnedIds) ? progress.learnedIds.length : 0,
    reviews: Object.keys(reviews).length,
    studySets: Array.isArray(sets) ? sets.length : 0,
    sections: Object.keys(saves).length,
  };
}
