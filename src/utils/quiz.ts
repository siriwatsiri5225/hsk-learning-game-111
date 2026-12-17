import type { Vocabulary } from "../data/vocabulary";
export type QuizOption = { id: string; text: string; correct: boolean };
export function createOptions(question: Vocabulary, pool: Vocabulary[], random = Math.random): QuizOption[] {
  const distractors = pool.filter((item) => item.id !== question.id && item.meaning !== question.meaning)
    .sort(() => random() - 0.5).slice(0, 3);
  return [{ id: String(question.id), text: question.meaning, correct: true },
    ...distractors.map((item) => ({ id: String(item.id), text: item.meaning, correct: false }))]
    .sort(() => random() - 0.5);
}
export function calculateAccuracy(correct: number, total: number): number {
  return total > 0 ? Math.round(correct / total * 100) : 0;
}