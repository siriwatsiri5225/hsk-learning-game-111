import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { writingCharacters } from "../data/writing";

const COMPLETED_KEY = "love-language-writing-completed-v1";
const CANVAS_SIZE = 600;

function loadCompleted(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function WritingLab() {
  const [selectedHanzi, setSelectedHanzi] = useState(writingCharacters[0]?.hanzi ?? "");
  const [showGuide, setShowGuide] = useState(true);
  const [completed, setCompleted] = useState<string[]>(loadCompleted);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  const character = useMemo(
    () => writingCharacters.find((item) => item.hanzi === selectedHanzi) ?? writingCharacters[0],
    [selectedHanzi]
  );

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(completed));
    } catch {
      // Drawing practice remains available when storage is disabled or full.
    }
  }, [completed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (context) context.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  }, [selectedHanzi]);

  function pointFromEvent(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((event.clientY - rect.top) / rect.height) * CANVAS_SIZE,
    };
  }

  function startDrawing(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const point = pointFromEvent(event);
    if (!canvas || !context || !point) return;

    drawingRef.current = true;
    canvas.setPointerCapture(event.pointerId);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineWidth = 10;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = "#f5c76b";
    context.lineTo(point.x + 0.1, point.y + 0.1);
    context.stroke();
  }

  function draw(event: PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const context = canvasRef.current?.getContext("2d");
    const point = pointFromEvent(event);
    if (!context || !point) return;
    context.lineTo(point.x, point.y);
    context.stroke();
  }

  function stopDrawing() {
    drawingRef.current = false;
    const context = canvasRef.current?.getContext("2d");
    context?.closePath();
  }

  function clearCanvas() {
    drawingRef.current = false;
    const context = canvasRef.current?.getContext("2d");
    context?.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  }

  function markCompleted() {
    if (!character) return;
    setCompleted((old) =>
      old.includes(character.hanzi) ? old : [...old, character.hanzi]
    );
  }

  if (!character) return <div>ยังไม่มีตัวอักษรในบทเรียน</div>;

  return (
    <div className="writing-lab">
      <div className="lab-heading">
        <div>
          <div className="eyebrow">HANZI WRITING STUDIO</div>
          <h2>ห้องฝึกเขียนตัวอักษรจีน</h2>
          <p>ดูส่วนประกอบ อ่านลำดับขีด แล้วลองเขียนด้วยมือของตัวเอง</p>
        </div>
        <div className="writing-progress">
          <strong>{completed.length}/{writingCharacters.length}</strong>
          <span>ตัวที่ฝึกแล้ว</span>
        </div>
      </div>

      <div className="writing-method">
        <strong>ฝึกให้จำได้ 3 รอบ</strong>
        <p>รอบ 1 ดูแบบและพูดชื่อขีด · รอบ 2 ปิดตัวอย่างแล้วเขียนจากความจำ · รอบ 3 เขียนพร้อมพูดลำดับขีดออกเสียง</p>
      </div>

      <div className="writing-character-picker">
        {writingCharacters.map((item) => (
          <button
            key={item.hanzi}
            className={selectedHanzi === item.hanzi ? "writing-char-chip active" : "writing-char-chip"}
            onClick={() => setSelectedHanzi(item.hanzi)}
            aria-label={"ฝึกเขียน " + item.hanzi}
          >
            <span>{item.hanzi}</span>
            {completed.includes(item.hanzi) && <small>✓</small>}
          </button>
        ))}
      </div>

      <div className="writing-workspace">
        <div className="writing-canvas-panel">
          <div className="writing-canvas-heading">
            <div>
              <span className="writing-level">HSK {character.level}</span>
              <strong className="writing-current">{character.hanzi}</strong>
              <span>{character.pinyin} · {character.meaning}</span>
            </div>
            <label className="writing-guide-toggle">
              <input
                type="checkbox"
                checked={showGuide}
                onChange={(event) => setShowGuide(event.target.checked)}
              />
              แสดงตัวอย่างจาง ๆ
            </label>
          </div>
          <div className="writing-paper">
            <div className="writing-grid-mark vertical" />
            <div className="writing-grid-mark horizontal" />
            {showGuide && <div className="writing-ghost" aria-hidden="true">{character.hanzi}</div>}
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              className="writing-canvas"
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
              onLostPointerCapture={stopDrawing}
              aria-label="พื้นที่ฝึกเขียนตัวอักษรจีน"
            />
          </div>
          <div className="writing-canvas-actions">
            <button className="writing-clear" onClick={clearCanvas}>ล้างกระดาน</button>
            <button className="writing-complete" onClick={markCompleted}>
              {completed.includes(character.hanzi) ? "✓ ฝึกตัวนี้แล้ว" : "✓ ทำเครื่องหมายว่าฝึกแล้ว"}
            </button>
          </div>
          <small className="writing-note">กระดานนี้ใช้ฝึกเขียนด้วยมือ ยังไม่ตรวจความถูกต้องของลำดับขีดหรือรูปทรงให้อัตโนมัติ</small>
        </div>

        <div className="writing-instructions">
          <section className="writing-info-card">
            <h3>ส่วนประกอบ</h3>
            <p>{character.components}</p>
          </section>
          <section className="writing-info-card">
            <h3>ตำแหน่งและสัดส่วน</h3>
            <p>{character.positionTip}</p>
          </section>
          <section className="writing-info-card writing-memory-card">
            <h3>🧠 เทคนิคจำรูป</h3>
            <p>{character.memoryTip}</p>
          </section>
          <section className="writing-strokes">
            <h3>ลำดับขีด ({character.strokes.length} ขีด)</h3>
            <ol>
              {character.strokes.map((stroke, index) => (
                <li key={stroke}>
                  <span>{index + 1}</span>
                  {stroke}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <section className="writing-rules">
        <h3>กฎพื้นฐานที่ใช้เดาลำดับขีด</h3>
        <div className="writing-rule-grid">
          <div><strong>ซ้าย → ขวา</strong><span>เขียนส่วนซ้ายก่อนส่วนขวา</span></div>
          <div><strong>บน → ล่าง</strong><span>เริ่มจากส่วนที่อยู่ด้านบน</span></div>
          <div><strong>นอน → ตั้ง</strong><span>โดยทั่วไปขีดนอนมาก่อนขีดตั้ง</span></div>
          <div><strong>นอก → ใน</strong><span>เขียนกรอบก่อน แล้วค่อยเขียนด้านใน</span></div>
          <div><strong>ปิดกรอบท้าย</strong><span>กรอบที่ล้อมส่วนประกอบมักปิดหลังเขียนด้านใน</span></div>
          <div><strong>กลาง → ข้าง</strong><span>บางรูปที่สมมาตรให้เขียนส่วนกลางก่อนด้านข้าง</span></div>
        </div>
      </section>
      <p className="writing-footnote">ลำดับขีดจริงของแต่ละตัวต้องยึดตามรูปแบบมาตรฐาน ไม่ควรเดาจากกฎทั่วไปเพียงอย่างเดียว</p>
    </div>
  );
}
