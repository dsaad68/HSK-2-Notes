#!/usr/bin/env python3
"""Scan frontend code for code signatures of AI design slop and motion mistakes.

Usage: python3 scan.py <path> [<path> ...] [--max-per-rule N]

Prints candidates grouped by rule. A hit is a candidate, not a verdict:
look at the rendered page and keep anything that is a deliberate choice.
Standard library only.
"""
import os
import re
import sys
from collections import defaultdict

EXTS = {".html", ".htm", ".css", ".scss", ".sass", ".less", ".js", ".jsx", ".ts",
        ".tsx", ".vue", ".svelte", ".astro", ".mdx", ".php", ".erb", ".hbs", ".njk",
        ".liquid", ".twig"}
SKIP_DIRS = {"node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit",
             "out", "coverage", "vendor", ".turbo", ".cache", ".vercel", "__pycache__"}
MAX_FILE_BYTES = 1_000_000

# (id, group, reference, pattern, flags, advice)
RULES = [
    # --- slop: color & surfaces
    ("gradient-text", "slop", "slop-tells.md#typography",
     r"bg-clip-text|background-clip\s*:\s*text", re.I,
     "Gradient text. Use solid ink; emphasize with size, weight or words."),
    ("default-purple", "slop", "slop-tells.md#color-and-surfaces",
     r"#(6366f1|7c3aed|8b5cf6|a855f7|6d28d9|4f46e5)\b|\b(indigo|violet|purple)-(400|500|600)\b", re.I,
     "Default Tailwind purple/indigo as brand color. Choose an accent from the brand."),
    ("gradient-bg", "slop", "slop-tells.md#color-and-surfaces",
     r"bg-gradient-to-|bg-linear-to-|bg-radial|linear-gradient\(|radial-gradient\(|conic-gradient\(", re.I,
     "Gradient. Fine for subtle functional fades; remove decorative hero/button gradients."),
    ("blur-glow", "slop", "slop-tells.md#color-and-surfaces",
     r"\bblur-(2xl|3xl)\b|blur\(\s*([4-9]\d|\d{3,})px\s*\)", re.I,
     "Large blur: likely a glowing blob behind the hero. Remove."),
    ("colored-glow-shadow", "slop", "slop-tells.md#color-and-surfaces",
     r"shadow-(indigo|purple|violet|blue|pink|fuchsia|cyan|emerald)-\d|shadow-\[0_0_|drop-shadow-\[0_0_", re.I,
     "Colored glow shadow. Use neutral layered shadows."),
    ("glassmorphism", "slop", "slop-tells.md#color-and-surfaces",
     r"backdrop-blur|backdrop-filter", re.I,
     "Frosted glass. Keep only if something meaningful is behind it."),
    ("cream-bg", "slop", "slop-tells.md#color-and-surfaces",
     r"#(faf8f5|f5f1e8|f3eee3|fdfbf7|f7f3ec|f4f1ea)\b|\bbg-(stone|amber|orange)-(50|100)\b", re.I,
     "Cream background: the 'second-wave' default. Keep only if it is the brand."),
    # --- slop: type
    ("default-serif", "slop", "slop-tells.md#typography",
     r"Instrument[ _-]?Serif|Fraunces|Playfair|DM[ _-]?Serif|Cormorant", re.I,
     "Default 'premium' serif. Pick type for this product, or keep if it is a brand decision."),
    ("caps-tracking", "slop", "slop-tells.md#typography",
     r"uppercase[^\"'`\n]{0,80}tracking-(wide|wider|widest|\[)|tracking-(wide|wider|widest)[^\"'`\n]{0,80}uppercase|text-transform\s*:\s*uppercase", re.I,
     "Uppercase + wide tracking: eyebrow/ALL CAPS subtitle. Use sentence case or delete."),
    ("section-numbers", "slop", "slop-tells.md#typography",
     r">\s*0[1-9]\s*[./—-]?\s*<|[\"'`]0[1-9][\"'`]", 0,
     "01/02/03 section numbering. Keep only for real ordered steps."),
    ("mono-heavy", "slop", "slop-tells.md#typography",
     r"\bfont-mono\b|font-family\s*:[^;]*\bmono", re.I,
     "Mono font. Keep for code, IDs, data; remove from nav, headings, body."),
    ("italic", "slop", "slop-tells.md#typography",
     r"<(em|i)>|\bitalic\b|font-style\s*:\s*italic", re.I,
     "Italic. Check it isn't the 'one italic word in the headline' pattern."),
    # --- slop: decoration
    ("sparkle", "slop", "slop-tells.md#decoration-and-components",
     r"✨|\bSparkles?\b|sparkle", re.I,
     "Sparkle icon/emoji. Remove or use a plain icon that explains something."),
    ("emoji-icon", "slop", "slop-tells.md#decoration-and-components",
     r"[🚀🔥⚡💡🎯🎉💰📈🔒🛡🌟⭐💎🧠🤖👋✅📊🏆💪🙌]", 0,
     "Emoji used as an icon. Use one icon set, or nothing."),
    ("arrow-buttons", "slop", "slop-tells.md#decoration-and-components",
     r"→|&rarr;|\bArrowRight\b|\bArrowUpRight\b|\bChevronRight\b", 0,
     "Arrow on a button. Keep at most on the primary 'go somewhere' CTA."),
    ("dot-separators", "slop", "slop-tells.md#decoration-and-components",
     r"\s(·|&middot;|&#183;)\s.*\s(·|&middot;|&#183;)\s", 0,
     "Two or more dots between words (metadata chain). Rewrite as one phrase."),
    ("pulse-dot", "slop", "slop-tells.md#decoration-and-components",
     r"animate-(pulse|ping)\b|@keyframes\s+(pulse|ping|glow)", re.I,
     "Pulsing dot/glow. Remove unless it marks real live status."),
    ("left-border-accent", "slop", "slop-tells.md#decoration-and-components",
     r"\bborder-l-[2-8]\b|border-left\s*:\s*[2-8]px", re.I,
     "Colored left border. Keep for real status (warning/error) only."),
    ("pill", "slop", "slop-tells.md#decoration-and-components",
     r"rounded-full[^\"'`\n]{0,120}\b(px-[1-3]|text-xs)\b|\b(Badge|Chip|Pill)\b", 0,
     "Pill/badge. Keep for real status; delete filler badges and pills above headlines."),
    # --- slop: copy
    ("hype-words", "slop", "slop-tells.md#copy",
     r"\b(seamless(ly)?|supercharge[sd]?|unlock(s|ing)?|effortless(ly)?|revolutioni[sz]e|elevate|game[- ]chang\w+|cutting[- ]edge|next[- ]gen\w*|quiet(ly)?|blazing(ly)?)\b", re.I,
     "Hype/slop word (incl. 'quiet'). Say what the thing actually does. Also check for 'real'."),
    ("made-up-stats", "slop", "slop-tells.md#copy",
     r">\s*(\d+x|99\.9+%|24/7|\d+k\+|\d+M\+|\+\d+%)\s*<", re.I,
     "Stat in a stat strip. Keep only if real and sourced."),
    # --- slop: motion
    ("scroll-reveal", "slop", "slop-tells.md#motion",
     r"whileInView|data-aos|AOS\.init|ScrollReveal|useInView|scroll-trigger|ScrollTrigger|animation-timeline\s*:\s*view", 0,
     "Section reveal on scroll. Remove; content should just be there."),
    # --- motion mistakes
    ("scale-zero", "motion", "motion.md#recipes",
     r"scale\(\s*0\s*\)|\bscale-0\b|scale\s*:\s*0\s*[,}]", 0,
     "Animating from scale(0). Start at 0.95 with opacity 0."),
    ("transition-all", "motion", "motion.md#recipes",
     r"transition\s*:\s*all\b|\btransition-all\b", re.I,
     "transition: all. Transition only transform and opacity."),
    ("ease-in", "motion", "motion.md#easing",
     r"\bease-in\b(?!-)|ease-in(?=[\s;\"'`])", 0,
     "ease-in on UI feels sluggish. Use ease-out for enter/exit."),
    ("bounce", "motion", "motion.md#character-use-sparingly",
     r"animate-bounce|bounce\s*:\s*0?\.[4-9]|easeOutBack|easeInOutBack|back\.out|elastic", re.I,
     "Bounce on UI. No overshoot on everyday controls."),
    ("layout-prop-anim", "motion", "motion.md#recipes",
     r"transition(-property)?\s*:[^;]*\b(width|height|top|left|margin|padding)\b", re.I,
     "Animating a layout property. Use transform/opacity (height ok for accordions)."),
    # --- design
    ("arbitrary-px", "design", "design-rules.md#layout-and-spacing",
     r"\b(m|p|mt|mb|ml|mr|mx|my|pt|pb|pl|pr|px|py|gap|space-[xy]|top|left|right|bottom|w|h|text|rounded)-\[\d+(\.\d+)?px\]", 0,
     "Off-scale arbitrary value. Use the spacing/type/radius scale."),
    ("placeholder-only", "design", "design-rules.md#components-and-forms",
     r"<input(?![^>]*\b(aria-label|aria-labelledby|id)=)[^>]*placeholder=", re.I,
     "Input with a placeholder and no label/id. Add a visible label."),
]

