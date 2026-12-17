export type StoryCharacterId = "narrator" | "protagonist" | "lin" | "meiling" | "yuqi" | "chen" | "kai";

export type StoryLine = {
  speaker: StoryCharacterId;
  text: string;
  chinese?: string;
  pinyin?: string;
  translation?: string;
};

export type StoryChoice = {
  id: string;
  label: string;
  reaction: string;
  affinity?: Partial<Record<StoryCharacterId, number>>;
};

export type StoryScene = {
  id: string;
  title: string;
  location: string;
  background: "gate" | "orientation" | "classroom" | "cafeteria" | "library" | "dorm" | "mystery";
  lines: StoryLine[];
  choices?: StoryChoice[];
};

export const storyCharacters: Record<StoryCharacterId, { name: string; role: string; initial: string; color: string }> = {
  narrator: { name: "ผู้บรรยาย", role: "NARRATION", initial: "旁", color: "slate" },
  protagonist: { name: "ฉัน", role: "THAI INTERNATIONAL STUDENT", initial: "我", color: "navy" },
  lin: { name: "หลิน", role: "THE GENTLE HEART", initial: "林", color: "rose" },
  meiling: { name: "เหม่ยหลิง", role: "THE CLEVER QUEEN", initial: "梅", color: "gold" },
  yuqi: { name: "อวี้ฉี", role: "THE SUNSHINE", initial: "瑜", color: "mint" },
  chen: { name: "เฉิน", role: "THE QUIET MIND", initial: "陈", color: "blue" },
  kai: { name: "ไค", role: "THE LITTLE DEVIL", initial: "凯", color: "violet" },
};

