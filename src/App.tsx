
import { useEffect, useState } from "react";
import { vocabulary } from "./data/vocabulary";
import QuizGame from "./components/QuizGame";
import GrammarLab from "./components/GrammarLab";
import WritingLab from "./components/WritingLab";
import {
  loadProgress,
  saveProgress,
  type GameProgress,
} from "./utils/storage";
import {
  createReview,
  loadReviews,
  saveReviews,
  updateReview,
  type WordReview,
  type ReviewStatus,
} from "./utils/review";

type Tab = "home" | "learn" | "stats" | "quiz" | "grammar" | "write";

function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [progress, setProgress] = useState<GameProgress>(loadProgress);
  const [reviews, setReviews] = useState<Record<number, WordReview>>(loadReviews);
  const [wordIndex, setWordIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const word = vocabulary[wordIndex];

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveReviews(reviews);
  }, [reviews]);

  const level = Math.floor(progress.exp / 100) + 1;
  const expInLevel = progress.exp % 100;

  const dueWords = vocabulary.filter((item) => {
    const review = reviews[item.id];
    return review && new Date(review.nextReview).getTime() <= Date.now();
  });

  function nextWord() {
    setWordIndex((index) => (index + 1) % vocabulary.length);
    setShowAnswer(false);
  }

  function markLearned() {
    if (!progress.learnedIds.includes(word.id)) {
      setProgress((old) => ({
        ...old,
        learnedIds: [...old.learnedIds, word.id],
        exp: old.exp + 10,
        todayCount: old.todayCount + 1,
      }));
    }

    setReviews((old) => {
      const current = old[word.id] ?? createReview(word.id);
      return {
        ...old,
        [word.id]: updateReview(current, "good"),
      };
    });

    nextWord();
  }

  function rateWord(status: ReviewStatus) {
    setReviews((old) => {
      const current = old[word.id] ?? createReview(word.id);
      return {
        ...old,
        [word.id]: updateReview(current, status),
      };
    });

    nextWord();
  }

  function handleQuizComplete(correct: number, total: number) {
    setProgress((old) => ({
      ...old,
      correct: old.correct + correct,
      attempts: old.attempts + total,
      exp: old.exp + correct * 5,
    }));
  }

  return (
    <main className="app">
      <header className="topbar">
        <div>
          <div className="brand">✦ LOVE & LANGUAGE ACADEMY</div>
          <div className="subtitle">Your Chinese learning adventure</div>
        </div>
        <div className="level-badge">LV. {level}</div>
      </header>

      <section className="hero">
        <div className="hero-label">CHINESE LEARNING JOURNEY</div>
        <h1>เรียนภาษาจีน</h1>
        <p>ค่อย ๆ เรียนรู้ วันละนิด แล้วเก่งขึ้นทุกวัน</p>
        <div className="exp-row">
          <span>LEVEL {level}</span>
          <span>{expInLevel}/100 EXP</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${expInLevel}%` }} />
        </div>
      </section>

      <nav className="tabs">
        <button className={tab === "home" ? "tab active" : "tab"} onClick={() => setTab("home")}>
          ⌂ หน้าหลัก
        </button>
        <button className={tab === "learn" ? "tab active" : "tab"} onClick={() => setTab("learn")}>
          文 เรียน
        </button>
        <button className={tab === "grammar" ? "tab active" : "tab"} onClick={() => setTab("grammar")}>
          文 ไวยากรณ์
        </button>
        <button className={tab === "write" ? "tab active" : "tab"} onClick={() => setTab("write")}>
          ✍️ ฝึกเขียน
        </button>
        <button className={tab === "quiz" ? "tab active" : "tab"} onClick={() => setTab("quiz")}>
          ✎ ทดสอบ
        </button>
        <button className={tab === "stats" ? "tab active" : "tab"} onClick={() => setTab("stats")}>
          ◈ สถิติ
        </button>
      </nav>

      {tab === "home" && (
        <section className="content">
          <div className="eyebrow">YOUR DAILY JOURNEY</div>
          <h2>วันนี้มาเรียนกันเถอะ</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <span>📚</span>
              <strong>{progress.learnedIds.length}</strong>
              <small>คำที่เรียนแล้ว</small>
            </div>
            <div className="stat-card">
              <span>⭐</span>
              <strong>{progress.exp}</strong>
              <small>EXP ทั้งหมด</small>
            </div>
            <div className="stat-card">
              <span>🎯</span>
              <strong>{progress.todayCount}/{progress.goal}</strong>
              <small>เป้าหมายวันนี้</small>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">เป้าหมายคำศัพท์ต่อวัน</div>
            <p>เลือกจำนวนคำที่เหมาะกับตัวเอง</p>
            <div className="goal-options">
              {[5, 8, 10, 12, 15].map((goal) => (
                <button
                  key={goal}
                  className={progress.goal === goal ? "goal active" : "goal"}
                  onClick={() => setProgress((old) => ({ ...old, goal }))}
                >
                  {goal} คำ
                </button>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">คลังคำศัพท์ HSK 3.0 ระดับ 1</div>
            <h2>{vocabulary.length}/300 คำ</h2>
            <p>ตอนนี้มีคำศัพท์พร้อมฝึก {vocabulary.length} คำ จากเป้าหมาย 300 คำ คลังยังไม่ครบระดับ</p>
          </div>

          <div className="panel">
            <div className="panel-title">🔄 คำศัพท์ที่ถึงเวลาทบทวน</div>
            <h2>{dueWords.length} คำ</h2>
            <p>กลับมาทบทวนคำที่เคยเรียนแล้ว</p>
            <button
              className="secondary-button"
              disabled={dueWords.length === 0}
              onClick={() => {
                if (dueWords.length > 0) {
                  const index = vocabulary.findIndex(
                    (item) => item.id === dueWords[0].id
                  );
                  setWordIndex(index);
                  setShowAnswer(false);
                  setTab("learn");
                }
              }}
            >
              {dueWords.length > 0 ? "เริ่มทบทวน" : "ยังไม่มีคำที่ต้องทบทวน"}
            </button>
          </div>

          <div className="action-card">
            <div className="action-icon">📖</div>
            <div className="action-info">
              <h3>เรียนคำศัพท์</h3>
              <p>เรียนรู้ตัวจีน Pinyin และความหมาย</p>
            </div>
            <button className="primary-button" onClick={() => setTab("learn")}>
              เริ่มเรียน
            </button>
          </div>

          <div className="action-card">
            <div className="action-icon">🧠</div>
            <div className="action-info">
              <h3>ทดสอบความจำ</h3>
              <p>ลองทดสอบคำศัพท์ที่เรียนมา</p>
            </div>
            <button className="secondary-button" onClick={() => setTab("quiz")}>
              เริ่มทดสอบ
            </button>
          </div>

          <div className="action-card">
            <div className="action-icon">文</div>
            <div className="action-info">
              <h3>ห้องเรียนไวยากรณ์ HSK 1–6</h3>
              <p>ฝึกโครงสร้างประโยค ตัวอย่าง และทบทวนจุดที่ยังจำไม่ได้</p>
            </div>
            <button className="primary-button" onClick={() => setTab("grammar")}>
              เข้าเรียน
            </button>
          </div>

          <div className="action-card">
            <div className="action-icon">✍️</div>
            <div className="action-info">
              <h3>ห้องฝึกเขียนตัวจีน</h3>
              <p>ดูส่วนประกอบ ลำดับขีด และลองเขียนด้วยมือ</p>
            </div>
            <button className="secondary-button" onClick={() => setTab("write")}>
              ฝึกเขียน
            </button>
          </div>
        </section>
      )}

      {tab === "learn" && (
        <section className="content">
          <div className="eyebrow">VOCABULARY LEARNING</div>
          <h2>เรียนรู้คำศัพท์</h2>
          <p className="muted">คำที่ {wordIndex + 1} จาก {vocabulary.length} คำในคลัง · HSK 1 มีเป้าหมาย 300 คำตามหลักสูตรปี 2025</p>

          <div className="word-card">
            <span className="category">{word.category}</span>
            <div className="hanzi">{word.hanzi}</div>
            <div className="pinyin">{word.pinyin}</div>

            {showAnswer ? (
              <div className="answer-area">
                <div className="meaning">{word.meaning}</div>
                <div className="example">{word.example}</div>
                <div>{word.examplePinyin}</div>
                <div className="muted">{word.exampleMeaning}</div>
              </div>
            ) : (
              <p className="muted">ลองนึกความหมายก่อนเปิดคำตอบ</p>
            )}

            <button
              className="primary-button wide"
              onClick={() => setShowAnswer(!showAnswer)}
            >
              {showAnswer ? "ซ่อนคำตอบ" : "ดูความหมาย"}
            </button>

            {showAnswer && (
              <>
                <button className="success-button wide" onClick={markLearned}>
                  ✓ จำได้แล้ว (+10 EXP หากเป็นคำใหม่)
                </button>

                <div className="panel">
                  <div className="panel-title">ประเมินความจำ</div>
                  <p>เลือกตามความรู้สึกจริงของคุณ</p>
                  <button className="quiz-option wide" onClick={() => rateWord("again")}>
                    ❌ จำไม่ได้
                  </button>
                  <button className="quiz-option wide" onClick={() => rateWord("hard")}>
                    😓 จำได้ยาก
                  </button>
                  <button className="quiz-option wide" onClick={() => rateWord("good")}>
                    🙂 จำได้
                  </button>
                  <button className="quiz-option wide" onClick={() => rateWord("easy")}>
                    😎 จำได้ง่ายมาก
                  </button>
                </div>
              </>
            )}

            <button className="text-button" onClick={nextWord}>
              ข้ามคำนี้ →
            </button>
          </div>
        </section>
      )}

      {tab === "quiz" && (
        <section className="content">
          <QuizGame onComplete={handleQuizComplete} />
        </section>
      )}

      {tab === "grammar" && (
        <section className="content">
          <GrammarLab />
        </section>
      )}

      {tab === "write" && (
        <section className="content">
          <WritingLab />
        </section>
      )}

      {tab === "stats" && (
        <section className="content">
          <div className="eyebrow">YOUR PROGRESS</div>
          <h2>สถิติการเรียน</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <span>📚</span>
              <strong>{progress.learnedIds.length}</strong>
              <small>คำที่เรียนแล้ว</small>
            </div>
            <div className="stat-card">
              <span>⭐</span>
              <strong>{progress.exp}</strong>
              <small>EXP</small>
            </div>
            <div className="stat-card">
              <span>🔄</span>
              <strong>{dueWords.length}</strong>
              <small>คำที่ต้องทบทวน</small>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">ความคืบหน้าคำศัพท์</div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(
                    (progress.learnedIds.length / vocabulary.length) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
            <p>{progress.learnedIds.length} / {vocabulary.length} คำ</p>
          </div>

          <div className="panel">
            <div className="panel-title">ผลการทดสอบ</div>
            <p>ทำแบบทดสอบแล้ว {progress.attempts} ข้อ</p>
            <p>ตอบถูก {progress.correct} ข้อ</p>
            <p>ความแม่นยำ {progress.attempts > 0
              ? Math.round((progress.correct / progress.attempts) * 100)
              : 0}%</p>
          </div>
        </section>
      )}

      <footer className="footer">
        LOVE & LANGUAGE ACADEMY
        <p>Learn a little. Grow every day.</p>
      </footer>
    </main>
  );
}

export default App;
