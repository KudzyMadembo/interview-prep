"""Throwaway checker for content/problems-b.json.

Usage: python3 -I scripts/verify_problems_b.py content/problems-b.json

For every problem it execs `solution`, calls `functionName` with each test's args
(visible and hidden) and compares to `expected`. For `unordered` problems both sides
are normalised by sorting (inner lists first when elements are lists, then the outer).
It also checks the file parses as JSON, that every unitId exists in content/units.json,
and a few schema-shape rules.
"""
import copy
import json
import os
import sys


def normalise(value):
    if isinstance(value, list):
        if value and all(isinstance(v, list) for v in value):
            return sorted(sorted(v) for v in value)
        return sorted(value)
    return value


def same(expected, actual, unordered):
    if unordered:
        return normalise(expected) == normalise(actual)
    return expected == actual


def main(path):
    with open(path) as f:
        problems = json.load(f)
    units_path = os.path.join(os.path.dirname(os.path.abspath(path)), "units.json")
    with open(units_path) as f:
        unit_ids = {u["id"] for u in json.load(f)}

    failures = 0
    required = ["id", "unitId", "pattern", "order", "title", "difficulty", "statement", "examples",
                "constraints", "functionName", "starter", "tests", "hiddenTests", "unordered",
                "edgeCaseIdeas", "hints", "solution", "complexity", "complexityOptions",
                "leetcodeUrl", "videoUrl", "clarifyingQuestions"]
    seen_ids = set()
    for p in problems:
        pid = p.get("id", "<no id>")
        for key in required:
            if key not in p:
                print("FAIL %s: missing key %s" % (pid, key))
                failures += 1
        if pid in seen_ids:
            print("FAIL %s: duplicate id" % pid)
            failures += 1
        seen_ids.add(pid)
        if p["unitId"] not in unit_ids:
            print("FAIL %s: unknown unitId %s" % (pid, p["unitId"]))
            failures += 1
        if not (2 <= len(p["tests"]) <= 4):
            print("FAIL %s: %d visible tests" % (pid, len(p["tests"])))
            failures += 1
        if not (4 <= len(p["hiddenTests"]) <= 8):
            print("FAIL %s: %d hidden tests" % (pid, len(p["hiddenTests"])))
            failures += 1
        if p["complexity"]["time"] not in p["complexityOptions"] or len(p["complexityOptions"]) != 5:
            print("FAIL %s: complexityOptions must have 5 entries including the correct time" % pid)
            failures += 1
        if p["difficulty"] not in ("easy", "medium", "hard"):
            print("FAIL %s: bad difficulty" % pid)
            failures += 1

        # the starter must at least compile
        try:
            compile(p["starter"], pid + ".starter", "exec")
        except SyntaxError as e:
            print("FAIL %s: starter does not compile: %s" % (pid, e))
            failures += 1

        namespace = {}
        try:
            exec(p["solution"], namespace)
        except Exception as e:  # noqa: BLE001
            print("FAIL %s: solution raised on exec: %r" % (pid, e))
            failures += 1
            continue
        fn = namespace.get(p["functionName"])
        if fn is None:
            print("FAIL %s: solution does not define %s" % (pid, p["functionName"]))
            failures += 1
            continue
        for kind, tests in (("test", p["tests"]), ("hidden", p["hiddenTests"])):
            for i, t in enumerate(tests):
                args = copy.deepcopy(t["args"])
                try:
                    actual = fn(*args)
                except Exception as e:  # noqa: BLE001
                    print("FAIL %s %s[%d]: raised %r for args %s" % (pid, kind, i, e, t["args"]))
                    failures += 1
                    continue
                # round-trip through JSON so tuples/floats compare the way the app will see them
                actual = json.loads(json.dumps(actual))
                if not same(t["expected"], actual, p.get("unordered", False)):
                    print("FAIL %s %s[%d]: args=%s expected=%s got=%s" % (pid, kind, i, t["args"], t["expected"], actual))
                    failures += 1

    by_pattern = {}
    for p in problems:
        by_pattern[p["pattern"]] = by_pattern.get(p["pattern"], 0) + 1
    print("problems per pattern:", json.dumps(by_pattern, indent=None))
    print("total:", len(problems))
    if failures:
        print("%d FAILURE(S)" % failures)
        return 1
    print("ALL PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
