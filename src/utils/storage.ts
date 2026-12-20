export type GameProgress = {
  learnedIds: number[];
  exp: number;
  goal: number;
  correct: number;
  attempts: number;
  todayCount: number;
  todayDate: string;
  todayLearnedIds: number[];
};

const STORAGE_KEY = "hsk-learning-game-progress";

export function getTodayDateKey(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

const defaultProgress: GameProgress = {
  learnedIds: [],
  exp: 0,
  goal: 5,
  correct: 0,
  attempts: 0,
  todayCount: 0,
  todayDate: getTodayDateKey(),
  todayLearnedIds: [],
};

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function loadProgress(): GameProgress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...defaultProgress, learnedIds: [] };

    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ...defaultProgress, learnedIds: [] };
    }

    const data = parsed as Partial<GameProgress>;
    const progress: GameProgress = {
      learnedIds: Array.isArray(data.learnedIds)
        ? [...new Set(data.learnedIds.filter((id): id is number => isFiniteNumber(id)))]
        : [],
      exp: isFiniteNumber(data.exp) && data.exp >= 0 ? data.exp : 0,
      goal: isFiniteNumber(data.goal) && data.goal > 0 ? data.goal : defaultProgress.goal,
      correct: isFiniteNumber(data.correct) && data.correct >= 0 ? data.correct : 0,
      attempts: isFiniteNumber(data.attempts) && data.attempts >= 0 ? data.attempts : 0,
      todayCount: isFiniteNumber(data.todayCount) && data.todayCount >= 0 ? data.todayCount : 0,
      todayDate: typeof data.todayDate === "string" ? data.todayDate : getTodayDateKey(),
      todayLearnedIds: Array.isArray(data.todayLearnedIds)
        ? [...new Set(data.todayLearnedIds.filter((id): id is number => isFiniteNumber(id)))]
        : [],
    };

    if (progress.todayDate !== getTodayDateKey()) {
      progress.todayCount = 0;
      progress.todayLearnedIds = [];
      progress.todayDate = getTodayDateKey();
    }

    return progress;
  } catch {
    return { ...defaultProgress, learnedIds: [] };
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Keep the app usable when browser storage is disabled or full.
  }
}
