import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CalendarDays, Check, Clock3, Coffee, Compass, Gift, GraduationCap, Heart, Leaf, MapPin, Moon, Sparkles, Users } from "lucide-react";
import "./UniversitySimulation.css";
import AnimePortrait from "./AnimePortrait";
import CampusEventHub from "./CampusEventHub";

type CharacterId = "lin" | "meiling" | "yuqi" | "chen" | "kai";
type LocationId = "classroom" | "library" | "cafeteria" | "garden" | "club";
type Location = {
  id: LocationId;
  name: string;
  en: string;
  description: string;
  time: string;
  icon: typeof BookOpen;
  exp: number;
  coins: number;
  needsFriend?: boolean;
};
type CampusEvent = { id: string; location: string; message: string; friend?: string; date: string };
type CampusSave = { dateKey: string; visited: LocationId[]; eventLog: CampusEvent[]; campusDates: string[] };

type Props = {
  relationships: Record<string, number>;
  onBondChange: (characterId: string, amount: number) => void;
  onReward: (exp: number, coins: number) => void;
  onNavigate: () => void;
};

const STORAGE_KEY = "love-language-campus-day-v1";
const cast = [
  { id: "lin" as const, name: "หลิน", color: "rose" },
  { id: "meiling" as const, name: "เหม่ยหลิง", color: "gold" },
  { id: "yuqi" as const, name: "อวี้ฉี", color: "mint" },
  { id: "chen" as const, name: "เฉิน", color: "blue" },
  { id: "kai" as const, name: "ไค", color: "violet" },
];

const locations: Location[] = [
  { id: "classroom", name: "ห้องเรียนภาษา", en: "CHINESE CLASSROOM", description: "เข้าเรียน ฝึกออกเสียง และร่วมกิจกรรมในคลาส", time: "08:30 – 10:00", icon: GraduationCap, exp: 15, coins: 10 },
  { id: "library", name: "ห้องสมุดกลาง", en: "CENTRAL LIBRARY", description: "อ่านหนังสือ ค้นคว้า และทบทวนบทเรียน", time: "10:30 – 12:00", icon: BookOpen, exp: 12, coins: 8 },
  { id: "cafeteria", name: "โรงอาหาร", en: "CAMPUS CAFETERIA", description: "พักกินข้าวและใช้เวลากับเพื่อนร่วมมหาวิทยาลัย", time: "12:00 – 13:00", icon: Coffee, exp: 0, coins: 8, needsFriend: true },
  { id: "garden", name: "สวนกลางมหาวิทยาลัย", en: "CAMPUS GARDEN", description: "เดินเล่นและพบเหตุการณ์เล็ก ๆ ที่อาจกลายเป็นความทรงจำ", time: "15:30 – 16:30", icon: Leaf, exp: 0, coins: 8, needsFriend: true },
  { id: "club", name: "ชมรมกิจกรรม", en: "STUDENT CLUB", description: "เข้าร่วมกิจกรรม แลกเปลี่ยนวัฒนธรรม และทำความรู้จักคนใหม่", time: "17:00 – 18:00", icon: Users, exp: 12, coins: 10 },
];

const schedules: Record<number, { subject: string; room: string; note: string }[]> = {
  1: [{ subject: "ภาษาจีนพื้นฐาน", room: "อาคาร A · 302", note: "คำศัพท์และการออกเสียง" }, { subject: "วัฒนธรรมจีน", room: "อาคาร C · 204", note: "ชีวิตประจำวันและมารยาท" }, { subject: "ชมรมภาษา", room: "Student Center", note: "กิจกรรมหลังเลิกเรียน" }],
  2: [{ subject: "การฟังและสนทนา", room: "อาคาร A · 205", note: "ฟังบทสนทนาในสถานการณ์จริง" }, { subject: "การอ่านภาษาจีน", room: "อาคาร B · 401", note: "อ่านจับใจความ" }, { subject: "ชมรมดนตรี", room: "Arts Hall", note: "กิจกรรมหลังเลิกเรียน" }],
  3: [{ subject: "ไวยากรณ์จีน", room: "อาคาร A · 303", note: "โครงสร้างประโยค" }, { subject: "การเขียนอักษรจีน", room: "อาคาร B · 212", note: "ลำดับขีดและการเขียน" }, { subject: "ชมรมถ่ายภาพ", room: "Student Center", note: "กิจกรรมหลังเลิกเรียน" }],
  4: [{ subject: "ภาษาจีนเพื่อการสื่อสาร", room: "อาคาร A · 208", note: "ฝึกพูดในชีวิตประจำวัน" }, { subject: "ประวัติศาสตร์จีน", room: "อาคาร C · 307", note: "มุมมองทางประวัติศาสตร์" }, { subject: "ชมรมอาสา", room: "Activity Hall", note: "กิจกรรมหลังเลิกเรียน" }],
  5: [{ subject: "ทบทวนและประเมินผล", room: "อาคาร A · 302", note: "ทบทวนสิ่งที่เรียนในสัปดาห์นี้" }, { subject: "ภาษาจีนในมหาวิทยาลัย", room: "อาคาร B · 105", note: "คำศัพท์ในรั้วมหาวิทยาลัย" }, { subject: "กิจกรรมอิสระ", room: "Campus Square", note: "เลือกกิจกรรมตามความสนใจ" }],
};

