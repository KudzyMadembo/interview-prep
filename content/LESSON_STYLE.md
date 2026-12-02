# How lessons are written

The reader is Kudzai, a new graduate. Assume they know basic Python syntax (variables, if, for, functions, lists, dicts) and nothing else. Every lesson must make sense on its own, read cold, without earlier lessons, a textbook or the video. Longer is fine; unclear is not.

## Rules
1. **Define before you use.** Every technical term is explained in plain words the first time it appears, even ones that feel basic (index, pointer, node, hash, recursion, O(n), query, p-value, latency, stakeholder). If a term needs another term, define that one first.
2. **Start from the problem, not the answer.** Open with what goes wrong without this idea, using an everyday analogy (a library shelf, a queue at a shop, a phone book). Then show the naive approach, why it is slow or fragile, and how the idea fixes it.
3. **Show, step by step.** Every technique gets a worked example traced by hand: a small concrete input and the state after each step, as a markdown table or a small text diagram in a ```text block. Never skip steps ("and so on") in the first trace.
4. **Code is explained, not just shown.** After each code block, walk through it line by line or block by block in prose: what each line does and why it is there. Keep code short and in Python 3 (SQL for SQL lessons, SQLite dialect).
5. **Complexity is derived, not stated.** When a lesson mentions O(...) say what is being counted, count it on the example, and explain what happens at 1,000, 1 million and 1 billion items.
6. **Name the traps.** A "Common mistakes" section lists the mistakes beginners really make, each with why it happens and how to avoid it.
7. **Connect to the interview.** An "Interview angle" section says how this shows up, what to say out loud, and what follow-up questions to expect.
8. **Teach the check.** The lesson's three check questions and their rubrics are graded after reading. Every rubric point must be taught explicitly somewhere in the body.
9. **Plain maths.** No LaTeX. Write `n * (n - 1) / 2` in code formatting or plain words.

## Required sections (in this order, extra sections welcome)
- An untitled opening of 2-4 paragraphs: the problem, the analogy, what you will be able to do after reading.
- `## Words you need` — a short glossary of every term the lesson uses, each 1-2 sentences.
- One or more teaching sections building the idea up (named for what they teach).
- `## Worked example` — at least one full hand trace (more for algorithm lessons).
- Code with line-by-line explanation (inside the teaching or worked-example sections).
- `## Common mistakes`
- `## Interview angle`
- `## Recap` — 5-8 bullets.
- `## Try it` — 1-3 exercises. Put each answer inside `<details><summary>Show answer</summary> ... </details>` with a blank line after `<summary>` so the markdown inside renders.

Non-coding lessons (interview conduct, resume, STAR, SDLC, AI tools, company prep, metrics, case studies) follow the same shape: the worked example is an annotated sample (a dialogue, a resume line before and after, a STAR answer, a metric-drop investigation) with commentary on why each part works.

Length: 1,500-3,500 words of prose (code not counted). Check with `python3 -I scripts/verify_lessons.py`.

---

# Bite format (v3, current)

Every lesson's reading is a `bites` array plus a `glossary`. The long `body` stays as an archive; the app shows bites. The finished example to copy is `ds-arrays` in `content/lessons-core.json`: read it fully before writing any other lesson.

## Who is reading
A smart first-year university student from a **non-computing** major (think economics, biology, history). They are capable and want real understanding, but they know **nothing** about computing: not what memory is, not what a loop, function, index or database is, not what "O(n)" means. Talk to them like an excellent teaching assistant: friendly, clear, precise, a little playful, never childish, never condescending, and never skipping a step. They should never have to guess, deduce or google anything.

## The rules
1. **One idea per bite.** 80-400 words of body each (code not counted is fine). Usually 12-20 bites per lesson.
2. **What, how, why, always.** Every teaching bite has an `explain` card answering, in plain words:
   - `what`: what is it? (a one-or-two-sentence definition)
   - `how`: how does it work, mechanically, step by step?
   - `why`: why does it matter, and why does it work that way?
   Only the opening hook, the recap, and at most two others (e.g. "traps" or "interview") may skip it. The body then gives the story, the worked example and the details. Never leave a "why" implied.
3. **Every term explained.** Any word a non-computing student might not know (technical words, abbreviations, Python keywords, maths words like "logarithm", business words like "stakeholder") is (a) explained in plain words in the bite where it first appears, (b) listed in that bite's `words`, and (c) defined in the lesson `glossary` (1-2 sentences, plain English, no new jargon inside the definition). Every glossary term is listed in exactly one bite's `words`: the bite where it first appears. Python keywords and symbols count (`def`, `return`, `for`, `while`, `//`, `+=`, `%`, `len`, `None`, `True`).
4. **Derive, don't assert.** Show where numbers come from: count the steps on a small example, show the sum, then scale it to 1,000 / 1 million / 1 billion. If you say "about n × n ÷ 2", show the 1 + 2 + ... + n table first.
5. **Worked examples by hand.** Every technique gets a small concrete example traced step by step (markdown table or a ```text diagram). No "and so on" in the first trace.
6. **Code is explained line by line** right after it's shown, in plain words, including what each keyword means. Keep code short, Python 3 (SQLite SQL for SQL lessons). Every Python block must be valid Python.
7. **Everyday analogies** (lockers, queues at a shop, a phone book, a lift, the higher/lower game) open each new idea, then the precise version follows. Analogies support the explanation; they never replace it.
8. **Fun.** A playful title and one emoji per bite, a hook that opens with a scenario or puzzle, light humour, "🤯"-style moments when a number is surprising. Never at the expense of clarity.
9. **Quick check.** At least three quarters of bites end with a `quiz`: 3 options (2-4 allowed), `answer` is the 0-based index of the right one, `why` explains the right answer and why the tempting wrong one is wrong. Vary which position is right. Questions test understanding (predict, calculate, choose), not trivia.
10. **Teach the Check.** The lesson's three `check` questions are graded afterwards. Every rubric point must be taught explicitly in some bite.
11. **Required arc:** a hook bite first (the problem, the scenario, what you'll be able to do); teaching bites; a worked-example bite for each technique; a "traps" bite (common mistakes: why they happen, how to avoid them); an "interview" bite (what to say out loud, follow-ups to expect); and a last bite titled "Recap: ..." with 6-10 bullets.
12. **Plain maths.** No LaTeX. Write `n × n ÷ 2` or `n * (n - 1) / 2`.

## JSON shape
```json
{
  "bites": [
    {
      "emoji": "⚡",
      "title": "The instant-jump trick",
      "explain": { "what": "...", "how": "...", "why": "..." },
      "body": "markdown...",
      "words": ["address", "index"],
      "quiz": { "q": "...", "options": ["...", "...", "..."], "answer": 1, "why": "..." }
    }
  ],
  "glossary": [ { "term": "address", "meaning": "..." } ]
}
```
Check a lesson with `python3 -I scripts/verify_bites.py <file.json>` (a file holding the object above) or `python3 -I scripts/verify_bites.py --lesson <id>` (a lesson already merged into content).
