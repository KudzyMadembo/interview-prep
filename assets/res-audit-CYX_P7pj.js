const e={id:"res-audit",unitId:"resume-star",order:1,title:"Audit every line",summary:"Every line on your resume is a question an interviewer may ask, and a claim you cannot explain does more damage than a modest one you can. Audit each line with a simple test: could you talk about it for five minutes, including how it works and what exactly you did? Rewrite each project line to show the problem, your role, the components, the data volume and the result, with numbers instead of adjectives, and remove or soften anything you cannot defend.",keyPoints:["Mupiwa: interviewers will grill you on your resume, and 'flowery' claims you cannot substantiate fail.","The five-minute test: for each line, can you explain it in depth, including how the parts work and what your part was?","Replace adjectives with numbers: '12,000 rows nightly' beats 'large-scale'; estimates are fine if you can explain them.","Make your personal role explicit so the interviewer can separate your work from the team's, and say it honestly when asked.","Each project needs problem, role, components, data volume and result; a bare list of technologies reads as keyword stuffing.","One indefensible claim spreads doubt to every other line; a modest, defended claim builds trust and invites friendlier follow-ups.","List fewer tools, each one you could explain under a 'how does it work under the hood' question."],body:"",resources:[{title:"Design Gurus: How to explain past projects in software engineering interviews",url:"https://www.designgurus.io/answers/detail/how-to-explain-past-projects-in-software-engineering-interviews",type:"article",free:!0},{title:"Tech Interview Handbook: Resume guide",url:"https://www.techinterviewhandbook.org/resume/",type:"article",free:!0}],video:{youtubeId:"BYUy1yvjHxE",title:"Create Your Resume for Google: Tips and Advice",channel:"Life at Google"},check:[{q:"Pick one line from your resume and explain how you would rewrite it so it survives a five-minute follow-up. What has to be in the rewritten line?",rubric:["Replace adjectives such as 'large-scale' or 'optimised' with a concrete number: rows, users, latency, frequency.","Make your personal role explicit so the interviewer knows what you did versus what the team did.","Keep only claims you can explain component by component; soften or remove anything you cannot defend.","Be ready to say honestly what your part was rather than inflating it."]},{q:"Why does an interviewer treat an unsubstantiated resume claim as more damaging than a modest one, and how does that change what you choose to list?",rubric:["A claim you cannot defend signals either exaggeration or lack of understanding, and that doubt spreads to every other line.","A modest, defended claim builds trust and invites deeper, friendlier follow-up questions.","List fewer tools and projects, each one you can explain in depth, rather than a long list of names.","Any tool you list should survive a 'how does X work under the hood' question."]},{q:"Explain what 'problem, your role, components, data volume, result' adds for each project and why listing technologies alone is not enough.",rubric:["Problem and result show you understand why the work mattered, not just that you did it.","Your role separates your contribution from the team's, which is what the interviewer is trying to assess.","Components and data volume give the interviewer hooks for technical follow-ups and show you knew the system's scale.","A list of technologies without these pieces reads as keyword stuffing and invites a 'tell me how you used it' question you may not be ready for."]}],bites:[{emoji:"🚗",title:"The used-car advert",body:`You're buying a used car. The advert says: *"Excellent condition, low mileage, full service history."* 🚗

You ask to see the service history. The seller hesitates... then admits there isn't really a full history.

Now you doubt **everything**. Is the mileage real? Is the condition really "excellent"? One claim fell apart, and the whole advert became untrustworthy. 😬

A plainer advert would have sold the car faster: *"120,000 km, two owners, service receipts for the last three years."* Nothing fancy, but every word checks out.

A **resume** (also called a CV) is the one- or two-page summary of your education, experience and projects that you send when applying for a job. It works exactly like that advert. And in a job **interview**, the people across the table act like careful buyers: they pick lines from it and ask you to back them up.

Mupiwa, the engineer whose advice this app is built on, was blunt about it: *"Trust me, you're going to be asked on that."* He described candidates who dress their resume up to look "flowery and nice", then get stuck the moment someone asks how a part actually works or how much traffic it handled.

Each statement your resume makes is a **claim**: that you built something, that it was fast, that you know a tool.

**By the end of this lesson you'll be able to:**
- audit your resume line by line, so every claim survives five minutes of questions,
- say what every project line needs,
- swap vague adjectives for numbers,
- rewrite a weak line into a strong one you can defend. 💪`,words:["resume","interview","claim"],quiz:{q:"In the car story, why did one shaky claim hurt the whole advert?",options:["Because it made the buyer doubt every other claim too","Because service history is the most important thing about a car","Because the advert was too short"],answer:0,why:"Once one claim fails, the buyer can't tell which others are true, so they distrust all of them. Interviewers react to a resume the same way."}},{emoji:"👀",title:"Who reads your resume, and how",explain:{what:"Your resume is read by recruiters (who manage the application) and interviewers (who test you), often minutes before they meet you.",how:"Interviewers pick bullets and ask follow-up questions about them, sometimes in a full project deep-dive. They verify claims by questioning you, not by checking with others.",why:"Every bullet is a promise that you can explain it, so the right test for a line is 'can I defend this?', not 'does this sound impressive?'."},body:`Your resume passes through a few pairs of hands:

- The **recruiter** is the company person who manages your application. The **recruiter screen** is a short first call where they check your background, interests and basic fit, and explain the hiring steps. Recruiters often aren't engineers, but they read your resume closely.
- An **interviewer** is an engineer or manager who assesses you in a technical round, or a **behavioural** round (questions about how you've acted in past situations, like "tell me about a disagreement"). They often read your resume **minutes** before meeting you, and pick lines to ask about.
- Many interviews include a **project deep-dive** (or walkthrough): you explain a past project in depth: what it did, how it was built, what **you** did, and what you'd change.

Your resume is made of **bullets** (also called lines): short statements, usually starting with a verb, like *"Built a dashboard that..."*.

Here's the key insight. 💡 The interviewer has maybe ten minutes of prep and an hour with you. They **don't** check your claims with your old team. They check them with **you**, by asking follow-up questions. So every bullet is really a promise: *"ask me about this, and I'll be able to explain it."*

That changes how to write one. Not *"what sounds impressive?"* but *"what can I talk about confidently for five minutes?"* 🎯`,words:["recruiter","recruiter screen","interviewer","behavioural","project deep-dive","bullet"],quiz:{q:"How does an interviewer usually check whether a resume claim is true?",options:["They phone your old team","They ask you follow-up questions about it","They don't check at all"],answer:1,why:"Interviewers rarely contact anyone. They test claims directly by asking how things worked, what your part was, and how big the system was."}},{emoji:"📉",title:"Why an indefensible line is worse than a modest one",explain:{what:"An indefensible claim is one you can't back up when questioned; a modest, defended claim is one you can explain fully.",how:"When questioned, the indefensible claim collapses and signals exaggeration or shallow understanding; the defended one gets clear answers and earns trust.",why:"Doubt from one failed claim spreads to every other line, while a defended claim invites friendlier, deeper questions. So modest and true beats flashy and fragile."},body:`To **substantiate** a claim (or **defend** it) means to back it up with detail and evidence when asked.

When an interviewer asks about a claim and you **can't** substantiate it, they can only draw one of two conclusions:
1. you **exaggerated**, or
2. you did the work **without understanding it**.

Neither is a good look for a junior engineer, whose main job is to learn and to be trusted. 😟

**Worse, the doubt spreads.** Say a line reads *"Optimised a large-scale data pipeline"*, and it turns out to mean *"I ran a script someone else wrote."* Now the interviewer wonders about every **other** line too, and may question each one harder. Just like the car buyer.

**A modest claim you can defend does the opposite.** *"Wrote the nightly job that copies 12,000 records into a database"* is less flashy. But when the interviewer asks *"how did the loading work?"*, you give a clear answer, and they think: *"this person understands their work."* ✅

That builds **trust**, and the follow-up questions get **friendlier and deeper**. The interviewer is now exploring what you know, not testing whether you're honest. That's a much nicer conversation to be in.

| Claim | When questioned | What the interviewer concludes |
|---|---|---|
| Flashy, can't explain | stuck, vague answers | "exaggerated", and doubts the rest |
| Modest, can explain | clear, confident answers | "trustworthy", and asks deeper questions |

**Rule of thumb:** a smaller true thing you can explain beats a bigger thing you can't. Every time. 🏆`,words:["substantiate"],quiz:{q:"Which bullet is safer if you only ran a script a teammate wrote?",options:['"Optimised a large-scale data pipeline"','"Expert in data engineering"','"Ran and monitored the nightly data script written by a teammate; fixed two failures in its date handling"'],answer:2,why:"It claims only what you did, so every follow-up question has an honest, confident answer. The others promise things you can't defend."}},{emoji:"🔧",title:"Fewer tools, explained deeper",explain:{what:"Listing a tool invites under-the-hood questions about how it works inside, so list only tools you can explain at a basic level.",how:"For each tool, ask whether you could answer 'how does it work?' at a basic level. If not, remove it or mention it only inside a sentence that reflects your actual, smaller role.",why:"A short list you can discuss builds trust; a long list you can't discuss turns each name into a trap question."},body:`This changes **what** you should list. **Fewer tools and projects, each one you can explain in depth, beats a long list of names.**

Every tool on your resume is an **invitation**. For example: **Kubernetes** is a tool for running lots of programs across a group of computers (a **cluster**), each program packed in its own **container** (a sealed box holding a program plus everything it needs to run). List it, and an interviewer may ask:

> *"I see you know Kubernetes. How does it decide which computer to run a container on?"*

If all you ever did was type one command a teammate gave you, you're stuck. 😬

That's an **under the hood** question: it asks how something works **inside**, not just how you use it. Like the difference between *"I can drive a car"* and *"I can explain roughly what the engine does when I press the accelerator."*

**A good rule:** any tool you list should survive a basic under-the-hood question.

| Tool you used | Basic under-the-hood answer you should have |
|---|---|
| A spreadsheet's lookup formula | how it searches for the matching row |
| A **database** (an organised store of data that programs can search and update) | how a table is organised and how you asked it for data |
| A scheduling tool | what triggers the job and what happens if it fails |

You don't need expert depth. You need **enough to have a real conversation**. If you can't manage that, the tool either comes off the list, or appears only inside a sentence that describes your real, smaller involvement. 🎯`,words:["Kubernetes","cluster","container","under the hood","database"],quiz:{q:"You listed a tool you only used once by copying a teammate's command. What's the best fix?",options:["Remove it from your skills, or mention it only in a sentence describing your real involvement","Keep it: more tools look better","Make it bold so it stands out"],answer:0,why:"Each listed tool is an invitation to explain how it works. If you can't, remove it or describe your real, limited role honestly."}},{emoji:"⏱️",title:"The five-minute test",explain:{what:"The five-minute test asks, for each resume line: could I talk about this confidently for five minutes?",how:"Run through the usual follow-ups for the line: problem, how it works, your part, scale, result, and what was hard. Note any question you couldn't answer.",why:"Five minutes is about how long an interviewer probes an interesting line. Testing every line in advance means no line can surprise you."},body:`Go through your resume one line at a time and ask:

> **Could I talk about this for five minutes if an interviewer asked?**

Why five minutes? That's roughly how long an interviewer spends on a line they find interesting. ⏱️ In those five minutes, they typically ask:

1. **What problem** was this solving, and for whom?
2. **How does it work?** Draw the parts.
3. **What exactly did you do**, versus the team?
4. **How much** data or traffic did it handle?
5. **What was the result?** How do you know?
6. **What was hard?** What would you change?

Try it on a real-sounding line: *"Built a dashboard for the sales team."* (A **dashboard** is a screen of charts and numbers that people check regularly.)

| Question | A strong answer sounds like |
|---|---|
| Problem? | "Managers spent Monday mornings copying numbers from three spreadsheets." |
| How does it work? | "A script pulls the three spreadsheets each night and draws six charts." |
| Your part? | "I wrote the script; a designer chose the chart layout." |
| How much? | "About 4,000 sales rows a week, for 12 managers." |
| Result? | "Monday prep went from about 2 hours to 10 minutes; the managers told us." |
| Hard part? | "Two spreadsheets spelled region names differently." |

If you can give answers like those for a line, it **passes**. If you'd start mumbling at question 2 or 3, it needs work. 🛠️

Do this for **every** line, not just your favourites: the interviewer picks, not you.`,words:["five-minute test","dashboard"],quiz:{q:"Why should you test EVERY line, not just your favourite projects?",options:["Because favourites are always weak","Because the interviewer, not you, chooses which lines to ask about","To make the resume longer"],answer:1,why:"Interviewers often pick the line that looks most interesting or most suspicious to them. Any untested line could be the one they choose."}},{emoji:"🗂️",title:"Keep, rewrite, soften or remove",explain:{what:"Each line gets a verdict after the five-minute test: keep, rewrite, soften (name your actual part) or remove.",how:"Keep lines you can fully defend; rewrite vague ones with facts; soften overstated ones by changing 'Built' to your real part; remove what you can't explain.",why:"Interviewers are assessing you, not your team, so a clearly stated personal role is a strength, while an inflated one collapses under questioning."},body:`After the five-minute test, each line gets one of four verdicts:

1. ✅ **Keep**: you can answer all the questions.
2. ✏️ **Rewrite**: the work is real, but the line is vague, or uses adjectives instead of facts.
3. 🔽 **Soften**: you were involved, but not as centrally as the line implies. Change *"Built"* to *"Contributed to"* or *"Implemented the X part of"*, and **name your part**.
4. 🗑️ **Remove**: you can't explain it, and you won't have time to learn it properly before interviews.

**Softening is not weakness.** Here's an annotated example:

> Before: *"Built the university's course-booking website."*

*Commentary: "Built" suggests you made the whole thing. In fact a team of five did.*

> After: *"Wrote the timetable-clash checker for the university's course-booking website (team of 5)."*

*Commentary: smaller, but every word is yours. And now when the interviewer asks "how did the clash checker work?", you have a great answer.*

Being able to say clearly *"the team built the whole system; **my** part was the clash checker, and here's exactly how it worked"* is precisely what interviewers want to hear. Why? Because they're trying to assess **you**, not your team. They can't hire your team. 🙂

Making **your role** explicit, on the page and out loud, lets them separate your work from everyone else's. And when asked directly *"what was your part?"*, say it honestly, even if it's smaller than the line once suggested.`,words:["your role"],quiz:{q:"A team of four built an app; you wrote its login page. Which line is best?",options:['"Built a mobile app"','"Led development of a mobile app"','"Wrote the login page for a mobile app (team of 4)"'],answer:2,why:"It names your real part and makes the team size clear, so every follow-up has an honest answer. The others claim more than you did."}},{emoji:"🧩",title:"The five things every project line needs",explain:{what:"Every project line needs five elements: problem, your role, components, data volume and result.",how:"Problem says why the work mattered; role says what you did; components name the parts; data volume gives the scale; result says what changed, with a number if possible.",why:"Together they show understanding, separate your work from the team's, give the interviewer good hooks for questions, and prove impact. Missing ones will be asked for."},body:`Each project or experience line should give the interviewer five things:

| Element | What it is | Why the interviewer cares |
|---|---|---|
| **Problem** | what was wrong or needed, and for whom | shows you understood **why** the work mattered, not just that you did it |
| **Your role** | what **you** personally did | separates your work from the team's, which is what they're assessing |
| **Components** | the main parts and tools | gives them hooks for technical follow-ups, and shows you knew how the system fitted together |
| **Data volume** | how much data, how many users, how often | shows you knew the system's **scale**; it's the starting point for *"what if it were 100 times bigger?"* |
| **Result** | what changed, ideally with a number | shows **impact**, and that you tracked outcomes, not just activity |

A **component** is one part of a system with a specific job: for example a database, a **scheduled job** (a program the computer runs automatically at set times, like every night at 2am), an **API** (a doorway that lets one program ask another for data or actions), or a web page.

**Data volume** (or **scale**) means how much data or traffic the system handled: rows per day, users per month.

**Impact** (or result) means what changed because of the work, ideally measured: time saved, errors reduced, people served.

You won't always fit all five into one line. That's fine. But each should be **either on the page or ready in your head**, because the interviewer will ask for the missing ones. 🧠

Think of it as a news story: what happened (problem), who did it (role), how (components), how big (volume), and so what (result). 📰`,words:["problem","component","scheduled job","API","data volume","scale","impact"],quiz:{q:"Which element gives the interviewer the starting point for 'what if it were 100 times bigger?'",options:["Data volume","Your role","Problem"],answer:0,why:"You can only reason about 100 times bigger if you know how big it was. Data volume (scale) sets that baseline."}},{emoji:"🔢",title:"Numbers beat adjectives",explain:{what:"Swap vague adjectives such as 'large-scale' or 'optimised' for the concrete numbers behind them.",how:"For each adjective, ask 'how much?' or 'from what to what?' and write that number instead. Honest estimates are fine if you can explain where they came from; invented precision isn't.",why:"Adjectives are unsupported claims that invite 'how large?'; numbers are evidence that show you understood the system and give the interviewer something real to discuss."},body:`Adjectives like *"large-scale"*, *"optimised"*, *"robust"*, *"high-performance"* and *"efficient"* are claims **without evidence**. Worse, they invite the most awkward follow-up of all: *"How large?"* If you don't know, you're stuck. 😶

So replace each adjective with **the number behind it**:

| Adjective | Replace with a number like |
|---|---|
| large-scale | 12,000 rows nightly; 3 million records; 800 daily users |
| optimised | cut the run time from 40 minutes to 6 |
| real-time | updates within 5 seconds |
| improved accuracy | reduced mismatched records from 9 percent to 2 percent |

A **metric** is a number that measures something, like "users per day" or "hours saved per week". **Latency** is how long something takes to respond, like "the page appears in 300 milliseconds" (a millisecond is a thousandth of a second). These are exactly the kind of numbers that replace adjectives.

**Estimates are fine**, as long as you can explain how you got them:

> *"About 2,000 users."* → *"How do you know?"* → *"That was the number of accounts in our database at the end of term."* ✅

But **don't invent precision** you don't have. "2,047 users" when you actually guessed is a trap: one question and it unravels.

Why do numbers work so well? A number is **checkable** and **discussable**. It shows you were paying attention to the system, and it gives the interviewer something concrete to explore together. An adjective gives them only something to doubt. 🔍`,words:["adjective","metric","latency","estimate"],quiz:{q:"Which is the best replacement for 'optimised the report'?",options:['"Greatly optimised the report"',`"Cut the weekly report's run time from 40 minutes to 6"`,'"Made the report robust and efficient"'],answer:1,why:"It replaces the adjective with a before-and-after number you can explain. The others just add more adjectives."}},{emoji:"🌱",title:"Small numbers are fine: frame the scope",explain:{what:"When your honest number is small, frame the scope (how long, who, what for) instead of hiding it behind an adjective.",how:"Keep the real number and surround it with context: who used it, for how long, and how much they did with it.",why:"Interviewers expect small student projects; they're checking honesty and understanding. A small true number also sets up a strong 'what if it were 100 times bigger?' discussion."},body:`What if your honest number is **small**? Say your course project had **50 users**. It's tempting to hide it behind an adjective like "widely used". Don't. 🙅

Small honest numbers are completely fine for a graduate. Interviewers know student projects are small. What they're checking is whether you're **honest** and whether you **understand** what you built.

Instead of hiding the number, **frame the scope**: say how long it ran, who used it, and what for.

> Weak: *"Built a widely used study app."*

*Commentary: "widely used" is an adjective hiding a number. The first follow-up ("how many users?") exposes it.*

> Strong: *"Built a quiz app used by 50 students across two course sections for a full semester, with about 1,200 quizzes taken."*

*Commentary: still 50 users, but now it sounds like what it was: a real tool used for a real purpose over months. Every number is defensible.*

Bonus: a small, honest number sets up a **great** interview conversation:

> Interviewer: *"What would break if 5,000 students used it?"*
> You: *"The database would probably be fine, but we stored every quiz result in one file that the whole app rewrote each time; at that size it would get slow, so I'd move the results into the database."*

That answer shows real understanding of **scale**, and you only get to give it because you were honest about the 50. 🌱`,words:["frame the scope"],quiz:{q:"Your project had 30 users. What's the best way to present that?",options:['"Popular app with many users"',"Leave out any mention of users",'"Used by 30 volunteers at a food bank over 4 months to book shifts"'],answer:2,why:"It keeps the honest number and frames the scope: who, how long, what for. An adjective like 'popular' just invites a question that exposes it."}},{emoji:"🏷️",title:"Why a list of tools is not enough",explain:{what:"Keyword stuffing is listing technology names without saying what you built with them or what your part was.",how:"Move each tool into a sentence that says what it did in your project, like 'loaded records into a Neo4j graph database with a Python script scheduled nightly'.",why:"A bare list proves nothing and invites 'how did you use X?', which you may not be ready for. Tools inside real sentences become questions you can answer."},body:`Look at this line:

> *"Python, Spark, Airflow, Docker, Kubernetes, Neo4j, React"*

What did this person build? What did **they** do? How big was it? What changed? The line answers none of it. 🤷

Listing many technology names to look impressive, or to match words in a job advert, without showing how you used them, is called **keyword stuffing**. It reads as exactly that.

And it practically begs a question: *"Tell me how you used Spark here."* If the honest answer is *"I read about it"*, that line has actively **hurt** you.

**The fix:** technologies belong **inside a sentence** that says what they were used for.

> Weak: *"Skills: Python, Neo4j, scheduling"*
> Strong: *"Loaded supplier records into a **Neo4j** graph database with a **Python** script scheduled nightly."*

*Commentary: the same tools, but now each one has a job. Python is the language the script was written in. **Neo4j** is a **graph database**: a database that stores things and the connections between them (like suppliers and their parent companies), which makes "who is linked to whom?" questions easy. "Scheduled nightly" tells them how it ran. Each tool is now a hook for a question you can actually answer.*

A short "Skills" section is fine on a resume. But every name in it should also appear somewhere in your experience lines, doing a real job, so the interviewer can see you've **used** it, not just heard of it. 🔗`,words:["keyword stuffing","Neo4j","graph database"],quiz:{q:"Why is 'Python, Spark, Docker, Kubernetes, React' a weak resume line?",options:["It shows no problem, role, scale or result, and invites 'how did you use each one?'","It's too short","It uses too many capital letters"],answer:0,why:"A list of names reads as keyword stuffing. It gives no evidence of what you built or did, and each name is a question you must be ready to answer."}},{emoji:"🤖",title:"A tiny resume-line checker",explain:{what:"A short Python function that flags vague adjectives, missing numbers, team-first openings and long tool lists in a resume bullet.",how:"It splits the bullet into words, checks them against a set of vague adjectives, looks for any digit, checks the first word, and counts commas, collecting a list of problems.",why:"Writing the rules as code makes them exact: no vague words, at least one number, your own role first, and no tool dumps."},body:`Here's a small **program** (a set of instructions for a computer) in **Python**, a **programming language** that reads almost like English. It flags common problems in a bullet. It's no substitute for the five-minute test, but it states the rules precisely. (**Code** just means instructions written in a programming language.)

\`\`\`python
VAGUE = {"large-scale", "optimised", "optimized", "robust", "efficient",
         "high-performance", "scalable", "various", "cutting-edge"}


def check_bullet(text):
    problems = []
    words = text.lower().replace(",", " ").replace(".", " ").split()
    found = VAGUE.intersection(words)
    if found:
        problems.append("vague words, replace with numbers: " + ", ".join(sorted(found)))
    if not any(ch.isdigit() for ch in text):
        problems.append("no number: add data volume or a measured result")
    if words and words[0] in {"we", "our", "team"}:
        problems.append("starts with the team, say what you did")
    if text.count(",") >= 4:
        problems.append("long list, possibly keyword stuffing")
    return problems


bullet = "We built a large-scale, optimised pipeline using Python, Spark, Airflow, Docker and Kubernetes."
for p in check_bullet(bullet):
    print("-", p)
\`\`\`

Line by line:
- \`VAGUE\` is a **set** (a collection that can answer "is this inside?" instantly) of adjectives that usually hide a missing number.
- \`def check_bullet(text):\` creates a **function**: a named, reusable recipe that takes the bullet's **text** (a **string**, Python's word for a piece of text).
- \`problems = []\` starts an empty **list** (an ordered collection) of issues.
- The \`words\` line lowercases the bullet, turns commas and full stops into spaces, and splits it into separate words, so "optimised," becomes "optimised".
- \`VAGUE.intersection(words)\` finds the vague words that appear. \`if found:\` (\`if\` runs the next line only when the condition holds) records them.
- \`any(ch.isdigit() for ch in text)\` asks "is any character a digit?". If none is, there's no number at all.
- The next check spots lines that open with "we", "our" or "team" instead of what **you** did.
- Four or more commas usually means a list of tools.
- The last lines run it on a weak bullet and **print** (show) each problem.

It prints:

\`\`\`text
- vague words, replace with numbers: large-scale, optimised
- no number: add data volume or a measured result
- starts with the team, say what you did
- long list, possibly keyword stuffing
\`\`\`

Four problems in one line. 🚨 Let's fix a line like this by hand next.`,words:["program","Python","programming language","code","set","function","string","list","if","print"],quiz:{q:"The checker flags 'no number' for a bullet. What does that tell you to add?",options:["More adjectives","A data volume or a measured result","More tool names"],answer:1,why:"A line with no digits has no scale and no measured outcome. Adding the real data volume or result turns a claim into evidence."}},{emoji:"🔎",title:"Worked example, part 1: audit the line",explain:{what:"The first half of a worked rewrite: break a weak line into its separate claims and run the five-minute test on each.",how:"List every promise the line makes, then write down, claim by claim, whether you can explain it and what the honest fact is.",why:"The audit shows which claims must go (tools you didn't use) and uncovers the real facts (team size, record count, time saved) that will build the strong line."},body:`An illustrative graduate data project. Here's the original line:

> *"Built a large-scale, optimised data pipeline using Python, Spark, Airflow, Docker, Kubernetes and Neo4j to drive business insights."*

A **pipeline** is a series of automated steps that move and reshape data: for example "download files, clean them, put them into a database". A few of the tools named, in plain words: **Spark** handles huge amounts of data by splitting the work across many computers; **Airflow** schedules jobs and runs them in the right order; **Docker** packs a program and everything it needs into a container.

**Step 1: list every claim in the line.** "Built" (I did it), "large-scale", "optimised", "pipeline", six tools, "drive business insights".

*Commentary: breaking a line into claims shows how many separate things you're promising to defend. This one makes about **ten** promises.*

**Step 2: run the five-minute test on each claim.**

| Claim | Can I explain it for five minutes? | Honest fact |
|---|---|---|
| Built | partly | a team of three; I wrote the loading script and the graph queries |
| large-scale | no number | about 12,000 supplier records, loaded nightly |
| optimised | vague | the old manual way took two days per weekly report; the job runs in about 20 minutes |
| Python | yes | I wrote all of my part in Python |
| Spark | no | a teammate tried it; we didn't use it in the end |
| Airflow | barely | a teammate set up the schedule; I know it runs the job nightly |
| Docker, Kubernetes | no | used by another team, not by me |
| Neo4j | yes | I designed the graph and wrote the queries |
| business insights | vague | analysts used it to spot suppliers sharing the same parent company |

(**Graph queries** are the questions you send to a graph database, like *"which suppliers share a parent company?"*)

*Commentary: this table **is** the audit. Spark, Docker and Kubernetes fail the test, so they leave the line. Airflow stays only as "scheduled nightly", which you can explain. And look how much real, specific material the honest column holds: far better ingredients than the adjectives.* 🧾`,words:["pipeline","Spark","Airflow","Docker","graph queries"],quiz:{q:"In the audit, why does Spark leave the line?",options:["Spark is a bad tool","There are too many tools starting with S","It fails the five-minute test: a teammate tried it and the project didn't end up using it"],answer:2,why:"You can't explain how you used Spark, because you didn't. Keeping it would invite a question with no honest answer."}},{emoji:"✨",title:"Worked example, part 2: rebuild it",explain:{what:"The second half of the worked rewrite: rebuild the line from the audited facts using the five elements.",how:"Write down the problem, your role, the components you can explain, the data volume and the result, then combine them into one sentence that starts with your action.",why:"The result claims less but proves more: every word survives questioning, and it gives the interviewer hooks you can prepare for in advance."},body:`Now rebuild the line from the honest facts, one element at a time.

**Step 3: the problem.** Analysts spent about **two days each week** matching suppliers by hand to find ones owned by the same parent company.

**Step 4: your role.** Team of three; **I** owned the loading script and the graph queries.

**Step 5: components you can explain.** A Python script, a Neo4j graph database, a nightly schedule.

**Step 6: data volume.** About **12,000** supplier records, refreshed nightly.

**Step 7: the result.** The weekly report went from about **two days** of manual work to a **20-minute** automated run.

**The rewritten line:**

> *"Wrote the Python loader and Neo4j graph queries (team of 3) that link 12,000 supplier records nightly by shared parent company, replacing 2 days of weekly manual matching with a 20-minute automated run."*

*Commentary: every word is now defensible.*

| Element | Where it is in the line |
|---|---|
| Problem | "2 days of weekly manual matching" |
| Your role | "Wrote the Python loader and Neo4j graph queries (team of 3)" |
| Components | Python, Neo4j, nightly |
| Data volume | "12,000 supplier records nightly" |
| Result | "2 days... with a 20-minute automated run" |

*The line also hands the interviewer good hooks: "How did you model the graph?" and "What would break at 100 times the records?" Both are questions you can now prepare for. And running the checker from two cards ago on the new line reports **no problems**.* ✅

Compare the two lines side by side. The new one claims **less** (no Spark, no Kubernetes, no "built"), yet it's far more **impressive**, because it's specific, measured and clearly yours. 🏆`,words:[],quiz:{q:"The rewritten line drops Spark, Docker and Kubernetes. Why is it still MORE impressive?",options:["Because it's specific, measured and clearly your own work, so every part can be defended","Because shorter lines are always better","Because interviewers dislike those tools"],answer:0,why:"Specific numbers and a clear personal role are evidence. Removing tools you didn't use means nothing in the line can collapse under questioning."}},{emoji:"🌐",title:"Second example: the web app",explain:{what:"A second worked rewrite: a vague web-app bullet turned into a specific, defensible one.",how:"Strike unsupported adjectives, keep only tools you used yourself, then add the problem, your part, the scale and a measured result.",why:"Practising on several lines builds the habit, and the final 'check every number and be able to explain every part' step is what makes the line safe in an interview."},body:`Practise on another weak line:

> *"Developed a robust, scalable web app with React, Node, MongoDB, AWS and Redis for students."*

Quick translations: **React** is a tool for building interactive web pages. **Node** (Node.js) runs code on a computer that serves the website. **MongoDB** is a database. **AWS** (Amazon Web Services) rents out computers over the internet. **Redis** is a very fast **cache**: a small, quick store that keeps recent answers handy so they don't have to be fetched again. "**Scalable**" means "keeps working well as it gets much bigger".

**Audit:**
- "robust" and "scalable": adjectives with no evidence. Out.
- Redis and AWS: keep **only** if you personally used them and can explain them. Say a teammate put the site online: leave AWS out, or write "put online by a teammate".
- "for students": which students? How many? What for?

**One possible rewrite** (with invented but reasonable details you'd need to check):

> *"Built the React **front end** and Node API (team of 2) for a course-notes sharing site used by about 150 students over one semester; added search that returns results in under a second across 3,000 uploaded notes."*

*Commentary: the **front end** is the part of a website people see and click. The problem (sharing notes), role (front end and API, team of 2), components (React, Node), volume (150 students, 3,000 notes) and result (search under a second) are all there.*

**Before using it, check:** is each number true, or a defensible estimate? Can you explain **how** the search works? If not, either learn it properly or soften that part. 🔍`,words:["React","Node","MongoDB","AWS","Redis","cache","scalable","front end"],quiz:{q:"A teammate put the site on AWS; you never touched it. What should the line say about AWS?",options:["List it anyway as one of your tools","Leave it out, or say it was put online by a teammate","Say you're an AWS expert"],answer:1,why:"Listing AWS invites 'how did you set up the AWS side?'. If that wasn't you, leave it out or credit the teammate honestly."}},{emoji:"🗣️",title:"When they push past what you know",explain:{what:"When questions go beyond what you know, say your real part honestly, state what you do know, and steer to work you own.",how:"Name your actual involvement, mark clearly where your knowledge ends, then offer depth on the part you did. Afterwards, fix the resume line that invited the question.",why:"A confident wrong guess unravels and spreads doubt; an honest boundary plus real depth elsewhere builds trust, which is what the interviewer is really measuring."},body:`Even with a well-audited resume, an interviewer may push **past** the limit of your knowledge. What then? Here's an annotated dialogue.

> **Interviewer:** *"Your resume says you used Kubernetes. How does it decide where to run a container?"*

*Commentary: the classic under-the-hood question. Suppose you only ever ran one **deploy** command (the command that puts a new version of a program live) that a teammate gave you.*

> ❌ **Bluffing:** *"It uses an advanced technique to optimise resource allocation across the cluster."*

*Commentary: sounds confident, says nothing. The next question ("which technique?") sinks it, and now every other line is in doubt.*

> ✅ **Honest:** *"I should be precise: Kubernetes was set up by a teammate, and my part was running the deploy command for our service. I know it chooses machines in the cluster to run containers on, but I couldn't explain how it chooses in detail. What I can tell you in depth is the service itself: here's how it handled the uploads..."*

*Commentary: three moves. (1) State your real part plainly. (2) Say what you do know, and where it stops. (3) Steer to work you **own** and can explain richly. Interviewers respect this far more than a confident guess.*

A useful all-purpose sentence: *"That part was handled by a teammate; what I can tell you is how my part connected to it."* 🔗

**And afterwards?** Fix the resume. Remove Kubernetes from your skills list, or mention it only inside a sentence that reflects your real involvement. The interview just showed you that line was an invitation you couldn't accept. 📝`,words:["deploy"],quiz:{q:"Asked how a tool works internally, you don't know because a teammate handled it. Best response?",options:["Guess confidently using technical-sounding words","Say 'I'd rather not answer'","Say your real part, what you know and where it stops, then steer to work you own"],answer:2,why:"Honesty plus a pivot to your own work keeps trust. Bluffing collapses under the next question, and refusing gives them nothing."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Listing every tool you've touched.** It happens because job adverts list many tools and you want to match. But each one is a question you must answer. List only tools you could explain at a basic under-the-hood level.
2. **Using "built" for team work.** It's natural to describe the project, not your part. Interviewers will ask, and the gap looks like exaggeration. Name your part on the page.
3. **Adjectives instead of numbers.** "Large-scale" feels impressive while you're writing it; it's the first word an interviewer challenges. Find the real number, even an estimate.
4. **Hiding small numbers.** Small honest numbers are fine. Frame the scope (how long it ran, who used it) rather than covering it with an adjective.
5. **Tasks without purpose.** *"Wrote **SQL queries** and fixed **bugs**"* reads as busywork. (**SQL queries** are questions written in SQL, the most common language for asking databases for data. **Bugs** are mistakes in code that make it misbehave.) Say what **problem** the queries solved: *"Wrote SQL queries that found 300 duplicate customer records each month."*
6. **Auditing once and forgetting.** Every time you edit your resume, the new lines need the same five-minute test.
7. **Bluffing in the interview.** If asked about something you can't explain, say honestly what your part was and what you know. Guessing confidently and being wrong is far worse than an honest boundary.

What they share: each trap trades **trust** for a moment of looking impressive. It's always a bad trade. 🤝`,words:["SQL queries","bug"],quiz:{q:"Which bullet avoids the 'tasks without purpose' trap?",options:['"Wrote SQL queries that flag about 300 duplicate customer records each month for the support team"','"Wrote SQL queries and fixed bugs"','"Worked on various database tasks"'],answer:0,why:"It says what the work achieved, for whom, and how much. The others list activity without any problem or result."}},{emoji:"🎤",title:"How resumes get grilled in interviews",body:`Every company in this app's research **grills the resume**:

- **Meta** tells candidates to know their resume and back answers with concrete examples.
- **Microsoft**'s hiring-manager round is typically a start-to-finish project walkthrough: technical challenges, business impact and teamwork.
- **Apple** interviewers want depth on past projects, including how they were designed and their measurable impact.
- **Google** sometimes adds a project deep-dive.
- **Amazon** assesses its **Leadership Principles** (a published list of values, like "ownership" and "dive deep") through stories from your past experience.

Recruiters and interviewers commonly open with: *"Walk me through your resume."* 🎙️

**What to say when asked about a line**, in this order:
1. The **problem**, in one sentence.
2. **Your role**, in one sentence.
3. The **components** and **scale**.
4. The **result**.

> *"Analysts spent two days a week matching suppliers by hand. On a team of three, I wrote the loader and the graph queries. It's a Python script that puts 12,000 records into Neo4j every night. The weekly matching now takes 20 minutes."*

If they push past what you know: *"That part was handled by a teammate; what I can tell you is how my part connected to it."*

**Follow-ups to expect:**
- *"How does component A work?"*
- *"What was the data volume?"*
- *"What would you change to handle 100 times the data?"*
- *"Why did you choose Neo4j over a regular database?"*
- *"What would you do differently?"*

Prepare an answer for each, for each project. That's your homework. 📚`,words:["Leadership Principles"],quiz:{q:"An interviewer says 'Tell me about this project.' What's a strong order for your answer?",options:["Tools first, then everything else","Problem, your role, components and scale, then the result","Start with what went wrong"],answer:1,why:"Problem then role tells them why it mattered and what you did; components and scale give them technical hooks; the result shows impact. That's the five elements, spoken."}},{emoji:"🏁",title:"Recap: a resume you can defend",body:`Look what you can do now:

- 👀 Interviewers pick lines from your resume and probe them. Every claim must survive about **five minutes** of questions.
- 📉 An **indefensible** claim signals exaggeration or shallow understanding, and **spreads doubt** to every other line.
- 🤝 A **modest, defended** claim builds trust and leads to friendlier, deeper questions.
- 🗂️ For each line: **keep**, **rewrite**, **soften** (name your actual part) or **remove**.
- 🧩 Each project needs **problem, your role, components, data volume and result**.
- 🔢 Replace **adjectives with numbers**. Honest estimates are fine; frame small numbers by scope.
- 🔧 List **fewer tools**, each one you could explain under the hood. A bare list reads as **keyword stuffing**.
- 🗣️ When pushed past your knowledge: say your real part, where your knowledge stops, and steer to what you own.

Next up: the **✅ Check**. You'll explain these ideas in your own words (and maybe rewrite one of your own lines!), and the coach will tell you what you nailed. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which line would pass the five-minute test best?",options:['"Leveraged cutting-edge tools to deliver robust solutions"','"Python, Java, SQL, Docker, AWS, React"','"Wrote the Python script (team of 2) that checks 5,000 library loans nightly for overdue books, cutting manual checks from 3 hours to 0"'],answer:2,why:"It has a problem, your role, components, data volume and a measured result. The first is all adjectives; the third is keyword stuffing."}}],glossary:[{term:"resume",meaning:"A one- or two-page summary of your education, experience and projects that you send when applying for a job. Also called a CV."},{term:"interview",meaning:"A meeting where a company assesses you for a job, often by asking about your resume and solving problems out loud."},{term:"claim",meaning:"Anything a resume line says is true: that you built something, that it was fast, that you know a tool."},{term:"recruiter",meaning:"The company person who manages your job application and arranges interviews."},{term:"recruiter screen",meaning:"A short first call with a recruiter to check your background and basic fit, and explain the hiring steps."},{term:"interviewer",meaning:"An engineer or manager who assesses you in an interview round, often after reading your resume minutes before."},{term:"behavioural",meaning:"Describes interview questions about how you acted in past situations, like 'tell me about a disagreement'."},{term:"project deep-dive",meaning:"An interview segment where you explain a past project in depth: what it did, how it worked, your part, and what you'd change."},{term:"bullet",meaning:"One short statement on a resume, usually starting with a verb. Also called a line."},{term:"substantiate",meaning:"Back up a claim with detail and evidence when asked. Also called defending it."},{term:"Kubernetes",meaning:"A tool for running many programs across a group of computers, each program packed in its own container."},{term:"cluster",meaning:"A group of computers working together as one system."},{term:"container",meaning:"A sealed package holding a program plus everything it needs to run, so it runs the same anywhere."},{term:"under the hood",meaning:"How something works inside, rather than just how you use it."},{term:"database",meaning:"An organised store of data that programs can search and update."},{term:"five-minute test",meaning:"Asking of each resume line: could I talk about this confidently for five minutes if asked?"},{term:"dashboard",meaning:"A screen of charts and numbers that people check regularly to see how things are going."},{term:"your role",meaning:"What you personally did on a project, as opposed to what the team did."},{term:"problem",meaning:"In a project line: what was wrong or needed, and for whom."},{term:"component",meaning:"One part of a system with a specific job, such as a database, a scheduled job or a web page."},{term:"scheduled job",meaning:"A program the computer runs automatically at set times, such as every night."},{term:"API",meaning:"A doorway that lets one program ask another program for data or actions."},{term:"data volume",meaning:"How much data or traffic a system handled, such as rows per day or users per month."},{term:"scale",meaning:"Another word for data volume: how big the system's workload was."},{term:"impact",meaning:"What changed because of the work, ideally measured: time saved, errors reduced, people served. Also called the result."},{term:"adjective",meaning:"A describing word, like 'large' or 'robust'. On a resume, often a claim without evidence."},{term:"metric",meaning:"A number that measures something, like users per day or hours saved per week."},{term:"latency",meaning:"How long something takes to respond, like a page loading in 300 milliseconds."},{term:"estimate",meaning:"A careful approximate number you can explain how you got, like 'about 2,000 users, from the account count'."},{term:"frame the scope",meaning:"Present a small honest number with its context: who used it, for how long, and for what."},{term:"keyword stuffing",meaning:"Listing many technology names to look impressive or match a job advert, without showing how you used them."},{term:"Neo4j",meaning:"A popular graph database."},{term:"graph database",meaning:"A database that stores things and the connections between them, making 'who is linked to whom?' questions easy."},{term:"program",meaning:"A set of instructions for a computer to carry out."},{term:"Python",meaning:"A popular programming language that reads almost like English."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow."},{term:"code",meaning:"Instructions written in a programming language."},{term:"set",meaning:"In Python, a collection with no repeats that can say instantly whether it contains something."},{term:"function",meaning:"A named, reusable recipe of instructions in a program."},{term:"string",meaning:`Python's word for a piece of text, like "hello".`},{term:"list",meaning:"In Python, an ordered collection of items in square brackets."},{term:"if",meaning:"A Python word that runs the following lines only when a condition is true."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"pipeline",meaning:"A series of automated steps that move and reshape data, like download, clean, then store."},{term:"Spark",meaning:"A tool for handling huge amounts of data by splitting the work across many computers."},{term:"Airflow",meaning:"A tool that schedules data jobs and runs them in the right order."},{term:"Docker",meaning:"A tool that packs a program and everything it needs into a container."},{term:"graph queries",meaning:"Questions sent to a graph database, like 'which suppliers share a parent company?'"},{term:"React",meaning:"A popular tool for building interactive web pages."},{term:"Node",meaning:"Short for Node.js: a tool for running code on the computer that serves a website."},{term:"MongoDB",meaning:"A popular database that stores records as flexible documents."},{term:"AWS",meaning:"Amazon Web Services: a company that rents out computers and storage over the internet."},{term:"Redis",meaning:"A very fast data store often used as a cache."},{term:"cache",meaning:"A small, quick store that keeps recent answers handy so they don't have to be fetched or worked out again."},{term:"scalable",meaning:"Able to keep working well as the amount of data or users grows a lot."},{term:"front end",meaning:"The part of a website or app that people see and click."},{term:"deploy",meaning:"Put a new version of a program live so people can use it."},{term:"SQL queries",meaning:"Questions written in SQL, the most common language for asking a database for data."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"Leadership Principles",meaning:"Amazon's published list of values, such as 'ownership', which it assesses through stories from your past."}]};export{e as default};
