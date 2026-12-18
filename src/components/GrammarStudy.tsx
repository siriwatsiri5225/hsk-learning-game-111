import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CircleHelp, RotateCcw, Sparkles } from "lucide-react";
import { hsk1Grammar, hsk2Grammar, type GrammarLesson } from "../data/grammar";
import { hsk3Grammar } from "../data/grammarHsk3";
import { hsk4Grammar } from "../data/grammarHsk4";
import { hsk5Grammar } from "../data/grammarHsk5";
import { hsk6Grammar } from "../data/grammarHsk6";
import { hsk1GrammarSyllabus, type GrammarSyllabusPoint } from "../data/grammarSyllabus";
import { hsk2GrammarSyllabus } from "../data/grammarSyllabusHsk2";
import { hsk3GrammarSyllabus } from "../data/grammarSyllabusHsk3";
import { hsk4GrammarSyllabus } from "../data/grammarSyllabusHsk4";
import { hsk5GrammarSyllabus } from "../data/grammarSyllabusHsk5";
import { hsk6GrammarSyllabus } from "../data/grammarSyllabusHsk6";
import "./GrammarSyllabus.css";

type Mode = "library" | "quiz" | "result";
type AvailableLevel = 1 | 2 | 3 | 4 | 5 | 6;
type Props = { onComplete?: (correct: number, total: number) => void };

const grammarByLevel: Record<AvailableLevel, GrammarLesson[]> = {
  1: hsk1Grammar,
  2: hsk2Grammar,
  3: hsk3Grammar,
  4: hsk4Grammar,
  5: hsk5Grammar,
  6: hsk6Grammar,
};

const levelCards = [
  { level: 1, title: "พื้นฐาน", available: true },
  { level: 2, title: "เริ่มต้นต่อยอด", available: true },
  { level: 3, title: "ต่อยอด", available: true },
  { level: 4, title: "ระดับกลาง", available: true },
  { level: 5, title: "ระดับกลางสูง", available: true },
  { level: 6, title: "ระดับสูง", available: true },
] as const;

const hsk1SyllabusGroups: { category: string; points: GrammarSyllabusPoint[] }[] = Array.from(
  hsk1GrammarSyllabus.reduce((groups, point) => {
    const group = groups.get(point.category) ?? [];
    group.push(point);
    groups.set(point.category, group);
    return groups;
  }, new Map<string, GrammarSyllabusPoint[]>()).entries(),
).map(([category, points]) => ({ category, points }));

const hsk2SyllabusGroups: { category: string; points: GrammarSyllabusPoint[] }[] = Array.from(
  hsk2GrammarSyllabus.reduce((groups, point) => {
    const group = groups.get(point.category) ?? [];
    group.push(point);
    groups.set(point.category, group);
    return groups;
  }, new Map<string, GrammarSyllabusPoint[]>()).entries(),
).map(([category, points]) => ({ category, points }));

const hsk3SyllabusGroups: { category: string; points: GrammarSyllabusPoint[] }[] = Array.from(
  hsk3GrammarSyllabus.reduce((groups, point) => {
    const group = groups.get(point.category) ?? [];
    group.push(point);
    groups.set(point.category, group);
    return groups;
  }, new Map<string, GrammarSyllabusPoint[]>()).entries(),
).map(([category, points]) => ({ category, points }));

const hsk4SyllabusGroups: { category: string; points: GrammarSyllabusPoint[] }[] = Array.from(
  hsk4GrammarSyllabus.reduce((groups, point) => {
    const group = groups.get(point.category) ?? [];
    group.push(point);
    groups.set(point.category, group);
    return groups;
  }, new Map<string, GrammarSyllabusPoint[]>()).entries(),
).map(([category, points]) => ({ category, points }));

const hsk5SyllabusGroups: { category: string; points: GrammarSyllabusPoint[] }[] = Array.from(
  hsk5GrammarSyllabus.reduce((groups, point) => {
    const group = groups.get(point.category) ?? [];
    group.push(point);
    groups.set(point.category, group);
    return groups;
  }, new Map<string, GrammarSyllabusPoint[]>()).entries(),
).map(([category, points]) => ({ category, points }));

