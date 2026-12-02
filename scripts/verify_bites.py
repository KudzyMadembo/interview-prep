#!/usr/bin/env python3
"""Check bite-format lessons against content/LESSON_STYLE.md (Bite format v3).

Usage:
  python3 -I scripts/verify_bites.py FILE.json [FILE.json ...]   # files holding {"bites": [...], "glossary": [...]}
  python3 -I scripts/verify_bites.py --lesson ID [--lesson ID]    # lessons already merged into content/
  python3 -I scripts/verify_bites.py --all                        # every merged lesson that has bites
Prints one line per problem and exits non-zero if any lesson fails.
"""
import ast
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LESSON_FILES = ["lessons-core.json", "lessons-developer.json", "lessons-analyst.json"]

# Words a non-computing reader would not know. If one appears in the prose (outside code blocks),
# some glossary term must cover it (equal to it, or containing it as a whole word).
JARGON = """
array arrays index indexes indices pointer pointers node nodes hash hashing hashed hashable dictionary dict tuple
stack stacks queue queues deque heap heaps trie graph graphs vertex vertices edge edges tree trees bst
recursion recursive iterate iteration iterative loop loops function functions variable variables
algorithm algorithms complexity big-o logarithm logarithmic linear quadratic exponential amortised amortized
integer integers boolean float immutable mutable string strings substring subarray subsequence prefix suffix
binary bit bits byte bytes bitwise memoisation memoization memoize memoise dp backtracking brute-force
api apis database databases query queries sql schema index server servers client clients cache caching latency throughput
bandwidth protocol http https dns tls tcp udp thread threads async concurrency gil
compiler interpreter runtime exception exceptions traceback debug debugging debugger bug bugs pytest unittest assert
git commit commits branch branches merge rebase deploy deployment ci cd pipeline repository repo
load balancer cdn shard sharding replica replication partition consistency availability
p-value hypothesis variance median standard deviation regression correlation confidence interval
metric metrics kpi dataframe pandas csv null nulls cte window aggregate aggregation groupby
class classes object objects instance inheritance interface polymorphism encapsulation
json url sdk llm token tokens prompt
""".split()

BIG_O_NEEDS_TERM = {"o(1)", "o(n)", "o(log n)", "o(n log n)", "o(n²)", "o(n^2)", "o(2^n)", "o(n!)"}


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", s.lower()).strip()


def prose_of(text: str) -> str:
    """Text with fenced code blocks and inline code removed."""
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    return re.sub(r"`[^`]*`", " ", text)


def word_count(text: str) -> int:
    return len(prose_of(text).split())


def contains_term(text: str, term: str) -> bool:
    t = norm(term)
    if re.fullmatch(r"[a-z0-9 '\-]+", t):
        return re.search(r"(?<![a-z0-9])" + re.escape(t) + r"(?:s|es)?(?![a-z0-9])", norm(text)) is not None
    return t in norm(text)


