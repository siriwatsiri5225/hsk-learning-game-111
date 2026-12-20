import { useEffect, useState } from "react";
import { sentenceExercises } from "../data/sentenceExercises";

type Rating = "again" | "hard" | "good" | "easy";
type SentenceBuilderLabProps = {
  focusId?: string | null;
  onAnswer: (id: string, correct: boolean, submitted: string) => void;
  onRate: (id: string, rating: Rating) => void;
};

type Feedback = "correct" | "incorrect" | null;

function shuffleIndexes(length: number): number[] {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

function findExerciseIndex(id?: string | null): number {
  if (!id) return 0;
  const index = sentenceExercises.findIndex((item) => item.id === id);
  return index >= 0 ? index : 0;
}

export default function SentenceBuilderLab({
  focusId,
  onAnswer,
  onRate,
}: SentenceBuilderLabProps) {
  const [activeIndex, setActiveIndex] = useState(() => findExerciseIndex(focusId));
  const [shuffledIndexes, setShuffledIndexes] = useState(() =>
    shuffleIndexes(sentenceExercises[findExerciseIndex(focusId)]?.tokens.length ?? 0)
  );
  const [answerIndexes, setAnswerIndexes] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [notice, setNotice] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);

  const exercise = sentenceExercises[activeIndex];

  function resetExercise(index: number) {
    const next = sentenceExercises[index];
    if (!next) return;
    setActiveIndex(index);
    setShuffledIndexes(shuffleIndexes(next.tokens.length));
    setAnswerIndexes([]);
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
    setNotice("");
  }

  useEffect(() => {
    if (!focusId) return;
    resetExercise(findExerciseIndex(focusId));
  }, [focusId]);

  if (!exercise) {
    return <div className="grammar-empty">ยังไม่มีแบบฝึกเรียงประโยค</div>;
  }

  const placed = new Set(answerIndexes);
  const remainingIndexes = shuffledIndexes.filter((index) => !placed.has(index));
  const builtSentence = answerIndexes.map((index) => exercise.tokens[index]).join("");
  const isComplete = answerIndexes.length === exercise.tokens.length;

  function addToken(index: number) {
    if (feedback || showSolution || placed.has(index)) return;
    setAnswerIndexes((current) => [...current, index]);
    setNotice("");
  }

  function removeToken(index: number) {
    if (feedback || showSolution) return;
    setAnswerIndexes((current) => current.filter((item) => item !== index));
    setNotice("");
  }

  function clearAnswer() {
    if (feedback || showSolution) return;
    setAnswerIndexes([]);
    setNotice("");
  }

  function checkAnswer() {
    if (!isComplete) {
      setNotice("ยังเรียงคำไม่ครบ กรุณาเลือกคำให้ครบทุกชิ้นก่อนตรวจ");
      return;
    }

    const correct = answerIndexes.every((index, position) =>
      index === exercise.answerOrder[position]
    );
    setFeedback(correct ? "correct" : "incorrect");
    setAttemptCount((count) => count + 1);
    setCorrectCount((count) => count + (correct ? 1 : 0));
    onAnswer(exercise.id, correct, builtSentence);
  }

  function revealSolution() {
    if (feedback || showSolution) return;
    setAnswerIndexes(exercise.answerOrder);
    setShowSolution(true);
    setNotice("เปิดดูเฉลยแล้ว ลองอ่านออกเสียงและสังเกตตำแหน่งคำ");
  }

  function rateAndNext(rating: Rating) {
    onRate(exercise.id, rating);
    resetExercise((activeIndex + 1) % sentenceExercises.length);
  }

  return (
    <section className="sentence-builder">
      <div className="sentence-builder-heading">
        <div>
          <div className="grammar-example-label">SENTENCE BUILDER</div>
          <h3>ห้องเรียงคำสร้างประโยค</h3>
          <p>เลือกแผ่นคำด้านล่างเพื่อเรียงเป็นประโยคจีนที่ถูกต้อง</p>
        </div>
        <div className="sentence-builder-score">
          <strong>{correctCount}/{attemptCount}</strong>
          <span>ตอบถูกในรอบนี้</span>
        </div>
      </div>

      <div className="sentence-builder-topline">
        <span className="grammar-tag">HSK {exercise.level} · {activeIndex + 1}/{sentenceExercises.length}</span>
        <span>{exercise.grammarFocus}</span>
      </div>
      <h4 className="sentence-builder-title">{exercise.title}</h4>

      <div className="sentence-builder-instruction">
        <strong>โจทย์</strong>
        <span>เรียงคำต่อไปนี้ให้เป็นประโยคตามความหมายที่ถูกต้อง</span>
        <small>{exercise.translation}</small>
      </div>

      <div className="sentence-answer-area">
        <div className="sentence-area-label">ประโยคของฉัน · แตะคำที่วางแล้วเพื่อนำออก</div>
        <div className="sentence-answer-chips">
          {answerIndexes.length === 0 && <span className="sentence-placeholder">เลือกคำจากด้านล่างเพื่อเริ่มเรียงประโยค</span>}
          {answerIndexes.map((index, position) => (
            <button
              key={index}
              className="sentence-answer-chip"
              onClick={() => removeToken(index)}
              disabled={Boolean(feedback) || showSolution}
              aria-label={"นำคำ " + exercise.tokens[index] + " ออกจากตำแหน่งที่ " + (position + 1)}
            >
              {exercise.tokens[index]}
            </button>
          ))}
        </div>
      </div>

      <div className="sentence-token-area">
        <div className="sentence-area-label">คลังคำ · เลือกตามลำดับที่ต้องการ</div>
        <div className="sentence-token-chips">
          {remainingIndexes.map((index) => (
            <button
              key={index}
              className="sentence-token-chip"
              onClick={() => addToken(index)}
              disabled={Boolean(feedback) || showSolution}
            >
              {exercise.tokens[index]}
            </button>
          ))}
          {remainingIndexes.length === 0 && (
            <span className="sentence-all-used">เลือกคำครบแล้ว</span>
          )}
        </div>
      </div>

      <div className="sentence-builder-actions">
        <button className="secondary-button" onClick={clearAnswer} disabled={Boolean(feedback) || showSolution || answerIndexes.length === 0}>
          ล้างคำตอบ
        </button>
        <button className="secondary-button" onClick={() => setShowHint((value) => !value)} disabled={Boolean(feedback) || showSolution}>
          {showHint ? "ซ่อนคำใบ้" : "ดูคำใบ้"}
        </button>
        <button className="secondary-button" onClick={revealSolution} disabled={Boolean(feedback) || showSolution}>
          ดูเฉลย
        </button>
        <button className="primary-button" onClick={checkAnswer} disabled={Boolean(feedback) || showSolution}>
          ตรวจคำตอบ
        </button>
      </div>

      {notice && <p className="sentence-notice">{notice}</p>}
      {showHint && (
        <div className="sentence-hint">
          <strong>คำใบ้</strong>
          <p>{exercise.hint}</p>
        </div>
      )}

      {feedback && (
        <div className={feedback === "correct" ? "grammar-feedback correct sentence-feedback" : "grammar-feedback incorrect sentence-feedback"}>
          <strong>{feedback === "correct" ? "ถูกต้อง เรียงประโยคได้ดี!" : "ยังไม่ถูก ลองสังเกตลำดับคำอีกครั้ง"}</strong>
          <div className="sentence-correct-answer">{exercise.answer}</div>
          <small>{exercise.pinyin}</small>
          <p>{exercise.explanation}</p>
          {feedback === "incorrect" && (
            <button className="secondary-button" onClick={() => resetExercise(activeIndex)}>
              ลองเรียงใหม่อีกครั้ง
            </button>
          )}
        </div>
      )}

      {showSolution && (
        <div className="sentence-hint">
          <strong>เฉลย</strong>
          <div className="sentence-correct-answer">{exercise.answer}</div>
          <small>{exercise.pinyin}</small>
          <p>{exercise.explanation}</p>
        </div>
      )}

      {feedback && (
        <div className="contrast-rating sentence-rating">
          <strong>ประเมินความเข้าใจของตัวเอง</strong>
          <p>เลือกตามความเข้าใจจริงเพื่อกำหนดเวลาทบทวน</p>
          <div className="grammar-rating-buttons">
            {([
              ["again", "✕ ยังจำไม่ได้"],
              ["hard", "◔ ยังยาก"],
              ["good", "✓ พอเข้าใจ"],
              ["easy", "★ เข้าใจดี"],
            ] as [Rating, string][]).map(([rating, label]) => (
              <button key={rating} className={"rating-" + rating} onClick={() => rateAndNext(rating)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="sentence-builder-footer">
        <button
          className="secondary-button"
          onClick={() => resetExercise((activeIndex + sentenceExercises.length - 1) % sentenceExercises.length)}
        >
          ← ข้อก่อนหน้า
        </button>
        <button
          className="primary-button"
          onClick={() => resetExercise((activeIndex + 1) % sentenceExercises.length)}
          disabled={!feedback && !showSolution}
        >
          ข้อถัดไป →
        </button>
      </div>
    </section>
  );
}