# Rules matched against visible text only (string literals and text between tags), not code.
COPY_RULES = {"hype-words", "made-up-stats", "dot-separators", "arrow-buttons", "emoji-icon", "sparkle"}

COMMENT_LINE = re.compile(r"^\s*(//|/\*|\*|<!--|#(?![0-9a-fA-F]{3,8}\b)\s)")
TRAILING_COMMENT = re.compile(r"(?<![:\\\w\"'])//.*$|/\*.*?\*/|<!--.*?-->")
TEXT_CHUNKS = re.compile(r">([^<>{}]+)<|\"([^\"\n]*)\"|'([^'\n]*)'|`([^`\n]*)`")


def visible_text(line):
    return " ".join(next(g for g in m.groups() if g is not None) for m in TEXT_CHUNKS.finditer(line))


DURATION_RE = re.compile(r"(?:duration-(\d{3,4})\b|(?:transition|animation)(?:-duration)?\s*:[^;]*?(\d{3,4})ms|(?:duration|transitionDuration)\s*:\s*(0?\.\d+|\d+(?:\.\d+)?)\b)", re.I)


def iter_files(paths):
    for root_path in paths:
        if os.path.isfile(root_path):
            yield root_path
            continue
        for root, dirs, files in os.walk(root_path):
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS and not d.startswith(".")]
            for name in files:
                if os.path.splitext(name)[1].lower() in EXTS and not name.endswith(".min.js"):
                    yield os.path.join(root, name)


