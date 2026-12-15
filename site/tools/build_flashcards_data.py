#!/usr/bin/env python3
"""Build site/flashcards/hsk-senses.js from the Zilense HSK vocab data (hsk-data.json).

    python3 site/tools/build_flashcards_data.py path/to/hsk-data.json

Each word maps to its senses as compact rows [level, pos, definition, pinyin, lessons];
level is 1-6, or "7-9". The HSK 1, HSK 2 and HSK 3 senses also carry the lesson(s) of that
level's textbook they come from (tools/hsk1_lessons.txt, hsk2_lessons.txt, hsk3_lessons.txt); the
other rows have only the first four items. Each book's ★ words (not on its list) are added as rows
of that level with a sixth item, 1; unstarred book words missing from the list (杯, 前边, and 客气,
which is on the HSK 4 list) get a sixth item, 2. The flashcards page loads the result with a plain
<script> tag, so it keeps working when index.html is opened from disk.
"""
import json, sys, pathlib

from hsk2_lessons import read_lessons

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "flashcards" / "hsk-senses.js"
data = json.loads(src.read_text(encoding="utf-8"))
LESSONS = {n: read_lessons(level=n) for n in (1, 2, 3)}


def row(w, s):
    r = [s["lvl"], s.get("pos", ""), s["def"], s.get("py", "")]
    if w in LESSONS.get(s["lvl"], {}):
        r.append(LESSONS[s["lvl"]][w])
    return r


rows = {w: [row(w, s) for s in e["senses"]] for w, e in data.items()}

