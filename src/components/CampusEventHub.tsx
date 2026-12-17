import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, Clock3, Lamp, Music, Sparkles, Ticket, Trophy, Utensils } from "lucide-react";
import AnimePortrait, { type AnimeCharacterId } from "./AnimePortrait";
import { getWeekKey } from "../utils/storage";
import "./CampusEventHub.css";

type DailyChoice = { id: string; label: string; response: string; bond: number; exp: number; coins: number };
type DailyEvent = {
  id: string;
  characterId: AnimeCharacterId;
  name: string;
  title: string;
  place: string;
  opening: string;
  chinese: string;
  pinyin: string;
  meaning: string;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  choices: DailyChoice[];
};

type FestivalChoice = {
  id: string;
  title: string;
  description: string;
  characterId: AnimeCharacterId;
  response: string;
  bond: number;
  exp: number;
  coins: number;
};
type Festival = {
  id: string;
  title: string;
  subtitle: string;
  place: string;
  opening: string;
  chinese: string;
  pinyin: string;
  meaning: string;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  choices: FestivalChoice[];
};

type EventSave = {
  dailyDate: string;
  dailyChoiceId: string | null;
  dailyHistory: { date: string; eventId: string; choiceId: string }[];
  festivalWeek: string;
  festivalChoiceId: string | null;
  festivalHistory: { week: string; festivalId: string; choiceId: string }[];
};

type Props = {
  attendedDays: number;
  hasVisitedToday: boolean;
  onBondChange: (characterId: string, amount: number) => void;
  onReward: (exp: number, coins: number) => void;
};

const STORAGE_KEY = "love-language-campus-event-hub-v1";
const characterNames: Record<AnimeCharacterId, string> = {
  lin: "หลิน",
  meiling: "เหม่ยหลิง",
  yuqi: "อวี้ฉี",
  chen: "เฉิน",
  kai: "ไค",
};

