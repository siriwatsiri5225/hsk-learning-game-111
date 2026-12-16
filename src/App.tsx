
import { useEffect, useState } from "react";

const words = [
  { hanzi: "你好", pinyin: "nǐ hǎo", meaning: "สวัสดี", example: "你好！" },
  { hanzi: "谢谢", pinyin: "xiè xie", meaning: "ขอบคุณ", example: "谢谢你！" },
  { hanzi: "再见", pinyin: "zài jiàn", meaning: "ลาก่อน", example: "明天再见！" },
  { hanzi: "我", pinyin: "wǒ", meaning: "ฉัน / ผม", example: "我是学生。" },
  { hanzi: "你", pinyin: "nǐ", meaning: "คุณ", example: "你好吗？" },
  { hanzi: "是", pinyin: "shì", meaning: "เป็น / คือ / ใช่", example: "我是学生。" },
  { hanzi: "不", pinyin: "bù", meaning: "ไม่", example: "我不是老师。" },
  { hanzi: "好", pinyin: "hǎo", meaning: "ดี", example: "很好！" },
  { hanzi: "学生", pinyin: "xuésheng", meaning: "นักเรียน", example: "我是学生。" },
  { hanzi: "老师", pinyin: "lǎoshī", meaning: "ครู", example: "她是老师。" },
  { hanzi: "中国", pinyin: "Zhōngguó", meaning: "ประเทศจีน", example: "我去中国。" },
  { hanzi: "学习", pinyin: "xuéxí", meaning: "เรียน", example: "我学习中文。" }
];

const questions = [
  { word: "你好", answer: "สวัสดี", options: ["สวัสดี", "ขอบคุณ", "ลาก่อน", "นักเรียน"] },
  { word: "谢谢", answer: "ขอบคุณ", options: ["ประเทศจีน", "ขอบคุณ", "ครู", "ไม่"] },
  { word: "学生", answer: "นักเรียน", options: ["นักเรียน", "สวัสดี", "เรียน", "คุณ"] },
  { word: "再见", answer: "ลาก่อน", options: ["ดี", "ครู", "ลาก่อน", "ฉัน"] },
  { word: "老师", answer: "ครู", options: ["คุณ", "ครู", "ไม่", "ประเทศจีน"] }
];

