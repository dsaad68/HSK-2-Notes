# HSK 2 Notes

Interactive, animated study notes for **HSK 2 (3.0)**, built from the textbook pages and practice exams.
The source scans live in `exam-materials/`, which is git-ignored and stays on your machine only;
the exceptions are the vocabulary lists `exam-materials/hsk-2/vocab/HSK-2.xls`, which the Vocabulary part is built from, and `exam-materials/hsk-3/vocab/HSK-3.xls`.

The landing page (`#/`) lists the parts in exam order, plus the flashcards. These are ready:

| # | Part | Where | Status |
| --- | --- | --- | --- |
| 01 | 词汇 Vocabulary | `#/vocab` | **ready**: 109 character graphs from the 497-word list, quiz |
| 02 | 语法 Grammar | `#/grammar` | **ready**: lessons 1–9, 27 patterns |
| 03 | 词组 Expressions | `#/expressions` | **ready**: 14 lessons, 42 expressions |
| 04 | 偏旁 Writing · Radicals | `#/radicals` | **ready**: 30 radicals, 15 exam sets |
| 05 | 书写 Writing · Part 2 | | coming soon |
| 06 | 卡片 Flashcards | `#/flashcards` | **ready**: HSK 1–9 word lists, one card per meaning |

Each part has its own links in the top bar, and the breadcrumb next to the logo goes back to that part's home.

## Open it

Double-click `index.html`. Everything works offline except the two Latin web fonts
(Fraunces, Inter), which fall back to system fonts.

Or serve it locally:

```sh
cd site && python3 -m http.server 8765
# → http://127.0.0.1:8765
```

## Vocabulary 词汇 (character graphs)

The HSK 2 word list (`exam-materials/hsk-2/vocab/HSK-2.xls`, 500 rows = 497 words; 点, 过 and 花 appear twice) drawn as graphs.
Every character that two or more words share becomes a **hub**: the hub in red, its words around it, each with pinyin and meaning.
Words that **start** with the hub branch right (上 → 上班, 上课), words where it comes **later** branch left (晚上, 路上 ← 上), so the structure is visible at a glance.
A character that only ever appears inside one two-character word is merged into a hub for that word (意 + 思 → 意思, 朋 + 友 → 朋友).
A character read two ways gets one graph per reading: 觉 jué (觉得) and 觉 jiào (睡觉), 好 hǎo and 好 hào (爱好), 儿 ér (儿子, 女儿) and 儿 -r (哪儿, 这儿 …).
Each links to the other ("same character, another reading"), and a blue character always links to the graph of the reading it has in that word.

| Page | What it does |
| --- | --- |
| **Graphs 图** (`#/vocab`) | All 109 graphs as cards, each with its meaning on top; click anywhere on a card to open it. Search by character, toneless pinyin or English, show only graphs with words that are new in HSK 2, and sort by size or A–Z. Partner characters in blue are links to their own graph. |
| **One graph** (`#/vocab/学`) | Fits on one laptop screen. Small families stand in a straight column per side; families that wouldn't fit bend each side into half an ellipse around the hub, so the words spread out instead of stacking (`vocab.js` widens only the crowded side until no two words touch). Previous / next graph sit at the top next to *All graphs*; moving between graphs swaps the content in place while the hub is inked and the words glide out of it. Pinyin is spaced one syllable per character (shàng bān; erhua stays attached: nǎr). Hover a blue character for a card with its pinyin (as read in that word) and meaning; click it to open its graph. Characters without a graph (影 in 电影) show their meaning too. Switches at the bottom left hide or show the **Pinyin** and **Meaning** (`P`, `M`). **All words** shows the whole family; **One by one** reveals the words one at a time (`→` next word, `←` back; past the last word `→` moves on to the next graph, `Enter` plays the current word). Beside the graph (under it on windows narrower than 1160px): a one-line note on what the family has in common, whether the hub is a word on its own, light tones (晚上 wǎnshang) and the tone changes of 一 and 不, and every connected graph. In *All words* mode `←` `→` move between graphs; `S` switches mode, `R` replays. |
| **Quiz 练** (`#/vocab/quiz`) | Ten questions, a new mix each round: six graphs with the shared character blanked out (pick it from four; distractors that would also make every shown word are excluded) and four asking the meaning of one word, with the other words of the family as the wrong answers. |

