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
  {
    id: "orientation-fair",
    title: "แผนที่ที่ไม่มีในคู่มือ",
    location: "อาคารกิจกรรมนักศึกษา · 09:40 น. · วันที่สอง",
    background: "orientation",
    lines: [
      { speaker: "narrator", text: "เช้าวันถัดมา มหาวิทยาลัยจัดงานแนะนำชมรมและบริการสำหรับนักศึกษาใหม่ แผนที่บนบอร์ดมีจุดหนึ่งที่ถูกขีดทับด้วยหมึกสีดำ" },
      { speaker: "meiling", text: "นายกำลังดูแผนที่อยู่เหรอ? ตรงนั้นไม่ใช่ห้องเรียนหรอก เป็นอาคารเก่าที่ปิดปรับปรุงไปนานแล้ว" },
      { speaker: "protagonist", text: "แต่ทำไมถึงมีคนเขียนเวลาเปิด-ปิดใหม่ไว้ด้านล่างล่ะ?" },
      { speaker: "meiling", text: "อย่าเพิ่งไปยุ่งกับเรื่องที่ไม่รู้จัก ถ้านายอยากรู้จริง ๆ ก็ควรหาข้อมูลก่อน" }
    ],
    choices: [
      { id: "research-map", label: "ขอให้เหม่ยหลิงช่วยตรวจข้อมูลจากประกาศมหาวิทยาลัย", reaction: "เหม่ยหลิงยอมช่วยค้นหาเอกสารเก่า เธอดูพอใจที่คุณไม่รีบร้อน", affinity: { meiling: 1 } },
      { id: "ask-student", label: "ลองถามรุ่นพี่ที่ดูแลบูธกิจกรรม", reaction: "รุ่นพี่จำได้ว่ามีชมรมหนึ่งเคยใช้ห้องนั้น แต่ไม่มีใครพูดถึงมานานแล้ว", affinity: { yuqi: 1 } }
    ]
  },
  {
    id: "language-club",
    title: "เวทีเล็ก ๆ ของคนไม่กล้าพูด",
    location: "ชมรมภาษา · 13:15 น. · วันที่สอง",
    background: "classroom",
    lines: [
      { speaker: "narrator", text: "อวี้ฉีลากคุณมาที่ชมรมภาษา บนเวทีมีป้ายกิจกรรมแลกเปลี่ยนภาษา นักศึกษาหลายคนกำลังเตรียมพูดแนะนำตัว" },
      { speaker: "yuqi", text: "别紧张！说错了也没关系。", chinese: "别紧张！说错了也没关系。", pinyin: "Bié jǐnzhāng! Shuō cuò le yě méi guānxi.", translation: "ไม่ต้องตื่นเต้นนะ พูดผิดก็ไม่เป็นไร" },
      { speaker: "protagonist", text: "ฉันกลัวว่าจะนึกคำไม่ออกต่อหน้าคนเยอะ ๆ มากกว่า" },
      { speaker: "yuqi", text: "งั้นฉันจะยืนอยู่ข้างเวทีเอง ถ้านายลืมคำไหนก็มองมาทางนี้ได้เลย" }
    ],
    choices: [
      { id: "speak-stage", label: "ลองขึ้นเวทีแนะนำตัวเป็นภาษาจีน", reaction: "เสียงปรบมือไม่ได้ดังมาก แต่คุณพูดจนจบประโยคแรกได้ด้วยตัวเอง", affinity: { yuqi: 2 } },
      { id: "help-backstage", label: "ช่วยอวี้ฉีดูแลกิจกรรมก่อน แล้วค่อยลองครั้งหน้า", reaction: "อวี้ฉีไม่เร่งคุณ เธอให้คุณช่วยจัดบัตรคำศัพท์และฝึกพูดกับคนกลุ่มเล็กก่อน", affinity: { yuqi: 1 } }
    ]
  },
  {
    id: "archive-clue",
    title: "ตัวอักษรหลังชั้นหนังสือ",
    location: "ห้องสมุดเก่า · 18:05 น. · วันที่สาม",
    background: "mystery",
    lines: [
      { speaker: "narrator", text: "เฉินส่งข้อความมาหาคุณหลังเลิกเรียน เขาบอกว่าพบสัญลักษณ์เดียวกับในหนังสือปริศนาบนแผ่นไม้หลังชั้นหนังสือเก่า" },
      { speaker: "chen", text: "我找到了一条线索。", chinese: "我找到了一条线索。", pinyin: "Wǒ zhǎodào le yì tiáo xiànsuǒ.", translation: "ฉันพบเบาะแสหนึ่งแล้ว" },
      { speaker: "protagonist", text: "รอยสลักเป็นคำว่า 语言 แต่มีตัวเลขเล็ก ๆ ต่อท้ายเหมือนรหัสห้อง" },
      { speaker: "chen", text: "ฉันยังถอดมันไม่ได้ แต่รูปแบบตัวเลขตรงกับวันที่ในสมุดทะเบียนนักศึกษารุ่นก่อน" }
    ],
    choices: [
      { id: "scan-records", label: "ช่วยเฉินค้นทะเบียนนักศึกษารุ่นก่อน", reaction: "เฉินแบ่งเอกสารให้คุณตรวจคนละส่วน และเริ่มไว้ใจให้คุณเห็นข้อมูลที่เขาเก็บไว้", affinity: { chen: 2 } },
      { id: "photograph-clue", label: "ถ่ายภาพรอยสลักไว้ แล้วกลับไปตรวจคำศัพท์ก่อน", reaction: "เฉินเห็นด้วย เขาบอกว่าการเข้าใจคำที่ปรากฏอาจสำคัญกว่าการรีบเดารหัส", affinity: { chen: 1 } }
    ]
  },
  {
    id: "rainy-evening",
    title: "ร่มคันเดียวในวันที่ฝนตก",
    location: "ทางเดินริมสวน · 17:35 น. · วันที่สี่",
    background: "dorm",
    lines: [
      { speaker: "narrator", text: "ฝนตกหนักกว่าที่พยากรณ์ไว้ คุณยืนหลบฝนอยู่ใต้ชายคา หลินเดินกลับมาพร้อมร่มคันเล็กในมือ" },
      { speaker: "lin", text: "要一起走吗？", chinese: "要一起走吗？", pinyin: "Yào yìqǐ zǒu ma?", translation: "เดินกลับด้วยกันไหม?" },
      { speaker: "protagonist", text: "ร่มคันเดียวอาจจะเล็กไปหน่อยนะ" },
      { speaker: "lin", text: "ไม่เป็นไรหรอก… ฉันอยากคุยกับเธอระหว่างทางด้วย มีบางเรื่องที่ฉันยังไม่ได้เล่า" }
    ],
    choices: [
      { id: "walk-together", label: "เดินกลับพร้อมหลินและฟังเรื่องที่เธออยากเล่า", reaction: "หลินเล่าถึงวันที่เธอเองก็เคยเป็นนักศึกษาใหม่ที่ไม่มีใครรู้จัก เธอรู้สึกใกล้ชิดกับคุณมากขึ้น", affinity: { lin: 2 } },
      { id: "share-umbrella", label: "ถือร่มให้หลิน แล้วค่อย ๆ เดินกลับ", reaction: "หลินยิ้มบาง ๆ และขอบคุณที่คุณใส่ใจ แม้จะเป็นเรื่องเล็กน้อย", affinity: { lin: 1 } }
    ]
  },
  {
    id: "system-message",
    title: "ผู้ส่งข้อความที่ไม่มีชื่อ",
    location: "ดาดฟ้าหอพัก · 22:48 น. · วันที่ห้า",
    background: "mystery",
    lines: [
      { speaker: "narrator", text: "ไคชวนคุณขึ้นมาบนดาดฟ้า เขาบอกว่ามีบางอย่างที่ควรให้คุณเห็น ก่อนที่ข่าวลือในมหาวิทยาลัยจะเริ่มแพร่ไปมากกว่านี้" },
      { speaker: "kai", text: "นายคิดว่าทุนที่นายได้มาเป็นเรื่องบังเอิญจริง ๆ เหรอ?" },
      { speaker: "protagonist", text: "หมายความว่ายังไง? นายรู้อะไรเกี่ยวกับทุนของฉัน?" },
      { speaker: "kai", text: "ฉันยังตอบไม่ได้ แต่คนที่ส่งรายชื่อผู้ได้รับทุนมีคำขอแปลก ๆ อยู่ข้อหนึ่ง—ให้นายเรียนรู้ภาษาจีนจากหนังสือที่ไม่มีอยู่ในทะเบียน" },
      { speaker: "narrator", text: "โทรศัพท์ของคุณสว่างขึ้น ข้อความใหม่ปรากฏเพียงสามตัวอักษร: 继续调查 — สืบต่อไป" }
    ],
    choices: [
      { id: "press-kai", label: "ถามไคให้ชัดว่าใครเป็นคนส่งข้อความ", reaction: "ไคยอมรับว่าเขาเคยเห็นชื่อผู้ส่ง แต่ขอเวลาอีกหน่อยก่อนจะเปิดเผย", affinity: { kai: 2 } },
      { id: "trust-team", label: "บอกว่าจะหาคำตอบร่วมกับทุกคน", reaction: "ไคยิ้มจาง ๆ เหมือนรอให้คุณพูดประโยคนี้อยู่แล้ว และนี่อาจเป็นจุดเริ่มต้นของเรื่องที่ใหญ่กว่า", affinity: { kai: 1, lin: 1, chen: 1 } }
    ]
  },
  {
    id: "study-group",
    title: "กลุ่มเรียนที่ไม่ได้นัดหมาย",
    location: "ห้องเรียนรวม · 09:10 น. · วันที่หก",
    background: "classroom",
    lines: [
      { speaker: "narrator", text: "เช้าวันถัดมา อาจารย์ประกาศให้จับกลุ่มทำรายงาน เหม่ยหลิงเปิดสมุดจดทันที ส่วนเฉินกำลังมองหาข้อมูลจากแท็บเล็ต" },
      { speaker: "meiling", text: "我们一起完成这个项目吧。", chinese: "我们一起完成这个项目吧。", pinyin: "Wǒmen yìqǐ wánchéng zhège xiàngmù ba.", translation: "พวกเรามาทำโครงการนี้ให้เสร็จด้วยกันเถอะ" },
      { speaker: "chen", text: "我负责整理资料。", chinese: "我负责整理资料。", pinyin: "Wǒ fùzé zhěnglǐ zīliào.", translation: "ฉันรับหน้าที่จัดเรียงข้อมูล" },
      { speaker: "protagonist", text: "ฉันยังไม่คล่องเรื่องอ่านเอกสาร แต่คราวนี้อยากลองรับผิดชอบงานสักส่วนด้วยตัวเอง" },
      { speaker: "meiling", text: "别担心，我会帮你。", chinese: "别担心，我会帮你。", pinyin: "Bié dānxīn, wǒ huì bāng nǐ.", translation: "ไม่ต้องกังวล ฉันจะช่วยนายเอง" },
      { speaker: "meiling", text: "我们先分工吧。", chinese: "我们先分工吧。", pinyin: "Wǒmen xiān fēngōng ba.", translation: "เรามาแบ่งหน้าที่กันก่อนเถอะ" }
    ],
    choices: [
      { id: "share-task", label: "ขอรับหน้าที่สรุปข้อมูล แล้วให้เหม่ยหลิงช่วยตรวจ", reaction: "เหม่ยหลิงเห็นว่าคุณกล้ารับผิดชอบมากขึ้น ส่วนเฉินเริ่มส่งเอกสารให้คุณอ่าน", affinity: { meiling: 2, chen: 1 } },
      { id: "ask-kai", label: "ชวนไคมาช่วยทำสื่อนำเสนอด้วย", reaction: "ไครับคำชวนอย่างรวดเร็ว แต่เฉินเตือนว่าอย่าลืมตรวจแหล่งข้อมูลให้ดี", affinity: { kai: 1, chen: 1 } }
    ]
  },
  {
    id: "festival-committee",
    title: "งานเทศกาลของมหาวิทยาลัย",
    location: "ลานกิจกรรม · 15:20 น. · วันที่เจ็ด",
    background: "orientation",
    lines: [
      { speaker: "narrator", text: "อวี้ฉีชวนทุกคนมาช่วยจัดบูธแลกเปลี่ยนวัฒนธรรม เธอยื่นกระดาษรายชื่อกิจกรรมให้คุณเลือก" },
      { speaker: "yuqi", text: "你想参加哪个活动？", chinese: "你想参加哪个活动？", pinyin: "Nǐ xiǎng cānjiā nǎge huódòng?", translation: "เธออยากเข้าร่วมกิจกรรมไหน?" },
      { speaker: "protagonist", text: "我想先看看。", chinese: "我想先看看。", pinyin: "Wǒ xiǎng xiān kànkan.", translation: "ฉันอยากดูก่อน" },
      { speaker: "lin", text: "ไม่ต้องรีบเลือกก็ได้นะ เราลองเดินดูแต่ละบูธด้วยกันก่อนก็ได้" },
      { speaker: "yuqi", text: "我们可以一起准备。", chinese: "我们可以一起准备。", pinyin: "Wǒmen kěyǐ yìqǐ zhǔnbèi.", translation: "พวกเราช่วยกันเตรียมงานได้นะ" }
    ],
    choices: [
      { id: "lead-poster", label: "ช่วยอวี้ฉีออกแบบป้ายและชวนเพื่อนมาร่วมงาน", reaction: "อวี้ฉีดีใจที่คุณเริ่มเข้าหาคนอื่นเอง เธอชวนคุณเป็นคนต้อนรับแขกที่บูธ", affinity: { yuqi: 2, meiling: 1 } },
      { id: "quiet-support", label: "ช่วยหลินจัดของและเตรียมคำอธิบายภาษาไทย", reaction: "หลินรู้สึกสบายใจที่ได้ทำงานคู่กับคุณ และเริ่มกล้าพูดกับคนอื่นมากขึ้น", affinity: { lin: 2, yuqi: 1 } }
    ]
  },
  {
    id: "hidden-archive",
    title: "ภาพถ่ายจากแฟ้มเก่า",
    location: "ห้องสมุด · 18:30 น. · วันที่เจ็ด",
    background: "library",
    lines: [
      { speaker: "narrator", text: "หลังเก็บอุปกรณ์งานเทศกาล เฉินส่งข้อความให้คุณกลับมาที่ห้องสมุด เขาพบภาพถ่ายเก่าอยู่ในแฟ้มที่ไม่มีหมายเลขหมวด" },
      { speaker: "chen", text: "这张照片是谁的？", chinese: "这张照片是谁的？", pinyin: "Zhè zhāng zhàopiàn shì shéi de?", translation: "ภาพถ่ายใบนี้เป็นของใคร?" },
      { speaker: "protagonist", text: "ด้านหลังภาพมีตราสัญลักษณ์เดียวกับที่อยู่บนปกหนังสือปริศนา" },
      { speaker: "kai", text: "我以前见过这个标记。", chinese: "我以前见过这个标记。", pinyin: "Wǒ yǐqián jiànguo zhège biāojì.", translation: "ฉันเคยเห็นสัญลักษณ์นี้มาก่อน" },
      { speaker: "chen", text: "先把它记下来。", chinese: "先把它记下来。", pinyin: "Xiān bǎ tā jì xiàlái.", translation: "จดบันทึกมันไว้ก่อน" }
    ],
    choices: [
      { id: "trust-chen", label: "ให้เฉินเก็บภาพไว้ตรวจสอบในห้องสมุด", reaction: "เฉินรับหน้าที่เก็บหลักฐานอย่างระมัดระวัง และยอมเล่าเรื่องที่เขารู้มากขึ้น", affinity: { chen: 2, kai: 1 } },
      { id: "compare-clues", label: "ชวนไคเปรียบเทียบสัญลักษณ์กับหนังสือปริศนา", reaction: "ไคพบรายละเอียดเล็ก ๆ ที่เชื่อมกับข้อความทุนการศึกษา แต่เฉินขอให้ตรวจสอบซ้ำ", affinity: { kai: 2, chen: 1 } }
    ]
  },
  {
    id: "festival-stage",
    title: "ก้าวขึ้นไปบนเวที",
    location: "ลานกิจกรรม · 19:00 น. · วันที่แปด",
    background: "cafeteria",
    lines: [
      { speaker: "narrator", text: "เมื่อถึงเวลาจริง ผู้คนเริ่มรวมตัวกันหน้าเวที อวี้ฉีส่งไมโครโฟนให้คุณ หลินยืนอยู่แถวหน้า ส่วนเหม่ยหลิงยกนิ้วให้กำลังใจ" },
      { speaker: "yuqi", text: "大家准备好了吗？", chinese: "大家准备好了吗？", pinyin: "Dàjiā zhǔnbèi hǎo le ma?", translation: "ทุกคนพร้อมหรือยัง?" },
      { speaker: "protagonist", text: "我有一点紧张，但是我想试试。", chinese: "我有一点紧张，但是我想试试。", pinyin: "Wǒ yǒu yìdiǎn jǐnzhāng, dànshì wǒ xiǎng shìshi.", translation: "ฉันตื่นเต้นนิดหน่อย แต่ก็อยากลองดู" },
      { speaker: "lin", text: "เธอไม่จำเป็นต้องพูดสมบูรณ์แบบ แค่เป็นตัวเองก็พอแล้ว" },
      { speaker: "narrator", text: "คุณเริ่มแนะนำตัวเป็นภาษาจีน แม้จะมีคำที่ต้องหยุดคิด แต่ครั้งนี้คุณไม่หลบสายตาผู้ฟัง" }
    ],
    choices: [
      { id: "speak-on-stage", label: "พูดต่อจนจบ แม้จะต้องหยุดคิดเป็นบางช่วง", reaction: "เสียงปรบมือดังขึ้น คุณภูมิใจที่กล้าสื่อสารด้วยภาษาที่กำลังเรียนรู้", affinity: { yuqi: 2, lin: 1 } },
      { id: "invite-friend", label: "ชวนหลินขึ้นมาช่วยพูดประโยคสุดท้าย", reaction: "หลินเขินเล็กน้อยแต่ยอมขึ้นเวที และทั้งคู่จบบทพูดพร้อมกัน", affinity: { lin: 2, yuqi: 1 } }
    ]
  },
  {
    id: "next-page",
    title: "หน้าถัดไปของปริศนา",
    location: "หอพัก · 23:05 น. · วันที่แปด",
    background: "mystery",
    lines: [
      { speaker: "narrator", text: "หลังจบงานเทศกาล ทุกคนกลับไปพักผ่อน คุณเปิดหนังสือปริศนาอีกครั้ง หน้ากระดาษที่เคยว่างเปล่ากลับมีข้อความเพิ่มขึ้น" },
      { speaker: "narrator", text: "ข้อความนั้นไม่ได้บอกชื่อผู้ส่ง แต่เขียนเป็นประโยคจีนที่คุณเริ่มอ่านเข้าใจได้ด้วยตัวเอง" },
      { speaker: "protagonist", text: "你已经能读懂更多中文了。", chinese: "你已经能读懂更多中文了。", pinyin: "Nǐ yǐjīng néng dú dǒng gèng duō Zhōngwén le.", translation: "ตอนนี้คุณอ่านภาษาจีนได้เข้าใจมากขึ้นแล้ว" },
      { speaker: "kai", text: "真正的答案还在下一页。", chinese: "真正的答案还在下一页。", pinyin: "Zhēnzhèng de dá'àn hái zài xià yí yè.", translation: "คำตอบที่แท้จริงยังอยู่ในหน้าถัดไป" },
      { speaker: "narrator", text: "คุณยังไม่รู้ว่าใครเป็นคนเขียน แต่ครั้งนี้คุณตัดสินใจว่าจะไม่หนีจากคำถามอีกแล้ว" }
    ],
    choices: [
      { id: "read-message", label: "อ่านข้อความซ้ำและบันทึกคำที่ยังไม่เข้าใจ", reaction: "คุณเลือกใช้สิ่งที่เรียนมาเป็นกุญแจไขปริศนา เฉินและไคเห็นพ้องว่าจะช่วยกันค้นต่อ", affinity: { chen: 1, kai: 2 } },
      { id: "show-everyone", label: "เรียกทุกคนมาดูข้อความและวางแผนร่วมกัน", reaction: "เพื่อนทุกคนรับรู้ความจริงบางส่วน และสัญญาว่าจะไม่ปล่อยให้คุณค้นหาอยู่คนเดียว", affinity: { lin: 1, meiling: 1, yuqi: 1, chen: 1, kai: 1 } }
    ]
  }
];