type Tab = "home" | "learn" | "quiz" | "profile";

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);

  const [xp, setXp] = useState(() =>
    Number(localStorage.getItem("hsk-xp") || 0)
  );

  const [learned, setLearned] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("hsk-learned") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("hsk-xp", String(xp));
    localStorage.setItem("hsk-learned", JSON.stringify(learned));
  }, [xp, learned]);

  const word = words[index];
  const question = questions[qIndex];
  const level = Math.floor(xp / 100) + 1;

  function nextWord() {
    setIndex((index + 1) % words.length);
    setShow(false);
  }

  function learnWord() {
    if (!learned.includes(word.hanzi)) {
      setLearned([...learned, word.hanzi]);
      setXp(xp + 10);
    }
    nextWord();
  }

  function answer(option: string) {
    if (answered) return;
    setSelected(option);
    setAnswered(true);

    if (option === question.answer) {
      setCorrect(correct + 1);
      setXp(xp + 20);
    }
  }

  function nextQuestion() {
    setQIndex((qIndex + 1) % questions.length);
    setSelected("");
    setAnswered(false);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">中</div>
          <div>
            <strong>Chinese Adventure</strong>
            <small>HSK Learning Journey</small>
          </div>
        </div>
        <div className="xp-pill">⭐ {xp} XP</div>
      </header>

      <main className="content">
        {tab === "home" && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">YOUR CHINESE JOURNEY</span>
                <h1>你好！</h1>
                <p>พร้อมออกผจญภัยเรียนภาษาจีนหรือยัง?</p>
              </div>
              <div className="mascot">🐼</div>
            </section>

            <section className="level-card">
              <div className="level-heading">
                <span>LEVEL {level}</span>
                <span>{xp % 100}/100 XP</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${xp % 100}%` }}
                />
              </div>
              <p>สะสม EXP เพื่อเพิ่มระดับ</p>
            </section>

            <h2>ภารกิจวันนี้</h2>
            <section className="mission-card">
              <div className="mission-icon">📖</div>
              <div className="mission-info">
                <strong>เรียนรู้คำศัพท์</strong>
                <p>เรียนคำศัพท์ใหม่และสะสม EXP</p>
                <small>{learned.length}/{words.length} คำที่เรียนแล้ว</small>
              </div>
              <button onClick={() => setTab("learn")}>เริ่มเรียน</button>
            </section>

            <h2>สนามฝึกฝน</h2>
            <div className="mode-grid">
              <button className="mode-card" onClick={() => setTab("learn")}>
                <span>🀄</span>
                <strong>คลังคำศัพท์</strong>
                <small>เรียนรู้คำศัพท์จีน</small>
              </button>
              <button className="mode-card" onClick={() => setTab("quiz")}>
                <span>🎯</span>
                <strong>แบบทดสอบ</strong>
                <small>ท้าทายความจำ</small>
              </button>
            </div>
          </>
        )}

        {tab === "learn" && (
          <section className="study-section">
            <span className="eyebrow">HSK 1 · VOCABULARY</span>
            <h1>คลังคำศัพท์</h1>
            <p className="muted">คำที่ {index + 1} จาก {words.length}</p>

            <button className="word-card" onClick={() => setShow(!show)}>
              <span className="word-hanzi">{word.hanzi}</span>
              {show ? (
                <>
                  <span className="word-pinyin">{word.pinyin}</span>
                  <strong className="word-meaning">{word.meaning}</strong>
                  <small>ตัวอย่าง: {word.example}</small>
                </>
              ) : (
                <span className="flip-hint">แตะเพื่อดูคำอ่านและความหมาย</span>
              )}
            </button>

            <div className="study-actions">
              <button className="secondary-button" onClick={nextWord}>
                ข้าม
              </button>
              <button className="primary-button" onClick={learnWord}>
                จำได้แล้ว +10 XP
              </button>
            </div>
          </section>
        )}

        {tab === "quiz" && (
          <section className="study-section">
            <span className="eyebrow">DAILY CHALLENGE</span>
            <h1>ทดสอบคำศัพท์</h1>
            <p className="muted">เลือกความหมายที่ถูกต้อง</p>

            <div className="quiz-card">
              <small>คำศัพท์ภาษาจีน</small>
              <div className="quiz-word">{question.word}</div>

              <div className="answer-list">
                {question.options.map((option) => {
                  let cls = "answer-option";

                  if (answered && option === question.answer) {
                    cls += " correct";
                  } else if (answered && option === selected) {
                    cls += " incorrect";
                  }

                  return (
                    <button
                      key={option}
                      className={cls}
                      onClick={() => answer(option)}
                      disabled={answered}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="quiz-result">
                  {selected === question.answer
                    ? "ถูกต้อง! +20 XP 🎉"
                    : `คำตอบที่ถูกคือ ${question.answer}`}
                </div>
              )}

              {answered && (
                <button className="primary-button full-button" onClick={nextQuestion}>
                  ข้อต่อไป
                </button>
              )}
            </div>

            <p className="muted">ตอบถูกแล้ว {correct} ข้อ</p>
          </section>
        )}

        {tab === "profile" && (
          <section className="study-section">
            <span className="eyebrow">YOUR PROGRESS</span>
            <h1>ข้อมูลผู้เรียน</h1>

            <div className="profile-card">
              <div className="profile-avatar">🐼</div>
              <h2>นักผจญภัยภาษาจีน</h2>
              <p>LEVEL {level}</p>
            </div>

            <div className="stat-grid">
              <div className="stat-card">
                <strong>{xp}</strong>
                <small>EXP ทั้งหมด</small>
              </div>
              <div className="stat-card">
                <strong>{learned.length}</strong>
                <small>คำศัพท์ที่เรียน</small>
              </div>
              <div className="stat-card">
                <strong>{correct}</strong>
                <small>ตอบถูกในรอบนี้</small>
              </div>
            </div>
          </section>
        )}
      </main>

      <nav className="bottom-nav">
        <button className={tab === "home" ? "active" : ""} onClick={() => setTab("home")}>
          <span>🏠</span>หน้าหลัก
        </button>
        <button className={tab === "learn" ? "active" : ""} onClick={() => setTab("learn")}>
          <span>📚</span>เรียน
        </button>
        <button className={tab === "quiz" ? "active" : ""} onClick={() => setTab("quiz")}>
          <span>🎯</span>ทดสอบ
        </button>
        <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
          <span>👤</span>โปรไฟล์
        </button>
      </nav>
    </div>
  );
}
