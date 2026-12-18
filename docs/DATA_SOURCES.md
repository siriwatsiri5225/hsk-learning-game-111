# Learning data sources and attribution

## HSK 3.0 Level 1 vocabulary

- **Syllabus basis:** 《HSK 考试大纲》 / Syllabus for the Chinese Proficiency Test, published by the Center for Language Education and Cooperation in November 2025. The current HSK 3.0 global launch was announced for 13 December 2026.
- **Official 2025 HSK syllabus (primary curriculum reference):** [HSK Examination Syllabus PDF, vocabulary outline](https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf), published by the Center for Language Education and Cooperation. The Level 1 vocabulary table is numbered 1–300 on printed pages 77–83. The PDF table includes each headword, pinyin, and part of speech (including secondary senses shown in parentheses).\n- **Official exam information:** https://www.chinesetest.cn/
- **Official HSK 3.0 announcement:** https://old.chinesetest.cn/gonewcontent.do?flag=kdnew&id=51336883
- **Source transcription used for the initial dataset:** [itsyujay/hsk3-vocabulary](https://github.com/itsyujay/hsk3-vocabulary), file `dist/levels/hsk3_level_1.json`, version 2026.11.7.
- **Source data license:** CC BY 4.0. The dataset states that its headwords, levels, pinyin, parts of speech and syllabus metadata are transcribed from the 2025 syllabus; its English definitions, sample sentences, example translations and topic tags are original to that dataset.
- **Attribution:** “HSK 3.0 vocabulary data and examples from itsyujay/hsk3-vocabulary, derived from the November 2025 HSK examination syllabus; licensed CC BY 4.0.” Repository: https://github.com/itsyujay/hsk3-vocabulary
- **Local transformation:** IDs are namespaced as 1001–1300 to avoid colliding with the earlier prototype's local progress IDs. Chinese headwords, pinyin, example sentences, example pinyin, topic tags and source IDs are retained. Thai glosses are editorial translations for study support. Thai sample-sentence translations have now been added as AI-authored drafts for all 300 Level 1 entries; they are explicitly marked as unreviewed and require editorial review before formal educational use.

## Accuracy and scope notes

- The current imported file contains 300 HSK 3.0 Level 1 entries, corresponding to the 300 numbered Level 1 rows in the 2025 official syllabus (printed pages 77–83). The official table begins with 爱 / ài and ends with 做饭 / zuòfàn; the local record order follows the numbered source transcription.\n- Headwords and pinyin originate from the syllabus transcription. Part-of-speech abbreviations and secondary senses are now translated into Thai while preserving parenthetical distinctions. The source transcription is still a secondary dataset, so a final line-by-line verification against the official PDF remains part of release QA.
- The HSK source's numbered headwords and pinyin are the curriculum reference. Thai glosses should be reviewed against a Thai-Chinese dictionary and by a qualified Chinese-language reviewer before a formal educational release.
- Generated example translations, additional explanations, stroke-order data, audio licensing, listening items and mock-exam content must each have their own source and QA record.
- Do not label generated practice tests as official HSK exam papers.

## HSK 3.0 Level 2–6 vocabulary

- Additional Level 2–6 records are imported from `itsyujay/hsk3-vocabulary`, dataset version 2026.11.7, under CC BY 4.0. The dataset's README declares permission for reuse in apps with attribution.
- Source files: `dist/levels/hsk3_level_2.json` through `hsk3_level_6.json`; the imported local files are `public/data/hsk2.json` through `hsk6.json`.
- Imported new-entry counts: Level 2 = 200, Level 3 = 500, Level 4 = 1,000, Level 5 = 1,600, Level 6 = 1,800. Including the existing 300 Level 1 records, the six levels contain 5,400 new-entry records.
- Local stable IDs use `1000 + official source number`, preserving the upstream `hsk3-NNNNN` source ID separately.
- The HSK 2 and HSK 3 English source definitions are preserved in `sourceDefinition`; their learner-facing glosses and example translations have draft Thai localization. HSK 4–6 remain English and require Thai localization.
- Before a formal release, cross-check all imported headwords and pinyin against the official November 2025 syllabus. The upstream dataset is a secondary transcription of that syllabus, not the official publisher.

## HSK 1 grammar learning content

- The project includes an initial set of 18 original Thai-language grammar lessons in `src/data/grammar.ts`.
- Their scope is informed by the HSK 2025 syllabus grammar outline (HSK Level 1 section, printed page 383 onward) and publicly listed HSK 1 grammar categories.
- Lesson explanations, Thai translations, examples and quiz questions are newly authored for this app; they are not copied from the third-party TSV dataset.
- This is an introductory subset, not the complete official HSK 1 grammar inventory. Expand and cross-check the complete 70-point Level 1 outline before claiming full grammar coverage.
- Each lesson is checked in CI for a unique ID, pattern, explanation, examples with pinyin and Thai translations, and a four-option quiz with an answer key.


## Thai localization progress — 17 December 2026

- HSK 2 (200 entries): Thai draft glosses and Thai example-sentence translations have been added for all entries.
- These translations are marked `ai-draft-needs-review`; they are working drafts and have **not** been reviewed by a qualified Thai-Chinese language editor. The app must label them as drafts.
- The original English gloss is preserved in `sourceDefinition` for traceability. Source IDs, headwords, pinyin, source levels and example sentences are unchanged.
- HSK 3–6 remain in English with `needs-thai-review` status. Do not describe these levels as Thai-localized until translation and editorial review are complete.
- HSK 1 has Thai glosses and draft Thai translations for all 300 example sentences; the example translations still require qualified editorial review.

## Thai localization progress — HSK 1–3

- HSK 1: all 300 entries have Thai glosses and Thai example-sentence drafts. Example translations carry `exampleTranslationStatus: "ai-draft-needs-review"`.
- HSK 2: all 200 entries have Thai glosses and Thai example-sentence drafts.
- HSK 3: all 500 entries now have Thai draft glosses and Thai example-sentence translations, marked `translationStatus: "ai-draft-needs-review"`.
- HSK 2–3 original English glosses remain preserved in `sourceDefinition`. Chinese headwords, pinyin, source IDs, level assignments and original example sentences were retained.
- All newly authored Thai translations are drafts, not expert-reviewed or certified teaching content. Review grammar, usage, register, alternative senses and example alignment before a formal education release.
- HSK 4–6 (4,400 entries) remain English pending Thai localization. Do not imply that the full HSK 1–6 library is Thai-localized.

## Thai localization progress — HSK 4

- HSK 4: Thai draft glosses and Thai example-sentence translations are now present for entries 1–200 of 1,000.
- Entries 2001–2200 are marked `ai-draft-needs-review`; entries 2201 onward remain in English and marked `needs-thai-review`.
- Do not report HSK 4 as fully localized until all 1,000 entries have draft translations and then complete editorial review.

- HSK 4 progress update: entries 2001–2300 now contain Thai draft glosses and Thai example-sentence translations (300/1,000). Entries 2301–3000 remain English pending Thai localization.

- HSK 4 progress update: entries 2001–2500 now have Thai draft glosses and Thai example-sentence translations (500/1,000). Entries 2501–3000 remain in English pending Thai localization.

- HSK 4 progress update: entries 2001–2550 now have Thai draft glosses and Thai example-sentence translations (550/1,000). Entries 2551–3000 remain in English pending Thai localization.

- HSK 4 progress update: entries 2001–2600 now contain Thai draft glosses and Thai example-sentence translations (600/1,000). Entries 2601–3000 remain in English pending Thai localization.

- HSK 4 progress update: entries 2001–2700 now contain Thai draft glosses and Thai example-sentence translations (700/1,000). Entries 2701–3000 remain in English pending Thai localization.

- HSK 4 progress update: entries 2001–2800 now contain Thai draft glosses and Thai example-sentence translations (800/1,000). Entries 2801–3000 remain in English pending Thai localization.

- HSK 4 progress update: entries 2001–2850 now contain Thai draft glosses and Thai example-sentence translations (850/1,000). Entries 2851–3000 remain in English pending Thai localization.

## HSK 4 Thai localization completed — 17 December 2026

- All 1,000 HSK 4 entries now have Thai draft glosses and Thai example-sentence translations.
- Each HSK 4 record is marked `translationStatus: "ai-draft-needs-review"` and the app labels these as draft translations.
- Original English source definitions remain preserved in `sourceDefinition`. Chinese headwords, pinyin, source IDs, level assignments and original Chinese example sentences are retained.
- HSK 4 Thai content has not yet received qualified editorial review; verify alternative senses, natural Thai phrasing and example alignment before formal educational use.
- HSK 5–6 remain English pending Thai localization.

## HSK 5 Thai localization progress — 17 December 2026

- HSK 5 entries 3001–3300 (300/1,600) now have Thai draft glosses and Thai example-sentence translations.
- These records are marked `translationStatus: "ai-draft-needs-review"`; original English definitions remain in `sourceDefinition`.
- HSK 5 entries 3301 onward and all HSK 6 entries remain English pending Thai localization.
- The first 300 HSK 5 translations are AI-authored drafts and require qualified editorial review before formal educational use.

- HSK 5 progress update: entries 3001–3400 now have Thai draft glosses and Thai example-sentence translations (400/1,600). Entries 3401 onward and HSK 6 remain English pending Thai localization.


## HSK 1 grammar outline

- **Primary curriculum reference:** 《HSK 考试大纲》 / *Syllabus for the Chinese Proficiency Test*, published by the Center for Language Education and Cooperation in November 2025; the document's HSK 一级 grammar table is listed under the HSK 语法大纲 section (printed pages 383–385 in the edition used for this index). Official portal: https://www.chinesetest.cn/syllabus
- **Local organisation:** The app represents the Level 1 table as 70 navigable topic rows grouped into 7 expandable categories. S001–S070 are project-local navigation keys, not official numbering.
- **Editorial boundary:** Thai labels, explanations, examples, pinyin annotations, quiz questions, answer options, feedback, and links to the app's lessons are study aids written for this project. They are not official translations or official sample questions. HSK 2 currently contains 15 starter lessons and is not represented as full syllabus coverage; HSK 3–6 are still in progress.
- **Verification note:** The app's automated check validates lesson records, example fields, four answer choices, category totals, and working lesson IDs. It does not replace review by a qualified Chinese-language instructor or a complete linguistic audit of each explanation.
