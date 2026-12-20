import { useEffect, useMemo, useState } from "react";
import { grammarContrasts } from "../data/grammarContrasts";

type Rating = "again" | "hard" | "good" | "easy";

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}
type GrammarContrastLabProps = {
  focusId?: string | null;
  onAnswer: (id: string, linkedLessonIds: string[], correct: boolean, chosen: string) => void;
  onRate: (id: string, rating: Rating) => void;
};

const ratingLabels: Record<Rating, string> = {
  again: "ยังสับสน",
  hard: "ยังยาก",
  good: "พอเข้าใจ",
  easy: "เข้าใจดี",
};

export default function GrammarContrastLab({
  focusId,
  onAnswer,
  onRate,
}: GrammarContrastLabProps) {
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = grammarContrasts.findIndex((item) => item.id === focusId);
    return index >= 0 ? index : 0;
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  useEffect(() => {
    if (!focusId) return;
    const index = grammarContrasts.findIndex((item) => item.id === focusId);
    if (index >= 0) {
      setActiveIndex(index);
      setSelectedOption(null);
    }
  }, [focusId]);

  const contrast = grammarContrasts[activeIndex];

  const quizOptions = useMemo(() => {
    if (!contrast) return [];
    return shuffle(
      contrast.options.map((text, originalIndex) => ({ text, originalIndex }))
    );
  }, [contrast?.id]);

  const selected = selectedOption === null ? null : quizOptions[selectedOption];
  const isCorrect = selected !== null && selected.originalIndex === contrast.answer;

  function choose(index: number) {
    if (selectedOption !== null || !contrast) return;
    const option = quizOptions[index];
    if (!option) return;
    const correct = option.originalIndex === contrast.answer;
    setSelectedOption(index);
    setCorrectCount((value) => value + (correct ? 1 : 0));
    setWrongCount((value) => value + (correct ? 0 : 1));
    onAnswer(contrast.id, contrast.linkedLessonIds, correct, option.text);
  }

  function rateAndNext(rating: Rating) {
    if (!contrast) return;
    onRate(contrast.id, rating);
    setSelectedOption(null);
    setActiveIndex((index) => (index + 1) % grammarContrasts.length);
  }

  function goTo(index: number) {
    setActiveIndex(index);
    setSelectedOption(null);
  }

  if (!contrast) return <div className="grammar-empty">ยังไม่มีบทเปรียบเทียบ</div>;

  return (
    <section className="contrast-lab">
      <div className="contrast-heading">
        <div>
          <div className="grammar-example-label">COMMON CONFUSIONS</div>
          <h3>ห้องแยกไวยากรณ์ที่มักสับสน</h3>
          <p>เทียบคำที่คล้ายกันจากบริบท แล้วฝึกเลือกใช้ให้ถูก ไม่ใช่แค่ท่องคำแปล</p>
        </div>
        <div className="contrast-score">
          <strong>{correctCount}/{correctCount + wrongCount}</strong>
          <span>ถูกในรอบนี้</span>
        </div>
      </div>

      <div className="contrast-tips">
        <strong>วิธีฝึก</strong>
        <span>อ่านความต่าง → สังเกตตัวอย่าง → ตัดสินใจจากบริบท → อธิบายเหตุผลด้วยตัวเอง</span>
      </div>

      <div className="contrast-picker" aria-label="เลือกหัวข้อเปรียบเทียบ">
        {grammarContrasts.map((item, index) => (
          <button
            key={item.id}
            className={activeIndex === index ? "contrast-chip active" : "contrast-chip"}
            onClick={() => goTo(index)}
          >
            <small>HSK {item.level}</small>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <article className="contrast-detail">
        <div className="contrast-detail-top">
          <span className="grammar-tag">HSK {contrast.level} · หัวข้อ {activeIndex + 1}/{grammarContrasts.length}</span>
          <span className="contrast-progress">{Math.round(((activeIndex + 1) / grammarContrasts.length) * 100)}% ของชุดนี้</span>
        </div>
        <h4>{contrast.title}</h4>

        <div className="contrast-pair-grid">
          <section className="contrast-side">
            <span className="contrast-side-kicker">แบบที่ 1</span>
            <strong>{contrast.left.label}</strong>
            <p>{contrast.left.rule}</p>
            <div className="contrast-example">
              <div>{contrast.left.example}</div>
              <small>{contrast.left.pinyin}</small>
              <span>{contrast.left.thai}</span>
            </div>
          </section>
          <section className="contrast-side right">
            <span className="contrast-side-kicker">แบบที่ 2</span>
            <strong>{contrast.right.label}</strong>
            <p>{contrast.right.rule}</p>
            <div className="contrast-example">
              <div>{contrast.right.example}</div>
              <small>{contrast.right.pinyin}</small>
              <span>{contrast.right.thai}</span>
            </div>
          </section>
        </div>

        <div className="contrast-memory-grid">
          <section className="grammar-tip">
            <h4>🧠 จำแบบเร็ว</h4>
            <p>{contrast.memoryTip}</p>
          </section>
          <section className="grammar-warning">
            <h4>ระวังจุดสับสน</h4>
            <p>{contrast.commonTrap}</p>
          </section>
        </div>

        <section className="contrast-question">
          <div className="grammar-example-label">ลองเลือกตามสถานการณ์</div>
          <h5>{contrast.question}</h5>
          <div className="grammar-options">
            {quizOptions.map((option, index) => {
              const correctChoice = option.originalIndex === contrast.answer;
              const selectedChoice = selectedOption === index;
              const stateClass = selectedOption === null
                ? ""
                : correctChoice
                  ? " correct"
                  : selectedChoice
                    ? " incorrect"
                    : "";
              return (
                <button
                  key={option.originalIndex}
                  className={"grammar-option" + stateClass}
                  onClick={() => choose(index)}
                  disabled={selectedOption !== null}
                >
                  <span>{String.fromCharCode(65 + index)}</span>{option.text}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className={isCorrect ? "grammar-feedback correct" : "grammar-feedback incorrect"}>
              <strong>{isCorrect ? "เลือกได้ถูกต้อง!" : "ข้อนี้ยังสับสนอยู่ ระบบบันทึกไว้แล้ว"}</strong>
              <p>{contrast.explanation}</p>
            </div>
          )}
        </section>

        {selected && (
          <section className="contrast-rating">
            <strong>ตอนนี้เข้าใจความต่างแค่ไหน?</strong>
            <p>ประเมินตามความเข้าใจจริง เพื่อจัดเวลาทบทวนครั้งต่อไป</p>
            <div className="grammar-rating-buttons">
              {(["again", "hard", "good", "easy"] as Rating[]).map((rating) => (
                <button
                  key={rating}
                  className={"rating-" + (rating === "again" ? "again" : rating === "hard" ? "hard" : rating === "good" ? "good" : "easy")}
                  onClick={() => rateAndNext(rating)}
                >
                  {rating === "again" ? "✕" : rating === "hard" ? "◔" : rating === "good" ? "✓" : "★"} {ratingLabels[rating]}
                </button>
              ))}
            </div>
          </section>
        )}
      </article>

      <div className="contrast-footer">
        <button className="secondary-button" onClick={() => goTo((activeIndex + grammarContrasts.length - 1) % grammarContrasts.length)}>
          ← หัวข้อก่อนหน้า
        </button>
        <span>{activeIndex + 1} / {grammarContrasts.length}</span>
        <button className="primary-button" onClick={() => goTo((activeIndex + 1) % grammarContrasts.length)}>
          หัวข้อถัดไป →
        </button>
      </div>
      <p className="grammar-footnote">ตัวอย่างมีไว้ฝึกแยกหน้าที่ของโครงสร้าง หากแปลเป็นไทยอาจเลือกถ้อยคำได้หลายแบบ ให้ยึดหน้าที่ไวยากรณ์และบริบทเป็นหลัก</p>
    </section>
  );
}
