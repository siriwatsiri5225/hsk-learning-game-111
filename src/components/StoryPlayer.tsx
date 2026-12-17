import { useEffect, useRef, useState } from "react";
import { ChevronRight, Heart, Sparkles } from "lucide-react";
import { chapterOne, storyCharacters, type StoryCharacterId, type StoryChoice } from "../data/story";
import AnimePortrait from "./AnimePortrait";

type StorySave = {
  sceneIndex: number;
  lineIndex: number;
  relationships: Record<string, number>;
  choices: Record<string, string>;
  completed: boolean;
};

type Props = { onComplete?: (exp: number) => void };

const STORAGE_KEY = "love-language-academy-story-v1";
const relationshipIds: StoryCharacterId[] = ["lin", "meiling", "yuqi", "chen", "kai"];
const defaults = (): StorySave => ({
  sceneIndex: 0,
  lineIndex: 0,
  relationships: { lin: 0, meiling: 0, yuqi: 0, chen: 0, kai: 0 },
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
    const sceneIndex = Number.isInteger(parsed.sceneIndex)
      ? Math.max(0, Math.min(chapterOne.length - 1, Number(parsed.sceneIndex)))
      : 0;
    const lineLimit = chapterOne[sceneIndex].lines.length - 1;
    return {
      sceneIndex,
      lineIndex: Number.isInteger(parsed.lineIndex) ? Math.max(0, Math.min(lineLimit, Number(parsed.lineIndex))) : 0,
      relationships,
      choices: parsed.choices && typeof parsed.choices === "object" ? parsed.choices : {},
      completed: parsed.completed === true,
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

export default function StoryPlayer({ onComplete }: Props) {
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
    setSave({
      ...save,
      sceneIndex: Math.min(save.sceneIndex + 1, chapterOne.length - 1),
      lineIndex: 0,
      relationships,
      choices: { ...save.choices, [scene.id]: choice.id },
    });
  }


  if (save.completed) {
    return (
      <section className="story-complete surface-card">
        <div className="story-complete-mark"><Sparkles size={26} /></div>
        <div className="section-kicker">CHAPTER 01 · COMPLETE</div>
        <h2>วันแรกที่ไม่เหมือนเดิม</h2>
        <p>วันแรกยังเต็มไปด้วยคำถาม แต่ตอนนี้คุณไม่ได้อยู่ตัวคนเดียวอีกต่อไป ความสัมพันธ์ที่เริ่มต้นวันนี้อาจเปลี่ยนวันธรรมดาในรั้วมหาวิทยาลัยไปตลอด</p>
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
    );
  }

  return (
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
  );
}
