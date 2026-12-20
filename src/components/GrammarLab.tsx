import { useEffect, useMemo, useState } from "react";
import { grammarLessons } from "../data/grammar";

type LevelFilter = number | "all";
type Rating = "again" | "hard" | "good" | "easy";
type GrammarReview = {
  dueAt: number;
  repetitions: number;
  lapses: number;
  lastRating: Rating;
  lastReviewed: number;
};

const STORAGE_KEY = "love-language-grammar-review-v1";

function loadGrammarReviews(): Record<string, GrammarReview> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, GrammarReview>) : {};
  } catch {
    return {};
  }
}

const ratingLabels: Record<Rating, string> = {
  again: "ยังจำไม่ได้",
  hard: "ยาก",
  good: "พอจำได้",
  easy: "ง่าย",
};

function nextInterval(rating: Rating, repetitions: number) {
  if (rating === "again") return 10 * 60 * 1000;
  if (rating === "hard") return 24 * 60 * 60 * 1000;
  if (rating === "good") return (repetitions <= 1 ? 3 : 6) * 24 * 60 * 60 * 1000;
  return (repetitions <= 1 ? 7 : 14) * 24 * 60 * 60 * 1000;
}

export default function GrammarLab() {
  const [level, setLevel] = useState<LevelFilter>("all");
  const [search, setSearch] = useState("");
  const [dueOnly, setDueOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(grammarLessons[0]?.id ?? "");
  const [answer, setAnswer] = useState<number | null>(null);
  const [reviews, setReviews] = useState<Record<string, GrammarReview>>(loadGrammarReviews);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const dueIds = useMemo(
    () => new Set(
      Object.entries(reviews)
        .filter(([, review]) => review.dueAt <= Date.now())
        .map(([id]) => id)
    ),
    [reviews]
  );

  const visibleLessons = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return grammarLessons.filter((lesson) => {
      const matchesLevel = level === "all" || lesson.level === level;
      const searchable = [
        lesson.title,
        lesson.pattern,
        lesson.summary,
        lesson.category,
        lesson.explanation,
        lesson.example.hanzi,
        lesson.example.thai,
      ].join(" ").toLocaleLowerCase();
      const matchesSearch = !query || searchable.includes(query);
      const matchesDue = !dueOnly || dueIds.has(lesson.id);
      return matchesLevel && matchesSearch && matchesDue;
    });
  }, [level, search, dueOnly, dueIds]);

  const lesson =
    visibleLessons.find((item) => item.id === selectedId) ?? visibleLessons[0];

  const quizOptions = useMemo(() => {
    if (!lesson) return [];
    const options = lesson.quiz.options.map((text, originalIndex) => ({
      text,
      originalIndex,
    }));
    return [...options].sort(() => Math.random() - 0.5);
  }, [lesson?.id]);

  const answeredCorrectly =
    answer !== null &&
    quizOptions[answer]?.originalIndex === lesson?.quiz.answer;

  useEffect(() => {
    setAnswer(null);
    if (lesson && lesson.id !== selectedId) setSelectedId(lesson.id);
  }, [lesson?.id, selectedId]);

  const dueCount = grammarLessons.filter((item) => dueIds.has(item.id)).length;
  const learnedCount = Object.values(reviews).filter(
    (review) => review.repetitions >= 2 && review.lastRating !== "again"
  ).length;

  function rateLesson(rating: Rating) {
    if (!lesson) return;
    const now = Date.now();
    setReviews((old) => {
      const current = old[lesson.id] ?? {
        dueAt: now,
        repetitions: 0,
        lapses: 0,
        lastRating: "again" as Rating,
        lastReviewed: 0,
      };
      const repetitions = rating === "again" ? 0 : current.repetitions + 1;
      return {
        ...old,
        [lesson.id]: {
          dueAt: now + nextInterval(rating, current.repetitions),
          repetitions,
          lapses: current.lapses + (rating === "again" ? 1 : 0),
          lastRating: rating,
          lastReviewed: now,
        },
      };
    });
    setAnswer(null);
    const currentIndex = visibleLessons.findIndex((item) => item.id === lesson.id);
    const nextLesson = visibleLessons[(currentIndex + 1) % Math.max(visibleLessons.length, 1)];
    if (nextLesson) setSelectedId(nextLesson.id);
  }

  return (
    <div className="grammar-lab">
      <div className="lab-heading">
        <div>
          <div className="eyebrow">GRAMMAR WORKSHOP · HSK 3.0</div>
          <h2>ห้องเรียนไวยากรณ์</h2>
          <p>เข้าใจรูปประโยคจากตัวอย่าง แล้วลองเรียกความจำก่อนเปิดดูคำตอบ</p>
        </div>
        <div className="grammar-count">
          <strong>{grammarLessons.length}</strong>
          <span>บทเรียนตัวอย่าง</span>
        </div>
      </div>

      <div className="grammar-metrics">
        <div><strong>{dueCount}</strong><span>บทที่ถึงเวลาทบทวน</span></div>
        <div><strong>{learnedCount}</strong><span>บทที่เริ่มจำได้มั่นคง</span></div>
        <div><strong>{grammarLessons.length}</strong><span>บทเรียนทั้งหมดในชุดนี้</span></div>
      </div>

      <div className="grammar-method">
        <strong>วิธีจำที่แนะนำ: ปิด → นึก → พูด → แต่ง</strong>
        <p>อ่านตัวอย่างหนึ่งรอบ ปิดคำแปล แล้วพูดโครงสร้างจากความจำ จากนั้นแต่งประโยคของตัวเองหนึ่งประโยคก่อนกดประเมิน</p>
      </div>

      <div className="grammar-filters">
        <input
          className="grammar-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="ค้นหา เช่น 把, 比, เพราะว่า, เปรียบเทียบ..."
          aria-label="ค้นหาไวยากรณ์"
        />
        <button
          className={dueOnly ? "grammar-toggle active" : "grammar-toggle"}
          onClick={() => setDueOnly((value) => !value)}
        >
          {dueOnly ? "กำลังดูบทที่ต้องทบทวน" : "แสดงบทที่ต้องทบทวน"}
        </button>
      </div>

      <div className="grammar-levels">
        <button className={level === "all" ? "level-chip active" : "level-chip"} onClick={() => setLevel("all")}>ทั้งหมด</button>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <button
            key={item}
            className={level === item ? "level-chip active" : "level-chip"}
            onClick={() => setLevel(item)}
          >
            HSK {item}
          </button>
        ))}
      </div>

      <div className="grammar-layout">
        <aside className="grammar-list" aria-label="รายการบทเรียน">
          <div className="grammar-list-title">เลือกบทเรียน ({visibleLessons.length})</div>
          {visibleLessons.map((item) => (
            <button
              key={item.id}
              className={lesson?.id === item.id ? "grammar-list-item active" : "grammar-list-item"}
              onClick={() => {
                setSelectedId(item.id);
                setAnswer(null);
              }}
            >
              <span className="grammar-list-level">HSK {item.level} · {item.category}</span>
              <strong>{item.title}</strong>
              <small>{item.summary}</small>
              {dueIds.has(item.id) && <em>ถึงเวลาทบทวน</em>}
            </button>
          ))}
          {visibleLessons.length === 0 && (
            <p className="grammar-empty">ไม่พบบทเรียน ลองเปลี่ยนระดับ ล้างคำค้นหา หรือปิดตัวกรองทบทวน</p>
          )}
        </aside>

        {lesson ? (
          <article className="grammar-detail">
            <div className="grammar-detail-top">
              <span className="grammar-tag">HSK {lesson.level} · {lesson.category}</span>
              {reviews[lesson.id] && (
                <span className="grammar-review-state">
                  ทบทวนแล้ว {reviews[lesson.id].repetitions} รอบ
                </span>
              )}
            </div>
            <h3>{lesson.title}</h3>
            <div className="grammar-pattern">{lesson.pattern}</div>

            <section className="grammar-section">
              <h4>โครงสร้างประโยค</h4>
              <div className="grammar-structure">{lesson.structure}</div>
              <p>{lesson.explanation}</p>
            </section>

            <section className="grammar-example">
              <div className="grammar-example-label">ตัวอย่างใช้งานจริง</div>
              <div className="grammar-hanzi">{lesson.example.hanzi}</div>
              <div className="grammar-pinyin">{lesson.example.pinyin}</div>
              <div className="grammar-translation">{lesson.example.thai}</div>
            </section>

            <div className="grammar-advice-grid">
              <section className="grammar-tip">
                <h4>🧠 เทคนิคช่วยจำ</h4>
                <p>{lesson.memory}</p>
              </section>
              <section className="grammar-warning">
                <h4>ระวังจุดนี้</h4>
                <p>{lesson.commonMistake}</p>
              </section>
            </div>

            <section className="grammar-quiz">
              <div className="grammar-example-label">ลองดึงความจำ</div>
              <h4>{lesson.quiz.question}</h4>
              <div className="grammar-options">
                {quizOptions.map((option, index) => {
                  const isCorrect = option.originalIndex === lesson.quiz.answer;
                  const isSelected = answer === index;
                  const stateClass = answer === null
                    ? ""
                    : isCorrect
                      ? " correct"
                      : isSelected
                        ? " incorrect"
                        : "";
                  return (
                    <button
                      key={option.originalIndex}
                      className={"grammar-option" + stateClass}
                      onClick={() => setAnswer(index)}
                      disabled={answer !== null}
                    >
                      <span>{String.fromCharCode(65 + index)}</span>{option.text}
                    </button>
                  );
                })}
              </div>
              {answer !== null && (
                <div className={answeredCorrectly ? "grammar-feedback correct" : "grammar-feedback incorrect"}>
                  <strong>{answeredCorrectly ? "ถูกต้อง เก่งมาก!" : "ยังไม่ถูก ลองจำเหตุผลนี้ไว้"}</strong>
                  <p>{lesson.quiz.why}</p>
                </div>
              )}
            </section>

            {answer !== null && (
              <section className="grammar-rating">
                <strong>ประเมินความจำของตัวเอง</strong>
                <p>เลือกตามที่ทำได้จริง ระบบจะกำหนดเวลาทบทวนรอบถัดไป</p>
                <div className="grammar-rating-buttons">
                  {(["again", "hard", "good", "easy"] as Rating[]).map((rating) => (
                    <button key={rating} className={"rating-" + rating} onClick={() => rateLesson(rating)}>
                      {rating === "again" ? "✕" : rating === "hard" ? "◔" : rating === "good" ? "✓" : "★"} {ratingLabels[rating]}
                    </button>
                  ))}
                </div>
                <small>กำหนดรอบโดยประมาณ: จำไม่ได้ 10 นาที · ยาก 1 วัน · จำได้ 3 วัน · ง่าย 7 วัน</small>
              </section>
            )}
          </article>
        ) : (
          <div className="grammar-empty-detail">
            ยังไม่มีบทเรียนในตัวกรองนี้ ลองเลือก “ทั้งหมด” เพื่อดูบทเรียน
          </div>
        )}
      </div>
      <p className="grammar-footnote">หมายเหตุ: นี่คือชุดบทเรียนตัวอย่างที่คัดหัวข้อสำคัญ HSK 1–6 มาอธิบาย ไม่ใช่รายการไวยากรณ์ครบทุกหัวข้อในหลักสูตร</p>
    </div>
  );
}