const dailyEvents: DailyEvent[] = [
  {
    id: "lost-notebook",
    characterId: "lin",
    name: "หลิน",
    title: "สมุดบันทึกที่หายไป",
    place: "ทางเดินหน้าอาคารเรียน",
    opening: "ระหว่างเดินกลับจากคลาส คุณเห็นหลินกำลังค้นกระเป๋าอย่างร้อนใจ สมุดคำศัพท์เล่มเล็กที่เธอใช้ทุกวันหายไป เธอจำได้ว่าครั้งสุดท้ายวางมันไว้บนม้านั่งใกล้ ๆ",
    chinese: "朋友",
    pinyin: "péngyou",
    meaning: "เพื่อน",
    hskLevel: 1,
    choices: [
      { id: "search-together", label: "ช่วยหลินเดินย้อนหาสมุดด้วยกัน", response: "คุณทั้งคู่เจอสมุดอยู่ข้างกระถางต้นไม้ หลินเปิดหน้าว่างแล้วเขียนคำว่า 朋友 ให้คุณเป็นคำแรกของวันนี้", bond: 1, exp: 18, coins: 12 },
      { id: "comfort-lin", label: "ปลอบหลินก่อน แล้วช่วยไล่นึกเส้นทาง", response: "หลินค่อย ๆ ใจเย็นลงและนึกออกว่าวางสมุดไว้ตรงไหน เธอบอกว่าการมีคนช่วยคิดทำให้รู้สึกดีขึ้นมาก", bond: 2, exp: 14, coins: 10 },
    ],
  },
  {
    id: "classroom-challenge",
    characterId: "meiling",
    name: "เหม่ยหลิง",
    title: "คำถามพิเศษท้ายคาบ",
    place: "ห้องเรียนภาษา A · 302",
    opening: "อาจารย์ทิ้งโจทย์ภาษาจีนไว้บนกระดาน เหม่ยหลิงทำเสร็จก่อนทุกคน แต่กลับชวนคุณลองอธิบายเหตุผลของคำตอบ เธอบอกว่าวันนี้ไม่อยากแข่งคะแนน แต่อยากรู้ว่าคุณเข้าใจจริงแค่ไหน",
    chinese: "学习",
    pinyin: "xuéxí",
    meaning: "เรียน / เรียนรู้",
    hskLevel: 1,
    choices: [
      { id: "explain-answer", label: "อธิบายวิธีคิดของตัวเองให้เธอฟัง", response: "เหม่ยหลิงตั้งใจฟังจนจบ ก่อนจะยอมรับว่าคุณอธิบายได้เป็นระบบกว่าที่เธอคิด", bond: 2, exp: 20, coins: 10 },
      { id: "ask-her-method", label: "ขอให้เหม่ยหลิงสอนวิธีคิดของเธอ", response: "เธอหยิบปากกามาอธิบายทีละขั้น แล้วเขียนคำว่า 学习 ไว้ท้ายกระดานเป็นเครื่องเตือนใจ", bond: 1, exp: 16, coins: 14 },
    ],
  },
  {
    id: "market-order",
    characterId: "yuqi",
    name: "อวี้ฉี",
    title: "ภารกิจสั่งอาหารภาษาจีน",
    place: "ร้านอาหารข้างมหาวิทยาลัย",
    opening: "อวี้ฉีชวนคุณแวะร้านเล็ก ๆ ข้างมหาวิทยาลัย วันนี้เธอตั้งกติกาว่าจะไม่ช่วยสั่งอาหารให้ จนกว่าคุณจะลองพูดภาษาจีนด้วยตัวเอง เธอยืนยิ้มให้กำลังใจอยู่ข้าง ๆ",
    chinese: "谢谢",
    pinyin: "xièxie",
    meaning: "ขอบคุณ",
    hskLevel: 1,
    choices: [
      { id: "order-alone", label: "ลองสั่งอาหารด้วยตัวเองทั้งหมด", response: "คุณสั่งได้ครบ แม้จะติดขัดเล็กน้อย อวี้ฉียกนิ้วโป้งและบอกว่าครั้งหน้าจะให้คุณเป็นคนนำทาง", bond: 2, exp: 22, coins: 12 },
      { id: "practice-first", label: "ซ้อมประโยคกับอวี้ฉีก่อนหนึ่งรอบ", response: "อวี้ฉีช่วยฝึกออกเสียงจนมั่นใจ แล้วเดินเข้าไปสั่งพร้อมคุณ เธอชมว่าคุณกล้าลองมากขึ้นแล้ว", bond: 1, exp: 18, coins: 14 },
    ],
  },
  {
    id: "archive-bookmark",
    characterId: "chen",
    name: "เฉิน",
    title: "ที่คั่นหนังสือปริศนา",
    place: "ห้องสมุดกลาง · ชั้นหนังสือเก่า",
    opening: "เฉินพบที่คั่นหนังสือเก่าแทรกอยู่ในหนังสือที่ไม่มีชื่อผู้เขียน ด้านหลังมีตัวอักษรจีนหนึ่งตัวและรหัสตัวเลข เขาอยากให้คุณช่วยดูว่ามันเป็นรหัสหมวดหนังสือหรือข้อความส่วนตัว",
    chinese: "书",
    pinyin: "shū",
    meaning: "หนังสือ",
    hskLevel: 1,
    choices: [
      { id: "compare-catalog", label: "ช่วยเทียบรหัสกับทะเบียนหนังสือ", response: "รหัสตรงกับหนังสือที่ถูกย้ายออกจากระบบเมื่อหลายปีก่อน เฉินถ่ายรูปหลักฐานไว้และยอมให้คุณร่วมค้นหาต่อ", bond: 2, exp: 20, coins: 12 },
      { id: "read-the-note", label: "ลองอ่านตัวอักษรและดูรอยเขียนใกล้ ๆ", response: "เฉินพบว่าลายมือบนที่คั่นคล้ายกับบันทึกในสมุดของเขาเอง เขาขอบคุณที่คุณสังเกตรายละเอียดเล็ก ๆ", bond: 1, exp: 16, coins: 16 },
    ],
  },
  {
    id: "rainy-shortcut",
    characterId: "kai",
    name: "ไค",
    title: "ทางลัดในวันที่ฝนตก",
    place: "ทางเดินหลังหอพัก",
    opening: "ฝนเริ่มตกขณะคุณกำลังกลับหอ ไคโผล่มาจากทางเดินด้านหลังพร้อมร่มสองคัน เขาบอกว่ารู้จักทางลัดที่จะกลับถึงหอเร็วกว่า แต่ขอให้คุณเลือกว่าจะเชื่อใจเขาหรือเดินทางเดิม",
    chinese: "今天",
    pinyin: "jīntiān",
    meaning: "วันนี้",
    hskLevel: 1,
    choices: [
      { id: "take-shortcut", label: "ลองเดินทางลัดไปกับไค", response: "ทางลัดพาคุณไปถึงลานเล็ก ๆ ที่มีไฟประดับสวยงาม ไคยอมรับว่าเขาตั้งใจพาคุณมาดูสถานที่นี้อยู่แล้ว", bond: 2, exp: 18, coins: 16 },
      { id: "ask-directions", label: "ขอให้ไคบอกเส้นทางก่อนค่อยตัดสินใจ", response: "ไคหัวเราะที่คุณระวังตัว แต่ก็วาดแผนที่ให้ดู เขาบอกว่าครั้งหน้าจะพาไปที่ที่น่าสนใจกว่านี้", bond: 1, exp: 16, coins: 12 },
    ],
  },
];

