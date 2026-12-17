# Product Redesign Requirements — Vocabulary & Visual Novel
Updated: 2026-12-17
Target branch: feature/love-language-academy

This document records the revised acceptance criteria for the next product rebuild. The current screen is a development prototype, not the quality bar for release.

## 1. HSK 3.0 vocabulary coverage (levels 1–6)

The vocabulary product must contain the complete HSK 3.0 syllabus vocabulary for levels 1–6, with every entry assigned to the level where it is first introduced.

Expected new-entry counts:
- HSK 1: 300 (cumulative 300)
- HSK 2: 200 (cumulative 500)
- HSK 3: 500 (cumulative 1,000)
- HSK 4: 1,000 (cumulative 2,000)
- HSK 5: 1,600 (cumulative 3,600)
- HSK 6: 1,800 (cumulative 5,400)

The UI must distinguish two different views:
- **New words in this level**: only words first introduced at the selected level.
- **Cumulative through this level**: all words from lower levels plus the selected level.

Never label a cumulative list as the number of new words for that level.

### Level selection behavior
- Provide clear HSK 1–6 level controls.
- Users can select one or multiple levels.
- If no level is selected, do not silently show an arbitrary level; show a helpful empty state asking the user to choose levels.
- When levels are selected, only eligible words from those levels appear.
- Show counts per level and the combined result count.

### Build a personal study set
Users must be able to:
- Choose the target number of words (presets such as 10, 20, 30, 50, 100, all, plus a custom amount).
- Select exact individual words, not only random words.
- Select all / clear selection / add selected words to a named study set.
- Filter the word pool by HSK level, topic/category, part of speech, review status and search.
- Save study sets locally so they persist after reloading the same browser.

### Vocabulary library and word detail
Do not render the dictionary as an undifferentiated, hard-to-scan list. Organize it with:
- HSK level sections and clear level badges.
- Topic/category grouping with Thai labels.
- Part-of-speech labels in Thai.
- Consistent rows/cards showing Hanzi, Pinyin, Thai meaning, level, word type and learning status.
- A readable detail view with examples, Pinyin, Thai sentence translation, audio playback and review actions.
- Search across Hanzi, Pinyin, Thai/English meaning and examples.
- Explicitly identify missing/unreviewed translations; do not present English meanings as Thai.

### Data integrity and localisation
- Preserve source IDs and unique stable application IDs.
- Validate exact per-level counts, unique IDs, non-empty Hanzi/Pinyin, and correct level assignment.
- Keep provenance and CC BY 4.0 attribution for the existing upstream dataset where used.
- The November 2025 HSK syllabus is the curriculum reference. Cross-check the final imported list against the syllabus before claiming it is officially verified.
- Thai meanings and example translations are separate localisation work. They must be reviewed; do not fabricate Thai definitions to fill empty fields.

## 2. Character profiles and visual-novel quality

The current letter/initial cards and basic profile modal do not meet the intended Visual Novel presentation. Rebuild this area as a character-driven game experience.

### Character roster
- Show all five companions as distinct characters in the same universe.
- Use proper character artwork/portraits as the focal point; do not use a single Hanzi initial on a flat color tile as the primary character representation.
- Distinguish each character with their own palette, silhouette, expression, pose, role, and visual motif.
- Add polished hover/focus/selection states, depth, lighting and restrained motion.
- Character cards must communicate the character's name, role/archetype and a short hook without forcing the user to open every profile.

### Character profile
Each profile should include:
- Large character portrait/art.
- Name, age, major, role and short introduction.
- Appearance, personality, habits, interests and speech style.
- Current relationship status/progress.
- Secrets or profile content that unlocks through story progression, clearly marked as locked when appropriate.
- Clear navigation back to the roster/story.

