import { useEffect, useRef, useState } from "react";
import { ChevronRight, Heart, Sparkles } from "lucide-react";
import { chapterOne, storyCharacters, type StoryCharacterId, type StoryChoice } from "../data/story";
import AnimePortrait from "./AnimePortrait";

type StorySave = {
  contentVersion: number;
  sceneIndex: number;
  lineIndex: number;
  relationships: Record<string, number>;
  characterBonds: Record<CharacterBondId, number>;
  choices: Record<string, string>;
  completed: boolean;
};

type Props = { onComplete?: (exp: number) => void; onRelationshipChange?: (relationships: Record<string, number>) => void };

const STORAGE_KEY = "love-language-academy-story-v1";
const relationshipIds: StoryCharacterId[] = ["lin", "meiling", "yuqi", "chen", "kai"];

type CompanionId = "lin" | "meiling" | "yuqi" | "chen" | "kai";
type CharacterBondId =
  | "lin-meiling" | "lin-yuqi" | "lin-chen" | "lin-kai"
  | "meiling-yuqi" | "meiling-chen" | "meiling-kai"
  | "yuqi-chen" | "yuqi-kai" | "chen-kai";

type CharacterBondProfile = {
  id: CharacterBondId;
  first: CompanionId;
  second: CompanionId;
  initialScore: number;
  summary: string;
};

const characterBondProfiles: CharacterBondProfile[] = [
  { id: "lin-meiling", first: "lin", second: "meiling", initialScore: 6, summary: "เพื่อนร่วมชั้นต่างนิสัยที่คอยช่วยเหลือกัน แม้มีมุมเห็นไม่ตรงกัน" },
  { id: "lin-yuqi", first: "lin", second: "yuqi", initialScore: 8, summary: "เพื่อนสนิทที่เติมพลังให้กันและคำนึงถึงความรู้สึกของอีกฝ่าย" },
  { id: "lin-chen", first: "lin", second: "chen", initialScore: 5, summary: "หลินให้พื้นที่กับเฉิน ส่วนเฉินคอยช่วยเหลืออย่างเงียบ ๆ" },
  { id: "lin-kai", first: "lin", second: "kai", initialScore: 4, summary: "ไคชอบแหย่หลิน แต่ก็พร้อมช่วยเมื่อเธอต้องการ" },
  { id: "meiling-yuqi", first: "meiling", second: "yuqi", initialScore: 6, summary: "คนหนึ่งสุขุม อีกคนสดใส แต่ทั้งคู่ทำให้งานกลุ่มเดินหน้าได้ดี" },
  { id: "meiling-chen", first: "meiling", second: "chen", initialScore: 7, summary: "คู่คิดสายเรียนที่ชอบค้นข้อมูลและตรวจสอบรายละเอียด" },
  { id: "meiling-kai", first: "meiling", second: "kai", initialScore: 3, summary: "คู่กัดที่ชอบประชันไหวพริบและไม่ยอมแพ้กันง่าย ๆ" },
  { id: "yuqi-chen", first: "yuqi", second: "chen", initialScore: 5, summary: "อวี้ฉีชวนเฉินออกจากโลกเงียบ ๆ ของตัวเองอยู่เสมอ" },
  { id: "yuqi-kai", first: "yuqi", second: "kai", initialScore: 8, summary: "คู่หูสายกิจกรรมที่ชอบหยอกล้อและสร้างบรรยากาศ" },
  { id: "chen-kai", first: "chen", second: "kai", initialScore: 4, summary: "เฉินระวังตัว ส่วนไคมีเบาะแสบางอย่างที่ยังไม่เล่าทั้งหมด" },
];

const defaultCharacterBonds = characterBondProfiles.reduce((result, pair) => {
  result[pair.id] = pair.initialScore;
  return result;
}, {} as Record<CharacterBondId, number>);

