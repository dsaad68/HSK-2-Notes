"""Lesson numbers of the HSK 2 words (hsk2_lessons.txt), shared by the build scripts."""
import pathlib

SRC = pathlib.Path(__file__).resolve().parent / "hsk2_lessons.txt"


def read_lessons():
    """{word: [lesson, ...]} for the words of the list; words only in the book (marked *) are left out."""
    out = {}
    for line in SRC.read_text(encoding="utf8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        word, lessons = line.split("\t")
        if word.endswith("*"):
            continue
        out[word] = sorted({int(n) for n in lessons.split(",")})
    return out