def main(argv):
    max_per_rule = 8
    paths = []
    i = 0
    while i < len(argv):
        if argv[i] == "--max-per-rule" and i + 1 < len(argv):
            max_per_rule = int(argv[i + 1])
            i += 2
            continue
        paths.append(argv[i])
        i += 1
    if not paths:
        print(__doc__)
        return 2

    compiled = [(rid, grp, ref, re.compile(pat, flags), adv) for rid, grp, ref, pat, flags, adv in RULES]
    hits = defaultdict(list)
    font_sizes = set()
    has = {"reduced_motion": False, "tabular": False, "text_balance": False, "animations": False}
    nfiles = 0

    for path in iter_files(paths):
        try:
            if os.path.getsize(path) > MAX_FILE_BYTES:
                continue
            with open(path, encoding="utf-8", errors="ignore") as fh:
                text = fh.read()
        except OSError:
            continue
        nfiles += 1
        if re.search(r"prefers-reduced-motion|motion-reduce|motion-safe|useReducedMotion", text):
            has["reduced_motion"] = True
        if re.search(r"tabular-nums", text):
            has["tabular"] = True
        if re.search(r"text-wrap\s*:\s*(balance|pretty)|\btext-(balance|pretty)\b", text):
            has["text_balance"] = True
        if re.search(r"@keyframes|transition|animate-|framer-motion|motion/react|gsap", text):
            has["animations"] = True
        for m in re.finditer(r"font-size\s*:\s*(\d+(?:\.\d+)?)(px|rem)|\btext-\[(\d+(?:\.\d+)?)(px|rem)\]", text):
            val, unit = (m.group(1), m.group(2)) if m.group(1) else (m.group(3), m.group(4))
            px = float(val) * (16 if unit == "rem" else 1)
            if 6 <= px <= 200:
                font_sizes.add(round(px, 1))

        for lineno, line in enumerate(text.splitlines(), 1):
            if len(line) > 2000:
                line = line[:2000]
            if COMMENT_LINE.match(line):
                continue
            code = TRAILING_COMMENT.sub("", line)
            text_only = visible_text(code)
            for rid, grp, ref, rx, adv in compiled:
                target = text_only if rid in COPY_RULES else code
                if target and rx.search(target):
                    hits[(grp, rid, ref, adv)].append((path, lineno, line.strip()[:140]))
            for m in DURATION_RE.finditer(code):
                raw = next(g for g in m.groups() if g)
                ms = float(raw) * 1000 if "." in raw or float(raw) < 10 else float(raw)
                if ms > 400:
                    hits[("motion", "slow-animation", "motion.md#duration",
                          "Animation over 400ms. App UI should stay under ~300ms (modals up to ~400).")
                         ].append((path, lineno, line.strip()[:140]))

    print(f"Scanned {nfiles} files.\n")
    order = {"slop": 0, "motion": 1, "design": 2}
    for (grp, rid, ref, adv), items in sorted(hits.items(), key=lambda kv: (order[kv[0][0]], -len(kv[1]))):
        print(f"[{grp}] {rid}  ({len(items)} hits)  -> references/{ref}")
        print(f"    {adv}")
        for path, lineno, snippet in items[:max_per_rule]:
            print(f"    {path}:{lineno}: {snippet}")
        if len(items) > max_per_rule:
            print(f"    ... {len(items) - max_per_rule} more")
        print()

    print("Project-level checks:")
    if has["animations"] and not has["reduced_motion"]:
        print("  - Animations found but no prefers-reduced-motion handling.  -> references/motion.md")
    if not has["tabular"]:
        print("  - No tabular-nums anywhere. Add it to tables, prices, counters.  -> references/design-rules.md#typography")
    if not has["text_balance"]:
        print("  - No text-wrap: balance/pretty. Add balance to headings.  -> references/design-rules.md#typography")
    if len(font_sizes) > 8:
        print(f"  - {len(font_sizes)} distinct explicit font sizes: {sorted(font_sizes)}. Consolidate to a scale.")
    print("\nHits are candidates. Confirm on the rendered page; keep deliberate choices and say why.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
