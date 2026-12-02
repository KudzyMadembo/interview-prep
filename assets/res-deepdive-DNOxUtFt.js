const e={id:"res-deepdive",unitId:"resume-star",order:2,title:"The project deep-dive template",summary:"In a project deep-dive the interviewer picks one project from your resume and keeps asking deeper questions until they find the edge of your knowledge. You can prepare for it, because the questions are predictable: what problem it solved, how the components fit, how much data or traffic it handled, what breaks first at 100 times the load, what you would do differently, and what the hardest bug or decision was. This lesson teaches you to answer each one with your own project's numbers and to say honestly where your part ended.",keyPoints:["Prepare six answers per project: problem and users, components and how one works, data volume, what breaks at 100x, what you would do differently, hardest bug or decision.","Draw the components and the data flow first, then go deep on one; the interviewer is checking structure first, then genuine understanding.","The interviewer is looking for the boundary of your knowledge; saying where your part ended beats guessing.","For 'what breaks first at 100x?', start from your real numbers, find the component with the tightest limit, name the symptom and the first fix.","Typical first fixes: add a database index, cache repeated reads, batch or spread out work, split data across machines (sharding).","'What would you do differently?' should name a specific decision, what you did not know then, the alternative and its trade-off, and where you learned it.","Rehearse each project aloud while sketching, so you can talk and draw at the same time under pressure."],body:"",resources:[{title:"Exponent: Elevating past projects (behavioural course)",url:"https://www.tryexponent.com/courses/eng-behavioral/elevating-past-projects",type:"course",free:!1,note:"Parts are free. Challenges plain STAR with a stronger structure."}],video:{youtubeId:"Twn1q82SKpE",title:"How to explain a technical project during an interview",channel:"mthree"},check:[{q:"An interviewer asks 'what breaks first at 100x?' about your project. Explain how you would reason toward an answer and why this question is asked.",rubric:["Identify the component with the tightest resource limit: the database, a single server, a batch job's runtime, or memory.","Explain the symptom you would see (timeouts, queue backlog, cost) and the first change you would make, such as indexing, caching, sharding, or batching.","The question tests whether you understand your own system's bottlenecks, not whether you have operated at scale.","Give specific numbers from your project (users, rows, requests) as the starting point so the 100x figure is concrete."]},{q:"Why does the deep-dive template ask you to draw the components and then explain how one component works? What is the interviewer checking at each step?",rubric:["The diagram shows whether you understand the system's structure and data flow rather than just the feature you touched.","Picking one component and going deep tests genuine understanding; it is hard to fake how a piece actually works.","The interviewer is looking for the boundary of your knowledge, so saying where your part ended is better than guessing.","Practising the drawing aloud beforehand means you can speak and sketch at the same time under pressure."]},{q:"How should you prepare an answer to 'what would you do differently now?' so that it strengthens rather than weakens your story?",rubric:["Name a specific decision and the information you lacked at the time, so it reads as growth rather than regret.","Explain the concrete alternative and the trade-off it would introduce, showing you have thought about both sides.","Tie it to something you learned since (a tool, a pattern, a review comment).","Avoid generic answers such as 'more tests'; the interviewer wants evidence of reflection on this project."]}],bites:[{emoji:"🍳",title:"The kitchen renovation chat",body:`A friend tells you they renovated their kitchen. 🍳 You ask a few questions:

- Why did you renovate?
- Who did the work?
- Where does the water pipe run now?
- What would happen if six people cooked at once?
- What would you do differently?

If they did the work themselves, they answer easily, and probably enjoy it. If they paid someone and only chose the tiles, the answers run out by the second question. Neither is shameful. But you learn a **lot** about what they actually know. 🔍

A **project deep-dive** (or walkthrough) is exactly this conversation, about a project on your **resume** (the one- or two-page summary of your education, experience and projects that you send when applying). In a job **interview**, the interviewer asks you to explain a past project, then keeps asking more and more detailed questions.

Mupiwa, the engineer whose advice anchors this app, predicted the questions closely: how a particular part of your program works, how many users it serves, and what you would change to make it work for 100 million users. Candidates who didn't fully understand their project get stuck right there.

**The good news:** the questions are **predictable**, so you can prepare. 🎉

**By the end of this lesson you'll be able to:**
- answer a six-question template for any project,
- sketch your project's parts and explain one in depth,
- reason step by step about *"what breaks first at 100 times bigger?"*,
- answer *"what would you do differently?"* so it **strengthens** your story.`,words:["project deep-dive","resume","interview"],quiz:{q:"What is the interviewer really learning in a deep-dive?",options:["How much you actually understand about the project, and where that understanding stops","How fancy your project sounds","Whether you can type quickly"],answer:0,why:"Like the kitchen questions, follow-ups quickly reveal what you really know. The interviewer is mapping your understanding, including its limits."}},{emoji:"📝",title:"The six-question template",explain:{what:"A template of six questions to prepare for every project: problem, parts, numbers, 100 times bigger, do differently, hardest bug.",how:"Write a short answer (three to five sentences) to each question for each project, then rehearse them aloud until you can say them without reading.",why:"Deep-dive questions are predictable, and together these six show the interviewer why the work mattered, how it works, its limits, and how you learn."},body:`Prepare **written answers** to these six questions for **every** project you list. Store them in this app and say them aloud until they flow. 🗣️

1. **What problem did it solve, and for whom?**
2. **Draw the parts. How does one of them work?**
3. **What was the traffic or data volume?** How many users, records, requests, files?
4. **What breaks first at 100 times bigger? What would you change?**
5. **What would you do differently now?**
6. **What was the hardest bug or decision?** (A **bug** is a mistake in code that makes it behave wrongly.)

Why these six? Because together they cover everything an interviewer wants to know:

| Question | What it reveals |
|---|---|
| 1. Problem and users | you understand **why** the work mattered |
| 2. Draw and explain | you understand **how** it works, not just your corner |
| 3. Numbers | you paid attention to the system's **size** |
| 4. 100 times bigger | you understand the system's **limits** |
| 5. Do differently | you **reflect** and learn |
| 6. Hardest bug | you can **solve problems** under real conditions |

This lesson takes them in turn, spending the most time on questions **2, 4 and 5**, because those are where candidates most often get stuck.

**A tip on format:** keep each written answer short, three to five sentences, in plain words. You're not writing an essay; you're preparing something you can **say** in under a minute. If you can't say it out loud without reading, it isn't ready yet. 📋`,words:["bug","template"],quiz:{q:"Which deep-dive question tests whether you understand your system's LIMITS?",options:["What problem did it solve?","What breaks first at 100 times bigger?","What was the hardest bug?"],answer:1,why:"Asking what fails when everything grows 100 times forces you to reason about which part of your system has the least spare capacity."}},{emoji:"⏯️",title:"Opening: the two-minute summary",explain:{what:"The two-minute summary is your opening answer: problem, users, your role, the parts, the scale and the result.",how:"Say each element in a sentence or two, name who built what, then stop and let the interviewer choose where to dig.",why:"It answers question 1 cleanly, sets the boundary of your knowledge honestly up front, and hands the interviewer control so you spend time on what they care about."},body:`The deep-dive usually starts with something like *"Tell me about this project."* Your opening should be a **two-minute summary** covering, in order:

1. **Problem**: what was wrong, and for whom.
2. **Users**: who used it, and how many.
3. **Your role**: what **you** built, versus teammates.
4. **The parts**: one sentence on how it fits together.
5. **Scale**: the key numbers.
6. **Result**: what changed.

Then **stop**, and let the interviewer steer. 🛑

Here's an annotated example:

> *"Students at my university had to book study rooms by emailing the library, and double bookings happened every week. Three of us built a web app so students could see free rooms and book them. I built the booking part and designed how the data was stored; one teammate built the pages and another the reminder emails. About 1,000 students used it over two terms."*

*Commentary: problem (email booking, double bookings), users (1,000 students), role (the booking part and the data design; teammates named), all in four sentences.*

**Why say who built what up front?** Because it **sets the boundary of your knowledge** honestly, before the interviewer has to go looking for it. They now know which parts to ask you deeply about, and which parts you'll describe from the outside. That's honest, and it makes the rest of the conversation smoother. 🤝

**Why stop after two minutes?** A monologue wastes the interviewer's time on parts they don't care about. A short summary hands them the steering wheel, and the questions they choose tell you what they want to hear about.`,words:["two-minute summary","boundary of your knowledge"],quiz:{q:"Why should your opening summary say which parts teammates built?",options:["To share credit politely","Because interviewers forbid team projects","It honestly sets the boundary of your knowledge, so the interviewer knows which parts to ask you about in depth"],answer:2,why:"Naming your part and your teammates' parts up front tells the interviewer where your deep knowledge is, before they have to discover it by questioning."}},{emoji:"🧱",title:"System words you need",explain:{what:"The common parts of a web project: browser, web server (with its API), database, and batch jobs, linked by the data flow.",how:"A browser sends a request; the web server handles it, sending queries to the database, which stores rows in tables; batch jobs run on a schedule to handle data in bulk.",why:"Naming components and the path data takes between them is the vocabulary you need to draw your system, which is the first thing a deep-dive tests."},body:`Before drawing anything, some vocabulary. Most small web projects have the same few parts:

- A **component** is one part of a system with one job.
- A **request** is one message asking for something, like *"show me today's free rooms"*.
- A **server** is a program (and the computer it runs on) that receives requests and sends back answers. A **web server** does this for websites. Its doorway for other programs is often called an **API**: the list of requests it accepts and what it returns.
- A **database** is a program that stores data in **tables** of **rows**, like a spreadsheet: a bookings table might have one row per booking. You ask it questions; one question is a **query**, several are **queries** (like *"all bookings for room 4 on Monday"*).
- A **batch job** is a program that runs on a schedule, such as every night, and handles a lot of data in one go, like sending all of tomorrow's reminder emails.
- **Data flow** is the path data takes through the components.

Here's a data flow in words, for a booking:

> The student's **browser** (the program they use to visit websites) sends a request with the booking form → the web server checks it → the server tells the database to add a row → the database confirms → the server sends back "booked!" ✅

| Component | Everyday comparison |
|---|---|
| browser | a customer at the counter |
| web server | the shop assistant taking orders |
| database | the stockroom with labelled shelves |
| batch job | the night shift doing the big tidy-up |

With these words, you can describe almost any project's shape in one breath. 🌬️`,words:["component","request","server","web server","API","database","table","row","query","queries","batch job","data flow","browser"],quiz:{q:"A program that runs every night and emails all of tomorrow's reminders is a...",options:["batch job","web server","browser"],answer:0,why:"It runs on a schedule and handles lots of data in one go, which is exactly what a batch job is. A web server answers requests as they arrive."}},{emoji:"🖊️",title:"Draw the parts: the structure check",explain:{what:"The first deep-dive step: sketch your system's components and the data flow between them.",how:"Draw a box per component and arrows for the data's path, labelling each, and narrate out loud as you draw.",why:"It shows the interviewer you understand the whole structure, not just the feature you touched. Rehearsing it means you can talk and draw at once under pressure."},body:`Interviewers often ask you to **sketch** your system: on a whiteboard, a shared drawing tool, or even in text. They're checking two different things, one after the other. First: **structure**.

**The diagram checks structure.** Can you show the parts and how data moves between them? Many candidates can describe the feature they built (*"I made the booking page"*) but not where the data goes after someone clicks "submit". A clear diagram shows you understand the **system**, not just your corner of it. 🗺️

A text diagram is enough to practise with:

\`\`\`text
 Browser  --request-->  Flask web server  --query-->  SQLite database
 (student)              (Python, one copy             (bookings table)
                         of the program)
                                ^
                                |
                   Nightly batch job (Python)
                   reads tomorrow's bookings and
                   sends reminder emails
\`\`\`

Two tools named here: **Flask** is a small Python toolkit for building web servers. **SQLite** is a simple database that keeps everything in a single file, with no separate database server to set up.

**Draw while talking.** 🎙️✏️ Under pressure, doing both at once is surprisingly hard unless you've rehearsed it. And an interviewer watching you draw in silence for two minutes learns nothing. Narrate as you go: *"The student's browser sends a request to our Flask server... which queries the SQLite database... and separately, a nightly job..."*

**Practise it:** grab paper, set a timer for two minutes, and draw one of your projects while explaining it out loud to an empty room. Do it three times. The third will feel completely different from the first. 🔁`,words:["Flask","SQLite"],quiz:{q:"What is the diagram mainly checking?",options:["Your drawing skills","Whether you understand the system's structure and data flow, not just the feature you touched","How many tools you know"],answer:1,why:"A clear diagram shows every part and how data moves between them. Someone who only knows their own corner can't draw the whole picture."}},{emoji:"🔬",title:"Go deep on one part, and own your boundary",explain:{what:"After the diagram, the interviewer picks one component and asks how it works, to test genuine understanding and find the boundary of your knowledge.",how:"Explain the part you built in depth: how it stores data, how it handles errors, why it was designed that way. For parts you didn't build, say what you know and where your knowledge stops.",why:"How a piece really works is hard to fake. Stating your boundary honestly keeps the interviewer's trust; guessing wrongly makes them doubt everything else."},body:`Next, the interviewer points at one box: *"How does this part work?"* This is the **genuine understanding** check, and it's very hard to fake.

Someone who copied a tutorial can **name** the box. Someone who built it can explain **how it stores data, what happens when something goes wrong, and why it was designed that way**. 🧠

**The interviewer is looking for the boundary of your knowledge.** They'll keep asking, deeper and deeper, until you don't know. That's **expected** and completely fine. It happens to everyone, including senior engineers. What matters is how you behave **at** the boundary.

Annotated examples, when asked about a part a teammate built:

> ✅ *"That part was built by a teammate. I know it receives our booking data each night and sends the emails, but I didn't work on how it handles failures."*

*Commentary: says what you know, says exactly where it stops, no guessing. Strong.*

> ❌ *"Oh, it uses a sophisticated retry system with smart error handling."*

*Commentary: sounds confident, but it's a guess. When the next question ("how many retries? what triggers one?") exposes it, the interviewer starts doubting **everything** else you said, including the parts that were true.*

**Why honesty wins:** the interviewer is building a map of what you know. An honest boundary makes the map clear and trustworthy. A bluff puts a big question mark over the whole map. 🗺️❓

So prepare **one component you can explain in real depth**: usually the one you built. That's where you want the conversation to spend its time.`,words:["genuine understanding"],quiz:{q:"An interviewer asks how a teammate's component handles errors, and you don't know. Best answer?",options:["Guess something plausible","Change the subject without answering","Say it was your teammate's part, what you do know about it, and that you didn't work on its error handling"],answer:2,why:"The interviewer is looking for your boundary. Stating it honestly, with what you do know, keeps trust; a wrong guess damages it."}},{emoji:"🔢",title:"Know your numbers",explain:{what:"Know your project's real numbers: users, peak requests per minute, rows stored, and how long the slowest job takes.",how:"Write them down for each project. If you never measured, estimate honestly and say what the estimate is based on, such as account counts or logs.",why:"You can't reason about 100 times bigger without knowing 1 times. Real numbers turn the scaling question into a concrete calculation."},body:`You can't answer *"what breaks at 100 times bigger?"* without knowing what **1 times** is. 🔢 For each project, write down:

| Number | Example |
|---|---|
| users (total, and active at the busiest time) | 1,000 accounts; maybe 200 at once in exam week |
| requests per minute at **peak** (the busiest time) | about 50 |
| rows or records stored, and how fast that grows | 50,000 bookings after two terms |
| how long the slowest job or operation takes | the nightly email job: 3 minutes |

These describe the system's **scale**: how much data or traffic it handles.

**If you never measured, estimate honestly, and say how:**

> *"We had about 1,000 accounts. At the busiest time, the start of term, I'd estimate 50 requests a minute, based on the server **logs**."*

(**Logs** are the records a server writes about everything it does, like a diary: one line per request.)

*Commentary: the number is approximate, but the source is clear, so it's defensible. The interviewer can see you reasoned your way to it.*

**Don't** invent fake precision (*"exactly 1,047 users"*) if you don't know it. One question about where it came from, and it unravels.

Why do numbers matter so much? They turn the 100x question from something abstract and scary into a **calculation**. "A lot of users times 100" is impossible to reason about. "50 requests a minute times 100 = 5,000 requests a minute" is something you can work with. 🧮`,words:["peak","scale","logs"],quiz:{q:"Which is the best way to give a number you never measured exactly?",options:['"About 1,000 accounts, from the account count at the end of term"','"Exactly 1,047 users" (sounds precise)','"A lot of users"'],answer:0,why:"An honest estimate with its source is defensible. Fake precision unravels under one question, and 'a lot' gives you nothing to calculate with."}},{emoji:"💯",title:"What breaks at 100x? Steps 1 and 2",explain:{what:"To answer 'what breaks first at 100x?', first multiply your real numbers by 100, then find the bottleneck: the component that runs out of capacity first.",how:"Scale up users, requests, rows and job times by 100. Then check each component: database reads, a single server's request capacity, batch-job run time, and memory.",why:"The question tests whether you understand your own system's limits, not whether you've run a giant system. Concrete numbers make the bottleneck obvious."},body:`*"What breaks first if this were 100 times bigger?"* ("**100x**" for short.)

**What this question does NOT test:** whether you've run a huge system. Almost no new graduate has. 🙂
**What it DOES test:** whether you understand **your own system's limits**.

Four steps. Here are the first two.

**Step 1: multiply your real numbers by 100.**
1,000 users → 100,000. 50 requests a minute → 5,000. 50,000 rows → 5 million.

**Step 2: find the component with the tightest limit**: the **bottleneck**. Like the narrow neck of a bottle that limits how fast water pours, it's the part that runs out of capacity first and holds back everything else. 🍾

Go through each box in your diagram and ask *"what does this run out of first?"* Common suspects:

| Component | What it runs out of |
|---|---|
| **The database** | questions that read **every** row get slower as rows grow; many requests at once compete for it |
| **A single server** | one copy of a program can only answer so many requests per second |
| **A batch job's run time** | a job taking 10 minutes now could take about 16 hours at 100x: longer than the night it must finish in |
| **Memory** (the computer's working storage) | loading all the data into one Python list works for 10,000 rows and crashes at 1 billion |

Check the batch-job sum: 10 minutes × 100 = 1,000 minutes, which is about 16.7 hours. 😬 That's the kind of quick calculation that impresses interviewers: it's simple, it uses your real numbers, and it reveals a real problem.

You only need the **first** bottleneck. Systems are like a chain: the weakest link breaks first, and fixing it reveals the next one.`,words:["100x","bottleneck","memory"],quiz:{q:"Your nightly job takes 12 minutes. At 100x, roughly how long would it take if its work grows in step with the data?",options:["About 12 minutes","About 20 hours","About 2 hours"],answer:1,why:"12 minutes × 100 = 1,200 minutes, which is 20 hours: longer than a night. That makes the batch job a likely bottleneck."}},{emoji:"🚨",title:"What breaks at 100x? Step 3: the symptom",explain:{what:"Step 3 of the 100x answer: name the visible symptom the bottleneck would cause.",how:"Picture the system under 100 times the traffic and describe what users or operators would see: timeouts, a growing queue backlog, a late batch job, or a rising bill. Tie it to the cause in one sentence.",why:"It proves you can picture the system really struggling and how you'd notice, which is more convincing than reciting scaling techniques."},body:`**Step 3: name the symptom you'd see.** A **symptom** is the visible sign that something is wrong, like a doctor's "fever" before the diagnosis. Interviewers love this step, because it shows you can picture the system actually struggling, not just recite theory. 🩺

Common symptoms:

- **Timeouts and slow pages.** A **timeout** is when a request takes so long that whoever asked gives up and shows an error. *"The free-rooms page would take 30 seconds and then fail."*
- **A queue backlog that never clears.** A **queue** is a waiting line of work. A **backlog** is when work arrives faster than it's handled, so the queue keeps growing, like a supermarket checkout with one cashier at Christmas. 🛒 *"Booking requests would pile up waiting for the database."*
- **A batch job still running in the morning.** *"The reminder emails for tomorrow would arrive tomorrow afternoon."*
- **A cloud bill that grows faster than users.** If you rent computers by the hour, inefficient work becomes expensive work. 💸

Connect symptom to cause in one sentence:

> *"At 5 million rows, the free-rooms page reads the whole bookings table on every request, so the page would hit timeouts at peak."*

*Commentary: cause (reads the whole table), scale (5 million rows), symptom (timeouts), timing (at peak). One sentence, four pieces of evidence that you understand your system.*

The symptom also tells the interviewer **how you'd notice** the problem in real life: from complaints, from the logs, from the bill. That's practical thinking. 🔎`,words:["symptom","timeout","queue","backlog"],quiz:{q:"Work arrives faster than it can be handled, so the waiting line keeps growing. That symptom is called...",options:["a timeout","a batch job","a backlog"],answer:2,why:"A backlog is a queue that grows because work arrives faster than it's handled. A timeout is a single request giving up after waiting too long."}},{emoji:"🛠️",title:"What breaks at 100x? Step 4: the first fix",explain:{what:"Step 4 of the 100x answer: name the first fix for your bottleneck, such as an index, a cache, batching, a load balancer or sharding.",how:"Match the fix to the cause: an index for questions that read every row, a cache for repeated identical requests, batching for many small trips, a load balancer for an overloaded server, sharding for a database that's too big.",why:"Naming one targeted fix tied to your numbers shows understanding; listing every technique sounds memorised."},body:`**Step 4: give the first change you'd make.** Typical first fixes, in plain words:

| Fix | What it is | Fixes |
|---|---|---|
| **Index** | an extra sorted lookup the database keeps, so it can find matching rows without reading every row, like the index at the back of a book 📖 | slow questions that scan every row |
| **Cache** | a fast store of recent answers, so repeated requests don't redo the same work 🗃️ | many people asking the same thing |
| **Batching** | grouping many small operations into fewer big ones, such as saving 1,000 rows in one go instead of 1,000 separate trips; or splitting a big job across several workers 📦 | too many small trips, or a job that's too slow |
| **Load balancer** | a component that spreads incoming requests across several copies of your server ⚖️ | one server can't keep up |
| **Sharding** | splitting data across several databases, each holding a part (users A to M on one, N to Z on another) 🔪 | one database can't hold or serve it all |

**Name the first one or two, not all five.** This is the step where candidates most often go wrong. Reciting every technique sounds like memorised vocabulary. Picking the **right** one, for **your** bottleneck, with **your** numbers, sounds like understanding:

> ❌ *"I'd add a cache, sharding, load balancing, indexing and batching."*

> ✅ *"I'd add an index on room and date, because that question runs every time someone opens the free-rooms page."*

*Commentary: the second answer is shorter but far stronger: one fix, tied to one specific cause, with a reason.*

Put the four steps together and you have a complete answer: **numbers × 100 → bottleneck → symptom → first fix**. 🎯`,words:["index","cache","batching","load balancer","sharding"],quiz:{q:"The bottleneck is a database question that reads every row to find one room's bookings. What's the best first fix?",options:["An index on the columns being searched, like room and date","Sharding across ten databases","A load balancer"],answer:0,why:"The problem is reading every row. An index lets the database jump to matching rows directly. Sharding and load balancers solve different problems."}},{emoji:"📈",title:"Why an index helps so much: Big-O",explain:{what:"Big-O describes how work grows with data size: reading every row is O(n), while an index finds a row in about O(log n) steps.",how:"An index keeps values sorted, so the database can binary search: check the middle, discard half, repeat. Halving 5 million rows down to one takes about 23 steps.",why:"Multiplying per-request cost by request count turns 'add an index' into hard numbers: 25 billion reads a minute versus 115,000. That's a convincing interview answer."},body:`How much does an index really save? To say it precisely, programmers use **Big-O** (said "big oh"): a way to describe how work grows as the amount of data grows. We call the number of rows **n**.

- **O(n)**: work grows in step with n. Reading every row to find a match is O(n): twice the rows, twice the work.
- **log n**: how many times you can halve n before you reach 1. About 20 for a million rows, about 23 for 5 million.
- **O(log n)**: work that grows like log n, which is **incredibly** slowly. Finding a row with an index is about O(log n).

Why log n? An index keeps values **sorted**, so the database can do a **binary search**: look at the middle, throw away the half that can't contain the answer, repeat. Like the higher-or-lower guessing game: each guess halves what's left. 🎯

| Rows (n) | Read every row: O(n) | With an index: about log n |
|---|---|---|
| 50,000 | 50,000 reads | about 16 |
| 5 million | 5 million reads | about 23 |
| 5 billion | 5 billion reads | about 33 |

Now multiply by the requests. At 100x our booking app gets 5,000 requests a minute against 5 million rows:

- without an index: 5 million × 5,000 = **25 billion** row reads a minute 😱
- with an index: 23 × 5,000 = **115,000** reads a minute 😎

That's the whole case for the index, in two lines of arithmetic. You don't need to memorise anything fancy: just *"reading everything is n, an index is about log n"*, plus your own numbers.`,words:["Big-O","n","O(n)","log n","O(log n)","sorted","binary search"],quiz:{q:"With an index, roughly how many steps does finding one row among 1 million rows take?",options:["About 1 million","About 20","About 1,000"],answer:1,why:"An index allows a binary search, which halves the rows each step. 1 million halves down to 1 in about 20 steps: O(log n)."}},{emoji:"🧮",title:"A back-of-envelope check in Python",explain:{what:"A short Python calculation comparing database reads per minute at 100x, with and without an index.",how:"Multiply today's rows and requests by 100; full-scan reads are rows times requests; indexed reads are about log2(rows), rounded up, times requests. Print both with thousands separators.",why:"A quick calculation from your own numbers turns 'an index would help' into '25 billion reads versus 115,000', which is far more convincing than a claim."},body:'**Back-of-envelope** maths means a quick, rough calculation, the kind you could scribble on the back of an envelope. Here it is in **Python** (a **programming language**: a set of words and rules for giving a computer instructions). The instructions themselves are called **code**.\n\n```python\nimport math\n\nrows_now = 50_000\nrequests_per_min_now = 50\ngrowth = 100\n\nrows = rows_now * growth\nrequests = requests_per_min_now * growth\n\nscan_reads = rows * requests\nindex_reads = math.ceil(math.log2(rows)) * requests\n\nprint(f"rows at 100x: {rows:,}")                          # shows: rows at 100x: 5,000,000\nprint(f"full-scan reads per minute: {scan_reads:,}")      # shows: full-scan reads per minute: 25,000,000,000\nprint(f"indexed reads per minute: {index_reads:,}")       # shows: indexed reads per minute: 115,000\n```\n\nLine by line:\n- `import math` switches on Python\'s maths tools, including `log2` and `ceil`.\n- The next three lines create **variables** (names that hold values): today\'s rows, today\'s peak requests, and the growth factor. The underscore in `50_000` is just there to make the number easier to read.\n- `rows` and `requests` are the 100x values: 5 million rows and 5,000 requests a minute.\n- `scan_reads = rows * requests`: with no index, each request reads every row, so the total is rows times requests. That\'s O(n) per request.\n- `index_reads`: with an index, each request takes about log base 2 of the rows. `math.log2(5_000_000)` is about 22.3, and `math.ceil` rounds **up** to 23. Times 5,000 requests gives 115,000. That\'s O(log n) per request.\n- **print** shows a line on screen. Each `f"..."` is an **f-string**: text with values dropped into the `{ }` slots. The `:,` adds thousands separators, so 5000000 shows as 5,000,000.\n- Anything after `#` is a **comment**: a note for humans that the computer ignores. Here the comments show what each line prints.\n\nTwenty-five billion reads a minute will cause timeouts. 115,000 is nothing. 🎉 Doing this sum (on paper or out loud) in the interview turns your answer from opinion into evidence.',words:["back-of-envelope","Python","programming language","code","variable","print","f-string","comment"],quiz:{q:"In the code, why is scan_reads equal to rows × requests?",options:["Because the database doubles its work each minute","Because of the growth factor alone","Because every request reads every row when there's no index"],answer:2,why:"Without an index, answering one request means reading the whole table (all the rows). With 5,000 requests a minute, that's rows × 5,000 reads."}},{emoji:"🔄",title:'"What would you do differently?"',explain:{what:"A strong 'what would you do differently?' answer names a specific decision, the knowledge you lacked, a concrete alternative with its trade-off, and where you learned it.",how:"Pick one real decision from the project, explain why it was reasonable then, describe the better option and what it would cost, and name the moment you learned it, all framed as growth.",why:"Generic answers like 'more tests' show no reflection, and regret weakens your story. A specific, balanced answer shows you learn from real experience."},body:`This question can **strengthen** or **weaken** your story.

**Weak answers** are generic (*"write more tests"*, *"use better tools"*) or sound like regret (*"honestly, the whole thing was a mess"*). Generic answers suggest you haven't really thought about it; regret makes the interviewer doubt the project.

**A strong answer has four parts:**

1. **A specific decision**, and the information you lacked at the time.
2. **The concrete alternative**, and its **trade-off** (what you'd gain, and what it would cost you: every choice gains one thing at the cost of another).
3. **Where you learned it**: a tool, a pattern, a teammate's comment, a course.
4. **No self-punishment.** Present it as **growth**: you made a reasonable choice with what you knew; now you know more.

Annotated example:

> *"I stored bookings in SQLite because it needed no setup, and I didn't know then how it handles many writes at the same moment."*

*Commentary: part 1, a specific decision (SQLite), why it was reasonable (no setup), and the gap in knowledge.*

> *"I'd use **PostgreSQL**, which handles simultaneous writes much better, at the cost of running and looking after a separate database server."*

*Commentary: part 2, a concrete alternative (PostgreSQL is a more powerful database that runs as its own server) and an honest trade-off.*

> *"I learned this when our app slowed down during sign-up week and I read about how SQLite lets only one write happen at a time."*

*Commentary: part 3, a real moment of learning, tied to this project. And the tone throughout is calm, not apologetic: part 4.* 🌱

The interviewer hears: *this person reflects, learns from real events, and weighs pros and cons.* Exactly what you want.`,words:["trade-off","PostgreSQL"],quiz:{q:"Which is the strongest 'what would you do differently?' answer?",options:[`"I'd add a database index from the start; I didn't know queries without one read every row, and I learned it when our page slowed in term two. It costs a little extra storage, which is clearly worth it."`,'"Write more tests."',`"Honestly, I'd redo the whole thing."`],answer:0,why:"It names a specific decision, what was unknown, the alternative with its trade-off, and where it was learned. The others are generic or sound like regret."}},{emoji:"🐞",title:"The hardest bug or decision",explain:{what:"A strong 'hardest bug' answer covers what went wrong, why, how you found it, and how you fixed it and prevented it returning.",how:"Describe the visible problem, then the cause, then your approach for finding it (such as tracing one example through each component), then the fix plus tests that guard against it.",why:"It shows real problem-solving: a clear approach rather than luck, and care to stop the bug coming back, told calmly and concretely."},body:`Question 6: *"What was the hardest bug?"* (or *"the hardest decision?"*). The interviewer wants to see how you **solve problems** in real conditions, not just that problems happened.

**A strong answer has four parts:**
1. **What** went wrong, concretely (what users saw).
2. **Why** it happened (the cause).
3. **How you found it**: your approach, not luck.
4. **How you fixed it, and stopped it coming back.**

Annotated example:

> *"Bookings made around midnight showed up on the wrong day."*

*Commentary: part 1, the visible problem, in user terms.*

> *"The server stored times in **UTC**, but the page displayed them without converting to local time."*

*Commentary: part 2, the cause. **UTC** (Coordinated Universal Time) is the single world reference clock that computers often store times in, so a booking at 00:30 local time could be stored under the previous day.*

> *"I found it by tracing one booking from the form, to the database, to the page, checking the time at each step."*

*Commentary: part 3, a clear approach. Following one example through every component is a fantastic, simple bug-hunting habit, and it uses the same data flow you drew in your diagram.* 🔍

> *"I fixed it by converting at display time, and added **tests** for bookings at 23:30 and 00:30."*

*Commentary: part 4. A **test** is a small program that automatically checks the code gives the right answer for a given example. Adding them means this bug can't quietly come back.* ✅

Notice the answer is short, concrete and calm. No drama, no blame: just a problem, an approach and a fix. That's what interviewers want to work alongside. 🤝`,words:["UTC","test"],quiz:{q:"Which part of a 'hardest bug' answer shows your problem-solving APPROACH?",options:["What users saw","How you found it, such as tracing one booking through every component","Saying it was hard"],answer:1,why:"The approach is how you got from symptom to cause. Tracing one example step by step is a clear, repeatable approach that interviewers value."}},{emoji:"🎬",title:"Worked example, part 1: summary, sketch, depth",explain:{what:"The first part of a full annotated deep-dive: the sketch, then an in-depth explanation of the candidate's own component.",how:"The candidate narrates the diagram, then explains how the booking endpoint prevents double bookings: a uniqueness constraint in the database, with the error caught and turned into a friendly message.",why:"Explaining both the mechanism and the reason for the design (avoiding a race condition) shows genuine understanding that someone who copied a tutorial couldn't give."},body:`An annotated deep-dive on the study-room booking app. The opening summary is the one from the earlier card. Then:

> **Interviewer:** *Can you sketch how it works?*
> **Candidate:** *(drawing while talking)* *"The browser sends requests to a Flask server, which is a single copy of a Python program. Flask queries a SQLite database with a bookings table. Separately, a nightly batch job reads tomorrow's bookings and emails reminders."*

*Commentary: question 2, part one. Every component and arrow, narrated while drawing.*

> **Interviewer:** *How does the booking **endpoint** stop two people booking the same slot?*

(An **endpoint** is one specific request the server accepts, like "make a booking".)

> **Candidate:** *"The bookings table has a **uniqueness constraint** on room, date and time slot, so the database itself rejects a second **insert** for the same slot. My endpoint catches that error and returns a 'slot already taken' message. I chose to rely on the database rather than checking in Python first, because two requests could both check, both see the slot free, and both insert."*

*Commentary: question 2, part two: going deep on the candidate's **own** component. Translations: a **uniqueness constraint** is a database rule that refuses two rows with the same values in chosen columns. To **insert** is to add a new row. The danger described, two requests sneaking through at the same moment because each checked before the other saved, is called a **race condition**: like two people both seeing the last cinema seat free online and both clicking "book".* 🎟️

*The answer explains **how** it works and **why** it was designed that way, including the race condition it avoids. This is very hard to fake, and it's exactly the depth interviewers hope for.*`,words:["endpoint","uniqueness constraint","insert","race condition"],quiz:{q:"Why did the candidate rely on the database's uniqueness constraint instead of checking in Python first?",options:["Python can't check bookings","Databases are always faster","Two requests could both check, both see the slot free, and both insert: a race condition the database rule prevents"],answer:2,why:"A check-then-insert in Python leaves a gap where two requests can slip through together. The database's rule rejects the second insert no matter the timing."}},{emoji:"🎬",title:"Worked example, part 2: boundary, numbers, 100x",explain:{what:"The second part of the worked deep-dive: an honest boundary, the real numbers, and a full 100x answer.",how:"The candidate states what they know about a teammate's component and where it stops, gives numbers with their source, then walks the four steps: multiply, bottleneck, symptom, first fix.",why:"It shows every technique from this lesson working together in a natural conversation, with numbers that check out against the earlier calculation."},body:`> **Interviewer:** *How do the reminder emails get sent?*
> **Candidate:** *"My teammate built that. I know it runs nightly, finds tomorrow's bookings and sends through the university's email service, but I didn't work on how it handles failures."*

*Commentary: the boundary of knowledge, stated plainly. This is a **strong** answer, not a weak one.* ✅

> **Interviewer:** *What was the traffic?*
> **Candidate:** *"About 1,000 accounts. The table had about 50,000 bookings by the end. At peak, the first morning of exam season, the logs showed roughly 50 requests a minute."*

*Commentary: question 3. Real numbers, with their source.*

> **Interviewer:** *What breaks first at 100 times that?*
> **Candidate:** *"So 100,000 students, 5 million bookings, about 5,000 requests a minute. The free-rooms page looks up bookings by room and date, and we never added an index, so each request reads the whole table. At 5 million rows and 5,000 requests a minute that's about 25 billion row reads a minute, so pages would time out. That breaks first. The first fix is an index on room and date, which brings each lookup down to about 23 steps. Second, SQLite only allows one write at a time, so at 5,000 requests a minute bookings would start queuing; I'd move to PostgreSQL. After that, the single Flask server would be the limit, and I'd run several behind a load balancer."*

*Commentary: question 4, done in the four steps:*

| Step | In the answer |
|---|---|
| 1. multiply | 100,000 students, 5 million bookings, 5,000 requests a minute |
| 2. bottleneck | the free-rooms lookup with no index |
| 3. symptom | 25 billion reads a minute, so timeouts; then writes queuing |
| 4. first fix | index first; then PostgreSQL; then a load balancer |

*The numbers match the Python check from earlier. And the fixes come **in order**, each one revealing the next bottleneck, like links in a chain.* ⛓️`,words:[],quiz:{q:"In the 100x answer, why is the index the FIRST fix, before PostgreSQL?",options:["The missing index causes the biggest problem first (25 billion reads a minute); the write limit only bites after that","PostgreSQL is too expensive","Indexes are always first"],answer:0,why:"Fixes should follow the order things break. The full-table reads fail first, so the index comes first; then the next bottleneck, SQLite's one-write-at-a-time limit, appears."}},{emoji:"🎬",title:"Worked example, part 3: reflection and the hardest bug",explain:{what:"The final part of the worked deep-dive: a strong 'do differently' answer and a strong 'hardest bug' answer.",how:"The candidate names a specific decision with its trade-off and where they learned it, then gives the bug's symptom, cause, finding approach and fix with tests, each in a few sentences.",why:"Seeing the whole interview shows how six prepared, rehearsed answers produce a calm, evidence-backed conversation with no bluffing."},body:`> **Interviewer:** *What would you do differently?*
> **Candidate:** *"I'd add the index from the start, and test the app under heavy use before exam season. I didn't know then that SQLite questions without an index read every row; I learned it when the free-rooms page slowed down in our second term and I looked at the **query plan**. Adding an index costs a little extra storage and makes inserts slightly slower, but for a page that's read far more than it's written, that's clearly worth it."*

*Commentary: question 5, all four parts. A specific decision (no index). What wasn't known (questions without an index read every row). Where it was learned (the page slowing; the **query plan**, which is the database's own explanation of how it will answer a question, step by step). The alternative and its trade-off (extra storage and slower inserts, worth it for a read-heavy page). Calm, growth-focused tone.* 🌱

> **Interviewer:** *Hardest bug?*
> **Candidate:** *"Bookings around midnight showed on the wrong day, because the server stored times in UTC and the page displayed them without converting to local time. I found it by tracing one booking from form to database to page, and fixed it by converting at display time and adding tests for 23:30 and 00:30."*

*Commentary: question 6, all four parts in three sentences: what (wrong day), why (UTC not converted), how found (tracing one booking), fix and prevention (convert at display, tests at the boundary times).*

**Step back and look at the whole interview.** Six questions, each answered in under a minute, every claim backed by a number, a reason or an approach, and one honest boundary. No bluffing anywhere. That's what a prepared deep-dive sounds like. 🏆 And all of it came from six short written answers, rehearsed aloud.`,words:["query plan"],quiz:{q:"What does the 'do differently' answer gain by mentioning the query plan?",options:["It shows off a technical word","It names exactly where the lesson was learned, making the reflection specific and believable","It proves the database was wrong"],answer:1,why:"Saying where you learned something (looking at the query plan after the page slowed) turns a vague regret into a concrete, believable moment of growth."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Describing the feature, not the system.** *"I made the booking page"* is not a diagram. Practise drawing every box and arrow, including the parts teammates built.
2. **Guessing at the boundary.** It happens because admitting a gap feels risky. A confident wrong answer is **far** riskier: it puts every other answer in doubt. Say where your part ended.
3. **No real numbers.** *"It had a lot of users"* makes the 100x question impossible. Find or estimate the numbers **before** the interview, and know where each came from.
4. **Listing every scaling technique.** It sounds like memorised vocabulary. Name the **first** bottleneck and the **first** fix, tied to your numbers.
5. **Generic "do differently" answers.** *"More tests"* says nothing about **this** project. Name a decision and a trade-off. For example: *"I'd add tests for midnight bookings from the start; we only tested midday bookings and missed a time-zone bug."*
6. **Never rehearsing aloud.** You know your project, but explaining it fluently **while drawing** is a separate skill. Say each two-minute summary out loud at least three times, with a pen in your hand. ✏️

Why do these happen? Most come from preparing the project **in your head** instead of **out loud**. In your head, vague feels fine. Out loud, with someone asking "how many?" and "how does that part work?", vague falls apart fast. Rehearse like the real thing. 🎭`,words:[],quiz:{q:"You know your project well but freeze when asked to draw it while talking. What's the fix?",options:["Avoid drawing in interviews","Memorise more technical words","Rehearse: say the summary out loud while sketching, at least three times per project"],answer:2,why:"Talking and drawing at once is a separate skill. Rehearsing it aloud with a pen makes it automatic under pressure."}},{emoji:"🎤",title:"How deep-dives show up in interviews",body:`Deep-dives appear at every company in this app's research:

- **Microsoft**'s hiring-manager round is typically a start-to-finish project walkthrough: technical challenges, business impact and teamwork.
- **Apple** interviewers want depth on past projects, including how they were designed and their measurable impact.
- **Google** sometimes includes a project deep-dive, and a reported Google trial adds a design conversation based on your past work to its behavioural round (the round about how you've acted in past situations).
- Even when a company has no formal design round for new graduates, *"how would this cope with far more users?"* about **your own** project is a common way design thinking gets tested.

**What to say:**
1. Open with your **two-minute summary**: problem, users, your role, the parts, scale, result.
2. Then **let the interviewer steer**.
3. When they reach the limit of your part: *"That part was my teammate's; here's what I know about how it connected to mine."*

**Follow-ups to expect** (prepare an answer for each project):
- *"Why that database?"*
- *"What happens if the server crashes in the middle of a request?"*
- *"How would you test it?"*
- *"How did you measure that number?"*

Your homework: pick your strongest project, write the six answers, and rehearse them out loud while drawing. Then do the next project. 📚💪`,words:[],quiz:{q:"An interviewer at a company with no formal design round asks 'how would your project handle 100 times more users?'. What is this really testing?",options:["Your design thinking: whether you understand your own system's limits and first fixes","Whether you have run a giant system","Your typing speed"],answer:0,why:"It's a common way to test design thinking with new graduates: reasoning from your real numbers to the first bottleneck and fix, not prior experience at scale."}},{emoji:"🏁",title:"Recap: your deep-dive toolkit",body:`Look what you can do now:

- 📝 Deep-dive questions are **predictable**: prepare **six answers** for every project (problem, parts, numbers, 100x, do differently, hardest bug).
- ⏯️ Open with a **two-minute summary**, name who built what, then let the interviewer steer.
- 🖊️ **Draw the components and data flow first** (structure check), then explain **one component in depth** (genuine-understanding check).
- 🔬 The interviewer is finding the **boundary of your knowledge**: state where your part ended rather than guessing.
- 🔢 Know your **real numbers**: users, peak requests, rows, job run times. Estimate honestly if needed, and say how.
- 💯 For **100x**: multiply your numbers, find the **bottleneck**, name the **symptom**, give the **first fix**.
- 🛠️ Common first fixes: **index**, **cache**, **batching**, more servers behind a **load balancer**, **sharding**.
- 🔄 **"Do differently"** needs a specific decision, what you lacked, the alternative's **trade-off**, and where you learned it.
- 🎭 **Rehearse aloud while drawing.**

Next up: the **✅ Check**. Explain these in your own words and see what the coach says. You've got this! 🎉`,words:[],quiz:{q:"Last one! What are the four steps for 'what breaks first at 100x?'",options:["Guess, apologise, list techniques, move on","Multiply your numbers, find the bottleneck, name the symptom, give the first fix","Draw, erase, redraw, summarise"],answer:1,why:"Start from real numbers times 100, find the component that runs out first, describe what users would see, and name the targeted first fix."}}],glossary:[{term:"project deep-dive",meaning:"An interview segment where you explain a past project and the interviewer keeps asking more detailed questions. Also called a walkthrough."},{term:"resume",meaning:"A one- or two-page summary of your education, experience and projects that you send when applying for a job."},{term:"interview",meaning:"A meeting where a company assesses you for a job, often by asking about your past projects."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"template",meaning:"A fixed set of questions or headings you fill in the same way each time."},{term:"two-minute summary",meaning:"Your opening answer about a project: problem, users, your role, the parts, scale and result, in about two minutes."},{term:"boundary of your knowledge",meaning:"The point where what you know about a project stops, often where a teammate's part begins."},{term:"component",meaning:"One part of a system with one job, such as a web server, a database or a batch job."},{term:"request",meaning:"One message asking a server for something, like 'show me today's free rooms'."},{term:"server",meaning:"A program (and the computer it runs on) that receives requests and sends back answers."},{term:"web server",meaning:"A server that answers requests for a website."},{term:"API",meaning:"The list of requests a server accepts and what it returns: its doorway for other programs."},{term:"database",meaning:"A program that stores data in tables of rows and answers questions about it."},{term:"table",meaning:"A grid of data inside a database, like a spreadsheet: one row per record."},{term:"row",meaning:"One record in a database table, such as one booking."},{term:"query",meaning:"One question sent to a database, like 'all bookings for room 4 on Monday'."},{term:"queries",meaning:"The plural of query: several questions sent to a database."},{term:"batch job",meaning:"A program that runs on a schedule, such as every night, and handles a lot of data in one go."},{term:"data flow",meaning:"The path data takes through a system's components."},{term:"browser",meaning:"The program people use to visit websites, such as Chrome or Safari."},{term:"Flask",meaning:"A small Python toolkit for building web servers."},{term:"SQLite",meaning:"A simple database that keeps all its data in a single file, with no separate database server."},{term:"genuine understanding",meaning:"Knowing how something really works inside and why it was built that way, not just its name."},{term:"peak",meaning:"The busiest time, when the most people use the system at once."},{term:"scale",meaning:"How much data or traffic a system handles."},{term:"logs",meaning:"The records a server writes about what it does, like a diary with one line per request."},{term:"100x",meaning:"Short for 'one hundred times': 100 times the current users, data or traffic."},{term:"bottleneck",meaning:"The component that runs out of capacity first and limits the whole system, like the neck of a bottle."},{term:"memory",meaning:"The computer's fast working storage, where data sits while a program uses it. It is limited in size."},{term:"symptom",meaning:"The visible sign that something is wrong, such as slow pages or errors."},{term:"timeout",meaning:"When a request takes so long that whoever asked gives up and shows an error."},{term:"queue",meaning:"A waiting line of work, handled in the order it arrived."},{term:"backlog",meaning:"A queue that keeps growing because work arrives faster than it is handled."},{term:"index",meaning:"An extra sorted lookup a database keeps so it can find matching rows without reading every row, like a book's index."},{term:"cache",meaning:"A fast store of recent answers, so repeated requests don't redo the same work."},{term:"batching",meaning:"Grouping many small operations into fewer big ones, or splitting a big job across several workers."},{term:"load balancer",meaning:"A component that spreads incoming requests across several copies of a server."},{term:"sharding",meaning:"Splitting data across several databases, each holding a part, when one database can't cope."},{term:"Big-O",meaning:"A way of describing how much more work a job takes as the amount of data grows, written like O(n)."},{term:"n",meaning:"Shorthand for how many items there are, here the number of rows."},{term:"O(n)",meaning:"Work that grows in step with n: twice the rows, twice the work."},{term:"log n",meaning:"How many times you can halve n before reaching 1. About 20 for a million, 23 for 5 million."},{term:"O(log n)",meaning:"Work that grows extremely slowly: one extra step each time n doubles."},{term:"sorted",meaning:"Arranged in order, such as smallest to largest."},{term:"binary search",meaning:"Finding something in sorted data by checking the middle and discarding the half it can't be in, again and again."},{term:"back-of-envelope",meaning:"A quick, rough calculation, simple enough to scribble on the back of an envelope."},{term:"Python",meaning:"A popular programming language that reads almost like English."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow."},{term:"code",meaning:"Instructions written in a programming language."},{term:"variable",meaning:"A name that holds a value, like rows = 5000000."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"f-string",meaning:"Python text with values dropped into {} slots, written with an f before the quotes."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"trade-off",meaning:"Gaining one thing at the cost of another, like speed for extra storage."},{term:"PostgreSQL",meaning:"A powerful database that runs as its own server and handles many simultaneous writes well."},{term:"UTC",meaning:"Coordinated Universal Time: the single world reference clock computers often store times in."},{term:"test",meaning:"A small program that automatically checks that code gives the right answer for a given example."},{term:"endpoint",meaning:"One specific request a server accepts, such as 'make a booking'."},{term:"uniqueness constraint",meaning:"A database rule that refuses to store two rows with the same values in chosen columns."},{term:"insert",meaning:"Add a new row to a database table."},{term:"race condition",meaning:"A mistake where two actions happening at almost the same moment interfere, like two people booking the last seat at once."},{term:"query plan",meaning:"The database's own step-by-step explanation of how it will answer a question, showing whether it reads every row."}]};export{e as default};