export const chapterOne: StoryScene[] = [
  {
    id: "arrival",
    title: "ประตูบานแรก",
    location: "ทางเข้ามหาวิทยาลัย · 08:10 น.",
    background: "gate",
    lines: [
      { speaker: "narrator", text: "รถรับส่งค่อย ๆ จอดลง กระเป๋าเดินทางใบใหญ่ถูกวางข้างเท้า ท่ามกลางเสียงนักศึกษาที่คุยกันเป็นภาษาจีนรอบตัว" },
      { speaker: "protagonist", text: "มาถึงแล้วสินะ… แต่ป้ายตรงนั้นอ่านว่าอะไรนะ? ฉันจำตัวอักษรพวกนี้ได้ไม่ถึงครึ่งเลย" },
      { speaker: "narrator", text: "โทรศัพท์สั่นเบา ๆ มีข้อความจากฝ่ายทุนการศึกษาส่งมาเพียงประโยคเดียว: “เริ่มต้นจากการทำความเข้าใจ” ไม่มีคำอธิบายเพิ่มเติม" },
    ],
    choices: [
      { id: "map", label: "เปิดแผนที่และค่อย ๆ หาทางไปหอพัก", reaction: "คุณเลือกแก้ปัญหาด้วยตัวเอง แม้จะยังไม่มั่นใจ", affinity: {} },
      { id: "ask", label: "ลองถามนักศึกษาที่เดินผ่าน แม้จะพูดติดขัด", reaction: "การเริ่มบทสนทนาไม่ง่าย แต่คุณยอมลองก้าวแรก", affinity: { yuqi: 1 } },
    ],
  },
  {
    id: "lin",
    title: "เสียงทักทายที่คุ้นหู",
    location: "โต๊ะลงทะเบียนนักศึกษาต่างชาติ · 08:35 น.",
    background: "orientation",
    lines: [
      { speaker: "narrator", text: "หญิงสาวคนหนึ่งสังเกตเห็นคุณยืนมองเอกสารอยู่นาน เธอเดินเข้ามาช้า ๆ พร้อมรอยยิ้มที่ดูไม่เร่งรัด" },
      { speaker: "lin", text: "你好。你是新生吗？", chinese: "你好，你是新生吗？", pinyin: "Nǐ hǎo, nǐ shì xīnshēng ma?", translation: "สวัสดี เธอเป็นนักศึกษาใหม่หรือเปล่า?" },
      { speaker: "protagonist", text: "你好… 我是泰国人。", chinese: "你好，我是泰国人。", pinyin: "Nǐ hǎo, wǒ shì Tàiguó rén.", translation: "สวัสดี ฉันเป็นคนไทย" },
      { speaker: "lin", text: "ฉันชื่อหลินนะ ถ้าฟังไม่ทันบอกได้เลย ฉันจะพูดช้าลง" },
    ],
    choices: [
      { id: "accept", label: "ขอบคุณและขอให้หลินช่วยดูเอกสารด้วยกัน", reaction: "หลินยิ้มกว้างขึ้น เธอเริ่มรู้สึกว่าคุณไว้ใจเธอ", affinity: { lin: 2 } },
      { id: "independent", label: "บอกว่าจะลองอ่านเองก่อน แล้วค่อยถามเมื่อจำเป็น", reaction: "หลินพยักหน้า เธอเคารพความพยายามของคุณ", affinity: { lin: 1 } },
    ],
  },
  {
    id: "meiling",
    title: "คำอ่านที่ผิดไปนิดเดียว",
    location: "ห้องเรียนภาษาจีน · 09:20 น.",
    background: "classroom",
    lines: [
      { speaker: "narrator", text: "ในห้องเรียน คุณกำลังพยายามอ่านคำศัพท์บนกระดาน เสียงวรรณยุกต์ที่ต่างกันเพียงนิดเดียวกลับทำให้ความหมายเปลี่ยนไป" },
      { speaker: "protagonist", text: "ฉันลองอ่านอีกครั้ง… แต่ยังไม่แน่ใจว่าเสียงถูกหรือเปล่า" },
      { speaker: "meiling", text: "หยุดก่อน นายออกเสียงพยางค์นี้ผิดอยู่สองรอบแล้ว ไม่ได้ยากขนาดนั้นหรอก" },
      { speaker: "meiling", text: "เอาใหม่ ฟังฉันก่อน แล้วค่อยพูดตาม ไม่ต้องรีบ" },
    ],
    choices: [
      { id: "retry", label: "ลองออกเสียงซ้ำตามที่เหม่ยหลิงสอน", reaction: "เหม่ยหลิงแกล้งถอนหายใจ แต่ก็ยอมสอนต่ออีกหลายรอบ", affinity: { meiling: 2 } },
      { id: "thank", label: "ขอบคุณเธอ แม้น้ำเสียงจะฟังดูดุไปหน่อย", reaction: "เธอเบือนหน้าหนีเล็กน้อย ก่อนจะพูดว่า “ก็แค่ช่วยนิดเดียว”", affinity: { meiling: 1 } },
    ],
  },
  {
    id: "lunch",
    title: "มื้อกลางวันกับเพื่อนใหม่",
    location: "โรงอาหาร · 12:05 น.",
    background: "cafeteria",
    lines: [
      { speaker: "narrator", text: "เสียงเรียกจากอีกฝั่งของโรงอาหารดังขึ้น อวี้ฉีกำลังโบกมืออย่างร่าเริง พร้อมถาดอาหารสองชุด" },
      { speaker: "yuqi", text: "一起吃饭吧！", chinese: "一起吃饭吧！", pinyin: "Yìqǐ chīfàn ba!", translation: "มากินข้าวด้วยกันเถอะ!" },
      { speaker: "yuqi", text: "ฉันช่วยสั่งให้ได้นะ แต่อยากลองพูดภาษาจีนเองไหม? วันนี้มีเมนูที่ฉันชอบด้วย!" },
      { speaker: "protagonist", text: "กลิ่นอาหารทำให้เริ่มหิวขึ้นมาจริง ๆ บางทีการมีเพื่อนสักคนอาจทำให้วันนี้ง่ายขึ้น" },
    ],
    choices: [
      { id: "join", label: "นั่งกินด้วยกันและลองสั่งอาหารเป็นภาษาจีน", reaction: "อวี้ฉีดีใจจนรีบเลื่อนเก้าอี้ให้ เธอเริ่มชวนคุยไม่หยุด", affinity: { yuqi: 2 } },
      { id: "observe", label: "ขอให้อวี้ฉีสอนชื่ออาหารก่อน แล้วค่อยลองสั่ง", reaction: "อวี้ฉีหยิบโทรศัพท์ขึ้นมาจดคำศัพท์ให้คุณทันที", affinity: { yuqi: 1 } },
    ],
  },
  {
    id: "chen",
    title: "หนังสือที่ไม่มีชื่อผู้เขียน",
    location: "ห้องสมุด · 15:40 น.",
    background: "library",
    lines: [
      { speaker: "narrator", text: "หลังเลิกเรียน คุณแวะหาหนังสือพื้นฐานภาษาจีน มุมชั้นหนังสือที่เงียบที่สุดกลับมีหนังสือปกสีเข้มวางอยู่เล่มหนึ่ง" },
      { speaker: "protagonist", text: "แปลกจัง… ไม่มีชื่อผู้เขียน ไม่มีเลขหมวด แต่มีตัวอักษรจีนที่เหมือนกำลังเรืองแสง" },
      { speaker: "chen", text: "อย่าเพิ่งเปิด ถ้ายังอ่านบรรทัดแรกไม่ออก" },
      { speaker: "chen", text: "ฉันชื่อเฉิน หนังสือเล่มนี้ไม่อยู่ในระบบห้องสมุด ฉันเห็นมันตรงนี้เป็นครั้งที่สามแล้ว" },
    ],
    choices: [
      { id: "investigate", label: "ถามเฉินว่าหนังสือเล่มนี้เกี่ยวข้องกับอะไร", reaction: "เฉินมองคุณอยู่ครู่หนึ่ง ก่อนจะยอมเล่าข้อมูลที่เขารวบรวมไว้", affinity: { chen: 2 } },
      { id: "cautious", label: "ขอถ่ายรูปปกไว้ก่อน แล้วค่อยกลับมาดู", reaction: "เฉินพยักหน้า เขาดูพอใจกับความรอบคอบของคุณ", affinity: { chen: 1 } },
    ],
  },
  {
    id: "kai",
    title: "คนแปลกหน้าที่หอพัก",
    location: "พื้นที่ส่วนกลางหอพัก · 19:15 น.",
    background: "dorm",
    lines: [
      { speaker: "narrator", text: "วันแรกใกล้จบลง คุณลากกระเป๋าผ่านพื้นที่ส่วนกลาง มีชายหนุ่มคนหนึ่งนั่งเล่นโทรศัพท์อยู่บนโซฟา" },
      { speaker: "kai", text: "เด็กใหม่จากไทยสินะ? วันนี้คงได้ยินคำว่า 你好 จนเบื่อแล้วล่ะสิ" },
      { speaker: "kai", text: "ฉันไค ถ้าพรุ่งนี้หลงทางอีก อย่าบอกนะว่าไม่รู้จักถามใคร" },
      { speaker: "protagonist", text: "น้ำเสียงเขาฟังเหมือนกำลังแกล้ง แต่ก็ไม่ได้ดูเป็นศัตรูเสียทีเดียว" },
    ],
    choices: [
      { id: "banter", label: "ตอบกลับมุกของไคอย่างไม่ยอมแพ้", reaction: "ไคหัวเราะเสียงดัง ดูเหมือนเขาจะชอบคนที่โต้กลับได้", affinity: { kai: 2 } },
      { id: "straight", label: "ถามตรง ๆ ว่าเขารู้จักหอพักนี้ดีแค่ไหน", reaction: "ไคยักคิ้ว ก่อนจะอธิบายเส้นทางและกฎหอพักให้ฟัง", affinity: { kai: 1 } },
    ],
  },
  {
    id: "mystery",
    title: "ข้อความหลังเที่ยงคืน",
    location: "ห้องพัก · 23:58 น.",
    background: "mystery",
    lines: [
      { speaker: "narrator", text: "ก่อนจะเข้านอน คุณเปิดสมุดคำศัพท์ที่หลินให้ไว้ แต่หน้าสุดท้ายกลับมีประโยคที่คุณไม่ได้เขียนปรากฏขึ้น" },
      { speaker: "narrator", text: "“当你真正理解一个词，世界就会回答你。”", chinese: "当你真正理解一个词，世界就会回答你。", pinyin: "Dāng nǐ zhēnzhèng lǐjiě yí ge cí, shìjiè jiù huì huídá nǐ.", translation: "เมื่อเข้าใจคำหนึ่งอย่างแท้จริง โลกจะตอบกลับมา" },
      { speaker: "protagonist", text: "นี่มันอะไรกัน… ทุนการศึกษาปริศนา หนังสือที่ไม่มีในระบบ และประโยคที่ปรากฏขึ้นเอง" },
      { speaker: "narrator", text: "บนหน้าจอมีตัวอักษรใหม่ค่อย ๆ ปรากฏ: 语言系统 · LINGUA SYSTEM" },
    ],
  },
];
