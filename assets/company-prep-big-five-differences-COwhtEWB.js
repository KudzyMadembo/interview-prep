const e={id:"company-prep-big-five-differences",unitId:"company-prep",order:2,title:"What Google, Meta, Amazon, Microsoft and Apple each test at the new-grad level",summary:"Google, Meta, Amazon, Microsoft and Apple all test the same fundamentals at the new-graduate level, but they differ in pace, format and how much weight they put on behavioural answers. This lesson explains each company's publicly reported process in plain terms and the one adjustment to make for each, then shows how to use your recruiter's answers to spend your final week on the round where you are weakest. Processes change and some details are reported rather than official, so always confirm with your recruiter.",keyPoints:["The fundamentals are the same everywhere: clarify, solve with the right data structure, state complexity, test, communicate.","Google: interviewers write detailed feedback for a hiring committee that never meets you, so narrate reasoning, trade-offs and complexity for every version, and practise extending your own solutions.","Meta: speed; the screen has about 35 minutes of coding for two problems in a plain editor with no running code, so practise without autocomplete, talk continuously and recognise common patterns fast.","Amazon: Leadership Principles are its hiring bar and are tested in every interview, with a Bar Raiser on entry-level loops; map each STAR story to principles, prepare extra stories including a failure and a disagreement, and put numbers in results.","Microsoft: team-specific loops with coding, a project walkthrough and a senior 'as-appropriate' interviewer; practise testing and extending solutions and describing a project component by component.","Apple: no standard loop; each team sets its own, often with debugging and design; depth on anything on your resume matters most.","Ask every recruiter what the rounds are and whether an IDE, running code or AI tools are allowed, then give your final week to the weakest round."],body:"",resources:[{title:"Google Careers: How we hire",url:"https://www.google.com/about/careers/applications/how-we-hire/",type:"article",free:!0},{title:"Amazon Leadership Principles",url:"https://www.amazon.jobs/content/en/our-workplace/leadership-principles",type:"article",free:!0},{title:"Tech Interview Handbook: Coding interview preparation",url:"https://www.techinterviewhandbook.org/coding-interview-prep/",type:"article",free:!0},{title:"Tech Interview Handbook: Behavioural interview guide",url:"https://www.techinterviewhandbook.org/behavioral-interview/",type:"article",free:!0}],video:{youtubeId:"WSRAsKwjJMI",title:"Software Engineering Interview Process at Each FAANG",channel:"Codebagel"},check:[{q:"Explain how you would adjust the same coding preparation for a Google loop versus a Meta loop, and why.",rubric:["Google rewards algorithmic depth and clean reasoning aloud, because written interviewer feedback goes to a hiring committee; practise explaining trade-offs and complexity follow-ups.","Meta rewards speed: two medium problems in about 35 minutes, usually without an IDE, so practise without autocomplete and keep talking while coding.","For Google, slow down and verify; for Meta, know the common patterns well enough to recognise them instantly.","Both still test fundamentals; the difference is pacing and what is weighted."]},{q:"Why does Amazon pair every round with Leadership Principles questions, and how should that change how you prepare your STAR stories?",rubric:["Amazon treats the principles as its hiring bar, so behavioural evidence is collected in every round, not in a separate interview.","Map each prepared story to one or two principles so you can pick quickly when a principle-shaped question comes.","Prepare more stories than for other companies and include a failure and a disagreement, since those are asked directly.","Results should carry numbers, which matches Amazon's data-driven culture."]},{q:"What is the one question you should ask every recruiter before a loop, and how would the answer change your final week of preparation?",rubric:["Ask what the rounds are and whether AI tools or an IDE are allowed; recruiters will tell you.","If no IDE, practise in a plain editor or document and get used to typing without autocomplete.","If there is a design-lite or testing round (Microsoft, Apple), prepare to talk about testing and extending a solution.","Knowing the round structure lets you allocate the final week to the weakest round rather than spreading effort evenly."]}],bites:[{emoji:"🍽️",title:"Five restaurants, five kinds of cook",body:`Imagine five restaurants, all hiring cooks. Every one needs someone who can handle a knife, cook food safely and keep time. But:

- 🥪 one is a **fast lunch counter**, where speed matters most,
- 🍷 one is a **fine-dining kitchen**, where every plate is judged by a head chef who **never met you**,
- 🤝 one cares as much about **how you work with the team** as how you cook,
- 🏘️ one **varies by which kitchen** you join,
- 🔍 one wants you to **explain every technique you claim**.

A smart cook keeps the same basics but practises a little differently for each.

The **big five** tech companies (Google, Meta, Amazon, Microsoft and Apple) are like that. The **fundamentals** that Mupiwa (the engineer whose advice anchors this app) stressed are the same everywhere. What differs is the **pace**, the **format**, and how much each company weighs **behavioural** answers (answers about how you've worked with people in the past).

Knowing the differences lets you spend your last week or two on the **right adjustment**, rather than on more of the same.

**In this lesson:** what's publicly reported about each company's hiring for new graduates, one adjustment per company, and how to turn your recruiter's answers into a final-week plan.

⚠️ **A warning first.** Hiring processes change. Several details here come from candidate reports and news coverage rather than official pages, and teams within one company differ. Treat this as a **map**, and your recruiter as the **authority** for your own interview.`,words:["big five","fundamentals","behavioural"],quiz:{q:"According to the lesson, what differs between the big five companies at the new-grad level?",options:["The fundamentals they test","Pace, format and how much weight goes on behavioural answers","Nothing at all"],answer:1,why:"The basics (clarify, solve, complexity, test, communicate) are shared. The differences are pace, format and weighting, which is what you adjust for."}},{emoji:"🧱",title:"What every company tests: the shared fundamentals",explain:{what:"The fundamentals every big-five company tests: clarify, solve with the right data structure, state complexity, test edge cases, and communicate.",how:"In each coding round you ask clarifying questions, pick a fitting way to organise the data, explain how the work grows (Big-O), test unusual inputs unprompted, and talk through your reasoning.",why:"These carry you everywhere; company adjustments only add the last few percent. A new graduate is judged on care, honesty and reasoning, not on having run live systems."},body:`Before the differences, the common ground. In every coding interview at all five, you're expected to:

1. **Clarify** the problem: ask questions until it's precise.
2. **Solve** it with the right **data structure**: a way of organising data in a program, such as a list or a lookup table.
3. **State the complexity**: how running time and memory grow as the input grows, written in **Big-O** notation. **O(n)** means the work grows in step with the number of items, n.
4. **Test** with cases that break things, especially **edge cases** (unusual inputs at the boundary, like an empty list).
5. **Communicate** your reasoning throughout.

These get you through an **algorithm** question: a problem whose answer is a step-by-step recipe.

**The new-graduate bar, everywhere,** is roughly:

| Expected ✅ | Not expected ❌ |
|---|---|
| Solve a **medium problem** (middle difficulty on practice sites) cleanly, with correct complexity | Having run a live system used by real customers |
| Communicate clearly throughout | Knowing every tool and technology |
| Handle edge cases **without being prompted** | Never saying "I don't know" |
| Show you can learn and take ownership | |

You're expected to be **careful**, **honest about what you don't know**, and able to **reason from fundamentals** when you meet something new.

So company-specific preparation is **the last few percent**, layered on top. If the fundamentals are shaky, no adjustment will save you; if they're solid, the adjustment is what tips the balance. ⚖️`,words:["data structure","complexity","Big-O","O(n)","edge case","algorithm","medium problem"],quiz:{q:"Which is part of the new-graduate bar at all five companies?",options:["Having run a live system used by customers","Handling edge cases without being prompted","Knowing every programming language"],answer:1,why:"Spotting and testing edge cases yourself is expected everywhere. Running a production system is explicitly not expected of new graduates."}},{emoji:"🪜",title:"The hiring journey, step by step",explain:{what:"The shared stages of big-tech hiring: recruiter screen, online assessment, phone screen, the loop of interviews, the debrief and team match, plus the idea of levels.",how:"You usually move from a recruiter call to a timed test or live screen, then a loop of coding and behavioural rounds scored with rubrics, after which a debrief or hiring committee decides and you're matched to a team.",why:"Knowing the stages lets you understand each company's reported process and ask your recruiter precise questions about which ones apply to you."},body:`Each company's hiring **process** (the series of steps from application to offer) uses the same building blocks. Learn them once:

| Stage | What it is |
|---|---|
| **Recruiter screen** | A short first call with the **recruiter** (the company person who manages your application and schedules interviews) about your background and the role |
| **Online assessment (OA)** | A timed coding test on your own computer, often scored automatically. **Proctored** means monitored to prevent cheating |
| **Phone screen** (or technical screen) | A live coding interview by video, usually 45 minutes |
| **Loop** (or onsite) | The main set of interviews: several rounds of about 45 to 60 minutes, by video or in person |
| **Debrief** | The meeting after the loop where interviewers discuss you and decide |
| **Team match** | After passing, being matched with a specific team |

Inside the loop:
- A **coding round** is where you solve programming problems while an engineer watches and asks questions.
- A **behavioural round** is about how you've worked in the past (*"tell me about a time..."*).
- Interviewers score you using a **rubric**: a scoring guide describing poor to excellent answers.
- At some companies, a **hiring committee** makes the decision from interviewers' written feedback, sometimes **without ever meeting you**.

Finally, your **level** is the seniority you're hired at. New-graduate software engineers are:

| Google | Meta | Amazon | Microsoft |
|---|---|---|---|
| L3 | E3 | SDE I | 59 or 60 |

Different names, same idea: the entry rung of the ladder. 🪜`,words:["process","recruiter","recruiter screen","online assessment","proctored","phone screen","loop","debrief","team match","coding round","behavioural round","rubric","hiring committee","level"],quiz:{q:"What is a hiring committee?",options:["The recruiter's team","A group that decides from interviewers' written feedback, sometimes without meeting you","Your future teammates"],answer:1,why:"At some companies the decision is made from the written packet by people who never met you. That changes how you should talk in interviews."}},{emoji:"⌨️",title:"The interview room: editors, dry runs and STAR",explain:{what:"Four practical ideas: IDE versus plain editor, dry runs, the STAR answer structure, and the memory and streaming follow-ups.",how:"Practise coding without autocomplete or running code, check code by tracing values by hand, structure behavioural answers as Situation, Task, Action, Result, and be ready to adapt solutions to limited memory or data arriving over time.",why:"Companies differ precisely on these: editor type, whether code runs, how much behavioural answers weigh and how far follow-ups push. Practising the right conditions avoids surprises."},body:`Four more ideas that decide how you should practise:

**IDE vs plain editor.** An **IDE** is a full coding program with **autocomplete** (suggestions as you type) and the ability to **run** your code. A **plain editor** is a shared text box with **neither**. Many coding interviews use a plain editor. If you've only ever practised in an IDE, a plain editor feels like writing with your other hand. ✍️

**Dry run.** A **dry run** (or **trace**) is stepping through your code by hand to check it, writing down each value, **without running it**. When the interviewer won't run your code, this is how you prove it works:

\`\`\`text
code: total = 0; for x in [2, 5]: total = total + x
dry run:  start total=0  ->  x=2, total=2  ->  x=5, total=7  ->  done: 7
\`\`\`

**STAR.** A structure for behavioural answers:
- **S**ituation: the background,
- **T**ask: what you needed to do,
- **A**ction: what **you** did,
- **R**esult: what happened, ideally with a number.

**Memory and streaming.** Two follow-up words you'll hear. **Memory** is where a computer holds data while working; it's limited. **Streaming** input arrives a piece at a time, rather than all at once, so you can't look at all of it before starting.

Why do these matter? Because the companies differ on exactly these points: whether code runs, whether autocomplete exists, how heavily STAR answers count, and whether follow-ups push into memory and streaming. 🎛️`,words:["IDE","autocomplete","plain editor","dry run","STAR","memory","streaming"],quiz:{q:"In a round where the interviewer won't run your code, how do you show it works?",options:["Ask them to trust you","Do a dry run: step through it by hand with an example","Rewrite it in another language"],answer:1,why:"A dry run traces each value by hand, which is the standard way to verify code you can't execute."}},{emoji:"🟦",title:"Google: how the decision is made",explain:{what:"Google's reported L3 process: phone screen, four to five onsite rounds (mostly coding plus Googleyness and Leadership), with the decision made by a hiring committee from written feedback.",how:"Each interviewer writes structured feedback against a rubric and a rating from Strong Hire to Strong No Hire; senior engineers who never met you review the packet and decide.",why:"Because the deciders only read what was written, your spoken reasoning is what gets judged. Narrating clearly gives the interviewer good material to write down."},body:`**Reported process for L3** (Google's new-grad level):
- an online assessment is reported, then a **45-minute phone coding screen**,
- an onsite of **four to five rounds** of about 45 minutes: three to four coding rounds and one **Googleyness and Leadership** round (Google's name for its behavioural round), sometimes with a **project deep-dive** (explaining something you built, in detail),
- a dedicated system design round usually starts **above** the new-grad level.

**How decisions are made.** Google uses **structured interviewing**:
- **vetted** questions (checked and approved in advance),
- **written feedback** from each interviewer,
- rubrics describing answers from poor to outstanding.

Interviewers rate you on a scale from **Strong Hire** to **Strong No Hire**. Then a **hiring committee of senior engineers who did not meet you** reviews the written **packet** (the bundle of all the feedback). Team matching follows. Four to six weeks is typical.

\`\`\`text
you  ->  interviewer  ->  written feedback  ->  packet  ->  committee  ->  decision
           (meets you)                                    (never meets you)
\`\`\`

**What that means for you:** the committee only sees **what the interviewer wrote down**. So **your spoken reasoning is the product**. 🎙️ A brilliant idea you had silently doesn't exist on paper. An idea you explained clearly, with alternatives and complexity, can be written down and defended in the committee.

It's like the fine-dining kitchen: the head chef judges the plate from a photo and a description. Make the description excellent.`,words:["Googleyness and Leadership","project deep-dive","structured interviewing","vetted","packet"],quiz:{q:"Why is narrating your reasoning especially important at Google?",options:["Because the committee that decides only sees the interviewer's written notes","Because Google interviews are silent","Because Google records video"],answer:0,why:"The committee never meets you. Whatever you don't say out loud can't be written into the packet they read."}},{emoji:"🟦",title:"Google: what to practise",explain:{what:"Google's adjustment: practise extending your own solutions with follow-ups (streaming, too big for memory, duplicates), stating complexity for each version aloud, and slow down to verify.",how:"After solving a problem, pose two or three harder variations yourself and talk through how the approach and its complexity change, as if someone were writing it down.",why:"Google's rubric scores communication, problem solving, coding and verification, and problems are extended with follow-ups. Care and clear reasoning are what the written feedback rewards."},body:`**What the rubric rewards.** A coding rubric reported for new graduates scores four things: **communication**, **problem solving**, **coding** and **verification**, including how well you **articulate complexity**.

**Expect extensions.** A typical Google problem starts at medium, then grows with **follow-ups**:

> *"Now the input is streaming."*
> *"Now it doesn't fit in memory."*

So narrate your thinking, name alternatives, and **state complexity for every version**, not just the first.

**Behavioural isn't optional.** One guide reports a candidate with **perfect coding scores** rejected because their Googleyness answers lacked structure and impact. 😬

**Recent changes.** Google said in 2025 it would add **at least one in-person round**, and it is reportedly piloting a **Gemini-assisted code comprehension** round for junior and mid-level roles. (**Gemini** is Google's AI; **code comprehension** means understanding and explaining existing code. A **pilot** is a small trial.) Ask which format applies to you.

**🔧 The adjustment: practise extending your own solutions.** After each problem, ask yourself:

| Follow-up you set yourself | What you say aloud |
|---|---|
| "What if the input were streaming?" | How the approach changes, and its new complexity |
| "What if it didn't fit in memory?" | How you'd process it in pieces |
| "What if there were duplicates?" | Which edge cases change |

And **slow down enough to verify**, because written feedback rewards care over speed. 🐢✅`,words:["follow-up","Gemini","code comprehension","pilot"],quiz:{q:"You finish a Google practice problem. What's the best next step?",options:["Move straight to a new problem to save time","Set yourself follow-ups (streaming, doesn't fit in memory) and explain each version's complexity aloud","Rewrite it faster"],answer:1,why:"Google extends problems with follow-ups, and the rubric rewards articulating complexity. Practising extensions aloud matches the real round."}},{emoji:"🟪",title:"Meta: the speed round",explain:{what:"Meta's reported E3 process: a proctored assessment, a screen with two problems in about 35 minutes, and a loop of fast two-problem coding rounds plus a behavioural round.",how:"You get roughly 17 minutes per problem in a plain editor with no code execution, so you talk while coding, reach a working solution first, and dry-run to find your own bugs. Behaviour is graded on eight signals.",why:"Pace is what's rewarded, and a failed behavioural round reportedly means no hire, so you must be both fast at coding and prepared on stories."},body:`**Reported process for E3** (Meta's new-grad level):
- a recruiter call, a **proctored online assessment**,
- a 45-minute screen with about **35 minutes of coding on two problems**,
- a loop with coding rounds of about 45 minutes, each with **two medium-to-hard problems**, and a behavioural round,
- **no design round** at E3. A hiring committee sets your level, then team matching follows.

**What it rewards: pace.** ⏱️ Let's do the maths:

\`\`\`text
35 minutes of coding / 2 problems = 17.5 minutes per problem
... and that includes clarifying, explaining, coding and checking.
\`\`\`

Meta's own preparation post tells candidates to:
- practise in a **plain editor**,
- **think out loud**,
- get a **working** solution before you **optimise** it (make it faster),
- find their **own bugs** (mistakes that make code behave wrongly).

In coding rounds **the interviewer will not run your code**, so you verify by **dry-running** it.

**Behavioural matters too.** Meta grades **eight signals**:

| | | | |
|---|---|---|---|
| motivation | proactivity | working in unstructured environments | perseverance |
| conflict resolution | empathy | growth | communication |

(**Proactivity** means acting before being asked. An **unstructured environment** is one without clear instructions.) A failed behavioural round is reported to mean **no hire, with no retake**. So even at the "speed" company, the people round can end everything.`,words:["optimise","bug","proactivity","unstructured environment"],quiz:{q:"Meta's screen has about 35 minutes of coding for two problems. Roughly how long per problem?",options:["About 17 minutes","About 35 minutes","About 5 minutes"],answer:0,why:"35 ÷ 2 = 17.5 minutes, and that includes clarifying, talking and checking. That's why speed and pattern recognition matter so much at Meta."}},{emoji:"🟪",title:"Meta: the AI round and what to practise",explain:{what:"Meta's adjustment: practise two medium problems in about 35 minutes in a plain editor, speaking continuously, verifying by hand, and recognising common patterns fast; and know the AI round's format.",how:"Time each problem at 15 to 17 minutes without autocomplete or running code, narrate as you go, and label each solved problem's pattern so you spot it quickly next time. The AI round is 60 minutes in a multi-file codebase.",why:"Meta's rounds reward speed and fluent delivery. Pattern recognition saves the minutes you don't have, and practising in the real environment removes surprises."},body:`**The AI round.** Meta piloted an **AI-assisted coding round** from October 2025 and is rolling it out to **all software engineering roles in 2026**. It's a **60-minute** exercise in a multi-file **codebase** (all the files of a project), moving from:

\`\`\`text
understanding the code  ->  a bug fix or feature  ->  optimisation
\`\`\`

It's graded on **how you direct the AI and verify its output**, not on what the AI types.

**🔧 The adjustment for Meta's coding rounds:**

| Practise this | Because |
|---|---|
| About **15 to 17 minutes per medium problem** | Two problems in about 35 minutes |
| In a **plain text editor**, no autocomplete | That's the real environment |
| **Speaking continuously** | The interviewer must hear your reasoning while you code |
| Verifying **by hand**, not by running | They won't run your code |
| Recognising **common patterns** within a minute or two | No time to discover the approach from scratch |

A **pattern** here is a common shape of problem with a known kind of solution. Example: "find two numbers in a sorted list that add to a target" is a classic shape with a well-known quick approach. Recognising the shape is like a chess player recognising an opening: you don't calculate it from scratch each time. ♟️

How do you get fast at recognising patterns? Solve many problems, and after each one, write **one line** naming its pattern. Over time, new problems start to look familiar.`,words:["AI-assisted","codebase","pattern"],quiz:{q:"Why does recognising patterns matter more at Meta than almost anywhere?",options:["Because Meta forbids talking","Because with about 17 minutes per problem there's no time to discover the approach from scratch","Because Meta only asks one problem"],answer:1,why:"Two problems in about 35 minutes leaves no slack. Recognising the shape quickly is how you fit clarifying, coding and checking into the time."}},{emoji:"⚖️",title:"Google vs Meta, side by side",explain:{what:"A direct comparison of Google's and Meta's coding rounds and how to adjust the same preparation for each.",how:"For Google, practise one problem deeply with self-set follow-ups and complexity for every version; for Meta, practise two timed problems back to back in a plain editor, recognising patterns quickly and talking continuously.",why:"The fundamentals are identical, but Google rewards depth that can be written up for a committee, while Meta rewards fluent speed. Matching the pacing is the adjustment."},body:`The same coding preparation, adjusted two ways:

| | Google | Meta |
|---|---|---|
| Typical coding round | **One** problem, extended with follow-ups | **Two** problems in about 35 minutes |
| What's rewarded | **Depth** and clearly explained reasoning | **Speed** and fluent, continuous delivery |
| Why | Written feedback goes to a committee that never meets you | The interviewer must hear and see two solutions in the time |
| Practise | Extending your solution; complexity of each version | Pattern recognition; plain editor; timing |
| Same in both | Fundamentals, clarifying, complexity, testing | (same) |

**In one line each:**
- **Google:** slow down and verify; make your reasoning writable. 🐢
- **Meta:** know the common patterns well enough to recognise them instantly; keep talking. 🐇

Let's see what that means for one practice session of 40 minutes:

| Minutes | Google-style session | Meta-style session |
|---|---|---|
| 0 to 20 | Solve one problem carefully, narrating | Problem 1: recognise, code, dry-run |
| 20 to 35 | Follow-ups: streaming, memory, duplicates | Problem 2: same, in about 17 minutes |
| 35 to 40 | State complexity of each version aloud | Note each problem's pattern in your log |

Notice the bottom row of the first table: **both** still test the fundamentals. The difference is **pacing and what's weighted**, not a different subject. You're the same cook, adjusting to a lunch rush or a tasting menu. 👩‍🍳`,quiz:{q:"Which adjustment fits Google rather than Meta?",options:["Two problems back to back in about 35 minutes","Extending one solution with follow-ups and stating each version's complexity","Recognising patterns within a minute"],answer:1,why:"Extending a solution with follow-ups is Google's style. Back-to-back timed problems and instant pattern recognition are Meta's."}},{emoji:"🟧",title:"Amazon: principles in every room",explain:{what:"Amazon's reported SDE I process: an online assessment and a loop where every interview mixes technical questions with Leadership Principles questions, with a Bar Raiser present.",how:"Each interviewer asks two or three past-experience questions scored with STAR, collecting evidence on specific principles; the Bar Raiser, from outside the team, protects the bar and leads the debrief.",why:"Because Amazon treats its principles as the hiring bar, behavioural evidence counts in every room, so your stories matter as much as your code."},body:`**Reported process for SDE I** (Amazon's new-grad level): an online assessment, then a loop of several interviews. **Each interview mixes technical questions with Leadership Principles questions.**

The **Leadership Principles** (**LPs**) are Amazon's **16 written values**, such as **Customer Obsession**, **Ownership**, **Dive Deep**, **Have Backbone** and **Deliver Results**.

A **Bar Raiser** sits on the loop: a trained interviewer from **outside** the hiring team who protects the hiring bar (the level a candidate must reach) and **leads the debrief**. Amazon reinstated Bar Raisers on entry-level software engineer loops in 2024.

Amazon's published topic list for software engineers starts with **data structures and algorithms**, and includes **object-oriented design** (organising a program around "things" that hold their own data and actions) and **distributed computing** (many computers working together on one job). It also advises practising **outside an IDE**.

**AI policy:** recruiter guidelines reported in 2025 say candidates found using AI during interviews **can be disqualified**.

**Why does every round include LP questions?** 🤔 Because Amazon treats the principles **as its hiring bar**. Rather than one separate behavioural interview, behavioural evidence is collected **in every round**, so each interviewer can report on specific principles.

Amazon's preparation guidance (written for its university data roles) describes **two or three past-experience questions per interview**, answered and scored with STAR.

\`\`\`text
Interview 1: coding + 2-3 LP questions
Interview 2: coding + 2-3 LP questions
Interview 3: coding + 2-3 LP questions
...          every room collects principle evidence
\`\`\``,words:["Leadership Principles","Bar Raiser","hiring bar","object-oriented design","distributed computing"],quiz:{q:"Why does Amazon ask Leadership Principles questions in every interview, not just one?",options:["To fill time","Because the principles are its hiring bar, so every interviewer collects behavioural evidence","Because coding questions run out"],answer:1,why:"Amazon hires against its principles, so evidence is gathered in every round, each interviewer covering specific principles."}},{emoji:"🗂️",title:"Amazon: build a bigger story bank",explain:{what:"Amazon's adjustment: a bigger story bank mapped to principles, including a failure and a disagreement, with numbers in every result.",how:"Tag each STAR story with one or two principles, prepare around eight so several interviewers asking two or three questions each won't force repeats, and give each result a measurable outcome and your personal contribution.",why:"Every interview collects principle evidence, failures and disagreements are asked directly, and Amazon's data-driven culture means numbers make results credible."},body:`At Amazon, your **story bank** (your set of prepared STAR stories) matters more than anywhere. Three changes:

**1. Map each story to one or two principles.** When a principle-shaped question comes, you can pick fast:

> *"Tell me about a time you went beyond your responsibilities."* → that's **Ownership**. Which of my stories shows Ownership? 🗂️

**2. Prepare more stories than elsewhere.** Let's count. Suppose four interviewers each ask two or three LP questions:

\`\`\`text
4 interviewers x 2 questions = 8 questions   (at least)
4 interviewers x 3 questions = 12 questions  (at most)
\`\`\`

With the usual **five** core stories, you'd be forced to **repeat**, and repeated stories leave principles uncovered. Around **eight** is a reasonable target, and some stories can serve two principles.

Include:
- a **failure** (Ownership; Learn and Be Curious), and
- a **disagreement** (**Have Backbone; Disagree and Commit** is a principle about exactly that: argue your view respectfully, then fully support the decision once it's made),

because both are **asked directly**.

**3. Put numbers in every result.** Amazon's culture is **data-driven** (decisions are based on measured evidence), and interviewers probe for specifics: **your** personal contribution and the **measurable** result.

| Weak result | Strong result |
|---|---|
| "The report got faster." | "The nightly report went from 40 minutes to under 2." |
| "We fixed it." | "I fixed it, and there were 0 failures in the next 300 exports." |

Notice "**I**", not "we": interviewers want to know what **you** did. 🎯`,words:["story bank","Have Backbone; Disagree and Commit","data-driven"],quiz:{q:"Four Amazon interviewers each ask 2 to 3 LP questions. Why are 5 stories not enough?",options:["8 to 12 questions would force you to repeat stories and leave principles uncovered","Amazon requires exactly 16 stories","Stories can only be used once in a lifetime"],answer:0,why:"4 × 2 to 4 × 3 gives 8 to 12 questions. Five stories means repeats, so around eight, mapped to principles, is safer."}},{emoji:"🟩",title:"Microsoft: tests, extensions and your project",explain:{what:`Microsoft's reported new-grad process: team-specific virtual loops with coding rounds, a project walkthrough and a senior "as-appropriate" interviewer with veto power.`,how:"Microsoft asks you to clarify, plan, test boundaries and corner cases, write real code and explain complexity; behaviour is woven in with a growth-mindset emphasis. You adjust by adding three tests and an extension sentence to every practice problem.",why:"Testing and extending show the care Microsoft explicitly asks for, and a component-by-component project story prepares you for the walkthrough, while curiosity over ego avoids a common rejection."},body:`**Reported process for new graduates (levels 59 to 60):** a recruiter screen, sometimes a **hiring-manager** call (the hiring manager leads the team you'd join). Early-career interviews are an initial interview then a final interview, **all virtual**, typically two to four conversations of up to an hour. **Loops are team-specific.**

Guides describe:
- a technical screen that opens with a **behavioural warm-up**,
- **two coding rounds**,
- a hiring-manager **project walkthrough**,
- an **"as-appropriate"** round with a senior leader who has **veto** power (the right to block the hire alone).

**What it rewards.** Microsoft's own technical interviewing page tells candidates to:
- **clarify**, **plan**, and **test for boundaries and corner cases** before declaring done (a **corner case** is where two unusual conditions meet, like an empty list *and* a negative target),
- write **clean code** in a language they're strong in, **no pseudocode** (pseudocode is rough, informal "code-like English" that wouldn't actually run),
- **explain complexity**.

Its preparation list includes **distributed systems** topics, so a design conversation sometimes appears even for new graduates. Behavioural questions are woven into rounds, with emphasis on **growth mindset** (believing skills grow with effort, and treating mistakes as learning). One guide reports managers rejecting skilled coders who showed **more ego than curiosity**, and lists **diving into code without discussing trade-offs** (what you gain and lose with each option) as a common disqualifier.

**AI policy:** use AI for preparation, but demonstrate your own skills without assistance unless explicitly permitted.

**🔧 The adjustment:** after each practice problem, **write three test cases and one sentence on how you'd extend it** if requirements changed. And have a project you can describe **component by component** (part by part: what each piece does and how they connect) for the walkthrough.`,words:["hiring manager","project walkthrough","veto","corner case","pseudocode","growth mindset","trade-off","component"],quiz:{q:"What's the Microsoft-specific habit to add after each practice problem?",options:["Solve it twice as fast","Write three test cases and one sentence on how you'd extend it","Rewrite it in pseudocode"],answer:1,why:"Microsoft explicitly asks for testing boundaries before declaring done, and its loops probe extension. Pseudocode is something it tells candidates to avoid."}},{emoji:"🍎",title:"Apple: every team writes its own test",explain:{what:"Apple has no fixed, company-wide loop: each team sets its own, often with coding, debugging, design and behavioural rounds, and rewards depth over breadth.",how:"Confirm the format with your recruiter, prepare for the domain the job description hints at, audit every résumé line for depth, and practise debugging unfamiliar code.",why:"Apple interviewers dig several levels into whatever you claim and test methodical debugging, so shallow résumé lines and untested debugging habits are the biggest risks."},body:`**Reported process:** Apple publishes **no fixed, company-wide loop**; **each team writes its own questions**, so the recruiter's description is the authority. Reported elements:

\`\`\`text
recruiter or hiring-manager screen
  -> a take-home task (some teams)
  -> 45-minute technical screen
  -> about six interviews over two or more days:
       2-3 coding rounds (45-60 min, often multi-part)
       1 debugging round
       1 design round about the team's kind of system
       1-2 behavioural rounds
  -> team debrief  (often 4-8 weeks after starting)
\`\`\`

A **take-home** is a task you complete in your own time and send back. **Debugging** means finding and fixing bugs; a **design round** asks you to plan how a system would be built.

**What it rewards: depth over breadth.** Interviewers weigh:
- depth on **past projects**, including **architecture** (how the parts of a system are arranged and connect) and measurable impact,
- **methodical debugging**: some teams hand you a **large unfamiliar file** to debug.

Expect a specific *"Why Apple?"* and *"Why this team?"*. AI use varies by team, and some teams run AI-assisted rounds.

**🔧 The adjustment:**
1. **Read the job description closely** and prepare for the **domain** it hints at (the area of work, such as audio, maps or health).
2. **Audit your résumé** (the summary of your experience you send when applying): for every line, ask *"could I defend this several levels deep?"* If you wrote "made the app show photos faster", can you explain why, how, what went wrong and what you'd change? If not, learn it or cut it. ✂️
3. **Practise debugging code you didn't write.**

It's the restaurant that wants you to explain every technique you claim. 🔍`,words:["take-home","debugging","design round","architecture","domain","résumé"],quiz:{q:`Your résumé says you "optimised an image pipeline" but you only changed one setting someone suggested. What's the Apple adjustment?`,options:["Leave it; nobody checks","Learn it deeply enough to defend several levels down, or reword or remove it","Add more impressive claims"],answer:1,why:"Apple interviewers probe depth on everything you list. A claim you can't defend under follow-up questions does more harm than good."}},{emoji:"🏢",title:"Beyond the big five: large non-tech employers",explain:{what:"Large non-tech (Fortune 500) employers often screen with a recorded video interview, then a hiring-manager interview or panel, with a lower technical bar but an equal or higher communication bar.",how:"You record answers to fixed questions, sometimes plus a coding exercise or games, then meet the hiring manager or a panel. Practise timed STAR answers on camera, always ending with a result.",why:"With no interviewer to ask follow-ups in a recording, your answer's structure must carry itself, so STAR matters even more there."},body:`Not every graduate job is at a tech giant. **Fortune 500** companies (the 500 largest US companies by revenue: banks, retailers, airlines and so on) hire lots of software and data graduates too.

**Reported pattern:**

\`\`\`text
recorded video interview (often HireVue)
  -> sometimes a coding exercise or games
  -> hiring-manager interview or panel
\`\`\`

A **recorded video interview** shows you fixed questions on screen; you record your answers, and people (or software) review them later. **HireVue** is a common tool for this. A **panel** is an interview with several interviewers at once.

**How the bar differs:**

| | Big five | Large non-tech employers |
|---|---|---|
| Technical bar | Higher | Generally **lower** |
| Communication bar | High | The **same or higher** |

Employer surveys rank **problem-solving**, **teamwork** and **written communication** at the top of what they want.

**Why STAR matters even more here.** In a live interview, if your answer wanders, the interviewer can rescue you with a follow-up: *"And what was the result?"* In a recorded interview, **nobody can ask a follow-up**. 📹 Whatever structure your answer has, it has to carry itself:

| Live interview | Recorded interview |
|---|---|
| Missing result → interviewer asks | Missing result → missing forever |
| Rambling → interviewer redirects | Rambling → recorded as is |

So for recorded interviews: practise STAR answers with a timer, out loud, on camera, and **always** end with a concrete result.`,words:["Fortune 500","recorded video interview","HireVue","panel"],quiz:{q:"Why does STAR structure matter even more in a recorded video interview?",options:["Recordings are shorter","Nobody can ask a follow-up, so a missing result stays missing","HireVue only accepts STAR"],answer:1,why:"Live interviewers can prompt you for the result. In a recording, your answer must be complete on its own."}},{emoji:"📞",title:"The one question to ask every recruiter",explain:{what:"The one question for every recruiter: what are the rounds, and are an IDE, running code or AI tools allowed?",how:"Ask it early, then turn each answer into practice conditions: plain editor and dry runs if code won't run, narrated AI use if allowed, testing or design practice if such a round exists, and most days on your weakest round.",why:"Formats differ and change, and the answers decide how you should practise. Knowing the structure lets you concentrate effort where you're weakest instead of spreading it thin."},body:`Recruiters **will answer process questions if you ask**. The most important one, for every company:

> **"What are the rounds, and is an IDE, running code or AI tools allowed in them?"**

Then, as useful: Is there an online assessment? Is there a design or testing-focused round? Which values or principles does the team emphasise?

**How the answers change your final week:**

| If the recruiter says... | Your final week becomes... |
|---|---|
| **No IDE or running code** (common) | Every problem in a plain editor or document, no autocomplete, verified by dry run |
| **AI allowed** in a round | Practise narrating what you ask the tool and how you check its output |
| **A design or testing round** (reported at Microsoft and Apple) | Practise talking through how you'd test and extend a solution, and a simple design for a system the team builds |
| **The full round structure** | Give the final week to the **weakest** round instead of spreading effort evenly |

That last row is the big one. Compare two plans for five days when your weakest area is behavioural:

| Plan | Days on behavioural | Days on everything else |
|---|---|---|
| Spread evenly over 3 round types | about 1.7 | about 3.3 |
| Weakest-first | 3 | 2 |

Almost **twice** as much practice where you're most likely to fail. 🎯 And it's only possible because you **asked** what the rounds are.`,quiz:{q:"The recruiter says: shared editor, code is not run, no AI. What should your practice look like?",options:["Use an IDE with autocomplete to build speed","Plain editor, no autocomplete, verify each solution by dry run","Practise with AI to save time"],answer:1,why:"Practise in the real conditions: no autocomplete, no running code, so you verify by tracing by hand."}},{emoji:"🐍",title:"Code: a final-week planner, part 1",explain:{what:"`final_week` is a short Python function that builds a five-day practice plan from the rounds you'll face and your self-scores.",how:"It sorts the rounds from lowest score to highest, gives the first two days to the weakest round, then cycles through all rounds using the remainder operator, pairing each day with the matching drill.",why:'It turns "give the final week to the weakest round" into a concrete rule, while still making sure no round is completely neglected.'},body:'Here\'s a small **Python** program (Python is a popular programming language) that turns the recruiter\'s answers and your practice scores into a five-day plan:\n\n```python\nROUND_DRILLS = {\n    "coding": "timed medium problems, spoken aloud, dry-run verified",\n    "behavioural": "STAR stories aloud with a timer, numbers in every result",\n    "design": "sketch a simple system for the team\'s domain, then go deep on one part",\n    "debugging": "find bugs in unfamiliar code with a written hypothesis per bug",\n}\n\n\ndef final_week(rounds, my_scores, days=5):\n    weakest = sorted(rounds, key=lambda r: my_scores.get(r, 0))\n    plan = []\n    for day in range(days):\n        focus = weakest[0] if day < 2 else weakest[day % len(weakest)]\n        plan.append((day + 1, focus, ROUND_DRILLS[focus]))\n    return plan\n```\n\nLine by line:\n\n- `ROUND_DRILLS` is a **dictionary**: labelled values in curly brackets. Each kind of round (the label) maps to the drill that practises it. (A **hypothesis** is your best guess at a cause, which you then test.)\n- **`def`** starts a **function** (a named, reusable recipe) called `final_week`. Its inputs: the rounds the recruiter described, your recent **self-scores** from 1 to 5 for each kind (from your mock-interview log), and the number of days (5 unless you say otherwise).\n- **`sorted`** puts the rounds in order. `key=...` says *what to sort by*. A **`lambda`** is a tiny one-line function: here, *"given a round r, look up its score"*. `my_scores.get(r, 0)` gives the score, or **0** if there isn\'t one, so an unscored round counts as weakest and comes first.\n- `plan = []` starts an empty **list** (an ordered collection).\n- `for day in range(days):` is a **for loop**: it repeats the indented lines once per day. `range(5)` gives 0, 1, 2, 3, 4.\n- The `focus` line: **if** `day < 2` (days 0 and 1), pick the weakest round. Otherwise pick `weakest[day % len(weakest)]`. **`%`** gives the remainder after dividing; **`len`** counts items. Together they **cycle** through all the rounds.\n- `.append(...)` adds a **tuple** (a small fixed group of values in round brackets) to the plan: day number, focus, drill.\n- **`return`** hands back the finished plan.',words:["Python","dictionary","hypothesis","def","function","sorted","lambda","list","for loop","%","len","tuple","return"],quiz:{q:"A round has no score in `my_scores`. Where does it end up in the sorted order?",options:["First, because `.get(r, 0)` treats a missing score as 0","Last","It's removed"],answer:0,why:"A missing score counts as 0, the lowest possible, so an unpractised round is treated as the weakest. That's sensible: you haven't tested it yet."}},{emoji:"🧮",title:"Code: a final-week planner, part 2",explain:{what:"A hand trace of the planner on three rounds with scores coding 4, behavioural 2, debugging 3.",how:"Sort by score to get behavioural, debugging, coding; days 1 and 2 take the weakest; days 3 to 5 use day % 3 to pick positions 2, 0 and 1.",why:"Tracing shows exactly why the weakest round gets three of five days while every other round still gets at least one, so you can trust and adapt the plan."},body:`Now run it on an example:

\`\`\`python
rounds = ["coding", "behavioural", "debugging"]
my_scores = {"coding": 4, "behavioural": 2, "debugging": 3}
for day, focus, drill in final_week(rounds, my_scores):
    print(day, focus, "-", drill)
\`\`\`

**\`print\`** shows each line on screen.

**Step 1: sort by score**, lowest first:

| Round | Score |
|---|---|
| behavioural | 2 |
| debugging | 3 |
| coding | 4 |

So \`weakest = ["behavioural", "debugging", "coding"]\`, positions 0, 1, 2.

**Step 2: walk through the days** (\`len(weakest)\` is 3):

| \`day\` | \`day < 2\`? | Calculation | Focus | Printed day |
|---|---|---|---|---|
| 0 | yes | weakest[0] | behavioural | 1 |
| 1 | yes | weakest[0] | behavioural | 2 |
| 2 | no | 2 % 3 = 2 → weakest[2] | coding | 3 |
| 3 | no | 3 % 3 = 0 → weakest[0] | behavioural | 4 |
| 4 | no | 4 % 3 = 1 → weakest[1] | debugging | 5 |

**Output:**

\`\`\`text
1 behavioural - STAR stories aloud with a timer, numbers in every result
2 behavioural - STAR stories aloud with a timer, numbers in every result
3 coding - timed medium problems, spoken aloud, dry-run verified
4 behavioural - STAR stories aloud with a timer, numbers in every result
5 debugging - find bugs in unfamiliar code with a written hypothesis per bug
\`\`\`

**Three of five days** go to the weakest round, and **every round gets at least one**. That's the rule we wanted: focus hard on the weak spot without abandoning the others. 🎯`,quiz:{q:"With the same scores but `days=6`, what would the sixth day focus on? (Hint: the loop's last `day` value is 5.)",options:["behavioural","debugging","coding"],answer:2,why:"The sixth printed day has day = 5. Since 5 is not below 2, it uses 5 % 3 = 2, and position 2 of [behavioural, debugging, coding] is coding."}},{emoji:"🧭",title:"Worked example, part 1: the Amazon recruiter email",explain:{what:"The first part of a worked Amazon example: a precise question to the recruiter and how each part of the reply becomes a preparation decision.",how:"Ask about rounds, the coding environment (running code, autocomplete), AI tools and team emphasis, then map each answer to an action: story bank focus, plain-editor practice, dry runs, unaided work.",why:"One short, specific email removes guesswork about the format, so the final week targets the real conditions."},body:`Here's an annotated, **illustrative** sample of a candidate preparing for an Amazon loop. The recruiter's reply is invented for the example but matches the publicly reported process.

> **Candidate:** Could you tell me what the rounds will be, what coding environment is used (can code be run, is there autocomplete?), whether AI tools are allowed, and whether there is anything specific the team emphasises?
>
> **Recruiter (paraphrased):** Several interviews, each with a coding or problem-solving question plus Leadership Principles questions. A shared editor; code is not run. No AI tools. A Bar Raiser will be on the loop.

💬 *Commentary: one email answers the questions that change preparation.*

Let's decode each part of the reply into an action:

| The recruiter said | So the candidate will... |
|---|---|
| "Each with... Leadership Principles questions" | Treat the **story bank** as deciding the outcome |
| "A shared editor" | Practise in a plain editor, no autocomplete |
| "Code is not run" | Verify every solution by **dry run** |
| "No AI tools" | Practise completely **unaided** (without any help) |
| "A Bar Raiser will be on the loop" | Expect a high, consistent bar from someone outside the team |

Notice the **coding environment** question: the program used for writing code in the interview. Asking about it specifically ("can code be run, is there autocomplete?") gets the details that change daily practice. A vague *"anything I should know?"* would rarely get them.

Five short answers, five concrete changes. That's why the one question is worth asking every time. 📬`,words:["coding environment","unaided"],quiz:{q:'The recruiter says "code is not run". What does that change?',options:["Nothing","You practise verifying every solution by dry run","You should write pseudocode instead"],answer:1,why:"If code won't be executed, you prove it works by tracing it by hand. Practising that habit beforehand makes it natural in the room."}},{emoji:"🗃️",title:"Worked example, part 2: the story bank mapped",explain:{what:"A worked story bank for an Amazon loop: eight STAR stories, each mapped to one or two Leadership Principles and each with a measurable result.",how:"List your stories, tag each with the principles it best demonstrates, make sure a failure and a disagreement are included, and attach a number or concrete outcome to every result.",why:"With several interviewers each asking two or three principle questions, a mapped bank of about eight lets you answer quickly without repeats and with credible evidence."},body:`The candidate's **eight stories**, each mapped to principles, each with a number or concrete result:

| Story | Main principles | Result with a number |
|---|---|---|
| Slow nightly **query** fixed with a new **data model** | Dive Deep, Deliver Results | 40 minutes to under 2 |
| Missed edge case that broke exports | Ownership, Learn and Be Curious | 0 failures in the next 300 exports after the fix |
| Disagreed with a teammate on a **database schema** | Have Backbone; Disagree and Commit | Agreed design shipped a week early |
| Taught myself **graph databases** for a project | Learn and Be Curious | Working **prototype** in 10 days |
| Shipped a booking app used by students | Customer Obsession, Deliver Results | About 1,000 users over two terms |
| Simplified a messy script others relied on | Invent and Simplify | 300 lines down to 120, same output |
| Helped a teammate **debug** before a deadline | Earn Trust | Demo delivered on time |
| Volunteered to fix the **deployment** nobody owned | Ownership, Bias for Action | Releasing went from manual steps to one command |

Words: a **database** is an organised store of information; a **query** is a question asked of it; a **data model** or **schema** is the plan of what tables and fields it holds. A **graph database** stores things and the links between them (like people and friendships). A **prototype** is an early working version. To **debug** is to find and fix mistakes in code. **Deployment** is putting new code onto the computers that run the live system.

💬 *Commentary: eight stories, each mapped to one or two principles, each with a number. With several interviewers asking two or three questions each, that's enough to **avoid repeating** stories, and it includes a **failure** (the missed edge case) and a **disagreement** (the schema).*

Quick check against Amazon's three changes: mapped ✅, more stories with failure and disagreement ✅, numbers ✅.`,words:["database","query","data model","schema","graph database","prototype","debug","deployment"],quiz:{q:'Which story in the bank covers the "failure" Amazon asks about directly?',options:["The booking app with about 1,000 users","The missed edge case that broke exports","The simplified script"],answer:1,why:"It's a genuine mistake, owned and fixed, with a measurable result afterwards. That's what a failure story should look like."}},{emoji:"📅",title:"Worked example, part 3: the final week",explain:{what:"The final part of the worked example: using the mock-interview log and the recruiter's answers to plan the last five days.",how:"With behavioural scored 2 and coding 4, days 1, 2 and 4 become timed STAR rehearsals with a numbers follow-up, and days 3 and 5 become plain-editor coding with dry runs.",why:"The plan follows evidence and format rather than comfort, giving most time to the weakest round while keeping coding sharp for a coding-heavy loop."},body:`The candidate's **mock-interview log** (a record of practice interviews and how they went) shows:

| Round type | Self-score (1 to 5) | Notes |
|---|---|---|
| Coding | **4** | Solid, sometimes forgets to state complexity |
| Behavioural | **2** | Answers run long; keeps saying "we" instead of "I" |

Applying the planner's rule (the weakest round gets **three of the five days**, and the other round gets the rest), with behavioural as the weakest:

| Day | Focus | Drill |
|---|---|---|
| 1 | Behavioural | Timed STAR rehearsal, **2-minute limit**, follow-up "what was the result, in numbers?" |
| 2 | Behavioural | Same, with different stories |
| 3 | Coding | Dry-run practice in a plain editor |
| 4 | Behavioural | Same as day 1, focusing on "I" not "we" |
| 5 | Coding | Dry-run practice in a plain editor |

💬 *Commentary: the plan follows the **evidence** (the log) and the **format** (the recruiter's answers), not what feels comfortable.* Coding scored 4 and feels good to practise; behavioural scored 2 and feels awkward. The comfortable choice would be more coding. The log says otherwise. 📓

And the format shapes the drills themselves: the 2-minute limit fixes "answers run long", the numbers follow-up matches Amazon's data-driven culture, and the plain editor with dry runs matches "code is not run".`,words:["mock-interview log"],quiz:{q:"Why does the candidate spend most days on behavioural, even though coding feels more productive?",options:["Because the log shows behavioural is the weakest round","Because coding doesn't matter at Amazon","Because behavioural is easier"],answer:0,why:"The final week goes to the weakest round. Practising the comfortable strength feels good but doesn't fix what's most likely to fail."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Treating all five as identical.** The fundamentals are, but pace and weighting are not. **Fix:** learn each company's adjustment.
2. **Trusting old or second-hand process details.** Processes change, and several details are reported, not official. **Fix:** ask the recruiter.
3. **Skipping behavioural preparation for "technical" companies.** Meta can reject on the behavioural round alone; Google has rejected strong coders on Googleyness. **Fix:** prepare stories for every company.
4. **Too few stories for Amazon.** Five stories across several LP-heavy interviews forces repeats. **Fix:** prepare around eight and map them to principles.
5. **Practising only in an IDE.** Most rounds don't run your code. **Fix:** practise in a plain editor and verify by dry run.
6. **Spreading the final week evenly.** It feels fair, but it under-trains your weakest round. **Fix:** give most of the week to the weakest round.
7. **Claiming things you can't defend.** Especially at Apple, every résumé line can be probed several levels deep. **Fix:** audit your résumé.`,quiz:{q:`A friend says "Meta is a coding company, so I'm skipping behavioural prep." What's the risk?`,options:["None, since Meta only grades code","A failed behavioural round at Meta is reported to mean no hire, with no retake","Meta has no behavioural round"],answer:1,why:"Meta grades eight behavioural signals, and failing that round alone is reported to end the process."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Before each interview, say the company's adjustment to yourself:**

| Company | Your one-line reminder |
|---|---|
| Google | "Extend my solution and narrate for the write-up." |
| Meta | "Speed, plain editor, keep talking." |
| Amazon | "Numbers in every story, mapped to principles." |
| Microsoft | "Tests and extension, and my project component by component." |
| Apple | "Depth on everything I claimed." |

Then run your **normal** process: clarify, solve, complexity, test, communicate. **The fundamentals carry you; the adjustment is the last few percent.** 🧱

**Expect "why this company?" everywhere**, and *"why Apple?"* specifically at Apple. A specific answer tied to the team's work beats a general one:

| Generic ❌ | Specific ✅ |
|---|---|
| "It's a great company with smart people." | (For a made-up posting about offline map downloads:) "The posting says this team builds offline map downloads, and my project was about making a large data download resume after a dropped connection, so I'd love to work on that problem at real scale." |

The specific answer shows you looked at **this** team's work and connected it to **your** experience. Anyone can say the generic one. 🔗

And remember the warning from the start: if a recruiter's description differs from anything in this lesson, **the recruiter wins**. This lesson is the map; they know the territory.`,quiz:{q:"You've prepared each company's adjustment. What still does most of the work in the room?",options:["The fundamentals: clarify, solve, complexity, test, communicate","Memorising company trivia","Speaking as fast as possible"],answer:0,why:"The adjustment is the last few percent. The shared fundamentals are what every interviewer is scoring first."}},{emoji:"🏁",title:"Recap: the big five at new-grad level",body:`Here's the map in your head now:

- 🧱 **The fundamentals are the same everywhere**: clarify, solve with the right data structure, state complexity, test edge cases, communicate. Differences are **pace, format and weighting**.
- 🟦 **Google**: written feedback goes to a **hiring committee** that never meets you, so narrate reasoning, trade-offs and complexity for **every version**; practise **extending** your own solutions; slow down and verify.
- 🟪 **Meta**: **speed**; about 35 minutes for two problems in a **plain editor**, code not run; talk continuously, dry-run, recognise patterns fast. A failed behavioural round can mean no hire.
- 🟧 **Amazon**: **Leadership Principles in every interview**, a **Bar Raiser** on the loop; map **more** stories (about eight) to principles, include a **failure** and a **disagreement**, put **numbers** in every result.
- 🟩 **Microsoft**: team-specific loops, a **project walkthrough**, a senior interviewer with veto; write **three tests and an extension** for every practice problem; describe your project component by component.
- 🍎 **Apple**: **no fixed, company-wide loop**; often debugging and design; **depth** on everything on your résumé.
- 🏢 **Non-tech giants**: recorded video interviews, so STAR must stand alone.
- 📞 Ask every recruiter: **"What are the rounds, and is an IDE, running code or AI tools allowed?"** Then give the final week to your **weakest** round.

Next up: the **✅ Check** step. Explain the differences in your own words and see what you nailed. You've got this! 🎉`,quiz:{q:"Last one! For a Meta screen next week, which practice fits best?",options:["One problem a day, extended with follow-ups, slowly","Two medium problems in about 35 minutes in a plain editor, talking continuously and dry-running","Mostly behavioural stories with numbers"],answer:1,why:"Meta rewards pace in a plain editor with no code execution. Extending one problem slowly is the Google adjustment."}}],glossary:[{term:"big five",meaning:"The five largest US tech employers this lesson covers: Google, Meta, Amazon, Microsoft and Apple."},{term:"fundamentals",meaning:"The basic skills every company tests: clarify, solve, state complexity, test and communicate."},{term:"behavioural",meaning:"About how you have worked with people and handled situations in the past."},{term:"data structure",meaning:"A way of organising data in a program, such as a list or a lookup table."},{term:"complexity",meaning:"How running time and memory grow as the input grows."},{term:"Big-O",meaning:"The notation for complexity, such as O(n), describing how work grows with input size."},{term:"O(n)",meaning:"Work that grows in step with the number of items, n."},{term:"edge case",meaning:"An unusual input at the boundary, such as an empty list."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"medium problem",meaning:"A coding problem of middle difficulty on practice sites."},{term:"process",meaning:"Here, a company's hiring process: the series of steps from application to offer."},{term:"recruiter",meaning:"The company person who manages your application, schedules interviews and answers questions about them."},{term:"recruiter screen",meaning:"A short first call with the recruiter about your background and the role."},{term:"online assessment",meaning:"A timed coding test taken on your own computer, often scored automatically. Also called an OA."},{term:"proctored",meaning:"Monitored during a test to prevent cheating."},{term:"phone screen",meaning:"A live coding interview by video, usually 45 minutes, before the main loop."},{term:"loop",meaning:"The main set of interviews, several rounds of about 45 to 60 minutes. Also called the onsite."},{term:"debrief",meaning:"The meeting after the loop where interviewers discuss you and decide."},{term:"team match",meaning:"Being matched with a specific team after passing the interviews."},{term:"coding round",meaning:"An interview where you solve programming problems while an engineer watches and asks questions."},{term:"behavioural round",meaning:'An interview about how you have worked in the past, such as "tell me about a time...".'},{term:"rubric",meaning:"The scoring guide interviewers use, describing poor to excellent answers."},{term:"hiring committee",meaning:"A group that makes the hiring decision from interviewers' written feedback, sometimes without meeting you."},{term:"level",meaning:"The seniority a company hires you at, such as L3 at Google or E3 at Meta for new graduates."},{term:"IDE",meaning:"A full coding program with autocomplete and the ability to run code."},{term:"autocomplete",meaning:"Suggestions that appear as you type code."},{term:"plain editor",meaning:"A shared text box for code with no autocomplete and no way to run the code."},{term:"dry run",meaning:"Stepping through code by hand, writing down each value, to check it without running it. Also called a trace."},{term:"STAR",meaning:"A structure for behavioural answers: Situation, Task, Action, Result."},{term:"memory",meaning:"Where a computer holds data while it works. It is limited in size."},{term:"streaming",meaning:"Input that arrives a little at a time, so you cannot see all of it before starting."},{term:"Googleyness and Leadership",meaning:"The name of Google's behavioural interview round."},{term:"project deep-dive",meaning:"An interview where you explain something you built, in detail."},{term:"structured interviewing",meaning:"Interviewing with approved questions, written feedback and rubrics, so candidates are judged consistently."},{term:"vetted",meaning:"Checked and approved in advance."},{term:"packet",meaning:"The bundle of all interviewers' written feedback that a hiring committee reviews."},{term:"follow-up",meaning:'An extra question that extends the original problem, such as "now the input is streaming".'},{term:"Gemini",meaning:"The name of Google's own AI system."},{term:"code comprehension",meaning:"Understanding and explaining code that already exists."},{term:"pilot",meaning:"A small trial run before something is rolled out widely."},{term:"optimise",meaning:"To make a solution faster or use less memory."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"proactivity",meaning:"Acting before being asked."},{term:"unstructured environment",meaning:"A situation without clear instructions or set processes."},{term:"AI-assisted",meaning:"Done with the help of an AI tool. In an AI-assisted round, how you direct and check the AI is graded."},{term:"codebase",meaning:"All the files of a software project."},{term:"pattern",meaning:"A common shape of problem with a known kind of solution, which you learn to recognise quickly."},{term:"Leadership Principles",meaning:"Amazon's 16 written values, such as Customer Obsession, Ownership and Deliver Results. Often called LPs."},{term:"Bar Raiser",meaning:"At Amazon, a trained interviewer from outside the hiring team who protects the hiring bar and leads the debrief."},{term:"hiring bar",meaning:"The level a candidate must reach to be hired."},{term:"object-oriented design",meaning:"Organising a program around things that hold their own data and actions."},{term:"distributed computing",meaning:"Many computers working together on one job."},{term:"story bank",meaning:"Your set of prepared STAR stories, ready to use in behavioural questions."},{term:"Have Backbone; Disagree and Commit",meaning:"An Amazon principle: argue your view respectfully, then fully support the decision once it is made."},{term:"data-driven",meaning:"Making decisions based on measured evidence and numbers."},{term:"hiring manager",meaning:"The person who leads the team you would join."},{term:"project walkthrough",meaning:"An interview where you explain one of your projects, usually to the hiring manager."},{term:"veto",meaning:"The right to block a decision alone."},{term:"corner case",meaning:"A situation where two or more unusual conditions happen at once."},{term:"pseudocode",meaning:"Rough, informal code-like English that would not actually run."},{term:"growth mindset",meaning:"Believing skills grow with effort and treating mistakes as chances to learn."},{term:"trade-off",meaning:"What you gain and what you give up when choosing one option over another."},{term:"component",meaning:"One part of a system, with its own job, that connects to the other parts."},{term:"take-home",meaning:"A task you complete in your own time and send back."},{term:"debugging",meaning:"Finding and fixing mistakes in code."},{term:"design round",meaning:"An interview where you plan how a system would be built."},{term:"architecture",meaning:"How the parts of a system are arranged and connected."},{term:"domain",meaning:"The area of work a team focuses on, such as maps, audio or health."},{term:"résumé",meaning:"The one or two page summary of your experience you send when applying. Also called a CV."},{term:"Fortune 500",meaning:"A yearly list of the 500 largest US companies by revenue."},{term:"recorded video interview",meaning:"An interview where you record answers to fixed on-screen questions for later review."},{term:"HireVue",meaning:"A common tool companies use for recorded video interviews."},{term:"panel",meaning:"An interview with several interviewers at once."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"dictionary",meaning:"A set of labelled values in curly brackets, each label mapping to a value."},{term:"hypothesis",meaning:"Your best guess at the cause of something, which you then test."},{term:"def",meaning:"Python word that starts a new function."},{term:"function",meaning:"A named, reusable chunk of code that takes inputs and gives back an answer."},{term:"sorted",meaning:"Python tool that returns a new list in order."},{term:"lambda",meaning:"A tiny one-line function written without a name, often used to say what to sort by."},{term:"list",meaning:"An ordered collection of items in square brackets."},{term:"for loop",meaning:"Code that repeats the same steps once for each item, such as once per day."},{term:"%",meaning:"Python's remainder operator: 7 % 3 is 1, because 7 divided by 3 leaves 1."},{term:"len",meaning:"Python's tool for counting the items in something."},{term:"tuple",meaning:'A small fixed group of values in round brackets, such as (1, "coding").'},{term:"return",meaning:'Python word meaning "hand this answer back".'},{term:"coding environment",meaning:"The program used for writing code in an interview."},{term:"unaided",meaning:"Without any help, such as no AI and no autocomplete."},{term:"database",meaning:"An organised store of information that software saves to and looks things up in."},{term:"query",meaning:"A question asked of a database."},{term:"data model",meaning:"The plan of what tables and fields a database holds and how they relate."},{term:"schema",meaning:"The formal structure of a database: its tables, fields and rules."},{term:"graph database",meaning:"A database that stores things and the links between them, such as people and friendships."},{term:"prototype",meaning:"An early working version of something, built to test an idea."},{term:"debug",meaning:"To find and fix mistakes in code."},{term:"deployment",meaning:"Putting new code onto the computers that run the live system."},{term:"mock-interview log",meaning:"A record of your practice interviews and how each went, often with scores."}]};export{e as default};
