# Implementation Status & Release Checklist

อัปเดต: 20 ธันวาคม 2026  
สาขาที่ตรวจและเผยแพร่: `main`

เอกสารนี้แยกสถานะ **มีโค้ดแล้ว**, **ผ่าน CI**, **ผ่านการทดสอบการใช้งานจริง**, และ **พร้อมเผยแพร่** ออกจากกัน เพื่อไม่ให้การ Build ผ่านถูกเข้าใจว่าเป็นการทดสอบครบทุกด้าน

## สถานะระบบ

| ระบบ | สถานะปัจจุบัน | หลักฐาน/ข้อจำกัด |
|---|---|---|
| HSK 1–6 data structure | Implemented · CI validated | 5,400 records: HSK 1 300; HSK 2 200; HSK 3 500; HSK 4 1,000; HSK 5 1,600; HSK 6 1,800. ตรวจจำนวน, ID, ระดับ และ field หลัก |
| Thai localisation | Incomplete · expanded 20 Dec 2026 | Thai draft fields: 3,545/5,400 (HSK 1 300; HSK 2 200; HSK 3 500; HSK 4 1,000; HSK 5 1,305; HSK 6 240). English remains in 1,855 records (HSK 5 295; HSK 6 1,560). All Thai AI drafts still need human review. |
| Vocabulary Studio | Implemented · CI build | เลือกระดับ/หลายระดับ, ค้นหา, ตัวกรอง, เลือกคำ, study sets |
| Situation-based learning | Implemented · data validated | 8 curated scenarios filter the selected HSK 1–6 vocabulary by tags; tested against all 5,400 records |
| Practice: vocabulary | Implemented · CI build | สุ่มจากคลังระดับที่เลือก; คำแปลอังกฤษ/ฉบับร่างมีป้ายกำกับ |
| Practice: listening | Implemented · CI build | ใช้ browser speech synthesis ไม่ใช่เสียงเจ้าของภาษา/ไฟล์เสียงบันทึก |
| Practice: handwriting | Implemented · CI build | canvas คัดตามเงาตัวอย่าง; ประเมินตนเอง; ไม่มีการรู้จำลายมือ/ตรวจลำดับขีด |
| Practice: sentence building | Implemented · CI build | เรียงชิ้นส่วนจากประโยคตัวอย่างจริง; ตรวจคำตอบแบบตรงข้อความ; สถิติแยกทักษะ |
| Skill analytics | Implemented · CI build | เปรียบเทียบข้อมูลฟัง/ไวยากรณ์/เขียน/สร้างประโยค พร้อมปุ่มไปฝึกทักษะที่อ่อนกว่า |
| Grammar | Implemented · HSK 1–6 starter coverage | HSK 1: 70 lessons; HSK 2: 76; HSK 3: 73 focused lessons mapped to 96 syllabus points; HSK 4: 16; HSK 5: 12; HSK 6: 10. Lessons include examples, pinyin, Thai glosses and checks. HSK 4–6 still need substantial expansion; Thai explanations and examples need linguistic review. |
| Spaced repetition | Implemented · logic tests | interval, Again, mastery state, due date |
| Daily/weekly progress | Implemented · logic tests | เป้าหมาย, backlog, rest days, streak |
| Main story | Implemented · content limited | 17 scenes across two chapters; 12 original scenes plus 5 continuation scenes |
| Character routes | Implemented · not E2E verified | มี route records และ persistent progress |
| Character relationships | Implemented · logic validated | player affinity and 10 companion pairs; choice mapping checked |
| Campus simulation | Implemented · not E2E verified | daily visit slots, event log and rewards |
| Save backup/restore | Implemented · validation added | 8 local data stores including campus daily/weekly event history; strict shape checks, legacy 7-store backup compatibility, and best-effort rollback on restore failure |
| Lazy-loaded sections | Implemented · CI build | major pages loaded on demand |
| Cloud account/sync | Not implemented | needs provider choice, credentials, privacy/security review |
| Stroke-order validation and handwriting recognition | Not implemented | Current handwriting practice is self-assessed; automatic recognition needs validated data/model |
| Full audio/music layer | Not implemented | speech synthesis only; no full licensed/original soundtrack |
| Browser E2E and device QA | Pending | CI build does not replace real-browser/mobile testing |
| Deployment status | Production restored · verify every new release | `main` is connected to the Vercel production project and the full-game release has been deployed. Check the exact deployment commit, READY state, HTTP response and runtime errors after every push. |

## CI validation

คำสั่ง `npm run build` เรียก:
1. `validate-vocabulary.mjs`
2. `validate-story.mjs`
3. `validate-learning-logic.mjs`
4. `validate-grammar.mjs`
5. `validate-hsk-levels.mjs`
6. `validate-save-backup.mjs`
7. `validate-learning-paths.mjs`
8. TypeScript `tsc --noEmit`
9. Vite production build

CI ผ่านหมายถึงขั้นตอนเหล่านี้ผ่านสำหรับ Commit ที่ระบุเท่านั้น ไม่ได้ยืนยันการทำงานทุกปุ่มในเบราว์เซอร์

## Release checklist

- [ ] ตรวจศัพท์ 5,400 คำเทียบกับประกาศ HSK 3.0 โดยตรง
- [ ] ตรวจทานคำแปลไทยฉบับร่าง 3,545 รายการโดยผู้ตรวจภาษา
- [ ] แปลไทยและตรวจทานรายการภาษาอังกฤษที่เหลือ 1,855 รายการ
- [ ] ทดสอบเรียน/ทบทวน/กลับมาเรียนต่อหลัง Reload
- [ ] ทดสอบสำรองและกู้คืนเซฟบน Chrome, Firefox และ Safari
- [ ] ทดสอบเรื่องหลัก, ตัวเลือก, คะแนนสัมพันธ์, route completion และการกลับมาเล่นต่อ
- [ ] ทดสอบ responsive จริงบนมือถือและแท็บเล็ต
- [ ] ตรวจ keyboard navigation, focus states, contrast และ reduced motion
- [ ] ตรวจ console/runtime errors และ network failures
- [ ] ยืนยัน Vercel deployment ใช้ Commit เดียวกับ branch release
- [ ] ทดสอบ custom domain และ access protection
- [ ] ตรวจ privacy, attribution และสิทธิ์ของ asset/audio ทั้งหมด

## หลักการอนุมัติรุ่น

ห้ามเรียกว่าพร้อมใช้งานเต็มรูปแบบจนกว่ารายการที่มีผลต่อความถูกต้องของเนื้อหา ความปลอดภัยของเซฟ การเข้าถึง และการทดสอบบนอุปกรณ์จริงจะผ่านหลักฐานที่ระบุได้