def check(lesson_id: str, data: dict) -> list[str]:
    errs: list[str] = []
    e = lambda m: errs.append(f"{lesson_id}: {m}")
    bites = data.get("bites")
    gloss = data.get("glossary")
    if not isinstance(bites, list) or not (8 <= len(bites) <= 24):
        e(f"needs 8-24 bites (has {len(bites) if isinstance(bites, list) else 'none'})")
        return errs
    if not isinstance(gloss, list) or len(gloss) < 10:
        e(f"needs a glossary of 10+ terms (has {len(gloss) if isinstance(gloss, list) else 'none'})")
        gloss = gloss if isinstance(gloss, list) else []

    terms: dict[str, str] = {}
    for g in gloss:
        if not (isinstance(g, dict) and isinstance(g.get("term"), str) and g["term"].strip() and isinstance(g.get("meaning"), str) and len(g["meaning"].split()) >= 4):
            e(f"glossary entry needs a term and a meaning of 4+ words: {g!r}"[:200])
            continue
        k = norm(g["term"])
        if k in terms:
            e(f"glossary term listed twice: {g['term']}")
        terms[k] = g["term"]

    listed: Counter = Counter()
    no_explain = 0
    quizzes = 0
    answer_pos: Counter = Counter()
    all_prose = []
    for i, b in enumerate(bites):
        tag = f"bite {i + 1}"
        if not isinstance(b, dict):
            e(f"{tag} is not an object"); continue
        for k in ("emoji", "title", "body"):
            if not (isinstance(b.get(k), str) and b[k].strip()):
                e(f"{tag} missing {k}")
        body = b.get("body", "") or ""
        wc = word_count(body)
        if not (80 <= wc <= 420):
            e(f"{tag} '{b.get('title')}' body is {wc} words (80-420)")
        ex = b.get("explain")
        ex_text = ""
        if ex is None:
            if i not in (0, len(bites) - 1):
                no_explain += 1
        elif not (isinstance(ex, dict) and all(isinstance(ex.get(k), str) and len(ex[k].split()) >= 6 for k in ("what", "how", "why"))):
            e(f"{tag} explain needs what, how and why (6+ words each)")
        else:
            ex_text = " ".join(ex[k] for k in ("what", "how", "why"))
        text = body + " " + ex_text
        all_prose.append(prose_of(text))
        for w in b.get("words", []) or []:
            if not isinstance(w, str) or norm(w) not in terms:
                e(f"{tag} lists word '{w}' that is not in the glossary")
                continue
            listed[norm(w)] += 1
            if not contains_term(text, w):
                e(f"{tag} lists '{w}' but never uses or explains it in that bite")
        q = b.get("quiz")
        if q is not None:
            ok = (isinstance(q, dict) and isinstance(q.get("q"), str) and q["q"].strip() and isinstance(q.get("options"), list)
                  and 2 <= len(q["options"]) <= 4 and all(isinstance(o, str) and o.strip() for o in q["options"])
                  and isinstance(q.get("answer"), int) and 0 <= q["answer"] < len(q["options"]) and isinstance(q.get("why"), str) and len(q["why"].split()) >= 6)
            if not ok:
                e(f"{tag} has a malformed quiz")
            else:
                quizzes += 1
                answer_pos[q["answer"]] += 1
                if len(set(norm(o) for o in q["options"])) != len(q["options"]):
                    e(f"{tag} quiz has duplicate options")
        for code in re.findall(r"```python\n(.*?)```", body, flags=re.S):
            try:
                ast.parse(code)
            except SyntaxError as ex2:
                e(f"{tag} has a Python block that does not parse: {ex2.msg} (line {ex2.lineno})")
        if re.search(r"\$[^$\n]+\$|\\frac|\\cdot|\\log|\\sum", body + ex_text):
            e(f"{tag} uses LaTeX; write plain maths")

    if no_explain > 2:
        e(f"{no_explain} middle bites have no explain card (max 2)")
    if quizzes < 0.75 * len(bites):
        e(f"only {quizzes}/{len(bites)} bites have a quiz (need 75%)")
    if quizzes >= 6 and answer_pos and answer_pos.most_common(1)[0][1] > 0.7 * quizzes:
        e(f"quiz answers are mostly in position {answer_pos.most_common(1)[0][0]}; vary them")
    for k, n in listed.items():
        if n > 1:
            e(f"'{terms[k]}' is listed in {n} bites' words (list it once, where it first appears)")
    for k, t in terms.items():
        if listed[k] == 0:
            e(f"glossary term '{t}' is not listed in any bite's words")
    if not re.search(r"recap", bites[-1].get("title", ""), re.I):
        e("last bite must be titled 'Recap: ...'")

    prose = " ".join(all_prose)
    for j in sorted(set(JARGON)):
        if contains_term(prose, j) and not any(j == t or contains_term(t, j) or contains_term(j, t) for t in terms):
            e(f"uses '{j}' but no glossary term explains it")
    for m in sorted(set(norm(x) for x in re.findall(r"O\([^)]{1,20}\)", prose))):
        if m in BIG_O_NEEDS_TERM and m not in terms and not (m == "o(n^2)" and "o(n²)" in terms) and not (m == "o(n²)" and "o(n^2)" in terms):
            e(f"uses {m.upper().replace('O(', 'O(')} but it is not a glossary term")
    if re.search(r"\bO\(", prose) and "big-o" not in terms:
        e("uses Big-O notation but 'Big-O' is not a glossary term")
    return errs


def load_merged() -> dict[str, dict]:
    out = {}
    for f in LESSON_FILES:
        for l in json.loads((ROOT / "content" / f).read_text()):
            out[l["id"]] = l
    return out


def main(argv: list[str]) -> int:
    targets: list[tuple[str, dict]] = []
    merged = None
    it = iter(argv)
    for a in it:
        if a == "--lesson":
            merged = merged or load_merged()
            lid = next(it)
            if lid not in merged:
                print(f"{lid}: no such lesson"); return 2
            targets.append((lid, merged[lid]))
        elif a == "--all":
            merged = merged or load_merged()
            targets += [(k, v) for k, v in merged.items() if v.get("bites")]
        else:
            p = Path(a)
            targets.append((p.stem, json.loads(p.read_text())))
    if not targets:
        print(__doc__); return 2
    bad = 0
    for lid, data in targets:
        errs = check(lid, data)
        for x in errs:
            print(x)
        if errs:
            bad += 1
        else:
            words = sum(word_count(b["body"]) for b in data["bites"])
            print(f"{lid}: OK ({len(data['bites'])} bites, {len(data['glossary'])} terms, {words} words)")
    print(f"{len(targets) - bad}/{len(targets)} lessons pass")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
