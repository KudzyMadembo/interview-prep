#!/usr/bin/env python3
"""Verify an exercises JSON file against content/SCHEMA.md.

Usage: python3 -I scripts/verify_exercises.py content/exercises-core.json

Checks:
  * valid JSON array, ids unique and kebab-case, unitId exists in units.json
  * required common keys, xp / snack conventions
  * mcq:     answer indexes options
  * fill:    prompt contains ___ and answer is a non-empty list
  * order:   3-7 items
  * predict: runs `code` in a subprocess and compares stripped stdout to answer[0]
  * bigo:    answer and space index into options
  * fixbug:  execs `solution` and runs `tests`; also checks the buggy `code` fails >= 1 test
  * code:    execs `solution` and runs `tests`; starter defines the function
  * spoken:  question and a 3-5 item rubric
Exit status 0 when clean, 1 otherwise.
"""
import io
import json
import os
import re
import signal
import subprocess
import sys
from contextlib import redirect_stdout

ID_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
XP = {"mcq": 5, "fill": 5, "order": 10, "predict": 10, "bigo": 10, "spoken": 10, "fixbug": 15, "code": 15, "sql": 10}
COMMON = ("id", "unitId", "type", "prompt", "explanation", "snack", "xp")


class Timeout(Exception):
    pass


def _alarm(signum, frame):
    raise Timeout("timed out")


def normalise(v):
    """Make tuples/lists comparable the way JSON would see them."""
    if isinstance(v, (list, tuple)):
        return [normalise(x) for x in v]
    if isinstance(v, dict):
        return {str(k): normalise(x) for k, x in v.items()}
    if isinstance(v, set):
        return sorted(normalise(x) for x in v)
    return v


def run_tests(source, tests, fn_name, timeout=10):
    """Exec `source`, call fn_name with each test's args, return list of failure strings."""
    failures = []
    ns = {}
    signal.signal(signal.SIGALRM, _alarm)
    signal.alarm(timeout)
    try:
        with redirect_stdout(io.StringIO()):
            exec(compile(source, "<solution>", "exec"), ns)
        fn = ns.get(fn_name)
        if not callable(fn):
            return ["function %r not defined" % fn_name]
        for i, t in enumerate(tests):
            args = json.loads(json.dumps(t["args"]))  # fresh copy per test
            try:
                with redirect_stdout(io.StringIO()):
                    got = fn(*args)
            except Exception as e:  # noqa: BLE001
                failures.append("test %d raised %s: %s" % (i, type(e).__name__, e))
                continue
            if normalise(got) != normalise(t["expected"]):
                failures.append("test %d: args=%r expected=%r got=%r" % (i, t["args"], t["expected"], got))
    except Timeout:
        failures.append("timed out after %ds" % timeout)
    except Exception as e:  # noqa: BLE001
        failures.append("exec raised %s: %s" % (type(e).__name__, e))
    finally:
        signal.alarm(0)
    return failures


def run_predict(code, timeout=10):
    try:
        p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=timeout)
    except subprocess.TimeoutExpired:
        return None, "timed out"
    if p.returncode != 0:
        return None, "exited %d: %s" % (p.returncode, p.stderr.strip().splitlines()[-1] if p.stderr.strip() else "")
    return p.stdout.strip(), None