# Corrections to Zilense's HSK 1 and HSK 2 glosses (wrong, misleading, too vague, or typos),
# keyed by (word, level, pos as in the source). Each value replaces the meaning, or is a dict
# of fields to replace: "def", "py", "pos". When a word has two rows with the same key (得 at
# HSK 3), the value is a list with one fix per row, in order.
FIXES = {
    ("车", 1, "noun"): "car; vehicle",
    # HSK 2
    ("上去", 2, "verb"): {"py": "shàng qù"},
    ("名", 2, "noun; measure word"): "[measure word for people, e.g. 三名学生]; name",
    ("位", 2, "measure word"): "[polite measure word for people, e.g. 一位老师]",
    ("过", 2, "verb"): "to pass; to cross; to spend (time)",
    ("有意思", 2, ""): "interesting",
    ("本子", 2, "noun"): "notebook",
    ("时", 2, "noun"): "time; when (…的时候)",
    ("点", 2, "verb"): "to order (food); to nod",
    ("考", 2, "verb"): "to take an exam; to test",
    ("疼", 2, "adjective"): "to hurt; sore",
    ("从小", 2, "adverb"): "from childhood",
    ("开学", 2, "verb"): "school starts; term begins",
    ("外国", 2, "noun"): "foreign country",
    ("就", 2, "adverb"): "then; just; right away",
    ("正", 2, "adverb"): "(be) in the middle of doing; just (as in 正在)",
    ("比", 2, "verb; preposition"): "than [in comparisons]; to compare",
    ("书包", 2, "noun"): "schoolbag",
    ("门票", 2, "noun"): "admission ticket",
    ("这样", 2, "pronoun"): "like this; this way",
    ("那样", 2, "pronoun"): "like that; that way",
    ("从", 2, "preposition"): "from",
    ("不好意思", 2, ""): "sorry; excuse me; embarrassed",
    ("次", 2, "measure word"): "[measure word for occurrences]: time(s)",
    ("饭馆", 2, "noun"): "restaurant",
    ("过年", 2, "verb"): "to celebrate the New Year",
    ("没意思", 2, ""): "boring; uninteresting",
    # HSK 1
    ("上班", 1, "verb"): "to go to work; to be at work",
    ("下班", 1, "verb"): "to finish work; to get off work",
    ("下雨", 1, ""): {"def": "to rain", "pos": "verb"},
    ("不客气", 1, ""): "you're welcome",
    ("不要", 1, "adverb"): "don't (do something); don't want",
    ("了", 1, "particle"): "[marks a completed action or a change of state]",
    ("们", 1, "suffix"): "[plural suffix for people, as in 我们, 他们]",
    ("会", 1, "verb"): "can (a learned skill); will",
    ("你们", 1, "pronoun"): "you (plural)",
    ("做饭", 1, ""): {"def": "to cook (a meal)", "pos": "verb"},
    ("前", 1, "noun"): "front; before; ago",
    ("名字", 1, "noun"): "name",
    ("后", 1, "noun"): "back; behind; after",
    ("吗", 1, "particle"): "[makes a yes/no question]",
    ("吧", 1, "particle"): "[makes a suggestion, e.g. \"Let's …\"]",
    ("呢", 1, "particle"): "[asks \"and you?\" / \"what about …?\"; marks an ongoing action]",
    ("哪些", 1, "pronoun"): "which (ones)",
    ("国", 1, "noun"): "country",
    ("块", 1, "measure word"): "piece; [colloquial unit of money: yuan]",
    ("太", 1, "adverb"): "too; extremely",
    ("好听", 1, "adjective"): "nice to hear; sounds good",
    ("好玩儿", 1, "adjective"): "fun",
    ("好看", 1, "adjective"): "good-looking; nice to look at",
    ("家人", 1, "noun"): "family member",
    ("岁", 1, "measure word"): "years old; year (of age)",
    ("时候", 1, "noun"): "time; moment (…的时候 = when …)",
    ("星期天", 1, "noun"): "Sunday",
    ("星期日", 1, "noun"): "Sunday",
    ("晚", 1, "adjective"): "late",
    ("汉字", 1, "noun"): "Chinese character",
    ("没", 1, "verb; adverb"): "not (have); did not",
    ("点", 1, "measure word"): "o'clock; a little",
    ("第", 1, "prefix"): "[prefix for ordinal numbers, e.g. 第一 first]",
    ("菜", 1, "noun"): "dish (of food); vegetable",
    ("读书", 1, "verb"): "to read books; to study",
    ("还", 1, "adverb"): "still; also",
    ("边", 1, "noun; suffix"): "side; edge",
    ("那里", 1, "pronoun"): "there",
    ("里", 1, "noun"): "inside; in",
    ("问题", 1, "noun"): "question; problem",
    ("面条儿", 1, "noun"): "noodles",
    ("喂", 1, "interjection"): "hello (on the phone)",
    ("本", 1, "measure word"): "[measure word for books]",
    ("只", 1, "measure word"): "[measure word for some animals, e.g. 一只猫]",
    ("点儿", 1, "measure word"): {"def": "a little; a bit (usually 一点儿)", "py": "(yì) diǎnr"},
    # HSK 3: polyphones whose HSK 3 sense copied another sense's meaning and pinyin
    ("得", 3, "verb"): [{"def": "must; to have to", "py": "děi"}, {"def": "to get; to obtain", "py": "dé"}],
    ("还", 3, "verb"): {"def": "to give back; to return", "py": "huán"},
    ("长", 3, "verb; suffix"): {"def": "to grow; head, chief (as in 校长)", "py": "zhǎng"},
    ("只", 3, "adverb"): {"def": "only; just", "py": "zhǐ"},
    ("地", 3, "noun"): {"def": "ground; floor; land", "py": "dì"},
    ("卡", 3, "noun"): {"def": "card", "py": "kǎ"},
    ("干", 3, "verb"): "to do; to work",
    # HSK 3: wrong, misleading, too vague, or typos
    ("或者", 3, "conjunction"): "or",
    ("爱人", 3, "noun"): "husband or wife; spouse",
    ("面前", 3, "noun"): "in front of (someone)",
    ("难过", 3, "adjective"): "sad; upset",
    ("难题", 3, "noun"): "difficult problem",
    ("难听", 3, "adjective"): "unpleasant to hear",
    ("盘子", 3, "noun"): "plate; dish",
    ("碗", 3, "noun"): "bowl",
    ("毛", 3, "measure word"): "mao [unit of money: 0.1 yuan]; hair; fur",
    ("被", 3, "preposition"): "by [marks the passive, e.g. 被他吃了]",
    ("把", 3, "measure word; preposition"): "[measure word for things with a handle, e.g. 一把伞]; [puts the object before the verb, e.g. 把门关上]",
    ("员", 3, "suffix"): "[suffix for a person's job, e.g. 服务员, 运动员]",
    ("子", 3, "suffix"): "[noun suffix, e.g. 桌子, 杯子]",
    ("句", 3, "measure word"): "[measure word for sentences]",
    ("封", 3, "measure word"): "[measure word for letters]",
    ("起", 3, "verb"): "to get up; to rise",
    ("过节", 3, "verb"): "to celebrate a festival",
    ("选择", 3, "verb"): "to choose; choice",
    ("表演", 3, "verb"): "to perform; performance",
    ("借", 3, "verb"): "to borrow; to lend",
    ("刮", 3, "verb"): "to blow (of wind, 刮风); to scrape",
    ("刷", 3, "verb"): "to brush; to scroll (a phone)",
    ("变", 3, "verb"): "to change; to become",
    ("带", 3, "verb"): "to bring; to take; to carry",
    ("才", 3, "adverb"): "only then; not until; only",
    ("接", 3, "verb"): "to pick up (someone); to receive; to connect",
    ("极", 3, "adverb"): "extremely (…极了)",
    ("酒", 3, "noun"): "alcohol; wine; liquor",
    ("认真", 3, "adjective"): "serious; conscientious",
    ("请客", 3, "verb"): "to treat (someone to a meal)",
    ("讲", 3, "verb"): "to speak; to explain; to tell (a story)",
    ("记", 3, "verb"): "to remember; to write down",
    ("养", 3, "verb"): "to raise (animals); to keep (a pet)",
    ("关", 3, "verb"): "to close; to turn off",
    ("努力", 3, "verb; adjective"): "to try hard; hardworking",
    ("比较", 3, "verb; preposition; adverb"): "to compare; fairly; relatively",
    ("最好", 3, "adverb"): "had better; best",
    ("好久", 3, "adjective"): "a long time (好久不见 long time no see)",
    ("姐妹", 3, "noun"): "sisters",
    ("安静", 3, "adjective"): "quiet",
    ("听说", 3, "verb"): "to hear (it said) that",
    ("像", 3, "verb"): "to look like; to resemble",
    ("信", 3, "verb; noun"): "letter; to believe; to trust",
    ("差", 3, "adjective; verb"): "to lack; to be short of; poor (in quality)",
    ("笔记本", 3, "noun"): "notebook; laptop (short for 笔记本电脑)",
}
applied = set()
for w, rs in rows.items():
    seen = {}
    for r in rs:
        key = (w, r[0], r[1])
        if key in FIXES:
            fix = FIXES[key]
            if isinstance(fix, list):
                fix = fix[seen.setdefault(key, 0)]
                seen[key] += 1
            fix = {"def": fix} if isinstance(fix, str) else fix
            for field, i in (("pos", 1), ("def", 2), ("py", 3)):
                if field in fix:
                    r[i] = fix[field]
            applied.add(key)
