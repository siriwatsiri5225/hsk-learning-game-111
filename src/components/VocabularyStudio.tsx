import { useEffect, useMemo, useState } from "react";
import {
  BookmarkPlus, Check, ChevronLeft, ChevronRight, Filter, ListChecks,
  Search, Shuffle, Volume2, X
} from "lucide-react";
import { vocabulary, type Vocabulary } from "../data/vocabulary";
import { matchesSituation, situationTopics } from "../data/learningPaths.mjs";
import type { ReviewStatus, WordReview } from "../utils/review";
import "./VocabularyStudio.css";

type Props = {
  reviews: Record<number, WordReview>;
  launchWordIds?: number[] | null;
  onLaunchConsumed?: () => void;
  onWordRated: (wordId: number, status: ReviewStatus) => void;
};

type SavedSet = {
  id: string;
  name: string;
  levels: number[];
  wordIds: number[];
  updatedAt: string;
};

type LevelRecord = Record<number, Vocabulary[]>;

const LEVELS = [
  { level: 1, words: 300, cumulative: 300 },
  { level: 2, words: 200, cumulative: 500 },
  { level: 3, words: 500, cumulative: 1000 },
  { level: 4, words: 1000, cumulative: 2000 },
  { level: 5, words: 1600, cumulative: 3600 },
  { level: 6, words: 1800, cumulative: 5400 },
] as const;

const SETS_KEY = "love-language-vocabulary-sets-v1";
const TAG_LABELS: Record<string, string> = {
  family: "ครอบครัว", emotion: "ความรู้สึก", time: "เวลา", number: "ตัวเลข",
  travel: "การเดินทาง", work: "การทำงาน", shopping: "ซื้อของ", daily: "ชีวิตประจำวัน",
  weather: "สภาพอากาศ", school: "การเรียน", food: "อาหาร", place: "สถานที่",
  health: "สุขภาพ", grammar: "ไวยากรณ์", culture: "วัฒนธรรม", tech: "เทคโนโลยี",
  media: "สื่อและบันเทิง", business: "ธุรกิจ", society: "สังคม", nature: "ธรรมชาติ",
  communication: "การสื่อสาร", sports: "กีฬา", arts: "ศิลปะ", science: "วิทยาศาสตร์",
  transport: "การคมนาคม"
};

const STATUS_LABELS: Record<string, string> = {
  new: "ยังไม่เรียน", learning: "กำลังเรียน", reviewing: "กำลังทบทวน",
  known: "รู้แล้ว", mastered: "เชี่ยวชาญ"
};

function safeLoadSets(): SavedSet[] {
  try {
    const raw = window.localStorage.getItem(SETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SavedSet =>
      item && typeof item.id === "string" && typeof item.name === "string" &&
      Array.isArray(item.levels) && Array.isArray(item.wordIds)
    );
  } catch {
    return [];
  }
}

