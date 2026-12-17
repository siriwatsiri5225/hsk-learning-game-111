import { BookOpen, Check, Coins, Gift, Headphones, RotateCcw, Sparkles, Trophy } from "lucide-react";
import "./WeeklyQuestBoard.css";

type Target = "learn" | "review" | "listening" | "grammar";

type Quest = {
  id: string;
  title: string;
  description: string;
  target: Target;
  current: number;
  goal: number;
  exp: number;
  coins: number;
  characterId: string;
  characterName: string;
};

type Props = {
  weekNewWords: number;
  weekReviewCount: number;
  weekListeningCorrect: number;
  weekGrammarCorrect: number;
  claimedQuestIds: string[];
  onClaim: (id: string, exp: number, coins: number, characterId: string) => void;
  onNavigate: (target: Target) => void;
};

const icons = [BookOpen, RotateCcw, Headphones, Trophy];

function weekRangeLabel() {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - day);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = (date: Date) => date.toLocaleDateString("th-TH", { day: "numeric", month: "short" });
  return fmt(monday) + " – " + fmt(sunday);
}

export default function WeeklyQuestBoard({
  weekNewWords,
  weekReviewCount,
  weekListeningCorrect,
  weekGrammarCorrect,
  claimedQuestIds,
  onClaim,
  onNavigate,
}: Props) {
  const quests: Quest[] = [
    { id: "weekly-vocabulary", title: "นักสะสมคำศัพท์", description: "เรียนคำศัพท์ใหม่ 25 คำภายในสัปดาห์นี้", target: "learn", current: weekNewWords, goal: 25, exp: 60, coins: 50, characterId: "lin", characterName: "หลิน" },
    { id: "weekly-review", title: "ความจำระยะยาว", description: "ทบทวนคำศัพท์ที่แตกต่างกัน 15 คำ", target: "review", current: weekReviewCount, goal: 15, exp: 70, coins: 60, characterId: "chen", characterName: "เฉิน" },
    { id: "weekly-listening", title: "หูไว ฟังคล่อง", description: "ตอบโจทย์ฝึกฟังถูกต้อง 15 ข้อ", target: "listening", current: weekListeningCorrect, goal: 15, exp: 70, coins: 60, characterId: "meiling", characterName: "เหม่ยหลิง" },
    { id: "weekly-grammar", title: "นักเรียบเรียงประโยค", description: "ตอบแบบฝึกไวยากรณ์ถูกต้อง 15 ข้อ", target: "grammar", current: weekGrammarCorrect, goal: 15, exp: 70, coins: 60, characterId: "kai", characterName: "ไค" },
  ];
  const completed = quests.filter((quest) => quest.current >= quest.goal).length;
  const claimed = quests.filter((quest) => claimedQuestIds.includes(quest.id)).length;
  const totalExp = quests.reduce((sum, quest) => sum + quest.exp, 0);
  const totalCoins = quests.reduce((sum, quest) => sum + quest.coins, 0);

  return (
    <section className="weekly-quest-board">
      <div className="weekly-quest-heading">
        <div>
          <div className="section-kicker">WEEKLY CHALLENGE</div>
          <h2>ภารกิจประจำสัปดาห์</h2>
          <p>ความก้าวหน้าสะสมตลอดสัปดาห์ ไม่จำเป็นต้องทำให้ครบภายในวันเดียว</p>
        </div>
        <div className="weekly-quest-period"><span>THIS WEEK</span><b>{weekRangeLabel()}</b></div>
      </div>
      <div className="weekly-quest-summary">
        <div className="weekly-quest-summary-copy"><strong>{completed}/{quests.length}</strong><span>ภารกิจสำเร็จ</span><small>รับแล้ว {claimed} · รางวัลทั้งหมด {totalExp} EXP + {totalCoins} เหรียญ</small></div>
        <div className="weekly-quest-summary-track"><i style={{ width: (completed / quests.length * 100) + "%" }} /></div>
      </div>
      <div className="weekly-quest-grid">
        {quests.map((quest, index) => {
          const Icon = icons[index];
          const complete = quest.current >= quest.goal;
          const wasClaimed = claimedQuestIds.includes(quest.id);
          const percent = Math.min(100, Math.round(quest.current / quest.goal * 100));
          return (
            <article className={"weekly-quest-card" + (complete ? " complete" : "")} key={quest.id}>
              <div className="weekly-quest-card-top"><span className="weekly-quest-icon"><Icon size={17} /></span><small>{wasClaimed ? "รับแล้ว" : complete ? "สำเร็จ" : "กำลังทำ"}</small></div>
              <h3>{quest.title}</h3>
              <p>{quest.description}</p>
              <div className="weekly-quest-progress-meta"><span>ความคืบหน้า</span><b>{Math.min(quest.current, quest.goal)} / {quest.goal}</b></div>
              <div className="weekly-quest-progress"><i style={{ width: percent + "%" }} /></div>
              <div className="weekly-quest-sponsor">ภารกิจจาก <b>{quest.characterName}</b></div>
              <div className="weekly-quest-rewards"><span><Sparkles size={13} /> +{quest.exp} EXP</span><span><Coins size={13} /> +{quest.coins}</span></div>
              {wasClaimed ? <button className="weekly-quest-button claimed" disabled><Check size={14} /> รับแล้ว</button> :
                complete ? <button className="weekly-quest-button claim" onClick={() => onClaim(quest.id, quest.exp, quest.coins, quest.characterId)}><Gift size={14} /> รับรางวัล</button> :
                <button className="weekly-quest-button" onClick={() => onNavigate(quest.target)}>ไปทำภารกิจ <span>›</span></button>}
            </article>
          );
        })}
      </div>
      <p className="weekly-quest-footnote"><Sparkles size={13} /> ภารกิจจะเริ่มรอบใหม่ทุกวันจันทร์ เวลาอิงตามวันที่ในเครื่องของคุณ</p>
    </section>
  );
}
