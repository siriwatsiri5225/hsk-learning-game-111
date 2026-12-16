
export type GameProgress = {
  learnedIds: number[];
  exp: number;
  goal: number;
  correct: number;
  attempts: number;
  todayCount: number;
  todayDate: string;
};

const STORAGE_KEY = "hsk-learning-game-progress";

function getToday(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const defaultProgress: GameProgress = {
  learnedIds: [],
  exp: 0,
  goal: 5,
  correct: 0,
  attempts: 0,
  todayCount: 0,
  todayDate: getToday(),
};

export function loadProgress(): GameProgress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return defaultProgress;
    }

    const data = JSON.parse(saved) as GameProgress;

    const progress = {
      ...defaultProgress,
      ...data,
    };

    if (progress.todayDate !== getToday()) {
      progress.todayCount = 0;
      progress.todayDate = getToday();
    }

    return progress;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: GameProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