Marker: 新 = new in HSK 2 (the sheet's “New HSK2” tag), not in HSK 1.

The sheet is cleaned on the way in, never edited: typos and unhelpful glosses are replaced (“coutry”, “prettty”, 名 “a/an”, 岁 “year (of crop harvests)” …),
上去 gets its correct tone (shàngqù, not shǎngqù), erhua is written as -r (哪儿 nǎr), and the tone changes of 一 and 不 are marked (yíxià, búyào).
All corrections are listed in `tools/build_vocab.py`.

## Grammar 语法

From the textbook's “小语讲堂 Xiaoyu's Classroom” pages, so far lessons 1 to 9: 吧 for a guess, 是……的, pivot sentences with 请 · 让 · 叫, 还是……吧, 多 for approximate numbers, an action that describes a noun (……的 + noun), the complement of result (学会, 做好, 没吃完, three ways to ask), and the two kinds of verb reduplication (想想 · 休息休息 · 帮帮忙, and 看了看 · 休息了一下 · 帮了帮忙), then 过 for “have done it before” (去过 · 没去过 · 去没去过), 因为……所以……, and the 的 phrase (红色的 · 买的 · 便宜的), then directions (出来 · 下去 · 买回, and 都……了), adjective doubling (大大的), 什么的, 地, 一……就……, the complement of state (跑得快, 游泳游得…), comparing with 比 and 没有, 虽然……但是……, 离, and the complement of duration (学了两年).

| Page | What it does |
|---|---|
| **Lessons 学** (`#/grammar`) | A hero that plays every pattern's animation in turn, then each lesson's patterns as cards with the formula and a textbook example. |
| **Lesson** (`#/grammar/N`, or `#/grammar/N/K` to open pattern K) | One pattern at a time (tabs, or `←` `→`). The formula in coloured chips, an animation whose numbered steps light up as it plays (tap a step to jump straight to it; a certainty meter for 吗 vs. 吧, the 是……的 frame spotlighting when / how / with whom and locking 是 after 不, the two arcs of a pivot, two options and the winner flying between 还是 and 吧, number lines for 二十多 and 五块多, Chinese vs. English word order with crossing lines, a sentence that adds the result, 没 and the three question forms of 结果补语, and rows that double each kind of verb: one syllable, two syllables, separable), then the rule, a note (for 结果补语 also a table of the result words 好 完 晚 对 懂 会 with meaning, example and translation), and the textbook's three examples with pinyin, English and audio. Then a **six-question quiz** built from the textbook's “complete the dialogues” exercises: fill the gap, pick the right sentence, or tap the pieces in order. |
| **Review 练** (`#/grammar/review`) | Ten questions covering every pattern, a new mix every round. |

## Expressions 词组

From the textbook's “学一学 Learn the new expressions” pages (lessons 1–5 and 7–15; lesson 6 has none).
Every new expression keeps one piece of two words the learner already knows: 茶 + 杯子 → 茶杯.

| Page | What it does |
| --- | --- |
| **Lessons 学** (`#/expressions`) | An animated word builder, **four rules** (the last character is the boss, 子 falls off, same word / different piece, light tones come back), the **seven word patterns** (kind + thing, place, people, do + what, pairs, where, helper words) with every expression sorted into them, and the lesson grid with your best scores. |
| **Lesson** (`#/expressions/N`) | One expression at a time (tabs 1 → 2 → 3 → Quiz, or `←` `→`). Five numbered steps light up with the animation: you know word A, you also know word B, keep one piece of each, join them, use it in a sentence. The kept piece of each source word lights up, the rest falls away, threads draw down, and the characters fly into the new word, which then shows its pinyin (with tone changes like 衣服 yīfu → 运动服 yùndòngfú), a literal gloss, the meaning and its pattern. **Write** draws the word stroke by stroke. The last step is an example sentence with pinyin and English. Then come **three questions**: build a word from the lesson's source words, pick a meaning (with deliberate traps such as 门后 vs. 后门), and fill a gap in a sentence. |
| **Review 练** (`#/expressions/review`) | Ten questions drawn from all lessons, a new mix every round. |

Quiz keys: `1`–`4` answer, `Enter` next, `Backspace` takes back the last character when building.

## Radicals 偏旁 (Writing Part 1)

An interactive course for the **HSK 2 Exam Writing Section, Part 1** (书写 第一部分 · 根据部件组字):
"form a character from the given components", from the textbook's radical lessons (30 radicals, 15 lessons) and 15 practice exam sets.

| Page | What it does |
| --- | --- |
| **Radicals home** (`#/radicals`) | Characters assembling from their radical and sound component, an animated walkthrough of how Part I works (read → match → eliminate), and radicals grouped by position. |
| **Course 课** | Nine short lessons on how radicals work, each with an interactive visual and a quick check: <ol><li>Characters are built from pieces (meaning part vs. sound part)</li><li>Pictographs morphing from picture to ancient form to modern character</li><li>Pointers (本 末 上 下 刃) and picture puzzles (明 休 好 看 家 林 笔 名)</li><li>Meaning + sound, with the 说文解字 breakdown and the 青 / 包 sound families</li><li>How full forms squeeze into radicals (手 → 扌, 水 → 氵 …)</li><li>A decoder for radical names (旁 / 头 / 底 / 框)</li><li>Meaning families</li><li>False friends (次, 很, 样, 那, 问, 都)</li><li>A live exam question</li></ol> |
| **Learn 学** | All 30 radicals in one grid in textbook order, each card labelled with its level and lesson (HSK 2 · Lesson 1 第一课), with filters by position. Each radical page has a stroke-order player with step controls and stroke names, and a **memory card** next to it: an illustration of the real thing that draws itself, the memory hook, and what the radical means. Below that, an **Origin** strip plays picture → full character → radical → in a word, followed by the story and an honest rating of how each example relates to the radical (meaning link · loose link · sound part · just a shape). The page also covers examples, a family of related characters (each with pinyin and meaning), and handwriting practice. |
| **Compare 辨** | Lookalikes side by side with the distinguishing strokes pulsing: 冫/氵, 亻/彳, left/right 阝, 广/疒, 日/目/月, 扌/土/木/王, 艹/⺮, 饣/钅/讠. |
| **Exam sets 练** | All 15 practice sets of the HSK Exam Writing Section, Part 1, rebuilt to be interactive and sized to fit on one screen. Click or drag a component into the gap. *Learn mode* gives instant feedback, with hints and explanations (radical + rest = character, plus sound hints) in a side panel. *Exam mode* lets you answer all three, then grades them. |
| **Challenge 测** | Shuffled drills (complete the character / spot the radical / name the radical) drawn from the 45 exam questions and 59 textbook examples, with an optional weak-radical focus and a mastery map. |

Keyboard: `1` `2` `3` choose a question, `A`–`D` answer, `Enter` submits or moves on. On a radical page, `←` `→` step through strokes and `Space` plays or pauses.

Progress is saved in your browser (`localStorage`). Use **Reset progress** in the footer to start over.

**Exam tip:** in every set, A, B and C are each the answer exactly once, and D (十) only belongs to the example 什么.

## How it's built

Plain HTML, CSS and JavaScript with no build step.

- `assets/js/ink.js` is the SVG brush-stroke renderer. It can draw any subset of a character's strokes, re-centre a radical, and animate strokes with a moving brush tip.
- `assets/js/exam.js` has the shared exam UI: option tiles, 田字格 word tiles with the gap, the flight animation and drag-and-drop.
- `assets/js/data/vocab.js` holds the cleaned word list and the graphs, **generated** by `tools/build_vocab.py` from the Excel file. The script also holds the editorial data: gloss fixes, the meaning of hubs that aren't words on their own (and of each reading of 觉, 好, 儿), and the one-line note for every graph. The hover-card meaning of characters that aren't words or hubs comes from Make Me a Hanzi's `dictionary.txt` (a few odd ones are overridden in `CHAR_FIX`). `assets/js/vocab.js` lays out and draws the graphs (arrows are an SVG overlay measured from the laid-out words); `assets/js/views/vocab.js` has the overview, graph and quiz pages.
- `assets/js/data/sections.js` lists the five parts (landing page and top-bar links). `assets/js/views/hub.js` is the landing page.
- `assets/js/data/grammar.js` holds the grammar points: formula, rule, steps, examples (as `汉字|pīnyīn|role` tokens) and quiz items. `assets/js/grammar.js` has the sentence chips, the six animations and the two question types (it reuses the expressions quiz shell); `assets/js/views/grammar.js` has the overview, lesson and review pages. Add a lesson by appending to `LESSONS`; a new kind of pattern also needs a visual in `VIS`.
- `assets/js/data/expressions.js` holds the 42 expressions: per-character pinyin, which piece of each source word is kept, the gloss, the pattern, an example sentence, and each lesson's three questions. `assets/js/expr.js` has the builder animation and the quiz; `assets/js/views/expressions.js` has the overview, lesson and review pages.
- `assets/js/data/content.js` holds the radicals and exam sets. Edit it to fix or extend explanations.
- `assets/js/data/origins.js` holds each radical's story, meaning, memory hook, example-relation ratings, and two hand-drawn SVGs: the real-world picture and a stylised ancient form. The ancient forms are only used in course lesson 2, and they're approximations inspired by oracle-bone and bronze scripts, not facsimiles. `assets/js/art.js` draws them line by line.
- `assets/js/data/course.js` holds the course lessons. `assets/js/views/course.js` contains their visualisations.
- `assets/js/data/hanzi-data.js` is the stroke data, **generated** by `tools/build_data.mjs` (it includes every graph hub). The script also verifies that every highlighted or missing stroke range matches the radical's real components.
- `assets/font/wing-pinyin-grammar.woff2` is a subset of `WingSansPutonghuaPinyin.woff2` (the full font draws pinyin above every character) with only the characters in the grammar data. Rebuild it after adding grammar text: `pyftsubset WingSansPutonghuaPinyin.woff2 --text-file=chars.txt --layout-features='*' --flavor=woff2 --output-file=wing-pinyin-grammar.woff2`.
- `assets/css/fonts.css` is a subset of the LXGW WenKai font, **generated** by `tools/subset_font.py`. Re-run it after adding new Chinese text.

```sh
python3 site/tools/build_vocab.py --mmah /path/to/makemeahanzi   # needs openpyxl; reads exam-materials/hsk-2/vocab/HSK-2.xls
node site/tools/build_data.mjs /path/to/makemeahanzi          # needs graphics.txt + dictionary.txt
python3 site/tools/subset_font.py LXGWWenKai-Regular.ttf LXGWWenKai-Medium.ttf
```

## Credits

- Stroke outlines and medians, and the character meanings on the vocabulary hover cards: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) (Arphic Public License / LGPL)
- Handwriting quiz: [Hanzi Writer](https://hanziwriter.org) (MIT), vendored in `assets/vendor/`
- Chinese font: [LXGW WenKai](https://github.com/lxgw/LxgwWenKai) (SIL OFL 1.1)
- Pinyin-on-top font for the grammar rules: [Wing Sans Putonghua Pinyin](https://github.com/Wing-Font/wing-sans-chinese) (SIL OFL 1.1)

## Flashcards 卡片

`#/flashcards` embeds the trainer in `site/flashcards/`, a port of the flashcards page of [Zilense](https://github.com/dsaad68/zilense).
Pick an HSK level (1 to 7–9, just that level or up to it), a source pool (all, unseen, missed in the last 3, ever missed), a round size and order,
and which side to show (character → meaning or meaning → character, pinyin and part of speech optional). Mark each card **Got it** or **Missed it**
(`space` reveals / marks it right, `shift`+`space` or `backspace` marks it missed), then replay the missed ones.
For just HSK 1, just HSK 2 and just HSK 3, a **Lesson** row narrows the deck to one lesson of that level's textbook (15 lessons each for HSK 1 and 2, 18 for HSK 3) or to everything up to that lesson (a word taught in two lessons counts for both; words the book gives no lesson for, such as HSK 1's 中国, 中文, 汉字, 汉语, show only under *All*).
Each book's ★ words, taught in its lessons but not on its list, join that level as extra cards marked ★ (meanings in `build_flashcards_data.py`): HSK 1's 病人, 服务员, 机场, 接, 斤, 售货员, 药, 医 in HSK 1 (`EXTRA_GLOSS_1`), HSK 2's 爱情片, 蛋糕, 房子, 更, 好像, 画笔, 接, 礼物, 试, 新年 in HSK 2 (`EXTRA_GLOSS`), and HSK 3's 21 ★ words (毕业, 草原, 充电宝, 错, 低, 服务台, 国宝, 哈哈, 继续, 紧张, 景点, 联欢, 目标, 全, 视频, 野生, 叶子, 真正, 竹子, 主意, 做法) in HSK 3 (`EXTRA_GLOSS_3`).
Cumulative decks include these extras and the additional HSK 1 textbook cards 杯 and 前边. There is one card per meaning, so 花 is two cards (spend, flower). Progress is kept in `localStorage` (`hsk2-flashcards-progress`) and can be exported, imported or reset under *Your progress*.

- `flashcards/index.html`, `flashcards.js`, `flashcards.css`: the page. A classic script, so it works from disk like the rest of the site.
- `flashcards/hsk-senses.js`: the word lists (`window.HSK_SENSES`), generated with `python3 tools/build_flashcards_data.py path/to/hsk-data.json` (Zilense's `assets/hsk-vocab/hsk-data.json`).
- `tools/hsk2_lessons.txt`: the textbook lesson(s) of each HSK 2 word, copied from the book's word list (the screenshots stay local in `exam-materials/hsk-2/vocab/lesson/`, which is git-ignored). `build_vocab.py` writes them to `vocab.js` as `ls`, and `build_flashcards_data.py` to the flashcard data.
- `tools/hsk3_lessons.txt`: the same for the HSK 3 textbook (screenshots in `exam-materials/hsk-3/vocab/lesson/`), used by the flashcards only. The book's 笔记本（电脑） is split into 笔记本 and 电脑; the book stars 冰, but the HSK 3 list has it. 点, 回, 开, 一会儿 and 有些 are taught again but sit on the HSK 1 or 2 list, so they get no HSK 3 card; 客气 (HSK 4 list) and 电脑 (HSK 1 list) get their own cards in *just HSK 3* (`BOOK_GLOSS_3`). The build also fixes HSK 3 glosses that the source got wrong, notably the polyphones 得 (děi / dé), 还 (huán), 长 (zhǎng), 只 (zhǐ), 地 (dì) and 卡 (kǎ).
- `tools/hsk1_lessons.txt`: the same for the HSK 1 textbook, used by the flashcards only. Where the book spells a word differently from the HSK 1 list, a third column names the list's word (一点儿 → 点儿, shown as (一)点儿; 没有 → 没). 杯 and 前边, which the list lacks (it has 杯子 and 前), get their own cards in *just HSK 1* (`BOOK_GLOSS_1`).
- `assets/js/views/flashcards.js`: the view that embeds the page and passes on the light/dark setting.
