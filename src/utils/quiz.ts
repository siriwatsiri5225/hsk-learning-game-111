import type { Vocabulary } from "../data/vocabulary";

export type QuizOption = { id: string; text: string; correct: boolean };

/** Fisher–Yates shuffle. Inject random for deterministic tests. */
export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function createOptions(
  question: Vocabulary,
  pool: Vocabulary[],
  random = Math.random,
): QuizOption[] {
  const uniqueMeanings = new Set<string>([question.meaning]);
  const distractors: QuizOption[] = [];
  for (const item of shuffle(pool.filter((entry) => entry.id !== question.id), random)) {
    if (uniqueMeanings.has(item.meaning)) continue;
    uniqueMeanings.add(item.meaning);
    distractors.push({ id: String(item.id), text: item.meaning, correct: false });
    if (distractors.length === 3) break;
  }
  return shuffle(
    [{ id: String(question.id), text: question.meaning, correct: true }, ...distractors],
    random,
  );
}

export function calculateAccuracy(correct: number, total: number): number {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}
