#!/usr/bin/env python3
"""Validates every content JSON file: parses, unique ids, unit ids exist, basic shape. Run: npm run content:check"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "content"
units = {u["id"] for u in json.load(open(root / "units.json"))}
files = ["lessons-core", "lessons-developer", "lessons-analyst", "exercises-core", "exercises-analyst", "sql",
         "problems-a", "problems-b", "flashcards-core", "flashcards-analyst", "design", "behavioural", "companies"]
seen = {}
errors = 0
for name in files:
    path = root / f"{name}.json"
    try:
        data = json.load(open(path))
    except Exception as e:
        print(f"{name}: cannot parse: {e}"); errors += 1; continue
    if not isinstance(data, list):
        print(f"{name}: not a list"); errors += 1; continue
    for i, item in enumerate(data):
        iid = item.get("id")
        if not iid:
            print(f"{name}[{i}]: missing id"); errors += 1; continue
        if iid in seen:
            print(f"{name}: duplicate id {iid} (also in {seen[iid]})"); errors += 1
        seen[iid] = name
        if "unitId" in item and item["unitId"] not in units:
            print(f"{name}: {iid} has unknown unitId {item['unitId']}"); errors += 1
        if name.startswith("lessons"):
            v = item.get("video")
            if v is not None:
                if not (isinstance(v, dict) and re.fullmatch(r"[A-Za-z0-9_-]{11}", str(v.get("youtubeId", ""))) and v.get("title") and v.get("channel")):
                    print(f"{name}: {iid} has a malformed video"); errors += 1
            c = item.get("check")
            if c is not None:
                if not (isinstance(c, list) and 2 <= len(c) <= 4 and all(isinstance(x, dict) and x.get("q") and isinstance(x.get("rubric"), list) and 2 <= len(x["rubric"]) <= 5 for x in c)):
                    print(f"{name}: {iid} has a malformed check"); errors += 1
            g = item.get("glossary")
            if g is not None and not (isinstance(g, list) and all(isinstance(t, dict) and t.get("term") and t.get("meaning") for t in g)):
                print(f"{name}: {iid} has a malformed glossary"); errors += 1
            b = item.get("bites")
            if b is not None:
                if not (isinstance(b, list) and len(b) >= 4):
                    print(f"{name}: {iid} bites must be a list of 4+"); errors += 1
                else:
                    for j, x in enumerate(b):
                        if not (isinstance(x, dict) and x.get("title") and x.get("emoji") and isinstance(x.get("body"), str) and x["body"].strip()):
                            print(f"{name}: {iid} bite {j} needs title, emoji and body"); errors += 1; continue
                        if x.get("words") is not None and not (isinstance(x["words"], list) and all(isinstance(w, str) and w for w in x["words"])):
                            print(f"{name}: {iid} bite {j} has malformed words"); errors += 1
                        ex = x.get("explain")
                        if ex is not None and not (isinstance(ex, dict) and all(isinstance(ex.get(k), str) and ex[k].strip() for k in ("what", "how", "why"))):
                            print(f"{name}: {iid} bite {j} explain needs what, how and why"); errors += 1
                        qz = x.get("quiz")
                        if qz is not None and not (isinstance(qz, dict) and qz.get("q") and isinstance(qz.get("options"), list) and 2 <= len(qz["options"]) <= 5
                                                   and isinstance(qz.get("answer"), int) and 0 <= qz["answer"] < len(qz["options"]) and qz.get("why")):
                            print(f"{name}: {iid} bite {j} has a malformed quiz"); errors += 1
        if name.startswith("problems"):
            for k in ("functionName", "starter", "solution", "tests", "hiddenTests", "complexity", "hints"):
                if k not in item: print(f"{name}: {iid} missing {k}"); errors += 1
    print(f"{name}: {len(data)} items")
print("OK" if errors == 0 else f"{errors} problem(s)")
sys.exit(1 if errors else 0)
