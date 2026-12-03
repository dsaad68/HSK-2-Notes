#!/usr/bin/env python3
"""Build site/flashcards/hsk-senses.js from the Zilense HSK vocab data (hsk-data.json).

    python3 site/tools/build_flashcards_data.py path/to/hsk-data.json

Each word maps to its senses as compact rows [level, pos, definition, pinyin, lessons];
level is 1-6, or "7-9". The HSK 1 and HSK 2 senses also carry the lesson(s) of that level's
textbook they come from (tools/hsk1_lessons.txt, tools/hsk2_lessons.txt); the other rows have
only the first four items. Each book's ★ words (not on its list) are added as rows of that
level with a sixth item, 1; unstarred book words missing from the list (杯, 前边) get a sixth item, 2. The flashcards page loads the result with a plain
<script> tag, so it keeps working when index.html is opened from disk.
"""
import json, sys, pathlib

from hsk2_lessons import read_lessons

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "flashcards" / "hsk-senses.js"
data = json.loads(src.read_text(encoding="utf-8"))
LESSONS = {1: read_lessons(level=1), 2: read_lessons(level=2)}


def row(w, s):
    r = [s["lvl"], s.get("pos", ""), s["def"], s.get("py", "")]
    if w in LESSONS.get(s["lvl"], {}):
        r.append(LESSONS[s["lvl"]][w])
    return r


rows = {w: [row(w, s) for s in e["senses"]] for w, e in data.items()}

# Corrections to Zilense's HSK 1 and HSK 2 glosses (wrong, misleading, too vague, or typos),
# keyed by (word, level, pos as in the source). Each value replaces the meaning, or is a dict
# of fields to replace: "def", "py", "pos".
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
}
applied = set()
for w, rs in rows.items():
    for r in rs:
        key = (w, r[0], r[1])
        if key in FIXES:
            fix = FIXES[key]
            fix = {"def": fix} if isinstance(fix, str) else fix
            for field, i in (("pos", 1), ("def", 2), ("py", 3)):
                if field in fix:
                    r[i] = fix[field]
            applied.add(key)
assert applied == set(FIXES), set(FIXES) - applied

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
# Unstarred words of the HSK 1 book that the HSK 1 list lacks (it only has 杯子 and 前):
# their own cards in "just HSK 1", row [1, pos, meaning, pinyin, lessons, 2], no ★.
BOOK_GLOSS_1 = {
    "杯": ("measure word", "[measure word for drinks]: cup, glass (一杯茶 a cup of tea)", "bēi"),
    "前边": ("noun", "in front; the front side", "qián bian"),
}
for w, (pos, gloss, py) in BOOK_GLOSS_1.items():
    rows.setdefault(w, []).append([1, pos, gloss, py, LESSONS[1].pop(w), 2])

for level, gloss_of in ((1, EXTRA_GLOSS_1), (2, EXTRA_GLOSS)):
    extras = read_lessons(extras=True, level=level)
    assert set(extras) == set(gloss_of), set(extras) ^ set(gloss_of)
    for w, lessons in extras.items():
        pos, gloss, py = gloss_of[w]
        rows.setdefault(w, []).append([level, pos, gloss, py, lessons, 1])

# every HSK 1 book word must land on an HSK 1 list word (or be a ★ extra)
for level, book in ((1, LESSONS[1]),):
    missing = [w for w in book if not any(r[0] == level for r in rows.get(w, []))]
    assert not missing, (level, missing)
out.write_text(
    "/* HSK 1-9 vocabulary, one row per sense: [level, pos, meaning, pinyin, lessons?, extra?].\n"
    "   Generated by site/tools/build_flashcards_data.py (from Zilense's hsk-data.json), do not edit by hand. */\n"
    "window.HSK_SENSES=" + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8")
print(len(rows), "words,", sum(len(v) for v in rows.values()), "senses ->", out, out.stat().st_size // 1024, "KB")
