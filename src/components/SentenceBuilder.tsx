import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, RotateCcw, Shuffle } from "lucide-react";
import type { Vocabulary } from "../data/vocabulary";
import { shuffleSentenceTokens, tokenizeChineseSentence } from "../utils/sentence";
import "./SentenceBuilder.css";

type Props = {
  words: Vocabulary[];
  dictionary: Vocabulary[];
  onComplete: (correct: number, total: number) => void;
};
type Puzzle = { word: Vocabulary; answer: string[] };

export default function SentenceBuilder({ words, dictionary, onComplete }: Props) {
  const puzzles = useMemo(() => {
    const known = [...new Set(dictionary.map((word) => word.hanzi).filter(Boolean))];
    const seen = new Set<string>();
    return words.filter((word) => word.example?.trim()).flatMap((word) => {
      if (seen.has(word.example)) return [];
      seen.add(word.example);
      const answer = tokenizeChineseSentence(word.example, known);
      return answer.length >= 4 && answer.length <= 18 ? [{ word, answer }] : [];
    });
  }, [words, dictionary]);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [pieces, setPieces] = useState<string[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [resultSent, setResultSent] = useState(false);
  const questionTotal = Math.min(5, puzzles.length);
  const current = puzzles.length ? puzzles[questionIndex % puzzles.length] : null;
  const chosenSentence = selected.map((index) => pieces[index]).join("");

  useEffect(() => {
    setQuestionIndex(0);
    setPieces([]);
    setSelected([]);
    setChecked(false);
    setIsCorrect(false);
    setScore(0);
    setFinished(false);
    setResultSent(false);
  }, [puzzles]);

  useEffect(() => {
    if (!current) return;
    setPieces(shuffleSentenceTokens(current.answer));
    setSelected([]);
    setChecked(false);
    setIsCorrect(false);
  }, [questionIndex, current]);

  function choosePiece(index: number) {
    if (checked || selected.includes(index)) return;
    setSelected((old) => [...old, index]);
  }

  function removePiece(position: number) {
    if (checked) return;
    setSelected((old) => old.filter((_, index) => index !== position));
  }

  function checkAnswer() {
    if (!current || checked || selected.length !== pieces.length) return;
    const correct = chosenSentence === current.word.example;
    setIsCorrect(correct);
    setChecked(true);
    if (correct) setScore((value) => value + 1);
  }

  function nextQuestion() {
    if (!checked) return;
    if (questionIndex + 1 >= questionTotal) {
      const finalScore = score;
      setFinished(true);
      if (!resultSent) {
        setResultSent(true);
        onComplete(finalScore, questionTotal);
      }
      return;
    }
    setQuestionIndex((value) => value + 1);
  }

  if (!current) {
    return <section className="surface-card sentence-builder-card"><h2>ยังไม่มีตัวอย่างประโยคที่เหมาะสำหรับแบบฝึกนี้</h2><p>เลือกคำศัพท์มากขึ้น หรือเปลี่ยนระดับ HSK แล้วลองอีกครั้ง</p></section>;
  }

  if (finished) {
    return (
      <section className="surface-card sentence-builder-card sentence-result">
        <div className="sentence-builder-kicker">SENTENCE BUILDING · RESULT</div>
        <div className="sentence-result-score">{score}<span> / {questionTotal}</span></div>
        <h2>จบแบบฝึกสร้างประโยคแล้ว</h2>
        <p>คะแนนนี้ถูกบันทึกแยกจากการจำคำศัพท์และการฟัง</p>
        <button type="button" onClick={() => { setQuestionIndex(0); setPieces(shuffleSentenceTokens(puzzles[0]?.answer ?? [])); setSelected([]); setChecked(false); setIsCorrect(false); setScore(0); setFinished(false); setResultSent(false); }}>
          <RotateCcw size={15}/> ฝึกชุดเดิมอีกครั้ง
        </button>
      </section>
    );
  }

  return (
    <section className="surface-card sentence-builder-card">
      <div className="sentence-builder-header">
        <div>
          <div className="section-kicker">SENTENCE BUILDING · HSK 3.0</div>
          <h2>เรียงคำให้เป็นประโยค</h2>
          <p>แตะชิ้นส่วนด้านล่างตามลำดับที่ถูกต้อง แล้วตรวจคำตอบ</p>
        </div>
        <span className="sentence-builder-count">ข้อ {questionIndex + 1} / {questionTotal}</span>
      </div>
      <div className="sentence-target-word">
        <strong>{current.word.hanzi}</strong>
        <div><b>{current.word.pinyin}</b><span>{current.word.meaning}</span><small>คำเป้าหมาย · HSK {current.word.hskLevel}</small></div>
      </div>
      <div className="sentence-answer-area">
        <small>ประโยคของคุณ · แตะคำเพื่อเอาออกได้ก่อนตรวจ</small>
        <div className="sentence-answer-line">
          {selected.length ? selected.map((pieceIndex, order) => (
            <button type="button" key={pieceIndex} disabled={checked} onClick={() => removePiece(order)}>{pieces[pieceIndex]}</button>
          )) : <span>เลือกชิ้นส่วนเพื่อสร้างประโยค…</span>}
        </div>
      </div>
      <div className="sentence-piece-area">
        <div className="sentence-piece-heading"><b>ชิ้นส่วนคำ</b><span>{selected.length} / {pieces.length}</span></div>
        <div className="sentence-pieces">
          {pieces.map((piece, index) => (
            <button type="button" key={index} disabled={checked || selected.includes(index)} className={selected.includes(index) ? "used" : ""} onClick={() => choosePiece(index)}>{piece}</button>
          ))}
        </div>
      </div>
      {checked && (
        <div className={isCorrect ? "sentence-feedback correct" : "sentence-feedback incorrect"}>
          <b>{isCorrect ? "ถูกต้อง! เรียงประโยคได้ดีมาก" : "ยังไม่ถูก ลองสังเกตเฉลยแล้วจำรูปประโยคนี้ไว้"}</b>
          <strong>{current.word.example}</strong>
          <span>{current.word.examplePinyin}</span>
          <small>{current.word.exampleMeaningLanguage === "en" ? "English source translation" : "คำแปลไทยฉบับร่าง"} · {current.word.exampleMeaning}</small>
        </div>
      )}
      <div className="sentence-builder-actions">
        <button type="button" onClick={() => { setSelected([]); setChecked(false); setIsCorrect(false); }} disabled={!selected.length || checked}><RotateCcw size={14}/> ล้างลำดับ</button>
        <button type="button" onClick={() => { setPieces(shuffleSentenceTokens(current.answer)); setSelected([]); setChecked(false); setIsCorrect(false); }} disabled={checked}><Shuffle size={14}/> สุ่มใหม่</button>
        {!checked
          ? <button type="button" className="primary" onClick={checkAnswer} disabled={selected.length !== pieces.length}><Check size={14}/> ตรวจคำตอบ</button>
          : <button type="button" className="primary" onClick={nextQuestion}> {questionIndex + 1 >= questionTotal ? "ดูคะแนน" : "ข้อต่อไป"} <ArrowRight size={14}/></button>}
      </div>
      <p className="sentence-builder-note">ประโยคใช้จากตัวอย่างในคลังคำศัพท์ ระบบแบ่งชิ้นส่วนจากคำศัพท์ที่มี และอาจแยกตัวที่ไม่รู้จักเป็นอักษรเดี่ยว</p>
    </section>
  );
}
