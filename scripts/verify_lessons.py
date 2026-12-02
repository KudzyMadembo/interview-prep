#!/usr/bin/env python3
"""Checks lesson rewrites against the beginner-first standard in content/LESSON_STYLE.md.

Usage:
  python3 -I scripts/verify_lessons.py content/_parts/rewrite            # folder of rewrites, one {id, summary, keyPoints, body} per <id>.json
  python3 -I scripts/verify_lessons.py content/_parts/rewrite/ds-hash.json  # one rewrite
  python3 -I scripts/verify_lessons.py                                   # every lesson in content/lessons-*.json

Rules: 1500+ words of body; required sections; every ```python block compiles; no LaTeX;
summary 2-4 sentences; 4-8 key points; ids exist in the lesson files.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "content"
LESSON_FILES = ["lessons-core.json", "lessons-developer.json", "lessons-analyst.json"]
REQUIRED = ["## Words you need", "## Worked example", "## Common mistakes", "## Interview angle", "## Recap", "## Try it"]
MIN_WORDS = 1500


def words(text: str) -> int:
    return len(re.sub(r"```.*?```", " ", text, flags=re.S).split())


def check(item: dict) -> list[str]:
    errs = []
    body = item.get("body", "")
    n = words(body)
    if n < MIN_WORDS:
        errs.append(f"{n} prose words (needs {MIN_WORDS}+)")
    for h in REQUIRED:
        if h not in body:
            errs.append(f"missing section '{h}'")
    if body.count("```") % 2:
        errs.append("unbalanced code fences")
    for i, block in enumerate(re.findall(r"```python\n(.*?)```", body, flags=re.S)):
        try:
            compile(block, f"{item.get('id')}#py{i}", "exec")
        except SyntaxError as e:
            errs.append(f"python block {i} does not compile: {e.msg} (line {e.lineno})")
    if re.search(r"\$\$|\\frac|\\sum|\\cdot|\\log|\$[^$\n]+\$", re.sub(r"```.*?```", "", body, flags=re.S)):
        errs.append("contains LaTeX; write maths in plain text or code")
    s = item.get("summary", "")
    if not (2 <= len(re.findall(r"[.!?](\s|$)", s)) <= 4):
        errs.append("summary should be 2-4 sentences")
    kp = item.get("keyPoints", [])
    if not (4 <= len(kp) <= 8):
        errs.append(f"{len(kp)} key points (needs 4-8)")
    return errs


def main() -> int:
    lessons = {}
    for f in LESSON_FILES:
        for l in json.load(open(ROOT / f)):
            lessons[l["id"]] = l
    if len(sys.argv) > 1:
        target = pathlib.Path(sys.argv[1])
        paths = sorted(target.glob("*.json")) if target.is_dir() else [target]
        items = []
        for p in paths:
            data = json.load(open(p))
            items.extend(data if isinstance(data, list) else [data])
        for it in items:
            if it.get("id") not in lessons:
                print(f"FAIL {it.get('id')}: unknown lesson id")
    else:
        items = list(lessons.values())
    failed = 0
    for it in items:
        errs = check(it)
        if errs:
            failed += 1
            print(f"FAIL {it.get('id')}: " + "; ".join(errs))
        else:
            print(f"ok   {it.get('id')}: {words(it['body'])} words")
    print(f"{len(items) - failed}/{len(items)} pass")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
