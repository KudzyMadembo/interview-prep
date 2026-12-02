# Content schema

All content is static JSON in `content/`, imported by the client at build time. Progress lives in the
server's SQLite database, never in these files. Every record has a stable string `id` (kebab-case).
All problem statements, tests and explanations are ORIGINAL text (LeetCode text is copyrighted);
link out to LeetCode/NeetCode by URL only. Python 3 only (Pyodide). SQL is SQLite dialect (sql.js).

## units.json  (29 units; the path)
```
{ "id": "arrays-strings", "order": 1, "track": "core" | "developer" | "analyst",
  "title": "Arrays and strings", "week": 1, "icon": "🧱",
  "summary": "one or two sentences", "mupiwa": "optional quote from the call this unit answers",
  "pillar": "ds" | "algo" | "conduct" | "resume" | "sdlc" | "ai" | "company" | "design" | "oop" | "testing" | "computing" | "sql" | "stats" | "experiments" | "pandas" | "metrics" | "cases" }
```
Unlocking is by `order` within the path plus the weekly boss mock (see app).

## lessons.json
```
{ "id": "arrays-basics", "unitId": "arrays-strings", "order": 1, "title": "...",
  "summary": "2-3 sentences", "keyPoints": ["..."],
  "body": "markdown, 300-900 words, teach it properly with small Python snippets",
  "resources": [ { "title": "...", "url": "https://...", "type": "article|video|course|book|tool|practice", "free": true } ],
  "video": { "youtubeId": "11-char id, verified via the YouTube oEmbed endpoint", "title": "...", "channel": "...", "start": 0 } | null,
  "check": [ { "q": "understanding question answered aloud or typed", "rubric": ["3-4 points a strong answer makes"] } ] }   # exactly 3; graded by the AI coach (kind "check"), average 6/10 passes the lesson
```
A lesson is a session: read, watch the lecture, then pass the check.

## exercises.json  (short Duolingo-style items; `snack: true` means fine on a phone in 5 minutes)
Common: `{ "id", "unitId", "type", "prompt": "markdown", "explanation": "markdown", "snack": true, "xp": 10 }`
- `mcq`:     `"options": ["..."], "answer": 0` (index) ; `"multi": false`
- `fill`:    prompt contains `___`; `"answer": ["accepted", "variants"]` (case-insensitive trim match)
- `order`:   `"items": ["step a", "step b", ...]` given in CORRECT order (app shuffles)
- `predict`: `"code": "python source", "answer": ["exact stdout", "variants"]`
- `bigo`:    `"code": "python source", "options": ["O(1)","O(log n)","O(n)","O(n log n)","O(n^2)","O(2^n)"], "answer": 2, "space": 0` (index into options for time and space)
- `fixbug`:  `"code": "buggy python defining function f", "tests": [{"args": [..], "expected": ..}]`, `"bugHint": "..."` (runs in Pyodide)
- `code`:    `"starter": "def f(...):\n    ...", "tests": [{"args": [..], "expected": ..}]` tiny function
- `sql`:     `"schema": "CREATE TABLE ...; INSERT ...;", "question": "...", "expected": [[row],[row]], "orderMatters": false, "solution": "SELECT ..."`
- `spoken`:  `"question": "behavioural/product question", "rubric": ["what a strong answer includes"], "company": "amazon" (optional), "principle": "Customer Obsession" (optional)` (voice or text answer, graded by the AI)

## problems.json  (full coding problems, LeetCode standard, the 5-step flow)
```
{ "id": "two-sum-indices", "unitId": "hashing", "pattern": "hashing", "order": 1,
  "title": "...", "difficulty": "easy|medium|hard",
  "statement": "markdown, ORIGINAL wording", "examples": [ { "input": "nums = [2,7,11,15], target = 9", "output": "[0,1]", "explanation": "..." } ],
  "constraints": ["1 <= n <= 10^5", "..."],
  "functionName": "two_sum", "starter": "from typing import List\n\ndef two_sum(nums: List[int], target: int) -> List[int]:\n    pass\n",
  "tests": [ { "args": [[2,7,11,15], 9], "expected": [0,1] } ],          # shown to the user (2-4)
  "hiddenTests": [ { "args": [...], "expected": ... } ],                  # 4-8, include edge cases
  "unordered": false,                                                     # compare as multiset if true
  "edgeCaseIdeas": ["empty input", "single element", "duplicates", "negative numbers"],   # for grading the user's own cases
  "hints": ["nudge", "stronger nudge", "near-solution"],
  "solution": "python source", "complexity": { "time": "O(n)", "space": "O(n)" },
  "complexityOptions": ["O(1)","O(log n)","O(n)","O(n log n)","O(n^2)"],
  "leetcodeUrl": "https://leetcode.com/problems/two-sum/", "videoUrl": "https://neetcode.io/problems/two-integer-sum",
  "clarifyingQuestions": ["Can the same element be used twice?", "..."] }
```
Patterns (16): arrays-strings, hashing, two-pointers, sliding-window, stack, queue-monotonic, linked-list, binary-search, sorting, trees-bfs-dfs, heap, graphs, backtracking, dp-1d, dp-2d, tries-intervals-bits.

## sql.json  (50 exercises, analyst)
Same as exercise type `sql` but standalone with `"difficulty"` and `"topic": "select|join|aggregate|subquery|window|cte|dates|strings"`.

## design.json  (20 prompts)
```
{ "id": "url-shortener", "title": "Design a URL shortener", "level": "intro|standard|hard", "prompt": "...",
  "requirements": ["functional", "..."], "scaleNumbers": ["100M URLs/day", "..."],
  "components": ["API gateway", "..."], "deepDives": ["ID generation", "..."], "pitfalls": ["..."],
  "readUrl": "https://..." }
```

## behavioural.json
```
{ "id": "amz-co-1", "company": "amazon|google|meta|microsoft|apple|general", "principle": "Customer Obsession" (amazon only),
  "question": "...", "lookingFor": ["..."], "starNotes": "how to shape the STAR answer" }
```

## companies.json
```
{ "id": "google", "name": "Google", "process": ["..."], "codingStyle": "...", "designStyle": "...", "behavioural": "...",
  "analystNotes": "...", "newGradBar": "...", "sources": [{"title","url"}] }
```

## flashcards.json
`{ "id", "unitId", "q": "markdown", "a": "markdown" }`
