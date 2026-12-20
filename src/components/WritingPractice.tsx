import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Check, ChevronLeft, ChevronRight, Eye, EyeOff, Lightbulb, LoaderCircle, RotateCcw, SkipForward, Sparkles } from "lucide-react";
import type { Vocabulary } from "../data/vocabulary";
import type { ReviewStatus } from "../utils/review";
import type { CharacterWritingStat } from "../utils/storage";
import "./WritingPractice.css";

type WriterQuizOptions = {
  onCorrectStroke?: (data: unknown) => void;
  onMistake?: (data: { strokeNum?: number; mistakesOnStroke?: number; totalMistakes?: number }) => void;
  onComplete?: () => void;
};
type HanziWriterInstance = {
  animateCharacter: (options?: { onComplete?: () => void }) => void;
  animateStroke: (strokeNum: number, options?: { onComplete?: () => void }) => void;
  quiz: (options?: WriterQuizOptions) => void;
  cancelQuiz?: () => void;
};
type HanziWriterApi = {
  create: (element: HTMLElement, character: string, options: Record<string, unknown>) => HanziWriterInstance;
  loadCharacterData: (character: string) => Promise<{ strokes: string[] }>;
};
declare global {
  interface Window { HanziWriter?: HanziWriterApi }
}

let writerLoadPromise: Promise<HanziWriterApi> | null = null;
function loadHanziWriter(): Promise<HanziWriterApi> {
  if (window.HanziWriter) return Promise.resolve(window.HanziWriter);
  if (writerLoadPromise) return writerLoadPromise;
  writerLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js";
    script.async = true;
    script.dataset.hanziWriter = "true";
    script.onload = () => {
      if (window.HanziWriter) resolve(window.HanziWriter);
      else { writerLoadPromise = null; reject(new Error("Hanzi Writer did not initialize")); }
    };
    script.onerror = () => { writerLoadPromise = null; reject(new Error("Could not load Hanzi Writer")); };
    document.head.appendChild(script);
  });
  return writerLoadPromise;
}

type Props = {
  words: Vocabulary[];
  characterStats: Record<string, CharacterWritingStat>;
  priorityWordIds: number[];
  onCharacterEvent: (character: string, event: "attempt" | "mistake" | "complete", strokeNumber?: number) => void;
  onRate: (wordId: number, status: ReviewStatus) => void;
};
type StrokeHint = { symbol: string; name: string; thai: string; movement: string };
const strokeHints: StrokeHint[] = [
  { symbol: "一", name: "横 héng", thai: "ขีดนอน", movement: "เริ่มด้านซ้าย แล้วลากไปทางขวา" },
  { symbol: "丨", name: "竖 shù", thai: "ขีดตั้ง", movement: "เริ่มด้านบน แล้วลากลงด้านล่าง" },
  { symbol: "丿", name: "撇 piě", thai: "ขีดเฉียงซ้าย", movement: "เริ่มด้านบน แล้วปัดลงไปทางซ้าย" },
  { symbol: "㇏", name: "捺 nà", thai: "ขีดเฉียงขวา", movement: "เริ่มด้านบน แล้วกดลากเฉียงลงขวา" },
  { symbol: "丶", name: "点 diǎn", thai: "จุด", movement: "แตะเริ่มแล้วลากสั้น ๆ ตามทิศของจุด" },
  { symbol: "㇀", name: "提 tí", thai: "ขีดสะบัดขึ้น", movement: "เริ่มต่ำ แล้วสะบัดเฉียงขึ้นขวา" },
  { symbol: "𠃍", name: "折 zhé", thai: "ขีดหักมุม", movement: "ลากต่อเนื่องแล้วเปลี่ยนทิศตรงมุม โดยไม่ยกปากกา" },
  { symbol: "亅", name: "钩 gōu", thai: "ขีดตวัด/ตะขอ", movement: "ลากเส้นหลักก่อน แล้วตวัดปลายเป็นตะขอ" }
];
const orderRules = [
  { title: "บนลงล่าง", detail: "ส่วนที่อยู่ด้านบนมักเขียนก่อนส่วนด้านล่าง" },
  { title: "ซ้ายไปขวา", detail: "เมื่อมีส่วนซ้ายและขวา ให้เริ่มจากด้านซ้ายก่อน" },
  { title: "横 ก่อน 竖", detail: "ขีดนอนมักมาก่อนขีดตั้งเมื่อเส้นตัดกัน" },
  { title: "撇 ก่อน 捺", detail: "ขีดเฉียงซ้ายมักมาก่อนขีดเฉียงขวา" },
  { title: "ด้านนอกก่อนด้านใน", detail: "ตัวอักษรที่มีกรอบ มักเริ่มจากกรอบก่อนเติมด้านใน" },
  { title: "ปิดกรอบเป็นลำดับท้าย", detail: "ขีดปิดกรอบด้านล่างมักเขียนหลังส่วนประกอบด้านใน" },
  { title: "ตรงกลางก่อนด้านข้าง", detail: "ตัวอักษรที่สมมาตรบางตัวเริ่มจากตรงกลางแล้วค่อยเขียนสองข้าง" }
];