assert applied == set(FIXES), set(FIXES) - applied
# The HSK 3 book teaches 得 only as děi (lesson 8; 得到 and 得分 are their own words),
# so the dé row keeps no lesson.
for r in rows["得"]:
    if r[0] == 3 and r[3] == "dé":
        del r[4:]

# Each book's ★ words: taught in its lessons but not on that level's list. They join the
# "just HSK 1" / "just HSK 2" deck as extra cards, row [level, pos, meaning, pinyin, lessons, 1].
EXTRA_GLOSS_1 = {
    "病人": ("noun", "patient", "bìng rén"),
    "服务员": ("noun", "waiter; attendant", "fú wù yuán"),
    "机场": ("noun", "airport", "jī chǎng"),
    "接": ("verb", "to pick up; to meet (someone)", "jiē"),
    "斤": ("measure word", "jin [unit of weight: half a kilogram]", "jīn"),
    "售货员": ("noun", "shop assistant", "shòu huò yuán"),
    "药": ("noun", "medicine", "yào"),
    "医": ("noun", "medicine; doctor (as in 中医, 西医)", "yī"),
}
EXTRA_GLOSS = {
    "爱情片": ("noun", "romance film", "ài qíng piàn"),
    "蛋糕": ("noun", "cake", "dàn gāo"),
    "房子": ("noun", "house", "fáng zi"),
    "更": ("adverb", "even more", "gèng"),
    "好像": ("verb; adverb", "to seem; to be like", "hǎo xiàng"),
    "画笔": ("noun", "paintbrush", "huà bǐ"),
    "接": ("verb", "to pick up; to meet (someone)", "jiē"),
    "礼物": ("noun", "gift; present", "lǐ wù"),
    "试": ("verb", "to try", "shì"),
    "新年": ("noun", "New Year", "xīn nián"),
}
EXTRA_GLOSS_3 = {
    "毕业": ("verb", "to graduate", "bì yè"),
    "草原": ("noun", "grassland; prairie", "cǎo yuán"),
    "充电宝": ("noun", "power bank", "chōng diàn bǎo"),
    "错": ("adjective; noun", "wrong; mistake; fault", "cuò"),
    "低": ("adjective", "low", "dī"),
    "服务台": ("noun", "service desk; reception", "fú wù tái"),
    "国宝": ("noun", "national treasure (often the giant panda)", "guó bǎo"),
    "哈哈": ("interjection", "ha ha (laughter)", "hā hā"),
    "继续": ("verb", "to continue", "jì xù"),
    "紧张": ("adjective", "nervous; tense", "jǐn zhāng"),
    "景点": ("noun", "scenic spot; tourist attraction", "jǐng diǎn"),
    "联欢": ("verb", "to have a get-together (联欢会 a party)", "lián huān"),
    "目标": ("noun", "goal; target", "mù biāo"),
    "全": ("adjective; adverb", "whole; all; completely", "quán"),
    "视频": ("noun", "video", "shì pín"),
    "野生": ("adjective", "wild (animals, plants)", "yě shēng"),
    "叶子": ("noun", "leaf", "yè zi"),
    "真正": ("adjective", "true; real; genuine", "zhēn zhèng"),
    "竹子": ("noun", "bamboo", "zhú zi"),
    "主意": ("noun", "idea; plan", "zhǔ yi"),
    "做法": ("noun", "way of doing something; method", "zuò fǎ"),
}
# Unstarred words of the HSK 1 book that the HSK 1 list lacks (it only has 杯子 and 前):
# their own cards in "just HSK 1", row [1, pos, meaning, pinyin, lessons, 2], no ★.
BOOK_GLOSS_1 = {
    "杯": ("measure word", "[measure word for drinks]: cup, glass (一杯茶 a cup of tea)", "bēi"),
    "前边": ("noun", "in front; the front side", "qián bian"),
}
# The same for the HSK 3 book: 客气 is taught there, unstarred, but sits on the HSK 4 list,
# and 电脑 (from the book's 笔记本（电脑）) sits on the HSK 1 list.
BOOK_GLOSS_3 = {
    "客气": ("adjective; verb", "polite; to stand on ceremony (不客气 you're welcome)", "kè qi"),
    "电脑": ("noun", "computer (笔记本电脑 laptop)", "diàn nǎo"),
}
for level, gloss_of in ((1, BOOK_GLOSS_1), (3, BOOK_GLOSS_3)):
    for w, (pos, gloss, py) in gloss_of.items():
        rows.setdefault(w, []).append([level, pos, gloss, py, LESSONS[level].pop(w), 2])

