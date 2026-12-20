import { useEffect, useMemo, useState } from "react";
import { grammarLessons } from "../data/grammar";
import { grammarCatalog } from "../data/grammarCatalog";
import { grammarContrasts } from "../data/grammarContrasts";
import { sentenceExercises } from "../data/sentenceExercises";
import GrammarContrastLab from "./GrammarContrastLab";
import SentenceBuilderLab from "./SentenceBuilderLab";

type LevelFilter = number | "all";
type Rating = "again" | "hard" | "good" | "easy";
type View = "teach" | "catalog" | "contrast" | "builder" | "weak";

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

type GrammarReview = {
  dueAt: number;
  repetitions: number;
  lapses: number;
  lastRating: Rating;
  lastReviewed: number;
  wrongCount?: number;
  correctCount?: number;
  lastWrongAt?: number;
  lastWrongAnswer?: string;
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

function freshReview(now: number): GrammarReview {
  return {
    dueAt: now,
    repetitions: 0,
    lapses: 0,
    lastRating: "again",
    lastReviewed: 0,
    wrongCount: 0,
    correctCount: 0,
  };
}

const ratingLabels: Record<Rating, string> = {
  again: "ยังจำไม่ได้",
  hard: "ยาก",
  good: "พอจำได้",
  easy: "ง่าย",
};

const levelCounts: Record<number, number> = {
  1: 70,
  2: 78,
  3: 96,
  4: 95,
  5: 70,
  6: 50,
};

const levelOffsets: Record<number, number> = {
  1: 0,
  2: 70,
  3: 148,
  4: 244,
  5: 339,
  6: 409,
};

function nextInterval(rating: Rating, repetitions: number) {
  if (rating === "again") return 10 * 60 * 1000;
  if (rating === "hard") return 24 * 60 * 60 * 1000;
  if (rating === "good") return (repetitions <= 1 ? 3 : 6) * 24 * 60 * 60 * 1000;
  return (repetitions <= 1 ? 7 : 14) * 24 * 60 * 60 * 1000;
}

function categoryInThai(value: string) {
  const labels: Record<string, string> = {
    "语素": "หน่วยคำ",
    "词类": "ชนิดของคำ",
    "短语": "วลี",
    "句子": "ประโยค",
    "句类": "ชนิดประโยค",
    "固定格式": "รูปแบบตายตัว",
    "固定短语": "สำนวนและวลีตายตัว",
    "前缀": "คำเติมหน้า",
    "后缀": "คำเติมท้าย",
    "名词": "คำนาม",
    "动词": "คำกริยา",
    "代词": "คำสรรพนาม",
    "数词": "คำบอกจำนวน",
    "量词": "ลักษณนาม",
    "副词": "คำวิเศษณ์",
    "介词": "คำบุพบท",
    "连词": "คำเชื่อม",
    "助词": "คำช่วย",
    "叹词": "คำอุทาน",
    "形容词": "คำคุณศัพท์",
    "结构类型": "โครงสร้างวลี",
  };
  return labels[value] ?? value;
}

function relativeTime(timestamp?: number) {
  if (!timestamp) return "ยังไม่เคยทบทวน";
  const elapsed = Date.now() - timestamp;
  if (elapsed < 60 * 1000) return "เมื่อครู่";
  if (elapsed < 60 * 60 * 1000) return `${Math.floor(elapsed / 60000)} นาทีที่แล้ว`;
  if (elapsed < 24 * 60 * 60 * 1000) return `${Math.floor(elapsed / 3600000)} ชั่วโมงที่แล้ว`;
  return new Date(timestamp).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "2-digit",
  });
}

