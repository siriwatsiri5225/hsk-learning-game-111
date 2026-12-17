import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CircleHelp, RotateCcw, Sparkles } from "lucide-react";
import { hsk1Grammar, type GrammarLesson } from "../data/grammar";

type Mode = "library" | "quiz" | "result";
type Props = { onComplete?: (correct: number, total: number) => void };

function shuffle<T>(items: T[]): T[] {
  const output = [...items];
  for (let i = output.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
}

const categories = ["ทั้งหมด", ...new Set(hsk1Grammar.map((lesson) => lesson.category))];

export default function GrammarStudy({ onComplete }: Props) {
  const [mode, setMode] = useState<Mode>("library");
  const [category, setCategory] = useState("ทั้งหมด");
  const [expandedId, setExpandedId] = useState("G01");
  const [questions, setQuestions] = useState<GrammarLesson[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [resultScore, setResultScore] = useState(0);

  const visibleLessons = useMemo(
    () => category === "ทั้งหมด" ? hsk1Grammar : hsk1Grammar.filter((lesson) => lesson.category === category),
    [category],
  );
  const current = questions[questionIndex];

  function startQuiz() {
    setQuestions(shuffle(hsk1Grammar).slice(0, Math.min(5, hsk1Grammar.length)));
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setResultScore(0);
    setMode("quiz");
  }

  function chooseAnswer(answerIndex: number) {
    if (selected !== null || !current) return;
    setSelected(answerIndex);
    if (answerIndex === current.answerIndex) setScore((value) => value + 1);
  }

  function nextQuestion() {
    if (!current || selected === null) return;
    const nextScore = score;
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1);
      setSelected(null);
      return;
    }
    setResultScore(nextScore);
    setMode("result");
    onComplete?.(nextScore, questions.length);
  }

  function retakeQuiz() {
    startQuiz();
  }

  if (mode === "result") {
    const percent = Math.round((resultScore / Math.max(1, questions.length)) * 100);
    return (
      <section className="grammar-result surface-card">
        <div className="grammar-result-mark"><Sparkles size={23} /></div>
        <div className="section-kicker">GRAMMAR CHECK · COMPLETE</div>
        <h2>ทบทวนไวยากรณ์เสร็จแล้ว</h2>
        <strong className="grammar-result-score">{resultScore} / {questions.length}</strong>
        <p>ความแม่นยำ {percent}% · {percent >= 80 ? "ทำได้ดีมาก ลองทบทวนอีกระดับได้เลย" : "กลับไปอ่านตัวอย่าง แล้วลองทำใหม่อีกครั้ง"}</p>
        <div className="grammar-result-actions">
          <button className="button button-outline" onClick={() => setMode("library")}><BookOpen size={14}/> กลับไปอ่านบทเรียน</button>
          <button className="button button-primary" onClick={retakeQuiz}><RotateCcw size={14}/> ทำแบบฝึกอีกชุด</button>
        </div>
      </section>
    );
  }

  if (mode === "quiz" && current) {
    const correct = selected === current.answerIndex;
    return (
      <section className="grammar-quiz-card surface-card">
        <div className="grammar-quiz-top">
          <div><div className="section-kicker">HSK 3.0 · LEVEL 1</div><b>GRAMMAR CHECK</b></div>
          <span>{questionIndex + 1} / {questions.length}</span>
        </div>
        <div className="grammar-quiz-track"><i style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}/></div>
        <div className="grammar-question-category">{current.category}</div>
        <h2>{current.question}</h2>
        <div className="grammar-answer-list">
          {current.options.map((option, index) => {
            const isCorrect = index === current.answerIndex;
            const isSelected = selected === index;
            const status = selected === null ? "" : isCorrect ? "correct" : isSelected ? "wrong" : "";
            return (
              <button key={option} className={`grammar-answer ${status}`} disabled={selected !== null} onClick={() => chooseAnswer(index)}>
                <span>{String.fromCharCode(65 + index)}</span><b>{option}</b>
                {selected !== null && isCorrect && <CheckCircle2 size={16}/>}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className={correct ? "grammar-feedback correct" : "grammar-feedback wrong"}>
            <b>{correct ? "ถูกต้อง!" : "ยังไม่ถูกต้อง"}</b>
            <p>{current.feedback}</p>
          </div>
        )}
        <div className="grammar-quiz-footer">
          <span>ตอบถูก {score} ข้อ</span>
          <button className="button button-primary" disabled={selected === null} onClick={nextQuestion}>
            {questionIndex === questions.length - 1 ? "ดูผลคะแนน" : "ข้อต่อไป"} <ArrowRight size={15}/>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="grammar-library">
      <div className="grammar-library-header">
        <div>
          <div className="section-kicker">FOUNDATION GRAMMAR</div>
          <h2>ไวยากรณ์จีนระดับเริ่มต้น</h2>
          <p>บทเรียนต้นฉบับ 18 หัวข้อ พร้อมตัวอย่าง พินอิน และคำอธิบายภาษาไทย</p>
        </div>
        <button className="button button-primary" onClick={startQuiz}><CircleHelp size={15}/> ทดสอบไวยากรณ์</button>
      </div>
      <div className="grammar-category-list">
        {categories.map((item) => (
          <button key={item} className={category === item ? "grammar-category active" : "grammar-category"} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>
      <div className="grammar-lesson-list">
        {visibleLessons.map((lesson) => {
          const expanded = expandedId === lesson.id;
          return (
            <article className={expanded ? "grammar-lesson expanded" : "grammar-lesson"} key={lesson.id}>
              <button className="grammar-lesson-trigger" aria-expanded={expanded} onClick={() => setExpandedId(expanded ? "" : lesson.id)}>
                <span className="grammar-lesson-number">{lesson.id}</span>
                <span className="grammar-lesson-title"><b>{lesson.title}</b><small>{lesson.category}</small></span>
                <span className="grammar-lesson-chevron">{expanded ? "−" : "+"}</span>
              </button>
              {expanded && (
                <div className="grammar-lesson-body">
                  <div className="grammar-pattern"><small>โครงสร้าง</small><strong>{lesson.pattern}</strong></div>
                  <p>{lesson.explanation}</p>
                  <div className="grammar-examples">
                    {lesson.examples.map((example) => (
                      <div className="grammar-example" key={example.chinese}>
                        <strong>{example.chinese}</strong>
                        <span>{example.pinyin}</span>
                        <small>{example.meaning}</small>
                      </div>
                    ))}
                  </div>
                  <div className="grammar-tip"><Sparkles size={14}/><span>{lesson.tip}</span></div>
                  <button className="grammar-practice-link" onClick={startQuiz}>ลองทำแบบฝึก <ArrowRight size={13}/></button>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <div className="grammar-scope-note">ชุดนี้เป็นบทเรียนเริ่มต้นที่เรียบเรียงจากขอบเขตไวยากรณ์ HSK 1 ไม่ใช่รายการไวยากรณ์ทางการฉบับครบทุกหัวข้อ</div>
      <button className="grammar-back-top" onClick={() => { setCategory("ทั้งหมด"); setExpandedId("G01"); }}><ArrowLeft size={13}/> กลับหัวข้อแรก</button>
    </section>
  );
}