function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function loadCampus(): CampusSave {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { dateKey: dateKey(), visited: [], eventLog: [], campusDates: [] };
    const parsed = JSON.parse(raw) as Partial<CampusSave>;
    const today = dateKey();
    return {
      dateKey: today,
      visited: parsed.dateKey === today && Array.isArray(parsed.visited) ? parsed.visited.filter((id): id is LocationId => locations.some((location) => location.id === id)).slice(0, 3) : [],
      eventLog: Array.isArray(parsed.eventLog) ? parsed.eventLog.filter((event): event is CampusEvent => Boolean(event && typeof event.id === "string" && typeof event.location === "string" && typeof event.message === "string" && typeof event.date === "string")).slice(0, 12) : [],
      campusDates: Array.isArray(parsed.campusDates) ? [...new Set(parsed.campusDates.filter((date): date is string => typeof date === "string"))].slice(-35) : [],
    };
  } catch {
    return { dateKey: dateKey(), visited: [], eventLog: [], campusDates: [] };
  }
}

function weekdayLabel(day: number) {
  return ["วันอาทิตย์", "วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัสบดี", "วันศุกร์", "วันเสาร์"][day];
}

function getFriendLine(location: LocationId, friend: string) {
  const lines: Record<LocationId, Record<string, string>> = {
    classroom: {},
    library: {},
    club: {},
    cafeteria: {
      lin: `หลินยิ้มให้แล้วเลื่อนที่นั่งข้าง ๆ มาให้ วันนี้ลองชิมเมนูใหม่ด้วยกันไหม?`,
      meiling: `เหม่ยหลิงวางแก้วชาลง "ฉันมีเวลาไม่มากหรอก แต่พักกลางวันด้วยกันสักหน่อยก็ได้"`,
      yuqi: `อวี้ฉีโบกมือเรียกทันที "มานั่งด้วยกัน! วันนี้ฉันเจอร้านอร่อยมากเลย!"`,
      chen: `เฉินพยักหน้าเบา ๆ แล้วเก็บหนังสือออกจากที่นั่งตรงข้ามให้`,
      kai: `ไคยิ้มเจ้าเล่ห์ "มาช้าไปนะ ฉันเกือบกินของหวานแทนนายแล้ว"`,
    },
    garden: {
      lin: `หลินกำลังรดน้ำต้นไม้ เธอหันมายิ้มเมื่อเห็นคุณ "อากาศดีนะ เดินเล่นด้วยกันไหม?"`,
      meiling: `เหม่ยหลิงยืนอ่านโน้ตใต้ต้นไม้ ก่อนปิดสมุดแล้วชวนคุณเดินดูสวนรอบ ๆ`,
      yuqi: `อวี้ฉีกำลังถ่ายรูปดอกไม้ เธอชวนคุณช่วยเลือกภาพที่สวยที่สุด`,
      chen: `เฉินชี้ให้ดูป้ายชื่อพืชสองภาษา เขากำลังจดคำศัพท์ที่ไม่คุ้นเคย`,
      kai: `ไคนั่งอยู่บนม้านั่งแล้วขยับที่ให้ "มาพอดีเลย ฉันมีเรื่องสนุกจะเล่า"`,
    },
  };
  return lines[location]?.[friend] ?? "คุณได้ใช้เวลาร่วมกันและแลกเปลี่ยนเรื่องราวเล็ก ๆ น้อย ๆ ในวันนี้";
}

