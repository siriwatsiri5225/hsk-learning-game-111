export type Vocabulary = {
  id: number;
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
  examplePinyin: string;
  exampleMeaning: string;
  category: string;
  hskLevel: 1;
  partOfSpeech: string;
  audioText: string;
};

export const vocabulary: Vocabulary[] = [
  { id: 1, hanzi: "你", pinyin: "nǐ", meaning: "คุณ, เธอ", example: "你好。", examplePinyin: "Nǐ hǎo.", exampleMeaning: "สวัสดี", category: "บุคคล", hskLevel: 1, partOfSpeech: "สรรพนาม", audioText: "你" },
  { id: 2, hanzi: "我", pinyin: "wǒ", meaning: "ฉัน, ผม", example: "我是学生。", examplePinyin: "Wǒ shì xuésheng.", exampleMeaning: "ฉันเป็นนักเรียน", category: "บุคคล", hskLevel: 1, partOfSpeech: "สรรพนาม", audioText: "我" },
  { id: 3, hanzi: "他", pinyin: "tā", meaning: "เขา (ผู้ชาย)", example: "他是老师。", examplePinyin: "Tā shì lǎoshī.", exampleMeaning: "เขาเป็นครู", category: "บุคคล", hskLevel: 1, partOfSpeech: "สรรพนาม", audioText: "他" },
  { id: 4, hanzi: "她", pinyin: "tā", meaning: "เธอ (ผู้หญิง)", example: "她很好。", examplePinyin: "Tā hěn hǎo.", exampleMeaning: "เธอสบายดี", category: "บุคคล", hskLevel: 1, partOfSpeech: "สรรพนาม", audioText: "她" },
  { id: 5, hanzi: "好", pinyin: "hǎo", meaning: "ดี", example: "你好。", examplePinyin: "Nǐ hǎo.", exampleMeaning: "สวัสดี", category: "ทั่วไป", hskLevel: 1, partOfSpeech: "คำคุณศัพท์", audioText: "好" },
  { id: 6, hanzi: "是", pinyin: "shì", meaning: "เป็น, คือ, ใช่", example: "我是学生。", examplePinyin: "Wǒ shì xuésheng.", exampleMeaning: "ฉันเป็นนักเรียน", category: "ทั่วไป", hskLevel: 1, partOfSpeech: "คำกริยา", audioText: "是" },
  { id: 7, hanzi: "不", pinyin: "bù", meaning: "ไม่", example: "我不是老师。", examplePinyin: "Wǒ bú shì lǎoshī.", exampleMeaning: "ฉันไม่ใช่ครู", category: "ทั่วไป", hskLevel: 1, partOfSpeech: "คำวิเศษณ์", audioText: "不" },
  { id: 8, hanzi: "吗", pinyin: "ma", meaning: "ไหม (คำลงท้ายคำถาม)", example: "你好吗？", examplePinyin: "Nǐ hǎo ma?", exampleMeaning: "คุณสบายดีไหม", category: "ไวยากรณ์", hskLevel: 1, partOfSpeech: "คำช่วย", audioText: "吗" },
  { id: 9, hanzi: "呢", pinyin: "ne", meaning: "ล่ะ, แล้ว...ล่ะ", example: "你呢？", examplePinyin: "Nǐ ne?", exampleMeaning: "แล้วคุณล่ะ", category: "ไวยากรณ์", hskLevel: 1, partOfSpeech: "คำช่วย", audioText: "呢" },
  { id: 10, hanzi: "谢谢", pinyin: "xièxie", meaning: "ขอบคุณ", example: "谢谢你。", examplePinyin: "Xièxie nǐ.", exampleMeaning: "ขอบคุณคุณ", category: "มารยาท", hskLevel: 1, partOfSpeech: "คำกริยา", audioText: "谢谢" },
];