const choiceBondChanges: Record<string, Partial<Record<CharacterBondId, number>>> = {
  "arrival:ask": { "lin-yuqi": 1 },
  "lin:accept": { "lin-meiling": 1 },
  "meiling:retry": { "meiling-chen": 1 },
  "lunch:join": { "lin-yuqi": 1, "yuqi-kai": 1 },
  "lunch:observe": { "yuqi-kai": 1 },
  "chen:investigate": { "chen-kai": 1, "meiling-chen": 1 },
  "kai:banter": { "yuqi-kai": 1 },
  "orientation-fair:research-map": { "meiling-chen": 1 },
  "orientation-fair:ask-student": { "meiling-yuqi": 1 },
  "language-club:speak-stage": { "lin-yuqi": 1 },
  "language-club:help-backstage": { "lin-yuqi": 1 },
  "archive-clue:scan-records": { "meiling-chen": 2, "chen-kai": 1 },
  "archive-clue:photograph-clue": { "lin-chen": 1 },
  "rainy-evening:walk-together": { "lin-meiling": 1 },
  "rainy-evening:share-umbrella": { "lin-yuqi": 1 },
  "system-message:press-kai": { "chen-kai": -1 },
  "system-message:trust-team": { "yuqi-kai": 1, "chen-kai": 2, "lin-meiling": 1 },
  "study-group:share-task": { "meiling-chen": 1, "lin-meiling": 1 },
  "study-group:ask-kai": { "chen-kai": 1, "meiling-kai": 1 },
  "festival-committee:lead-poster": { "meiling-yuqi": 1, "yuqi-kai": 1 },
  "festival-committee:quiet-support": { "lin-yuqi": 1, "lin-meiling": 1 },
  "hidden-archive:trust-chen": { "meiling-chen": 1, "chen-kai": 1 },
  "hidden-archive:compare-clues": { "chen-kai": 1, "lin-chen": 1 },
  "festival-stage:speak-on-stage": { "lin-yuqi": 1 },
  "festival-stage:invite-friend": { "lin-yuqi": 1 },
  "next-page:read-message": { "chen-kai": 1 },
  "next-page:show-everyone": { "lin-meiling": 1, "meiling-yuqi": 1, "yuqi-kai": 1 },
};

function bondLabel(score: number): string {
  if (score >= 9) return "ผูกพัน";
  if (score >= 7) return "สนิท";
  if (score >= 4) return "เพื่อน";
  if (score >= 1) return "รู้จักกัน";
  return "ห่างเหิน";
}
const defaults = (): StorySave => ({
  contentVersion: 2,
  sceneIndex: 0,
  lineIndex: 0,
  relationships: { lin: 0, meiling: 0, yuqi: 0, chen: 0, kai: 0 },
  characterBonds: { ...defaultCharacterBonds },
  choices: {},
  completed: false,
});

function loadStory(): StorySave {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw) as Partial<StorySave>;
    const base = defaults();
    const relationships = { ...base.relationships };
    if (parsed.relationships && typeof parsed.relationships === "object") {
      for (const id of relationshipIds) {
        const value = parsed.relationships[id];
        relationships[id] = Number.isFinite(value) ? Math.max(0, Math.min(10, Number(value))) : 0;
      }
    }
    const migratedCompletedChapterOne = parsed.completed === true && parsed.contentVersion !== 2;
    const previousChapterEnd = chapterOne.findIndex((scene) => scene.id === "system-message");
    const sceneIndex = migratedCompletedChapterOne
      ? Math.max(0, previousChapterEnd)
      : Number.isInteger(parsed.sceneIndex)
        ? Math.max(0, Math.min(chapterOne.length - 1, Number(parsed.sceneIndex)))
        : 0;
    const lineLimit = chapterOne[sceneIndex].lines.length - 1;
    const characterBonds = { ...base.characterBonds };
    if (parsed.characterBonds && typeof parsed.characterBonds === "object") {
      for (const pair of characterBondProfiles) {
        const value = parsed.characterBonds[pair.id];
        characterBonds[pair.id] = typeof value === "number" && Number.isFinite(value)
          ? Math.max(0, Math.min(10, value))
          : pair.initialScore;
      }
    }
    return {
      contentVersion: 2,
      sceneIndex,
      lineIndex: migratedCompletedChapterOne ? lineLimit : Number.isInteger(parsed.lineIndex) ? Math.max(0, Math.min(lineLimit, Number(parsed.lineIndex))) : 0,
      relationships,
      characterBonds,
      choices: parsed.choices && typeof parsed.choices === "object" ? parsed.choices : {},
      completed: parsed.completed === true && !migratedCompletedChapterOne,
    };
  } catch {
    return defaults();
  }
}