export default function UniversitySimulation({ relationships, onBondChange, onReward, onNavigate }: Props) {
  const [save, setSave] = useState<CampusSave>(loadCampus);
  const [selectedLocation, setSelectedLocation] = useState<LocationId | null>(null);
  const [selectedFriend, setSelectedFriend] = useState<CharacterId>("lin");
  const [notice, setNotice] = useState("");
  const visitLock = useRef(new Set<LocationId>());
  const today = dateKey();
  const now = new Date();
  const weekday = now.getDay();
  const weekdaySchedule = schedules[weekday] ?? [];
  const availableLocations = locations.filter((location) => !save.visited.includes(location.id));
  const selected = locations.find((location) => location.id === selectedLocation) ?? null;
  const lastEvent = save.eventLog[0];
  const attendedThisWeek = useMemo(() => save.campusDates.filter((date) => {
    const eventDate = new Date(date + "T12:00:00");
    const current = new Date(today + "T12:00:00");
    const monday = new Date(current);
    monday.setDate(current.getDate() - ((current.getDay() + 6) % 7));
    return eventDate >= monday && eventDate <= current;
  }).length, [save.campusDates, today]);
  const actionSlots = ["ช่วงเช้า", "ช่วงบ่าย", "ช่วงเย็น"];
  const remaining = Math.max(0, 3 - save.visited.length);

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch { /* The campus visit is still available this session. */ }
  }, [save]);

  useEffect(() => {
    const syncDay = () => {
      const current = dateKey();
      setSave((old) => old.dateKey === current ? old : { ...old, dateKey: current, visited: [] });
    };
    window.addEventListener("focus", syncDay);
    const timer = window.setInterval(syncDay, 60_000);
    return () => { window.removeEventListener("focus", syncDay); window.clearInterval(timer); };
  }, []);

  function visit(location: Location) {
    if (save.dateKey !== today) {
      setSave((old) => ({ ...old, dateKey: today, visited: [] }));
      setNotice("วันใหม่เริ่มต้นแล้ว ลองเลือกสถานที่สำหรับวันนี้อีกครั้งนะ");
      return;
    }
    if (save.visited.includes(location.id) || save.visited.length >= 3) return;
    if (location.needsFriend) {
      setSelectedLocation(location.id);
      return;
    }
    completeVisit(location);
  }

  function completeVisit(location: Location, friendId?: CharacterId) {
    if (save.dateKey !== today || save.visited.includes(location.id) || save.visited.length >= 3 || visitLock.current.has(location.id)) return;
    visitLock.current.add(location.id);
    window.setTimeout(() => visitLock.current.delete(location.id), 600);
    const friend = friendId ? cast.find((person) => person.id === friendId) : undefined;
    const message = friend ? getFriendLine(location.id, friend.id) : location.id === "classroom"
      ? "คุณเข้าเรียนตรงเวลา อาจารย์เริ่มคาบด้วยบทสนทนาภาษาจีนสั้น ๆ ก่อนเข้าสู่บทเรียนวันนี้"
      : location.id === "library"
        ? "คุณเลือกโต๊ะริมหน้าต่าง เปิดหนังสือทบทวน และจดคำศัพท์ใหม่ลงในสมุดอย่างเป็นระเบียบ"
        : "คุณเข้าร่วมกิจกรรมของมหาวิทยาลัยและได้เรียนรู้สิ่งใหม่จากเพื่อน ๆ";
    const next: CampusSave = {
      ...save,
      dateKey: today,
      visited: [...save.visited, location.id],
      eventLog: [{ id: today + "-" + location.id, location: location.name, message, friend: friend?.name, date: today }, ...save.eventLog].slice(0, 12),
      campusDates: [...new Set([...save.campusDates, today])].slice(-35),
    };
    setSave(next);
    setSelectedLocation(null);
    if (friend) onBondChange(friend.id, 1);
    onReward(location.exp, location.coins);
    setNotice(friend ? `ใช้เวลากับ${friend.name}แล้ว ความสัมพันธ์ +1 · +${location.coins} เหรียญ` : `เข้าร่วมกิจกรรมแล้ว +${location.exp} EXP · +${location.coins} เหรียญ`);
  }

  const todayLabel = now.toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="university-simulation">
      <section className="university-campus-hero">
        <div className="university-campus-hero-copy">
          <div className="section-kicker">YOUR EVERYDAY CAMPUS</div>
          <h2>หนึ่งวันในมหาวิทยาลัย</h2>
          <p>เลือกสถานที่ ใช้เวลาให้คุ้มค่า และสร้างความทรงจำระหว่างการเรียนรู้</p>
          <div className="university-campus-date"><CalendarDays size={15} /> {weekdayLabel(weekday)} · {todayLabel}</div>
        </div>
        <div className="university-campus-clock"><Clock3 size={25} /><b>{String(now.getHours()).padStart(2, "0")}:{String(now.getMinutes()).padStart(2, "0")}</b><small>CAMPUS TIME</small></div>
      </section>

      <div className="university-campus-dashboard">
        <section className="university-schedule-card">
          <div className="university-section-top"><div><div className="section-kicker">TODAY'S TIMETABLE</div><h3>ตารางเรียนวันนี้</h3></div><span>{weekday >= 1 && weekday <= 5 ? "CLASS DAY" : "WEEKEND"}</span></div>
          {weekdaySchedule.length ? weekdaySchedule.map((item, index) => (
            <div className="university-schedule-row" key={item.subject}><span className="university-schedule-index">0{index + 1}</span><div><b>{item.subject}</b><small>{item.note}</small></div><span>{item.room}</span></div>
          )) : <div className="university-weekend-note"><Moon size={19} /><div><b>วันพักและกิจกรรมอิสระ</b><span>วันนี้ไม่มีคาบเรียนประจำ ลองใช้เวลากับเพื่อนหรือพักผ่อนบ้าง</span></div></div>}
        </section>
        <section className="university-day-progress">
          <div className="section-kicker">YOUR DAILY PLAN</div><h3>แผนประจำวัน</h3>
          <div className="university-slots">{actionSlots.map((slot, index) => <div className={"university-slot" + (index < save.visited.length ? " used" : "")} key={slot}><span>{index + 1}</span><b>{slot}</b><small>{index < save.visited.length ? "ใช้แล้ว" : "ว่าง"}</small></div>)}</div>
          <div className="university-slots-count"><strong>{remaining}</strong><span> / 3 ช่วงเวลาที่ยังเลือกได้</span></div>
          <div className="university-weekly-attendance"><span>วันที่มามหาวิทยาลัยสัปดาห์นี้</span><b>{attendedThisWeek} วัน</b></div>
          <p>แต่ละวันเลือกทำกิจกรรมได้ 3 สถานที่ และสถานที่เดิมจะเลือกซ้ำไม่ได้ในวันเดียวกัน</p>
        </section>
      </div>

      <div className="university-locations-heading"><div><div className="section-kicker">EXPLORE THE CAMPUS</div><h3>วันนี้อยากไปที่ไหน?</h3></div><span>{save.visited.length}/3 ACTIVITIES</span></div>
      <div className="university-location-grid">
        {locations.map((location) => {
          const Icon = location.icon;
          const visited = save.visited.includes(location.id);
          return <article className={"university-location-card location-" + location.id + (visited ? " visited" : "")} key={location.id}>
            <div className="university-location-art"><Icon size={25} /><span>{location.en}</span>{visited && <b><Check size={13} /> VISITED</b>}</div>
            <div className="university-location-copy"><div className="university-location-time">{location.time}</div><h4>{location.name}</h4><p>{location.description}</p></div>
            <div className="university-location-bottom"><span>{location.exp ? "+" + location.exp + " EXP · " : ""}+{location.coins} เหรียญ{location.needsFriend ? " · +1 ความสัมพันธ์" : ""}</span><button disabled={visited || remaining === 0} onClick={() => visit(location)}>{visited ? "ไปมาแล้ว" : remaining === 0 ? "ใช้เวลาครบแล้ว" : "ไปที่นี่"} <Compass size={13} /></button></div>
          </article>;
        })}
      </div>

      {selected && selected.needsFriend && (
        <section className="university-friend-picker">
          <div className="university-section-top"><div><div className="section-kicker">A LITTLE TIME TOGETHER</div><h3>เลือกเพื่อนที่จะไปด้วยกัน</h3></div><button onClick={() => setSelectedLocation(null)}>ยกเลิก</button></div>
          <p>{selected.name}: {selected.description}</p>
          <div className="university-friend-grid">{cast.map((person) => <button key={person.id} className={selectedFriend === person.id ? "active" : ""} onClick={() => setSelectedFriend(person.id)}><AnimePortrait characterId={person.id} alt={person.name}/><span><b>{person.name}</b><small>สนิท {relationships[person.id] ?? 0}/10</small></span><Heart size={13} /></button>)}</div>
          <button className="university-confirm-visit" onClick={() => completeVisit(selected, selectedFriend)}>ยืนยันไปกับ{cast.find((person) => person.id === selectedFriend)?.name} <Compass size={15} /></button>
        </section>
      )}

      <CampusEventHub attendedDays={attendedThisWeek} hasVisitedToday={save.visited.length > 0} onBondChange={onBondChange} onReward={onReward}/>

      {lastEvent && (
        <section className="university-recent-event">
          <div className="university-recent-event-mark"><Sparkles size={17} /></div><div><small>RECENT CAMPUS MEMORY · {lastEvent.date}</small><b>{lastEvent.location}{lastEvent.friend ? " กับ " + lastEvent.friend : ""}</b><p>{lastEvent.message}</p></div>
        </section>
      )}

      {notice && <p className="university-campus-notice" role="status"><Check size={14} /> {notice}</p>}
      <section className="university-learning-reminder"><div><div className="section-kicker">DON'T FORGET YOUR MAIN GOAL</div><b>ชีวิตมหาวิทยาลัยสนุกได้ แต่อย่าลืมเป้าหมายภาษาจีนของเรานะ</b><p>แวะห้องสมุดหรือกลับไปเรียนคำศัพท์ประจำวัน เพื่อให้การผจญภัยครั้งนี้พาคุณเก่งขึ้นจริง ๆ</p></div><button onClick={onNavigate}>ไปเรียนคำศัพท์ <BookOpen size={15} /></button></section>
    </div>
  );
}
