const e={id:"company-prep-worked-lesson",unitId:"company-prep",order:1,title:"Build a preparation plan for one role",summary:"General interview practice is useful, but the fastest gains come from preparing for one specific role. Start from the job description and any preparation material the recruiter sends, turn each required skill into a timed drill that looks like the real interview, and keep a practice log that shows which mistakes keep recurring. Finish by preparing two questions about the team that only someone who read this description could ask.",keyPoints:["Start from the job description and the recruiter's material; list the skills that must be demonstrated.","Turn each skill into a drill in the form the interview will test it, such as a timed SQL question with joins and window functions, with a time limit and explicit edge cases.","Drills expose what you cannot do under pressure; reading only confirms what you recognise.","Each log entry records the question, your first approach, the step that took longest or went wrong, and one specific improvement.","Review the log for recurring failure modes and aim the next drill at the weakest one, not at what already feels comfortable.","Revisit a failure a few days later with a different question to check the fix stuck.","Prepare two specific questions about the team that reference something concrete in the description; generic questions get generic answers and signal low preparation."],body:"",resources:[],video:{youtubeId:"6ZZX9iIgFoo",title:"Prepare for Your Google Interview: Coding",channel:"Life at Google"},check:[{q:"Explain how you would turn a single line from a job description, such as 'strong SQL and data modelling', into concrete drills. Why drills rather than reading?",rubric:["Translate the skill into the form the interview will test: a timed SQL question with joins and window functions, or a modelling exercise for a given scenario.","Set a time limit and explicit edge cases so the drill resembles interview pressure.","Drills expose what you cannot do under pressure; reading only confirms what you recognise.","Repeat the drill with a different question a few days later to check the weakness is fixed."]},{q:"What belongs in each practice-log entry and how does the log change what you practise next?",rubric:["The question, your first approach, the step that took longest or went wrong, and one specific improvement.","Reviewing the log reveals recurring failure modes (for example, always slow on edge cases or on the complexity statement).","You then choose the next drill to target that failure mode rather than practising what already feels comfortable.","Revisiting a failure a few days later with a different question tests whether the fix stuck."]},{q:"Why prepare two questions about the team that reflect the specific role, and what distinguishes a good question from a generic one?",rubric:["Specific questions show you read the description and thought about the work, which interviewers remember.","A good question references something concrete: the data volume mentioned, the team's stack, how they handle on-call or review.","Generic questions ('what is the culture like?') signal low preparation and get generic answers.","The answers also help you decide whether the role fits you, which is the real purpose of the questions."]}],bites:[{emoji:"🚗",title:"Reading the whole highway code vs practising the hill start",body:`Imagine preparing for your driving test by reading the **entire** highway code twice, cover to cover. 📖📖

Then you learn that your test centre **always** includes a hill start and parallel parking on a busy street. You've practised neither.

Your friend read only the parts that matter, then practised a hill start **twenty times**, writing down what went wrong each time. Who's more likely to pass? 🏁

Preparation works best when it's **aimed at the actual test**.

Job interviews are the same. Reading about coding or databases *in general* feels productive. But a specific job has a specific list of skills, and its interviews test those skills in specific formats. A **role** is one particular job at one particular company, like "Software Engineer I, Data Platform team".

**In this lesson you'll learn to build a preparation plan for one role:**
1. read the job advert and anything the company sends you,
2. pull out the skills they'll test,
3. turn each skill into a **drill** that looks like the real interview,
4. keep a **practice log** that reveals the mistakes you keep making,
5. prepare **questions for the team** that prove you did the reading.

You don't need to know anything about hiring to follow this. By the end, you'll be able to take any job posting and produce **a week of targeted practice** from it. Every term gets explained along the way. 🚀`,words:["role"],quiz:{q:"In the driving test story, why is the friend more likely to pass?",options:["They read more of the highway code","They practised exactly what the test includes, and noted what went wrong each time","They were lucky"],answer:1,why:"Aimed practice plus notes on mistakes beats broad reading. The rest of this lesson applies that idea to interviews."}},{emoji:"🗺️",title:"The plan in five steps",explain:{what:"A five-step plan for preparing for one specific role: collect sources, extract skills, design drills, keep a practice log, and prepare team questions.",how:"Start from the job advert and the company's material, turn each skill into a timed interview-style exercise, record every attempt, let the log choose the next drill, and finish with two specific questions.",why:"Aimed practice beats general reading, and the log-to-drill loop means each day's practice targets your current weakest spot instead of what feels comfortable."},body:`Here's the whole plan on one page. Each step gets its own section next.

| Step | What you do | What you end up with |
|---|---|---|
| 1. **Collect** | Gather the job advert, the recruiter's material, the company's public prep pages | A folder of sources |
| 2. **Extract** | Turn each line into "how would an interview test this?" | A list of testable skills |
| 3. **Drill** | Practise each skill in interview form: timed, unaided, edge cases first | Daily focused exercises |
| 4. **Log** | Record every drill: question, approach, slow step, one fix | A record that reveals patterns |
| 5. **Ask** | Prepare two specific questions about the team | A strong ending to each interview |

Notice how the steps feed each other:

\`\`\`text
advert -> skills -> drills -> log -> (log shows weak spot) -> next drill
                                \\-> team questions come from the advert too
\`\`\`

Step 4 feeds back into step 3. That loop is the engine of the whole plan: your log tells you what to practise next, so you never waste a day on things you're already good at. 🔁

The plan also fits in a normal week. A drill is short, often 20 to 25 minutes, so you can do one or two a day alongside studies or work.`,quiz:{q:"Which step feeds back into choosing what you practise next?",options:["Step 4, the practice log","Step 1, collecting sources","Step 5, team questions"],answer:0,why:"Reviewing the log reveals your recurring mistakes, and the next drill targets them. That loop is the engine of the plan."}},{emoji:"📥",title:"Step 1: collect the sources",explain:{what:"Step 1 is gathering the job description, the recruiter's preparation material and the company's public preparation pages.",how:"Save the posting, keep whatever the recruiter sends, ask them about rounds, environment, AI rules and values if nothing arrives, and read the company's published prep pages.",why:"These sources tell you what the interviews will actually contain, so every later step is aimed at the real test instead of at everything."},body:`Gather three things for the role:

**1. The job description**, saved somewhere safe, because postings get taken down. The **job description** (**JD**, or **posting**) is the advert for the role. It usually lists **responsibilities** (what you'll do) and **qualifications** (what they want you to know), sometimes split into "required" and "preferred".

**2. Anything the recruiter sent.** The **recruiter** is the company person who manages your application and schedules interviews. Recruiters often send **preparation material**: an email or link describing the interview rounds and topics.

If they haven't sent anything, **ask**:
- How many rounds, and of what kind?
- What **coding environment** (the program you'll write code in during the interview)?
- Are AI tools allowed?
- Which values or principles does the team emphasise?

**3. The company's public preparation pages**, if they exist:
- **Amazon** publishes a list of software development topics and its **Leadership Principles** (Amazon's published list of values it hires and works by).
- **Microsoft** publishes technical interviewing tips.
- **Meta** publishes an interview preparation blog post.

Two more people you'll hear about:
- The **hiring manager** leads the team you'd join, and makes or shares the final hiring decision.
- The **interview loop** is the main set of interviews, after the first short screening calls.

Why bother collecting? Because these sources tell you **what the test contains**. Without them, you're the person reading the whole highway code. 🚗`,words:["job description","responsibilities","qualifications","recruiter","preparation material","coding environment","Leadership Principles","hiring manager","interview loop"],quiz:{q:"The recruiter hasn't sent any preparation material. What should you do?",options:["Wait and hope it arrives","Prepare for everything equally","Ask them about the rounds, coding environment, AI rules and team values"],answer:2,why:"Asking is normal and professional, and the answers decide what you practise. Preparing for everything is the highway-code mistake."}},{emoji:"🧾",title:"Decoding a data job advert",explain:{what:"The vocabulary of a data-focused job advert: databases, tables, rows, columns, SQL, joins, window functions, data modelling, Python, pipelines and events.",how:"Data sits in tables of rows and columns; each SQL query asks a question of it; joins match rows across tables; window functions calculate across related rows; pipelines move and process events automatically.",why:"You can't turn an advert into drills until you understand what each line means and how it could be tested."},body:`Our example role works with data, so its advert uses words you need first. Here they are, in plain English:

- A **database** is an organised store of information. It keeps data in **tables**, like spreadsheets: each **row** is one record (one order), each **column** is one named field (\`ordered_at\`).
- **SQL** (often said "sequel") is the language for asking a database questions, such as *"total sales per customer last month"*. One question written in SQL is a **query**.
- A **join** combines rows from two tables that share a value, like matching each order to its customer through a shared customer number.
- A **window function** computes something across related rows **without** squashing them into one, such as each customer's running total, or ranking each customer's orders from newest to oldest.
- **Data modelling** means deciding what tables to have, what columns each has, and how they relate.
- **Python** is a popular programming language that reads almost like English.
- A **data pipeline** is a chain of automatic steps that moves data along: collect it, clean it, store it, like a factory conveyor belt for information. 🏭
- An **event** is one recorded happening, such as "user clicked Buy at 10:02".
- To **process** data is to handle it: read it, clean it, store it.

Here's a tiny example of tables and a join:

\`\`\`text
customers                 orders
| id | name |             | id | customer_id | ordered_at |
|----|------|             |----|-------------|------------|
| 1  | Ana  |             | 7  | 1           | 2026-11-20 |
| 2  | Ben  |             | 8  | 1           | 2026-11-10 |

join on customers.id = orders.customer_id:
| name | ordered_at |
| Ana  | 2026-11-20 |
| Ana  | 2026-11-10 |     (Ben has no orders, so no row)
\`\`\`

With these words, a line like *"Strong SQL and data modelling"* stops being vague, and you can work out what an interviewer would actually ask. 🔓`,words:["database","table","row","column","SQL","query","join","window function","data modelling","Python","data pipeline","event","process"],quiz:{q:"In the example, why does Ben not appear in the joined result?",options:["Ben has no orders, so there is no matching row to combine","Ben's name is too short","Joins only return the first customer"],answer:0,why:"A join combines rows that share a value. Ben's id appears in no order, so there's nothing to pair him with, and he drops out."}},{emoji:"🔎",title:'Step 2: turn each line into "how would they test this?"',explain:{what:"Step 2 is extracting every testable skill from the advert and translating each into the form an interview will test it.",how:'Read line by line, skip untestable fluff, and for each skill ask "how would an interviewer test this?", then design a drill in that exact form.',why:`A vague skill like "strong SQL" can't be practised; a timed SQL question with a window function and named edge cases can. The translation turns hope into a plan.`},body:`Go through the advert **line by line** and write down every skill an interviewer could test. A **skill** is something you must be able to *do*, such as "write SQL that combines tables".

**Ignore generic phrases** like "passionate" or "fast-paced": nobody can test those. Focus on things that could become a question.

Then, for each skill, ask the key question: **in what form will an interview test this?**

| Line in the advert | What an interview would actually ask | Drill |
|---|---|---|
| "Strong SQL and data modelling" | A timed SQL problem with joins, grouping and window functions; or "design tables for this scenario" | One timed SQL question a day; one modelling exercise every few days |
| "Proficient in Python" | A **coding round** (solving a programming problem live) at medium difficulty | One timed problem with explicit edge cases, spoken aloud |
| "Experience building data pipelines" | A **project deep-dive**: "walk me through a pipeline you built" | A two-minute spoken walkthrough of your own project, recorded |
| "Processes millions of events per day" | **Scale** follow-ups: "what if the input were 100 times larger?" | After each problem, state what happens at 1 million and 1 billion rows |

A **project deep-dive** is an interview where you explain something you built, in detail. **Scale** means size: how the solution copes as data grows.

**This translation is the key move of the whole lesson.** 🔑

> "Strong SQL" is not something you can practise.
> "A 20-minute SQL question that needs a window function, with a customer who has no orders" **is**.

Vague words become concrete exercises. That's what makes preparation targeted instead of hopeful.`,words:["skill","coding round","project deep-dive","scale"],quiz:{q:`A posting says "Processes millions of events per day". What's a good drill for that line?`,options:["After each problem, say what happens at 1 million and 1 billion rows","Read an article about big data","Ignore it; it's not a skill"],answer:0,why:'Interviewers test it with scale follow-ups, so the drill is a habit of answering "what at 1 million? 1 billion?" after every problem.'}},{emoji:"⏱️",title:"Step 3: what makes a good drill",explain:{what:"A drill is a short practice exercise on one skill under interview conditions; a good one is in the interview's form, timed, and has edge cases written down first.",how:"Pick a question in the real format, set a timer (about 20 to 25 minutes for medium problems), list the edge cases before solving, then check your answer against each.",why:"Matching the format and the time pressure makes practice transfer to the real thing, and listing edge cases first stops you only testing what your solution already handles."},body:`A **drill** is a short, focused practice exercise on one skill, done under conditions like the real interview: **timed**, **unaided** (no notes, no AI, no searching), and **speaking aloud**. Think of a footballer practising penalties, not watching highlights. ⚽

A good drill has **three properties**:

**1. It's in the interview's form.** If the interview gives you a SQL problem and a blank editor, the drill gives you a SQL problem and a blank editor, **not** a tutorial.

**2. It has a time limit.** Interview pressure changes how you think. Reasonable starting points:

| Drill type | Time limit |
|---|---|
| Medium SQL question | 20 minutes |
| Medium coding problem | about 20 to 25 minutes |

**3. It has explicit edge cases, written down before you start.** An **edge case** is an unusual input at the boundary, the kind that breaks careless solutions:
- "a customer with no orders",
- "two orders at the same **timestamp**" (a timestamp is the exact date and time something happened),
- "an empty table".

Then check your answer against **each** one.

Why write edge cases **first**? Because once you've written a solution, you tend to test the cases it already handles. Writing them first is like setting the exam questions before seeing your own answers. 📝

One last rule: when you've failed a drill, **repeat that kind of drill a few days later with a different question**. That checks the weakness is actually fixed (more on this in the log step).`,words:["drill","unaided","edge case","timestamp"],quiz:{q:"Why write the edge cases down BEFORE solving?",options:["To fill time","So you don't only test the cases your finished solution already handles","Because interviewers collect them"],answer:1,why:"After solving, you naturally check what you built. Listing edge cases first keeps the test honest, like setting exam questions before seeing your answers."}},{emoji:"🧠",title:"Why drills beat reading",explain:{what:"Drills beat reading because reading tests recognition (knowing something when you see it) while interviews test production (making it from nothing under pressure).",how:'A drill puts you in front of a blank page with a timer, so any gap between "I know that" and "I can write that" shows up immediately.',why:"Recognition feels exactly like knowledge, so reading hides your gaps. Drills reveal them at home, where you can fix them, rather than in the interview."},body:`Reading feels productive. You read an article about window functions, nod along, and think *"yes, I know that"*. So why isn't it enough?

Because there are two different kinds of knowing:

| | **Recognition** | **Production** |
|---|---|---|
| What it means | Knowing something when you **see** it | Being able to **make** it yourself, from nothing |
| Everyday example | Recognising a song when it plays | Singing it from memory |
| How it feels | "Yes, I know that" | "Wait, how does it start again?" 😅 |
| What tests it | Reading | Drills |

**Reading confirms what you recognise.** You see a window function in an article and think "I know that".

**A drill exposes what you cannot do under pressure.** You sit down to write one in 20 minutes and discover you can't remember the **syntax** (the exact way it must be written) for ranking within a group.

Recognition **feels** like knowledge. But the interview tests **production**: a blank editor, a ticking clock, nobody showing you the answer.

\`\`\`text
Reading:  article -> "makes sense" -> feels ready      (gap stays hidden)
Drill:    blank page -> stuck at minute 6 -> gap found -> gap fixed
\`\`\`

Only drills find the gap. And finding it at home, with time to fix it, is far better than finding it in the interview. 🎯`,words:["recognition","production","syntax"],quiz:{q:"You read three articles on window functions and feel confident. What have you mostly practised?",options:["Production: writing them from scratch","Both equally","Recognition: knowing them when you see them"],answer:2,why:"Reading builds recognition. Only producing one yourself under time pressure tells you whether you can actually write it."}},{emoji:"🗃️",title:"A sample SQL drill, set and solved",explain:{what:"A model SQL drill: the task, tables and edge cases written as comments first, then a query using ROW_NUMBER to find each customer's second most recent order.",how:"The inner query numbers each customer's orders newest-first (restarting per customer with PARTITION BY); the outer query joins customers to the row numbered 2.",why:"It shows both halves of a good drill: setting it properly (form, time, edge cases) and producing a solution you can then check against those edge cases."},body:"Here's a drill written the way you'd set it for yourself, then a solution:\n\n```sql\n-- Drill (20 minutes): for each customer, return their second most recent order date.\n-- Tables: customers(id, name), orders(id, customer_id, ordered_at)\n-- Edge cases to check: customer with no orders; customer with one order;\n-- two orders with the same ordered_at.\nSELECT c.name, o.ordered_at\nFROM customers c\nJOIN (\n    SELECT customer_id, ordered_at,\n           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY ordered_at DESC) AS rn\n    FROM orders\n) o ON o.customer_id = c.id AND o.rn = 2;\n```\n\nPiece by piece:\n\n- Lines starting `--` are **comments**: notes for humans that the database ignores. Here **the comment block is the drill itself**: task, tables, edge cases, written **before** solving.\n- **`SELECT`** names the columns you want back; **`FROM`** names the table to read. `customers c` gives the table a short nickname, `c` (an **alias**).\n- The part in brackets is an **inner query** (a query inside a query). It reads `orders` and adds a number to each row with **`ROW_NUMBER()`**, which numbers rows 1, 2, 3...\n- **`OVER (...)`** says *how* to number them, which makes it a window function:\n  - **`PARTITION BY customer_id`** restarts the numbering for each customer, like giving each customer their own ticket roll,\n  - **`ORDER BY ordered_at DESC`** sorts newest first (**DESC** = descending, biggest to smallest), so the newest order gets number 1.\n- `AS rn` names that new column `rn`.\n- The outer `JOIN ... ON o.customer_id = c.id AND o.rn = 2` pairs each customer with **only** their row numbered 2: the second most recent order.\n\nNow the crucial part: does it survive the edge cases? 👇",words:["comment","SELECT","FROM","alias","inner query","ROW_NUMBER","PARTITION BY","ORDER BY","DESC"],quiz:{q:"What does `PARTITION BY customer_id` do here?",options:["Deletes duplicate customers","Restarts the row numbering for each customer","Sorts customers by name"],answer:1,why:"It splits the orders into one group per customer, so each customer's newest order is numbered 1, their next 2, and so on."}},{emoji:"🔍",title:"Checking the drill against its edge cases",explain:{what:"Checking the SQL drill's answer against each edge case: customers with one order, no orders, and tied timestamps.",how:"Trace the inner query's numbering on sample data, see which rows have rn = 2, then reason about each edge case: an inner join drops customers without a second order, a LEFT JOIN keeps them with NULL, and ROW_NUMBER breaks ties arbitrarily.",why:'Edge cases are where solutions quietly go wrong. Checking them turns a query that "works" into one you can defend, and surfaces questions worth logging.'},body:`Let's run the query on some sample data:

\`\`\`text
orders:  Ana: 2026-11-01, 2026-11-20, 2026-11-10     Ben: 2026-11-05     Chen: (none)
\`\`\`

**Step 1: the inner query numbers each customer's orders, newest first:**

| customer | ordered_at | rn |
|---|---|---|
| Ana | 2026-11-20 | 1 |
| Ana | 2026-11-10 | **2** |
| Ana | 2026-11-01 | 3 |
| Ben | 2026-11-05 | 1 |

**Step 2: the outer join keeps only rows where rn = 2.** Result: \`('Ana', '2026-11-10')\`. Just one row.

**Now each edge case:**

| Edge case | What happens | Acceptable? |
|---|---|---|
| Customer with **one** order (Ben) | No row numbered 2, so Ben is **left out** | Depends on the task |
| Customer with **no** orders (Chen) | No rows at all, so Chen is **left out** | Depends on the task |
| Two orders at the **same** time | \`ROW_NUMBER\` breaks the **tie** (an equal value) **arbitrarily**: either could be number 2 | A question to note in your log |

The plain \`JOIN\` is an **inner join**: it only keeps rows that find a match. If the task wanted every customer listed, with an empty date when there's no second order, you'd need a **\`LEFT JOIN\`**, which keeps **every** row from the left table (customers) even without a match, filling the gap with **NULL** (the database word for "no value"):

\`\`\`text
LEFT JOIN result:   ('Ana', '2026-11-10'), ('Ben', NULL), ('Chen', NULL)
\`\`\`

See what happened? Writing edge cases **first** made you ask *"should Ben and Chen appear?"*, a question you'd never have thought of otherwise. That's exactly the kind of insight that goes into your log. 📓`,words:["inner join","tie","LEFT JOIN","NULL"],quiz:{q:"You want every customer listed, with an empty date if they have no second order. What change is needed?",options:["Use a LEFT JOIN instead of the plain JOIN","Remove ROW_NUMBER","Sort by name"],answer:0,why:"A plain (inner) join drops customers with no matching row. A LEFT JOIN keeps every customer and fills missing values with NULL."}},{emoji:"📓",title:"Step 4: keep a practice log",explain:{what:"A practice log is a running record of every drill, with four fields: the question, your first approach, the step that took longest or went wrong, and one specific improvement.",how:"Right after each drill, fill in the four fields with concrete details, making the improvement something you can actually do in the next drill.",why:`Vague notes like "took a while" can't guide you. Specific entries pinpoint weaknesses and give you a ready-made action for next time.`},body:`A **practice log** is a running record of every drill: what you did, what went wrong, and what to change. After **every** drill, write one entry with **four fields**:

1. **The question** (or a link to it).
2. **Your first approach**, even if it was wrong.
3. **The step that took longest or went wrong.**
4. **One specific improvement**: not *"be better at SQL"* but *"write the edge cases as comments before writing the query"*.

Compare a weak entry and a strong one:

| | Weak ❌ | Strong ✅ |
|---|---|---|
| Question | "Did a SQL problem about sales." | "Total sales per region per month, including regions with no sales." |
| First approach | (missing) | "An inner join of sales to regions with GROUP BY." |
| Slow / wrong step | "Took a while." | "Regions with no sales disappeared; took 8 minutes to realise the inner join removed them." |
| Improvement | "Need more practice." | "When the question says 'including those with none', use a LEFT JOIN from the table that must keep all rows, and write that edge case as a comment first." |

(\`GROUP BY\` is SQL for "make one result row per group", here one per region per month.)

Why each field matters:
- The **question** lets you find a similar one later.
- The **first approach** shows *how you think by default*, which is often where the trouble starts.
- The **slow step** pinpoints the real weakness, not a vague feeling.
- The **one improvement** turns the entry into an action you can try **next time**.

"Went okay" is useless a week later. The strong entry is still useful a month later. ✍️`,words:["practice log","GROUP BY"],quiz:{q:'Which is a useful "one improvement"?',options:[`"For questions that say 'including those with none', start from a LEFT JOIN and write that edge case as a comment first."`,'"Get better at SQL."','"Practise more."'],answer:0,why:`It's specific enough to act on in the very next drill. "Get better" and "practise more" give you nothing to do differently.`}},{emoji:"🔁",title:"Reading the log: failure modes and revisits",explain:{what:"Reviewing the log reveals your failure modes (recurring types of mistake); you then target the weakest one and later revisit it with a different question.",how:"Tag each entry consistently, count the tags weekly, choose the next drills to attack the most common tag, and a few days later try a new question of the same kind.",why:"Practising strengths feels good but doesn't help. Targeting failure modes fixes what interviews would expose, and a different question checks the fix stuck rather than testing memory."},body:`A log becomes powerful when you **review** it, perhaps weekly. Patterns appear that you'd never notice from single sessions:

> *"In four of six entries, the slow part was edge cases."*
> *"I never stated the complexity."*

(**Complexity** here means how much work a solution needs as the input grows, such as "it looks at each row once". Interviewers expect you to say it.)

These repeating patterns are your **failure modes**: types of mistake you make again and again. To spot them, give each entry a short **tag** naming what went wrong, and use the **same** words every time ("edge cases", not sometimes "boundary" and sometimes "limits"), so they can be counted.

**Then aim the next drill at the weakest area**, not at what already feels comfortable.

Why is this hard? Practising what you're good at **feels** like progress: you solve it quickly and feel great. 😌 But it doesn't move your weakest area, and interviews find weak areas. The log stops you fooling yourself.

**Finally, revisit.** A few days later, try a **different** question of the **same** kind:

| Revisit with... | What it tests |
|---|---|
| The **same** question | Your **memory** of the answer |
| A **different** question of the same kind | Whether the **fix stuck** ✅ |

Example: you struggled with "second most recent order per customer". Three days later, try "top 3 products per category". Same skill (ranking within groups), new question. Solve it smoothly and the weakness is genuinely fixed.`,words:["complexity","failure mode","tag","revisit"],quiz:{q:`You failed a "rank within groups" SQL question. Three days later, what's the best revisit?`,options:["The exact same question again",'A different question needing the same skill, like "top 3 products per category"',"Something completely unrelated"],answer:1,why:"The same question tests memory. A new question of the same kind tests whether you can now actually do it."}},{emoji:"🐍",title:"Code: a tiny log reader, part 1",explain:{what:"A short Python script that reads a practice log to find your most frequent failure tag and the entries old enough to revisit.",how:"The log is a list of dictionaries. One function counts tags with Counter and returns the most common; the other keeps every question whose date is at least three days before today.",why:"It turns the review step into something automatic and shows why consistent tags matter: the counter can only group tags that are spelled the same."},body:'A practice log can be as simple as a **list** (an ordered collection in square brackets) in Python. This short script finds your weakest area and lists entries due for a revisit:\n\n```python\nfrom collections import Counter\nfrom datetime import date, timedelta\n\nlog = [\n    {"day": date(2026, 12, 1), "question": "2nd most recent order", "tag": "edge cases"},\n    {"day": date(2026, 12, 2), "question": "two-sum variant", "tag": "complexity not stated"},\n    {"day": date(2026, 12, 3), "question": "monthly retention", "tag": "edge cases"},\n    {"day": date(2026, 12, 4), "question": "dedupe with ROW_NUMBER", "tag": "syntax"},\n]\n\n\ndef weakest_area(log):\n    counts = Counter(entry["tag"] for entry in log)\n    return counts.most_common(1)[0]\n\n\ndef due_for_revisit(log, today, gap_days=3):\n    return [e["question"] for e in log if today - e["day"] >= timedelta(days=gap_days)]\n```\n\nLine by line:\n\n- **`import`** brings in ready-made tools. **`Counter`** counts how often each value appears. **`date`** is a calendar day; **`timedelta`** is a gap between days.\n- `log` is a **variable** (a named box) holding a list with one **dictionary** per drill. A dictionary is a set of labelled values in curly brackets: `"day"`, `"question"` and `"tag"` are the labels.\n- **`def`** starts a **function** (a named, reusable recipe). **`return`** hands back its answer.\n- `weakest_area`: `Counter(entry["tag"] for entry in log)` goes through every entry, picks out its tag, and counts them. `most_common(1)` gives the single most frequent tag with its count; `[0]` takes that first (and only) result.\n- `due_for_revisit` uses a **list comprehension** (a one-line way to build a list): *"for each entry e, keep its question **if** today minus its day is at least `gap_days` days"*. `gap_days=3` sets a **default**: 3, unless you say otherwise.\n\nThe questions are just labels. "Two-sum" is a classic coding puzzle (find two numbers that add up to a target), and "dedupe" means removing duplicates.',words:["list","import","Counter","date","timedelta","variable","dictionary","def","function","return","list comprehension","default"],quiz:{q:'Why must tags be written consistently, e.g. always "edge cases"?',options:["Python rejects inconsistent spelling","It makes the log shorter",'Counter only groups identical text, so "edges" and "edge cases" would be counted separately'],answer:2,why:"Counter treats different spellings as different tags, splitting one real weakness into several small counts and hiding it."}},{emoji:"🧮",title:"Code: a tiny log reader, part 2",explain:{what:"Running the log reader on the sample log, and tracing both results by hand.",how:'Count the tags to find the most common ("edge cases", 2), then for each entry compute how many days before 5 December it was and keep those at least 3 days old.',why:"Tracing proves the outputs and shows how the log turns scattered sessions into a clear next step: a weakest area to target and a list of revisits."},body:`Now run it, using **\`print\`** (which shows a result on screen):

\`\`\`python
print(weakest_area(log))
print(due_for_revisit(log, today=date(2026, 12, 5)))
\`\`\`

Output:

\`\`\`text
('edge cases', 2)
['2nd most recent order', 'two-sum variant']
\`\`\`

**Trace the first line.** Counting the tags:

| Tag | Count |
|---|---|
| edge cases | 2 |
| complexity not stated | 1 |
| syntax | 1 |

The most common is "edge cases", twice. So your next drills should start by writing edge cases first. 🎯

**Trace the second line**, with today = 5 December and a 3-day gap:

| Entry date | Days before 5 Dec | At least 3? | Due? |
|---|---|---|---|
| 1 Dec | 4 | yes | ✅ "2nd most recent order" |
| 2 Dec | 3 | yes (3 counts, because the check is "greater than or equal") | ✅ "two-sum variant" |
| 3 Dec | 2 | no | not yet |
| 4 Dec | 1 | no | not yet |

So on 5 December, it's time to revisit "second most recent order" and "two-sum" with **different** questions of the same kind.

Notice what the code **can't** do: it can't tell you whether "edge cases" was a big problem or a tiny one, or invent the next question. It just makes the pattern **visible**. The judgement stays with you. 🧠`,words:["print"],quiz:{q:"If today were 6 December instead, which entries would be due for revisit (3-day gap)?",options:["Only the 1 December entry","The 1, 2 and 3 December entries","All four entries"],answer:1,why:"6 Dec minus 1, 2 and 3 Dec gives 5, 4 and 3 days: all at least 3. The 4 Dec entry is only 2 days old."}},{emoji:"❓",title:"Step 5: two questions only you could ask",explain:{what:"Step 5 is preparing two questions for the interviewer that reference something concrete from this role: data volume, tech stack, on-call, code review.",how:"Reread the advert, pick details that matter to how you'd work (volume, tools, support rota, review), and turn each into a question about how the team handles it.",why:"Specific questions prove you prepared and stick in the interviewer's memory, while generic ones signal the opposite. Above all, the answers help you decide whether the role fits you."},body:`Most interviews end with *"Do you have any questions for me?"* Prepare **two** that reflect **this** role.

A **generic** question could be asked of any job, anywhere:
- *"What is the culture like?"*
- *"What does a typical day look like?"*

It signals low preparation, and it gets a generic answer. 😐

A **specific** question references something **concrete** from the advert or the conversation:

| It references... | Example question |
|---|---|
| The data volume mentioned | "The posting mentions millions of events a day. Where does the pipeline struggle most at that volume?" |
| The **tech stack** | "You use Airflow for scheduling. How do you test a pipeline change before it runs on **production** data?" |
| How they work | "How does **on-call** work for new engineers, and what does **code review** look like on the team?" |

Words:
- The **tech stack** (or **stack**) is the set of languages and tools a team uses, such as Python, PostgreSQL (a database) and Airflow (a tool that runs pipeline steps on a schedule).
- **Production** is the live system and the real data real users depend on.
- **On-call** is a rota where engineers take turns being available to respond when a live system breaks, including outside working hours.
- **Code review** is teammates reading each other's code before it's added to the shared code.

**Specific questions do two jobs:**
1. They show you **read the advert and thought about the work**, which interviewers remember.
2. More importantly, the answers help **you** decide whether the role fits you. That's their **real purpose**: you're choosing them too. 🤝`,words:["tech stack","on-call","code review"],quiz:{q:"What's the REAL purpose of asking specific questions at the end?",options:["To fill the remaining time","To get answers that help you decide whether the role fits you","To show off vocabulary"],answer:1,why:"Showing preparation is a bonus. The main point is that you're choosing them too, and concrete answers help you decide."}},{emoji:"🧭",title:"Worked example, part 1: from advert to drills",explain:{what:"The first part of a worked plan: turning a real-looking advert's qualifications into a table of daily drills with time limits and edge cases.",how:"For each qualification, name the skill, design a drill in interview form, set a time limit and list edge cases in advance, ending with a schedule of daily and every-other-day exercises.",why:"It shows the translation step done in full, so you can copy the pattern for any posting you're applying to."},body:`Here's a full plan for an illustrative role: **"Software Engineer I, Data Platform"** at a large company. Its qualifications include:

> - Proficiency in Python
> - Strong SQL and data modelling
> - Experience with testing and code review
> - Our pipelines process millions of events per day

**Extracted skills and drills:**

| Skill | Drill | Time limit | Edge cases written in advance |
|---|---|---|---|
| SQL with joins and window functions | One timed SQL problem daily | 20 min | No matching rows, ties, NULLs |
| Data modelling | Design tables for a scenario (e.g. a course booking system), every other day | 25 min | **Many-to-many** links, deleted records |
| Python coding | One medium problem daily, spoken aloud | 25 min | Empty, one item, duplicates |
| Testing | After each Python problem, write three tests | 5 min | **Boundary** and **error path** |
| Scale | After each problem, say what happens at 1 million and 1 billion rows | 2 min | Memory as well as time |

New words:
- **Many-to-many**: when each item on one side can link to many on the other, and the reverse. Each course has many students, and each student takes many courses.
- A **test** is a small program that checks code gives the right answers.
- A **boundary** is the edge of what's allowed (the first item, the last, exactly the limit). An **error path** is what code does when something goes wrong.

💬 *Commentary: each vague line has become a **concrete daily action** with a time limit. "Processes millions of events" became a two-minute scale habit attached to every single problem. And the whole table fits in about an hour a day.* ⏰`,words:["many-to-many","test","boundary","error path"],quiz:{q:'Which drill came from the line "Our pipelines process millions of events per day"?',options:["One timed SQL problem daily","Stating what happens at 1 million and 1 billion rows after each problem","Writing three tests"],answer:1,why:"Volume becomes a scale habit: after every problem, explain how your solution copes at much larger sizes."}},{emoji:"📒",title:"Worked example, part 2: the log in action",explain:{what:"The second part of the worked plan: three real-looking log entries, a revisit, and a week-later review that finds and fixes a failure mode.",how:`Each entry records question, first approach, slow step and one improvement; day 4 revisits day 1's weakness with a new question; the weekly tag count shows "edge cases" in 5 of 7 entries, so the next week targets it.`,why:'It shows the log-to-drill loop producing measurable improvement, from 5 in 7 entries tagged "edge cases" down to 1 in 7.'},body:`Three days of log entries for the same role:

| Day | Question | First approach | Longest or wrong step | One improvement |
|---|---|---|---|---|
| 1 | Second most recent order per customer | ORDER BY with LIMIT | Realised LIMIT applies to the whole table, not per customer; switched to ROW_NUMBER at minute 14 | For "per group" questions, reach for PARTITION BY first |
| 2 | Design tables for course bookings | One bookings table with a list of students | Stuck on many students per course and many courses per student | Draw a **link table** for every many-to-many before writing columns |
| 3 | **Monthly active users** | COUNT of user IDs per month | Counted the same user twice in a month | Ask "distinct or total?" before writing any count |

Words: **\`LIMIT\`** keeps only the first few rows of a result. A **link table** connects two tables in a many-to-many, one row per pairing (student 4 takes course 9). **Monthly active users** is the number of different people who used a product in a month. **\`COUNT\`** counts rows; adding **\`DISTINCT\`** counts each different value only once.

💬 *Commentary: each "one improvement" is specific enough to act on in the very next drill.*

**The revisit:** day 1's improvement is tested on **day 4** with a **different** "per group" question: *"top 3 products per category"*. Solved in **11 minutes** instead of 14-plus. The fix stuck. ✅

**After a week**, the tags show "edge cases" in **five of seven** SQL entries. That's a failure mode. So next week, every drill begins by writing three edge cases as comments before any query. Result: that tag drops to **one in seven**. 📉

That's the whole loop working: drill → log → spot the pattern → target it → revisit → confirmed fixed.`,words:["LIMIT","link table","monthly active users","COUNT","DISTINCT"],quiz:{q:`After the first week, "edge cases" appears in 5 of 7 SQL entries. What's the right response?`,options:["Practise something more comfortable for a change","Start every drill next week by writing edge cases as comments first","Stop doing SQL drills"],answer:1,why:"The log revealed a failure mode, so the next drills target it directly. The tag dropping to 1 in 7 shows it worked."}},{emoji:"💬",title:"Worked example, part 3: the two team questions",explain:{what:"The final part of the worked plan: two team questions built from concrete details in the advert, and what their answers can tell you.",how:"Each question names something specific (event volume, testing and review) and asks how the team actually handles it, especially for a new engineer.",why:"The answers reveal how supported you'd be and how carefully the team works, helping you judge fit, while showing the interviewer you prepared properly."},body:`The candidate's two prepared questions:

> **1.** "The description mentions millions of events per day. When a pipeline job fails at that volume, how does the team find out, and what does a new engineer's role in that look like?"

> **2.** "How is code review done on the team, and how are SQL changes tested before they run on production data?"

💬 *Commentary: both reference **concrete things from the description** (event volume; testing and review). Both get answers that help decide whether the team's way of working suits a new graduate.*

Let's see what each question could reveal:

| Question | A reassuring answer might sound like... | A warning sign might sound like... |
|---|---|---|
| 1. Pipeline failures | "Alerts go to the on-call engineer; new people shadow someone for their first few rotations." | "Usually a customer tells us." |
| 2. Review and testing | "Every change gets a review, and SQL runs on a copy of the data first." | "We mostly test in production." |

Neither answer is a trick. But each tells you something real about **what your days would be like** and **how much support you'd get**, which a generic *"what's the culture like?"* never would.

And from the interviewer's side? They've just heard a candidate who read the advert, understood what "millions of events" implies, and cares about doing the work properly. That's memorable. 🌟`,quiz:{q:`Why is "how are SQL changes tested before they run on production data?" better than "what's the culture like?"`,options:["It's longer","It references something concrete about the role, and its answer tells you how the team really works","Interviewers dislike questions about culture"],answer:1,why:"Specific questions get specific answers that help you judge fit, and they show you read and thought about the advert."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Each of these feels sensible at the time. That's why they're traps:

1. **Preparing in general.** It feels safe but spreads effort across topics the role doesn't test. **Fix:** start from the job description.
2. **Reading instead of drilling.** Recognition feels like knowledge. **Fix:** only timed, unaided drills reveal gaps.
3. **No time limit.** Without one, you practise thinking slowly. **Fix:** set a timer.
4. **Log entries that say "went okay".** They're useless later. **Fix:** record the slow step and one specific improvement.
5. **Practising your strengths.** Comfortable, but it doesn't move your weakest area. **Fix:** let the log point you at the weakest tag.
6. **Re-doing the same question.** That tests memory, not skill. **Fix:** use a new question of the same kind.
7. **Generic questions for the interviewer.** They waste your chance to learn about the team and signal low preparation. **Fix:** two questions that reference concrete details.
8. **Inconsistent tags.** "Boundary" one day, "limits" the next, and the pattern hides. **Fix:** pick a small set of tag words and stick to them.`,quiz:{q:"You've solved the same SQL question five times and now finish it in 3 minutes. What does that mostly prove?",options:["That you remember that question; try a new one of the same kind instead","That you've mastered SQL","That SQL interviews are easy"],answer:0,why:"Repeating one question tests memory. A different question of the same kind shows whether the underlying skill is really there."}},{emoji:"🎤",title:"How this shows up in interviews",body:`This lesson is about preparation, but it shows up **inside** interviews in two ways.

**1. "Do you have any questions for us?"** comes at the end of most rounds. Two specific questions make a strong final impression, and get you useful answers.

**2. "Why this role?"** or **"What interests you about this team?"** The work you did extracting skills from the advert gives you a **concrete** answer:

> *"The posting mentions processing millions of events per day, and my own pipeline project was about making a **batch job** scale, so I'd like to work on that problem at a larger size."*

(A **batch job** is a program that processes a big pile of data in one go, often on a schedule, rather than one item at a time as it arrives.)

Compare that with *"It seems like a great company"*. One could be said by anyone; the other could only be said by someone who read **this** advert and connected it to their own work. 🔗

**Follow-ups to expect:**

| They ask | A strong answer |
|---|---|
| "What have you done to prepare?" | "I've been doing a timed SQL problem a day and tracking where I lose time." |
| "What's been hardest?" | Name your top failure mode from the log, and what you changed. |

That calm, specific answer signals exactly the **self-directed learning** (learning you organise and push yourself, without being told) that companies look for. Your log isn't just a study tool; it's interview material. 📓✨`,words:["batch job","self-directed learning"],quiz:{q:'Asked "what have you done to prepare?", which answer is strongest?',options:[`"I've read a lot."`,'"Not much, I like to stay relaxed."',`"I've been doing a timed SQL problem a day and tracking where I lose time."`],answer:2,why:"It's specific and shows a method: timed practice plus a log. That signals self-directed learning, which companies value."}},{emoji:"🏁",title:"Recap: a plan for one role",body:`You can now turn any job posting into a week of targeted practice:

- 📥 **Collect** the job description, the recruiter's material and the company's public prep pages. Ask the recruiter if nothing arrives.
- 🔎 **Extract** each testable skill and translate it into **the form the interview will test it**: "strong SQL" becomes "a 20-minute SQL question needing a window function, with a customer who has no orders".
- ⏱️ **Drill**: in interview form, **timed**, **unaided**, with **edge cases written first**.
- 🧠 Drills expose what you **can't produce under pressure**; reading only confirms what you **recognise**.
- 📓 **Log** every drill: the **question**, your **first approach**, the **step that took longest or went wrong**, and **one specific improvement**.
- 🔁 **Review** the log for recurring **failure modes** and aim the next drill at the **weakest**, not the comfortable.
- 📅 **Revisit** failures a few days later with a **different** question to check the fix stuck.
- ❓ Prepare **two specific team questions** that reference concrete details. Generic questions signal low preparation; specific answers help **you** decide whether the role fits.

Next up: the **✅ Check** step. Explain the plan in your own words and see what you nailed. Go get it! 🎉`,quiz:{q:"Last one! Which practice-log entry field turns the entry into something you can act on next time?",options:["The question","The date","One specific improvement"],answer:2,why:"The improvement is the action: a concrete change to try in the next drill. The other fields explain what happened; this one changes what happens next."}}],glossary:[{term:"role",meaning:"One particular job at one particular company."},{term:"job description",meaning:"The advert for a role, listing what you will do and what they want you to know. Also called a JD or posting."},{term:"responsibilities",meaning:"The part of a job description that says what you will do in the role."},{term:"qualifications",meaning:"The part of a job description that says what they want you to know or have done."},{term:"recruiter",meaning:"The company person who manages your application and schedules your interviews."},{term:"preparation material",meaning:"An email or link from the recruiter describing the interview rounds and topics."},{term:"coding environment",meaning:"The program you write code in during an interview."},{term:"Leadership Principles",meaning:"Amazon's published list of values it hires and works by."},{term:"hiring manager",meaning:"The person who leads the team you would join and makes or shares the final hiring decision."},{term:"interview loop",meaning:"The main set of interviews that comes after the first short screening calls."},{term:"database",meaning:"An organised store of information, kept in tables."},{term:"table",meaning:"A grid of data inside a database, like a spreadsheet."},{term:"row",meaning:"One record in a table, such as one order."},{term:"column",meaning:"One named field in a table, such as ordered_at."},{term:"SQL",meaning:'The language for asking a database questions. Often said "sequel".'},{term:"query",meaning:"One question written in SQL."},{term:"join",meaning:"A SQL operation that combines rows from two tables that share a value, such as a customer number."},{term:"window function",meaning:"A SQL feature that calculates across related rows without squashing them into one, such as ranking each customer's orders."},{term:"data modelling",meaning:"Deciding what tables to have, what columns each has, and how they relate."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"data pipeline",meaning:"A chain of automatic steps that moves data along: collect, clean, store."},{term:"event",meaning:"One recorded happening, such as a user clicking Buy at a certain time."},{term:"process",meaning:"Here, to handle data: read it, clean it and store it."},{term:"skill",meaning:"Something you must be able to do, such as writing SQL that combines tables."},{term:"coding round",meaning:"An interview where you solve a programming problem live."},{term:"project deep-dive",meaning:"An interview where you explain something you built, in detail."},{term:"scale",meaning:"Size: how a solution copes as the amount of data grows."},{term:"drill",meaning:"A short, focused practice exercise on one skill under interview-like conditions: timed, unaided, speaking aloud."},{term:"unaided",meaning:"Without any help: no notes, no searching and no AI."},{term:"edge case",meaning:"An unusual input at the boundary of what is allowed, such as a customer with no orders or an empty table."},{term:"timestamp",meaning:"The exact date and time something happened."},{term:"recognition",meaning:"Knowing something when you see it, like recognising a song."},{term:"production",meaning:"Two meanings here: making something yourself from nothing, and the live system with the real data users depend on."},{term:"syntax",meaning:"The exact way code must be written to be understood by the computer."},{term:"comment",meaning:"A note in code for humans that the computer ignores. In SQL it starts with --."},{term:"SELECT",meaning:"SQL word naming the columns you want back."},{term:"FROM",meaning:"SQL word naming the table to read from."},{term:"alias",meaning:"A short nickname for a table or column, such as c for customers."},{term:"inner query",meaning:"A query written inside another query, whose result the outer query uses."},{term:"ROW_NUMBER",meaning:"A SQL window function that numbers rows 1, 2, 3 in a chosen order."},{term:"PARTITION BY",meaning:"Tells a window function to restart for each group, such as each customer."},{term:"ORDER BY",meaning:"SQL words that sort rows by a chosen column."},{term:"DESC",meaning:"Short for descending: sort from biggest or newest to smallest or oldest."},{term:"inner join",meaning:"A join that keeps only rows that find a match in both tables. A plain JOIN is an inner join."},{term:"tie",meaning:"When two values are equal, such as two orders at the exact same time."},{term:"LEFT JOIN",meaning:"A join that keeps every row from the first table even without a match, filling gaps with NULL."},{term:"NULL",meaning:'The database word for "no value here".'},{term:"practice log",meaning:"A running record of every drill: the question, your first approach, the slow or wrong step, and one improvement."},{term:"GROUP BY",meaning:"SQL words that make one result row per group, such as one per region per month."},{term:"complexity",meaning:"How much work a solution needs as its input grows, such as looking at each row once."},{term:"failure mode",meaning:"A type of mistake you make again and again."},{term:"tag",meaning:'A short, consistent label for what went wrong in a log entry, such as "edge cases".'},{term:"revisit",meaning:"To come back to a weak area a few days later with a different question of the same kind."},{term:"list",meaning:"An ordered collection of items in square brackets."},{term:"import",meaning:'Python word meaning "bring in these ready-made tools".'},{term:"Counter",meaning:"A Python tool that counts how often each value appears."},{term:"date",meaning:"A Python tool representing a calendar day."},{term:"timedelta",meaning:"A Python tool representing a gap of time, such as 3 days."},{term:"variable",meaning:"A name that stores a value, like a labelled box."},{term:"dictionary",meaning:'A set of labelled values in curly brackets, such as {"tag": "syntax"}.'},{term:"def",meaning:"Python word that starts a new function."},{term:"function",meaning:"A named, reusable chunk of code that takes inputs and gives back an answer."},{term:"return",meaning:'Python word meaning "hand this answer back".'},{term:"list comprehension",meaning:"A one-line Python way to build a list by going through items and keeping those that match a condition."},{term:"default",meaning:"The value used when you do not give one, such as gap_days=3."},{term:"print",meaning:"Python's instruction to show something on the screen."},{term:"tech stack",meaning:"The set of languages and tools a team uses. Often just called the stack."},{term:"on-call",meaning:"A rota where engineers take turns responding when a live system breaks, including outside working hours."},{term:"code review",meaning:"Teammates reading each other's code before it is added to the shared code."},{term:"many-to-many",meaning:"When each item on one side can link to many on the other, and the reverse, like students and courses."},{term:"test",meaning:"A small program that checks code gives the right answers."},{term:"boundary",meaning:"The edge of what is allowed, such as the first item, the last item or exactly the limit."},{term:"error path",meaning:"What code does when something goes wrong."},{term:"LIMIT",meaning:"SQL word that keeps only the first few rows of a result."},{term:"link table",meaning:"A table that connects two others in a many-to-many relationship, with one row per pairing."},{term:"monthly active users",meaning:"The number of different people who used a product in a month."},{term:"COUNT",meaning:"SQL tool that counts rows."},{term:"DISTINCT",meaning:'SQL word meaning "count or show each different value only once".'},{term:"batch job",meaning:"A program that processes a big pile of data in one go, often on a schedule."},{term:"self-directed learning",meaning:"Learning you organise and drive yourself, without being told what to do."}]};export{e as default};
