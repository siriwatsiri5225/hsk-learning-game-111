import { useMemo, useState } from "react";
import { vocabulary } from "../data/vocabulary";

type QuizGameProps = {
  onComplete?: (correct: number, total: number) => void;
};

type QuizOption = {
  id: number;
  meaning: string;
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

const QUESTION_COUNT = 5;

export default function QuizGame({ onComplete }: QuizGameProps) {
  const [questionIds, setQuestionIds] = useState(() =>
    shuffle(vocabulary.map((item) => item.id)).slice(0, Math.min(QUESTION_COUNT, vocabulary.length))
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const questionId = questionIds[questionIndex];
  const question = vocabulary.find((item) => item.id === questionId);

  const options = useMemo<QuizOption[]>(() => {
    if (!question) return [];

    const distractors = shuffle(
      vocabulary.filter((item) => item.id !== question.id && item.meaning.trim() !== question.meaning.trim())
    )
      .filter((item, index, items) =>
        items.findIndex((candidate) => candidate.meaning.trim() === item.meaning.trim()) === index
      )
      .slice(0, 3)
      .map((item) => ({ id: item.id, meaning: item.meaning }));

    return shuffle([
      { id: question.id, meaning: question.meaning },
      ...distractors,
    ]);
  }, [question?.id]);

  function chooseAnswer(optionId: number) {
    if (selectedId !== null || !question) return;

    setSelectedId(optionId);
    if (optionId === question.id) {
      setCorrectCount((current) => current + 1);
    }
  }

  function nextQuestion() {
    if (selectedId === null) return;

    if (questionIndex >= questionIds.length - 1) {
      setFinished(true);
      onComplete?.(correctCount, questionIds.length);
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedId(null);
  }

  function restart() {
    setQuestionIds(
      shuffle(vocabulary.map((item) => item.id)).slice(0, Math.min(QUESTION_COUNT, vocabulary.length))
    );
    setQuestionIndex(0);
    setSelectedId(null);
    setCorrectCount(0);
    setFinished(false);
  }

  if (vocabulary.length === 0 || !question) {
    return (
      <section className="word-card">
        <h2>ยังไม่มีคำศัพท์สำหรับแบบทดสอบ</h2>
        <p>เพิ่มคำศัพท์ก่อน แล้วกลับมาทดสอบได้เลย</p>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="word-card">
        <div className="big-icon">🏆</div>
        <h2>จบแบบทดสอบแล้ว!</h2>
        <div className="meaning">
          {correctCount}/{questionIds.length}
        </div>
        <p>ตอบถูก {correctCount} จาก {questionIds.length} ข้อ</p>
        <button className="primary-button wide" onClick={restart}>
          เล่นอีกครั้ง
        </button>
      </section>
    );
  }

  return (
    <section className="word-card">
      <div className="eyebrow">VOCABULARY QUIZ</div>
      <h2>ทดสอบคำศัพท์</h2>
      <p className="muted">ข้อ {questionIndex + 1} จาก {questionIds.length}</p>

      <div className="hanzi">{question.hanzi}</div>
      <div className="pinyin">{question.pinyin}</div>

      <p>คำนี้มีความหมายว่าอะไร?</p>

      <div className="quiz-options">
        {options.map((option, index) => {
          const isCorrect = option.id === question.id;
          const isSelected = selectedId === option.id;
          let className = "quiz-option";

          if (selectedId !== null && isCorrect) {
            className += " correct";
          } else if (isSelected) {
            className += " incorrect";
          }

          return (
            <button
              key={option.id}
              className={className}
              onClick={() => chooseAnswer(option.id)}
              disabled={selectedId !== null}
            >
              {option.meaning}
            </button>
          );
        })}
      </div>

      {selectedId !== null && (
        <button className="primary-button wide" onClick={nextQuestion}>
          {questionIndex === questionIds.length - 1 ? "ดูผลลัพธ์" : "ข้อต่อไป"}
        </button>
      )}
    </section>
  );
}
