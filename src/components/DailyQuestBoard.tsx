import { BookOpen, Check, Coins, Gift, Headphones, RotateCcw, Sparkles } from "lucide-react";
import "./DailyQuestBoard.css";

export type QuestTarget = "learn" | "review" | "listening" | "grammar";

type Quest = {
  id: string;
  title: string;
  description: string;
  target: QuestTarget;
  current: number;
  goal: number;
  exp: number;
  coins: number;
  characterId: string;
  quote: string;
  icon: typeof BookOpen;
};

type Props = {
  todayCount: number;
  dailyGoal: number;
  reviewCount: number;
  listeningCorrect: number;
  grammarCorrect: number;
  coins: number;
  claimedQuestIds: string[];
  onClaim: (questId: string, exp: number, coins: number, characterId: string) => void;
  onNavigate: (target: QuestTarget) => void;
};

const questCharacters: Record<string, { name: string; image: string; color: string }> = {
  lin: { name: "หลิน", image: "/characters/lin.svg", color: "rose" },
  meiling: { name: "เหม่ยหลิง", image: "/characters/meiling.svg", color: "gold" },
  chen: { name: "เฉิน", image: "/characters/chen.svg", color: "blue" },
  kai: { name: "ไค", image: "/characters/kai.svg", color: "violet" },
};

function QuestCard({ quest, claimed, onClaim, onNavigate }: {
  quest: Quest;
  claimed: boolean;
  onClaim: Props["onClaim"];
  onNavigate: Props["onNavigate"];
}) {
  const complete = quest.current >= quest.goal;
  const percent = Math.min(100, Math.round((quest.current / Math.max(1, quest.goal)) * 100));
  const character = questCharacters[quest.characterId];
  const Icon = quest.icon;

  return (
    <article className={"daily-quest-card" + (complete ? " is-complete" : "") + (claimed ? " is-claimed" : "")}>
      <div className="daily-quest-card-top">
        <span className="daily-quest-icon"><Icon size={18} /></span>
        <span className="daily-quest-status">
          {claimed ? <><Check size={13} /> รับรางวัลแล้ว</> : complete ? <><Sparkles size={13} /> สำเร็จ</> : "กำลังดำเนินการ"}
        </span>
      </div>
      <h4>{quest.title}</h4>
      <p className="daily-quest-description">{quest.description}</p>
      <div className="daily-quest-progress-meta">
        <span>ความคืบหน้า</span>
        <b>{Math.min(quest.current, quest.goal)} / {quest.goal}</b>
      </div>
      <div className="daily-quest-progress"><i style={{ width: percent + "%" }} /></div>
      <div className="daily-quest-sponsor">
        <img className={"daily-quest-avatar avatar-" + character.color} src={character.image} alt={character.name} loading="lazy" />
        <div><small>ภารกิจจาก</small><b>{character.name}</b></div>
        <p>“{quest.quote}”</p>
      </div>
      <div className="daily-quest-reward">
        <span><Sparkles size={14} /> +{quest.exp} EXP</span>
        <span><Coins size={14} /> +{quest.coins}</span>
      </div>
      {claimed ? (
        <button className="daily-quest-action claimed" disabled><Check size={15} /> รับรางวัลแล้ว</button>
      ) : complete ? (
        <button className="daily-quest-action claim" onClick={() => onClaim(quest.id, quest.exp, quest.coins, quest.characterId)}>
          <Gift size={15} /> รับรางวัล
        </button>
      ) : (
        <button className="daily-quest-action" onClick={() => onNavigate(quest.target)}>
          ไปทำภารกิจ <span>›</span>
        </button>
      )}
    </article>
  );
}

export default function DailyQuestBoard({
  todayCount,
  dailyGoal,
  reviewCount,
  listeningCorrect,
  grammarCorrect,
  coins,
  claimedQuestIds,
  onClaim,
  onNavigate,
}: Props) {
  const quests: Quest[] = [
    {
      id: "daily-new-words",
      title: "เปิดคลังคำศัพท์",
      description: "เรียนคำศัพท์ใหม่ให้ครบตามเป้าหมายประจำวัน",
      target: "learn",
      current: todayCount,
      goal: dailyGoal,
      exp: 20,
      coins: 15,
      characterId: "lin",
      quote: "ค่อย ๆ เรียนรู้ทีละคำก็เก่งขึ้นได้แล้วนะ",
      icon: BookOpen,
    },
    {
      id: "daily-review",
      title: "ความจำที่แข็งแรง",
      description: "ทบทวนคำศัพท์ที่เคยเรียนแล้ว 3 คำ",
      target: "review",
      current: reviewCount,
      goal: 3,
      exp: 15,
      coins: 20,
      characterId: "chen",
      quote: "การจำได้ในวันพรุ่งนี้สำคัญกว่าการจำได้แค่วันนี้",
      icon: RotateCcw,
    },
    {
      id: "daily-listening",
      title: "ฟังให้คุ้นหู",
      description: "ตอบโจทย์ฝึกฟังภาษาจีนให้ถูก 3 ข้อ",
      target: "listening",
      current: listeningCorrect,
      goal: 3,
      exp: 15,
      coins: 20,
      characterId: "meiling",
      quote: "ตั้งใจฟังให้จบก่อน แล้วค่อยตัดสินใจ",
      icon: Headphones,
    },
    {
      id: "daily-grammar",
      title: "ต่อประโยคให้เป็น",
      description: "ตอบแบบฝึกไวยากรณ์ให้ถูก 3 ข้อ",
      target: "grammar",
      current: grammarCorrect,
      goal: 3,
      exp: 15,
      coins: 20,
      characterId: "kai",
      quote: "อย่าท่องอย่างเดียว ลองเอาคำมาเล่นเป็นประโยคดูสิ",
      icon: BookOpen,
    },
  ];

  const completed = quests.filter((quest) => quest.current >= quest.goal).length;
  const claimed = quests.filter((quest) => claimedQuestIds.includes(quest.id)).length;

  return (
    <section className="daily-quest-board">
      <div className="daily-quest-board-heading">
        <div>
          <div className="section-kicker">YOUR DAILY ADVENTURE</div>
          <h2>ภารกิจจากเพื่อนร่วมมหาวิทยาลัย</h2>
          <p>ทำภารกิจจากการเรียนจริง แล้วรับรางวัลพร้อมเพิ่มความสนิทกับตัวละคร</p>
        </div>
        <div className="daily-quest-wallet">
          <span><Coins size={17} /></span>
          <div><small>เหรียญของคุณ</small><b>{coins.toLocaleString("th-TH")}</b></div>
        </div>
      </div>

      <div className="daily-quest-summary">
        <div className="daily-quest-summary-count"><strong>{completed}</strong><span> / {quests.length} ภารกิจสำเร็จ</span></div>
        <div className="daily-quest-summary-track"><i style={{ width: (completed / quests.length * 100) + "%" }} /></div>
        <small>รับรางวัลแล้ว {claimed} ภารกิจ · ภารกิจจะเริ่มใหม่ในวันถัดไป</small>
      </div>

      <div className="daily-quest-grid">
        {quests.map((quest) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            claimed={claimedQuestIds.includes(quest.id)}
            onClaim={onClaim}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </section>
  );
}
