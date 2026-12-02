const e={id:"ai-landscape",unitId:"ai-tools",order:1,title:"The landscape",summary:"AI coding tools come in three main kinds: inline completion inside your editor (such as GitHub Copilot), AI-native editors that can change many files and answer questions about a codebase (such as Cursor), and terminal agents that edit files and run commands and tests across a whole project (such as Claude Code). All of them are fast and all of them make confident mistakes, so the valuable human skills are scoping the task, reviewing the output and verifying it. This lesson explains how each kind works, which tasks suit it, and how to prepare one specific story for each.",keyPoints:["Inline completion (GitHub Copilot) suggests code as you type; it suits small, local edits where you already know the shape of the code.","An AI-native editor (Cursor) adds multi-file edits and chat about the codebase; it suits refactors across several files you are actively reading.","A terminal agent (Claude Code) reads the project, edits files and runs commands and tests; it suits larger tasks with a clear acceptance test and a way to verify.","All of them are built on large language models that predict plausible text, so they produce confident mistakes such as invented functions and boundary bugs.","Generating code is now cheap; the scarce skill is directing (tight scope, context, tests), reviewing every line and verifying by running tests, because you are accountable for what ships.","A specific story names the task, the tool, what you asked, what came back, what was wrong, how you noticed, how you verified and the outcome."],body:"",resources:[{title:"Claude Code documentation",url:"https://code.claude.com/docs",type:"article",free:!0},{title:"GitHub Copilot documentation",url:"https://docs.github.com/en/copilot",type:"article",free:!0},{title:"Cursor documentation",url:"https://cursor.com/docs",type:"article",free:!0},{title:"AI coding assistants compared (2026)",url:"https://www.techinterview.org/post/3233475093/ai-coding-assistants-2026-comparison/",type:"article",free:!0}],video:{youtubeId:"dMSZ0WcK1oI",title:"A very subjective comparison of Claude Code, OpenCode, Cursor & GitHub Copilot",channel:"Maximilian Schwarzmüller"},check:[{q:"Explain the practical difference between an inline-completion assistant, an AI-native editor and a terminal agent, and give a task that suits each.",rubric:["Inline completion (Copilot) suggests code as you type; it suits small, local edits where you already know the shape of the code.","An AI-native editor (Cursor) adds multi-file edits and codebase chat; it suits refactors that span several files you are actively reading.","A terminal agent (Claude Code) edits files, runs commands and tests across a repo; it suits larger tasks with a clear acceptance test and a way to verify.","All of them produce confident mistakes, so the human's job is scoping, reviewing and verifying."]},{q:"Why does the lesson say your value is in directing, reviewing and verifying rather than in generating code? What would an interviewer be listening for?",rubric:["Generation is now cheap; the scarce skill is knowing what to ask for and recognising when the output is wrong.","Directing means scoping a task tightly and giving the tool the context and tests it needs.","Reviewing and verifying mean reading every line and running tests, because you are accountable for what ships.","An interviewer wants a specific example of catching a tool's mistake, which demonstrates judgement."]},{q:"Describe one specific story you could tell about using each kind of tool well. What makes a story 'specific' enough?",rubric:["Names the task, the tool, what you asked for and what came back.","Includes what the tool got wrong or incomplete and how you noticed.","States how you verified the final result (tests, reading the diff, running it) and the outcome.","Avoids 'I use it all the time' and instead shows one concrete decision you made."]}],bites:[{emoji:"🧞",title:"The brilliant assistant who sometimes makes things up",body:`Imagine you hire an assistant who has read **millions** of documents and types at lightning speed. You ask for a letter, and seconds later you get a polished draft. Most of it is excellent. ✨

But every so often, the assistant confidently quotes a regulation that **doesn't exist**, or gets a date slightly wrong, in exactly the same calm, professional tone as everything else. No blush, no hesitation, no warning.

If you sign the letter without reading it, the mistake is **yours**.

So the assistant's speed is only valuable if you:
1. know **what to ask for**, and
2. can **spot the errors**.

**AI coding tools** are that assistant. **AI** stands for *artificial intelligence*: computer programs that do tasks we'd normally think need human intelligence, such as writing. An AI coding tool is software that writes, edits or explains **code** (the written instructions that tell a computer what to do), either from your instructions or from what you're typing.

**In this lesson you'll learn:**
- what these tools are underneath, and why their mistakes sound so sure of themselves,
- the **three main kinds** of tool, and which jobs suit each,
- why your real value is **directing, reviewing and verifying**, not typing,
- how to tell a **specific story** about using each kind well, the thing interviewers actually listen for.

It assumes you've never used one. Every term gets explained. Let's meet your new assistant. 🤝`,words:["AI","AI coding tool","code"],quiz:{q:"In the assistant story, when is the assistant's speed actually valuable?",options:["Always, because fast is good","Only when you know what to ask for and can spot its errors","Only for letters, never for code"],answer:1,why:"Speed plus unnoticed mistakes just produces wrong work faster. The value comes from pairing the speed with your judgement."}},{emoji:"🏢",title:"Why this matters for your interviews",explain:{what:"Interviews now treat AI tools in two opposite ways: some rounds grade how well you use them, others forbid them entirely.",how:"Per the lesson's evidence, Meta and Google run AI-assisted coding rounds that grade how you direct the tool and check its output, while Amazon can disqualify and Microsoft forbids AI use unless permitted.",why:"You need to master the tools and stay able to code without them, and you must ask the recruiter what's allowed so you don't fail a round on a rule you didn't know."},body:`Mupiwa, the engineer whose advice this app is built on, told you to be familiar with tools such as **Copilot** and **Claude Code**. The evidence since then goes further:

| Company | What the source evidence says |
|---|---|
| Meta | Rolling out an **AI-assisted coding round** to all software engineering roles in 2026 |
| Google | Piloting one for junior and mid-level roles |
| Amazon | Can **disqualify** candidates who use AI during interviews |
| Microsoft | Forbids it unless explicitly permitted |

A **coding round** is an interview where you solve a programming problem while the interviewer watches. In an **AI-assisted** one, you're allowed to use an AI tool, and both Meta and Google grade **how you direct the tool and check its output**, not just whether the final code works.

A **pilot** is a small trial run before a company decides whether to roll something out widely.

Notice the split. 🔀 Some companies *want* to see you use AI well. Others will *disqualify* you for using it at all. So you need two skills at once:

1. **Know the tools well**: what each kind is for, how to steer it, how to catch its mistakes.
2. **Be able to code without them**, because many rounds forbid them.

And since rules differ, always ask the **recruiter** (the person at the company who organises your interviews) what is allowed before each round.`,words:["coding round","AI-assisted","pilot","recruiter"],quiz:{q:"You're about to start a coding round at a company you haven't checked. What should you do about AI tools?",options:["Use them, since every company allows them now","Ask the recruiter beforehand what is allowed","Never mention AI at all"],answer:1,why:"Rules differ: some rounds grade AI use, others disqualify you for it. Asking first is the only safe move."}},{emoji:"🔮",title:"Under the hood: a super-powered autocomplete",explain:{what:"A large language model (LLM) is the engine inside every AI coding tool: a program trained on huge amounts of text and code to predict what should come next.",how:"Given your prompt and whatever context it can see, it predicts a likely next piece of text, adds it, and repeats until the answer is complete.",why:"Predicting what's likely makes it superb at common patterns and the general shape of a solution, but likely isn't the same as correct, so its output is plausible rather than verified."},body:`You know how your phone suggests the next word as you text? Type *"see you"* and it offers *"tomorrow"*. That's prediction from patterns: lots of people typed "see you tomorrow". 📱

Every AI coding tool runs on a much, much bigger version of that idea, called a **large language model**, or **LLM**.

An LLM is a program that has been **trained** (shown huge amounts of example text and code so it learns the patterns) to **predict what text should come next**. To write code, it predicts a likely next piece, adds it, predicts the next piece, adds it, over and over:

\`\`\`text
You give it:   def add(a, b):
It predicts:   def add(a, b):
                   return          <- likely next piece
It predicts:   def add(a, b):
                   return a + b    <- likely next piece
\`\`\`

Two words you'll need:
- A **prompt** is the instruction or question you give the tool, like *"write a function that combines overlapping time slots"*.
- **Context** is all the information the tool can see while answering: your prompt, the file you have open, other files it has read, error messages.

More useful context means better predictions. If the tool can't see that your project already has a helper for dates, it may write a new one.

Here's the key fact to hold on to: 🔑 an LLM produces output that is **plausible** (it looks like what usually comes next), not output that is **verified** (checked to be true). It doesn't, by itself, know whether its answer is correct. That single fact explains everything in the next bite.`,words:["large language model","LLM","trained","prompt","context","plausible","verified"],quiz:{q:"Which statement about an LLM is true?",options:["It checks every answer against the truth before replying","It only copies code it has seen exactly","It predicts plausible text, which may or may not be correct"],answer:2,why:"An LLM predicts what's likely to come next. That's often right, but nothing in the prediction itself guarantees correctness."}},{emoji:"😎",title:"Why the mistakes sound so sure",explain:{what:"Confident mistakes are wrong outputs, such as invented functions or off-by-one loops, that look exactly as polished as correct ones.",how:"Because the LLM writes what is plausible, it can call a function that sounds real but doesn't exist, or write a common-looking loop that's wrong at the first or last item, in the same tone as correct code.",why:"There's no warning sign in the style, so the only defence is checking: reading carefully and running tests. That's why your judgement stays essential."},body:`Because the LLM produces what's **plausible**, its typical mistakes are things that *look* right:

**1. Invented functions.** A **function** is a named, reusable chunk of code that does one job. A **library** is a collection of ready-made functions someone else wrote that you can use. If a function called \`parse_date_safe\` *would* be a plausible name in some library, the model may simply call it, even though it doesn't exist. This is called a **hallucination**: output that looks right but is false.

**2. Boundary bugs.** A **bug** is a mistake that makes code behave wrongly. A **loop** is code that repeats the same steps, for example once per item in a list. Loops written a certain way are common, so the model may write one that's **off by one** (one step too far or too short) at the **boundary**, the very first or last item, for your particular case.

**3. And the killer detail:** 😬 it states all of this with exactly the same calm certainty as its correct output. There's no hesitant tone of voice that warns you, no "um, I'm not sure about this line".

| Output | How it looks | Actually |
|---|---|---|
| Correct line | Neat, confident | ✅ right |
| Invented function | Neat, confident | ❌ doesn't exist |
| Off-by-one loop | Neat, confident | ❌ drops the last item |

Can you tell them apart by looking? Not by style. Only by **checking**.

Some tools reduce this by **running** code and tests and reading the results, which is why tools that can run tests are powerful. But nothing removes the need for **you** to check. 🔍`,words:["function","library","hallucination","bug","loop","off by one","boundary"],quiz:{q:"An AI tool calls a library function you've never heard of, in perfectly tidy code. What's the safest assumption?",options:["It must exist, because the code looks professional","It might be a hallucination, so check it exists before trusting it","AI tools never invent functions"],answer:1,why:"Tidy style tells you nothing about correctness. Plausible-sounding invented functions are a classic LLM mistake, so verify it."}},{emoji:"🗂️",title:"Three kinds of tool: learn the categories",explain:{what:"AI coding tools come in three main categories: inline completion, AI-native editors and terminal agents.",how:"Inline completion suggests code as you type in your editor; an AI-native editor is a whole editor built around AI that can edit many files and answer codebase questions; a terminal agent works in your project from the terminal, editing files and running commands and tests.",why:"Products keep changing, but the categories stay useful: knowing them lets you pick the right tool for a task and explain your choice in an interview."},body:`AI coding products change fast and copy each other's features. For example, Copilot now has chat and agent features too. So **don't memorise feature lists**; learn the three **categories** and what each is good for.

First, three places a programmer works:

- An **IDE** (*integrated development environment*) is the program you write code in, like a word processor built for code. VS Code and PyCharm are examples. An **editor** is the same idea, sometimes simpler.
- The **terminal** is a text-only app where you type commands like \`python app.py\` (run my program) or \`pytest\` (run my tests) instead of clicking.
- The **codebase** (or **repository**, "repo" for short) is all the files of a project, tracked with **version control**: a tool that records every change so you can see history and undo mistakes.

Now the three kinds of AI tool, from smallest reach to biggest:

| Kind | Example | Where it lives | Reach |
|---|---|---|---|
| **Inline completion** | GitHub Copilot | Inside your editor | The next line or function you're typing |
| **AI-native editor** | Cursor | It *is* the editor | Several files at once, plus questions about the codebase |
| **Terminal agent** | Claude Code | The terminal, in your project | The whole repo: edits files, runs commands and tests |

Think of them as a spell-checker 🖊️, a co-editor 📝 and a research assistant you send off with a task 🧑‍🔬. Each step up does more per instruction, and each needs a different kind of checking. The next three sections take them one at a time.`,words:["IDE","editor","terminal","codebase","repository","repo","version control"],quiz:{q:"Why learn the three categories rather than each product's feature list?",options:["Features change constantly and products copy each other, but the categories stay useful","Feature lists are secret","Only one product will survive"],answer:0,why:"Products borrow each other's features month to month. The categories (completion, AI-native editor, terminal agent) and what each suits are what stay true."}},{emoji:"✍️",title:"Kind 1: inline completion (GitHub Copilot)",explain:{what:"Inline completion (such as GitHub Copilot) suggests the next line or rest of a function in grey text as you type, which you accept with Tab.",how:"It reads the code around your cursor as context, predicts what you're likely to type next, and shows it as a grey suggestion you can accept, ignore or edit.",why:"It's ideal for small local edits where you already know the shape of the code, because you see each line as it appears. The danger is accepting lines you didn't actually read."},body:`**How it works.** As you type in your editor, it suggests the next line, or even the rest of a function, in **grey text**. Press **Tab** to accept, keep typing to ignore it, or accept and then edit. It also offers a chat panel inside the editor.

\`\`\`text
You type:     def total_price(items):
Grey ghost:       return sum(item["price"] for item in items)
                  ^ press Tab to accept
\`\`\`

**What it suits:** small, **local** edits (affecting just the lines in front of you) where you **already know the shape** of the code:
- finishing a loop you've started,
- writing a test that looks like the test just above it,
- filling in **boilerplate**: repetitive, predictable code that has to be there but takes no thought, like a list of 20 country codes.

Because you're typing right alongside it, you see every line the moment it appears. That's its safety feature: the chunks are small enough to read.

**Its risk:** ⚠️ Tab is *so* easy to press. Accept, accept, accept... and suddenly you've taken lines you never really read. It's like nodding along in a conversation you've stopped listening to.

**The habit:** read each suggestion as if a stranger wrote it, because effectively one did.`,words:["inline completion","GitHub Copilot","Tab","local edit","boilerplate"],quiz:{q:"Which task suits inline completion best?",options:["Renaming a concept across 15 files","Adding validation and tests across a whole project","Finishing a list of 20 country codes you've started typing"],answer:2,why:"It's a small, local, repetitive edit where you know the pattern and see each line appear. Multi-file and whole-project jobs suit the other two kinds."}},{emoji:"🧑‍💻",title:"Kind 2: the AI-native editor (Cursor)",explain:{what:"An AI-native editor (such as Cursor) is a code editor built around AI that can answer questions about the codebase and propose edits across several files.",how:"You ask a question or request a change; it reads the relevant files and shows proposed changes as diffs, file by file, which you accept or reject.",why:"It's ideal for refactors and caller updates spanning files you're reading, but long diffs tempt you to accept everything at once, which is when unwanted changes slip in."},body:`**How it works.** An **AI-native editor** is an editor built *around* AI from the start, not with AI bolted on. Beyond completion, you can:

- **ask questions about the whole codebase**: *"where is the user's email checked?"*
- **ask for edits across several files at once**, which it shows as **diffs** for you to accept or reject, file by file.

A **diff** is the list of lines added and removed by a change:

\`\`\`text
billing.py
-    total = charge(customer_id)
+    total = charge(account_id)
\`\`\`

Lines starting with \`-\` were removed; lines with \`+\` were added. Reading the diff is how you see **exactly** what a tool changed.

**What it suits:** changes that span **several files you're actively reading**:
- a **refactor**: restructuring code without changing what it does, like renaming a concept everywhere it's used,
- updating every **caller** of a function (each place that uses it) after the function's **signature** changed (its name and the inputs it expects),
- understanding unfamiliar code before you change it.

**Its risk:** ⚠️ multi-file diffs are **long**. After the fourth file of correct-looking changes, it's tempting to click "accept all". That's exactly when the one wrong change slips through.

**The habit:** read the diff **file by file**, and reject any file whose change you didn't expect.`,words:["AI-native editor","Cursor","diff","refactor","caller","signature"],quiz:{q:"A function's inputs changed and 12 files call it. Which kind of tool fits best?",options:["An AI-native editor, reading each file's diff before accepting","Inline completion, one line at a time","No tool; it can't be done"],answer:0,why:"The change spans many files and you want to review each one. That's the AI-native editor's home ground. Inline completion only sees what you're typing."}},{emoji:"🤖",title:"Kind 3: the terminal agent (Claude Code)",explain:{what:"A terminal agent (such as Claude Code) runs in your project's terminal and works in a loop: reading code, editing files, running commands and tests, reading results and continuing.",how:"You give it a scoped task with an acceptance test; it makes changes, runs the test suite, reads failures, edits again, and repeats until the tests pass.",why:"It suits larger tasks with a clear way to verify, because it can check its own work against tests. But tests only prove what they check, and it can touch unexpected files, so you still read the diff."},body:`**How it works.** An **agent** is an AI tool that can **take actions on its own in a loop**, not just reply with text. You run a terminal agent in the terminal, inside your project. It:

\`\`\`text
1. reads the codebase
2. edits files
3. runs commands, such as the test suite
4. reads the results
5. if something failed, edits again ... and repeats
\`\`\`

It can also work with **Git** (the most common version control tool). It's slower per step than completion, but it does much more per step.

A **test** is code that checks other code behaves correctly; the **test suite** is all of a project's tests together. **Running the tests** is the main way to verify a change.

**What it suits:** larger, well-defined tasks where there's a clear **acceptance test** (a check that defines when the task is done) and a way to verify:

> *"Add input validation to these three endpoints; all existing tests must pass, and add tests for empty and malformed input."*

**Input validation** means checking incoming data is sensible before using it. An **endpoint** is one address in a web app that does one job, like "create a booking". **Malformed** input is broken data, like a date of "31/31/2026".

Because the agent can run the tests itself, it can keep going until they pass. 🔁

**Its risks:** ⚠️
- It can change **many files quickly**, including ones you didn't expect.
- **Passing tests only prove what the tests check.** If no test checks something, the agent can break it and still show green.

**The habit:** give it a tight task and an acceptance test, then **read the full diff** anyway.`,words:["agent","Git","test","test suite","acceptance test","input validation","endpoint","malformed"],quiz:{q:'The agent reports "all tests pass". What does that prove?',options:["Only that the behaviours the tests check are working","That the change is completely correct","That no files outside the task were touched"],answer:0,why:"Tests only check what they check. Anything untested could still be broken, and the agent may have edited unexpected files, so read the diff too."}},{emoji:"🧭",title:"Choosing the right tool for the job",explain:{what:"Choosing a tool means matching its reach to the task: completion for small local edits, an AI-native editor for multi-file changes, a terminal agent for larger tasks with tests.",how:"Ask how many files the task touches and how you'll verify it. One spot you're typing in: completion. Several files you'll read: editor. A whole module with a test suite as the safety net: agent.",why:"Picking the right category gets the speed benefit without losing control, and explaining that choice is exactly what interviewers ask about."},body:`Let's put the three side by side, then practise choosing.

| Kind | Example | Best for | Watch out for |
|---|---|---|---|
| Inline completion | GitHub Copilot | Small local edits, boilerplate | Accepting lines unread |
| AI-native editor | Cursor | Multi-file changes, codebase questions | Approving long diffs in bulk |
| Terminal agent | Claude Code | Larger tasks with tests to verify | Unexpected changes, weak tests |

**Practice round.** 🎯 For each task, which kind fits?

**(a) Finishing a dictionary of 20 country codes you've started typing.** (A **dictionary** in code is a set of labelled pairs, like \`"ZW": "Zimbabwe"\`.)
→ **Inline completion.** Small, local, repetitive, and you see each line appear. Still check the codes are right: a plausible-looking wrong code is exactly the kind of confident mistake LLMs make.

**(b) Updating every caller of a function whose inputs changed, across 12 files.**
→ **AI-native editor.** The change spans many files, and you want to read each file's diff before accepting it.

**(c) Adding **logging** (lines that record what the program is doing, for later investigation) and tests to a whole **module** (one file or folder of related code), with the existing test suite as a safety net.**
→ **Terminal agent.** It's a larger task with a clear acceptance test (existing tests pass, new tests added), and the agent can run the tests itself. You still read the full diff afterwards.

Notice the pattern: the **bigger the reach**, the more you rely on **tests and diff-reading** to keep it honest. 🔍`,words:["dictionary","logging","module"],quiz:{q:'Your task is "add tests and logging to the whole payments module; all existing tests must still pass". Best fit?',options:["Inline completion","A terminal agent, then read the full diff","Retype everything by hand without any checks"],answer:1,why:"It's a larger task with a clear acceptance test, which an agent can run itself. Reading the full diff afterwards covers what the tests don't."}},{emoji:"🧑‍✈️",title:"Your value, part 1: directing",explain:{what:"Directing means scoping a task tightly and giving the AI tool the context it needs: the signature, versions, existing libraries, error behaviour and the tests that define done.",how:'Before prompting, decide exactly what "done" looks like, then write it down: inputs, outputs, constraints and ideally tests. Give the tool that, not a vague wish.',why:"Generation is cheap; knowing what to ask for is not. A vague prompt gets plausible code for a slightly different problem, while a tight one leaves little room for wrong guesses."},body:`Here's the big shift. 🌍 **Generating code is now cheap.** Anyone can get a hundred lines in ten seconds. What's scarce is the **judgement** around it: knowing what to ask for, and recognising when the answer is wrong. That judgement has three parts: **directing**, **reviewing** and **verifying**. This bite is the first.

**Directing** means **scoping the task tightly**: making its **scope** (the exact boundaries of what's included) small and precise, and giving the tool the context it needs:

- the exact **function signature** (name and inputs),
- the **Python version** (Python is a popular programming language; different versions allow different things),
- the libraries **already in the project**,
- the **error behaviour** you want (what should happen with bad input?),
- and ideally, the **tests that define done**.

Compare:

| Vague prompt | Tight prompt |
|---|---|
| "Make the export work." | "In \`export.py\`, write \`export_bookings(bookings) -> str\` returning CSV text with header \`id,date,name\`. Use Python's built-in \`csv\` module (no new libraries). Raise \`ValueError\` on a booking with no date. These three tests must pass: ..." |

The vague prompt gets **plausible code that solves a slightly different problem**: maybe it writes a file instead of returning text, adds a library you don't use, or quietly skips bad rows.

The tight prompt leaves almost nothing to guess. 🎯 It's like briefing a builder with a drawing and measurements instead of saying "make the kitchen nicer".`,words:["directing","scope","Python"],quiz:{q:'Why does "make the export work" often produce the wrong code?',options:["The tool fills the gaps with plausible guesses, so it solves a slightly different problem","AI tools refuse short prompts","Exports can't be written by AI"],answer:0,why:"With no signature, format, constraints or tests, the tool guesses. Its guesses look reasonable but often don't match what you actually needed."}},{emoji:"🔍",title:"Your value, part 2: reviewing and verifying",explain:{what:"Reviewing means reading every line the tool produced; verifying means running the existing tests plus new tests for empty input, boundaries and error paths.",how:"Read the diff asking: did it do what I asked, anything I didn't ask, and do its function calls exist? Then run the tests and add the tricky-case tests tools tend to skip.",why:"They catch different problems, and you are accountable for whatever ships. Showing that you caught a tool's mistake is the strongest proof of judgement an interviewer can hear."},body:`**Reviewing** means **reading every line** of the output, the way you'd review a **pull request** (a teammate's proposed change, sent to you for checking before it joins the shared code) from a colleague who is **very fast but careless**. Ask:

- Does it do **what I asked**?
- Does it do anything I **didn't** ask? (Extra files changed? Behaviour quietly altered?)
- Do the functions it calls **actually exist**?

**Verifying** means **running it**:
- the **existing tests**, to check nothing broke,
- plus **new tests** for the cases tools tend to miss:
  - **empty input** (an empty list, a blank field),
  - **boundaries** (first item, last item, exactly at a limit),
  - **error paths**: what the code does when something goes wrong, like a missing file or a failed connection.

Why both? They catch different things:

| Problem | Caught by reviewing? | Caught by verifying? |
|---|---|---|
| Changed a file you didn't ask about | ✅ yes, you see it in the diff | maybe not, if no test covers it |
| Drops the last item of a list | maybe, if you trace carefully | ✅ yes, with a boundary test |
| Calls a function that doesn't exist | ✅ often | ✅ yes, it crashes when run |

And the rule underneath it all: ⚖️ **you are accountable for what ships, regardless of who or what typed it.** "The AI wrote it" is not an excuse anyone will accept.

That's why an interviewer asking about AI tools is listening for evidence of this judgement, and the most convincing evidence is a **specific example of catching a tool's mistake**.`,words:["reviewing","verifying","pull request","empty input","error path","accountable"],quiz:{q:"An interviewer asks how you use AI tools. What are they most listening for?",options:["How many hours a day you use them","A specific example of catching a tool's mistake and verifying the fix","Which product is the newest"],answer:1,why:"They want evidence of judgement. A concrete caught mistake proves you review and verify, rather than just pressing Tab."}},{emoji:"🐍",title:"A confident mistake, part 1: reading the code",explain:{what:"`chunks` is a short function, suggested by an AI tool, that should split a list into pieces of a given size; `chunks_fixed` is the corrected version.",how:"Both use `range` to produce start positions and slicing to cut one piece at each. The only difference is where the range stops: before `len(items) - size` versus before `len(items)`.",why:"Understanding each part lets you trace the code by hand, which is exactly how you catch a plausible-looking mistake that a glance would miss."},body:'You type `def chunks(items, size):` and inline completion offers the rest. `chunks` should split a list into pieces of length `size`, with a shorter last piece if needed. Here\'s the suggestion, plus a fixed version to compare:\n\n```python\ndef chunks(items, size):\n    return [items[i:i + size] for i in range(0, len(items) - size, size)]\n\n\ndef chunks_fixed(items, size):\n    return [items[i:i + size] for i in range(0, len(items), size)]\n\n\nprint(chunks([1, 2, 3, 4, 5, 6, 7], 3))\nprint(chunks_fixed([1, 2, 3, 4, 5, 6, 7], 3))\n```\n\nFirst, some Python words:\n\n- **`def`** starts a new function. `items` and `size` are its inputs.\n- **`return`** means *"hand this answer back"*.\n- A **list** is an ordered collection in square brackets, like `[1, 2, 3]`. Each item has a position number, counting from 0.\n- **`len(items)`** gives the length: how many items there are.\n- **`range(start, stop, step)`** produces numbers from `start`, jumping by `step`, stopping **before** `stop`. So `range(0, 10, 3)` gives 0, 3, 6, 9.\n- **Slicing**: `items[i:i + size]` cuts out the items from position `i` up to (not including) `i + size`. Slicing past the end is safe in Python; it just returns fewer items.\n- `[... for i in ...]` is a **list comprehension**: a one-line way to build a list, here *"one slice for each start position i"*.\n- **`print`** shows the result on screen.\n\nSo `chunks` makes start positions with `range(0, len(items) - size, size)`, stopping before `len(items) - size`. `chunks_fixed` is identical **except** its range stops before `len(items)`, so it includes **every** start position.\n\nOne small difference: `- size`. Does it matter? Make a guess before the next bite. 🤔',words:["def","return","list","len","range","slicing","list comprehension","print"],quiz:{q:"What numbers does `range(0, 4, 3)` produce?",options:["0, 3, 6","0 and 3","Only 0"],answer:1,why:"Start at 0, jump by 3 to get 3, then 6. But range stops before 4, and 6 is not less than 4, so 6 is left out: just 0 and 3."}},{emoji:"🕵️",title:"A confident mistake, part 2: the case of the missing 7",explain:{what:"A hand trace of the AI-suggested `chunks` function showing it silently drops the last chunk.",how:"Work out each value step by step: the range's stop is 7 − 3 = 4, so start positions are only 0 and 3, giving two chunks and losing the 7. With 6 items the stop is 3, so only one chunk survives.",why:"The bug hides behind correct-looking early output. Tracing, or a test that counts items in versus items out, exposes it, and that habit is what interviewers want to see."},body:"Let's trace the suggested `chunks` by hand on `[1, 2, 3, 4, 5, 6, 7]` with size 3:\n\n| Step | Value |\n|---|---|\n| `len(items) - size` | 7 − 3 = **4** |\n| `range(0, 4, 3)` | start positions 0, 3 (6 is not less than 4, so excluded) |\n| i = 0 | slice `[1, 2, 3]` |\n| i = 3 | slice `[4, 5, 6]` |\n| result | `[[1, 2, 3], [4, 5, 6]]`: **the 7 is silently lost** 😱 |\n\nThe fixed version uses `range(0, 7, 3)`, giving 0, 3, **6**, so the result is `[[1, 2, 3], [4, 5, 6], [7]]`. Running the code prints exactly that:\n\n```text\n[[1, 2, 3], [4, 5, 6]]\n[[1, 2, 3], [4, 5, 6], [7]]\n```\n\nIt's worse than one unlucky case. The suggested version **always loses the final chunk**. Try exactly 6 items: `range(0, 6 − 3, 3)` is `range(0, 3, 3)`, which gives only start position 0. So `[4, 5, 6]` disappears too, even though it's a perfectly full chunk.\n\n**Why is this so sneaky?** 🐍\n- It **looks professional**.\n- Its **first chunks are correct**, so glancing at the start of the output looks fine.\n- Checking only that *no chunk is longer than 3* would pass.\n\nOnly a check that **every item comes out**, such as comparing the total count (7 in, 7 out?), catches it.\n\nThat's a hallucination-style confident mistake in four lines of code, and exactly the kind of thing you can turn into an interview story.",words:["trace"],quiz:{q:"Using the suggested `chunks`, what does `chunks([1, 2, 3, 4, 5, 6], 3)` return?",options:["`[[1, 2, 3], [4, 5, 6]]`","`[[1, 2, 3]]`","`[]`"],answer:1,why:"len − size = 6 − 3 = 3, and range(0, 3, 3) gives only 0. So you get just the first chunk; the full second chunk [4, 5, 6] is lost."}},{emoji:"🧩",title:'What makes a story "specific"?',explain:{what:"A specific story is a short account of one real use of an AI tool that names the task, tool, ask, output, mistake, how you noticed, how you verified, and the outcome.",how:"Fill in all eight parts with checkable details (numbers, file names, the exact bug) and focus on one decision you made, instead of general claims about how often you use the tool.",why:'Interviewers are listening for judgement. A specific caught-mistake story proves it; "I use it all the time" proves nothing and can sound like dependence.'},body:`Interviewers don't want *"I use it all the time"*. That says nothing about judgement and can even sound like dependence. They want **one concrete story** that shows a decision you made.

A specific story has **eight parts**:

| # | Part | Question it answers |
|---|---|---|
| 1 | **Task** | What were you trying to do? |
| 2 | **Tool** | Which tool, and which kind? |
| 3 | **Ask** | What did you ask for? |
| 4 | **Output** | What came back? |
| 5 | **Mistake** | What was wrong or incomplete? |
| 6 | **Noticed** | How did you spot it? |
| 7 | **Verification** | How did you check the final result: tests, reading the diff, running it? |
| 8 | **Outcome** | What changed, and what do you do differently now? |

The test of "specific enough": **could someone check the details?** Real numbers, real file names, a real mistake.

| Vague ❌ | Specific ✅ |
|---|---|
| "I use Copilot a lot and it saves time." | "Copilot completed my \`chunks\` helper; a test with 250 records returned 200, so I found the range bug, fixed it and added boundary tests." |
| "AI is great for refactoring." | "Cursor's rename touched a CSV header a partner depended on; I rejected that file and pinned the header with a test." |

The vague versions could be said by anyone. The specific ones could only be said by someone who **actually did it** and **thought about it**. 🧠

The next three are fully worked stories, one for each kind of tool.`,words:["specific story"],quiz:{q:'Which part does the answer "I use Claude Code a lot for my projects" leave out?',options:["Almost all of them: no task, ask, output, mistake, noticing or verification","Only the tool's name","Nothing, it's complete"],answer:0,why:"It names a tool and nothing else. A specific story needs the task, what you asked, what came back, what was wrong, how you noticed and how you verified."}},{emoji:"📖",title:"Story 1: inline completion catches a batching bug",explain:{what:"A worked interview story about inline completion: a Copilot-suggested batching helper silently dropped the last partial batch.",how:"Tell it through the eight parts: task, tool, ask, output, mistake, how noticed (a 250-record test returning 200), verification (boundary tests at 0, 99, 100, 250) and outcome.",why:"It shows judgement with checkable details, the exact thing interviewers listen for, and it matches the kind of task inline completion suits: a small local helper."},body:`Here's a story, told the way you'd say it in an interview:

> *"I was writing a script to send records to an API in batches of 100. I used Copilot to complete a \`chunks\` helper. The suggestion looked right, but when I wrote a quick test with 250 records I got 200 back: the range stopped at \`len - size\`, so it dropped the last partial batch. I fixed the range, added tests for 0, 99, 100 and 250 records, and since then I always test helpers like this at the boundaries."*

Words: a **script** is a short program that does one job. A **record** is one item of data, like one customer. An **API** (*application programming interface*) is a way for one program to send requests to another, like a counter where programs hand over orders. Sending in **batches** means groups of 100 at a time rather than one by one.

**Check the maths** (every detail should be checkable): with 250 records, the buggy range is \`range(0, 250 − 100, 100)\` = \`range(0, 150, 100)\`, which gives start positions **0 and 100**. Two batches of 100 = **200 records**. The last 50 vanish. ✅ The story adds up.

**Commentary against the eight parts:**

| Part | In the story |
|---|---|
| Task | Batching records to send to an API |
| Tool | Copilot (inline completion) |
| Ask / output | Completed a \`chunks\` helper that looked right |
| Mistake | Dropped the last partial batch |
| Noticed | A test with a **non-round number** (250) |
| Verification | Four boundary tests: 0, 99, 100, 250 |
| Outcome | Fixed, plus a lasting habit |

Short, and every detail is checkable. Notice why 250 was a smart test number: a round 200 would have hidden the bug completely.`,words:["script","record","API","application programming interface","batch"],quiz:{q:"Why was testing with 250 records smarter than testing with 200?",options:["250 is a bigger number, so it's more thorough","A non-round number leaves a partial last batch, which the bug drops; 200 has no partial batch, so the bug hides","200 would crash the API"],answer:1,why:"With 200 the buggy range gives 0 and 100, two full batches, which looks right. Only a leftover partial batch reveals the bug."}},{emoji:"📖",title:"Story 2: the AI-native editor and the partner's file",explain:{what:"A worked interview story about an AI-native editor: a multi-file rename also changed a CSV header that an external partner relied on.",how:"The engineer read the proposed diff file by file, rejected the one risky change, accepted the rest, ran the test suite, and added a test pinning the header.",why:"It shows the key skill for multi-file tools: reading long diffs carefully instead of accepting them in bulk, and catching something out of scope that the tool couldn't know mattered."},body:`> *"In a group project we renamed \`customer_id\` to \`account_id\` across about 15 files. I used Cursor to propose the multi-file edit. Reading the diff file by file, I found it had also renamed a field in a CSV header that an external partner depended on, which would have broken their import. I rejected that file's change, accepted the rest, ran the test suite, and added a test that pins the CSV header so it cannot change by accident."*

Words: a **CSV** file (*comma-separated values*) is a simple text file of data with values separated by commas, which spreadsheets can open. Its **header** is the first line, naming each column: \`customer_id,date,amount\`. An **external partner** is another company using your data; their **import** is the program that reads your file into their system. If the header changes, their import can no longer find the column it expects. 💥

**Commentary:**

| Part | In the story |
|---|---|
| Task | Rename a concept across about 15 files |
| Tool | Cursor (AI-native editor) |
| Output | A multi-file diff |
| Mistake | Also renamed a CSV header someone **outside** the code relied on |
| Noticed | Reading the diff **file by file** instead of accepting all |
| Verification | Rejected that file, ran the suite, added a test that **pins** the header (fails if it ever changes) |
| Outcome | Partner's import kept working |

What makes it strong: the tool **couldn't have known** the header mattered. That knowledge lived outside the code. Only a human reading carefully could catch it, and the new test makes sure nobody (human or AI) changes it by accident later. 🔒`,words:["CSV","header","external partner","import"],quiz:{q:"Why couldn't the AI tool be expected to avoid renaming the CSV header?",options:["The tool can't read CSV files","The tool was broken","The fact that a partner depended on it lived outside the code, so it had no way to know"],answer:2,why:"The rename looked consistent within the code. The partner's dependence was knowledge only a human had, which is why reading the diff mattered."}},{emoji:"📖",title:"Story 3: the agent that swallowed errors",explain:{what:'A worked interview story about a terminal agent: it passed all tests but had wrapped a database call so that every error was swallowed and turned into "no bookings".',how:"The engineer gave a scoped task and acceptance test, then read the diff even though tests passed, spotted the catch-everything `except`, narrowed it, added a database-failure test and reran.",why:"It shows directing, plus not trusting green tests alone. Swallowed errors are a classic failure mode that tests often don't cover, so only reading the diff catches them."},body:`> *"I asked Claude Code to add input validation to three endpoints in my booking app, with the acceptance test that all existing tests pass and new tests cover empty and malformed input. It made the change and the tests passed. Reading the diff, I saw it had wrapped one database call in a try/except that swallowed every error and returned an empty list, so a database outage would have looked like 'no bookings'. I changed it to catch only the validation error, added a test that a database failure returns an error response, and reran everything."*

Words: a **database** is an organised store of information the app saves to and looks things up in. An **outage** is a period when something is down. An **exception** is Python's way of signalling that something went wrong. **\`try\` / \`except\`** means *"try this; if this kind of error happens, do that instead"*. To **swallow** an error is to catch it and carry on silently, as if nothing happened.

\`\`\`text
What the agent wrote (in effect):
    try:    get bookings from the database
    except: ANY error  ->  return []   (an empty list: "no bookings")
\`\`\`

So if the database went down, customers would see *"you have no bookings"* instead of an error. 😱 A lie that looks like a normal answer.

**Commentary:**

| Part | In the story |
|---|---|
| Directing | Clear scope (three endpoints) plus an acceptance test |
| Output | Tests passed |
| Mistake | Swallowed **every** error, hiding outages |
| Noticed | Reading the diff **despite** green tests |
| Verification | Narrowed the \`except\` to validation errors only, added a database-failure test, reran |

The lesson: **don't trust "tests pass" alone.** No test checked database failures, so the agent's mistake was invisible to the suite.`,words:["database","outage","exception","try/except","swallow"],quiz:{q:"Why did all the tests pass even though the code hid database outages?",options:["No test checked what happens when the database fails","The tests were deleted","Swallowing errors is always correct"],answer:0,why:"Tests only prove what they check. With no database-failure test, the hidden outage behaviour was invisible until someone read the diff."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Watch out for these. Each one has caught real engineers:

1. **"I use it all the time" as an interview answer.** It says nothing about judgement and can sound like dependence. **Instead:** tell one specific story with a caught mistake.
2. **Accepting completions without reading.** Tab is easy to press. **Instead:** read each suggestion as if a stranger wrote it.
3. **Treating passing tests as proof.** Tests only check what they check (remember the swallowed errors). **Instead:** read the diff too.
4. **Vague prompts.** They produce code for a slightly different problem. **Instead:** give the signature, constraints and the acceptance test.
5. **Using the tool where you can't judge the output.** If you don't understand an area yet, you can't review what it writes, and you skip the learning you need. **Instead:** learn the area first, then speed up with the tool.
6. **Letting your own skills fade.** Many interview rounds forbid AI tools. **Instead:** solve interview-style problems yourself first.
7. **Memorising product features.** They change monthly. **Instead:** know the three categories and the workflow: direct, review, verify.`,quiz:{q:"Which habit best protects you in a round that forbids AI tools?",options:["Memorising which product has which feature","Practising interview-style problems yourself, without the tool","Using the tool more at home"],answer:1,why:"Rounds that forbid AI test what you can do alone. Only practising without the tool keeps that skill sharp."}},{emoji:"🎤",title:"How this shows up in interviews",body:`AI tools come up in two ways:

**1. Behavioural rounds** (questions about how you've acted in real situations). Meta reportedly asks how you use AI in your engineering work, and any company may ask *"how do you use AI tools?"*

**2. AI-allowed coding rounds** (Meta's rollout, Google's pilot). You're graded on **directing** the tool and **validating** its output. Google's pilot document reportedly marks down **reliance on the AI without understanding**. Elsewhere, using AI can disqualify you, so **always ask the recruiter what's allowed**.

**What to say:** one sentence on each kind of tool and when you'd choose it, then **one specific story** with a caught mistake and how you verified the fix.

> *"I use inline completion for small local edits, an AI-native editor for multi-file changes I'm reading, and a terminal agent for bigger tasks with tests to verify. For example, Copilot once suggested a batching helper that dropped the last partial batch; a 250-record test returned 200, so I fixed the range and added boundary tests."*

**Follow-ups to expect:**

| They ask | You say |
|---|---|
| "When would you *not* use it?" | Security-sensitive code, areas I don't yet understand, or **confidential** code (private company code) where policy forbids it |
| "How do you know its output is right?" | Read the diff, run the tests, add boundary tests |
| "Which would you use for a large refactor?" | An AI-native editor or an agent, with tests to verify |

The common idea in every answer: **the tool generates; you direct, review, verify, and own the result.** 🧑‍✈️`,words:["behavioural round","confidential"],quiz:{q:'An interviewer asks, "When would you not use an AI tool?" Which is a strong answer?',options:['"Never, I always use it."','"Only when the internet is down."',`"For security-sensitive code, areas I don't understand yet, or confidential code where policy forbids it."`],answer:2,why:"It shows you weigh risk and your own ability to judge the output. Always using it suggests dependence, which some rounds explicitly mark down."}},{emoji:"🏁",title:"Recap: the AI tool landscape",body:`Here's what you now know:

- 🧞 AI coding tools are **fast assistants that make confident mistakes**. Their speed is only useful with your judgement attached.
- 🔮 Underneath is an **LLM** that predicts **plausible** text, not **verified** text, so mistakes (invented functions, off-by-one boundaries) look as polished as correct code.
- ✍️ **Inline completion** (GitHub Copilot) suggests code as you type: best for small **local** edits where you know the shape.
- 🧑‍💻 **AI-native editor** (Cursor) adds multi-file edits and codebase chat: best for refactors across files you're actively reading.
- 🤖 **Terminal agent** (Claude Code) edits files and runs commands and tests across the repo: best for larger tasks with a clear **acceptance test** and a way to verify.
- 🧑‍✈️ **Generation is cheap; judgement is scarce.** **Directing** = tight scope, context, tests. **Reviewing** = read every line. **Verifying** = run the tests, add boundary and error tests.
- ⚖️ **You are accountable** for what ships, whoever typed it.
- 📖 A **specific story** names the task, tool, ask, output, mistake, how you noticed, how you verified, and the outcome. Never just "I use it all the time".
- 🏢 Some rounds grade AI use; others forbid it. **Ask the recruiter**, and keep coding without it.

Next up: the **✅ Check** step. Explain these in your own words and get feedback. You've got this! 🎉`,quiz:{q:"Last one! Which sentence sums up the human's job with AI coding tools?",options:["Type faster than the tool","Direct the tool, review every line, verify by running tests, and own the result","Accept suggestions quickly to save time"],answer:1,why:"The tool generates; you scope the task, read the output, run the checks and remain accountable. That's the judgement interviewers look for."}}],glossary:[{term:"AI",meaning:"Short for artificial intelligence: computer programs that do tasks we would normally think need human intelligence, such as writing."},{term:"AI coding tool",meaning:"Software that writes, edits or explains code from your instructions or from what you are typing."},{term:"code",meaning:"The written instructions that tell a computer what to do."},{term:"coding round",meaning:"An interview where you solve a programming problem while the interviewer watches."},{term:"AI-assisted",meaning:"Done with the help of an AI tool. In an AI-assisted coding round you may use one, and how you use it is graded."},{term:"pilot",meaning:"A small trial run before deciding whether to roll something out widely."},{term:"recruiter",meaning:"The person at a company who organises your interviews and can tell you the rules for each round."},{term:"large language model",meaning:"A program trained on huge amounts of text and code to predict what text should come next. The engine inside AI coding tools."},{term:"LLM",meaning:"Short for large language model."},{term:"trained",meaning:"Taught by being shown huge amounts of examples, so the program learns the patterns in them."},{term:"prompt",meaning:"The instruction or question you give an AI tool."},{term:"context",meaning:"All the information an AI tool can see while answering: your prompt, open files, other files it has read and error messages."},{term:"plausible",meaning:"Looks likely or reasonable, whether or not it is actually true."},{term:"verified",meaning:"Checked and confirmed to be true or correct."},{term:"function",meaning:"A named, reusable chunk of code that does one job, taking inputs and giving back an answer."},{term:"library",meaning:"A collection of ready-made functions someone else wrote that you can use in your own code."},{term:"hallucination",meaning:"When an AI tool produces something that looks right but is false, such as calling a function that does not exist."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"loop",meaning:"Code that repeats the same steps, for example once for each item in a list."},{term:"off by one",meaning:"A mistake where code goes one step too far or stops one step too short, such as missing the last item."},{term:"boundary",meaning:"The edge of a range, such as the first or last item or exactly at a limit."},{term:"IDE",meaning:"Short for integrated development environment: the program you write code in, such as VS Code or PyCharm."},{term:"editor",meaning:"A program for writing and changing code; like an IDE, sometimes simpler."},{term:"terminal",meaning:"A text-only app where you control the computer by typing commands instead of clicking."},{term:"codebase",meaning:"All the files of a software project."},{term:"repository",meaning:"A project's files tracked with version control, including their history. Often shortened to repo."},{term:"repo",meaning:"Short for repository: a project's files tracked with version control."},{term:"version control",meaning:"A tool that records every change to a project's files so you can see the history and undo mistakes."},{term:"inline completion",meaning:"AI suggestions that appear in grey as you type, which you accept with a key such as Tab."},{term:"GitHub Copilot",meaning:"An AI coding tool whose main feature is inline completion inside your editor."},{term:"Tab",meaning:"The keyboard key usually used to accept an inline completion suggestion."},{term:"local edit",meaning:"A change that affects only the few lines in front of you, not other files."},{term:"boilerplate",meaning:"Repetitive, predictable code that has to be there but takes no real thought to write."},{term:"AI-native editor",meaning:"A code editor built around AI from the start, able to answer questions about the codebase and edit several files at once."},{term:"Cursor",meaning:"An AI-native code editor."},{term:"diff",meaning:"The list of lines added and removed by a change. Reading it shows exactly what was changed."},{term:"refactor",meaning:"Restructuring code without changing what it does, such as renaming something everywhere it is used."},{term:"caller",meaning:"A place in the code that uses a particular function."},{term:"signature",meaning:"A function's name and the inputs it expects."},{term:"agent",meaning:"An AI tool that takes actions on its own in a loop, such as editing files, running tests, reading results and continuing."},{term:"Git",meaning:"The most common version control tool."},{term:"test",meaning:"Code that checks other code behaves correctly."},{term:"test suite",meaning:"All of a project's tests together."},{term:"acceptance test",meaning:'A check that defines when a task is done, such as "all existing tests pass and the new empty-input test passes".'},{term:"input validation",meaning:"Checking incoming data is sensible before using it."},{term:"endpoint",meaning:"One address in a web app that does one job, such as creating a booking."},{term:"malformed",meaning:"Broken or wrongly shaped, such as a date of 31/31/2026."},{term:"dictionary",meaning:'In code, a set of labelled pairs, such as "ZW" paired with "Zimbabwe".'},{term:"logging",meaning:"Adding lines that record what a program is doing, so problems can be investigated later."},{term:"module",meaning:"One file or folder of related code within a project."},{term:"directing",meaning:"Scoping a task tightly and giving an AI tool the context and tests it needs."},{term:"scope",meaning:"The exact boundaries of a task: what is included and what is not. To scope tightly is to make it small and precise."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"reviewing",meaning:"Reading every line of a change to check it does what was asked and nothing else."},{term:"verifying",meaning:"Running code and tests to confirm it really works, including tricky cases."},{term:"pull request",meaning:"A proposed change sent to teammates to check before it joins the shared code."},{term:"empty input",meaning:"When code is given nothing to work with, such as an empty list."},{term:"error path",meaning:"What code does when something goes wrong, such as a missing file or failed connection."},{term:"accountable",meaning:"Responsible for the result and expected to answer for it, whoever or whatever did the typing."},{term:"def",meaning:"Python word that starts a new function."},{term:"return",meaning:'Python word meaning "hand this answer back".'},{term:"list",meaning:"An ordered collection of items in square brackets, such as [1, 2, 3]. Positions count from 0."},{term:"len",meaning:"Python's length tool: it counts the items in something."},{term:"range",meaning:"Python tool that produces numbers from a start, jumping by a step, stopping before a stop value."},{term:"slicing",meaning:"Cutting a piece out of a list, such as items[0:3] for the first three items."},{term:"list comprehension",meaning:"A one-line Python way to build a list, such as one slice for each start position."},{term:"print",meaning:"Python's instruction to show something on the screen."},{term:"trace",meaning:"To follow code by hand, step by step, writing down each value, to see what it really does."},{term:"specific story",meaning:"A short account of one real use of a tool, naming the task, tool, ask, output, mistake, how you noticed, how you verified and the outcome."},{term:"script",meaning:"A short program that does one job."},{term:"record",meaning:"One item of data, such as one customer or one booking."},{term:"API",meaning:"Short for application programming interface: a way for one program to send requests to another."},{term:"application programming interface",meaning:"The full name behind API: an agreed way for programs to talk to each other."},{term:"batch",meaning:"A group of items handled together, such as 100 records sent at once."},{term:"CSV",meaning:"Short for comma-separated values: a simple text file of data with values separated by commas."},{term:"header",meaning:"The first line of a CSV file, naming each column."},{term:"external partner",meaning:"Another company that uses your data or software."},{term:"import",meaning:"Here, the program a partner uses to read your file into their own system."},{term:"database",meaning:"An organised store of information that an app saves to and looks things up in."},{term:"outage",meaning:"A period when a system or part of it is down and not working."},{term:"exception",meaning:"Python's way of signalling that something went wrong while the code was running."},{term:"try/except",meaning:'Python code meaning "try this; if this kind of error happens, do that instead".'},{term:"swallow",meaning:"To catch an error and carry on silently as if nothing happened, hiding the problem."},{term:"behavioural round",meaning:"An interview round with questions about how you acted in real past situations."},{term:"confidential",meaning:"Private and not to be shared outside the company, such as a company's own code."}]};export{e as default};
