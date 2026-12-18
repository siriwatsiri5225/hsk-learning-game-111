import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Eraser, RotateCcw, SkipForward } from "lucide-react";
import type { Vocabulary } from "../data/vocabulary";
import type { ReviewStatus } from "../utils/review";
import "./WritingPractice.css";

type Point = { x: number; y: number };
type Stroke = Point[];
type Props = {
  words: Vocabulary[];
  onRate: (wordId: number, status: ReviewStatus) => void;
};

export default function WritingPractice({ words, onRate }: Props) {
  const [position, setPosition] = useState(0);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [activeStroke, setActiveStroke] = useState<Stroke | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);
  const [lastResult, setLastResult] = useState("");
  const [resizeRevision, setResizeRevision] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentWord = words[position % Math.max(words.length, 1)];

  useEffect(() => {
    setPosition(0);
    setStrokes([]);
    setActiveStroke(null);
    setCompleted([]);
    setLastResult("");
  }, [words]);

  useEffect(() => {
    const onResize = () => setResizeRevision((value) => value + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !currentWord) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#e8deca";
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(width / 2, 12);
    ctx.lineTo(width / 2, height - 12);
    ctx.moveTo(12, height / 2);
    ctx.lineTo(width - 12, height / 2);
    ctx.moveTo(12, 12);
    ctx.lineTo(width - 12, height - 12);
    ctx.moveTo(width - 12, 12);
    ctx.lineTo(12, height - 12);
    ctx.stroke();
    ctx.setLineDash([]);

    const sample = currentWord.hanzi;
    const fontSize = Math.min(height * 0.67, width * 0.67 / Math.max(1, [...sample].length));
    ctx.font = fontSize + 'px "Noto Serif SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(156, 132, 91, 0.16)";
    ctx.fillText(sample, width / 2, height / 2, width * 0.82);

    const drawStroke = (stroke: Stroke) => {
      if (!stroke.length) return;
      ctx.beginPath();
      ctx.strokeStyle = "#a48755";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.moveTo(stroke[0].x * width, stroke[0].y * height);
      for (const point of stroke.slice(1)) ctx.lineTo(point.x * width, point.y * height);
      if (stroke.length === 1) {
        ctx.lineTo(stroke[0].x * width + 0.1, stroke[0].y * height + 0.1);
      }
      ctx.stroke();
    };
    strokes.forEach(drawStroke);
    if (activeStroke) drawStroke(activeStroke);
  }, [currentWord, strokes, activeStroke, resizeRevision]);

  function pointFromEvent(event: PointerEvent<HTMLCanvasElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    };
  }

  function beginStroke(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!currentWord) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setActiveStroke([pointFromEvent(event)]);
  }

  function continueStroke(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!activeStroke) return;
    event.preventDefault();
    const next = pointFromEvent(event);
    setActiveStroke((current) => current ? [...current, next] : [next]);
  }

  function finishStroke() {
    if (activeStroke?.length) setStrokes((current) => [...current, activeStroke]);
    setActiveStroke(null);
  }

  function rate(status: ReviewStatus) {
    if (!currentWord) return;
    onRate(currentWord.id, status);
    setCompleted((current) => current.includes(currentWord.id) ? current : [...current, currentWord.id]);
    setLastResult(status === "again" ? "บันทึกแล้ว · เพิ่มคำนี้ไว้ฝึกซ้ำ" : "บันทึกแล้ว · ทำเครื่องหมายว่าจำรูปอักษรได้");
    setStrokes([]);
    setActiveStroke(null);
    setPosition((current) => current + 1);
  }

  if (!currentWord) {
    return <section className="surface-card writing-practice-card"><h2>ยังไม่มีคำศัพท์ให้ฝึกเขียน</h2><p>เลือกคลัง HSK หรือคำศัพท์อย่างน้อยหนึ่งคำก่อนเริ่ม</p></section>;
  }

  return (
    <section className="surface-card writing-practice-card">
      <div className="writing-practice-heading">
        <div>
          <div className="section-kicker">HANZI HANDWRITING PRACTICE</div>
          <h2>คัดอักษรจีนด้วยตัวเอง</h2>
          <p>คัดตามเงาตัวอย่าง แล้วประเมินว่าจำรูปอักษรได้หรือยัง</p>
        </div>
        <span className="writing-practice-count">ฝึกแล้ว {completed.length} คำในรอบนี้</span>
      </div>
      <div className="writing-practice-word">
        <strong className="writing-practice-word-hanzi">{currentWord.hanzi}</strong>
        <div className="writing-practice-word-copy">
          <b>{currentWord.pinyin}</b>
          <span>{currentWord.meaning}</span>
          <small>HSK {currentWord.hskLevel} · {currentWord.partOfSpeech}</small>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="writing-practice-canvas"
        aria-label={"พื้นที่คัดอักษรจีน " + currentWord.hanzi}
        onPointerDown={beginStroke}
        onPointerMove={continueStroke}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
      />
      <div className="writing-practice-actions">
        <button type="button" onClick={() => setStrokes((current) => current.slice(0, -1))} disabled={!strokes.length}><RotateCcw size={14}/> ย้อนหนึ่งขีด</button>
        <button type="button" onClick={() => { setStrokes([]); setActiveStroke(null); }} disabled={!strokes.length && !activeStroke}><Eraser size={14}/> ล้างทั้งหมด</button>
        <button type="button" onClick={() => { setStrokes([]); setActiveStroke(null); setPosition((current) => current + 1); }}><SkipForward size={14}/> ข้ามคำนี้</button>
      </div>
      <div className="writing-practice-rating">
        <button type="button" onClick={() => rate("again")}>ยังจำรูปไม่ได้ · ฝึกซ้ำ</button>
        <button type="button" onClick={() => rate("good")}>จำรูปได้ · บันทึกผล</button>
      </div>
      {lastResult && <p role="status" className="writing-practice-note">{lastResult}</p>}
      <p className="writing-practice-note">หมายเหตุ: เวอร์ชันนี้เป็นพื้นที่คัดและประเมินตนเอง ยังไม่มีระบบรู้จำลายมือหรือให้คะแนนลำดับขีดอัตโนมัติ · เส้นสีจางคือตัวอย่างอ้างอิง ไม่ใช่เส้นทางลำดับขีด</p>
    </section>
  );
}