const festivals: Festival[] = [
  {
    id: "lantern-evening",
    title: "เทศกาลโคมไฟแห่งมิตรภาพ",
    subtitle: "LANTERN NIGHT · แสงไฟ ความหวัง และคำอธิษฐาน",
    place: "ลานกลางมหาวิทยาลัย",
    opening: "เมื่อพระอาทิตย์ตก โคมไฟหลากสีถูกแขวนทั่วลานกลางมหาวิทยาลัย นักศึกษาจากหลายคณะมารวมตัวกันเพื่อเขียนคำอธิษฐานและส่งต่อคำอวยพรให้เพื่อน",
    chinese: "朋友",
    pinyin: "péngyou",
    meaning: "เพื่อน",
    hskLevel: 1,
    choices: [
      { id: "write-wish", title: "เขียนคำอธิษฐานกับหลิน", description: "เลือกคำภาษาจีนหนึ่งคำแล้วเขียนลงบนโคมไฟ", characterId: "lin", response: "หลินเขียนคำว่า 平安 ลงบนโคมไฟของคุณทั้งคู่ และบอกว่าอยากให้ปีนี้เป็นปีที่อบอุ่น", bond: 2, exp: 35, coins: 25 },
      { id: "solve-riddle", title: "ตามหาเบาะแสกับเฉิน", description: "ไขปริศนาตัวอักษรที่ซ่อนอยู่ตามโคมไฟ", characterId: "chen", response: "เฉินไขรหัสบนโคมไฟดวงสุดท้ายได้สำเร็จ ข้างในมีคำอวยพรที่เขียนถึงนักศึกษาทุกคน", bond: 2, exp: 40, coins: 20 },
      { id: "take-photos", title: "ถ่ายภาพบรรยากาศกับอวี้ฉี", description: "เก็บภาพโคมไฟและผู้คนไว้ในอัลบั้มประจำเทอม", characterId: "yuqi", response: "อวี้ฉีเลือกภาพที่สวยที่สุดให้คุณ พร้อมตั้งชื่ออัลบั้มว่า คืนที่เราได้พบกัน", bond: 2, exp: 30, coins: 30 },
    ],
  },
  {
    id: "campus-food-fair",
    title: "ตลาดนัดอาหารนานาชาติ",
    subtitle: "CAMPUS FOOD FAIR · ลองรสชาติจากหลายวัฒนธรรม",
    place: "ถนนอาหารหน้า Student Center",
    opening: "ชมรมต่างชาติจัดตลาดอาหารนานาชาติ แต่ละร้านมีป้ายชื่อเมนูเป็นภาษาของตัวเอง คุณได้รับคูปองสามใบและต้องเลือกกิจกรรมที่อยากทำก่อน",
    chinese: "食物",
    pinyin: "shíwù",
    meaning: "อาหาร",
    hskLevel: 4,
    choices: [
      { id: "taste-challenge", title: "ร่วมเกมชิมอาหารกับอวี้ฉี", description: "ชิมเมนูใหม่และทายชื่ออาหารเป็นภาษาจีน", characterId: "yuqi", response: "อวี้ฉีหัวเราะเมื่อคุณทายผิดสองครั้ง แต่สุดท้ายก็ช่วยกันเก็บคะแนนได้ครบ", bond: 2, exp: 32, coins: 28 },
      { id: "tea-booth", title: "ช่วยเหม่ยหลิงดูแลบูธชา", description: "ฝึกพูดต้อนรับลูกค้าและแนะนำเครื่องดื่ม", characterId: "meiling", response: "เหม่ยหลิงสอนประโยคต้อนรับลูกค้าให้คุณ ก่อนยอมรับว่าคุณทำงานกับคนอื่นได้ดี", bond: 2, exp: 38, coins: 24 },
      { id: "food-journal", title: "จดบันทึกเมนูกับหลิน", description: "ทำสมุดคำศัพท์อาหารและประโยคสั่งอาหาร", characterId: "lin", response: "หลินตกแต่งสมุดคำศัพท์ด้วยรูปวาดเล็ก ๆ และขอเก็บสำเนาไว้ด้วย", bond: 2, exp: 30, coins: 32 },
    ],
  },
  {
    id: "music-under-stars",
    title: "ค่ำคืนดนตรีใต้แสงดาว",
    subtitle: "MUSIC UNDER THE STARS · เวทีของนักศึกษา",
    place: "สนามหญ้าริมทะเลสาบ",
    opening: "ชมรมดนตรีเปิดเวทีกลางแจ้ง นักศึกษาสามารถขึ้นเล่นดนตรี ช่วยงานเบื้องหลัง หรือฟังเพลงและพูดคุยกับผู้ร่วมงานได้",
    chinese: "音乐",
    pinyin: "yīnyuè",
    meaning: "ดนตรี",
    hskLevel: 3,
    choices: [
      { id: "stage", title: "ขึ้นเวทีกับไค", description: "ลองเล่นกิจกรรมบนเวทีและสร้างความทรงจำใหม่", characterId: "kai", response: "ไคดึงคุณขึ้นเวทีอย่างมั่นใจ หลังจบเพลงเขาบอกว่าคุณกล้ากว่าที่คิด", bond: 2, exp: 38, coins: 22 },
      { id: "organize", title: "ช่วยเฉินจัดระบบเสียง", description: "เรียนรู้การทำงานเบื้องหลังเวที", characterId: "chen", response: "เฉินสอนคุณปรับอุปกรณ์และบอกว่าการทำงานเป็นทีมสำคัญพอ ๆ กับการแสดง", bond: 2, exp: 35, coins: 25 },
      { id: "watch", title: "ฟังเพลงกับหลิน", description: "นั่งฟังเพลงและแลกเปลี่ยนความรู้สึก", characterId: "lin", response: "หลินเล่าว่าเพลงนี้ทำให้เธอนึกถึงบ้าน และขอบคุณที่คุณอยู่ฟังจนจบ", bond: 2, exp: 30, coins: 30 },
    ],
  },
  {
    id: "student-culture-week",
    title: "สัปดาห์แลกเปลี่ยนวัฒนธรรม",
    subtitle: "CULTURE WEEK · เรียนรู้โลกผ่านผู้คน",
    place: "อาคารกิจกรรมนักศึกษา",
    opening: "นักศึกษาจากหลายประเทศเปิดบูธเล่าเรื่องบ้านเกิด มีทั้งเกม ภาษา อาหาร และการแสดง คุณได้รับภารกิจให้เลือกบูธหนึ่งแห่งและเรียนรู้คำใหม่จากเจ้าของบูธ",
    chinese: "学生",
    pinyin: "xuésheng",
    meaning: "นักเรียน / นักศึกษา",
    hskLevel: 1,
    choices: [
      { id: "host", title: "ช่วยเหม่ยหลิงต้อนรับนักศึกษาใหม่", description: "ฝึกการแนะนำตัวและแลกเปลี่ยนภาษา", characterId: "meiling", response: "เหม่ยหลิงประทับใจที่คุณกล้าพูดกับคนที่ไม่รู้จัก และชมว่าคุณพัฒนาขึ้นมาก", bond: 2, exp: 38, coins: 24 },
      { id: "photo", title: "ถ่ายภาพกับอวี้ฉี", description: "ทำบันทึกภาพความทรงจำของแต่ละบูธ", characterId: "yuqi", response: "อวี้ฉีรวบรวมภาพของเพื่อนใหม่ทั้งหมดและชวนคุณทำอัลบั้มร่วมกัน", bond: 2, exp: 32, coins: 30 },
      { id: "story", title: "ฟังเรื่องราวจากเฉิน", description: "ค้นหาความเชื่อมโยงระหว่างวัฒนธรรมกับภาษา", characterId: "chen", response: "เฉินพบเรื่องราวเก่าในบันทึกนิทรรศการและชวนคุณกลับมาค้นต่อในวันหน้า", bond: 2, exp: 35, coins: 26 },
    ],
  },
];

