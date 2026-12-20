export type ReviewStatus = "again" | "hard" | "good" | "easy";

export type WordReview = {
  wordId: number;
  correctCount: number;
  wrongCount: number;
  interval: number;
  nextReview: string;
  lastReviewed: string;
};

export function createReview(wordId: number): WordReview {
  return {
    wordId,
    correctCount: 0,
    wrongCount: 0,
    interval: 0,
    nextReview: new Date().toISOString(),
    lastReviewed: "",
  };
}

export function updateReview(
  review: WordReview,
  status: ReviewStatus
): WordReview {
  const now = new Date();
  let interval = review.interval;
  let correctCount = review.correctCount;
  let wrongCount = review.wrongCount;

  if (status === "again") {
    interval = 0;
    wrongCount += 1;
  } else if (status === "hard") {
    interval = Math.max(1, interval);
    correctCount += 1;
  } else if (status === "good") {
    interval = interval === 0 ? 1 : interval * 2;
    correctCount += 1;
  } else {
    interval = interval === 0 ? 2 : interval * 3;
    correctCount += 1;
  }

  const nextReview = new Date(now);
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    wordId: review.wordId,
    correctCount,
    wrongCount,
    interval,
    nextReview: nextReview.toISOString(),
    lastReviewed: now.toISOString(),
  };
}

export function isDueForReview(review: WordReview): boolean {
  const nextReviewAt = Date.parse(review.nextReview);
  return Number.isFinite(nextReviewAt) && nextReviewAt <= Date.now();
}

const REVIEW_STORAGE_KEY = "hsk-learning-game-reviews";

export function loadReviews(): Record<number, WordReview> {
  try {
    const saved = localStorage.getItem(REVIEW_STORAGE_KEY);
    if (!saved) return {};

    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const result: Record<number, WordReview> = {};
    for (const [key, value] of Object.entries(parsed)) {
      const item = value as Partial<WordReview> | null;
      const wordId = Number(key);
      if (
        !Number.isFinite(wordId) ||
        !item ||
        typeof item !== "object" ||
        !Number.isFinite(item.correctCount) ||
        !Number.isFinite(item.wrongCount) ||
        !Number.isFinite(item.interval) ||
        typeof item.nextReview !== "string"
      ) {
        continue;
      }
      result[wordId] = {
        wordId,
        correctCount: Math.max(0, item.correctCount as number),
        wrongCount: Math.max(0, item.wrongCount as number),
        interval: Math.max(0, item.interval as number),
        nextReview: item.nextReview,
        lastReviewed: typeof item.lastReviewed === "string" ? item.lastReviewed : "",
      };
    }
    return result;
  } catch {
    return {};
  }
}

export function saveReviews(reviews: Record<number, WordReview>): void {
  try {
    localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Keep the app usable when browser storage is disabled or full.
  }
}
