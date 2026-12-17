import { useMemo, useState } from "react";
import {
  BookOpen, Check, Coins, Coffee, Crown, Flower2, Gift, Glasses,
  Heart, Music, Package, Shirt, ShoppingBag, Sparkles, Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./AcademyLife.css";

export type AcademyItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  kind: "outfit" | "accessory" | "gift";
  icon: LucideIcon;
  preferredBy?: string;
  bond: number;
  label: string;
};

type Character = {
  id: string;
  name: string;
  major: string;
  role: string;
  color: string;
};

const characters: Character[] = [
  { id: "lin", name: "หลิน", major: "ภาษาจีนและวัฒนธรรม", role: "THE GENTLE HEART", color: "rose" },
  { id: "meiling", name: "เหม่ยหลิง", major: "เศรษฐศาสตร์และการค้าระหว่างประเทศ", role: "THE CLEVER QUEEN", color: "gold" },
  { id: "yuqi", name: "อวี้ฉี", major: "การจัดการการท่องเที่ยว", role: "THE SUNSHINE", color: "mint" },
  { id: "chen", name: "เฉิน", major: "วิทยาการคอมพิวเตอร์", role: "THE QUIET MIND", color: "blue" },
  { id: "kai", name: "ไค", major: "สื่อดิจิทัลและการออกแบบ", role: "THE LITTLE DEVIL", color: "violet" },
];

export const academyItems: AcademyItem[] = [
  { id: "uniform-classic", name: "ชุดนักศึกษาคลาสสิก", description: "ลุคเรียบร้อยสำหรับวันเรียนและกิจกรรมในมหาวิทยาลัย", price: 90, kind: "outfit", icon: Shirt, bond: 0, label: "CAMPUS ESSENTIAL" },
  { id: "outfit-rose", name: "ชุด Rose Afternoon", description: "โทนสีอบอุ่นสำหรับวันสบาย ๆ ในสวนของมหาวิทยาลัย", price: 140, kind: "outfit", icon: Flower2, bond: 0, label: "LIMITED STYLE" },
  { id: "outfit-library", name: "ชุด Library Night", description: "ลุคเรียบเท่สำหรับคืนอ่านหนังสือและค้นหาความลับ", price: 120, kind: "outfit", icon: BookOpen, bond: 0, label: "ACADEMY STYLE" },
  { id: "accessory-hairpin", name: "เข็มกลัดดอกไม้ทอง", description: "เครื่องประดับชิ้นเล็กที่เพิ่มรายละเอียดให้ชุดโปรด", price: 55, kind: "accessory", icon: Flower2, bond: 0, label: "ACCESSORY" },
  { id: "accessory-glasses", name: "แว่นกรอบคลาสสิก", description: "เรียบง่าย เหมาะกับวันที่ต้องอ่านหนังสือยาว ๆ", price: 65, kind: "accessory", icon: Glasses, bond: 0, label: "ACCESSORY" },
  { id: "accessory-pendant", name: "จี้ดาวนำโชค", description: "เครื่องรางเล็ก ๆ ที่พกติดตัวได้ทุกวัน", price: 75, kind: "accessory", icon: Star, bond: 0, label: "RARE ACCESSORY" },
  { id: "gift-tulip", name: "ช่อทิวลิปสีขาว", description: "ของขวัญเรียบง่ายที่หลินชอบเป็นพิเศษ", price: 25, kind: "gift", icon: Flower2, preferredBy: "lin", bond: 2, label: "หลินชอบเป็นพิเศษ" },
  { id: "gift-tea", name: "ชาพรีเมียม", description: "ชาคุณภาพดี เหม่ยหลิงมักเลือกดื่มตอนอ่านหนังสือ", price: 35, kind: "gift", icon: Coffee, preferredBy: "meiling", bond: 2, label: "เหม่ยหลิงชอบเป็นพิเศษ" },
  { id: "gift-bubbletea", name: "ชานมไข่มุก", description: "เครื่องดื่มแก้วโปรดที่ทำให้อวี้ฉียิ้มได้เสมอ", price: 20, kind: "gift", icon: Coffee, preferredBy: "yuqi", bond: 2, label: "อวี้ฉีชอบเป็นพิเศษ" },
  { id: "gift-bookmark", name: "ที่คั่นหนังสือรุ่นพิเศษ", description: "ของชิ้นเล็กสำหรับคนที่ใช้เวลาอยู่ในห้องสมุด", price: 30, kind: "gift", icon: BookOpen, preferredBy: "chen", bond: 2, label: "เฉินชอบเป็นพิเศษ" },
  { id: "gift-charm", name: "พวงกุญแจนำโชค", description: "ของขวัญขี้เล่นที่เหมาะกับสไตล์ของไค", price: 28, kind: "gift", icon: Sparkles, preferredBy: "kai", bond: 2, label: "ไคชอบเป็นพิเศษ" },
  { id: "gift-musicbox", name: "กล่องดนตรีจิ๋ว", description: "ของขวัญแทนคำขอบคุณ มอบให้ใครก็ได้", price: 45, kind: "gift", icon: Music, bond: 1, label: "ของขวัญพิเศษ" },
];

