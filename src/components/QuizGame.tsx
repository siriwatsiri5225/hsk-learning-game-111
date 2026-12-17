import { useEffect, useMemo, useState } from "react";
import { createOptions, shuffle, type QuizOption } from "../utils/quiz";
import type { Vocabulary } from "../data/vocabulary";

type Props = {
  words: Vocabulary[];
  questionCount: number;
  hintTokens?: number;
  onUseHint?: () => void;
  onComplete?: (correct: number, total: number, mode: "recognition" | "listening") => void;
  mode?: "recognition" | "listening";
};

export default function QuizGame({
  words,
  questionCount,
  hintTokens = 0,
  onUseHint,
  onComplete,
  mode = "recognition",
}: Props) {
  const createQuestionSet = () => shuffle(words).slice(0, Math.min(questionCount, words.length));
  const [questions, setQuestions] = useState(createQuestionSet);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [eliminatedOptionId, setEliminatedOptionId] = useState<string | null>(null);
  const question = questions[index];
  const options = useMemo<QuizOption[]>(
    () => (question ? createOptions(question, words) : []),
    [question, words],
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

  function useHint() {
    if (selected !== null || hintUsed || hintTokens < 1) return;
    const wrongOption = options.find((option) => !option.correct);
    if (!wrongOption) return;
    setEliminatedOptionId(wrongOption.id);
    setHintUsed(true);
    onUseHint?.();
  }

  function answer(id: string) {
    if (selected !== null || finished || id === eliminatedOptionId) return;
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
    setHintUsed(false);
    setEliminatedOptionId(null);
  }

  function restart() {
    setQuestions(createQuestionSet());
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setHintUsed(false);
    setEliminatedOptionId(null);
  }

  if (!question) {
    return <section className="quiz-shell"><h2>ยังไม่มีคำศัพท์ใน HSK ระดับนี้</h2></section>;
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
          <button className="button button-primary" onClick={restart}>สุ่มชุดใหม่ในระดับเดิม</button>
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
                disabled={selected !== null || option.id === eliminatedOptionId}
                hidden={option.id === eliminatedOptionId && selected === null}
              >
                <span>{option.text}</span>
                <span>{selected !== null && option.correct ? "✓" : selected === option.id ? "×" : ""}</span>
              </button>
            ))}
          </div>
          <div className="quiz-hint-row">
            <span>{hintUsed ? "ใช้คำใบ้แล้วในข้อนี้" : "บัตรใบ้ช่วยตัดตัวเลือกที่ไม่ถูก 1 ข้อ"}</span>
            <button type="button" className="quiz-hint-button" onClick={useHint} disabled={selected !== null || hintUsed || hintTokens < 1}>
              ✦ ใช้คำใบ้ · เหลือ {hintTokens}
            </button>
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
