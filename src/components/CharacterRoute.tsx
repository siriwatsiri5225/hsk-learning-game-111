import { useMemo, useRef, useState } from "react";
import AnimePortrait from "./AnimePortrait";
import { ArrowLeft, Check, ChevronRight, Heart, LockKeyhole, Map, Sparkles, Star } from "lucide-react";
import "./CharacterRoute.css";

type CharacterId = "lin" | "meiling" | "yuqi" | "chen" | "kai";
type Choice = { id: string; label: string; reply: string };
type Scene = { title: string; location: string; dialogue: string; choices: Choice[] };
type Route = { id: CharacterId; name: string; role: string; color: string; title: string; summary: string; scenes: Scene[] };
type RouteRecord = { started: boolean; sceneIndex: number; choices: string[]; revealedReply: boolean; completed: boolean };
type RouteSave = Record<string, RouteRecord>;

type Props = {
  relationships: Record<string, number>;
  onBondChange: (characterId: string, amount: number) => void;
  onReward: (exp: number, coins: number) => void;
};

const STORAGE_KEY = "love-language-character-routes-v1";
const defaultRecord = (): RouteRecord => ({ started: false, sceneIndex: 0, choices: [], revealedReply: false, completed: false });

const routes: Route[] = [
  {
    id: "lin", name: "หลิน", role: "THE GENTLE HEART", color: "rose",
    title: "กลีบดอกไม้ในหน้าหนาว", summary: "วันหนึ่งที่ห้องสมุดเงียบ ๆ ทำให้คุณได้เห็นอีกด้านของหลิน",
    scenes: [
      { title: "หนังสือที่ถูกลืม", location: "ห้องสมุดกลาง · 16:20", dialogue: `หลินพบคุณนั่งอยู่คนเดียว เธอวางหนังสือคำศัพท์ลงบนโต๊ะแล้วถามเบา ๆ ว่า วันนี้เหนื่อยหรือเปล่า ฉันเห็นเธออ่านมานานแล้วนะ`,
        choices: [{ id: "honest", label: "บอกตามตรงว่าวันนี้ค่อนข้างเหนื่อย", reply: `หลินพยักหน้าและเลื่อนขนมชิ้นเล็กมาให้ "พักสักหน่อยก็ได้นะ ไม่ต้องเก่งตลอดเวลาก็ได้"` }, { id: "smile", label: "ยิ้มแล้วบอกว่ายังไหว", reply: `เธอยิ้มตอบ แต่ยังคงวางน้ำไว้ข้างมือ "งั้นฉันจะนั่งเป็นเพื่อน เผื่อเธออยากพัก"` }] },
      { title: "คำที่ไม่มีในตำรา", location: "สวนหลังหอสมุด · 17:05", dialogue: `ระหว่างเดินกลับ หลินเล่าให้ฟังว่าเธอมักจดคำศัพท์ที่คนอื่นพูด เพราะบางคำมีความหมายมากกว่าคำแปล เธอถามว่าคุณมีคำแบบนั้นไหม`,
        choices: [{ id: "memory", label: "เล่าคำที่ทำให้นึกถึงบ้าน", reply: `"คำบางคำคงเก็บความทรงจำไว้ด้วยสินะ" หลินพูดพลางเปิดสมุดหน้าใหม่เพื่อจดคำของคุณ` }, { id: "friendship", label: "บอกว่าคำว่า 朋友 สำคัญที่สุดตอนนี้", reply: `หลินยิ้มกว้างขึ้นเล็กน้อย "ฉันดีใจนะที่คำนี้มีความหมายกับเธอ"` }] },
      { title: "คำสัญญาใต้ต้นไม้", location: "ทางเดินริมสวน · 17:40", dialogue: `แสงเย็นลอดผ่านใบไม้ หลินหยุดเดินแล้วถามว่า ถ้าพรุ่งนี้มีวันที่ยากอีก คุณจะกลับมานั่งอ่านหนังสือด้วยกันไหม`,
        choices: [{ id: "promise", label: "สัญญาว่าจะกลับมาแน่นอน", reply: `"ถ้าอย่างนั้น ฉันจะเตรียมหนังสือเล่มใหม่ไว้รอ" เธอตอบด้วยรอยยิ้มที่จริงใจกว่าทุกครั้ง` }, { id: "invite", label: "ชวนหลินเป็นคนเลือกหนังสือเล่มต่อไป", reply: `"ได้สิ ฉันมีเล่มหนึ่งที่อยากให้เธออ่านมานานแล้ว" เธอตอบอย่างเขินอาย` }] },
      { title: "จดหมายที่ยังไม่ได้ส่ง", location: "ห้องอ่านหนังสือ · 18:10", dialogue: `หลินหยิบซองจดหมายสีครีมออกจากสมุด เธอบอกว่าเขียนถึงครอบครัวมาหลายครั้งแล้ว แต่ยังไม่กล้ากดส่ง เพราะกลัวว่าคนที่บ้านจะเป็นห่วงมากเกินไป`,
        choices: [{ id: "encourage", label: "ชวนหลินเล่าความจริงอย่างอ่อนโยน", reply: `"บางทีคนที่บ้านอาจอยากรู้ว่าเธอกำลังพยายามแค่ไหน" หลินอ่านจดหมายอีกครั้ง ก่อนยิ้มและตัดสินใจส่งมันออกไป` }, { id: "write-together", label: "นั่งเขียนจดหมายของตัวเองเป็นเพื่อน", reply: `หลินขยับเก้าอี้มาใกล้ ๆ แล้วเริ่มเขียนไปพร้อมกัน ความเงียบระหว่างคุณทั้งคู่กลับไม่อึดอัดอีกแล้ว` }] },
      { title: "ประโยคที่อยากจำ", location: "สวนหลังหอสมุด · 19:00", dialogue: `หลินถามว่ามีประโยคภาษาจีนประโยคไหนที่คุณอยากจำไว้ตลอดไป เธอบอกว่าอยากมีประโยคหนึ่งที่ทำให้นึกถึงช่วงเวลานี้ทุกครั้งที่ได้ยิน`,
        choices: [{ id: "phrase-home", label: "เลือกประโยค 我在这里有朋友", reply: `"ฉันก็อยากให้เธอจำไว้ว่าที่นี่มีคนรอคุยกับเธอเสมอ" หลินพูดเบา ๆ ก่อนจดประโยคนั้นลงในสมุดของเธอ` }, { id: "phrase-together", label: "ให้หลินเลือกประโยคแทน", reply: `หลินเขียนว่า 慢慢来 แล้วอธิบายว่าไม่ต้องรีบเติบโตในทุกเรื่อง ขอแค่เดินไปด้วยกันก็พอ` }] },
    ],
  },
  {
    id: "meiling", name: "เหม่ยหลิง", role: "THE CLEVER QUEEN", color: "gold",
    title: "เดิมพันของคนไม่ยอมแพ้", summary: "การแข่งขันในคลาสทำให้คุณเข้าใจว่าเบื้องหลังความมั่นใจของเธอมีอะไรซ่อนอยู่",
    scenes: [
      { title: "คะแนนที่ยังไม่พอ", location: "อาคารเรียนเศรษฐศาสตร์ · 15:10", dialogue: `เหม่ยหลิงวางกระดาษคะแนนลงตรงหน้า "ผลสอบรอบนี้ไม่ได้แย่ แต่ฉันคิดว่ายังทำได้ดีกว่านี้" เธอดูจริงจังกว่าปกติ`,
        choices: [{ id: "challenge", label: "ท้าทายให้แข่งกันพัฒนาคะแนนรอบหน้า", reply: `"ตกลง อย่ามาเสียใจทีหลังก็แล้วกัน" เธอยิ้มมุมปากเหมือนได้คู่แข่งที่รอคอย` }, { id: "support", label: "บอกว่าไม่จำเป็นต้องสมบูรณ์แบบทุกครั้ง", reply: `เธอเงียบไปครู่หนึ่งก่อนจะพับกระดาษเก็บ "บางทีนายก็พูดอะไรที่ฟังขึ้นเหมือนกัน"` }] },
      { title: "แผนที่บนโต๊ะ", location: "คาเฟ่คณะ · 16:00", dialogue: `เธอเปิดตารางอ่านหนังสือที่ละเอียดจนแทบไม่มีช่องว่าง ก่อนถามว่าคุณจะช่วยตรวจแผนนี้ได้ไหม`,
        choices: [{ id: "balance", label: "เสนอให้เธอแบ่งเวลาพักด้วย", reply: `"ฉันไม่ค่อยเก่งเรื่องพักจริง ๆ" เธอถอนหายใจแล้วเพิ่มเวลาพักลงในตาราง` }, { id: "focus", label: "ช่วยจัดลำดับหัวข้อที่สำคัญ", reply: `"นี่แหละที่ฉันต้องการ" เธอเลื่อนปากกาให้คุณและเริ่มทำงานต่อทันที` }] },
      { title: "คำชมที่ไม่ยอมพูด", location: "ระเบียงอาคารเรียน · 18:15", dialogue: `ก่อนแยกกัน เหม่ยหลิงหันกลับมา "วันนี้นายช่วยได้มาก... แต่ก็อย่าเพิ่งคิดว่าฉันชมบ่อย ๆ ล่ะ"`,
        choices: [{ id: "tease", label: "แซวว่าเมื่อกี้เธอชมฉันใช่ไหม", reply: `"อย่าทำให้ฉันเปลี่ยนใจนะ!" เธอหันหน้าหนี แต่รอยยิ้มยังไม่หายไป` }, { id: "thanks", label: "ขอบคุณที่ไว้ใจให้ช่วย", reply: `"ก็เพราะนายรับผิดชอบได้ต่างหาก" เธอตอบด้วยน้ำเสียงอ่อนลง` }] },
      { title: "เงื่อนไขของชัยชนะ", location: "ห้องประชุมคณะ · 16:30", dialogue: `เหม่ยหลิงได้รับข้อเสนอให้ลงแข่งขันตอบปัญหาภาษาจีน เธออยากชนะ แต่ก็ไม่แน่ใจว่าจะรับมือกับแรงกดดันได้หรือไม่`,
        choices: [{ id: "team", label: "เสนอตัวเป็นคู่ซ้อมให้เธอ", reply: `"อย่าคิดว่าฉันจะออมมือให้นะ" เธอเปิดชุดคำถามยากที่สุดขึ้นมา แต่ครั้งนี้ยอมให้คุณช่วยวางแผนด้วย` }, { id: "rest", label: "เตือนให้เธอเลือกสิ่งที่สำคัญจริง ๆ", reply: `เธอเงียบไป ก่อนยอมรับว่าบางครั้งก็ลืมไปว่าการเรียนรู้สำคัญกว่าการเอาชนะคนอื่น` }] },
      { title: "ช่องว่างในตาราง", location: "คาเฟ่คณะ · 19:10", dialogue: `หลังซ้อมเสร็จ เหม่ยหลิงเปิดตารางอ่านหนังสือให้ดูอีกครั้ง คราวนี้มีช่องว่างหนึ่งชั่วโมงที่เธอเขียนไว้ว่า "เวลาของตัวเอง"`,
        choices: [{ id: "coffee", label: "ชวนเธอพักดื่มชาด้วยกัน", reply: `"แค่หนึ่งชั่วโมงเท่านั้นนะ" เธอพูด แต่ก็วางสมุดลงและยอมคุยเรื่องอื่นที่ไม่ใช่คะแนนสอบ` }, { id: "plan", label: "ถามว่าเธออยากใช้เวลานั้นทำอะไร", reply: `เหม่ยหลิงยอมรับว่าอยากลองวาดภาพอีกครั้ง และบอกว่าจะให้คุณเป็นคนแรกที่ได้เห็นผลงาน` }] },
    ],
  },
  {
    id: "yuqi", name: "อวี้ฉี", role: "THE SUNSHINE", color: "mint",
    title: "วันที่เมืองทั้งเมืองยิ้ม", summary: "การออกไปสำรวจเมืองกับอวี้ฉีทำให้วันธรรมดากลายเป็นการผจญภัย",
    scenes: [
      { title: "คำชวนกะทันหัน", location: "หน้าอาคารกิจกรรม · 11:30", dialogue: `อวี้ฉีโบกมือพร้อมแผนที่ในโทรศัพท์ "วันนี้ว่างไหม! ฉันเจอร้านอาหารที่อยากลอง แล้วก็มีมุมถ่ายรูปสวยมากด้วย!"`,
        choices: [{ id: "food", label: "ตอบตกลงแล้วถามว่าร้านอยู่ไหน", reply: `"เย้! ตามฉันมาเลย รับรองว่าอร่อยแน่" เธอเดินนำไปอย่างร่าเริง` }, { id: "camera", label: "ขอดูรูปมุมถ่ายรูปก่อน", reply: `"ฉันรู้อยู่แล้วว่านายต้องชอบ!" เธอเปิดอัลบั้มรูปพร้อมเล่าเรื่องทุกภาพ` }] },
      { title: "เมนูจานพิเศษ", location: "ถนนอาหาร · 12:15", dialogue: `อวี้ฉีสั่งอาหารหลายอย่างจนโต๊ะเต็ม เธอหัวเราะแล้วถามว่าคุณอยากลองจานไหนก่อน`,
        choices: [{ id: "share", label: "เสนอให้แบ่งกันชิมทุกจาน", reply: `"ความคิดดีมาก! แบบนี้จะได้ลองครบทุกอย่าง" เธอแบ่งอาหารอย่างตั้งใจ` }, { id: "recommend", label: "ให้อวี้ฉีเลือกเมนูที่ชอบที่สุด", reply: `"งั้นต้องจานนี้เลย!" เธอเลื่อนจานโปรดมาให้พร้อมรอยยิ้ม` }] },
      { title: "ภาพถ่ายที่เก็บไว้", location: "ริมทะเลสาบมหาวิทยาลัย · 16:45", dialogue: `ก่อนกลับ อวี้ฉีส่งรูปที่ถ่ายไว้ให้คุณ เป็นภาพที่ทั้งคู่กำลังหัวเราะโดยไม่รู้ตัว เธอถามว่าขอเก็บรูปนี้ไว้ได้ไหม`,
        choices: [{ id: "yes", label: "บอกว่าเก็บไว้เป็นความทรงจำได้เลย", reply: `"งั้นฉันจะตั้งเป็นรูปโปรดของวันนี้!" เธอบันทึกภาพด้วยสีหน้ามีความสุข` }, { id: "photo", label: "ขอถ่ายรูปคู่เพิ่มอีกหนึ่งรูป", reply: `"ได้สิ! คราวนี้ฉันจะนับหนึ่งถึงสามนะ หนึ่ง... สอง..." เสียงหัวเราะดังขึ้นอีกครั้ง` }] },
      { title: "แสงไฟในตลาดกลางคืน", location: "ตลาดกลางคืนซินเจิ้ง · 19:20", dialogue: `อวี้ฉีพาคุณออกจากมหาวิทยาลัยเพื่อเดินตลาดกลางคืน เธออยากให้ลองสั่งอาหารด้วยภาษาจีนด้วยตัวเอง โดยจะไม่ช่วยจนกว่าคุณจะลองพูดก่อน`,
        choices: [{ id: "order", label: "ลองสั่งอาหารด้วยประโยคภาษาจีน", reply: `แม้จะออกเสียงผิดเล็กน้อย แต่คนขายก็เข้าใจ อวี้ฉีปรบมือให้เหมือนคุณเพิ่งชนะการแข่งขันครั้งใหญ่` }, { id: "ask-phrase", label: "ขอให้อวี้ฉีสอนประโยคก่อน", reply: `เธอเขียนประโยคสั้น ๆ ให้ฝึกพูดสองรอบ แล้วบอกว่าครั้งหน้าจะให้คุณเป็นคนสั่งทั้งหมด` }] },
      { title: "รูปถ่ายใบสุดท้าย", location: "ริมแม่น้ำ · 20:15", dialogue: `ก่อนกลับ อวี้ฉีหยุดถ่ายภาพแสงไฟสะท้อนผิวน้ำ เธอถามว่าถ้าในอนาคตต้องย้ายไปฝึกงานคนละเมือง คุณจะยังอยากเก็บความทรงจำวันนี้ไว้ไหม`,
        choices: [{ id: "keep-photo", label: "บอกว่าจะเก็บรูปนี้ไว้เสมอ", reply: `อวี้ฉีส่งรูปให้คุณและตั้งชื่ออัลบั้มว่า "วันที่เราออกไปหลงทางด้วยกัน"` }, { id: "future-trip", label: "สัญญาว่าจะออกเดินทางด้วยกันอีก", reply: `เธอยิ้มกว้างแล้วเปิดแผนที่เมืองอื่นให้ดูทันที เหมือนเริ่มวางแผนทริปครั้งต่อไปแล้ว` }] },
    ],
  },
  {
    id: "chen", name: "เฉิน", role: "THE QUIET MIND", color: "blue",
    title: "รหัสลับในห้องสมุด", summary: "เบาะแสในหนังสือเก่าพาคุณไปพบความลับที่เฉินเก็บไว้",
    scenes: [
      { title: "บันทึกที่ไม่มีชื่อ", location: "ห้องสมุดชั้นสาม · 20:05", dialogue: `เฉินเรียกคุณมาดูสัญลักษณ์บนหน้าหนังสือเก่า "ฉันเจอมันซ้ำเป็นครั้งที่สามแล้ว นายคิดว่ามันเป็นรหัสหรือแค่ลายตกแต่ง?"`,
        choices: [{ id: "decode", label: "ลองเทียบสัญลักษณ์กับตัวอักษรจีน", reply: `"น่าสนใจ... วิธีนี้อาจช่วยลดตัวเลือกได้" เฉินเปิดสมุดบันทึกอีกหน้า` }, { id: "trace", label: "ถามว่าเขาพบหนังสือเล่มนี้ได้อย่างไร", reply: `"เรื่องนั้นซับซ้อนกว่าเล็กน้อย" เขาตอบ ก่อนยอมเล่าถึงคืนที่พบมันครั้งแรก` }] },
      { title: "เสียงในทางเดิน", location: "ชั้นหนังสือเก่า · 20:40", dialogue: `ไฟในทางเดินกะพริบเพียงครั้งเดียว เฉินเก็บหนังสือเข้ากระเป๋าแล้วถามว่าคุณอยากกลับเลยหรือช่วยตรวจชั้นหนังสือต่อ`,
        choices: [{ id: "stay", label: "อยู่ช่วยตรวจต่ออีกสักหน่อย", reply: `"ฉันคิดว่านายจะเลือกแบบนั้น" เขายื่นไฟฉายให้และเดินไปยังชั้นถัดไป` }, { id: "safe", label: "ชวนเขากลับไปตรวจในวันพรุ่งนี้", reply: `"มีเหตุผล" เฉินพยักหน้าและถ่ายภาพตำแหน่งหนังสือไว้ก่อนปิดไฟ` }] },
      { title: "ความลับที่แบ่งปัน", location: "หน้าห้องสมุด · 21:10", dialogue: `เฉินส่งกระดาษแผ่นเล็กให้คุณ มีข้อความหนึ่งบรรทัดที่เขาถอดได้สำเร็จ "ฉันอยากให้นายเป็นคนแรกที่อ่านมัน"`,
        choices: [{ id: "read", label: "รับกระดาษและอ่านไปพร้อมกัน", reply: `"จากนี้คงมีเรื่องให้ค้นหาอีกเยอะ" เฉินพูดสั้น ๆ แต่ครั้งนี้เขายิ้มให้คุณ` }, { id: "trust", label: "บอกว่าขอบคุณที่ไว้ใจ", reply: `"ฉันไม่ได้ไว้ใจคนง่าย ๆ หรอก" เขาเก็บสมุดแล้วเดินกลับไปพร้อมคุณ` }] },
      { title: "แฟ้มที่ถูกย้าย", location: "ห้องเก็บเอกสาร · 20:25", dialogue: `เฉินพบว่าแฟ้มทะเบียนของนักศึกษาทุนรุ่นก่อนถูกย้ายไปยังห้องเก็บเอกสารอีกอาคารหนึ่ง เขาสงสัยว่ามีใครบางคนจงใจซ่อนข้อมูล`,
        choices: [{ id: "check-log", label: "ตรวจบันทึกการยืมเอกสารก่อน", reply: `รายการยืมหนังสือแสดงชื่อผู้ใช้ที่ถูกปิดทับ แต่เวลาในบันทึกตรงกับคืนที่เฉินพบหนังสือปริศนา` }, { id: "ask-librarian", label: "ขออนุญาตเจ้าหน้าที่ก่อนเข้าห้องเก็บเอกสาร", reply: `เจ้าหน้าที่จำหนังสือเล่มนั้นได้และบอกว่ามีคนขอค้นหาเนื้อหาเดียวกันเมื่อหลายปีก่อน` }] },
      { title: "คำตอบที่ยังไม่สมบูรณ์", location: "ห้องสมุดชั้นสาม · 21:00", dialogue: `เฉินยอมเล่าว่าเขาเริ่มค้นหาความจริงนี้เพราะมีคนในครอบครัวเคยเป็นนักศึกษาที่นี่ เขาไม่แน่ใจว่าความลับในหนังสือเกี่ยวข้องกับคนคนนั้นหรือไม่`,
        choices: [{ id: "continue", label: "บอกว่าจะช่วยค้นหาต่อโดยไม่เร่งคำตอบ", reply: `"ขอบใจ" เฉินพูดสั้น ๆ ก่อนยื่นสมุดบันทึกให้คุณเก็บสำเนาไว้เป็นครั้งแรก` }, { id: "ask-family", label: "ถามว่าเขาพร้อมจะเล่าเรื่องครอบครัวหรือยัง", reply: `เฉินยังไม่ตอบทันที แต่บอกว่าหากถึงเวลาที่เหมาะสม เขาจะเล่าทุกอย่างให้ฟังเอง` }] },
    ],
  },
  {
    id: "kai", name: "ไค", role: "THE LITTLE DEVIL", color: "violet",
    title: "ทางลัดที่ไม่มีบนแผนที่", summary: "ไคพาคุณออกนอกเส้นทางเดิม และเผยเหตุผลที่เขารู้จักมหาวิทยาลัยมากเกินไป",
    scenes: [
      { title: "คำท้าที่ทางแยก", location: "ลานน้ำพุ · 17:20", dialogue: `ไคยืนยิ้มอยู่ตรงทางแยก "กล้าไปทางที่ไม่มีในแผนที่ไหม? ไม่ต้องห่วง ฉันไม่พานายหลงหรอก... มั้ง"`,
        choices: [{ id: "follow", label: "เดินตามไคไปอย่างไม่ลังเล", reply: `"โอ้ เชื่อใจกันขนาดนี้เลยเหรอ" เขาหัวเราะแล้วเริ่มเดินนำ` }, { id: "question", label: "ถามก่อนว่าปลายทางคืออะไร", reply: `"ถ้าบอกก่อนก็หมดสนุกสิ" ไคยื่นมือมาให้แล้วชี้ไปยังทางเดินแคบ ๆ` }] },
      { title: "ภาพบนกำแพง", location: "อาคารเก่าด้านตะวันตก · 17:55", dialogue: `บนกำแพงมีภาพวาดเก่าที่ถูกซ่อนหลังเถาวัลย์ ไคมองมันเงียบ ๆ อยู่ครู่หนึ่ง ก่อนพูดว่าเขาเคยมาที่นี่เมื่อนานมาแล้ว`,
        choices: [{ id: "listen", label: "ถามว่าเขามีความทรงจำอะไรกับที่นี่", reply: `"ไว้วันหลังฉันจะเล่าให้ฟัง" เขาตอบโดยไม่หลบสายตาเหมือนทุกครั้ง` }, { id: "joke", label: "แซวว่าเขาเป็นเจ้าของความลับทั้งมหาวิทยาลัย", reply: `"เกือบถูกแล้วล่ะ" ไคยิ้ม แต่คราวนี้แววตาจริงจังกว่ามุกของเขา` }] },
      { title: "แสงไฟเหนือสะพาน", location: "สะพานข้ามคลอง · 18:30", dialogue: `ไฟบนสะพานเริ่มสว่าง ไคหยุดแล้วบอกว่าเขาไม่ได้พาใครมาที่นี่บ่อยนัก "บางที่ก็อยากเก็บไว้ให้คนพิเศษเห็นเท่านั้น"`,
        choices: [{ id: "special", label: "ถามว่าเราเป็นคนพิเศษหรือเปล่า", reply: `"อย่าเพิ่งได้ใจสิ" เขาหัวเราะเบา ๆ ก่อนเดินช้าลงเพื่อให้คุณเดินข้างกัน` }, { id: "memory", label: "ขอบคุณที่พามาเห็นสถานที่นี้", reply: `"คราวหน้าฉันจะพาไปอีกที่" ไคตอบพลางยื่นแผนที่พับใบเล็กให้คุณ` }] },
      { title: "ประตูที่ถูกล็อก", location: "อาคารเก่าด้านตะวันตก · 18:05", dialogue: `ไคหยุดที่ประตูเหล็กเก่าซึ่งมีตราสัญลักษณ์เดียวกับในข้อความปริศนา เขาบอกว่าเคยเห็นประตูนี้เปิดอยู่ในคืนที่เขาย้ายเข้ามา`,
        choices: [{ id: "find-key", label: "ถามว่าเขาเก็บกุญแจไว้หรือไม่", reply: `ไคยิ้มแล้วหยิบพวงกุญแจเก่าออกมา แต่เลือกยังไม่ไขประตู เขาบอกว่าต้องรู้ก่อนว่าข้างในมีอะไร` }, { id: "wait", label: "ชวนกลับไปหาข้อมูลก่อน", reply: `"รอบคอบกว่าที่คิดนะ" ไคหัวเราะและยอมถอย เขาเก็บตำแหน่งประตูไว้ในแผนที่ส่วนตัว` }] },
      { title: "ข้อตกลงของคนเก็บความลับ", location: "สะพานข้ามคลอง · 19:00", dialogue: `ไคยอมรับว่าเขารู้จักคนที่เกี่ยวข้องกับทุนการศึกษาของคุณ แต่ขอให้คุณสัญญาว่าจะไม่ตามเรื่องนี้คนเดียว เขาไม่อยากให้ใครต้องรับความเสี่ยงโดยลำพัง`,
        choices: [{ id: "promise", label: "ตกลงว่าจะสืบเรื่องนี้ไปด้วยกัน", reply: `ไคยื่นแผนที่อีกครึ่งหนึ่งให้คุณ "งั้นคราวหน้าฉันจะเล่าเรื่องที่ยังไม่เคยบอกใคร"` }, { id: "team-secret", label: "ชวนให้ทุกคนร่วมกันหาคำตอบ", reply: `ไคพยักหน้าและบอกว่าเรื่องนี้อาจเกี่ยวข้องกับเพื่อนคนอื่นมากกว่าที่คิด` }] },
    ],
  },
];

