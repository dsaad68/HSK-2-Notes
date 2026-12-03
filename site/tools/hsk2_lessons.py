"""Textbook lesson numbers of the HSK words (hsk1_lessons.txt, hsk2_lessons.txt), shared by the build scripts."""
import pathlib

HERE = pathlib.Path(__file__).resolve().parent


def read_lessons(extras=False, level=2):
    """{word: [lesson, ...]} for the words of the HSK <level> list, from that level's textbook;
    with extras=True, instead the book's ★ words that are not on the list (marked * in the file).
    A line's optional third column is the list's spelling of the word; its lessons merge there."""
    out = {}
    src = HERE / f"hsk{level}_lessons.txt"
    for line in src.read_text(encoding="utf8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        word, lessons, *alias = line.split("\t")
        if word.endswith("*") != extras:
            continue
        word = alias[0] if alias else word.rstrip("*")
        out[word] = sorted(set(out.get(word, [])) | {int(n) for n in lessons.split(",")})
    return out