const hsk6SyllabusGroups: { category: string; points: GrammarSyllabusPoint[] }[] = Array.from(
  hsk6GrammarSyllabus.reduce((groups, point) => {
    const group = groups.get(point.category) ?? [];
    group.push(point);
    groups.set(point.category, group);
    return groups;
  }, new Map<string, GrammarSyllabusPoint[]>()).entries(),
).map(([category, points]) => ({ category, points }));

function shuffle<T>(items: T[]): T[] {
  const output = [...items];
  for (let i = output.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
}

export default function GrammarStudy({ onComplete }: Props) {
  const [mode, setMode] = useState<Mode>("library");
  const [level, setLevel] = useState<AvailableLevel>(1);
  const [category, setCategory] = useState("ทั้งหมด");
  const [expandedId, setExpandedId] = useState("G01");
  const [scrollToLesson, setScrollToLesson] = useState(false);
  const [questions, setQuestions] = useState<GrammarLesson[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [resultScore, setResultScore] = useState(0);

  const activeLessons = grammarByLevel[level];
  const activeSyllabusGroups = level === 1 ? hsk1SyllabusGroups : level === 2 ? hsk2SyllabusGroups : level === 3 ? hsk3SyllabusGroups : level === 4 ? hsk4SyllabusGroups : level === 5 ? hsk5SyllabusGroups : hsk6SyllabusGroups;
  const activeSyllabusCount = level === 1 ? hsk1GrammarSyllabus.length : level === 2 ? hsk2GrammarSyllabus.length : level === 3 ? hsk3GrammarSyllabus.length : level === 4 ? hsk4GrammarSyllabus.length : level === 5 ? hsk5GrammarSyllabus.length : hsk6GrammarSyllabus.length;
  const categories = useMemo(
    () => ["ทั้งหมด", ...new Set(activeLessons.map((lesson) => lesson.category))],
    [activeLessons],
  );
  const visibleLessons = useMemo(
    () => category === "ทั้งหมด" ? activeLessons : activeLessons.filter((lesson) => lesson.category === category),
    [activeLessons, category],
  );
  const current = questions[questionIndex];

  function changeLevel(nextLevel: AvailableLevel) {
    setLevel(nextLevel);
    setCategory("ทั้งหมด");
    setExpandedId(nextLevel === 1 ? "G01" : nextLevel === 2 ? "H2-01" : nextLevel === 3 ? "H3-01" : nextLevel === 4 ? "H4-01" : nextLevel === 5 ? "H5-01" : "H6-01");
    setMode("library");
  }

  function startQuiz(pool: GrammarLesson[] = visibleLessons) {
    const source = pool.length ? pool : activeLessons;
    setQuestions(shuffle(source).slice(0, Math.min(5, source.length)));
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
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1);
      setSelected(null);
      return;
    }
    setResultScore(score);
    setMode("result");
    onComplete?.(score, questions.length);
  }

  function retakeQuiz() {
    startQuiz();
  }

  function openSyllabusLesson(lessonId: string) {
    setLevel(lessonId.startsWith("G") ? 1 : lessonId.startsWith("H2-") ? 2 : lessonId.startsWith("H3-") ? 3 : lessonId.startsWith("H4-") ? 4 : lessonId.startsWith("H5-") ? 5 : 6);
    setCategory("ทั้งหมด");
    setExpandedId(lessonId);
    setMode("library");
    setScrollToLesson(true);
  }

  useEffect(() => {
    if (!scrollToLesson || mode !== "library") return;
    const lesson = document.querySelector<HTMLElement>(`[data-grammar-lesson="${expandedId}"]`);
    if (!lesson) return;
    lesson.scrollIntoView({ behavior: "smooth", block: "start" });
    setScrollToLesson(false);
  }, [scrollToLesson, mode, level, expandedId]);

  if (mode === "result") {
    const percent = Math.round((resultScore / Math.max(1, questions.length)) * 100);
    return (
      <section className="grammar-result surface-card">
        <div className="grammar-result-mark"><Sparkles size={23} /></div>
        <div className="section-kicker">GRAMMAR CHECK · HSK {level}</div>
        <h2>ทบทวนไวยากรณ์เสร็จแล้ว</h2>
        <strong className="grammar-result-score">{resultScore} / {questions.length}</strong>
        <p>ความแม่นยำ {percent}% · {percent >= 80 ? "ทำได้ดีมาก ลองอ่านบทต่อไปได้เลย" : "กลับไปอ่านตัวอย่าง แล้วลองทำใหม่อีกครั้ง"}</p>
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
          <div><div className="section-kicker">HSK 3.0 · LEVEL {level}</div><b>GRAMMAR CHECK</b></div>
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
          <div className="section-kicker">HSK 3.0 · GRAMMAR PATH</div>
          <h2>คลังไวยากรณ์จีน HSK 1–6</h2>
          <p>เรียบเรียงเป็นบทเรียนย่อย มีโครงสร้าง ตัวอย่าง พินอิน คำแปล และแบบทดสอบท้ายบท</p>
        </div>
        <button className="button button-primary" onClick={() => startQuiz()}><CircleHelp size={15}/> ทดสอบ HSK {level}</button>
      </div>

      <div className="grammar-level-grid" aria-label="เลือกระดับไวยากรณ์">
        {levelCards.map((item) => (
          <button
            key={item.level}
            className={`grammar-level-card ${level === item.level ? "active" : ""} ${!item.available ? "locked" : ""}`}
            disabled={!item.available}
            aria-pressed={item.available ? level === item.level : undefined}
            onClick={() => changeLevel(item.level as AvailableLevel)}
          >
            <b>HSK {item.level}</b>
            <small>{item.available ? `${grammarByLevel[item.level as AvailableLevel].length} บทเรียน` : item.title}</small>
          </button>
        ))}
      </div>

      <section className="grammar-syllabus-panel" aria-label={`แผนผังไวยากรณ์ HSK ${level}`}>
        <div className="grammar-syllabus-heading">
          <div><b>แผนผังหัวข้อ HSK {level}</b><small>แตะหัวข้อเพื่อเปิดบทเรียนที่เกี่ยวข้องได้ทันที</small></div>
          <span>{activeSyllabusCount} จุด · {activeSyllabusGroups.length} หมวด</span>
        </div>
        <div className="grammar-syllabus-groups">
          {activeSyllabusGroups.map((group, index) => (
            <details className="grammar-syllabus-group" key={group.category} open={index === 0}>
              <summary><b>{group.category}</b><span>{group.points.length} หัวข้อ</span></summary>
              <div className="grammar-syllabus-points">
                {group.points.map((point) => (
                  <button key={point.id} type="button" onClick={() => openSyllabusLesson(point.lessonId)}>
                    <span className="grammar-syllabus-number">{point.id.startsWith("H") ? point.id.slice(3) : point.id.slice(1)}</span>
                    <span className="grammar-syllabus-title">{point.title}</span>
                    <small>เปิดบทเรียน <ArrowRight size={12}/></small>
                  </button>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <div className="grammar-level-summary">
        <strong>HSK {level} · {activeLessons.length} บทเรียน</strong>
        <span>{level === 1 ? "พื้นฐานการสร้างประโยค คำถาม คำช่วย จำนวน และตำแหน่ง" : level === 2 ? "คำ วลี ส่วนประกอบประโยค รูปประโยคเปรียบเทียบ และประโยคเชื่อมเหตุผล" : "สำนวน ส่วนเสริมกริยา ประโยค 把/被 และรูปประโยคซับซ้อน"}</span>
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
            <article data-grammar-lesson={lesson.id} className={expanded ? "grammar-lesson expanded" : "grammar-lesson"} key={lesson.id}>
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
                  <button className="grammar-practice-link" onClick={() => startQuiz([lesson])}>ทำแบบฝึกบทนี้ <ArrowRight size={13}/></button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="grammar-scope-note">HSK 1: 70 จุด · HSK 2: 72 จุด · HSK 3: 96 จุด · HSK 4: 95 จุด/16 บท · HSK 5: 70 จุด/12 บท · HSK 6: 50 จุด/10 บท คำอธิบายและตัวอย่างภาษาไทยเป็นเนื้อหาช่วยเรียนที่เรียบเรียงขึ้น ไม่ใช่คำแปลทางการ</div>
      <button className="grammar-back-top" onClick={() => { setCategory("ทั้งหมด"); setExpandedId(level === 1 ? "G01" : level === 2 ? "H2-01" : level === 3 ? "H3-01" : level === 4 ? "H4-01" : level === 5 ? "H5-01" : "H6-01"); setScrollToLesson(true); }}><ArrowLeft size={13}/> กลับหัวข้อแรก</button>
    </section>
  );
}
