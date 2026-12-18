export type GrammarSyllabusPoint = {
  /** Project-local reference ID; not an official syllabus numbering. */
  id: string;
  title: string;
  category: string;
  lessonId: string;
};

/**
 * HSK 1 grammar outline, reorganised for a simple in-app index.
 * Thai labels and lesson links are editorial study aids, not official translations.
 */
export const hsk1GrammarSyllabus: GrammarSyllabusPoint[] = [
  {
    "id": "S001",
    "title": "คำนำหน้า 小- และ 第-",
    "category": "คำประกอบ",
    "lessonId": "G31"
  },
  {
    "id": "S002",
    "title": "คำต่อท้าย 们 และ 边",
    "category": "คำประกอบ",
    "lessonId": "G32"
  },
  {
    "id": "S003",
    "title": "คำบอกตำแหน่ง 上、下、里、外、前、后",
    "category": "ชนิดคำ",
    "lessonId": "G33"
  },
  {
    "id": "S004",
    "title": "คำกริยาช่วย 会、能",
    "category": "ชนิดคำ",
    "lessonId": "G12"
  },
  {
    "id": "S005",
    "title": "คำแสดงความต้องการ 想、要",
    "category": "ชนิดคำ",
    "lessonId": "G34"
  },
  {
    "id": "S006",
    "title": "คำกริยาช่วย 可以",
    "category": "ชนิดคำ",
    "lessonId": "G35"
  },
  {
    "id": "S007",
    "title": "คำกริยาแยกส่วน",
    "category": "ชนิดคำ",
    "lessonId": "G36"
  },
  {
    "id": "S008",
    "title": "คำถาม 几、多少、哪儿、什么、谁、怎么",
    "category": "ชนิดคำ",
    "lessonId": "G37"
  },
  {
    "id": "S009",
    "title": "คำสรรพนามบุรุษ",
    "category": "ชนิดคำ",
    "lessonId": "G38"
  },
  {
    "id": "S010",
    "title": "คำชี้เฉพาะ 这、那",
    "category": "ชนิดคำ",
    "lessonId": "G39"
  },
  {
    "id": "S011",
    "title": "คำบอกจำนวน 一、二、三…",
    "category": "ชนิดคำ",
    "lessonId": "G27"
  },
  {
    "id": "S012",
    "title": "ลักษณนาม 本、个、家、口、块、件、只、元",
    "category": "ชนิดคำ",
    "lessonId": "G40"
  },
  {
    "id": "S013",
    "title": "ลักษณนาม 杯",
    "category": "ชนิดคำ",
    "lessonId": "G41"
  },
  {
    "id": "S014",
    "title": "คำบอกเวลาและหน่วย 日、号、岁、点、分、年、天",
    "category": "ชนิดคำ",
    "lessonId": "G42"
  },
  {
    "id": "S015",
    "title": "คำวิเศษณ์บอกระดับ 很、太、真、非常",
    "category": "ชนิดคำ",
    "lessonId": "G43"
  },
  {
    "id": "S016",
    "title": "คำวิเศษณ์ 都",
    "category": "ชนิดคำ",
    "lessonId": "G09"
  },
  {
    "id": "S017",
    "title": "คำบอกการดำเนินอยู่ 在、正在",
    "category": "ชนิดคำ",
    "lessonId": "G13"
  },
  {
    "id": "S018",
    "title": "คำวิเศษณ์ 再",
    "category": "ชนิดคำ",
    "lessonId": "G44"
  },
  {
    "id": "S019",
    "title": "คำวิเศษณ์ 还、也",
    "category": "ชนิดคำ",
    "lessonId": "G45"
  },
  {
    "id": "S020",
    "title": "คำปฏิเสธ 不、没(有)、不要",
    "category": "ชนิดคำ",
    "lessonId": "G46"
  },
  {
    "id": "S021",
    "title": "คำบุพบท 在",
    "category": "ชนิดคำ",
    "lessonId": "G18"
  },
  {
    "id": "S022",
    "title": "คำบุพบท 和、对",
    "category": "ชนิดคำ",
    "lessonId": "G47"
  },
  {
    "id": "S023",
    "title": "คำเชื่อม 和",
    "category": "ชนิดคำ",
    "lessonId": "G25"
  },
  {
    "id": "S024",
    "title": "คำช่วย 的",
    "category": "ชนิดคำ",
    "lessonId": "G03"
  },
  {
    "id": "S025",
    "title": "คำช่วย 了",
    "category": "ชนิดคำ",
    "lessonId": "G14"
  },
  {
    "id": "S026",
    "title": "คำช่วยท้ายประโยค 吧、了、吗、呢",
    "category": "ชนิดคำ",
    "lessonId": "G16"
  },
  {
    "id": "S027",
    "title": "คำอุทาน 喂",
    "category": "ชนิดคำ",
    "lessonId": "G48"
  },
  {
    "id": "S028",
    "title": "วลีเชื่อมคำ",
    "category": "วลี",
    "lessonId": "G25"
  },
  {
    "id": "S029",
    "title": "วลีขยายคำนาม",
    "category": "วลี",
    "lessonId": "G51"
  },
  {
    "id": "S030",
    "title": "วลีกริยา-กรรม",
    "category": "วลี",
    "lessonId": "G01"
  },
  {
    "id": "S031",
    "title": "วลีประธาน-ภาคแสดง",
    "category": "วลี",
    "lessonId": "G01"
  },
  {
    "id": "S032",
    "title": "วลีบอกจำนวน",
    "category": "วลี",
    "lessonId": "G40"
  },
  {
    "id": "S033",
    "title": "วลีบุพบท",
    "category": "วลี",
    "lessonId": "G47"
  },
  {
    "id": "S034",
    "title": "วลีบอกตำแหน่ง",
    "category": "วลี",
    "lessonId": "G33"
  },
  {
    "id": "S035",
    "title": "ประธาน",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G50"
  },
  {
    "id": "S036",
    "title": "ภาคแสดงที่เป็นคำนามหรือตัวเลข",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G49"
  },
  {
    "id": "S037",
    "title": "ภาคแสดงที่เป็นกริยาหรือคำคุณศัพท์",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G20"
  },
  {
    "id": "S038",
    "title": "กรรม",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G50"
  },
  {
    "id": "S039",
    "title": "คำขยายคำนาม",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G51"
  },
  {
    "id": "S040",
    "title": "คำขยายกริยา",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G52"
  },
  {
    "id": "S041",
    "title": "ส่วนเสริมบอกจำนวนครั้ง",
    "category": "ส่วนประกอบประโยค",
    "lessonId": "G53"
  },
  {
    "id": "S042",
    "title": "ประโยคกริยาเป็นภาคแสดง",
    "category": "ชนิดของประโยค",
    "lessonId": "G01"
  },
  {
    "id": "S043",
    "title": "ประโยคคำคุณศัพท์เป็นภาคแสดง",
    "category": "ชนิดของประโยค",
    "lessonId": "G20"
  },
  {
    "id": "S044",
    "title": "ประโยคคำนามเป็นภาคแสดง",
    "category": "ชนิดของประโยค",
    "lessonId": "G49"
  },
  {
    "id": "S045",
    "title": "ประโยคที่ละประธาน",
    "category": "ชนิดของประโยค",
    "lessonId": "G54"
  },
  {
    "id": "S046",
    "title": "ประโยคบอกเล่า",
    "category": "ชนิดของประโยค",
    "lessonId": "G55"
  },
  {
    "id": "S047",
    "title": "ประโยคคำถามแบบ 吗",
    "category": "ชนิดของประโยค",
    "lessonId": "G04"
  },
  {
    "id": "S048",
    "title": "ประโยคคำถามด้วยคำถามเฉพาะ",
    "category": "ชนิดของประโยค",
    "lessonId": "G06"
  },
  {
    "id": "S049",
    "title": "ประโยคคำถามแบบ A-not-A",
    "category": "ชนิดของประโยค",
    "lessonId": "G29"
  },
  {
    "id": "S050",
    "title": "ประโยคคำสั่งและคำขอร้อง",
    "category": "ชนิดของประโยค",
    "lessonId": "G56"
  },
  {
    "id": "S051",
    "title": "ประโยคอุทาน",
    "category": "ชนิดของประโยค",
    "lessonId": "G57"
  },
  {
    "id": "S052",
    "title": "ประโยค 是",
    "category": "ชนิดของประโยค",
    "lessonId": "G02"
  },
  {
    "id": "S053",
    "title": "ประโยค 有 เพื่อบอกการมี/ครอบครอง",
    "category": "ชนิดของประโยค",
    "lessonId": "G17"
  },
  {
    "id": "S054",
    "title": "ประโยคบอกตำแหน่งด้วย 是",
    "category": "ชนิดของประโยค",
    "lessonId": "G58"
  },
  {
    "id": "S055",
    "title": "ประโยคบอกการมีอยู่ด้วย 有 และวลีจำนวน",
    "category": "ชนิดของประโยค",
    "lessonId": "G59"
  },
  {
    "id": "S056",
    "title": "ประโยคกริยาต่อเนื่องเพื่อบอกจุดประสงค์",
    "category": "ชนิดของประโยค",
    "lessonId": "G60"
  },
  {
    "id": "S057",
    "title": "ประโยคกริยาต่อเนื่องเพื่อบอกวิธีหรือลำดับ",
    "category": "ชนิดของประโยค",
    "lessonId": "G61"
  },
  {
    "id": "S058",
    "title": "ประโยคกริยาที่มีกรรมสองส่วน",
    "category": "ชนิดของประโยค",
    "lessonId": "G62"
  },
  {
    "id": "S059",
    "title": "ประโยคความรวมที่ไม่ใช้คำเชื่อม",
    "category": "ชนิดของประโยค",
    "lessonId": "G63"
  },
  {
    "id": "S060",
    "title": "ประโยคความรวมที่ใช้ 也",
    "category": "ชนิดของประโยค",
    "lessonId": "G64"
  },
  {
    "id": "S061",
    "title": "ประโยคความรวมที่ใช้ 还",
    "category": "ชนิดของประโยค",
    "lessonId": "G65"
  },
  {
    "id": "S062",
    "title": "了 บอกการกระทำที่เสร็จสิ้น",
    "category": "ลักษณะการกระทำ",
    "lessonId": "G14"
  },
  {
    "id": "S063",
    "title": "了 บอกการเปลี่ยนแปลงของสภาพ",
    "category": "ลักษณะการกระทำ",
    "lessonId": "G15"
  },
  {
    "id": "S064",
    "title": "在、正在 บอกการกระทำที่กำลังดำเนินอยู่",
    "category": "ลักษณะการกระทำ",
    "lessonId": "G13"
  },
  {
    "id": "S065",
    "title": "在/正在 + กริยา + 呢",
    "category": "ลักษณะการกระทำ",
    "lessonId": "G66"
  },
  {
    "id": "S066",
    "title": "呢 ใช้ถามย้อนหรือถามต่อ",
    "category": "ลักษณะการกระทำ",
    "lessonId": "G05"
  },
  {
    "id": "S067",
    "title": "การบอกราคาและจำนวนเงิน",
    "category": "รูปแบบการแสดงความหมายเฉพาะ",
    "lessonId": "G67"
  },
  {
    "id": "S068",
    "title": "การบอกลำดับด้วย 第 + จำนวน",
    "category": "รูปแบบการแสดงความหมายเฉพาะ",
    "lessonId": "G70"
  },
  {
    "id": "S069",
    "title": "การบอกวันที่ 年、月、日/号",
    "category": "รูปแบบการแสดงความหมายเฉพาะ",
    "lessonId": "G68"
  },
  {
    "id": "S070",
    "title": "การบอกเวลาเป็นชั่วโมงและนาที",
    "category": "รูปแบบการแสดงความหมายเฉพาะ",
    "lessonId": "G69"
  }
];