function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function stableIndex(value: string, length: number) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % length;
}

function emptySave(): EventSave {
  return { dailyDate: todayKey(), dailyChoiceId: null, dailyHistory: [], festivalWeek: getWeekKey(), festivalChoiceId: null, festivalHistory: [] };
}

function loadSave(): EventSave {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptySave();
    const parsed = JSON.parse(raw) as Partial<EventSave>;
    const base = emptySave();
    return {
      dailyDate: typeof parsed.dailyDate === "string" ? parsed.dailyDate : base.dailyDate,
      dailyChoiceId: typeof parsed.dailyChoiceId === "string" ? parsed.dailyChoiceId : null,
      dailyHistory: Array.isArray(parsed.dailyHistory) ? parsed.dailyHistory.filter((item) => item && typeof item.date === "string" && typeof item.eventId === "string" && typeof item.choiceId === "string").slice(0, 20) : [],
      festivalWeek: typeof parsed.festivalWeek === "string" ? parsed.festivalWeek : base.festivalWeek,
      festivalChoiceId: typeof parsed.festivalChoiceId === "string" ? parsed.festivalChoiceId : null,
      festivalHistory: Array.isArray(parsed.festivalHistory) ? parsed.festivalHistory.filter((item) => item && typeof item.week === "string" && typeof item.festivalId === "string" && typeof item.choiceId === "string").slice(0, 12) : [],
    };
  } catch {
    return emptySave();
  }
}

