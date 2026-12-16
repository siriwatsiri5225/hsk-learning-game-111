
import { useState } from "react";
import { vocabulary } from "../data/vocabulary";

type QuizGameProps = {
  onComplete?: (correct: number, total: number) => void;
};

export default function QuizGame({ onComplete }: QuizGameProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = vocabulary[questionIndex % vocabulary.length];

  const options = [
    { id: 0, text: question.meaning },
    {
      id: 1,
      text: vocabulary[(questionIndex + 1) % vocabulary.length].meaning,
    },
    {
      id: 2,
      text: vocabulary[(questionIndex + 2) % vocabulary.length].meaning,
    },
    {
      id: 3,
      text: vocabulary[(questionIndex + 3) % vocabulary.length].meaning,
    },
  ];

  function chooseAnswer(index: number) {
    if (selected !== null) return;

    setSelected(index);

    if (index === 0) {
      setCorrectCount((old) => old + 1);
    }
  }

  function nextQuestion() {
    if (questionIndex === 4) {
      const result = correctCount + (selected === 0 ? 1 : 0);
      setFinished(true);
      onComplete?.(result, 5);
      return;
    }

    setQuestionIndex((old) => old + 1);
    setSelected(null);
  }

  function restart() {
    setQuestionIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <section className="word-card">
        <div className="big-icon">🏆</div>
        <h2>จบแบบทดสอบแล้ว!</h2>
        <div className="meaning">
          {correctCount}/{5}
        </div>
        <p>ตอบถูก {correctCount} ข้อ</p>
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
      <p className="muted">ข้อ {questionIndex + 1} จาก 5</p>

      <div className="hanzi">{question.hanzi}</div>
      <div className="pinyin">{question.pinyin}</div>

      <p>คำนี้มีความหมายว่าอะไร?</p>

      <div className="quiz-options">
        {options.map((option) => {
          const isCorrect = option.id === 0;
          const isSelected = selected === option.id;

          let className = "quiz-option";

          if (selected !== null && isCorrect) {
            className += " correct";
          } else if (isSelected) {
            className += " incorrect";
          }

          return (
            <button
              key={`${questionIndex}-${option.id}`}
              className={className}
              onClick={() => chooseAnswer(option.id)}
              disabled={selected !== null}
            >
              {option.text}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <button className="primary-button wide" onClick={nextQuestion}>
          {questionIndex === 4 ? "ดูผลลัพธ์" : "ข้อต่อไป"}
        </button>
      )}
    </section>
  );
}
