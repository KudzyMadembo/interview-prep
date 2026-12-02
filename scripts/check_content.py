#!/usr/bin/env python3
"""Validates every content JSON file: parses, unique ids, unit ids exist, basic shape. Run: npm run content:check"""
import json, sys, pathlib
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
        if name.startswith("problems"):
            for k in ("functionName", "starter", "solution", "tests", "hiddenTests", "complexity", "hints"):
                if k not in item: print(f"{name}: {iid} missing {k}"); errors += 1
    print(f"{name}: {len(data)} items")
print("OK" if errors == 0 else f"{errors} problem(s)")
sys.exit(1 if errors else 0)
