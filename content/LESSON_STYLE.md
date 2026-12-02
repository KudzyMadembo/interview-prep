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