function loadRoutes(): RouteSave {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as RouteSave;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const clean: RouteSave = {};
    for (const route of routes) {
      const value = parsed[route.id];
      if (!value || typeof value !== "object") continue;
      const sceneIndex = Number.isInteger(value.sceneIndex) ? Math.max(0, Math.min(route.scenes.length - 1, value.sceneIndex)) : 0;
      clean[route.id] = {
        started: value.started === true,
        sceneIndex,
        choices: Array.isArray(value.choices) ? value.choices.filter((choice): choice is string => typeof choice === "string").slice(0, route.scenes.length) : [],
        revealedReply: value.revealedReply === true,
        completed: value.completed === true,
      };
    }
    return clean;
  } catch {
    return {};
  }
}

function saveRoutes(save: RouteSave) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch { /* Route progress stays usable during this session. */ }
}

export default function CharacterRoute({ relationships, onBondChange, onReward }: Props) {
  const [saved, setSaved] = useState<RouteSave>(loadRoutes);
  const [selectedId, setSelectedId] = useState<CharacterId | null>(null);
  const completionLock = useRef(new Set<CharacterId>());
  const selected = routes.find((route) => route.id === selectedId) ?? null;
  const record = selected ? saved[selected.id] ?? defaultRecord() : null;
  const relationship = selected ? Math.max(0, Math.min(10, relationships[selected.id] ?? 0)) : 0;
  const currentScene = selected && record ? selected.scenes[record.sceneIndex] : null;
  const selectedChoiceId = record?.choices[record.sceneIndex];
  const selectedChoice = currentScene?.choices.find((choice) => choice.id === selectedChoiceId);
  const unlockedCount = routes.filter((route) => (relationships[route.id] ?? 0) >= 3).length;
  const totalCompleted = routes.filter((route) => saved[route.id]?.completed).length;
  const routeCards = useMemo(() => routes.map((route) => ({
    ...route,
    affinity: Math.max(0, Math.min(10, relationships[route.id] ?? 0)),
    record: saved[route.id] ?? defaultRecord(),
  })), [relationships, saved]);

  function updateRecord(characterId: CharacterId, next: RouteRecord) {
    const updated = { ...saved, [characterId]: next };
    setSaved(updated);
    saveRoutes(updated);
  }

  function startRoute() {
    if (!selected || !record || relationship < 3 || record.completed || record.started) return;
    updateRecord(selected.id, { ...record, started: true });
  }

  function choose(choice: Choice) {
    if (!selected || !record || record.revealedReply || record.completed) return;
    const choices = [...record.choices];
    choices[record.sceneIndex] = choice.id;
    updateRecord(selected.id, { ...record, choices, revealedReply: true });
    onBondChange(selected.id, 1);
  }

  function continueRoute() {
    if (!selected || !record || !record.revealedReply) return;
    if (record.sceneIndex < selected.scenes.length - 1) {
      updateRecord(selected.id, { ...record, sceneIndex: record.sceneIndex + 1, revealedReply: false });
      return;
    }
    if (record.completed || completionLock.current.has(selected.id)) return;
    completionLock.current.add(selected.id);
    updateRecord(selected.id, { ...record, completed: true });
    onBondChange(selected.id, 1);
    onReward(80, 60);
  }

  return (
    <section className="character-route">
      <div className="character-route-header">
        <div><div className="section-kicker">PERSONAL STORYLINES</div><h2>เส้นทางเรื่องราวของตัวละคร</h2><p>แต่ละคนมีเรื่องราวของตัวเอง ปลดล็อกเมื่อความสัมพันธ์ถึงระดับ 3</p></div>
        <div className="character-route-stats"><span><b>{unlockedCount}/5</b> เปิดเส้นทาง</span><span><b>{totalCompleted}/5</b> จบบท</span></div>
      </div>

      {selected ? (
        <div className="character-route-play">
          <button className="character-route-back" onClick={() => setSelectedId(null)}><ArrowLeft size={15} /> กลับไปเลือกตัวละคร</button>
          <div className={"character-route-banner route-" + selected.color}>
            <div className="character-route-banner-art"><AnimePortrait className="character-route-banner-portrait" characterId={selected.id as "lin"|"meiling"|"yuqi"|"chen"|"kai"} alt={selected.name}/></div>
            <div className="character-route-banner-copy"><small>{selected.role} · PERSONAL ROUTE</small><h3>{selected.title}</h3><p>{selected.summary}</p><span><Heart size={13} /> ความสัมพันธ์ {relationship}/10</span></div>
          </div>
          {record?.completed ? (
            <div className="character-route-complete"><span><Check size={22} /></span><div className="section-kicker">ROUTE COMPLETE</div><h3>เรื่องราวของ{selected.name}จบลงอย่างสวยงาม</h3><p>ทุกการตัดสินใจของคุณกลายเป็นความทรงจำที่ทั้งคู่จะเก็บไว้</p><div className="character-route-reward"><Sparkles size={15} /> รับไปแล้ว +80 EXP · +60 เหรียญ</div><button onClick={() => setSelectedId(null)}>กลับไปดูเส้นทางอื่น</button></div>
          ) : !record?.started ? (
            <div className="character-route-start"><Map size={22} /><b>พร้อมเริ่มต้นเรื่องราวหรือยัง?</b><p>เส้นทางนี้มี 3 เหตุการณ์ คุณสามารถออกจากหน้าแล้วกลับมาเล่นต่อได้ ความคืบหน้าจะถูกบันทึกไว้ในอุปกรณ์นี้</p><button disabled={relationship < 3} onClick={startRoute}>เริ่มเส้นทาง <ChevronRight size={15} /></button></div>
          ) : currentScene ? (
            <div className="character-route-scene">
              <div className="character-route-scene-meta"><span>CHAPTER {record.sceneIndex + 1} / {selected.scenes.length}</span><span>{currentScene.location}</span></div>
              <div className="character-route-scene-progress"><i style={{ width: ((record.sceneIndex + 1) / selected.scenes.length * 100) + "%" }} /></div>
              <div className="character-route-dialogue"><div className="section-kicker">{selected.name} · {currentScene.title}</div><p>{currentScene.dialogue}</p></div>
              {selectedChoice ? (
                <div className="character-route-reply"><b>คำตอบของคุณ</b><p>{selectedChoice.reply}</p><button onClick={continueRoute}>{record.sceneIndex === selected.scenes.length - 1 ? "จบเส้นทาง" : "เหตุการณ์ถัดไป"} <ChevronRight size={15} /></button></div>
              ) : (
                <div className="character-route-choices"><b>คุณจะเลือกอย่างไร?</b>{currentScene.choices.map((choice, index) => <button key={choice.id} onClick={() => choose(choice)}><span>0{index + 1}</span><b>{choice.label}</b><ChevronRight size={15} /></button>)}</div>
              )}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="character-route-grid">
          {routeCards.map((route) => {
            const unlocked = route.affinity >= 3;
            return (
              <article className={"character-route-card route-" + route.color + (unlocked ? "" : " locked")} key={route.id}>
                <div className="character-route-card-art"><AnimePortrait className="character-route-card-portrait" characterId={route.id as "lin"|"meiling"|"yuqi"|"chen"|"kai"} alt={route.name}/><span>{unlocked ? (route.record.completed ? "COMPLETED" : route.record.started ? "IN PROGRESS" : "UNLOCKED") : <><LockKeyhole size={12} /> LOCKED</>}</span></div>
                <div className="character-route-card-copy"><small>{route.role}</small><h3>{route.name}</h3><b>{route.title}</b><div className="character-route-affinity"><span>ความสัมพันธ์</span><strong>{route.affinity}/10</strong></div><div className="character-route-meter"><i style={{ width: route.affinity * 10 + "%" }} /></div><p>{unlocked ? route.summary : "เพิ่มความสัมพันธ์อีก " + (3 - route.affinity) + " ระดับเพื่อปลดล็อกเรื่องราว"}</p><button disabled={!unlocked} onClick={() => setSelectedId(route.id)}>{route.record.completed ? "ดูความทรงจำอีกครั้ง" : route.record.started ? "เล่นต่อ" : "เปิดเส้นทาง"} <ChevronRight size={14} /></button></div>
              </article>
            );
          })}
        </div>
      )}
      <p className="character-route-footnote"><Star size={13} /> เลือกบทสนทนาที่แตกต่างกันได้ แต่ละเหตุการณ์จะเพิ่มความสัมพันธ์ 1 คะแนน และเมื่อจบเส้นทางจะได้รับ 80 EXP + 60 เหรียญ</p>
    </section>
  );
}