export default function WritingPractice({ words, characterStats, priorityWordIds, onCharacterEvent, onRate }: Props) {
  const [position, setPosition] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [isQuiz, setIsQuiz] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);
  const [selectedStroke, setSelectedStroke] = useState(0);
  const [libraryStatus, setLibraryStatus] = useState<"loading" | "ready" | "error">("loading");
  const [quizDone, setQuizDone] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [completedCharacters, setCompletedCharacters] = useState<number[]>([]);
  const [completedWords, setCompletedWords] = useState<number[]>([]);
  const [loadRetry, setLoadRetry] = useState(0);
  const [showMemoryTips, setShowMemoryTips] = useState(true);
  const targetRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriterInstance | null>(null);
  const orderedWords = useMemo(() => {
    const score = (word: Vocabulary) => {
      const wordPriority = priorityWordIds.includes(word.id) ? 10000 : 0;
      const characterPriority = Array.from(word.hanzi).reduce((sum, character) => {
        const stat = characterStats[character];
        return sum + (stat ? stat.mistakes * 3 + Math.max(0, stat.attempts - stat.completions) : 0);
      }, 0);
      return wordPriority + characterPriority;
    };
    return [...words].sort((a, b) => score(b) - score(a));
  }, [words, priorityWordIds]);
  const repeatQueueCount = useMemo(() => orderedWords.filter(word =>
    priorityWordIds.includes(word.id) || Array.from(word.hanzi).some(character => {
      const stat = characterStats[character];
      return !!stat && (stat.attempts > stat.completions || stat.mistakes > 0);
    })
  ).length, [orderedWords, characterStats, priorityWordIds]);
  const currentWord = orderedWords.length ? orderedWords[position % orderedWords.length] : undefined;
  const characters = useMemo(() => currentWord ? Array.from(currentWord.hanzi) : [], [currentWord]);
  const currentCharacter = characters[characterIndex] ?? characters[0] ?? "";

  useEffect(() => {
    setPosition(0);
    setCharacterIndex(0);
    setCompletedCharacters([]);
    setCompletedWords([]);

  }, [words]);

  useEffect(() => {
    let active = true;
    writerRef.current?.cancelQuiz?.();
    writerRef.current = null;
    setLibraryStatus("loading");
    setStrokeCount(0);
    setCorrectCount(0);
    setMistakeCount(0);
    setQuizDone(false);
    setFeedback("");
    if (targetRef.current) targetRef.current.replaceChildren();
    if (!currentCharacter) return;

    loadHanziWriter().then(async (api) => {
      if (!active || !targetRef.current) return;
      const data = await api.loadCharacterData(currentCharacter);
      if (!active || !targetRef.current) return;
      setStrokeCount(data.strokes.length);
      const writer = api.create(targetRef.current, currentCharacter, {
        width: 260,
        height: 260,
        padding: 18,
        showCharacter: !isQuiz,
        showOutline: !isQuiz,
        strokeColor: "#263348",
        radicalColor: "#b99a62",
        outlineColor: "#e7dfd1",
        highlightColor: "#d5a46d",
        drawingColor: "#263348",
        drawingWidth: 6,
        showHintAfterMisses: 2,
        delayBetweenStrokes: 500
      });
      writerRef.current = writer;
      setLibraryStatus("ready");
      if (isQuiz) {
        setFeedback("เริ่มลากขีดแรกบนพื้นที่ด้านซ้าย");
        writer.quiz({
          onCorrectStroke: () => {
            if (!active) return;
            setCorrectCount((count) => count + 1);
            setFeedback("ถูกต้อง! ลำดับและทิศทางของขีดนี้ผ่านแล้ว");
          },
          onMistake: (data) => {
            if (!active) return;
            setMistakeCount((count) => count + 1);
            const number = typeof data.strokeNum === "number" ? data.strokeNum + 1 : 0;
            onCharacterEvent(currentCharacter, "mistake", number || undefined);
            setFeedback(number ? `ยังไม่ตรง ลองสังเกตขีดที่ ${number}: จุดเริ่มและทิศทางการลาก` : "ยังไม่ตรง ลองเริ่มจากจุดต้นของเส้นแล้วลากตามทิศทาง");
          },
          onComplete: () => {
            if (!active) return;
            setQuizDone(true);
            onCharacterEvent(currentCharacter, "complete");
            setCompletedCharacters((items) => items.includes(characterIndex) ? items : [...items, characterIndex]);
            setFeedback("เยี่ยมมาก! เขียนครบตามลำดับขีดแล้ว");
          }
        });
      }
    }).catch(() => {
      if (active) {
        setLibraryStatus("error");
        setFeedback("เชื่อมต่อคลังลำดับขีดไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วกดโหลดอีกครั้ง");
      }
    });
    return () => {
      active = false;
      writerRef.current?.cancelQuiz?.();
    };
  }, [currentCharacter, isQuiz, loadRetry]);

  function resetWord() {
    setCharacterIndex(0);
    setIsQuiz(false);
    setCompletedCharacters([]);
  }
  function nextWord() {
    setPosition((value) => value + 1);
    resetWord();
  }
  function rate(status: ReviewStatus) {
    if (!currentWord) return;
    onRate(currentWord.id, status);
    if (status !== "again") setCompletedWords((items) => items.includes(currentWord.id) ? items : [...items, currentWord.id]);
    nextWord();
  }
  function selectCharacter(index: number) {
    setCharacterIndex(index);
    setSelectedStroke(0);
    setIsQuiz(false);
  }
  function startQuiz() {
    onCharacterEvent(currentCharacter, "attempt");
    setCorrectCount(0);
    setMistakeCount(0);
    setQuizDone(false);
    setFeedback("เริ่มจากจุดที่ 1 แล้วลากตามลำดับที่ฝึกมา");
    setIsQuiz(true);
  }

  if (!currentWord) {
    return <section className="surface-card writing-practice-card"><h2>ยังไม่มีคำศัพท์ให้ฝึกเขียน</h2><p>เลือกคลัง HSK หรือคำศัพท์อย่างน้อยหนึ่งคำก่อนเริ่ม</p></section>;
  }

  const allCharactersDone = characters.length > 0 && characters.every((_, index) => completedCharacters.includes(index));
  const currentDone = completedCharacters.includes(characterIndex);

  return (
    <section className="surface-card writing-practice-card">
      <div className="writing-practice-heading">
        <div>
          <div className="section-kicker">HANZI STROKE ORDER & HANDWRITING</div>
          <h2>ฝึกเขียนจีนอย่างเป็นขั้นตอน</h2>
          <p>ดูจุดเริ่ม ทิศทาง จุดหักมุม แล้วลองเขียนด้วยนิ้วหรือเมาส์</p>
        </div>
        <span className="writing-practice-count">ผ่านแล้ว {completedWords.length} คำ · คิวทบทวน {repeatQueueCount} คำ</span>
      </div>

      {repeatQueueCount>0&&<p className="writing-queue-note">ระบบจัดคำที่เคยเขียนผิดหรือมีตัวอักษรที่ยังไม่ผ่านไว้ด้านหน้าคิวโดยอัตโนมัติ</p>}
      <div className="writing-practice-word">
        <strong className="writing-practice-word-hanzi">{currentWord.hanzi}</strong>
        <div className="writing-practice-word-copy">
          <b>{currentWord.pinyin}</b>
          <span>{currentWord.meaning}</span>
          <small>HSK {currentWord.hskLevel} · {currentWord.partOfSpeech}</small>
        </div>
      </div>

      {characters.length > 1 && (
        <div className="writing-character-picker" aria-label="เลือกตัวอักษรในคำ">
          {characters.map((character, index) => (
            <button key={index} type="button" className={characterIndex === index ? "active" : ""} onClick={() => selectCharacter(index)}>
              <strong>{character}</strong><small>{completedCharacters.includes(index) ? "ผ่านแล้ว" : `ตัวที่ ${index + 1}`}</small>
            </button>
          ))}
        </div>
      )}

      <div className="writing-workspace">
        <div className="writing-character-panel">
          <div className="writing-character-label">
            <span>{isQuiz ? "ลองเขียนตามลำดับ" : "ตัวอย่างลำดับขีด"}</span>
            <b>{currentCharacter || "—"}</b>
          </div>
          <div ref={targetRef} className="writing-hanzi-target" aria-label={`แสดงลำดับขีดของ ${currentCharacter}`} />
          {libraryStatus === "loading" && <div className="writing-overlay-message"><LoaderCircle size={18} className="writing-spin"/> กำลังโหลดลำดับขีด…</div>}
          {libraryStatus === "error" && <div className="writing-overlay-message writing-error">โหลดข้อมูลไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองใหม่</div>}
          <div className="writing-stroke-count">
            {strokeCount ? <><b>{strokeCount}</b> ขีดทั้งหมด <span>·</span> {isQuiz ? `เขียนถูก ${correctCount} ขีด` : "ดูตัวอย่างได้ทีละขีด"}</> : "กำลังเตรียมข้อมูลเส้น"}
          </div>
        </div>
        <div className="writing-instructions">
          <div className="writing-step-title"><span className="writing-step-number">1</span><div><b>ดูทิศทางการเขียน</b><small>แอนิเมชันแสดงตั้งแต่จุดเริ่มจนถึงปลายเส้น</small></div></div>
          <div className="writing-stroke-actions">
            <button type="button" onClick={() => writerRef.current?.animateCharacter()} disabled={libraryStatus !== "ready" || isQuiz}><RotateCcw size={15}/> ดูทุกขีดเรียงลำดับ</button>
            <button type="button" onClick={() => writerRef.current?.animateStroke(selectedStroke)} disabled={libraryStatus !== "ready" || isQuiz || !strokeCount}>เล่นขีดที่ {selectedStroke + 1}</button>
          </div>
          {libraryStatus === "error" && <button type="button" className="writing-retry-button" onClick={() => setLoadRetry((value) => value + 1)}><RotateCcw size={14}/> ลองโหลดข้อมูลอีกครั้ง</button>}
          {strokeCount > 0 && (
            <div className="writing-stroke-list" aria-label="เลือกลำดับขีด">
              {Array.from({ length: strokeCount }, (_, index) => (
                <button key={index} type="button" className={selectedStroke === index ? "active" : ""} onClick={() => { setSelectedStroke(index); writerRef.current?.animateStroke(index); }} disabled={isQuiz}>
                  {index + 1}
                </button>
              ))}
            </div>
          )}
          <div className="writing-direction-note"><Sparkles size={16}/><span><b>สังเกตให้ครบ 3 จุด</b> จุดที่ปากกาเริ่มต้น → ทิศทางที่ลาก → จุดที่หยุด ยก หรือหักมุม</span></div>
          <div className="writing-mode-actions">
            {!isQuiz
              ? <button type="button" className="writing-primary-action" onClick={startQuiz} disabled={libraryStatus !== "ready"}><BookOpen size={15}/> ลองเขียนเอง ไม่ดูตัวอย่าง</button>
              : <button type="button" onClick={() => setIsQuiz(false)}><Eye size={15}/> กลับไปดูตัวอย่าง</button>}
            {isQuiz && <button type="button" onClick={startQuiz}><RotateCcw size={14}/> เริ่มทดสอบใหม่</button>}
          </div>
          {isQuiz && <div className="writing-live-feedback" role="status">{feedback || "เริ่มลากขีดแรกบนพื้นที่ด้านซ้าย"}</div>}
          {!isQuiz && feedback && <div className="writing-live-feedback" role="status">{feedback}</div>}
          {isQuiz && <div className="writing-quiz-score"><span>ถูกต้อง <b>{correctCount}</b></span><span>พลาด <b>{mistakeCount}</b></span><span>ตัวนี้ {currentDone ? "ผ่านแล้ว" : "ยังไม่ผ่าน"}</span></div>}
          {isQuiz && characterStats[currentCharacter] && <div className="writing-character-stats"><b>สถิติของ {currentCharacter}</b><span>ทดสอบ {characterStats[currentCharacter].attempts} ครั้ง</span><span>ผ่าน {characterStats[currentCharacter].completions} ครั้ง</span><span>ผิด {characterStats[currentCharacter].mistakes} ครั้ง</span>{Object.keys(characterStats[currentCharacter].strokeMistakes).length > 0 && <small>ขีดที่ผิดบ่อย: {Object.entries(characterStats[currentCharacter].strokeMistakes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([stroke, count]) => `#${stroke} (${count})`).join(" · ")}</small>}</div>}
          {quizDone && <div className="writing-success"><Check size={16}/> ผ่านการทดสอบตัว {currentCharacter} แล้ว</div>}
        </div>
      </div>

      {characters.length > 1 && (
        <div className="writing-character-progress">
          <span>ความคืบหน้าคำนี้</span><b>{completedCharacters.length}/{characters.length} ตัวผ่านแล้ว</b>
          <div><i style={{ width: `${completedCharacters.length / characters.length * 100}%` }}/></div>
          <div className="writing-character-navigation">
            <button type="button" onClick={() => selectCharacter(Math.max(0, characterIndex - 1))} disabled={characterIndex === 0}><ChevronLeft size={14}/> ตัวก่อน</button>
            <button type="button" onClick={() => selectCharacter(Math.min(characters.length - 1, characterIndex + 1))} disabled={characterIndex >= characters.length - 1}>ตัวถัดไป <ChevronRight size={14}/></button>
          </div>
        </div>
      )}

      <section className="writing-memory-section">
        <div className="writing-memory-heading">
          <div><div className="section-kicker">MEMORY TECHNIQUES</div><h3><Lightbulb size={17}/> เทคนิคจำรูปและลำดับขีด</h3></div>
          <button type="button" onClick={() => setShowMemoryTips((value) => !value)}>{showMemoryTips ? <EyeOff size={14}/> : <Eye size={14}/>} {showMemoryTips ? "ซ่อน" : "แสดง"}</button>
        </div>
        {showMemoryTips && <>
          <div className="writing-memory-grid">
            <article><b>1 · จำเป็นภาพ</b><p>มองตัว {currentCharacter} เป็นภาพรวมก่อน แล้วแบ่งในใจว่าเป็นโครงซ้าย–ขวา บน–ล่าง หรือมีกรอบล้อม อย่าเพิ่งท่องทีละเส้นทันที</p></article>
            <article><b>2 · จำเป็นจังหวะ</b><p>พูดในใจสั้น ๆ ระหว่างดู เช่น “เริ่มบนซ้าย → ลากลง → หักขวา” แล้วลองทำซ้ำโดยไม่เปิดตัวอย่าง</p></article>
            <article><b>3 · จำด้วยการดึงจากความจำ</b><p>ดู 1 รอบ ปิดตัวอย่าง เขียนเอง แล้วตรวจจุดที่ผิด การพยายามนึกก่อนดูเฉลยช่วยให้จำติดกว่าการคัดซ้ำแบบไม่คิด</p></article>
            <article><b>4 · เชื่อมกับความหมาย</b><p>พูดความหมายของคำว่า “{currentWord.meaning}” พร้อมอ่าน {currentWord.hanzi} แล้วแต่งประโยคสั้น ๆ เชื่อมภาพ เสียง และความหมายเข้าด้วยกัน</p></article>
          </div>
          <div className="writing-spacing-tip"><b>ตารางทบทวนที่แนะนำ</b><span>หลังเรียนทันที</span><span>10 นาที</span><span>วันถัดไป</span><span>วันที่ 3</span><span>วันที่ 7</span><small>แต่ละครั้งให้ลองเขียนจากความจำก่อนเปิดดูเฉลย</small></div>
        </>}
      </section>

      <section className="writing-rules-section">
        <div className="section-kicker">STROKE ORDER RULES</div>
        <h3>กฎจำลำดับขีดที่ใช้บ่อย</h3>
        <div className="writing-rules-grid">
          {orderRules.map((rule, index) => <article key={rule.title}><b>{index + 1}. {rule.title}</b><p>{rule.detail}</p></article>)}
        </div>
        <p className="writing-exception-note">กฎเหล่านี้เป็นหลักช่วยจำ ไม่ใช่ข้อบังคับตายตัวทุกตัวอักษร ให้ยึดแอนิเมชันลำดับขีดของตัวอักษรที่กำลังฝึกเป็นหลัก</p>
      </section>

      <section className="writing-stroke-types-section">
        <div className="section-kicker">8 BASIC STROKE FORMS</div>
        <h3>รู้จักเส้นพื้นฐาน รวมถึงเส้นหักมุมและเส้นตวัด</h3>
        <div className="writing-stroke-types">
          {strokeHints.map((hint) => <article key={hint.name}><strong>{hint.symbol}</strong><div><b>{hint.name} · {hint.thai}</b><p>{hint.movement}</p></div></article>)}
        </div>
      </section>

      <div className="writing-practice-footer">
        <div className="writing-footer-progress">ฝึกคำนี้ผ่านแล้ว {completedCharacters.length}/{characters.length} ตัว</div>
        <div className="writing-practice-rating">
          <button type="button" onClick={() => rate("again")}>ยังเขียนไม่คล่อง · ฝึกซ้ำ</button>
          <button type="button" onClick={() => rate("good")} disabled={!allCharactersDone}>บันทึกว่าจำได้แล้ว</button>
        </div>
        {!allCharactersDone && <p>ผ่านการทดสอบครบทุกตัวในคำนี้ก่อน จึงจะบันทึกว่าเขียนได้แล้ว</p>}
        <button type="button" className="writing-skip-button" onClick={nextWord}><SkipForward size={14}/> ข้ามคำนี้</button>
      </div>
      <p className="writing-attribution">ข้อมูลลำดับขีดแสดงผ่าน Hanzi Writer และคลังข้อมูล hanzi-writer-data จากโครงการ Make Me a Hanzi · ต้องเชื่อมต่ออินเทอร์เน็ตเพื่อโหลดข้อมูลตัวอักษร</p>
    </section>
  );
}