function speakChinese(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function levelFromAppId(id: number): number {
  const sourceNo = id - 1000;
  if (sourceNo <= 300) return 1;
  if (sourceNo <= 500) return 2;
  if (sourceNo <= 1000) return 3;
  if (sourceNo <= 2000) return 4;
  if (sourceNo <= 3600) return 5;
  return 6;
}

function topicName(value: string) {
  return value.split(" / ").map((part) => TAG_LABELS[part] ?? part).join(" / ");
}

export default function VocabularyStudio({ reviews, launchWordIds, onLaunchConsumed, onWordRated }: Props) {
  const [levelData, setLevelData] = useState<LevelRecord>({ 1: vocabulary });
  const [selectedLevels, setSelectedLevels] = useState<number[]>([]);
  const [scope, setScope] = useState<"selected" | "cumulative">("selected");
  const [loadingLevels, setLoadingLevels] = useState<number[]>([]);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [situation, setSituation] = useState("all");
  const [partOfSpeech, setPartOfSpeech] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [translationFilter, setTranslationFilter] = useState<"all" | "thai-draft" | "english">("all");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [targetCount, setTargetCount] = useState(20);
  const [customCount, setCustomCount] = useState("20");
  const [savedSets, setSavedSets] = useState<SavedSet[]>(safeLoadSets);
  const [setName, setSetName] = useState("");
  const [showSaveSet, setShowSaveSet] = useState(false);
  const [pageSize, setPageSize] = useState(60);
  const [studyQueue, setStudyQueue] = useState<Vocabulary[] | null>(null);
  const [showMeaning, setShowMeaning] = useState(false);
  const [complete, setComplete] = useState(false);
  const [notice, setNotice] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  const effectiveLevels = useMemo(() => {
    if (!selectedLevels.length) return [];
    if (scope === "selected") return [...selectedLevels].sort((a, b) => a - b);
    const max = Math.max(...selectedLevels);
    return Array.from({ length: max }, (_, index) => index + 1);
  }, [selectedLevels, scope]);

  const levelKey = effectiveLevels.join(",");
  const launchKey = launchWordIds?.join(",") ?? "";
  useEffect(() => {
    let active = true;
    const missing = effectiveLevels.filter((level) => level > 1 && !levelData[level]);
    if (!missing.length) return;
    setLoadingLevels((current) => [...new Set([...current, ...missing])]);
    setLoadError("");
    Promise.all(missing.map(async (level) => {
      const response = await fetch(`/data/hsk${level}.json`);
      if (!response.ok) throw new Error(`โหลดข้อมูล HSK ${level} ไม่สำเร็จ (${response.status})`);
      const records = await response.json() as Vocabulary[];
      if (records.length !== LEVELS[level - 1].words || records.some((word) => word.hskLevel !== level)) {
        throw new Error(`ข้อมูล HSK ${level} ไม่ผ่านการตรวจจำนวนคำหรือระดับ`);
      }
      return [level, records] as const;
    })).then((loaded) => {
      if (!active) return;
      setLevelData((current) => {
        const next = { ...current };
        for (const [level, records] of loaded) next[level] = records;
        return next;
      });
    }).catch((error: unknown) => {
      if (active) setLoadError(error instanceof Error ? error.message : "เกิดข้อผิดพลาดในการโหลดข้อมูล");
    }).finally(() => {
      if (active) setLoadingLevels((current) => current.filter((level) => !missing.includes(level)));
    });
    return () => { active = false; };
  }, [levelKey, retryKey]);

  useEffect(() => {
    try { window.localStorage.setItem(SETS_KEY, JSON.stringify(savedSets)); } catch { /* Storage may be unavailable. */ }
  }, [savedSets]);

  const allWords = useMemo(
    () => effectiveLevels.flatMap((level) => levelData[level] ?? []).sort((a, b) => a.hskLevel - b.hskLevel || a.id - b.id),
    [levelKey, levelData]
  );

  const wordNumberById = useMemo(() => {
    const positions = new Map<number, number>();
    for (const level of effectiveLevels) {
      (levelData[level] ?? []).forEach((word, index) => positions.set(word.id, index + 1));
    }
    return positions;
  }, [levelKey, levelData]);

  const categories = useMemo(
    () => [...new Set(allWords.map((word) => word.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, "th")),
    [allWords]
  );
  const partOfSpeechOptions = useMemo(
    () => [...new Set(allWords.map((word) => word.partOfSpeech).filter(Boolean))].sort((a, b) => a.localeCompare(b, "th")),
    [allWords]
  );

  const filteredWords = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase();
    return allWords.filter((word) => {
      const searchable = [word.hanzi, word.pinyin, word.meaning, word.category, word.partOfSpeech, word.example]
        .join(" ").toLocaleLowerCase();
      const status = reviews[word.id]?.state ?? "new";
      const hasThaiDraft = word.translationStatus === "ai-draft-needs-review" || word.exampleTranslationStatus === "ai-draft-needs-review";
      const hasEnglishSource = word.meaningLanguage === "en" || word.exampleMeaningLanguage === "en";
      return (!needle || searchable.includes(needle)) &&
        (category === "all" || word.category === category) &&
        (situation === "all" || matchesSituation(word, situation)) &&
        (partOfSpeech === "all" || word.partOfSpeech === partOfSpeech) &&
        (statusFilter === "all" || status === statusFilter) &&
        (translationFilter === "all" || (translationFilter === "thai-draft" && hasThaiDraft) || (translationFilter === "english" && hasEnglishSource));
    });
  }, [allWords, search, category, situation, partOfSpeech, statusFilter, translationFilter, reviews]);

  useEffect(() => { setPageSize(60); }, [search, category, situation, partOfSpeech, statusFilter, translationFilter, levelKey]);

  const selectedCountInPool = allWords.filter((word) => selectedIds.has(word.id)).length;
  const isLoading = loadingLevels.some((level) => effectiveLevels.includes(level));
  const currentStudyWord = studyQueue?.[0] ?? null;
  const currentStudyStatus = currentStudyWord ? (reviews[currentStudyWord.id]?.state ?? "new") : "new";

  useEffect(() => {
    if (!launchWordIds?.length) return;
    const levels = [...new Set(launchWordIds.map(levelFromAppId))].sort((a, b) => a - b);
    setSelectedLevels(levels);
    setScope("selected");
    setSelectedIds(new Set(launchWordIds));
    setCategory("all");
    setSituation("all");
    setPartOfSpeech("all");
    setStatusFilter("all");
    setSearch("");
    setComplete(false);
  }, [launchKey]);

  useEffect(() => {
    if (!launchWordIds?.length || isLoading) return;
    const wordsById = new Map(allWords.map((word) => [word.id, word]));
    if (!launchWordIds.every((id) => wordsById.has(id))) return;
    setStudyQueue(launchWordIds.map((id) => wordsById.get(id)!));
    setShowMeaning(false);
    setComplete(false);
    onLaunchConsumed?.();
  }, [launchKey, allWords, isLoading]);

  function toggleLevel(level: number) {
    setSelectedLevels((current) => current.includes(level)
      ? current.filter((item) => item !== level)
      : [...current, level].sort((a, b) => a - b));
    setCategory("all");
    setPartOfSpeech("all");
    setSearch("");
  }

  function chooseCount(count: number) {
    setTargetCount(count);
    setCustomCount(String(count));
  }

  function randomSelect() {
    if (!filteredWords.length) {
      setNotice("เลือก HSK และตัวกรองก่อน แล้วจึงสุ่มคำศัพท์ได้");
      return;
    }
    const amount = Math.max(1, Math.floor(targetCount));
    const pool = [...filteredWords];
    for (let index = pool.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [pool[index], pool[swap]] = [pool[swap], pool[index]];
    }
    const chosen = pool.slice(0, Math.min(amount, pool.length));
    setSelectedIds(new Set(chosen.map((word) => word.id)));
    setNotice(`เลือกคำศัพท์แล้ว ${chosen.length} คำ`);
  }

  function selectAllResults() {
    setSelectedIds((current) => new Set([...current, ...filteredWords.map((word) => word.id)]));
    setNotice(`เพิ่มคำจากผลการค้นหา ${filteredWords.length} คำแล้ว`);
  }

  function toggleWord(id: number) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function saveCurrentSet() {
    const words = allWords.filter((word) => selectedIds.has(word.id));
    if (!words.length) {
      setNotice("เลือกคำศัพท์อย่างน้อย 1 คำก่อนบันทึกชุดเรียน");
      return;
    }
    const name = setName.trim() || `ชุดเรียน ${savedSets.length + 1}`;
    const set: SavedSet = {
      id: String(Date.now()),
      name,
      levels: [...new Set(words.map((word) => word.hskLevel))].sort((a, b) => a - b),
      wordIds: words.map((word) => word.id),
      updatedAt: new Date().toISOString()
    };
    setSavedSets((current) => [set, ...current]);
    setSetName("");
    setShowSaveSet(false);
    setNotice(`บันทึก “${name}” แล้ว`);
  }

  function openSavedSet(set: SavedSet) {
    setSelectedLevels(set.levels);
    setScope("selected");
    setSelectedIds(new Set(set.wordIds));
    setCategory("all");
    setPartOfSpeech("all");
    setStatusFilter("all");
    setSearch("");
    setStudyQueue(null);
    setNotice(`เปิดชุดเรียน “${set.name}” แล้ว`);
  }

  function startStudy() {
    const words = allWords.filter((word) => selectedIds.has(word.id));
    if (!words.length) {
      setNotice("ยังไม่ได้เลือกคำศัพท์สำหรับชุดเรียนนี้");
      return;
    }
    setStudyQueue(words);
    setShowMeaning(false);
    setComplete(false);
  }

  function rateCurrent(status: ReviewStatus) {
    if (!currentStudyWord || !studyQueue) return;
    onWordRated(currentStudyWord.id, status);
    setShowMeaning(false);
    if (status === "again") {
      setStudyQueue([...studyQueue.slice(1), currentStudyWord]);
    } else if (studyQueue.length === 1) {
      setStudyQueue(null);
      setComplete(true);
      setSelectedIds(new Set());
    } else {
      setStudyQueue(studyQueue.slice(1));
    }
  }

  function deleteSet(id: string) {
    setSavedSets((current) => current.filter((item) => item.id !== id));
  }

  if (studyQueue && currentStudyWord) {
    return (
      <section className="vocab-studio">
        <div className="vs-study-head">
          <button className="vs-back-button" onClick={() => { setStudyQueue(null); setShowMeaning(false); }}>
            <ChevronLeft size={17}/> กลับคลังคำศัพท์
          </button>
          <span>ชุดเรียนส่วนตัว · {studyQueue.length} คำที่เหลือ</span>
        </div>
        <div className="vs-study-card">
          <div className="vs-study-meta">
            <span className={`vs-level-badge level-${currentStudyWord.hskLevel}`}>HSK {currentStudyWord.hskLevel}</span>
            <span>{STATUS_LABELS[currentStudyStatus] ?? STATUS_LABELS.new}</span>
            <span>คำที่ {String(wordNumberById.get(currentStudyWord.id) ?? 0).padStart(3, "0")} / {LEVELS[currentStudyWord.hskLevel - 1]?.words ?? 0}</span>
            <span>เหลือ {studyQueue.length} คำ</span>
          </div>
          <div className="vs-study-hanzi">{currentStudyWord.hanzi}</div>
          {showMeaning ? (
            <div className="vs-study-meaning">
              <b>{currentStudyWord.meaningLanguage === "en" ? "คำอธิบายภาษาอังกฤษจากแหล่งข้อมูล" : currentStudyWord.translationStatus === "ai-draft-needs-review" ? "ความหมายภาษาไทย · ฉบับร่าง" : "ความหมายภาษาไทย"}</b>
              <strong>{currentStudyWord.meaning || "ยังไม่มีคำแปล"}</strong>
            </div>
          ) : <p className="vs-study-hint">ลองนึกความหมายก่อนเปิดเฉลย</p>}
          <div className="vs-study-pinyin">{showMeaning ? currentStudyWord.pinyin : "••••••"}</div>
          <div className="vs-study-actions">
            <button className="vs-icon-button" onClick={() => speakChinese(currentStudyWord.audioText || currentStudyWord.hanzi)} aria-label="ฟังเสียงอ่าน"><Volume2 size={18}/></button>
            <button className="vs-primary-button" onClick={() => setShowMeaning((value) => !value)}>
              {showMeaning ? "ซ่อนคำแปล" : "แสดงคำแปล"}
            </button>
          </div>
          {showMeaning && (
            <div className="vs-example">
              <small>ตัวอย่างประโยค</small>
              <strong>{currentStudyWord.example || "ยังไม่มีประโยคตัวอย่าง"}</strong>
              <span>{currentStudyWord.examplePinyin}</span>
              {currentStudyWord.exampleMeaning && (
                <p><b>{currentStudyWord.exampleMeaningLanguage === "en" ? "English" : (currentStudyWord.translationStatus === "ai-draft-needs-review" || currentStudyWord.exampleTranslationStatus === "ai-draft-needs-review") ? "คำแปลไทยฉบับร่าง" : "คำแปลไทย"}</b> · {currentStudyWord.exampleMeaning}</p>
              )}
            </div>
          )}
          {showMeaning && (
            <div className="vs-rating">
              <span>คุณจำคำนี้ได้แค่ไหน?</span>
              <div>
                <button onClick={() => rateCurrent("again")}>จำไม่ได้</button>
                <button onClick={() => rateCurrent("hard")}>ยาก</button>
                <button onClick={() => rateCurrent("good")}>จำได้</button>
                <button onClick={() => rateCurrent("easy")}>ง่าย</button>
              </div>
            </div>
          )}
        </div>
        <p className="vs-source-note">เสียงอ่านใช้เสียงสังเคราะห์จากเบราว์เซอร์ · {(currentStudyWord.translationStatus === "ai-draft-needs-review" || currentStudyWord.exampleTranslationStatus === "ai-draft-needs-review") ? "คำแปลไทยฉบับร่าง ต้องตรวจทานก่อนใช้เป็นสื่อทางการ" : currentStudyWord.meaningLanguage === "en" ? "รายการนี้ยังใช้คำอธิบายภาษาอังกฤษจากแหล่งข้อมูล" : "คำแปลไทย"}</p>
      </section>
    );
  }

  return (
    <section className="vocab-studio">
      <div className="vs-title-row">
        <div>
          <div className="vs-kicker">HSK 3.0 · PERSONAL VOCABULARY WORKSPACE</div>
          <h2>คลังคำศัพท์ <em>HSK 1–6</em></h2>
          <p>เลือกคลัง เลือกคำ และสร้างชุดเรียนในแบบของตัวเอง</p>
        </div>
        <div className="vs-total-badge"><strong>5,400</strong><span>คำใหม่ระดับ 1–6</span></div>
      </div>

      <div className="vs-level-panel">
        <div className="vs-section-head">
          <div><b>01 / เลือกระดับ HSK</b><span>เลือกได้มากกว่าหนึ่งระดับ</span></div>
          <button className="vs-text-button" onClick={() => setSelectedLevels(selectedLevels.length === 6 ? [] : [1,2,3,4,5,6])}>
            {selectedLevels.length === 6 ? "ล้างระดับ" : "เลือกทั้ง 6 ระดับ"}
          </button>
        </div>
        <div className="vs-level-grid">
          {LEVELS.map((item) => {
            const active = selectedLevels.includes(item.level);
            return (
              <button key={item.level} className={active ? "vs-level-card active" : "vs-level-card"}
                onClick={() => toggleLevel(item.level)} aria-pressed={active}>
                <span className="vs-level-top"><span>HSK</span><b>{item.level}</b>{active && <Check size={15}/>}</span>
                <strong>{item.words.toLocaleString("en-US")}</strong>
                <small>คำใหม่ในระดับนี้</small>
                <span className="vs-level-cumulative">สะสม {item.cumulative.toLocaleString("en-US")} คำ</span>
              </button>
            );
          })}
        </div>
        <div className="vs-scope-row">
          <span>ขอบเขตคำศัพท์</span>
          <div>
            <button className={scope === "selected" ? "active" : ""} onClick={() => setScope("selected")}>เฉพาะระดับที่เลือก</button>
            <button className={scope === "cumulative" ? "active" : ""} onClick={() => setScope("cumulative")}>สะสมถึงระดับสูงสุด</button>
          </div>
        </div>
        <div className="vs-selected-summary">
          {selectedLevels.length
            ? <>เลือก HSK {selectedLevels.join(", ")} · กำลังแสดง {effectiveLevels.length ? `ระดับ ${effectiveLevels.join(", ")}` : "—"}</>
            : "ยังไม่ได้เลือกระดับ · กรุณาเลือก HSK อย่างน้อยหนึ่งระดับ"}
        </div>
      </div>

      {selectedLevels.length > 0 && (
        <>
          <div className="vs-builder-panel">
            <div className="vs-section-head">
              <div><b>02 / สร้างชุดคำศัพท์</b><span>เลือกจำนวนคำหรือเลือกคำด้วยตัวเอง</span></div>
              <span className="vs-selected-count">{selectedIds.size} คำที่เลือก</span>
            </div>
            <div className="vs-count-controls">
              <span>จำนวนคำที่ต้องการ</span>
              {[10,20,30,50,100].map((count) => (
                <button key={count} className={targetCount === count ? "active" : ""} onClick={() => chooseCount(count)}>{count}</button>
              ))}
              <label>กำหนดเอง <input type="number" min="1" max="5400" value={customCount}
                onChange={(event) => { setCustomCount(event.target.value); const next = Number(event.target.value); if (Number.isFinite(next) && next > 0) setTargetCount(Math.min(5400, Math.floor(next))); }}/></label>
              <button className="vs-random-button" onClick={randomSelect} disabled={isLoading || !filteredWords.length}><Shuffle size={15}/> สุ่มเลือก</button>
            </div>
            <div className="vs-builder-actions">
              <button onClick={selectAllResults} disabled={isLoading || !filteredWords.length}><ListChecks size={15}/> เลือกทั้งหมดในผลลัพธ์ ({filteredWords.length.toLocaleString("en-US")})</button>
              <button onClick={() => setSelectedIds(new Set())}><X size={15}/> ล้างการเลือก</button>
              <button className="vs-save-button" onClick={() => setShowSaveSet((value) => !value)} disabled={!selectedCountInPool}><BookmarkPlus size={15}/> บันทึกชุดเรียน</button>
              <button className="vs-start-button" onClick={startStudy} disabled={!selectedCountInPool || isLoading}>เริ่มเรียน {selectedCountInPool} คำ <ChevronRight size={16}/></button>
            </div>
            {showSaveSet && (
              <div className="vs-save-form">
                <input value={setName} onChange={(event) => setSetName(event.target.value)} placeholder="ตั้งชื่อชุดคำศัพท์ เช่น HSK 1 บทที่ 1"/>
                <button onClick={saveCurrentSet}>บันทึก</button>
                <button onClick={() => setShowSaveSet(false)} aria-label="ยกเลิก"><X size={16}/></button>
              </div>
            )}
          </div>

          <div className="vs-library-panel">
            <div className="vs-section-head">
              <div><b>03 / คลังคำศัพท์</b><span>คำศัพท์แต่ละคำระบุระดับ หมวด และชนิดคำ</span></div>
              <span className="vs-result-count">{filteredWords.length.toLocaleString("en-US")} รายการ</span>
            </div>
            <div className="vs-filters">
              <label className="vs-search"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ค้นหาตัวจีน พินอิน หรือความหมาย"/>{search && <button onClick={() => setSearch("")}><X size={14}/></button>}</label>
              <label><Filter size={14}/><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="กรองตามหมวดหมู่"><option value="all">ทุกหมวดหมู่</option>{categories.map((item) => <option key={item} value={item}>{topicName(item)}</option>)}</select></label>
              <label><select value={situation} onChange={(event) => setSituation(event.target.value)} aria-label="กรองตามสถานการณ์"><option value="all">ทุกสถานการณ์</option>{situationTopics.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
              <label><select value={partOfSpeech} onChange={(event) => setPartOfSpeech(event.target.value)} aria-label="กรองตามชนิดคำ"><option value="all">ชนิดคำทั้งหมด</option>{partOfSpeechOptions.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <label><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">ทุกสถานะการเรียน</option><option value="new">ยังไม่เรียน</option><option value="learning">กำลังเรียน</option><option value="reviewing">กำลังทบทวน</option><option value="known">รู้แล้ว</option><option value="mastered">เชี่ยวชาญ</option></select></label>
              <label><select value={translationFilter} onChange={(event) => setTranslationFilter(event.target.value as "all" | "thai-draft" | "english")}><option value="all">ทุกสถานะคำแปล</option><option value="thai-draft">คำแปลไทยฉบับร่าง</option><option value="english">ยังเป็นภาษาอังกฤษ</option></select></label>
            </div>

            {isLoading && <div className="vs-loading">กำลังโหลดข้อมูล HSK {loadingLevels.filter((level) => effectiveLevels.includes(level)).join(", ")}…</div>}
            {loadError && <div className="vs-error">{loadError} <button onClick={() => setRetryKey((value) => value + 1)}>ลองใหม่</button></div>}
            {!isLoading && !allWords.length && <div className="vs-empty"><b>กำลังเตรียมคลังคำศัพท์</b><span>รอข้อมูลระดับที่เลือกโหลดเสร็จ</span></div>}
            {!isLoading && allWords.length > 0 && !filteredWords.length && <div className="vs-empty"><b>ไม่พบคำศัพท์ที่ตรงกับตัวกรอง</b><span>ลองเปลี่ยนคำค้นหาหรือหมวดหมู่</span></div>}
            {!isLoading && filteredWords.length > 0 && (
              <>
                <div className="vs-word-list">
                  {filteredWords.slice(0, pageSize).map((word) => {
                    const checked = selectedIds.has(word.id);
                    const status = reviews[word.id]?.state ?? "new";
                    return (
                      <label key={word.id} className={checked ? "vs-word-row selected" : "vs-word-row"}>
                        <input type="checkbox" checked={checked} onChange={() => toggleWord(word.id)}/>
                        <span className="vs-word-hanzi">{word.hanzi}</span>
                        <span className="vs-word-number">{String(wordNumberById.get(word.id) ?? 0).padStart(3, "0")} / {LEVELS[word.hskLevel - 1]?.words ?? 0}</span>
                        <span className="vs-word-details"><b>{word.pinyin}</b><span>{word.meaningLanguage === "en" ? <i className="vs-meaning-language">EN</i> : <i className="vs-meaning-language">{word.translationStatus === "ai-draft-needs-review" ? "TH*" : "TH"}</i>}{word.meaning}</span></span>
                        <span className="vs-word-tags"><i className={`vs-level-badge level-${word.hskLevel}`}>HSK {word.hskLevel}</i><small>{topicName(word.category)}</small><small>{word.partOfSpeech}</small></span>
                        <span className="vs-word-status">{STATUS_LABELS[status] ?? STATUS_LABELS.new}</span>
                      </label>
                    );
                  })}
                </div>
                {filteredWords.length > pageSize && <button className="vs-load-more" onClick={() => setPageSize((value) => value + 60)}>แสดงเพิ่มอีก 60 คำ · เหลือ {filteredWords.length - pageSize} คำ</button>}
              </>
            )}
            <div className="vs-library-foot">HSK 1 มีคำแปลความหมายไทยและประโยคตัวอย่างไทยฉบับร่าง 300 รายการ · HSK 2 มีคำแปลไทยฉบับร่าง 200 คำ · HSK 3 มีคำแปลไทยฉบับร่าง 500 คำ · HSK 4 แปลไทยฉบับร่างครบ 1,000/1,000 คำ · ทุกคำแปลยังต้องตรวจทาน · HSK 5 แปลไทยฉบับร่างแล้ว 400/1,600 คำ · HSK 6 ยังแสดงคำอธิบายภาษาอังกฤษจากแหล่งข้อมูล</div>
          </div>
        </>
      )}

      <div className="vs-saved-panel">
        <div className="vs-section-head"><div><b>04 / ชุดคำศัพท์ของฉัน</b><span>บันทึกไว้ใช้ซ้ำได้ในเบราว์เซอร์นี้</span></div><span>{savedSets.length} ชุด</span></div>
        {!savedSets.length ? <p className="vs-no-sets">ยังไม่มีชุดเรียนที่บันทึกไว้</p> : (
          <div className="vs-saved-list">
            {savedSets.map((set) => (
              <div key={set.id} className="vs-saved-item">
                <div><b>{set.name}</b><span>HSK {set.levels.join(", ")} · {set.wordIds.length} คำ</span></div>
                <button onClick={() => openSavedSet(set)}>เปิดชุด <ChevronRight size={14}/></button>
                <button className="vs-delete-set" onClick={() => deleteSet(set.id)} aria-label={`ลบชุด ${set.name}`}><X size={15}/></button>
              </div>
            ))}
          </div>
        )}
      </div>

      {complete && <div className="vs-complete"><Check size={20}/><div><b>เรียนชุดนี้ครบแล้ว</b><span>คำศัพท์ที่เรียนถูกบันทึกลงประวัติการเรียน</span></div><button onClick={() => setComplete(false)}>กลับคลัง</button></div>}
      {notice && <div className="vs-toast" role="status">{notice}<button onClick={() => setNotice("")} aria-label="ปิด"><X size={14}/></button></div>}
      <p className="vs-source-note">HSK 3.0 · ระดับ 1–6 · ข้อมูลคำศัพท์ระดับ 2–6 อ้างอิงชุดข้อมูล HSK 2025 ที่เผยแพร่ภายใต้ CC BY 4.0 · คำแปลไทยกำลังจัดทำและตรวจสอบแยกต่างหาก</p>
    </section>
  );
}
