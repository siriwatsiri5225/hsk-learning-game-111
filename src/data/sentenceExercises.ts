export type SentenceExercise = {
  id: string;
  level: number;
  title: string;
  tokens: string[];
  answerOrder: number[];
  answer: string;
  pinyin: string;
  translation: string;
  hint: string;
  explanation: string;
  grammarFocus: string;
};

export const sentenceExercises: SentenceExercise[] = [
  {
    id: "sentence-h1-01",
    level: 1,
    title: "ประโยคบอกเล่า: ใคร + เป็น + อะไร",
    tokens: ["学生", "是", "我"],
    answerOrder: [2, 1, 0],
    answer: "我是学生。",
    pinyin: "Wǒ shì xuésheng.",
    translation: "ฉันเป็นนักเรียน",
    hint: "ประธาน 我 ต้องอยู่ก่อนคำกริยา 是 และตามด้วยคำนาม",
    explanation: "ประโยคพื้นฐานภาษาจีนมักเรียง ประธาน + กริยา + กรรม/ส่วนเติมเต็ม",
    grammarFocus: "ประโยคบอกเล่าพื้นฐาน"
  },
  {
    id: "sentence-h1-02",
    level: 1,
    title: "ประโยคคำถามด้วย 吗",
    tokens: ["吗", "中文", "喜欢", "你"],
    answerOrder: [3, 2, 1, 0],
    answer: "你喜欢中文吗？",
    pinyin: "Nǐ xǐhuan Zhōngwén ma?",
    translation: "คุณชอบภาษาจีนไหม",
    hint: "วาง 吗 ไว้ท้ายประโยคคำถามแบบตอบใช่หรือไม่",
    explanation: "ใช้ประธาน + กริยา + กรรม + 吗 โดยไม่ต้องสลับตำแหน่งประธานกับกริยา",
    grammarFocus: "คำถามแบบ 吗"
  },
  {
    id: "sentence-h1-03",
    level: 1,
    title: "คำบอกเวลาอยู่หน้าประโยค",
    tokens: ["很好。", "天气", "今天"],
    answerOrder: [2, 1, 0],
    answer: "今天天气很好。",
    pinyin: "Jīntiān tiānqì hěn hǎo.",
    translation: "วันนี้อากาศดีมาก",
    hint: "คำบอกเวลา 今天 วางก่อนประธาน 天气 ได้",
    explanation: "คำบอกเวลามักวางต้นประโยคหรือหลังประธานได้ ข้อนี้ใช้รูป เวลา + ประธาน + คำบอกสภาพ",
    grammarFocus: "ตำแหน่งคำบอกเวลา"
  },
  {
    id: "sentence-h2-01",
    level: 2,
    title: "ปฏิเสธเหตุการณ์ในอดีตด้วย 没",
    tokens: ["去", "学校。", "昨天", "我", "没"],
    answerOrder: [3, 2, 4, 0, 1],
    answer: "我昨天没去学校。",
    pinyin: "Wǒ zuótiān méi qù xuéxiào.",
    translation: "เมื่อวานฉันไม่ได้ไปโรงเรียน",
    hint: "ประธานก่อนเวลา จากนั้น 没 วางหน้าคำกริยา",
    explanation: "เมื่อต้องการบอกว่าเหตุการณ์ไม่ได้เกิดขึ้นในอดีต ใช้ 没 วางหน้าคำกริยา เช่น 没去",
    grammarFocus: "没 + กริยา"
  },
  {
    id: "sentence-h2-02",
    level: 2,
    title: "เปรียบเทียบด้วย 比",
    tokens: ["高。", "我", "比", "他"],
    answerOrder: [3, 2, 1, 0],
    answer: "他比我高。",
    pinyin: "Tā bǐ wǒ gāo.",
    translation: "เขาสูงกว่าฉัน",
    hint: "จำรูป A + 比 + B + คำคุณศัพท์",
    explanation: "比 ใช้เชื่อมสิ่งที่นำมาเปรียบเทียบกับผู้หรือสิ่งที่เป็นเกณฑ์",
    grammarFocus: "A 比 B + คำคุณศัพท์"
  },
  {
    id: "sentence-h2-03",
    level: 2,
    title: "ลำดับกริยาที่มีจุดประสงค์",
    tokens: ["咖啡。", "我", "一杯", "想", "买"],
    answerOrder: [1, 3, 4, 2, 0],
    answer: "我想买一杯咖啡。",
    pinyin: "Wǒ xiǎng mǎi yì bēi kāfēi.",
    translation: "ฉันอยากซื้อกาแฟหนึ่งแก้ว",
    hint: "想 เป็นคำบอกความต้องการ วางก่อนกริยาหลัก 买",
    explanation: "เมื่อมีคำบอกความต้องการหรือความสามารถ ให้วางไว้หน้ากริยาหลัก",
    grammarFocus: "คำกริยาช่วย + กริยาหลัก"
  },
  {
    id: "sentence-h3-01",
    level: 3,
    title: "เหตุและผล 因为……所以……",
    tokens: ["没去。", "所以", "下雨，", "我", "因为"],
    answerOrder: [4, 2, 1, 3, 0],
    answer: "因为下雨，所以我没去。",
    pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.",
    translation: "เพราะฝนตก ดังนั้นฉันจึงไม่ได้ไป",
    hint: "ส่วนเหตุขึ้นต้นด้วย 因为 และส่วนผลเริ่มด้วย 所以",
    explanation: "เรียงเหตุผลไว้ก่อนด้วย 因为 แล้วตามด้วยผลลัพธ์ด้วย 所以",
    grammarFocus: "因为……所以……"
  },
  {
    id: "sentence-h3-02",
    level: 3,
    title: "ยอมรับความขัดแย้ง 虽然……但是……",
    tokens: ["学习。", "但是", "很累，", "我", "虽然", "还要"],
    answerOrder: [4, 2, 1, 3, 5, 0],
    answer: "虽然很累，但是我还要学习。",
    pinyin: "Suīrán hěn lèi, dànshì wǒ hái yào xuéxí.",
    translation: "แม้จะเหนื่อยมาก แต่ฉันก็ยังต้องเรียน",
    hint: "แม้ว่า... ใช้ 虽然 ส่วน แต่... ใช้ 但是",
    explanation: "ข้อความหลัง 虽然 เป็นข้อเท็จจริงที่ยอมรับ ส่วน 但是 นำเสนอใจความที่ขัดแย้ง",
    grammarFocus: "虽然……但是……"
  },
  {
    id: "sentence-h3-03",
    level: 3,
    title: "ทำสองอย่างพร้อมกัน 一边……一边……",
    tokens: ["做作业。", "一边", "我", "听音乐，", "一边"],
    answerOrder: [2, 1, 3, 4, 0],
    answer: "我一边听音乐，一边做作业。",
    pinyin: "Wǒ yìbiān tīng yīnyuè, yìbiān zuò zuòyè.",
    translation: "ฉันฟังเพลงไปด้วย ทำการบ้านไปด้วย",
    hint: "วาง 一边 ไว้หน้ากริยาทั้งสองส่วน",
    explanation: "一边……一边…… ใช้บอกการกระทำสองอย่างที่เกิดขึ้นพร้อมกัน",
    grammarFocus: "一边……一边……"
  },
  {
    id: "sentence-h4-01",
    level: 4,
    title: "ประโยค把",
    tokens: ["关上。", "门", "请", "把"],
    answerOrder: [2, 3, 1, 0],
    answer: "请把门关上。",
    pinyin: "Qǐng bǎ mén guānshàng.",
    translation: "กรุณาปิดประตู",
    hint: "รูปประโยคคือ ประธาน/คำขอ + 把 + กรรม + กริยา",
    explanation: "把 นำกรรมที่ได้รับผลจากการกระทำมาไว้หน้ากริยา โดยหลังกริยามักมีส่วนบอกผลหรือทิศทาง",
    grammarFocus: "把 + กรรม + กริยา + ผล"
  },
  {
    id: "sentence-h4-02",
    level: 4,
    title: "ประโยค被",
    tokens: ["弟弟", "拿走了。", "我的手机", "被"],
    answerOrder: [2, 3, 0, 1],
    answer: "我的手机被弟弟拿走了。",
    pinyin: "Wǒ de shǒujī bèi dìdi ná zǒu le.",
    translation: "โทรศัพท์ของฉันถูกน้องชายเอาไปแล้ว",
    hint: "สิ่งที่ถูกกระทำขึ้นต้นด้วย 被 แล้วตามด้วยผู้กระทำ",
    explanation: "ประโยค被เน้นผู้หรือสิ่งที่ได้รับผลจากการกระทำ ตามด้วย 被 + ผู้กระทำ + กริยา",
    grammarFocus: "ประโยค被"
  },
  {
    id: "sentence-h5-01",
    level: 5,
    title: "เงื่อนไขที่เพียงพอ 只要……就……",
    tokens: ["进步。", "每天", "就", "练习，", "只要", "会"],
    answerOrder: [4, 1, 3, 2, 5, 0],
    answer: "只要每天练习，就会进步。",
    pinyin: "Zhǐyào měitiān liànxí, jiù huì jìnbù.",
    translation: "ขอเพียงฝึกทุกวัน ก็จะพัฒนาขึ้น",
    hint: "只要 เปิดเงื่อนไข ส่วน 就 เชื่อมไปยังผลที่ตามมา",
    explanation: "只要……就…… หมายถึงเพียงเงื่อนไขแรกเป็นจริง ก็มีผลลัพธ์ตามมา",
    grammarFocus: "只要……就……"
  },
  {
    id: "sentence-h5-02",
    level: 5,
    title: "ไม่ว่าจะ……ก็…… 不管……都……",
    tokens: ["运动。", "他", "不管", "都会", "多忙，"],
    answerOrder: [2, 4, 1, 3, 0],
    answer: "不管多忙，他都会运动。",
    pinyin: "Bùguǎn duō máng, tā dōu huì yùndòng.",
    translation: "ไม่ว่าจะยุ่งแค่ไหน เขาก็ออกกำลังกาย",
    hint: "不管 นำหน้าสถานการณ์ที่หลากหลาย ส่วน 都 นำหน้าผลที่ไม่เปลี่ยน",
    explanation: "不管……都…… ใช้สื่อว่าผลลัพธ์ยังเหมือนเดิม ไม่ว่าเงื่อนไขจะเป็นอย่างไร",
    grammarFocus: "不管……都……"
  },
  {
    id: "sentence-h6-01",
    level: 6,
    title: "เงื่อนไขสำคัญ 一旦……就……",
    tokens: ["不要", "这件事", "轻易改变。", "就", "决定，", "一旦"],
    answerOrder: [1, 5, 4, 3, 0, 2],
    answer: "这件事一旦决定，就不要轻易改变。",
    pinyin: "Zhè jiàn shì yídàn juédìng, jiù búyào qīngyì gǎibiàn.",
    translation: "เมื่อเรื่องนี้ตัดสินใจแล้ว ก็อย่าเปลี่ยนแปลงง่าย ๆ",
    hint: "一旦 นำหน้าเงื่อนไขหรือจุดเปลี่ยน แล้วใช้ 就 นำหน้าผล",
    explanation: "一旦……就…… ใช้เน้นว่าเมื่อเงื่อนไขสำคัญเกิดขึ้น ผลที่ตามมาจะเกิดตามมา",
    grammarFocus: "一旦……就……"
  }
];
