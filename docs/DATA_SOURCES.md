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

## HSK grammar learning content

- **Primary curriculum reference:** the 2025 《HSK 考试大纲》 / *Syllabus for the Chinese Proficiency Test*, published by the Center for Language Education and Cooperation. Official syllabus portal: https://www.chinesetest.cn/syllabus
- **HSK 1 coverage:** 70 project lessons mapped to 70 navigable topic points in 7 expandable groups. The official Level 1 grammar outline is used as the coverage checklist; S001–S070 are local navigation keys, not official item numbering.
- **HSK 2 coverage:** 76 short lessons mapped to 72 navigable topic points in 7 expandable groups. The official grammar summary database lists Level 2 items in the 49–120 range; the app's H2S001–H2S072 are local navigation keys, not official item numbering. Official summary database: https://admin.chinesetest.cn/newhsk/standardsAction.do?content=&detail=&grammarproject=&leves=&means=getSummaryList&pager.offset=40&type=
- **Additional reference transcription:** the public HSK 3.0 grammar outline in [krmanik/HSK-3.0](https://github.com/krmanik/HSK-3.0/tree/main/New%20HSK%20%282025%29/HSK%20Grammar) was used to cross-check Level 2 subtopics and example categories. It is a third-party transcription, not the official publisher.
- **Editorial boundary:** Thai labels, lesson explanations, examples, pinyin annotations, quiz questions, answer options, feedback, and links to in-app lessons are study aids authored for this project. They are not official translations, official example sentences, or official exam questions.
- **Verification:** CI checks lesson counts and IDs, required fields, two or more examples with pinyin and Thai glosses, four distinct answer choices, category totals, and syllabus links to existing lessons. These checks do not replace linguistic review by a qualified Chinese-language instructor.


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

- HSK 5 progress update: entries 3001–3485 now have Thai draft glosses and Thai example-sentence translations (485/1,600). Entries 3486–4600 remain English pending Thai localization. The new 35 translations are AI-authored study drafts and require qualified editorial review.

- HSK 5 progress update: entries 3001–3520 now have Thai draft glosses and Thai example-sentence translations (520/1,600). Entries 3521–4600 remain English pending Thai localization. These translations are AI-authored study drafts and require qualified editorial review.

- HSK 5 progress update: entries 3001–3555 now have Thai draft glosses and Thai example-sentence translations (555/1,600). Entries 3556–4600 remain English pending Thai localization. This batch contains 35 additional AI-authored study drafts and requires qualified editorial review.

## HSK 6 Thai localization progress — 19 December 2026

- HSK 6 entries 4601–4690 (90/1,800) now have Thai draft glosses and Thai example-sentence translations. Entries 4691 onward remain English pending Thai localization.
- These 90 entries are AI-authored study drafts; retain their review status and complete qualified editorial review before formal educational use.





## HSK 3 grammar learning content

- **Primary curriculum reference:** 《HSK 考试大纲》 / *Syllabus for the Chinese Proficiency Test*, published by the Center for Language Education and Cooperation in November 2025 and effective from July 2026. The HSK Level 3 grammar table is printed on pages 389–391 of the official PDF: https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf
- **Outline transcription used for cross-checking:** [krmanik/HSK-3.0 — New HSK (2025), HSK Grammar, HSK 3](https://github.com/krmanik/HSK-3.0/blob/main/New%20HSK%20%282025%29/HSK%20Grammar/HSK%203.txt). This is a third-party transcription of the official table, not the publisher.
- **Local organisation:** the app maps 96 Level 3 topic points into 7 expandable groups (2 morpheme points, 29 word-class points, 12 phrase points, 10 fixed-pattern points, 11 sentence-component points, 30 sentence-type points, and 2 number-expression points). H3S001–H3S096 are project-local navigation keys, not official numbering.
- **Lesson organisation:** 73 focused lessons are linked to the 96 syllabus points. Closely related subpoints share a compact lesson rather than creating repetitive screens. The player can open any syllabus point directly from the topic map.
- **Editorial boundary:** Thai titles and explanations, patterns, pinyin, learner-facing example translations, quizzes, feedback, and lesson links are original study aids written for this app. They are not official translations, official example-answer keys, or official exam questions.
- **Verification:** CI checks 73 lesson records, required lesson fields, at least two example sentences with pinyin and Thai glosses, four distinct quiz choices, 96 ordered topic IDs, category totals, and valid links from every topic to an existing lesson. This automated validation does not replace professional Chinese-language review of grammar nuance and naturalness.


- HSK 6 progress update: entries 4601–4740 now have Thai draft glosses and Thai example-sentence translations (140/1,800). Entries 4741–6400 remain English pending Thai localization. These translations are AI-authored study drafts and require qualified editorial review.

## Chinese stroke-order and handwriting practice

- **Animation and quiz library:** [Hanzi Writer](https://hanziwriter.org/) is an open-source JavaScript library for character stroke-order animation and interactive handwriting quizzes. Its library code is MIT licensed; project source: https://github.com/chanind/hanzi-writer
- **Stroke-path data:** character paths are loaded at runtime from the [hanzi-writer-data package](https://www.jsdelivr.com/package/npm/hanzi-writer-data). The package documents that this data is derived from the [Make Me a Hanzi project](https://github.com/skishore/makemeahanzi) and carries a separate data license (Arphic Public License; see the package's license file). Do not treat the data license as identical to the Hanzi Writer library's MIT license.
- **Runtime behavior:** the writing lesson loads character stroke paths from jsDelivr when a learner opens a character. Internet access is required; stroke-path files are not bundled for offline use in this release.
- **Learning support:** the lesson shows stroke sequence, individual stroke animations, and a draw-along quiz; it also provides general stroke-order principles, basic stroke-form explanations, memory techniques, and spaced recall suggestions. The app's Thai explanations are original study guidance, not official HSK teaching material.
- **Accuracy note:** stroke order follows the referenced Hanzi Writer data. Stroke-order conventions can contain character-specific exceptions, so the animation for the selected character takes precedence over general mnemonic rules.

- HSK 6 progress update: entries 4741–4790 now have Thai draft glosses and Thai example-sentence translations (190/1,800). Entries 4791–6400 remain English pending Thai localization.


## Handwriting analytics and review queue

- Per-character writing statistics are stored inside the existing `hsk-learning-game-progress` local save. Each Hanzi tracks quiz attempts, completed attempts, total mistakes, mistake counts by stroke number, and the last practice time.
- When a learner makes a mistake, the app records the one-based stroke number reported by the Hanzi Writer quiz. The profile summarizes characters with repeated mistakes and the most frequently missed stroke number for each character.
- Writing practice prioritizes previously flagged vocabulary and words containing characters with unresolved mistakes. Completing a character quiz records a successful attempt; rating the whole word as “ฝึกซ้ำ” or “จำได้แล้ว” updates the existing spaced-review queue.
- The existing Save & Restore backup exports this data automatically because it is part of the progress record. Older saves remain supported; missing handwriting statistics are initialized as an empty object and malformed records are sanitized.
- Statistics are local to the browser and do not sync across devices unless the learner transfers a save backup. They measure Hanzi Writer quiz outcomes, not a professional handwriting or calligraphy quality score.

- HSK 6 progress update: entries 4791–4840 now have Thai draft glosses and Thai example-sentence translations (240/1,800). Entries 4841–6400 remain English pending Thai localization.

## HSK 6 Thai localization update — 20 December 2026

- HSK 6 entries 4601–5240 now have Thai draft glosses and Thai example-sentence translations (640/1,800). The latest batch, entries 5041–5240, adds 200 drafts for vocabulary positions 441–640.
- Entries 5241–6400 (1,160 entries) remain in English and are still marked `needs-thai-review`.
- The new Thai meanings and example translations are AI-authored study drafts marked `translationStatus: "ai-draft-needs-review"`; they are not expert-reviewed. Original Chinese headwords, pinyin, examples, IDs, source definitions, and source metadata are preserved.

- HSK 6 entries 4601–5440 now have Thai draft glosses and Thai example-sentence translations (840/1,800). The latest batch adds entries 5241–5440, vocabulary positions 641–840.
- Entries 5441–6400 (960 entries) remain in English and are marked `needs-thai-review`. The latest batch is AI-authored study material and still requires qualified editorial review.

- HSK 6 entries 4601–5640 now have Thai draft glosses and Thai example-sentence translations (1,040/1,800). The latest batch adds entries 5441–5640, vocabulary positions 841–1,040.
- Entries 5641–6400 (760 entries) remain in English and are marked `needs-thai-review`. The latest Thai translations are AI-authored study drafts and require qualified editorial review. Chinese headwords, pinyin, original examples, IDs, and source metadata remain unchanged.


- HSK 6 entries 4601–5840 now have Thai draft glosses and Thai example-sentence translations (1,240/1,800). The latest batch adds entries 5641–5840, vocabulary positions 1,041–1,240.
- Entries 5841–6400 (560 entries) remain in English and are marked `needs-thai-review`. The new translations are AI-authored study drafts marked `ai-draft-needs-review` and require qualified editorial review. Chinese headwords, pinyin, original examples, IDs, source definitions, and source metadata remain unchanged.


- HSK 6 entries 4601–6040 now have Thai draft glosses and Thai example-sentence translations (1,440/1,800). The latest batch adds entries 5841–6040, vocabulary positions 1,241–1,440.
- Entries 6041–6400 (360 entries) remain in English and are marked `needs-thai-review`. The new translations are AI-authored study drafts marked `ai-draft-needs-review` and require qualified editorial review. Chinese headwords, pinyin, original examples, IDs, source definitions, and source metadata remain unchanged.


- HSK 6 entries 4601–6240 now have Thai draft glosses and Thai example-sentence translations (1,640/1,800). The latest batch adds entries 6041–6240, vocabulary positions 1,441–1,640.
- Entries 6241–6400 (160 entries) remain in English and are marked `needs-thai-review`. The latest Thai meanings and example translations are AI-authored study drafts marked `ai-draft-needs-review` and require qualified editorial review. Chinese headwords, pinyin, original examples, IDs, source definitions, and source metadata remain unchanged.