type Props = {
  coins: number;
  ownedCosmeticIds: string[];
  equippedOutfitId: string | null;
  equippedAccessoryId: string | null;
  giftInventory: Record<string, number>;
  relationships: Record<string, number>;
  onPurchase: (item: AcademyItem) => void;
  onEquip: (slot: "outfit" | "accessory", itemId: string | null) => void;
  onGift: (characterId: string, item: AcademyItem, bondAmount: number) => void;
};

type Tab = "market" | "wardrobe" | "bonds";
type Filter = "all" | "outfit" | "accessory" | "gift";

function bondLabel(score: number) {
  if (score >= 9) return "คนสำคัญ";
  if (score >= 6) return "เพื่อนสนิท";
  if (score >= 3) return "เพื่อน";
  if (score >= 1) return "เริ่มคุ้นเคย";
  return "คนรู้จักใหม่";
}

function getItem(id: string | null, kind: AcademyItem["kind"]) {
  return id ? academyItems.find((item) => item.id === id && item.kind === kind) : undefined;
}

export default function AcademyLife({
  coins,
  ownedCosmeticIds,
  equippedOutfitId,
  equippedAccessoryId,
  giftInventory,
  relationships,
  onPurchase,
  onEquip,
  onGift,
}: Props) {
  const [tab, setTab] = useState<Tab>("market");
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedCharacter, setSelectedCharacter] = useState("lin");
  const owned = useMemo(() => new Set(ownedCosmeticIds), [ownedCosmeticIds]);
  const outfit = getItem(equippedOutfitId, "outfit");
  const accessory = getItem(equippedAccessoryId, "accessory");
  const marketItems = academyItems.filter((item) => filter === "all" || item.kind === filter);
  const selected = characters.find((person) => person.id === selectedCharacter) ?? characters[0];
  const giftItems = academyItems.filter((item) => item.kind === "gift" && (giftInventory[item.id] ?? 0) > 0);
  const outfitItems = academyItems.filter((item) => item.kind === "outfit" && owned.has(item.id));
  const accessoryItems = academyItems.filter((item) => item.kind === "accessory" && owned.has(item.id));

  return (
    <div className="page-enter academy-life">
      <section className="academy-life-hero">
        <div className="academy-life-hero-copy">
          <div className="section-kicker">BEYOND THE CLASSROOM</div>
          <h1>ชีวิตในรั้ว<span>มหาวิทยาลัย</span></h1>
          <p>แต่งสไตล์ของตัวเอง สะสมของขวัญ และสร้างความทรงจำกับเพื่อน ๆ</p>
          <div className="academy-life-wallet"><Coins size={19} /><span><small>กระเป๋าเงินของคุณ</small><b>{coins.toLocaleString("th-TH")} เหรียญ</b></span></div>
        </div>
        <div className="academy-life-emblem"><div className="academy-life-orbit" /><span>恋</span><small>CAMPUS LIFE</small></div>
      </section>

      <div className="academy-life-tabs" role="tablist" aria-label="เมนูชีวิตมหาวิทยาลัย">
        <button className={tab === "market" ? "active" : ""} onClick={() => setTab("market")} role="tab" aria-selected={tab === "market"}><ShoppingBag size={16} /> ตลาดนักศึกษา</button>
        <button className={tab === "wardrobe" ? "active" : ""} onClick={() => setTab("wardrobe")} role="tab" aria-selected={tab === "wardrobe"}><Package size={16} /> ตู้เสื้อผ้า</button>
        <button className={tab === "bonds" ? "active" : ""} onClick={() => setTab("bonds")} role="tab" aria-selected={tab === "bonds"}><Heart size={16} /> ความสัมพันธ์</button>
      </div>

      {tab === "market" && (
        <section className="academy-market">
          <div className="academy-life-section-heading">
            <div><div className="section-kicker">STUDENT MARKET</div><h2>เลือกสิ่งที่อยากสะสม</h2><p>ซื้อไอเทมด้วยเหรียญที่ได้รับจากภารกิจประจำวัน</p></div>
            <span className="academy-item-count">{marketItems.length} ITEMS</span>
          </div>
          <div className="academy-filter-row">
            {[{ id: "all" as const, label: "ทั้งหมด" }, { id: "outfit" as const, label: "เสื้อผ้า" }, { id: "accessory" as const, label: "เครื่องประดับ" }, { id: "gift" as const, label: "ของขวัญ" }].map((option) => (
              <button key={option.id} className={filter === option.id ? "active" : ""} onClick={() => setFilter(option.id)}>{option.label}</button>
            ))}
          </div>
          <div className="academy-market-grid">
            {marketItems.map((item) => {
              const Icon = item.icon;
              const isGift = item.kind === "gift";
              const isOwned = !isGift && owned.has(item.id);
              const canAfford = coins >= item.price;
              return (
                <article className={"academy-market-card" + (isOwned ? " owned" : "")} key={item.id}>
                  <div className={"academy-market-art academy-art-" + item.kind}><Icon size={27} strokeWidth={1.6} /><span>{item.label}</span></div>
                  <div className="academy-market-card-copy"><h3>{item.name}</h3><p>{item.description}</p></div>
                  <div className="academy-market-card-bottom">
                    <span className="academy-price"><Coins size={14} /> {item.price}</span>
                    {isOwned ? <span className="academy-owned-label"><Check size={14} /> เป็นเจ้าของแล้ว</span> : (
                      <button className="academy-buy-button" disabled={!canAfford} onClick={() => onPurchase(item)}>
                        {canAfford ? "ซื้อไอเทม" : "เหรียญไม่พอ"} <span>›</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="academy-market-note"><Sparkles size={14} /> ไอเทมตกแต่งซื้อครั้งเดียว ส่วนของขวัญซื้อซ้ำได้และจะเก็บไว้ในตู้ของคุณ</p>
        </section>
      )}

      {tab === "wardrobe" && (
        <section className="academy-wardrobe">
          <div className="academy-life-section-heading"><div><div className="section-kicker">YOUR COLLECTION</div><h2>สไตล์ของคุณ</h2><p>เลือกชุดและเครื่องประดับที่ต้องการสวมใส่</p></div><span className="academy-item-count">{ownedCosmeticIds.length} OWNED</span></div>
          <div className="academy-look-preview">
            <div className="academy-look-avatar"><span>你</span><i><Sparkles size={14} /></i></div>
            <div className="academy-look-details"><small>YOUR CURRENT LOOK</small><h3>{outfit?.name ?? "ชุดเริ่มต้นของนักศึกษา"}</h3><p>{accessory ? "พร้อมเครื่องประดับ: " + accessory.name : "ยังไม่ได้เลือกเครื่องประดับ"}</p><div className="academy-look-chips"><span>{outfit ? "ชุดที่สวมใส่" : "DEFAULT OUTFIT"}</span><span>{accessory ? "ACCESSORY ON" : "NO ACCESSORY"}</span></div></div>
          </div>
          <div className="academy-wardrobe-group"><div className="academy-wardrobe-title"><Shirt size={18} /><h3>ชุดเสื้อผ้า</h3><span>{outfitItems.length} ชุด</span></div>
            {outfitItems.length ? <div className="academy-owned-grid">{outfitItems.map((item) => { const Icon = item.icon; const equipped = equippedOutfitId === item.id; return <article className="academy-owned-card" key={item.id}><Icon size={24} /><div><b>{item.name}</b><small>{item.description}</small></div><button className={equipped ? "equipped" : ""} onClick={() => onEquip("outfit", equipped ? null : item.id)}>{equipped ? "กำลังใส่" : "สวมใส่"}</button></article>; })}</div> : <div className="academy-empty-state"><Shirt size={22} /><b>ยังไม่มีชุดเพิ่มเติม</b><span>แวะตลาดนักศึกษาเพื่อเลือกชุดแรกของคุณ</span><button onClick={() => setTab("market")}>ไปตลาดนักศึกษา</button></div>}
          </div>
          <div className="academy-wardrobe-group"><div className="academy-wardrobe-title"><Star size={18} /><h3>เครื่องประดับ</h3><span>{accessoryItems.length} ชิ้น</span></div>
            {accessoryItems.length ? <div className="academy-owned-grid">{accessoryItems.map((item) => { const Icon = item.icon; const equipped = equippedAccessoryId === item.id; return <article className="academy-owned-card" key={item.id}><Icon size={24} /><div><b>{item.name}</b><small>{item.description}</small></div><button className={equipped ? "equipped" : ""} onClick={() => onEquip("accessory", equipped ? null : item.id)}>{equipped ? "กำลังใส่" : "สวมใส่"}</button></article>; })}</div> : <div className="academy-empty-state"><Star size={22} /><b>ยังไม่มีเครื่องประดับ</b><span>สะสมเหรียญแล้วมาเลือกของชิ้นแรกกัน</span><button onClick={() => setTab("market")}>ไปตลาดนักศึกษา</button></div>}
          </div>
          <div className="academy-wardrobe-group"><div className="academy-wardrobe-title"><Gift size={18} /><h3>ของขวัญในกระเป๋า</h3><span>{giftItems.reduce((sum, item) => sum + (giftInventory[item.id] ?? 0), 0)} ชิ้น</span></div>
            {giftItems.length ? <>
              <div className="academy-gift-recipient"><span>เลือกคนที่อยากมอบของขวัญให้</span><div>{characters.map((person) => <button key={person.id} className={selectedCharacter === person.id ? "active" : ""} onClick={() => setSelectedCharacter(person.id)}>{person.name}</button>)}</div></div>
              <div className="academy-owned-grid">{giftItems.map((item) => { const Icon = item.icon; const count = giftInventory[item.id] ?? 0; const favorite = item.preferredBy === selected.id; const bond = favorite ? item.bond : 1; return <article className="academy-owned-card academy-gift-owned" key={item.id}><Icon size={24} /><div><b>{item.name} <span>×{count}</span></b><small>{favorite ? "ของโปรดของ" + selected.name + " · เพิ่มความสัมพันธ์ +" + bond : "มอบให้" + selected.name + " · เพิ่มความสัมพันธ์ +1"}</small></div><button disabled={count < 1} onClick={() => onGift(selected.id, item, bond)}>มอบให้</button></article>; })}</div>
            </> : <div className="academy-empty-state"><Gift size={22} /><b>กระเป๋าของขวัญยังว่างอยู่</b><span>ซื้อของขวัญจากตลาด แล้วนำไปมอบให้ตัวละครที่คุณชอบ</span><button onClick={() => { setFilter("gift"); setTab("market"); }}>เลือกซื้อของขวัญ</button></div>}
          </div>
        </section>
      )}

      {tab === "bonds" && (
        <section className="academy-bonds">
          <div className="academy-life-section-heading"><div><div className="section-kicker">PEOPLE WHO MATTER</div><h2>ความสัมพันธ์ของคุณ</h2><p>ใช้เวลาร่วมกัน พูดคุย และมอบของขวัญเพื่อทำความรู้จักให้มากขึ้น</p></div></div>
          <div className="academy-bond-grid">
            {characters.map((person) => {
              const score = Math.min(10, Math.max(0, relationships[person.id] ?? 0));
              return <article className={"academy-bond-card bond-" + person.color} key={person.id}>
                <div className="academy-bond-portrait"><img src={"/characters/" + person.id + ".svg"} alt={person.name} loading="lazy" /><span>{person.role}</span></div>
                <div className="academy-bond-copy"><h3>{person.name}</h3><p>{person.major}</p><div className="academy-bond-status"><b>{bondLabel(score)}</b><span>{score}/10</span></div><div className="academy-bond-track"><i style={{ width: (score * 10) + "%" }} /></div><small>{score >= 5 ? "ความลับของตัวละครเปิดเผยแล้วในหน้าเนื้อเรื่อง" : "เพิ่มความสัมพันธ์ถึง 5 เพื่อปลดล็อกความลับในหน้าเนื้อเรื่อง"}</small></div>
                <button className="academy-bond-gift" onClick={() => { setSelectedCharacter(person.id); setTab("wardrobe"); }}><Gift size={14} /> มอบของขวัญ</button>
              </article>;
            })}
          </div>
        </section>
      )}
    </div>
  );
}
