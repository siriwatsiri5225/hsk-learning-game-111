import { useMemo, useState } from "react";
import { BookOpen, Check, Heart, MessageCircle, Sparkles } from "lucide-react";
import "./CharacterInteraction.css";

type Character = {
  id: string;
  name: string;
  role: string;
  type: string;
  intro: string;
};

type TalkRecord = { date: string; choiceId: string };
type TalkSave = Record<string, TalkRecord>;

type Choice = { id: string; label: string; reply: string };

type Props = {
  character: Character;
  affinity: number;
  todayCount: number;
  goal: number;
  streak: number;
  backlogCount: number;
  onBondChange: () => void;
  onStudy: () => void;
};

const STORAGE_KEY = "love-language-daily-character-talks-v1";

function todayKey() {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function loadTalks(): TalkSave {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as TalkSave;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function getPrompt(characterId: string, progress: { todayCount: number; goal: number; streak: number; backlogCount: number }) {
  if (progress.todayCount >= progress.goal) {
    const completed: Record<string, string> = {
      lin: "วันนี้ทำเป้าหมายได้แล้วเหรอ? เก่งมากเลยนะ อย่าลืมพักสายตาและให้เวลากับตัวเองด้วยล่ะ",
      meiling: "ทำเป้าหมายครบแล้วสินะ อย่างน้อยวันนี้ก็มีเรื่องหนึ่งที่นายทำได้ตามแผน อย่าเพิ่งเหลิงล่ะ",
      yuqi: "ว้าว! วันนี้ทำครบแล้วนี่นา ไปฉลองด้วยชานมกันไหม? ถือเป็นรางวัลเล็ก ๆ!",
      chen: "เป้าหมายวันนี้ครบแล้ว บันทึกผลไว้ด้วยล่ะ ความสม่ำเสมอสำคัญกว่าการเร่งทำครั้งเดียว",
      kai: "โอ้โห วันนี้ขยันผิดปกตินะ หรือแอบมีใครเป็นแรงบันดาลใจอยู่?",
    };
    return completed[characterId];
  }
  if (progress.backlogCount > 0) {
    const backlog: Record<string, string> = {
      lin: "ยังมีคำศัพท์ที่ค้างอยู่ใช่ไหม? ไม่เป็นไรนะ เราค่อย ๆ กลับไปเรียนทีละคำก็ได้",
      meiling: "มีคำค้างอยู่ก็จัดการทีละชุด อย่าปล่อยให้มันกองจนกลายเป็นภาระล่ะ",
      yuqi: "มีคำที่ยังไม่ได้เรียนต่อเหรอ? งั้นเราไปเก็บทีละนิดด้วยกัน!",
      chen: "คำที่ค้างไม่จำเป็นต้องทำทั้งหมดในครั้งเดียว เลือกชุดเล็ก ๆ แล้วเริ่มจากตรงนั้น",
      kai: "คำศัพท์ค้างไว้อีกแล้ว? ไม่ต้องทำหน้าเครียดหรอก เอาคืนมาให้ได้ทีละคำก็พอ",
    };
    return backlog[characterId];
  }
  if (progress.streak >= 3) {
    const streak: Record<string, string> = {
      lin: "ช่วงนี้เธอกลับมาเรียนได้ต่อเนื่องเลยนะ ฉันดีใจที่เห็นความพยายามของเธอ",
      meiling: "ทำต่อเนื่องมาหลายวันแล้ว อย่าประมาท แต่ก็อย่ากดดันตัวเองเกินไป",
      yuqi: "สตรีคตั้งหลายวันแล้ว! วันนี้เรามาเก็บอีกนิดให้ต่อเนื่องกันเถอะ!",
      chen: "ความสม่ำเสมอเริ่มเห็นผลแล้ว วันนี้ลองเน้นคำที่ยังไม่แม่นแทนการเพิ่มจำนวนก็ได้",
      kai: "ต่อเนื่องมาหลายวันแล้วนี่ อย่าเพิ่งหายไปล่ะ ฉันยังมีเรื่องจะแซวอีกเยอะ",
    };
    return streak[characterId];
  }
  const opening: Record<string, string> = {
    lin: "วันนี้เป็นยังไงบ้าง? มีคำไหนที่ทำให้สับสนหรือเปล่า ฉันช่วยได้นะ",
    meiling: "วันนี้วางแผนจะเรียนอะไรไว้บ้าง? อย่าบอกนะว่ายังไม่ได้เริ่ม",
    yuqi: "เฮ้! วันนี้มีเรื่องสนุก ๆ ระหว่างเรียนภาษาจีนบ้างไหม?",
    chen: "มีคำศัพท์หรือรูปประโยคไหนที่ยังไม่เข้าใจหรือเปล่า?",
    kai: "วันนี้พร้อมฝึกภาษาจีนหรือยัง? ถ้ายัง ฉันมีวิธีทำให้นายเริ่มได้โดยไม่รู้ตัว",
  };
  return opening[characterId];
}

function getChoices(characterId: string): Choice[] {
  const choices: Record<string, Choice[]> = {
    lin: [
      { id: "share", label: "เล่าให้ฟังว่าคำไหนยังจำยาก", reply: "หลินหยิบสมุดเล่มเล็กออกมา แล้วค่อย ๆ ช่วยแยกคำศัพท์ให้เข้าใจง่ายขึ้น เธอบอกว่าไม่จำเป็นต้องเก่งทันที แค่ไม่หยุดพยายามก็พอแล้ว" },
      { id: "practice", label: "ขอให้ช่วยทบทวนคำศัพท์ด้วยกัน", reply: "หลินยิ้มและเปิดสมุดคำศัพท์ให้ดู เธออ่านออกเสียงช้า ๆ แล้วรอให้คุณลองพูดตามทีละคำ" },
    ],
    meiling: [
      { id: "plan", label: "ขอคำแนะนำในการจัดตารางเรียน", reply: "เหม่ยหลิงเปิดตารางให้ดูทันที เธอแบ่งเวลาเป็นช่วงสั้น ๆ พร้อมย้ำว่าการทบทวนสำคัญพอ ๆ กับการเรียนคำใหม่" },
      { id: "challenge", label: "รับคำท้าให้จำคำศัพท์เพิ่มอีกชุด", reply: "เธอยิ้มมุมปากแล้วเลื่อนรายการคำศัพท์มาให้ \"อย่าลืมกลับมาบอกคะแนนด้วยล่ะ ฉันจะตรวจให้เอง\"" },
    ],
    yuqi: [
      { id: "food", label: "ชวนกันไปเรียนคำศัพท์เกี่ยวกับอาหาร", reply: "อวี้ฉีตาเป็นประกายทันที เธอเปิดรูปอาหารในโทรศัพท์และเริ่มสอนชื่อเมนูโปรดทีละอย่าง" },
      { id: "walk", label: "ชวนคุยเรื่องชีวิตในมหาวิทยาลัย", reply: "อวี้ฉีเล่าเรื่องมุมโปรดในมหาวิทยาลัยให้ฟัง พร้อมชวนคุณฝึกประโยคจีนง่าย ๆ ระหว่างเดินไปด้วยกัน" },
    ],
    chen: [
      { id: "analyze", label: "ขอให้ช่วยวิเคราะห์จุดที่ยังอ่อน", reply: "เฉินดูสถิติการเรียนแล้วชี้ให้เห็นว่าควรกลับไปทบทวนเรื่องใดก่อน เขาแนะนำให้ฝึกอย่างมีเป้าหมายแทนการสุ่มทำไปเรื่อย ๆ" },
      { id: "library", label: "ชวนไปอ่านหนังสือที่ห้องสมุด", reply: "เฉินพยักหน้าและเก็บหนังสือของตัวเอง เขาบอกว่ามีโต๊ะว่างตรงมุมเดิม และเตรียมแบบฝึกสั้น ๆ ไว้ให้แล้ว" },
    ],
    kai: [
      { id: "joke", label: "โต้กลับมุกของไค", reply: "ไคหัวเราะจนไหล่สั่น \"โอเค ๆ วันนี้นายมีพัฒนาการนะ อย่างน้อยก็กล้าเถียงเป็นภาษาจีนในอนาคตแล้วกัน\"" },
      { id: "shortcut", label: "ขอให้สอนเทคนิคจำคำศัพท์", reply: "ไคยักคิ้วก่อนจะวาดแผนผังเชื่อมโยงคำศัพท์ลงบนกระดาษ \"อย่าเอาแต่ท่อง จำเป็นกลุ่มแล้วจะง่ายกว่าเยอะ\"" },
    ],
  };
  return choices[characterId] ?? choices.lin;
}

function affinityLabel(score: number) {
  if (score >= 9) return "คนสำคัญ";
  if (score >= 6) return "เพื่อนสนิท";
  if (score >= 3) return "เพื่อน";
  if (score >= 1) return "เริ่มคุ้นเคย";
  return "คนรู้จักใหม่";
}

export default function CharacterInteraction({
  character,
  affinity,
  todayCount,
  goal,
  streak,
  backlogCount,
  onBondChange,
  onStudy,
}: Props) {
  const today = todayKey();
  const [talks, setTalks] = useState<TalkSave>(loadTalks);
  const [notice, setNotice] = useState("");
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(() => {
    const saved = loadTalks()[character.id];
    return saved?.date === today ? saved.choiceId : null;
  });
  const prompt = useMemo(
    () => getPrompt(character.id, { todayCount, goal, streak, backlogCount }),
    [character.id, todayCount, goal, streak, backlogCount],
  );
  const choices = useMemo(() => getChoices(character.id), [character.id]);
  const alreadyTalked = talks[character.id]?.date === today;
  const selectedChoice = choices.find((choice) => choice.id === selectedChoiceId);
  const nextMilestone = affinity < 3 ? 3 : affinity < 6 ? 6 : affinity < 9 ? 9 : 10;

  function choose(choice: Choice) {
    if (alreadyTalked) return;
    const next: TalkSave = {
      ...talks,
      [character.id]: { date: today, choiceId: choice.id },
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setNotice("อุปกรณ์ไม่อนุญาตให้บันทึกข้อมูล บทสนทนายังดำเนินต่อได้");
    }
    setTalks(next);
    setSelectedChoiceId(choice.id);
    onBondChange();
    setNotice("ความสัมพันธ์เพิ่มขึ้นเล็กน้อยจากการใช้เวลาร่วมกัน");
  }

  return (
    <section className="companion-talk">
      <div className="companion-talk-heading">
        <div>
          <div className="section-kicker">DAILY COMPANION</div>
          <h3><MessageCircle size={17} /> คุยกับ{character.name}</h3>
          <p>บทสนทนาเปลี่ยนไปตามความคืบหน้าการเรียนของวันนี้</p>
        </div>
        <span className="companion-talk-bond"><Heart size={14} /> {affinity}/10</span>
      </div>

      <div className="companion-talk-context">
        <span className="companion-talk-context-icon"><Sparkles size={15} /></span>
        <div>
          <b>{character.name} ทักคุณ</b>
          <p>{prompt}</p>
        </div>
      </div>

      {alreadyTalked ? (
        <div className="companion-talk-finished">
          <span className="companion-talk-finished-mark"><Check size={16} /></span>
          <div>
            <b>วันนี้ได้ใช้เวลาด้วยกันแล้ว</b>
            <p>{selectedChoice ? selectedChoice.reply : "บทสนทนาของวันนี้จบลงอย่างอบอุ่น กลับมาคุยกันใหม่พรุ่งนี้นะ"}</p>
            <small>บทสนทนาประจำวันของตัวละครแต่ละคนจะกลับมาในวันถัดไป</small>
          </div>
        </div>
      ) : (
        <>
          <div className="companion-talk-choices">
            {choices.map((choice, index) => (
              <button key={choice.id} onClick={() => choose(choice)}>
                <span>0{index + 1}</span>
                <b>{choice.label}</b>
                <span aria-hidden="true">›</span>
              </button>
            ))}
          </div>
          <div className="companion-talk-foot">
            <span>เลือกได้ 1 ครั้ง/วัน/ตัวละคร</span>
            <button onClick={onStudy}><BookOpen size={14} /> ไปเรียนด้วยกัน</button>
          </div>
        </>
      )}

      {alreadyTalked && (
        <div className="companion-talk-after">
          <span><Heart size={14} /> ความสัมพันธ์: {affinityLabel(affinity)}</span>
          <span>อีก {Math.max(0, nextMilestone - affinity)} ระดับย่อยสู่ขั้นถัดไป</span>
        </div>
      )}
      {notice && <p className="companion-talk-notice" role="status">{notice}</p>}
    </section>
  );
}