export default function GrammarLab() {
  const [view, setView] = useState<View>("teach");
  const [level, setLevel] = useState<LevelFilter>("all");
  const [search, setSearch] = useState("");
  const [dueOnly, setDueOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(grammarLessons[0]?.id ?? "");
  const [answer, setAnswer] = useState<number | null>(null);
  const [reviews, setReviews] = useState<Record<string, GrammarReview>>(loadGrammarReviews);
  const [catalogLevel, setCatalogLevel] = useState<LevelFilter>("all");
  const [catalogSearch, setCatalogSearch] = useState("");
  const [expandedCatalogId, setExpandedCatalogId] = useState<string | null>(null);
  const [weakLevel, setWeakLevel] = useState<LevelFilter>("all");
  const [contrastFocusId, setContrastFocusId] = useState<string | null>(null);
  const [sentenceFocusId, setSentenceFocusId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Keep the learning screen usable if browser storage is unavailable.
    }
  }, [reviews]);

  const dueIds = useMemo(
    () => new Set(
      Object.entries(reviews)
        .filter(([, review]) => review.dueAt <= Date.now() && review.lastReviewed > 0)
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
    return shuffle(options);
  }, [lesson?.id]);

  const answeredCorrectly =
    answer !== null &&
    quizOptions[answer]?.originalIndex === lesson?.quiz.answer;

  useEffect(() => {
    setAnswer(null);
    if (lesson && lesson.id !== selectedId) setSelectedId(lesson.id);
  }, [lesson?.id, selectedId]);

  const dueCount = Object.values(reviews).filter(
    (review) => review.lastReviewed > 0 && review.dueAt <= Date.now()
  ).length;

  const weakItems = useMemo(() => {
    const lessonItems = grammarLessons
      .map((item) => ({
        id: item.id,
        title: item.title,
        level: item.level,
        category: item.category,
        pattern: item.pattern,
        review: reviews[item.id],
        kind: "lesson" as const,
        focusId: item.id,
      }))
      .filter(({ review }) => (review?.wrongCount ?? 0) > 0 || (review?.lapses ?? 0) > 0);

    const contrastItems = grammarContrasts
      .map((item) => ({
        id: `contrast:${item.id}`,
        title: item.title,
        level: item.level,
        category: "แยกไวยากรณ์",
        pattern: `${item.left.label} / ${item.right.label}`,
        review: reviews[`contrast:${item.id}`],
        kind: "contrast" as const,
        focusId: item.id,
      }))
      .filter(({ review }) => (review?.wrongCount ?? 0) > 0 || (review?.lapses ?? 0) > 0);

    const sentenceItems = sentenceExercises
      .map((item) => ({
        id: `sentence:${item.id}`,
        title: item.title,
        level: item.level,
        category: "เรียงประโยค",
        pattern: item.grammarFocus,
        review: reviews[`sentence:${item.id}`],
        kind: "sentence" as const,
        focusId: item.id,
      }))
      .filter(({ review }) => (review?.wrongCount ?? 0) > 0 || (review?.lapses ?? 0) > 0);

    return [...lessonItems, ...contrastItems, ...sentenceItems]
      .filter((item) => weakLevel === "all" || item.level === weakLevel)
      .sort((a, b) => {
        const wrongDiff = (b.review?.wrongCount ?? 0) - (a.review?.wrongCount ?? 0);
        if (wrongDiff !== 0) return wrongDiff;
        return (b.review?.lapses ?? 0) - (a.review?.lapses ?? 0);
      });
  }, [reviews, weakLevel]);

  const totalMistakes = Object.values(reviews).reduce(
    (sum, review) => sum + (review.wrongCount ?? 0),
    0
  );
  const totalAnswers = Object.values(reviews).reduce(
    (sum, review) => sum + (review.wrongCount ?? 0) + (review.correctCount ?? 0),
    0
  );
  const accuracy = totalAnswers > 0
    ? Math.round(((totalAnswers - totalMistakes) / totalAnswers) * 100)
    : 0;

  const visibleCatalog = useMemo(() => {
    const query = catalogSearch.trim().toLocaleLowerCase();
    return grammarCatalog.filter((item) => {
      const matchesLevel = catalogLevel === "all" || item.level === catalogLevel;
      const text = [
        item.content,
        item.group,
        item.category,
        item.detail,
        categoryInThai(item.group),
        categoryInThai(item.category),
      ].join(" ").toLocaleLowerCase();
      return matchesLevel && (!query || text.includes(query));
    });
  }, [catalogLevel, catalogSearch]);

  function chooseAnswer(index: number) {
    if (!lesson || answer !== null) return;
    const selectedOption = quizOptions[index];
    if (!selectedOption) return;
    const isCorrect = selectedOption.originalIndex === lesson.quiz.answer;
    const now = Date.now();

    setAnswer(index);
    setReviews((old) => {
      const current = old[lesson.id] ?? freshReview(now);
      return {
        ...old,
        [lesson.id]: {
          ...current,
          wrongCount: (current.wrongCount ?? 0) + (isCorrect ? 0 : 1),
          correctCount: (current.correctCount ?? 0) + (isCorrect ? 1 : 0),
          lastWrongAt: isCorrect ? current.lastWrongAt : now,
          lastWrongAnswer: isCorrect ? current.lastWrongAnswer : selectedOption.text,
        },
      };
    });
  }

  function rateLesson(rating: Rating) {
    if (!lesson) return;
    const now = Date.now();
    setReviews((old) => {
      const current = old[lesson.id] ?? freshReview(now);
      const repetitions = rating === "again" ? 0 : current.repetitions + 1;
      return {
        ...old,
        [lesson.id]: {
          ...current,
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

  function recordContrastAnswer(
    id: string,
    _linkedLessonIds: string[],
    correct: boolean,
    chosen: string
  ) {
    const now = Date.now();
    const key = `contrast:${id}`;
    setReviews((old) => {
      const current = old[key] ?? freshReview(now);
      return {
        ...old,
        [key]: {
          ...current,
          wrongCount: (current.wrongCount ?? 0) + (correct ? 0 : 1),
          correctCount: (current.correctCount ?? 0) + (correct ? 1 : 0),
          lastWrongAt: correct ? current.lastWrongAt : now,
          lastWrongAnswer: correct ? current.lastWrongAnswer : chosen,
        },
      };
    });
  }

  function rateContrast(id: string, rating: Rating) {
    const now = Date.now();
    const key = `contrast:${id}`;
    setReviews((old) => {
      const current = old[key] ?? freshReview(now);
      return {
        ...old,
        [key]: {
          ...current,
          dueAt: now + nextInterval(rating, current.repetitions),
          repetitions: rating === "again" ? 0 : current.repetitions + 1,
          lapses: current.lapses + (rating === "again" ? 1 : 0),
          lastRating: rating,
          lastReviewed: now,
        },
      };
    });
  }

  function recordSentenceAnswer(id: string, correct: boolean, chosen: string) {
    const now = Date.now();
    const key = `sentence:${id}`;
    setReviews((old) => {
      const current = old[key] ?? freshReview(now);
      return {
        ...old,
        [key]: {
          ...current,
          wrongCount: (current.wrongCount ?? 0) + (correct ? 0 : 1),
          correctCount: (current.correctCount ?? 0) + (correct ? 1 : 0),
          lastWrongAt: correct ? current.lastWrongAt : now,
          lastWrongAnswer: correct ? current.lastWrongAnswer : chosen,
        },
      };
    });
  }

  function rateSentence(id: string, rating: Rating) {
    const now = Date.now();
    const key = `sentence:${id}`;
    setReviews((old) => {
      const current = old[key] ?? freshReview(now);
      return {
        ...old,
        [key]: {
          ...current,
          dueAt: now + nextInterval(rating, current.repetitions),
          repetitions: rating === "again" ? 0 : current.repetitions + 1,
          lapses: current.lapses + (rating === "again" ? 1 : 0),
          lastRating: rating,
          lastReviewed: now,
        },
      };
    });
  }

  function openWeakItem(item: (typeof weakItems)[number]) {
    if (item.kind === "contrast") {
      setContrastFocusId(item.focusId);
      setView("contrast");
      return;
    }
    if (item.kind === "sentence") {
      setSentenceFocusId(item.focusId);
      setView("builder");
      return;
    }
    openWeakLesson(item.focusId, item.level);
  }

  function openWeakLesson(id: string, lessonLevel: number) {
    setLevel(lessonLevel);
    setSearch("");
    setDueOnly(false);
    setSelectedId(id);
    setAnswer(null);
    setView("teach");
  }

  const modes: { id: View; label: string; count?: string }[] = [
    { id: "teach", label: "บทเรียนแบบอธิบาย" },
    { id: "contrast", label: "แยกเรื่องที่สับสน", count: String(grammarContrasts.length) },
    { id: "builder", label: "เรียงคำเป็นประโยค", count: String(sentenceExercises.length) },
    { id: "catalog", label: "คลังหลักสูตร 459 รายการ", count: "459" },
    { id: "weak", label: "สมุดจุดอ่อน" },
  ];

  return (
    <div className="grammar-lab">
      <div className="lab-heading">
        <div>
          <div className="eyebrow">GRAMMAR WORKSHOP · HSK 3.0</div>
          <h2>ห้องเรียนไวยากรณ์</h2>
          <p>เรียนจากตัวอย่าง ฝึกดึงความจำ และติดตามหัวข้อที่ยังสับสน</p>
        </div>
        <div className="grammar-count">
          <strong>459</strong>
          <span>รายการหลักสูตร HSK 1–6</span>
        </div>
      </div>

      <div className="grammar-metrics">
        <div><strong>{dueCount}</strong><span>บทที่ถึงเวลาทบทวน</span></div>
        <div><strong>{weakItems.length}</strong><span>บทที่มีข้อผิดพลาด</span></div>
        <div><strong>{accuracy}%</strong><span>ความถูกต้องจากแบบฝึก</span></div>
      </div>

      <div className="grammar-method">
        <strong>วิธีจำที่แนะนำ: ปิด → นึก → พูด → แต่ง</strong>
        <p>อ่านตัวอย่างหนึ่งรอบ ปิดคำแปล แล้วพูดโครงสร้างจากความจำ จากนั้นแต่งประโยคของตัวเองก่อนทำข้อสอบ ระบบจะเก็บข้อที่ตอบผิดไว้ในสมุดจุดอ่อน</p>
      </div>

      <div className="grammar-mode-tabs" role="tablist" aria-label="ส่วนของห้องเรียนไวยากรณ์">
        {modes.map((mode) => (
          <button
            key={mode.id}
            role="tab"
            aria-selected={view === mode.id}
            className={view === mode.id ? "grammar-mode-button active" : "grammar-mode-button"}
            onClick={() => setView(mode.id)}
          >
            {mode.label}
            {mode.id === "weak" && weakItems.length > 0 && (
              <span className="grammar-mode-count">{weakItems.length}</span>
            )}
          </button>
        ))}
      </div>

      {view === "teach" && (
        <>
          <div className="grammar-filters">
            <input
              className="grammar-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ค้นหา เช่น 把, 比, เพราะว่า, เปรียบเทียบ..."
              aria-label="ค้นหาบทเรียนไวยากรณ์"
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
              <div className="grammar-list-title">เลือกบทเรียนที่มีคำอธิบาย ({visibleLessons.length})</div>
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
                  {(reviews[item.id]?.wrongCount ?? 0) > 0 && (
                    <em>ผิด {reviews[item.id]?.wrongCount} ครั้ง</em>
                  )}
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
                          onClick={() => chooseAnswer(index)}
                          disabled={answer !== null}
                        >
                          <span>{String.fromCharCode(65 + index)}</span>{option.text}
                        </button>
                      );
                    })}
                  </div>
                  {answer !== null && (
                    <div className={answeredCorrectly ? "grammar-feedback correct" : "grammar-feedback incorrect"}>
                      <strong>{answeredCorrectly ? "ถูกต้อง เก่งมาก!" : "ยังไม่ถูก ระบบบันทึกไว้ในสมุดจุดอ่อนแล้ว"}</strong>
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
                    <small>กำหนดรอบ: จำไม่ได้ 10 นาที · ยาก 1 วัน · จำได้ 3 วัน · ง่าย 7 วัน</small>
                  </section>
                )}
              </article>
            ) : (
              <div className="grammar-empty-detail">
                ยังไม่มีบทเรียนที่ตรงกับตัวกรองนี้ ลองเลือก “ทั้งหมด” หรือเปลี่ยนคำค้นหา
              </div>
            )}
          </div>
          <p className="grammar-footnote">บทเรียนที่มีคำอธิบายเป็นชุดเริ่มต้น ส่วนคลังหลักสูตรอีก 459 รายการแสดงรายการตามระดับครบถ้วน และจะทยอยเพิ่มคำอธิบาย/แบบฝึกต่อไป</p>
        </>
      )}

      {view === "contrast" && (
        <GrammarContrastLab
          focusId={contrastFocusId}
          onAnswer={recordContrastAnswer}
          onRate={rateContrast}
        />
      )}

      {view === "builder" && (
        <SentenceBuilderLab
          focusId={sentenceFocusId}
          onAnswer={recordSentenceAnswer}
          onRate={rateSentence}
        />
      )}

      {view === "catalog" && (
        <section className="grammar-catalog">
          <div className="grammar-catalog-intro">
            <div>
              <h3>คลังรายการไวยากรณ์ตามหลักสูตร HSK 3.0</h3>
              <p>แสดงรายการครบ 459 หัวข้อในระดับ 1–6 เรียงตามลำดับหลักสูตร โดยแยกเป็นระดับที่เริ่มเรียนหัวข้อนั้น</p>
            </div>
            <div className="grammar-catalog-total">
              <strong>{visibleCatalog.length}</strong>
              <span>จาก 459 รายการ</span>
            </div>
          </div>

          <div className="grammar-catalog-level-stats">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <button
                key={item}
                className={catalogLevel === item ? "catalog-level-card active" : "catalog-level-card"}
                onClick={() => setCatalogLevel(catalogLevel === item ? "all" : item)}
              >
                <span>HSK {item}</span>
                <strong>{levelCounts[item]}</strong>
                <small>สะสม {levelOffsets[item] + levelCounts[item]}</small>
              </button>
            ))}
          </div>

          <div className="grammar-filters">
            <input
              className="grammar-search"
              value={catalogSearch}
              onChange={(event) => setCatalogSearch(event.target.value)}
              placeholder="ค้นหาคำหรือโครงสร้างจีน เช่น 了、把、被、虽然..."
              aria-label="ค้นหารายการในหลักสูตร"
            />
            <button
              className="grammar-toggle"
              onClick={() => {
                setCatalogLevel("all");
                setCatalogSearch("");
              }}
            >
              ล้างตัวกรอง
            </button>
          </div>

          <div className="grammar-catalog-list">
            {visibleCatalog.map((item) => (
              <article key={item.id} className={expandedCatalogId === item.id ? "catalog-item expanded" : "catalog-item"}>
                <button
                  className="catalog-item-main"
                  onClick={() => setExpandedCatalogId(expandedCatalogId === item.id ? null : item.id)}
                  aria-expanded={expandedCatalogId === item.id}
                >
                  <span className="catalog-number">#{item.syllabusNumber}</span>
                  <span className="catalog-level">HSK {item.level}</span>
                  <span className="catalog-content">{item.content}</span>
                  <span className="catalog-expand">{expandedCatalogId === item.id ? "−" : "+"}</span>
                </button>
                {expandedCatalogId === item.id && (
                  <div className="catalog-item-details">
                    <span>{categoryInThai(item.group)} · {categoryInThai(item.category)}</span>
                    {item.detail && <strong>{item.detail}</strong>}
                    <p>รายการนี้อยู่ใน HSK {item.level} ตามลำดับหลักสูตรข้อที่ {item.syllabusNumber}</p>
                    <small>รายการหลักสูตรนี้ยังไม่มีคำอธิบายภาษาไทยและแบบฝึกเฉพาะหัวข้อในคลังบทเรียน ต้องเพิ่มเนื้อหาสอนแยกก่อนจึงจะใช้ฝึกแบบเต็มรูปแบบได้</small>
                  </div>
                )}
              </article>
            ))}
            {visibleCatalog.length === 0 && (
              <div className="grammar-empty">ไม่พบรายการที่ค้นหา ลองใช้คำจีนที่สั้นลงหรือเลือกทุกระดับ</div>
            )}
          </div>
        </section>
      )}

      {view === "weak" && (
        <section className="weakness-notebook">
          <div className="weakness-header">
            <div>
              <h3>สมุดจุดอ่อนของฉัน</h3>
              <p>เก็บหัวข้อที่ตอบผิดและจัดลำดับเรื่องที่ควรกลับไปฝึกซ้ำ</p>
            </div>
            <div className="weakness-total">
              <strong>{totalMistakes}</strong>
              <span>ข้อที่เคยตอบผิด</span>
            </div>
          </div>

          <div className="weakness-summary">
            <div><strong>{weakItems.length}</strong><span>หัวข้อที่ควรทบทวน</span></div>
            <div><strong>{totalAnswers}</strong><span>คำตอบที่ทำไป</span></div>
            <div><strong>{accuracy}%</strong><span>ความถูกต้องรวม</span></div>
          </div>

          <div className="weakness-level-filter">
            <span>กรองระดับ</span>
            <div className="grammar-levels">
              <button className={weakLevel === "all" ? "level-chip active" : "level-chip"} onClick={() => setWeakLevel("all")}>ทั้งหมด</button>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <button
                  key={item}
                  className={weakLevel === item ? "level-chip active" : "level-chip"}
                  onClick={() => setWeakLevel(item)}
                >
                  HSK {item}
                </button>
              ))}
            </div>
          </div>

          {weakItems.length > 0 ? (
            <div className="weakness-list">
              {weakItems.map((item) => {
                const wrong = item.review?.wrongCount ?? 0;
                const correct = item.review?.correctCount ?? 0;
                const attempts = wrong + correct;
                const itemAccuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
                return (
                  <article className="weakness-item" key={item.id}>
                    <div className="weakness-item-main">
                      <span className="grammar-list-level">HSK {item.level} · {item.category}</span>
                      <strong>{item.title}</strong>
                      <small>{item.pattern}</small>
                    </div>
                    <div className="weakness-item-stats">
                      <strong>{wrong} ครั้ง</strong>
                      <span>ถูก {correct} · แม่น {itemAccuracy}%</span>
                      <small>ผิดล่าสุด {relativeTime(item.review?.lastWrongAt)}</small>
                    </div>
                    <button
                      className="weakness-review-button"
                      onClick={() => openWeakItem(item)}
                    >
                      กลับไปฝึก
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="weakness-empty">
              <div className="weakness-empty-icon">✓</div>
              <strong>ยังไม่มีข้อผิดพลาดที่บันทึกไว้</strong>
              <p>เริ่มทำแบบฝึกในบทเรียนแบบอธิบาย เมื่อเลือกคำตอบผิด ระบบจะเพิ่มหัวข้อนั้นลงสมุดนี้ให้อัตโนมัติ</p>
              <button className="primary-button" onClick={() => setView("teach")}>ไปทำแบบฝึก</button>
            </div>
          )}
          <p className="grammar-footnote">สมุดจุดอ่อนบันทึกจากแบบฝึกในชุดบทเรียนที่มีคำอธิบายก่อน ส่วนรายการหลักสูตรครบ 459 หัวข้อกำลังทยอยเพิ่มแบบฝึกเฉพาะหัวข้อ</p>
        </section>
      )}

      <p className="grammar-footnote">
        แหล่งข้อมูลรายการหลักสูตร: HSK 3.0 ฉบับปี 2025 (ประกาศ พ.ย. 2025 เริ่มใช้ ก.ค. 2026) · 459 รายการระดับ 1–6
      </p>
    </div>
  );
}