for level, gloss_of in ((1, EXTRA_GLOSS_1), (2, EXTRA_GLOSS), (3, EXTRA_GLOSS_3)):
    extras = read_lessons(extras=True, level=level)
    assert set(extras) == set(gloss_of), set(extras) ^ set(gloss_of)
    for w, lessons in extras.items():
        pos, gloss, py = gloss_of[w]
        rows.setdefault(w, []).append([level, pos, gloss, py, lessons, 1])

# every HSK 1 and HSK 3 book word must land on a list word of that level (or be a ★ extra),
# except the HSK 3 book words that sit on the HSK 1 or HSK 2 list (no HSK 3 card for them)
ON_LOWER_LIST = {3: {"点", "回", "开", "一会儿", "有些"}}
for level in (1, 3):
    missing = {w for w in LESSONS[level] if not any(r[0] == level for r in rows.get(w, []))}
    assert missing == ON_LOWER_LIST.get(level, set()), (level, missing)
out.write_text(
    "/* HSK 1-9 vocabulary, one row per sense: [level, pos, meaning, pinyin, lessons?, extra?].\n"
    "   Generated by site/tools/build_flashcards_data.py (from Zilense's hsk-data.json), do not edit by hand. */\n"
    "window.HSK_SENSES=" + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8")
print(len(rows), "words,", sum(len(v) for v in rows.values()), "senses ->", out, out.stat().st_size // 1024, "KB")
