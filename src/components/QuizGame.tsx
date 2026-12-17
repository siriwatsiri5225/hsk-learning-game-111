import { useEffect, useMemo, useState } from "react";
import { vocabulary } from "../data/vocabulary";
import { createOptions, shuffle, type QuizOption } from "../utils/quiz";

type Props = { onComplete?: (correct: number, total: number, mode: "recognition" | "listening") => void; mode?: "recognition" | "listening" };

export default function QuizGame({ onComplete, mode = "recognition" }: Props) {
  const createQuestionSet = () => shuffle(vocabulary).slice(0, Math.min(5, vocabulary.length));
  const [questions, setQuestions] = useState(createQuestionSet);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const options = useMemo<QuizOption[]>(
    () => (question ? createOptions(question, vocabulary) : []),
    [question],
  );
  const chosen = options.find((option) => option.id === selected);

  useEffect(() => () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function playQuestionAudio() {
    if (!question || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(question.hanzi);
    utterance.lang = "zh-CN";
    utterance.rate = 0.78;
    window.speechSynthesis.speak(utterance);
  }

  function answer(id: string) {
    if (selected !== null || finished) return;
    setSelected(id);
    if (options.find((option) => option.id === id)?.correct) {
      setScore((current) => current + 1);
    }
  }

  function next() {
    if (index === questions.length - 1) {
      const finalScore = score;
      setFinished(true);
      onComplete?.(finalScore, questions.length, mode);
      return;
    }
    setIndex((current) => current + 1);
    setSelected(null);
  }

  function restart() {
    setQuestions(createQuestionSet());
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (!question) {
    return <section className="quiz-shell"><h2>ยังไม่มีคำศัพท์สำหรับแบบทดสอบ</h2></section>;
  }

  return (
    <section className="quiz-shell">
      <div className="section-kicker">ACADEMY ASSESSMENT</div>
      {finished ? (
        <>
          <div className="quiz-finish-mark">✦</div>
          <h2>บททดสอบจบแล้ว</h2>
          <div className="quiz-score">{score}<span>/{questions.length}</span></div>
          <p>ตอบถูก {score} ข้อ · {Math.round((score / questions.length) * 100)}%</p>
          <button className="button button-primary" onClick={restart}>ทำอีกครั้ง</button>
        </>
      ) : (
        <>
          <div className="quiz-meta"><span>QUESTION {index + 1}</span><span>{index + 1} / {questions.length}</span></div>
          <div className="quiz-progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
          {mode === "listening" ? (
            <div className="listening-prompt">
              <div className="listening-sound-mark">听</div>
              <h2 className="quiz-question">ฟังเสียงภาษาจีน แล้วเลือกความหมาย</h2>
              <button type="button" className="button button-outline listening-play" onClick={playQuestionAudio}> <span>▶</span> เล่นเสียงอีกครั้ง</button>
            </div>
          ) : (
            <>
              <h2 className="quiz-question">คำว่า <strong>{question.hanzi}</strong> หมายถึงอะไร?</h2>
              <div className="quiz-pinyin">{question.pinyin}</div>
            </>
          )}
          <div className="quiz-options">
            {options.map((option) => (
              <button
                key={option.id}
                className={selected === null ? "quiz-option" : option.correct ? "quiz-option is-correct" : selected === option.id ? "quiz-option is-wrong" : "quiz-option"}
                onClick={() => answer(option.id)}
                disabled={selected !== null}
              >
                <span>{option.text}</span>
                <span>{selected !== null && option.correct ? "✓" : selected === option.id ? "×" : ""}</span>
              </button>
            ))}
          </div>
          {selected !== null && (
            <div className={chosen?.correct ? "quiz-feedback good" : "quiz-feedback bad"}>
              {chosen?.correct ? "ยอดเยี่ยม! ถูกต้อง" : `ยังไม่ถูก คำตอบคือ “${question.meaning}”`}{mode === "listening" && <span className="listening-answer"> {question.hanzi} · {question.pinyin}</span>}
              <button className="button button-primary" onClick={next}>{index === questions.length - 1 ? "ดูผลลัพธ์" : "ข้อต่อไป"}</button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
