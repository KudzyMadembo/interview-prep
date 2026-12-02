#!/usr/bin/env python3
"""Verify a problems JSON file: run every problem's reference solution against its tests.

Usage: python3 -I scripts/verify_problems.py content/problems-a.json [--schema]

For each problem the `solution` source is exec'd in a fresh namespace, `functionName` is
looked up and called with each test's positional `args`, and the result is compared with
`expected` (as a multiset when `unordered` is true; floats with a small tolerance).
With --schema it also checks the required keys, counts and that every unitId exists in
content/units.json. Exits non-zero if anything fails.
"""
import copy
import json
import math
import os
import sys

REQUIRED = [
    "id", "unitId", "pattern", "order", "title", "difficulty", "statement", "examples",
    "constraints", "functionName", "starter", "tests", "hiddenTests", "unordered",
    "edgeCaseIdeas", "hints", "solution", "complexity", "complexityOptions",
    "leetcodeUrl", "clarifyingQuestions",
]


def canon(value):
    """Canonical form so that unordered comparison can sort heterogeneous lists."""
    return json.dumps(value, sort_keys=True)


def equal(got, expected, unordered):
    if isinstance(expected, float) or isinstance(got, float):
        if isinstance(got, bool) or isinstance(expected, bool):
            return got == expected
        try:
            return math.isclose(float(got), float(expected), rel_tol=1e-9, abs_tol=1e-9)
        except (TypeError, ValueError):
            return False
    if isinstance(expected, bool) or isinstance(got, bool):
        return type(got) is type(expected) and got == expected
    if isinstance(expected, list) and isinstance(got, (list, tuple)):
        got = list(got)
        if unordered:
            return sorted(map(canon, got)) == sorted(map(canon, expected))
        if len(got) != len(expected):
            return False
        return all(equal(g, e, False) for g, e in zip(got, expected))
    return got == expected


def check_schema(problems, units_path):
    errors = []
    unit_ids = set()
    if os.path.exists(units_path):
        with open(units_path) as f:
            unit_ids = {u["id"] for u in json.load(f)}
    seen_ids = set()
    for p in problems:
        pid = p.get("id", "<no id>")
        for key in REQUIRED:
            if key not in p:
                errors.append(f"{pid}: missing key {key}")
        if pid in seen_ids:
            errors.append(f"{pid}: duplicate id")
        seen_ids.add(pid)
        if unit_ids and p.get("unitId") not in unit_ids:
            errors.append(f"{pid}: unknown unitId {p.get('unitId')}")
        if p.get("difficulty") not in ("easy", "medium", "hard"):
            errors.append(f"{pid}: bad difficulty {p.get('difficulty')}")
        if not 2 <= len(p.get("tests", [])) <= 4:
            errors.append(f"{pid}: {len(p.get('tests', []))} visible tests (want 2-4)")
        if not 4 <= len(p.get("hiddenTests", [])) <= 8:
            errors.append(f"{pid}: {len(p.get('hiddenTests', []))} hidden tests (want 4-8)")
        if len(p.get("hints", [])) != 3:
            errors.append(f"{pid}: {len(p.get('hints', []))} hints (want 3)")
        if not 3 <= len(p.get("clarifyingQuestions", [])) <= 6:
            errors.append(f"{pid}: {len(p.get('clarifyingQuestions', []))} clarifying questions (want 3-6)")
        if not 3 <= len(p.get("edgeCaseIdeas", [])) <= 6:
            errors.append(f"{pid}: {len(p.get('edgeCaseIdeas', []))} edge case ideas (want 3-6)")
        opts = p.get("complexityOptions", [])
        if len(opts) != 5:
            errors.append(f"{pid}: {len(opts)} complexityOptions (want 5)")
        if p.get("complexity", {}).get("time") not in opts:
            errors.append(f"{pid}: time complexity {p.get('complexity', {}).get('time')} not in complexityOptions")
        words = len(p.get("statement", "").split())
        if not 60 <= words <= 150:
            errors.append(f"{pid}: statement has {words} words (want 60-150)")
        if f"def {p.get('functionName')}(" not in p.get("starter", ""):
            errors.append(f"{pid}: starter does not define {p.get('functionName')}")
        if "pass" not in p.get("starter", ""):
            errors.append(f"{pid}: starter has no pass")
    return errors


def run_tests(problems):
    failures = []
    total = 0
    for p in problems:
        pid = p["id"]
        ns = {}
        try:
            exec(p["solution"], ns)
            fn = ns[p["functionName"]]
        except Exception as exc:  # noqa: BLE001
            failures.append(f"{pid}: solution failed to load: {exc!r}")
            continue
        for kind in ("tests", "hiddenTests"):
            for idx, t in enumerate(p.get(kind, [])):
                total += 1
                args = copy.deepcopy(t["args"])
                try:
                    got = fn(*args)
                except Exception as exc:  # noqa: BLE001
                    failures.append(f"{pid} {kind}[{idx}] args={t['args']!r}: raised {exc!r}")
                    continue
                if not equal(got, t["expected"], p.get("unordered", False)):
                    failures.append(
                        f"{pid} {kind}[{idx}] args={t['args']!r}: expected {t['expected']!r}, got {got!r}"
                    )
    return failures, total


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    path = sys.argv[1]
    with open(path) as f:
        problems = json.load(f)
    if not isinstance(problems, list):
        print("file is not a JSON array")
        sys.exit(1)

    errors = []
    if "--schema" in sys.argv:
        units_path = os.path.join(os.path.dirname(os.path.abspath(path)), "units.json")
        errors = check_schema(problems, units_path)
        for e in errors:
            print("SCHEMA:", e)

    failures, total = run_tests(problems)
    for fmsg in failures:
        print("FAIL:", fmsg)

    from collections import Counter
    counts = Counter(p.get("pattern") for p in problems)
    print(f"{len(problems)} problems, {total} test cases run, {len(failures)} failures, {len(errors)} schema errors")
    print("per pattern:", dict(counts))
    sys.exit(1 if failures or errors else 0)


if __name__ == "__main__":
    main()