function affinityLabel(score: number): string {
  if (score >= 5) return "เริ่มสนิท";
  if (score >= 3) return "เพื่อนใหม่";
  if (score >= 1) return "เริ่มรู้จัก";
  return "ยังไม่สนิท";
}

export default function StoryPlayer({ onComplete, onRelationshipChange }: Props) {
  const [save, setSave] = useState<StorySave>(loadStory);
  const [typedState, setTypedState] = useState({ key: "", count: 0 });
  const completionHandled = useRef(save.completed);
  const choiceLock = useRef<string | null>(null);
  const scene = chapterOne[save.sceneIndex];
  const line = scene.lines[save.lineIndex];
  const lineCharacters = Array.from(line.text);
  const lineKey = `${scene.id}:${save.lineIndex}`;
  const typedCount = typedState.key === lineKey ? typedState.count : 0;
  const isTyping = typedCount < lineCharacters.length;
  const visibleText = lineCharacters.slice(0, typedCount).join("");
  const speaker = storyCharacters[line.speaker];
  const atLastLine = save.lineIndex >= scene.lines.length - 1;
  const choicesVisible = atLastLine && !isTyping && Boolean(scene.choices?.length);
  const progressPercent = save.completed ? 100 : Math.round(((save.sceneIndex + save.lineIndex / scene.lines.length) / chapterOne.length) * 100);

  const bondBoard = (
    <section className="relationship-network surface-card" aria-label="ความสัมพันธ์ระหว่างตัวละคร">
      <div className="relationship-network-heading">
        <div>
          <div className="section-kicker">FRIENDSHIP DYNAMICS</div>
          <h3>ความสัมพันธ์ระหว่างเพื่อน</h3>
          <p>ความสนิทของตัวละครแต่ละคู่เปลี่ยนตามตัวเลือกที่คุณตัดสินใจในเนื้อเรื่อง</p>
        </div>
        <span className="relationship-network-count">10 คู่</span>
      </div>
      <div className="relationship-network-grid">
        {characterBondProfiles.map((pair) => {
          const first = storyCharacters[pair.first];
          const second = storyCharacters[pair.second];
          const score = save.characterBonds[pair.id] ?? pair.initialScore;
          return (
            <article className="relationship-network-card" key={pair.id}>
              <div className="relationship-pair-avatars" aria-hidden="true">
                <div className={"relationship-avatar avatar-" + first.color}>
                  <AnimePortrait className="relationship-pair-portrait" characterId={pair.first} alt="" />
                </div>
                <div className={"relationship-avatar avatar-" + second.color}>
                  <AnimePortrait className="relationship-pair-portrait" characterId={pair.second} alt="" />
                </div>
              </div>
              <div className="relationship-network-info">
                <div className="relationship-network-title">
                  <b>{first.name} × {second.name}</b>
                  <span>{bondLabel(score)}</span>
                </div>
                <p>{pair.summary}</p>
                <div className="relationship-meter"><i style={{ width: (score * 10) + "%" }} /></div>
              </div>
              <strong>{score}/10</strong>
            </article>
          );
        })}
      </div>
      <p className="relationship-network-note">ค่าความสัมพันธ์จะถูกบันทึกไว้ในเครื่อง และจะไม่รีเซ็ตเมื่อกลับมาเล่นต่อ</p>
    </section>
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // The story remains playable even when browser storage is unavailable.
    }
  }, [save]);

  useEffect(() => {
    const syncRelationship = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string; score: number }>).detail;
      if (!detail || !relationshipIds.includes(detail.id as StoryCharacterId) || !Number.isFinite(detail.score)) return;
      const score = Math.max(0, Math.min(10, detail.score));
      setSave((current) => ({
        ...current,
        relationships: { ...current.relationships, [detail.id]: score },
      }));
    };
    window.addEventListener("love-language-relationship-update", syncRelationship);
    return () => window.removeEventListener("love-language-relationship-update", syncRelationship);
  }, []);

  useEffect(() => {
    const characterCount = Array.from(line.text).length;
    const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || characterCount === 0) {
      setTypedState({ key: lineKey, count: characterCount });
      return;
    }
    setTypedState({ key: lineKey, count: 0 });
    const timer = window.setInterval(() => {
      setTypedState((current) => {
        if (current.key !== lineKey || current.count >= characterCount) {
          window.clearInterval(timer);
          return current;
        }
        return { key: lineKey, count: current.count + 1 };
      });
    }, 22);
    return () => window.clearInterval(timer);
  }, [lineKey, line.text]);

  useEffect(() => {
    choiceLock.current = null;
  }, [save.sceneIndex]);

  function finishChapter() {
    if (completionHandled.current) return;
    completionHandled.current = true;
    const next = { ...save, completed: true };
    setSave(next);
    onComplete?.(100);
  }

  function advance() {
    if (isTyping) {
      setTypedState({ key: lineKey, count: lineCharacters.length });
      return;
    }
    if (save.lineIndex < scene.lines.length - 1) {
      setSave({ ...save, lineIndex: save.lineIndex + 1 });
      return;
    }
    if (save.sceneIndex < chapterOne.length - 1) {
      setSave({ ...save, sceneIndex: save.sceneIndex + 1, lineIndex: 0 });
      return;
    }
    finishChapter();
  }

  function choose(choice: StoryChoice) {
    if (choiceLock.current === scene.id) return;
    choiceLock.current = scene.id;
    const relationships = { ...save.relationships };
    for (const [id, value] of Object.entries(choice.affinity ?? {})) {
      relationships[id] = Math.max(0, Math.min(10, (relationships[id] ?? 0) + (value ?? 0)));
    }
    const characterBonds = { ...save.characterBonds };
    const choiceKey = scene.id + ":" + choice.id;
    const bondChanges = choiceBondChanges[choiceKey] ?? {};
    for (const [bondId, change] of Object.entries(bondChanges)) {
      const id = bondId as CharacterBondId;
      characterBonds[id] = Math.max(0, Math.min(10, (characterBonds[id] ?? 0) + Number(change)));
    }
    setSave({
      ...save,
      sceneIndex: Math.min(save.sceneIndex + 1, chapterOne.length - 1),
      lineIndex: 0,
      relationships,
      characterBonds,
      choices: { ...save.choices, [scene.id]: choice.id },
    });
    onRelationshipChange?.(relationships);
  }


  if (save.completed) {
    return (
      <div className="story-complete-layout">
      <section className="story-complete surface-card">
        <div className="story-complete-mark"><Sparkles size={26} /></div>
        <div className="section-kicker">CHAPTERS 01–02 · COMPLETE</div>
        <h2>หน้าถัดไปยังรอให้คุณเปิด</h2>
        <p>จากวันที่แทบอ่านป้ายไม่ออก สู่วันที่คุณกล้าพูด กล้าทำงานร่วมกับเพื่อน และกล้าเผชิญหน้ากับปริศนาที่รออยู่ ความสัมพันธ์และภาษาจีนของคุณเติบโตไปพร้อมกัน</p>
        <div className="story-reward"><span>CHAPTER CLEAR REWARD</span><strong>+100 EXP</strong></div>
        <div className="relationship-heading"><Heart size={15} /> ความสัมพันธ์ที่เริ่มต้น</div>
        <div className="relationship-grid">
          {relationshipIds.map((id) => {
            const person = storyCharacters[id];
            const score = save.relationships[id] ?? 0;
            return (
              <div className="relationship-card" key={id}>
                <div className={`relationship-avatar avatar-${person.color}`}><AnimePortrait className="relationship-character-portrait" characterId={id as "lin"|"meiling"|"yuqi"|"chen"|"kai"} alt={person.name}/></div>
                <div className="relationship-info"><b>{person.name}</b><small>{affinityLabel(score)}</small><div className="relationship-meter"><i style={{ width: `${score * 10}%` }} /></div></div>
                <strong>{score}</strong>
              </div>
            );
          })}
        </div>
        <p className="story-disclaimer">บทสนทนาและเหตุการณ์เป็นเรื่องแต่ง ใช้มหาวิทยาลัยเป็นฉากหลังของเรื่องเล่าเท่านั้น</p>
      </section>
      {bondBoard}
      </div>
    );
  }

  return (
    <>
    <div className="story-player-layout">
      <section className={`story-player scene-${scene.background}`}>
        <div className="story-player-top">
          <div><div className="section-kicker">MAIN STORY · CHAPTER 01</div><h2>{scene.title}</h2><span>{scene.location}</span></div>
          <div className="story-scene-count">{String(save.sceneIndex + 1).padStart(2, "0")} <i>/ {String(chapterOne.length).padStart(2, "0")}</i></div>
        </div>
        <div className="story-progress-track"><i style={{ width: `${progressPercent}%` }} /></div>
        <div className="story-dialogue-area">
          <div className={`story-speaker-mark speaker-${speaker.color}`}>{line.speaker === "narrator" ? speaker.initial : line.speaker === "protagonist" ? <img src="/characters/protagonist.svg" alt={speaker.name}/> : <AnimePortrait className="story-character-portrait" characterId={line.speaker as "lin"|"meiling"|"yuqi"|"chen"|"kai"} alt={speaker.name}/>}</div>
          <div className="story-dialogue-content">
            <div className="story-speaker-meta"><b>{speaker.name}</b><small>{speaker.role}</small></div>
            <p className="story-line-text" aria-live="polite">{visibleText}{isTyping && <span className="story-type-caret" aria-hidden="true">▍</span>}</p>
            {line.chinese && (
              <div className="story-language-card">
                <strong>{line.chinese}</strong>
                {line.pinyin && <span>{line.pinyin}</span>}
                {line.translation && <small>{line.translation}</small>}
              </div>
            )}
          </div>
        </div>
        {choicesVisible ? (
          <div className="story-choice-area">
            <div className="story-choice-heading">คุณจะตอบอย่างไร?</div>
            {scene.choices?.map((choice, index) => (
              <button className="story-choice" key={choice.id} onClick={() => choose(choice)}>
                <span>{String(index + 1).padStart(2, "0")}</span><b>{choice.label}</b><ChevronRight size={16} />
              </button>
            ))}
          </div>
        ) : (
          <div className="story-player-footer">
            <span>อ่านและเลือกในแบบของคุณ</span>
            <button className="button button-primary" onClick={advance}>{isTyping ? "แสดงข้อความทั้งหมด" : save.sceneIndex === chapterOne.length - 1 && atLastLine ? "จบบทที่ 1" : "ดำเนินเรื่องต่อ"} <ChevronRight size={16} /></button>
          </div>
        )}
      </section>
      <aside className="story-side-panel surface-card">
        <div className="section-kicker">YOUR NEW CONNECTIONS</div>
        <h3>คนที่คุณได้พบ</h3>
        <p>ตัวเลือกของคุณจะค่อย ๆ เปลี่ยนความสัมพันธ์</p>
        <div className="story-side-relationships">
          {relationshipIds.map((id) => {
            const person = storyCharacters[id];
            const score = save.relationships[id] ?? 0;
            return (
              <div className="story-side-person" key={id}>
                <div className={`relationship-avatar avatar-${person.color}`}>{person.initial}</div>
                <div className="relationship-info"><b>{person.name}</b><small>{affinityLabel(score)}</small><div className="relationship-meter"><i style={{ width: `${score * 10}%` }} /></div></div>
              </div>
            );
          })}
        </div>
        <div className="story-save-note"><Heart size={14} /> บันทึกฉากและความสัมพันธ์อัตโนมัติ</div>
      </aside>
    </div>
    {bondBoard}
    </>
  );
}