def main(path):
    errors = []
    with open(path, encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, list):
        print("ERROR: top level is not a JSON array")
        return 1

    units_path = os.path.join(os.path.dirname(os.path.abspath(path)), "units.json")
    with open(units_path, encoding="utf-8") as fh:
        unit_ids = {u["id"] for u in json.load(fh)}

    seen_ids = set()
    per_unit, per_type = {}, {}

    for n, ex in enumerate(data):
        where = "#%d %s" % (n, ex.get("id", "<no id>"))

        def err(msg):
            errors.append("%s: %s" % (where, msg))

        for k in COMMON:
            if k not in ex:
                err("missing key %r" % k)
        eid, unit, typ = ex.get("id", ""), ex.get("unitId", ""), ex.get("type", "")
        if eid in seen_ids:
            err("duplicate id")
        seen_ids.add(eid)
        if not ID_RE.match(eid or ""):
            err("id is not kebab-case")
        if unit not in unit_ids:
            err("unknown unitId %r" % unit)
        if typ not in XP:
            err("unknown type %r" % typ)
            continue
        per_unit[unit] = per_unit.get(unit, 0) + 1
        per_type[typ] = per_type.get(typ, 0) + 1
        if ex.get("xp") != XP[typ]:
            err("xp should be %d for %s" % (XP[typ], typ))
        if ex.get("snack") is not (typ not in ("fixbug", "code")):
            err("snack should be %r for %s" % (typ not in ("fixbug", "code"), typ))
        if not str(ex.get("explanation", "")).strip():
            err("empty explanation")
        if not str(ex.get("prompt", "")).strip():
            err("empty prompt")

        if typ == "mcq":
            opts = ex.get("options")
            if not isinstance(opts, list) or len(opts) < 2:
                err("mcq needs >= 2 options")
            elif not isinstance(ex.get("answer"), int) or not 0 <= ex["answer"] < len(opts):
                err("mcq answer does not index options")
            if len(set(map(str, opts or []))) != len(opts or []):
                err("mcq options contain duplicates")
        elif typ == "fill":
            if "___" not in ex.get("prompt", ""):
                err("fill prompt lacks ___")
            ans = ex.get("answer")
            if not isinstance(ans, list) or not ans or not all(isinstance(a, str) and a.strip() for a in ans):
                err("fill answer must be a non-empty list of strings")
        elif typ == "order":
            items = ex.get("items")
            if not isinstance(items, list) or not 3 <= len(items) <= 7:
                err("order needs 3-7 items")
            elif len(set(items)) != len(items):
                err("order items contain duplicates")
        elif typ == "predict":
            ans = ex.get("answer")
            if not isinstance(ans, list) or not ans:
                err("predict answer must be a non-empty list")
            elif not isinstance(ex.get("code"), str):
                err("predict needs code")
            else:
                got, perr = run_predict(ex["code"])
                if perr:
                    err("predict code failed: %s" % perr)
                elif got != ans[0].strip():
                    err("predict stdout mismatch: expected %r got %r" % (ans[0], got))
        elif typ == "bigo":
            opts = ex.get("options")
            if not isinstance(opts, list) or len(opts) < 2:
                err("bigo needs options")
            else:
                for key in ("answer", "space"):
                    if not isinstance(ex.get(key), int) or not 0 <= ex[key] < len(opts):
                        err("bigo %s does not index options" % key)
            if not isinstance(ex.get("code"), str) or not ex["code"].strip():
                err("bigo needs code")
        elif typ in ("fixbug", "code"):
            fn = ex.get("functionName", "f")
            tests = ex.get("tests")
            if not isinstance(tests, list) or not 3 <= len(tests) <= 5:
                err("%s needs 3-5 tests" % typ)
                tests = tests or []
            for t in tests:
                if not isinstance(t, dict) or "args" not in t or "expected" not in t or not isinstance(t["args"], list):
                    err("malformed test %r" % (t,))
            if not isinstance(ex.get("solution"), str):
                err("%s needs a solution" % typ)
            else:
                for f_ in run_tests(ex["solution"], tests, fn):
                    err("solution: " + f_)
            if typ == "fixbug":
                if not isinstance(ex.get("code"), str):
                    err("fixbug needs code")
                elif not run_tests(ex["code"], tests, fn):
                    err("buggy code passes every test; the bug is not exercised")
                if not str(ex.get("bugHint", "")).strip():
                    err("fixbug needs bugHint")
            else:
                starter = ex.get("starter")
                if not isinstance(starter, str) or ("def %s(" % fn) not in starter:
                    err("code starter must define %s" % fn)
        elif typ == "spoken":
            if not str(ex.get("question", "")).strip():
                err("spoken needs question")
            rub = ex.get("rubric")
            if not isinstance(rub, list) or not 3 <= len(rub) <= 5:
                err("spoken rubric needs 3-5 items")
            if ex.get("company") == "amazon" and not ex.get("principle"):
                err("amazon spoken item needs a principle")

    print("exercises: %d" % len(data))
    print("per unit:")
    for u in sorted(per_unit):
        print("  %-30s %d" % (u, per_unit[u]))
    print("per type:")
    for t in sorted(per_type):
        print("  %-10s %d" % (t, per_type[t]))
    if errors:
        print("\n%d error(s):" % len(errors))
        for e in errors:
            print("  " + e)
        return 1
    print("\nOK: no errors")
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1]))