### Visual-novel scenes
- Use authored scene backgrounds for campus, classroom, dormitory, library, cafeteria and other story locations.
- Show character sprites in scenes, with multiple expressions/poses where available.
- Use a readable dialogue box, speaker name, choice presentation and relationship feedback.
- Add scene transitions, subtle particles/lighting, UI motion and meaningful interaction feedback.
- Add music, ambience and sound effects only with volume controls and mute options.
- Choices must have visible, consistent effects on relationship values and story branches.
- Effects must support readability and performance, not obscure dialogue or learning.

## 3. Visual quality bar

Retain the Love & Language Academy identity (navy, ivory, gold, rose and premium academic styling), but raise the product from a basic prototype to a polished game UI:
- Strong hierarchy and deliberate spacing.
- Purposeful typography for Thai, Hanzi and Pinyin.
- Layered composition, depth, subtle animation and responsive feedback.
- Clear information architecture; users should understand where they are and what they can select.
- Consistent desktop, tablet and mobile behavior.
- No decorative effects that make the app slower or harder to use.

## 4. Performance and QA requirements

- Load vocabulary by level on demand or through another measured strategy; do not place all 5,400 entries in the initial Home bundle without measuring the impact.
- Render long lists efficiently (pagination or virtualization).
- Keep learning, review, quiz and story progress stable across reloads.
- Test all six levels, multi-level selection, custom word sets, select/clear behavior and study queue navigation.
- Test Story roster, profile modal, dialogue progression, choices, relationship changes and save/restore.
- Run browser end-to-end tests and responsive checks before production release.
- A passing TypeScript/Vite build alone is not sufficient to call the work complete.

## 5. Reference sources

- Official HSK examination syllabus (November 2025; vocabulary outline): https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf
- Upstream HSK 3.0 vocabulary dataset: https://github.com/itsyujay/hsk3-vocabulary
- Upstream dataset is identified in this project as CC BY 4.0; retain appropriate attribution and verify the license for any newly reused fields/assets.

## 6. Audited implementation baseline — 17 December 2026

The current branch contains 5,400 structured new-word records across HSK 1–6 (300 / 200 / 500 / 1,000 / 1,600 / 1,800). The build validators check record counts, stable IDs, level assignment, core Chinese fields, and localisation flags. This is a structural audit; it is **not** a claim that every entry has been independently checked against the official syllabus or proofread by a Thai-language editor.

Localisation status from the current datasets:
- HSK 1–4: 2,000 entries contain Thai meanings and example translations marked `ai-draft-needs-review`.
- HSK 5: 400 entries contain Thai draft translations; 1,200 remain in English.
- HSK 6: 1,800 remain in English.
- Total: 2,400 Thai draft entries awaiting editorial review and 3,000 English-pending entries.

Implemented and build-validated on the branch:
- HSK 1–6 level datasets, on-demand level loading, multi-level selection, search/filtering, word-level selection, personal study sets and study queues.
- Five companion profiles, a 12-scene main chapter, individual character routes, daily conversations, campus activities, relationship progression and a 10-pair companion relationship network.
- Local learning/review progress, daily and weekly goals, grammar starter lessons, vocabulary practice, listening practice using browser speech, and save backup/restore for seven local data stores.
- Major academy sections are lazy-loaded to reduce the initial JavaScript bundle.

Still incomplete or requiring further release work:
- Human review of the 2,400 Thai translation drafts and Thai localisation of the remaining 3,000 English entries.
- Independent source-to-syllabus verification of all 5,400 vocabulary records.
- Advanced writing, stroke-order and speaking/pronunciation assessment; browser speech synthesis is not recorded native audio.
- Expanded story chapters, richer character art/expressions, and a fully authored audio/music layer.
- Cloud sync/accounts, browser end-to-end tests, accessibility review and live-device responsive QA.
- Latest branch commits may be ahead of the latest successful Vercel deployment; deployment status must be checked separately from GitHub CI.

Do not describe draft translations as editor-approved or claim release readiness based only on a passing build.
