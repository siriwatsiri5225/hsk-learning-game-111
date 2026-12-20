import { useEffect, useMemo, useState } from "react";
import { vocabulary, type Vocabulary } from "../data/vocabulary";
import type { ReviewStatus, WordReview } from "../utils/review";

type LevelFilter = number | "all";
type VocabularyLabProps = {
  reviews: Record<number, WordReview>;
  learnedIds: number[];
  dueWordIds: number[];
  startDueReview?: boolean;
  onConsumeDueReview?: () => void;
  onMarkLearned: (word: Vocabulary) => void;
  onRate: (word: Vocabulary, status: ReviewStatus) => void;
};

const levelTargets: Record<number, number> = {
  1: 300,
  2: 500,
  3: 1000,
  4: 2000,
  5: 3600,
  6: 5400,
};

const amountOptions = [5, 10, 20, 50];

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export default function VocabularyLab({
  reviews,
  learnedIds,
  dueWordIds,
  startDueReview = false,
  onConsumeDueReview,
  onMarkLearned,
  onRate,
}: VocabularyLabProps) {
  const [level, setLevel] = useState<LevelFilter>(1);
  const [search, setSearch] = useState("");
  const [amount, setAmount] = useState(5);
  const [dueOnly, setDueOnly] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [queueIds, setQueueIds] = useState<number[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (!startDueReview) return;
    setLevel("all");
    setSearch("");
    setDueOnly(true);
    onConsumeDueReview?.();
  }, [startDueReview, onConsumeDueReview]);

  const dueSet = useMemo(() => new Set(dueWordIds), [dueWordIds]);
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const availableWords = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return vocabulary.filter((word) => {
      const matchesLevel = level === "all" || word.level === level;
      const searchable = [word.hanzi, word.pinyin, word.meaning, word.category]
        .join(" ")
        .toLocaleLowerCase();
      const matchesSearch = !query || searchable.includes(query);
      const matchesDue = !dueOnly || dueSet.has(word.id);
      return matchesLevel && matchesSearch && matchesDue;
    });
  }, [level, search, dueOnly, dueSet]);

  const practiceWord = queueIds.length > 0
    ? vocabulary.find((word) => word.id === queueIds[queueIndex])
    : undefined;

  const levelCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    vocabulary.forEach((word) => {
      counts[word.level] = (counts[word.level] ?? 0) + 1;
    });
    return counts;
  }, []);

  function toggleWord(wordId: number) {
    setSelectedIds((current) =>
      current.includes(wordId)
        ? current.filter((id) => id !== wordId)
        : [...current, wordId]
    );
  }

  function startPractice(ids: number[]) {
    const validIds = [...new Set(ids)].filter((id) =>
      vocabulary.some((word) => word.id === id)
    );
    if (validIds.length === 0) return;
    setQueueIds(validIds);
    setQueueIndex(0);
    setShowAnswer(false);
  }

  function startRandomPractice() {
    const pool = availableWords.length > 0 ? availableWords : [];
    startPractice(shuffle(pool).slice(0, amount).map((word) => word.id));
  }

  function startSelectedPractice() {
    const visibleSelected = availableWords
      .filter((word) => selectedSet.has(word.id))
      .map((word) => word.id);
    startPractice(visibleSelected);
  }

  function nextWord() {
    if (queueIndex + 1 >= queueIds.length) {
      setQueueIds([]);
      setQueueIndex(0);
      setShowAnswer(false);
      return;
    }
    setQueueIndex((index) => index + 1);
    setShowAnswer(false);
  }

  function finishPractice() {
    setQueueIds([]);
    setQueueIndex(0);
    setShowAnswer(false);
  }

  if (practiceWord) {
    const review = reviews[practiceWord.id];
    const isLearned = learnedIds.includes(practiceWord.id);
    const isLastWord = queueIndex + 1 >= queueIds.length;

    return (
      <section className="vocabulary-lab">
        <div className="vocabulary-practice-top">
          <button className="text-button" onClick={finishPractice}>← กลับไปเลือกคำศัพท์</button>
          <span>คำที่ {queueIndex + 1} จาก {queueIds.length}</span>
        </div>
        <div className="vocabulary-practice-progress">
          <div style={{ width: ((queueIndex + 1) / queueIds.length) * 100 + "%" }} />
        </div>

        <article className="word-card vocabulary-study-card">
          <span className="category">HSK {practiceWord.level} · {practiceWord.category}</span>
          <div className="hanzi">{practiceWord.hanzi}</div>
          <div className="pinyin">{practiceWord.pinyin}</div>
          {showAnswer ? (
            <div className="answer-area">
              <div className="meaning">{practiceWord.meaning}</div>
              <div className="example">{practiceWord.example}</div>
              <div>{practiceWord.examplePinyin}</div>
              <div className="muted">{practiceWord.exampleMeaning}</div>
              {review && (
                <small className="vocabulary-review-meta">
                  ตอบถูก {review.correctCount} · จำไม่ได้ {review.wrongCount} · รอบทบทวน {review.interval} วัน
                </small>
              )}
            </div>
          ) : (
            <p className="muted">ลองนึกความหมายและอ่านออกเสียงก่อนเปิดคำตอบ</p>
          )}

          <button className="primary-button wide" onClick={() => setShowAnswer((value) => !value)}>
            {showAnswer ? "ซ่อนคำตอบ" : "ดูความหมาย"}
          </button>

          {showAnswer && (
            <>
              <button className="success-button wide" onClick={() => { onMarkLearned(practiceWord); nextWord(); }}>
                ✓ จำได้แล้ว {isLearned ? "" : "(รับ EXP เมื่อเป็นคำใหม่)"}
              </button>
              <div className="vocabulary-rating">
                <strong>ประเมินความจำ</strong>
                <div className="vocabulary-rating-actions">
                  <button onClick={() => { onRate(practiceWord, "again"); nextWord(); }}>❌ จำไม่ได้</button>
                  <button onClick={() => { onRate(practiceWord, "hard"); nextWord(); }}>😓 จำได้ยาก</button>
                  <button onClick={() => { onRate(practiceWord, "good"); nextWord(); }}>🙂 จำได้</button>
                  <button onClick={() => { onRate(practiceWord, "easy"); nextWord(); }}>😎 ง่ายมาก</button>
                </div>
              </div>
            </>
          )}

          <button className="text-button" onClick={nextWord}>
            {isLastWord ? "จบชุดฝึก" : "ข้ามคำนี้ →"}
          </button>
        </article>
      </section>
    );
  }

  return (
    <section className="vocabulary-lab">
      <div className="lab-heading">
        <div>
          <div className="eyebrow">VOCABULARY WORKSHOP</div>
          <h2>ห้องเรียนคำศัพท์ HSK 1–6</h2>
          <p>เลือกระดับ ค้นหาคำ เลือกจำนวน หรือเลือกคำเองก่อนเริ่มฝึก</p>
        </div>
        <div className="writing-progress">
          <strong>{learnedIds.length}/{vocabulary.length}</strong>
          <span>คำที่ทำเครื่องหมายว่าเรียนแล้ว</span>
        </div>
      </div>

      <div className="vocabulary-level-targets">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <button
            key={item}
            className={level === item ? "vocabulary-level-card active" : "vocabulary-level-card"}
            onClick={() => setLevel(level === item ? "all" : item)}
          >
            <span>HSK {item}</span>
            <strong>{levelCounts[item] ?? 0}</strong>
            <small>เป้าหมาย {levelTargets[item].toLocaleString("en-US")} คำ</small>
          </button>
        ))}
      </div>

      <div className="vocabulary-controls">
        <input
          className="grammar-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="ค้นหาตัวจีน พินอิน หรือความหมายภาษาไทย..."
          aria-label="ค้นหาคำศัพท์"
        />
        <button
          className={dueOnly ? "grammar-toggle active" : "grammar-toggle"}
          onClick={() => setDueOnly((value) => !value)}
        >
          {dueOnly ? "แสดงเฉพาะคำที่ถึงเวลาทบทวน" : "กรองคำที่ถึงเวลาทบทวน"}
        </button>
      </div>

      <div className="vocabulary-filter-meta">
        <span>{level === "all" ? "ทุกระดับ" : "HSK " + level}</span>
        <span>พบ {availableWords.length} / {vocabulary.length} คำในคลังปัจจุบัน</span>
      </div>

      <div className="vocabulary-start-panel">
        <div>
          <strong>เริ่มฝึกแบบสุ่ม</strong>
          <p>สุ่มจากคำที่ตรงกับระดับและตัวกรองที่เลือก</p>
        </div>
        <div className="vocabulary-start-actions">
          <select
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
            aria-label="จำนวนคำที่ต้องการฝึก"
          >
            {amountOptions.map((value) => <option key={value} value={value}>{value} คำ</option>)}
          </select>
          <button className="primary-button" onClick={startRandomPractice} disabled={availableWords.length === 0}>
            สุ่มเริ่มฝึก
          </button>
        </div>
      </div>

      <div className="vocabulary-start-panel">
        <div>
          <strong>เลือกคำเอง</strong>
          <p>เลือกเฉพาะคำที่อยากฝึก แล้วเริ่มเป็นชุดส่วนตัว</p>
        </div>
        <div className="vocabulary-start-actions">
          <span className="vocabulary-selected-count">เลือกแล้ว {selectedIds.length} คำ</span>
          <button className="secondary-button" onClick={startSelectedPractice} disabled={!availableWords.some((word) => selectedSet.has(word.id))}>
            ฝึกคำที่เลือก
          </button>
          <button className="text-button" onClick={() => setSelectedIds([])} disabled={selectedIds.length === 0}>
            ล้างการเลือก
          </button>
        </div>
      </div>

      {availableWords.length > 0 ? (
        <div className="vocabulary-word-list">
          {availableWords.map((word) => {
            const review = reviews[word.id];
            const selected = selectedSet.has(word.id);
            return (
              <label className={selected ? "vocabulary-word-row selected" : "vocabulary-word-row"} key={word.id}>
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleWord(word.id)}
                />
                <span className="vocabulary-word-hanzi">{word.hanzi}</span>
                <span className="vocabulary-word-details">
                  <strong>{word.pinyin}</strong>
                  <small>{word.meaning}</small>
                </span>
                <span className="vocabulary-word-status">
                  {learnedIds.includes(word.id) ? "เรียนแล้ว" : "ยังไม่เรียน"}
                  {review && review.wrongCount > 0 ? " · ผิด " + review.wrongCount : ""}
                  {dueSet.has(word.id) ? " · ถึงเวลาทบทวน" : ""}
                </span>
                <small className="vocabulary-word-category">{word.category}</small>
              </label>
            );
          })}
        </div>
      ) : (
        <div className="vocabulary-empty">
          <strong>ยังไม่มีคำศัพท์ในตัวกรองนี้</strong>
          <p>
            {dueOnly
              ? "ไม่มีคำที่ถึงเวลาทบทวนตามตัวกรองปัจจุบัน ลองปิดตัวกรองนี้"
              : "คลังข้อมูลยังมีคำศัพท์เพียง " + vocabulary.length + " คำในขณะนี้ คำศัพท์ของระดับนี้ยังไม่ได้เพิ่มเข้าระบบ"}
          </p>
          {dueOnly && <button className="secondary-button" onClick={() => setDueOnly(false)}>แสดงคำทั้งหมดในระดับนี้</button>}
        </div>
      )}

      <p className="grammar-footnote">
        จำนวนเป้าหมายอ้างอิงหลักสูตร HSK 3.0 ฉบับพฤศจิกายน 2025 · ข้อมูลในคลังนี้นับเฉพาะคำที่เพิ่มเข้าระบบแล้ว ไม่ใช่จำนวนคำทั้งหมดของหลักสูตร
      </p>
    </section>
  );
}
