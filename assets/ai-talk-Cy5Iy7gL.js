const e={id:"ai-talk",unitId:"ai-tools",order:2,title:"How to talk about AI tools in an interview",summary:"Interviewers now ask how you use AI coding tools, and a vague answer such as 'I use Copilot all the time' gives them no evidence of judgement. A strong answer is one specific story: the task, the tool, what you asked for, what it got wrong, how you checked, and the result, plus a clear view of when you would not use AI at all. Because company rules on AI in interviews differ and change, you should also ask the recruiter in advance and prepare to match the answer.",keyPoints:["Weak: 'I use Copilot all the time.' Strong: a specific task, the tool, what you asked, what it got wrong, how you verified, and the outcome.","The mistake you caught is the most important part: it proves you review output critically rather than depend on the tool.","Have a one-line answer for 'when would you not use AI?': security-sensitive code such as login or encryption, and areas you do not yet understand.","Also avoid AI where confidential code or data is involved and company policy forbids external tools.","Frame the tool as an accelerator for work you understand, not a substitute for understanding, and mention you still practise coding unaided.","Policies differ by company and change often: Meta and Google are piloting AI-assisted rounds, while Amazon can disqualify AI use and Microsoft forbids it unless permitted.","Ask the recruiter beforehand whether AI tools are allowed; it changes how you practise and signals professionalism."],body:"",resources:[{title:"PracHub: AI coding interview guide",url:"https://prachub.com/resources/ai-coding-interview-guide",type:"article",free:!0,note:"What interviewers grade: approach, control, verification, communication."},{title:"igotanoffer: AI-assisted coding interviews",url:"https://igotanoffer.com/en/advice/ai-assisted-coding-interview",type:"article",free:!0}],video:{youtubeId:"A1kX8fJx53c",title:"AI Coding Interview w/ Meta Staff Engineer",channel:"Hello Interview"},check:[{q:"Compare 'I use Copilot all the time' with a strong answer about AI tools. What are the components of the strong version, and why does each matter to the interviewer?",rubric:["Names a specific task and tool, which shows real experience rather than a buzzword.","Describes what the tool got wrong, which signals you review output critically.","Explains how you verified the result and what the outcome was.","The weak answer gives no evidence of judgement and can read as dependence on the tool."]},{q:"Give two kinds of work where you would deliberately not use an AI coding tool, and explain the reasoning you would offer an interviewer.",rubric:["Security-sensitive code such as authentication or cryptography, where a subtle mistake is costly and you must understand every line.","Areas you do not yet understand, because you cannot review what you cannot follow and you lose the learning.","Possibly code involving confidential data or where company policy forbids external tools.","The reasoning shows you treat the tool as an accelerator for understood work, not a substitute for understanding."]},{q:"Why should you ask the recruiter in advance whether AI tools are allowed in the technical round, and how does the answer change your preparation?",rubric:["Policies differ by company and are changing; guessing wrong either wastes an allowed advantage or looks like cheating.","If tools are forbidden, you must practise coding unaided and be fluent without autocomplete.","If tools are allowed, practise narrating what you ask for and how you verify, since that is what is graded.","Asking also signals professionalism and that you take the rules seriously."]}],bites:[{emoji:"✈️",title:"Two pilots and an autopilot",body:`Two candidates are applying to be airline pilots. The interviewer asks each one about the **autopilot**, the system that can fly the plane by itself.

🧑‍✈️ **Candidate A:** *"Oh, I use autopilot all the time."*

🧑‍✈️ **Candidate B:** *"On a night approach last month, the autopilot started descending early because the altimeter setting was wrong. I noticed our altitude didn't match the chart, disconnected it, flew manually and reported the fault."*

(An **altimeter** is the instrument that shows how high the plane is.)

Which one would you let fly **your** plane? ✋

Both use the autopilot. Only Candidate B has shown they **know when it is wrong**, and what to do about it.

Interviewers asking about **AI coding tools** are in exactly the same position. **AI** (*artificial intelligence*) means computer programs that do things we'd normally think need human intelligence, like writing. An AI coding tool is software that writes, edits or explains **code** (the written instructions that tell a computer what to do).

**In this lesson you'll learn to:**
- turn your real AI tool use into a **strong, specific answer**,
- explain **when you deliberately avoid AI**, with reasons,
- handle the practical question of **whether AI is even allowed** in a given interview.

By the end you'll have the structure for prepared stories and a crisp one-line answer to *"when would you not use AI?"* 🎯`,words:["AI","AI coding tool","code"],quiz:{q:"Why is Candidate B's answer so much stronger?",options:["They use the autopilot more often","They show they can tell when the tool is wrong and what they did about it","They avoid the autopilot completely"],answer:1,why:"Both use the tool. B gives evidence of judgement: noticing a mistake, checking against another source, and acting. That's what makes someone trustworthy with a tool."}},{emoji:"🤔",title:"What the interviewer is really asking",explain:{what:"When interviewers ask about AI tools, they're really asking whether you can be trusted with them.",how:"They listen for three things: whether you notice when the tool is wrong, how you check its output, and whether you know when not to use it. This comes up in behavioural rounds and in coding rounds that grade how you direct and check AI.",why:"Since nearly everyone uses these tools, using them proves nothing. Judgement is what separates a candidate who'll catch mistakes from one who'll ship them."},body:`AI coding tools are now **normal at work**, so *"do you use them?"* isn't really the question anymore. Almost everyone does.

The real question is: **can you be trusted with them?** Interviewers want to know three things:

1. Do you know **when the tool is wrong**?
2. **How do you check** its output?
3. When **shouldn't** you use it at all?

Where does this come up?

- A **behavioural round** is an interview about how you've worked in the past (*"tell me about a time..."*). Meta's behavioural round reportedly asks how you use AI in your engineering work.
- A **technical round** (or **coding round**) is an interview where you solve programming problems while an engineer watches. Both Meta and Google are running rounds where you're **graded on how you direct and check an AI tool**.

These rounds are usually part of the **interview loop** (also called the **onsite**): the main set of interviews, several rounds held over one or more days, by video or in person depending on the company.

So every answer you give about AI is secretly answering one question: 🔍 *"Will this person catch the tool's mistakes, or ship them?"*`,words:["behavioural round","technical round","interview loop"],quiz:{q:"Since nearly everyone uses AI tools now, what does an interviewer most want to learn about you?",options:["Whether you've heard of the tools","How many tools you've installed","Whether you can be trusted with them: catching mistakes, checking output, knowing when not to use them"],answer:2,why:"Using the tools is common. Trustworthy judgement is what they're screening for."}},{emoji:"🔮",title:"Quick refresher: why AI tools are confidently wrong",explain:{what:"AI coding tools run on large language models (LLMs), which predict plausible code from learned patterns, so they can be confidently wrong.",how:"You give a prompt; the LLM predicts likely-looking output, which may include hallucinations such as functions that don't exist. You then verify by reading and running tests.",why:"Knowing why the mistakes happen explains why verification is the human's job, and why your interview stories should centre on how you checked."},body:`To talk well about AI tools, you need to know why they make mistakes. Three examples you might mention:

- **GitHub Copilot**: suggestions appear as you type.
- **Cursor**: an AI-centred editor (the program you write code in).
- **Claude Code**: an **agent** (an AI tool that takes actions on its own) that works across a whole project from the **terminal**, the text-only app where you type commands.

All of them run on a **large language model**, or **LLM**: a program that has learned patterns from huge amounts of text and code, and **predicts plausible text and code** from those patterns. *Plausible* means "looks likely", not "checked to be true".

That's why it can be **confidently wrong**. Sometimes it produces a **hallucination**: something false that looks right, like a call to a **function** (a named, reusable chunk of code) that doesn't exist. And it says the wrong thing in the same calm tone as the right thing.

The instruction you give the tool is called a **prompt**.

So the human's job is to **verify**: check that output is correct, by reading it carefully and running **tests** (small extra programs that check code gives the right answers).

\`\`\`text
The tool:  prompt  ->  plausible output (maybe right, maybe wrong)
You:       read it  ->  run tests  ->  fix  ->  now you KNOW it's right
\`\`\`

Keep that picture in mind. Every strong interview answer about AI is a story about the second line. 👆`,words:["GitHub Copilot","Cursor","Claude Code","agent","terminal","LLM","plausible","hallucination","function","prompt","verify","test"],quiz:{q:'What does it mean that an LLM produces "plausible" output?',options:["It looks likely to be right, but isn't guaranteed to be","It has been tested","It is always correct"],answer:0,why:"Plausible means it looks like what usually comes next. That's often right, but the LLM itself doesn't check, so you have to."}},{emoji:"😬",title:'Why "I use Copilot all the time" falls flat',explain:{what:'The weak answer "I use Copilot all the time" names a tool and a frequency but gives no evidence of judgement.',how:"Check it for a task, a mistake, a verification step and an outcome: none are there, so the interviewer can't tell whether you read, understand or check the output.",why:`With nothing to note as evidence, and "all the time" hinting at dependence, it feeds the interviewer's worry that AI lets weaker candidates through.`},body:`Let's take the weak answer apart:

> *"I use Copilot all the time."*

What's actually in it?

| Contains | Missing |
|---|---|
| A tool name ✅ | A real task ❌ |
| A frequency ("all the time") ✅ | Anything the tool got wrong ❌ |
| | How you checked ❌ |
| | How it turned out ❌ |

It contains **no evidence of judgement**. The interviewer can't tell:
- whether you **read** the suggestions,
- whether you could have written the code **yourself**,
- whether you'd **notice a bug** (a mistake that makes code behave wrongly).

At worst, it reads as **dependence**: someone who can't work without the tool. 😟

And context makes this worse. Interviewers worry that AI lets weaker candidates slip through. "All the time" with no example plays straight into that worry. It's like the pilot saying "I use autopilot all the time": the more you rely on something, the more important it is to show you know its limits.

There's also a practical problem: an interviewer writes **notes** as evidence for the hiring decision. From the weak answer, there's literally nothing to write down except "uses Copilot". Give them something to write.

**The fix isn't to sound less enthusiastic. It's to be specific.** That's the next bite. 👉`,words:["bug","dependence"],quiz:{q:`What's the biggest problem with "I use Copilot all the time"?`,options:["It names the wrong tool","It's too short to be polite","It gives no evidence of judgement and can sound like dependence"],answer:2,why:"Length and tool choice aren't the issue. There's no task, no caught mistake and no verification, so the interviewer learns nothing about your judgement."}},{emoji:"🧱",title:"The seven parts of a strong answer",explain:{what:"A strong answer is one 60-to-90-second story with seven parts: task, tool, what you asked, what came back, what it got wrong, how you noticed and verified, and the outcome.",how:"Pick one real experience and fill in each part with concrete details (file names, numbers, the exact bug), in that order.",why:"Each part gives the interviewer evidence: real experience, tool choice, clear direction, honesty, critical review, verification and a correct result. Together they prove judgement."},body:`A strong answer is **one specific story**, about **60 to 90 seconds** long, with these parts:

| Part | Example | What it shows the interviewer |
|---|---|---|
| **Task** | "I was adding a CSV export to my study app." | Real experience, not a buzzword |
| **Tool** | "I used Claude Code." | You know which tool fits which job |
| **What you asked** | "I asked for an export function plus a test, and said all existing tests must pass." | You direct the tool with clear scope |
| **What came back** | "It wrote the function and the test passed." | Honest description |
| **What it got wrong** | "It joined fields with commas by hand, so notes containing commas broke the columns." | You review output critically |
| **How you noticed and verified** | "I read the diff, switched to Python's \`csv\` module, and added a test with a comma and a quote." | You check, and protect against it happening again |
| **Outcome** | "The export handled every note in my 300-entry log correctly." | The work ended correct, and you know it |

Some words from that table:
- A **CSV** file (*comma-separated values*) stores a table as plain text, with commas between the values. Spreadsheets can open it. An **export** is a feature that saves data out of an app into such a file.
- A **buzzword** is a trendy word used to sound impressive without saying much.
- **Scope** is the exact boundary of a task: what's included and what isn't.
- A **diff** is the list of lines added and removed by a change. Reading it shows exactly what the tool did.

Notice how each part answers a question the interviewer would otherwise have to ask. 🧩 A complete story leaves them nothing to guess.`,words:["specific story","CSV","export","buzzword","scope","diff"],quiz:{q:"Which part of the seven shows the interviewer that you review output critically?",options:["Tool","What it got wrong","Task"],answer:1,why:"Describing the tool's mistake proves you didn't just accept the output. Task and tool show experience, but not critical review."}},{emoji:"🎯",title:"The caught mistake is the heart of it",explain:{what:"The caught mistake is the part of your story where the tool got something wrong and you noticed. It's the most important part.",how:"In the example, the tool built CSV lines by joining with commas, which split any note containing a comma into extra columns. Reading the diff revealed it; the csv module's quoting fixed it; a new test protects it.",why:"Only the caught mistake proves you review rather than accept. A story where the tool was perfect shows the tool's quality, not your judgement."},body:`Every part matters, but one matters most: **the mistake you caught**. It's the proof that you **review output rather than accept it**.

Let's see the CSV mistake from the example up close. A note in the study log says: *Read ch. 3, then quiz*. It contains a comma. Here's what the tool's hand-made approach produced versus Python's \`csv\` **module** (a ready-made toolbox of code that comes with Python):

\`\`\`text
Joined with commas by hand:   2026-12-01,Read ch. 3, then quiz
                              column 1   column 2   column 3 (!)

Using the csv module:         2026-12-01,"Read ch. 3, then quiz"
                              column 1   column 2 (quoted, so the comma is safe)
\`\`\`

A spreadsheet reads every comma as "new column", so the hand-made line splits one note into **two columns** and shifts everything after it. The \`csv\` module wraps the note in quotation marks (this is called **quoting**) so the comma inside is treated as text.

Why did the tool's own test pass? Its sample note had **no comma**. The test only proved what it checked.

**Now compare two stories:**

| Story | What it proves about you |
|---|---|
| "I asked for an export and it worked perfectly." | That the tool is good. Nothing about you. 🤷 |
| "It passed its test, but I read the diff, spotted that commas in notes would break columns, fixed it and added a test." | That **you** catch what tools and tests miss. 💪 |

A story where the tool was perfect is **much weaker**, because it shows nothing about your judgement. So when you choose your story, pick one with a caught mistake.`,words:["module","quoting"],quiz:{q:"The tool's own test passed, yet the export was broken. Why?",options:["The test's sample note had no comma, so it never exercised the broken case","Tests can't check CSV files","The test was deleted"],answer:0,why:"Tests only prove what they check. A sample without a comma couldn't reveal a comma bug, which is why reading the diff mattered."}},{emoji:"🐍",title:"Code: a checklist for your story",explain:{what:"`missing_parts` is a tiny Python function that lists which of the seven required parts a story is missing.",how:"It goes through each required part, looks it up in the story dictionary (getting an empty string if absent), strips spaces, and keeps every part that turns out empty.",why:"Writing the structure as a checklist makes it impossible to forget a part, and reading the code teaches how dictionaries, lists and lookups work."},body:'Here\'s a small **Python** program (Python is a popular programming language that reads almost like English) that checks whether a prepared story has every part. It turns the seven-part structure into an explicit checklist:\n\n```python\nREQUIRED = ["task", "tool", "ask", "output", "mistake", "verification", "outcome"]\n\n\ndef missing_parts(story):\n    return [part for part in REQUIRED if not story.get(part, "").strip()]\n```\n\n(The table had "how you noticed and verified" as one part; here it\'s simply called `verification`, so there are seven names.)\n\nLine by line:\n\n- `REQUIRED = [...]` creates a **variable** (a named box holding a value). Its value is a **list**: an ordered collection in square brackets. It holds the seven parts in the order you\'d say them.\n- **`def`** starts a new function called `missing_parts`. Its input, `story`, will be a **dictionary**: a set of labelled values in curly brackets, like `{"tool": "Copilot"}`, where `"tool"` is the label and `"Copilot"` the value.\n- **`return`** means *"hand this answer back"*.\n- `[part for part in REQUIRED if ...]` is a **list comprehension**: a one-line way to build a list. Read it as *"go through each part in REQUIRED, and keep it if the condition is true"*.\n- `story.get(part, "")` looks up that part in the story. If the part isn\'t there at all, it gives back `""`, an empty **string** (a string is a piece of text; `""` is text with nothing in it).\n- `.strip()` removes spaces from both ends, so a part containing only spaces counts as empty too.\n- `not ...` flips the answer: an empty string counts as "nothing there", so `not` makes it true, and that part gets kept as **missing**.\n\nSo the function hands back a list of the **gaps** in your story. Next, let\'s run it. 🏃',words:["Python","variable","list","def","dictionary","return","list comprehension","string","strip"],quiz:{q:'A story dictionary has `"task": "   "` (only spaces). Does `missing_parts` count task as missing?',options:["No, because the task key exists","Only if the tool is also missing","Yes, because `.strip()` turns it into an empty string"],answer:2,why:'`.strip()` removes the spaces, leaving "", which counts as nothing there. So task is reported missing, which is right: spaces aren\'t a task.'}},{emoji:"🔎",title:"Running the checklist: weak vs strong",explain:{what:"Running `missing_parts` on the weak and strong stories shows exactly which parts each lacks.",how:"For each required part, the function looks it up; the weak story has only task and tool, so five parts come back missing, while the strong story returns an empty list.",why:"It makes the gap in the weak answer concrete, and its blind spot (accepting a vague task) teaches that having every part isn't enough: each part must be specific too."},body:`Now feed it two stories:

\`\`\`python
weak = {"tool": "Copilot", "task": "everything, all the time"}
strong = {
    "task": "CSV export for practice logs",
    "tool": "Claude Code",
    "ask": "export function plus a test; existing tests must pass",
    "output": "function and passing test",
    "mistake": "joined fields with commas by hand, broke on notes containing commas",
    "verification": "read the diff, used the csv module, added a comma-and-quote test",
    "outcome": "all 300 log entries exported correctly",
}

print("weak story is missing:", missing_parts(weak))
print("strong story is missing:", missing_parts(strong))
\`\`\`

\`weak\` is "I use Copilot all the time" written as data: a tool and a vague task, nothing else. \`strong\` has every part filled in. **\`print\`** shows the results on screen:

\`\`\`text
weak story is missing: ['ask', 'output', 'mistake', 'verification', 'outcome']
strong story is missing: []
\`\`\`

Let's trace the weak one by hand:

| Part | \`weak.get(part, "")\` | Empty after strip? | Kept as missing? |
|---|---|---|---|
| task | "everything, all the time" | no | no |
| tool | "Copilot" | no | no |
| ask | "" | yes | ✅ |
| output | "" | yes | ✅ |
| mistake | "" | yes | ✅ |
| verification | "" | yes | ✅ |
| outcome | "" | yes | ✅ |

Five gaps. \`[]\` (an empty list) for the strong story means **nothing missing**. 🎉

**But notice the catch.** The checker happily accepted *"everything, all the time"* as a task. It can't tell that isn't a **real** task. That's a reminder: **structure is necessary but not sufficient**. Every part must also be **specific**: a real task, a real number, a real mistake.`,quiz:{q:`Why does the checker NOT flag the weak story's task, "everything, all the time"?`,options:["Because it only checks that text is present, not whether it's a real, specific task",'Because "everything" is a valid task',"Because task is optional"],answer:0,why:"The code only tests for empty text. Judging whether a part is specific needs a human, which is why structure is necessary but not sufficient."}},{emoji:"🔐",title:"When NOT to use AI, case 1: security-sensitive code",explain:{what:"Security-sensitive code is code where a mistake lets attackers in or exposes private data, such as authentication, encryption, permission checks and payments.",how:"Instead of accepting AI output, you write it carefully yourself or follow a vetted library exactly, and get it reviewed, so you understand and can defend every line.",why:"A subtle mistake here is very costly and hard to spot because broken security code often still works normally. Plausible-but-wrong is the worst possible kind of output in this area."},body:`Expect the follow-up: *"When would you **not** use an AI tool?"* Have a clear answer, with reasons. Here's case one.

**Security-sensitive code** is code where a mistake lets **attackers** (people trying to break in or steal) in, or exposes private data. Examples:

- **Authentication**: code that checks who a user is, such as login and passwords.
- **Cryptography** (or **encryption**): code that scrambles data so only the right people can read it.
- **Permission checks**: code that decides what each user is allowed to see or do.
- **Payment handling**: code that moves money.

**Why avoid AI here?** Three reasons add up:

1. **A subtle mistake is very costly.** One wrong comparison in a login check could let *anyone* in. 🔓
2. **These mistakes are hard to spot.** Broken security code often *works* in normal use. The login still succeeds for the right password; it just also succeeds for some wrong ones.
3. **You must understand and be able to defend every line.** Plausible-looking code is exactly the danger.

So what do you do instead? Write it yourself carefully, or follow a **vetted library** exactly (ready-made code that security experts have already checked and that many people use), and **get it reviewed** by another engineer.

How to say it in an interview:

> *"Security-sensitive code, like login or anything with encryption, because a subtle bug there is costly and I need to understand every line. I'd write it carefully, follow a vetted library, and get it reviewed."*`,words:["security-sensitive code","attacker","authentication","cryptography","encryption","permission check","vetted library"],quiz:{q:"Why is broken security code especially dangerous?",options:["It always crashes immediately","It often still works in normal use, so the hole goes unnoticed","It makes the app slower"],answer:1,why:"A login that accepts the right password looks fine, even if it also accepts some wrong ones. That's why subtle security bugs are so costly and hard to spot."}},{emoji:"🧠",title:"When NOT to use AI, case 2: things you don't understand yet",explain:{what:"The second case for avoiding AI: areas you don't yet understand.",how:"Learn the area by doing the work yourself first; afterwards, use the tool to explain or review your work rather than to write it for you.",why:"You can't catch mistakes in code you can't follow, so you'd be accepting plausible output blindly, and you'd skip the struggle that actually builds your understanding."},body:`Case two surprises people: **avoid AI in areas you don't yet understand.**

Isn't that exactly when help is most useful? Here's the problem, in two parts:

**1. You can't review what you can't follow.** Remember, AI output is *plausible*, not verified. Checking it is your job. But if you don't understand the code, every line looks equally convincing, and you can't tell the right lines from the wrong ones. You'd be signing a letter in a language you can't read. ✍️❓

**2. You lose the learning.** Struggling through a new concept is *how* you come to understand it, like learning to cook by actually cooking, not by watching someone else's meals arrive. If the tool does the struggle for you, you end up with working code and no new skill, and next time you're just as stuck.

| Situation | Can you review the output? | Do you learn? |
|---|---|---|
| AI writes code in an area you understand | ✅ yes | You already know it |
| AI writes code in an area you don't understand | ❌ no | ❌ no |
| You write it, then ask AI to explain or review | ✅ yes | ✅ yes |

That last row is the smart use: **use the tool afterwards**, to explain or review, not to replace the learning.

How to say it:

> *"Anything I don't understand yet, because I can't review code I can't follow, and I'd skip the learning."*`,quiz:{q:"You're new to a topic and stuck. What's the smart way to use an AI tool?",options:["Have it write the whole thing so you can move on","Work it through yourself first, then ask the tool to explain or review your solution","Never look at the topic again"],answer:1,why:"Doing it yourself builds the skill and lets you judge the output; using the tool afterwards to explain or review keeps the learning."}},{emoji:"🤐",title:"Case 3, and the one line to say out loud",explain:{what:`The third case is confidential code or data where company policy forbids external AI tools; the summary principle is "AI accelerates work I understand; it doesn't replace understanding".`,how:"Check and follow the policy on what may be sent to external AI services. In interviews, give the three cases with reasons, then the one-line principle, and mention that you still practise unaided.",why:"It shows you respect rules and data owners, and that you control the tool rather than depend on it, which is exactly the judgement interviewers are probing for."},body:`**Case three: confidential code or data where policy forbids it.**

- **Confidential** information is what a company doesn't allow outside its own systems: its private code, customer details and so on.
- A **policy** is a company's written rules.

Some companies don't allow their code or customer data to be sent to **external AI services** (AI tools run by another company, on that company's computers). Pasting confidential code into one can break the rules even if your intentions are good. **Follow the policy.**

**Now tie all three cases together.** Each one is really the same idea:

| Case | The underlying reason |
|---|---|
| Security-sensitive code | You must fully understand every line |
| Areas you don't understand | You can't review it, and you'd skip learning |
| Confidential code | The rules and the data's owners come first |

The line to say out loud, which shows you've thought about it: 🎤

> **"I treat AI as an accelerator for work I already understand, not a substitute for understanding."**

An **accelerator** is something that makes you go faster in a direction you've already chosen. A **substitute** is something that replaces you. That one sentence tells the interviewer you're in charge of the tool, not the other way round.

Add one more thing: **you still practise coding unaided** (without any help), because many interview rounds don't allow tools:

> *"For interview-style problems I solve them myself first, then sometimes use a tool to review my solution or suggest extra tests."*`,words:["confidential","policy","external AI service","accelerator","unaided"],quiz:{q:"Which one-liner best sums up when you'd use AI?",options:['"I use AI for everything to save time."','"I treat AI as an accelerator for work I already understand, not a substitute for understanding."','"I never use AI."'],answer:1,why:'It captures all three cases in one principle and signals judgement. "Everything" sounds like dependence; "never" can sound out of touch or untrue.'}},{emoji:"🗺️",title:"Every company has different rules",explain:{what:`Companies' rules on AI in interviews range from graded AI-assisted rounds (Meta, Google pilots) to disqualification (Amazon) and "not unless permitted" (Microsoft), with Apple varying by team.`,how:"The reported positions come from public reporting and pilots, which change often, so you use the table as a starting point and confirm the rules for your own interview.",why:"The same action can earn credit at one company and end your interview at another, so guessing is risky."},body:`AI rules in interviews **differ by company and are changing quickly**. Based on public reporting up to late 2026:

| Company | Reported position on AI in interviews |
|---|---|
| Meta | AI-assisted coding round piloted from October 2025, rolling out to all software engineering roles in 2026; graded on directing the AI and checking its output |
| Google | Piloting a Gemini-assisted **code comprehension** round for junior and mid-level roles; also bringing back at least one **in-person** round |
| Amazon | Recruiter guidelines say candidates found using AI during interviews can be **disqualified** |
| Microsoft | Use AI for preparation, but demonstrate your own skills without assistance unless explicitly permitted |
| Apple | Depends on the team; some teams run AI-assisted rounds |

Words: a **pilot** is a small trial before a company decides whether to roll something out widely. **Code comprehension** means understanding and explaining code that already exists, rather than writing new code. **In-person** means physically in the same room, not by video. Gemini is Google's own AI. A **recruiter** is the company person who manages your application, schedules interviews and answers questions about how they work.

⚠️ **Big caveat:** several of these are pilots, or rest on **news reports** rather than published policy. So treat this table as a **starting point**, and confirm for your specific interview.

See the problem? The *same* behaviour, using an AI tool mid-interview, is **graded** at one company and **disqualifying** at another. 🤯 You can't safely guess. Which leads to the simplest, smartest move of the whole lesson...`,words:["pilot","code comprehension","in-person","recruiter"],quiz:{q:"According to the table, what can happen to a candidate found using AI during an Amazon interview?",options:["They get extra credit","They can be disqualified","Nothing, it's encouraged"],answer:1,why:"Amazon's reported recruiter guidelines say AI use during interviews can lead to disqualification, the opposite of Meta's graded AI round."}},{emoji:"📧",title:"Ask the recruiter, before the interview",explain:{what:"Before your interview, ask the recruiter whether AI tools are allowed in the technical rounds and what the coding environment is like.",how:"Send a short, polite email asking whether AI assistants are permitted and whether you can run code or use autocomplete, then plan your practice around the answer.",why:"Guessing wrong either wastes an allowed advantage or looks like cheating. Asking removes that risk and signals professionalism, applying the clarify-before-you-code habit to the interview itself."},body:`Since rules differ and change, the fix is simple: **ask the recruiter in advance** whether AI tools are allowed in the technical rounds.

**Why ask? Because guessing wrong hurts either way:**

| You guess... | But really... | What goes wrong |
|---|---|---|
| "Not allowed" | Allowed | You waste an advantage, and you never practise the skill being **graded** |
| "Allowed" | Forbidden | Using one can look like **cheating** and end your interview |

Neither mistake is about ability. Both come from not knowing the rules. One email removes both risks. ✉️

**Asking also signals professionalism.** It tells the company you take the rules seriously and prepare for the actual format. It's the same habit good engineers use before coding: **clarify before you code**, meaning ask questions until the task is clear before starting. Here, you're applying it to the interview itself.

While you're asking, also ask about the **coding environment**: the program you'll write code in during the interview. Can you run your code? Is there **autocomplete** (an editor feature that suggests code as you type)? Many interview editors have none, and that changes how you should practise too.

The next bite shows exactly how the answer changes your preparation. 👇`,words:["clarify before you code","coding environment","autocomplete"],quiz:{q:"You assume AI is forbidden, but the round actually grades how you use it. What's the cost?",options:["None, since being cautious is always safe","You'll be disqualified","You waste an advantage and never practise the skill being graded"],answer:2,why:"Wrong in the cautious direction still hurts: you arrive unpractised at narrating AI use, which is exactly what that round scores."}},{emoji:"🏋️",title:"How the answer changes your practice",explain:{what:"The recruiter's answer decides your practice plan: unaided coding if AI is forbidden, narrated AI use if it's allowed.",how:"If forbidden, practise in a plain editor with no autocomplete or AI, and verify by tracing by hand. If allowed, practise using the tool while narrating what you ask for, what you check and which tests you add.",why:"Each round grades something different: fluency alone in one, direction and verification out loud in the other. Practising the wrong one leaves you unprepared for what's actually scored."},body:`Once the recruiter replies, your final week of preparation splits into two very different plans.

**🚫 If AI is forbidden:**
- Practise every timed problem in a **plain editor** with **no autocomplete and no AI**, so you're fluent without suggestions.
- Get used to verifying by tracing. To **trace** code is to follow it by hand, line by line, writing down each value. You may not be able to run it, so this is your check.
- Don't use AI even to check solutions during **mock interviews** (practice interviews that copy the real format) that week, so the habit is fully unaided.
- Many people who code daily with AI are **surprised how much they rely on completion**. Better to find that out at home than in the room. 😅
- Keep your AI story ready anyway: the **behavioural** round may still ask how you use AI at work.

**🤖 If AI is allowed:**
- Practise using the tool while you **narrate**: say out loud what you're asking for and why, what you're checking in the output, and the tests you add.
- That **narration is what's graded**, not the code the tool types.

> *"I'll ask it for just the function that reads the file, and tell it the exact inputs and output I want. ... Its version skips the last line of the file, so let me add a test for a one-line file before going further."*

| Rule | What you practise |
|---|---|
| Forbidden | Coding fluently alone; tracing by hand |
| Allowed | Directing the tool and verifying out loud |

Same goal, opposite drills. That's why you ask first. 🎯`,words:["trace","mock interview","narrate"],quiz:{q:"The recruiter says AI tools are allowed. What should you practise most?",options:["Narrating what you ask the tool, what you check in its output, and the tests you add","Typing faster than the tool","Coding only in a plain editor"],answer:0,why:"In AI-allowed rounds the narration of directing and verifying is what's graded, not the code the tool produces."}},{emoji:"🎬",title:"Worked example, part 1: weak vs strong opening",explain:{what:"An annotated behavioural-round exchange comparing the weak answer with the opening of a strong one.",how:"The strong opening gives a framing line (well-defined tasks I can check), then the task, the tool and the ask with an acceptance condition, in two sentences.",why:"Seeing the two side by side shows how quickly a specific answer gives the interviewer evidence, and how the framing line signals judgement before the story starts."},body:`Here's an annotated sample conversation from a behavioural round.

> **Interviewer:** Do you use AI tools when you code?

**The weak version:**

> **Candidate:** Yes, I use Copilot all the time. It makes me really productive.

💬 *Commentary: no task, no mistake, no verification. "All the time" suggests dependence. The interviewer learns nothing they can write down as evidence.*

**The strong version:**

> **Candidate:** Yes, mostly for well-defined tasks where I can check the result. A recent example: I was adding a CSV export to my study app, and I asked Claude Code to write the export function plus a test, with the condition that all existing tests still pass.

💬 *Commentary: task, tool, and the ask with an **acceptance condition** (a rule that defines when the job counts as done: "all existing tests still pass"), all in two sentences. And notice the very first line: "mostly for well-defined tasks where I can check the result". Before the story has even started, it already signals judgement.*

Let's map the strong opening onto the seven parts so far:

| Part | Where it appears |
|---|---|
| Task | "adding a CSV export to my study app" |
| Tool | "Claude Code" |
| What you asked | "the export function plus a test" |
| Scope / done rule | "all existing tests still pass" |

Three parts down in about 15 seconds. The rest of the story comes next. ⏱️`,words:["acceptance condition"],quiz:{q:"In the strong opening, which phrase already signals judgement before the story starts?",options:['"It makes me really productive"','"mostly for well-defined tasks where I can check the result"','"I asked Claude Code"'],answer:1,why:'It tells the interviewer you choose when to use the tool based on whether you can verify the output. "Really productive" comes from the weak answer.'}},{emoji:"🎬",title:'Worked example, part 2: the catch and the "when not"',explain:{what:`The second half of the strong answer (the caught mistake and verification) plus a model answer to "when wouldn't you use it?".`,how:"The candidate explains the comma bug, how reading the diff revealed it, why the test missed it, the fix, a regression test and a real-data check; then gives two cases with reasons, the policy point, the principle and unaided practice.",why:`It's a complete template: the caught mistake provides evidence of judgement, and the "when not" answer shows you've thought about limits.`},body:`The strong candidate continues:

> **Candidate:** It wrote the function and the new test passed. But reading the diff, I noticed it built each line by joining fields with commas itself, so any note containing a comma would split into extra columns. The test didn't catch it because its sample note had no comma. I switched it to Python's \`csv\` module, which handles quoting, and added a test with a note containing a comma and a quotation mark. Then I exported my full log of about 300 entries and opened it in a spreadsheet to confirm every row lined up.

💬 *Commentary: the mistake; how it was noticed (reading the diff, **not** trusting a passing test); why the tool's test missed it; the fix; a **regression test** (a test that stops the same bug coming back); and a real-data check on 300 entries. This is the evidence the interviewer was looking for.*

> **Interviewer:** When wouldn't you use it?

> **Candidate:** Two main cases. Security-sensitive code, like login or anything with encryption, because a subtle bug there is costly and I need to understand every line, so I'd write it carefully and get it reviewed. And anything I don't understand yet, because I can't review code I can't follow, and I'd skip the learning. Also, at a company, I'd follow its policy on which code can go to external tools. Basically I use it to speed up work I understand, not to replace understanding. And for interview practice I still solve problems on my own first.

💬 *Commentary: both main cases **with reasons**, the policy point, the one-line principle, and a mention of unaided practice. About 30 seconds.*

| Ingredient | Present? |
|---|---|
| Security case + reason | ✅ |
| Don't-understand case + reason | ✅ |
| Policy | ✅ |
| One-line principle | ✅ |
| Unaided practice | ✅ |`,words:["regression test"],quiz:{q:"What did the candidate do AFTER fixing the code and adding a test?",options:["Exported the full 300-entry log and checked it in a spreadsheet","Deleted the old test","Asked the AI whether it was correct"],answer:0,why:"A real-data check on the full log confirmed every row lined up: verification beyond the tests."}},{emoji:"✉️",title:"Worked example, part 3: the email to the recruiter",explain:{what:"A model email asking the recruiter whether AI tools are allowed and what the coding environment will be.",how:"Three short sentences: thanks, a specific question about AI in any technical round and the environment (running code, autocomplete), and the reason, preparing for the right format.",why:"It removes the guesswork that could cost you an advantage or your interview, and its tone signals professionalism rather than a search for loopholes."},body:`**Before** the interview, the same candidate sent this:

> Hi, thank you for scheduling my interviews. Could you tell me whether AI coding assistants are permitted in any of the technical rounds, and what coding environment I'll be using (for example, whether code can be run and whether there is autocomplete)? I want to make sure I prepare for the right format.

💬 *Commentary: short, polite and specific.*

Let's see why each piece earns its place:

| Piece | Why it's there |
|---|---|
| "thank you for scheduling" | Polite and warm; recruiters are busy people |
| "permitted in **any** of the technical rounds" | Rules can differ between rounds at one company |
| "what coding environment" | Tells you whether to practise in a plain editor |
| "whether code can be run" | If not, practise tracing by hand |
| "whether there is autocomplete" | If not, practise without suggestions |
| "prepare for the right format" | Shows the reason: professionalism, not looking for loopholes |

Three sentences. It takes two minutes to write. And the answer decides whether your final week is spent **practising in a plain editor without suggestions** or **practising narrated AI use**. 📅

That's a big return for a short email.`,quiz:{q:"Why does the email ask whether code can be run in the interview?",options:["To show off technical vocabulary","Because if it can't, you should practise checking your code by tracing it by hand","Because recruiters require that question"],answer:1,why:"The answer changes your preparation: without the ability to run code, tracing by hand becomes your main way to verify."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Watch out for these:

1. **Generic enthusiasm.** *"AI makes me 10 times faster"* with no example. It sounds like a buzzword. **Fix:** replace it with one specific story.
2. **A story where the tool was perfect.** It shows nothing about **you**. **Fix:** choose a story with a caught mistake.
3. **Claiming you never use AI.** In 2026 this can sound out of touch, or simply untrue. **Fix:** be honest about how you use it and how you check it.
4. **No answer to "when not?".** Hesitating suggests you've never thought about it. **Fix:** prepare the one-liner and the cases with reasons.
5. **Assuming the policy.** Rules differ by company and change. **Fix:** ask the recruiter.
6. **Practising only with tools.** If the round forbids them, you'll feel the missing autocomplete badly. **Fix:** practise unaided too.
7. **Structure without specifics.** All seven parts, but each one vague (*"a project"*, *"some bug"*). **Fix:** real names, real numbers, a real mistake.`,quiz:{q:`A candidate's story has all seven parts, but the mistake is described as "some bug". What's wrong?`,options:["Nothing, all seven parts are there","It's too long","Structure isn't enough: each part must be specific to count as evidence"],answer:2,why:`Like the checker that accepted "everything, all the time", having every part isn't sufficient. A vague mistake proves nothing about your judgement.`}},{emoji:"🎤",title:"How this shows up in interviews",body:`You'll meet this topic in three forms:

**1. Behavioural rounds:** *"How do you use AI tools?"* → Answer with **one specific story** and the **"when not"** line.

**2. AI-allowed coding rounds** (Meta's rollout, Google's pilot): you're graded on **how you direct the tool and verify its output**. Google's pilot reportedly marks down **reliance on the AI without understanding**. → Narrate what you ask, what you check, and the tests you add.

**3. AI-forbidden rounds** (Amazon; Microsoft unless permitted): any use can disqualify you. → The skill is **coding fluently alone**.

**Follow-ups to expect, with answers:**

| They ask | You say |
|---|---|
| "What did it get wrong?" | The specific mistake from your story |
| "How did you know the output was correct?" | Read the diff, ran the tests, added a test for the missed case, checked real data |
| "Do you worry about losing your skills?" | No, because I practise unaided and use the tool for work I understand |
| "What would you do about your company's policy?" | Follow it, and ask if unsure |

**Prepare at least two stories** (each with a caught mistake), plus the one-liner:

> *"I treat AI as an accelerator for work I already understand, not a substitute for understanding."*

With those ready, the AI question becomes one of the easiest in the whole interview. 😎`,quiz:{q:"In an AI-allowed coding round, Google's pilot reportedly marks down what?",options:["Using the AI at all","Reliance on the AI without understanding","Writing tests"],answer:1,why:"The round permits AI, so using it is fine. What's penalised is leaning on it without understanding what it produced."}},{emoji:"🏁",title:"Recap: talking about AI tools",body:`You're ready for the AI question. Here's what you know:

- ✈️ *"I use Copilot all the time"* gives **no evidence of judgement** and can read as **dependence**.
- 🧱 A strong answer is **one specific story**: **task, tool, ask, output, mistake, how you noticed and verified, outcome**. About 60 to 90 seconds.
- 🎯 **The caught mistake is the most important part.** A story where the tool was perfect shows nothing about you.
- 🔐 Don't use AI for **security-sensitive code** (authentication, encryption, permissions, payments): mistakes are costly and subtle, so you must understand every line.
- 🧠 Don't use AI for **areas you don't yet understand**: you can't review what you can't follow, and you'd skip the learning.
- 🤐 Follow **confidentiality policy** on what may go to external AI services.
- 🎤 Say it plainly: **"AI accelerates work I understand; it doesn't replace understanding."** Mention that you still practise unaided.
- 🗺️ **Policies differ and change**: Meta and Google pilot AI rounds; Amazon can disqualify; Microsoft forbids unless permitted.
- 📧 **Ask the recruiter in advance.** Forbidden → practise unaided, with no autocomplete, tracing by hand. Allowed → practise narrated direction and verification.

Next up: the **✅ Check** step. Explain these ideas in your own words and see what you nailed. You've got this! 🎉`,quiz:{q:"Last one! The recruiter says AI is forbidden. Which plan fits?",options:["Practise with AI anyway; nobody will notice","Practise unaided in a plain editor with no autocomplete, and keep your AI story ready for the behavioural round","Skip practice, since you can't use your usual tools"],answer:1,why:"Forbidden means fluency alone is what counts, and the behavioural round may still ask how you use AI at work."}}],glossary:[{term:"AI",meaning:"Short for artificial intelligence: computer programs that do tasks we would normally think need human intelligence, such as writing."},{term:"AI coding tool",meaning:"Software that writes, edits or explains code, such as GitHub Copilot, Cursor or Claude Code."},{term:"code",meaning:"The written instructions that tell a computer what to do."},{term:"behavioural round",meaning:'An interview about how you have worked in the past, with questions like "tell me about a time...".'},{term:"technical round",meaning:"An interview where you solve programming problems while an engineer watches. Also called a coding round."},{term:"interview loop",meaning:"The main set of interviews: several rounds held over one or more days, by video or in person. Also called the onsite."},{term:"GitHub Copilot",meaning:"An AI coding tool that suggests code as you type."},{term:"Cursor",meaning:"An AI-centred code editor that can edit several files and answer questions about a project."},{term:"Claude Code",meaning:"An AI agent that works across a whole project from the terminal, editing files and running commands."},{term:"agent",meaning:"An AI tool that takes actions on its own, such as editing files and running tests, rather than only replying."},{term:"terminal",meaning:"A text-only app where you control the computer by typing commands."},{term:"LLM",meaning:"Short for large language model: the engine behind AI coding tools, which predicts plausible text and code from patterns it learned."},{term:"plausible",meaning:"Looks likely or reasonable, whether or not it is actually true."},{term:"hallucination",meaning:"When an AI tool produces something false that looks right, such as a function that does not exist."},{term:"function",meaning:"A named, reusable chunk of code that does one job."},{term:"prompt",meaning:"The instruction or question you give an AI tool."},{term:"verify",meaning:"To check that output is correct, by reading it carefully and running tests."},{term:"test",meaning:"A small extra program that runs code with chosen inputs and checks the answers."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"dependence",meaning:"Being unable to work without something. In interviews, seeming unable to code without an AI tool."},{term:"specific story",meaning:"One real example told with concrete details: the task, tool, ask, output, mistake, verification and outcome."},{term:"CSV",meaning:"Short for comma-separated values: a plain text file that stores a table with commas between the values."},{term:"export",meaning:"A feature that saves data out of an app into a file, such as a CSV."},{term:"buzzword",meaning:"A trendy word used to sound impressive without saying much."},{term:"scope",meaning:"The exact boundary of a task: what is included and what is not."},{term:"diff",meaning:"The list of lines added and removed by a change, showing exactly what was changed."},{term:"module",meaning:"A ready-made toolbox of code, such as Python's csv module for reading and writing CSV files."},{term:"quoting",meaning:"Wrapping a value in quotation marks in a CSV file so commas inside it are treated as text, not as column breaks."},{term:"Python",meaning:"A popular programming language whose instructions read almost like English."},{term:"variable",meaning:"A name that stores a value so you can use it later, like a labelled box."},{term:"list",meaning:'An ordered collection of items in square brackets, such as ["task", "tool"].'},{term:"def",meaning:"Python word that starts a new function."},{term:"dictionary",meaning:'A set of labelled values in curly brackets, such as {"tool": "Copilot"}.'},{term:"return",meaning:'Python word meaning "hand this answer back".'},{term:"list comprehension",meaning:"A one-line Python way to build a list by going through items and keeping the ones that match a condition."},{term:"string",meaning:'The computer word for a piece of text. "" is an empty string: text with nothing in it.'},{term:"strip",meaning:"A Python tool that removes spaces from both ends of a piece of text."},{term:"security-sensitive code",meaning:"Code where a mistake lets attackers in or exposes private data, such as login, encryption, permissions and payments."},{term:"attacker",meaning:"Someone trying to break into a system or steal data."},{term:"authentication",meaning:"Code that checks who a user is, such as login and passwords."},{term:"cryptography",meaning:"The science of scrambling data so only the right people can read it."},{term:"encryption",meaning:"Scrambling data so only people with the right key can read it."},{term:"permission check",meaning:"Code that decides what each user is allowed to see or do."},{term:"vetted library",meaning:"Ready-made code that experts have already checked carefully and that many people rely on."},{term:"confidential",meaning:"Information a company does not allow outside its own systems, such as its private code or customer details."},{term:"policy",meaning:"A company's written rules, here about whether and how AI may be used."},{term:"external AI service",meaning:"An AI tool run by another company on its own computers, so anything you paste into it leaves your company."},{term:"accelerator",meaning:"Something that makes you go faster in a direction you have already chosen, rather than replacing you."},{term:"unaided",meaning:"Without any help, such as coding with no AI tool or autocomplete."},{term:"pilot",meaning:"A small trial run before a company decides whether to roll something out widely."},{term:"code comprehension",meaning:"Understanding and explaining code that already exists, rather than writing new code."},{term:"in-person",meaning:"Physically in the same room, rather than by video."},{term:"recruiter",meaning:"The company person who manages your application, schedules interviews and answers questions about them."},{term:"clarify before you code",meaning:"The habit of asking questions until a task is clear before you start working on it."},{term:"coding environment",meaning:"The program you write code in during an interview, which may or may not let you run code or show suggestions."},{term:"autocomplete",meaning:"An editor feature that suggests code as you type. Many interview editors have none."},{term:"trace",meaning:"To follow code by hand, line by line, writing down each value, to check what it does."},{term:"mock interview",meaning:"A practice interview that copies the format of the real one."},{term:"narrate",meaning:"To say out loud what you are doing and why while you do it."},{term:"acceptance condition",meaning:'A rule that defines when a task counts as done, such as "all existing tests still pass".'},{term:"regression test",meaning:"A test added after fixing a bug so the same bug cannot quietly come back."}]};export{e as default};