export default function CampusEventHub({ attendedDays, hasVisitedToday, onBondChange, onReward }: Props) {
  const [save, setSave] = useState<EventSave>(loadSave);
  const dailyLock = useRef<string | null>(null);
  const festivalLock = useRef<string | null>(null);
  const today = todayKey();
  const week = getWeekKey();
  const dailyEvent = dailyEvents[stableIndex(today + "-love-language", dailyEvents.length)];
  const festival = festivals[stableIndex(week + "-academy-festival", festivals.length)];
  const dailyCompleted = save.dailyDate === today && Boolean(save.dailyChoiceId);
  const festivalCompleted = save.festivalWeek === week && Boolean(save.festivalChoiceId);
  const selectedDailyChoice = dailyEvent.choices.find((choice) => choice.id === save.dailyChoiceId);
  const selectedFestivalChoice = festival.choices.find((choice) => choice.id === save.festivalChoiceId);
  const festivalUnlocked = attendedDays >= 2;

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch { /* Keep event choices for this session. */ }
  }, [save]);

  useEffect(() => {
    setSave((old) => ({
      ...old,
      dailyDate: today,
      dailyChoiceId: old.dailyDate === today ? old.dailyChoiceId : null,
      festivalWeek: week,
      festivalChoiceId: old.festivalWeek === week ? old.festivalChoiceId : null,
    }));
  }, [today, week]);

  function claimDaily(choice: DailyChoice) {
    if (!hasVisitedToday || dailyCompleted || dailyLock.current === today) return;
    dailyLock.current = today;
    setSave((old) => {
      if (old.dailyDate === today && old.dailyChoiceId) return old;
      return {
        ...old,
        dailyDate: today,
        dailyChoiceId: choice.id,
        dailyHistory: [{ date: today, eventId: dailyEvent.id, choiceId: choice.id }, ...old.dailyHistory].slice(0, 20),
      };
    });
    onBondChange(dailyEvent.characterId, choice.bond);
    onReward(choice.exp, choice.coins);
  }

  function claimFestival(choice: FestivalChoice) {
    if (!festivalUnlocked || festivalCompleted || festivalLock.current === week) return;
    festivalLock.current = week;
    setSave((old) => {
      if (old.festivalWeek === week && old.festivalChoiceId) return old;
      return {
        ...old,
        festivalWeek: week,
        festivalChoiceId: choice.id,
        festivalHistory: [{ week, festivalId: festival.id, choiceId: choice.id }, ...old.festivalHistory].slice(0, 12),
      };
    });
    onBondChange(choice.characterId, choice.bond);
    onReward(choice.exp, choice.coins);
  }

  return (
    <div className="campus-event-hub">
      <section className="campus-event-section campus-daily-event">
        <div className="campus-event-section-head">
          <div><div className="section-kicker">UNEXPECTED ENCOUNTER · DAILY</div><h3>เหตุการณ์ระหว่างวัน</h3><p>เรื่องราวเล็ก ๆ ที่เกิดขึ้นจากการใช้ชีวิตในมหาวิทยาลัย</p></div>
          <span className="campus-event-refresh"><Sparkles size={14} /> DAILY STORY</span>
        </div>
        {!hasVisitedToday ? (
          <div className="campus-event-locked"><Clock3 size={18} /><span>ทำกิจกรรมในมหาวิทยาลัยอย่างน้อย 1 แห่ง เพื่อปลดล็อกเหตุการณ์ประจำวัน</span></div>
        ) : (
          <div className="campus-event-story">
            <div className="campus-event-character"><AnimePortrait characterId={dailyEvent.characterId} alt={dailyEvent.name} /></div>
            <div className="campus-event-copy">
              <small>{dailyEvent.place} · พบ {dailyEvent.name}</small>
              <h4>{dailyEvent.title}</h4>
              <p>{dailyEvent.opening}</p>
              <div className="campus-event-language"><span>HSK {dailyEvent.hskLevel}</span><b>{dailyEvent.chinese}</b><strong>{dailyEvent.pinyin}</strong><em>{dailyEvent.meaning}</em></div>
              {dailyCompleted ? (
                <div className="campus-event-complete"><Check size={15} /><div><b>เหตุการณ์วันนี้เสร็จแล้ว</b><p>{selectedDailyChoice?.response ?? "คุณเลือกเส้นทางของวันนี้เรียบร้อยแล้ว"}</p></div></div>
              ) : (
                <div className="campus-event-choices">{dailyEvent.choices.map((choice, index) => <button key={choice.id} onClick={() => claimDaily(choice)}><span>{index === 0 ? "A" : "B"}</span><div><b>{choice.label}</b><small>{choice.response}</small></div><i>+{choice.exp} EXP · +{choice.coins} เหรียญ · ♥{choice.bond}</i></button>)}</div>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="campus-event-section campus-weekly-festival">
        <div className="campus-event-section-head">
          <div><div className="section-kicker">WEEKLY CAMPUS FESTIVAL</div><h3>เทศกาลประจำสัปดาห์</h3><p>เลือกกิจกรรมหนึ่งอย่างเพื่อสร้างความทรงจำและรับรางวัลประจำสัปดาห์</p></div>
          <span className="campus-event-refresh"><Ticket size={14} /> WEEKLY EVENT</span>
        </div>
        <div className="campus-festival-banner">
          <div className="campus-festival-symbol"><Lamp size={31} /></div>
          <div><small>{festival.subtitle}</small><h4>{festival.title}</h4><p>{festival.place} · {festival.opening}</p></div>
        </div>
        <div className="campus-festival-language"><span>HSK {festival.hskLevel}</span><b>{festival.chinese}</b><strong>{festival.pinyin}</strong><em>{festival.meaning}</em></div>
        {!festivalUnlocked ? (
          <div className="campus-event-locked"><Trophy size={18} /><span>เข้าร่วมกิจกรรมในมหาวิทยาลัยให้ครบ 2 วันในสัปดาห์นี้ เพื่อปลดล็อกเทศกาล ({Math.min(attendedDays, 2)}/2 วัน)</span></div>
        ) : festivalCompleted ? (
          <div className="campus-event-complete"><Check size={15} /><div><b>คุณเข้าร่วมเทศกาลสัปดาห์นี้แล้ว</b><p>{selectedFestivalChoice?.response ?? "รางวัลถูกบันทึกไว้แล้ว"}</p></div></div>
        ) : (
          <div className="campus-festival-choices">{festival.choices.map((choice, index) => {
            const icons = [<Lamp size={19} />, <BookOpen size={19} />, <Music size={19} />];
            return <button key={choice.id} onClick={() => claimFestival(choice)}><span className="campus-festival-choice-icon">{icons[index % icons.length]}</span><span className="campus-festival-choice-copy"><b>{choice.title}</b><small>{choice.description}</small><em>ไปกับ{characterNames[choice.characterId]} · +{choice.bond} ความสัมพันธ์</em></span><strong>+{choice.exp} EXP<br />+{choice.coins} เหรียญ</strong></button>;
          })}</div>
        )}
      </section>
      <div className="campus-event-footnote"><Utensils size={13} /> เหตุการณ์ประจำวันเลือกได้ 1 ครั้งต่อวัน · เทศกาลเลือกได้ 1 ครั้งต่อสัปดาห์ และจะเปลี่ยนธีมตามสัปดาห์</div>
    </div>
  );
}
