export type Vocabulary = {
  id: number;
  level: number;
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
  examplePinyin: string;
  exampleMeaning: string;
  category: string;
};

export const vocabulary: Vocabulary[] = [
  {
    id: 1,
    level: 1,
    hanzi: "你",
    pinyin: "nǐ",
    meaning: "คุณ, เธอ",
    example: "你好",
    examplePinyin: "nǐ hǎo",
    exampleMeaning: "สวัสดี",
    category: "คำทักทาย",
  },
  {
    id: 2,
    level: 1,
    hanzi: "我",
    pinyin: "wǒ",
    meaning: "ฉัน, ผม",
    example: "我是学生",
    examplePinyin: "wǒ shì xuésheng",
    exampleMeaning: "ฉันเป็นนักเรียน",
    category: "บุคคล",
  },
  {
    id: 3,
    level: 1,
    hanzi: "他",
    pinyin: "tā",
    meaning: "เขา (ผู้ชาย)",
    example: "他是老师",
    examplePinyin: "tā shì lǎoshī",
    exampleMeaning: "เขาเป็นครู",
    category: "บุคคล",
  },
  {
    id: 4,
    level: 1,
    hanzi: "她",
    pinyin: "tā",
    meaning: "เธอ (ผู้หญิง)",
    example: "她很好",
    examplePinyin: "tā hěn hǎo",
    exampleMeaning: "เธอสบายดี",
    category: "บุคคล",
  },
  {
    id: 5,
    level: 1,
    hanzi: "好",
    pinyin: "hǎo",
    meaning: "ดี",
    example: "你好",
    examplePinyin: "nǐ hǎo",
    exampleMeaning: "สวัสดี",
    category: "คำทั่วไป",
  },
  {
    id: 6,
    level: 1,
    hanzi: "是",
    pinyin: "shì",
    meaning: "เป็น, คือ, ใช่",
    example: "我是学生",
    examplePinyin: "wǒ shì xuésheng",
    exampleMeaning: "ฉันเป็นนักเรียน",
    category: "คำทั่วไป",
  },
  {
    id: 7,
    level: 1,
    hanzi: "不",
    pinyin: "bù",
    meaning: "ไม่",
    example: "不是",
    examplePinyin: "bú shì",
    exampleMeaning: "ไม่ใช่",
    category: "คำทั่วไป",
  },
  {
    id: 8,
    level: 1,
    hanzi: "吗",
    pinyin: "ma",
    meaning: "ไหม (คำลงท้ายคำถาม)",
    example: "你好吗？",
    examplePinyin: "nǐ hǎo ma?",
    exampleMeaning: "คุณสบายดีไหม",
    category: "ไวยากรณ์",
  },
  {
    id: 9,
    level: 1,
    hanzi: "呢",
    pinyin: "ne",
    meaning: "ล่ะ, แล้ว...ล่ะ",
    example: "你呢？",
    examplePinyin: "nǐ ne?",
    exampleMeaning: "แล้วคุณล่ะ",
    category: "ไวยากรณ์",
  },
  {
    id: 10,
    level: 1,
    hanzi: "谢谢",
    pinyin: "xièxie",
    meaning: "ขอบคุณ",
    example: "谢谢你",
    examplePinyin: "xièxie nǐ",
    exampleMeaning: "ขอบคุณคุณ",
    category: "คำทักทาย",
  },
];

