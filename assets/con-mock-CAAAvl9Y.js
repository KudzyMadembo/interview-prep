const e={id:"con-mock",unitId:"interview-conduct",order:4,title:"Mock interview routine",summary:"Knowing the interview habits is not the same as doing them under pressure; that only comes from repetition. Build a routine of timed, recorded self-mocks and regular peer mocks, review each recording for specific failure patterns, and score yourself on separate dimensions in a log. Then the mock with a real engineer, such as the one Mupiwa offered, measures where you are instead of being your first attempt.",keyPoints:["The mock with Mupiwa should be a measurement of your progress, not a first attempt, so build volume before it.","Repetition makes clarifying, narrating and testing automatic, which is what survives interview nerves.","A realistic self-mock is timed at about 45 minutes, camera on, talking aloud the whole time, with no pausing.","Peer mocks (for example on Pramp) add what self-mocks cannot: the unpredictability of another person asking questions.","Watch the recording for silences over about 30 seconds, skipped clarification and declaring done without a trace; memory flatters you, the recording does not.","Score separate dimensions (clarification, communication, approach, correctness, testing) after every mock and log them.","Make the lowest-scoring dimension next week's focus, and book the real mock once scores are consistently good."],body:"",resources:[{title:"Pramp (free peer mock interviews)",url:"https://www.pramp.com/",type:"tool",free:!0,note:"Free tier is limited per month; enough for every two weeks."},{title:"interviewing.io",url:"https://interviewing.io/",type:"tool",free:!1,note:"Paid expert mocks. Save for the final stretch."},{title:"Google Interview Warmup",url:"https://grow.google/certificates/interview-warmup/",type:"tool",free:!0}],video:{youtubeId:"XKu_SEDAykw",title:"How to: Work at Google — Example Coding/Engineering Interview",channel:"Life at Google"},check:[{q:"Why do you want a volume of practice mocks before the mock with a real engineer, and what makes a self-mock realistic enough to count?",rubric:["The real mock should be a measurement of where you are, not a first attempt","Repetition makes clarifying, narrating and testing automatic under pressure","A realistic self-mock is timed, around 45 minutes, with camera on and talking aloud throughout","Peer mocks add the unpredictability of another person"]},{q:"After recording a self-mock, what are the specific failure patterns you watch for, and why is recording better than remembering?",rubric:["Silence longer than about 30 seconds","Skipping clarification and jumping straight to code","Skipping testing or declaring done without a trace","Memory flatters you; the recording shows what the interviewer actually experienced"]},{q:"Explain how you would score a mock with a rubric and use the log over several weeks.",rubric:["Score separate dimensions such as clarification, communication, correctness and testing rather than one overall feeling","Log the scores after every mock so trends are visible","Pick the lowest-scoring dimension as the focus for the next week's practice","Aim for consistent scores before booking the real mock"]}],bites:[{emoji:"🚗",title:"You know the rules. Can you do them while nervous?",body:`Think about learning to drive. You can read the rule book, watch videos of great drivers, and understand perfectly why you check your mirrors before changing lanes. Then comes the driving test. Your heart is pounding, the examiner is scribbling notes, and... you forget the mirrors. 😱

**Knowing** what to do is different from **doing it automatically while nervous**. The only cure is hours behind the wheel, until the mirror check happens without you even deciding to.

A programming job **interview** works the same way. (Here, an interview means a session where an engineer gives you a problem, watches you solve it out loud, and grades how you do.) You can learn every good habit: ask questions before starting, think out loud, test your work. Then nerves kick in and you skip all of them and start typing in a panic.

Mupiwa, the experienced engineer whose advice this app is built on, has offered to run a **mock interview** with you: a practice interview that copies the real thing. That session is precious because you only get a few. If it's your *first* time solving a problem out loud against a clock, it will mostly reveal that you're nervous. If it's your *fifteenth*, it will reveal where you actually stand. 📍

**In this lesson you'll learn how to:**
- run a practice interview on your own that's realistic enough to count,
- spot your exact weak habits by watching a video of yourself,
- score yourself in a way that tells you what to practise next,
- and know when you're ready for the real thing.`,words:["interview","mock interview"],quiz:{q:"Why is the driving-test story a good match for interviews?",options:["Because both need a car","Because knowing a habit isn't the same as doing it automatically under pressure","Because both are graded by Mupiwa"],answer:1,why:"The point is the gap between knowing and doing. Under nerves, you fall back on what you've practised, not what you've read. Only repetition closes that gap."}},{emoji:"📏",title:"A measurement, not a first attempt",explain:{what:"The real mock (with an expert like Mupiwa) should measure where your skills are, not be the first time you try the format.",how:"Do many practice mocks first, so the format feels routine. Then the expert's feedback reflects your real skills instead of first-time nerves.",why:"Expert sessions are scarce. A first attempt mostly tells you that you were nervous; a practised attempt tells you exactly what to improve."},body:`Let's give the session with Mupiwa a name. In this lesson the **real mock** means a mock interview with an experienced engineer, the scarce, valuable one.

There are two ways that session could go:

| If the real mock is your... | What it tells you |
|---|---|
| **first** attempt | "The format is unfamiliar and you were nervous." You knew that already. 🤷 |
| **fifteenth** attempt | "Your questions at the start are solid; your testing is weak." Something you can act on! 🎯 |

The second is a **measurement**: like stepping on a scale after weeks of training, it tells you where you are *now*, so you can decide what to do next. The first is mostly noise: you can't tell which mistakes came from weak skills and which came from the shock of doing it for the first time.

**How** do you turn the real mock into a measurement? You arrive already practised. You do lots of practice sessions first, on your own and with friends, so by the time an expert watches, the format is boring and familiar. Then everything they notice is about your actual skills.

**Why** bother? Because experienced engineers' time is limited. You might get one or two sessions. Spending one on discovering *"interviews are scary"* wastes it. Spending it on *"what exactly should I fix?"* is worth weeks of solo practice.`,words:["real mock","measurement"],quiz:{q:"Why shouldn't the mock with Mupiwa be your first ever timed, spoken attempt?",options:["Because then it mostly shows first-time nerves instead of measuring your real skills","Because he won't agree to it","Because first attempts are always perfect"],answer:0,why:"A scarce expert session is most useful as a measurement. If it's your first try, you can't separate weak skills from unfamiliarity, so the feedback is far less useful."}},{emoji:"🔁",title:"Why repetition beats reading",explain:{what:"Repetition turns the key interview habits (clarifying, narrating, testing) from things you know into things you do automatically.",how:"Each practice mock makes you actually perform the habits out loud. After enough repeats, they become your brain's default, the thing it falls back on under stress.",why:"Nerves make you fall back on what you've done most, not what you've read. Habits you've only read about get skipped; practised ones survive."},body:`When you're nervous, your brain takes shortcuts. It stops carefully deciding what to do and falls back on **whatever it has done most often**. That's not a flaw; it's how humans survive stress. 🧠

So the question is: *what have you done most often?*

Three habits matter most in a coding interview:

- **Clarifying**: asking questions about the problem before solving it. *"Can the list be empty? Are the numbers sorted (in order)?"*
- **Narrating** (also called **thinking aloud**): saying your reasoning out loud as you work, so the interviewer can follow and help.
- **Testing**: checking your solution works, especially by doing a **trace** (running your code by hand on an example, writing down the value of each step) before saying "done".

Here's how repetition changes things:

| You have... | Under pressure, you... |
|---|---|
| **read** about restating the problem 30 times | skip it, and start typing immediately |
| **done** it out loud 30 times | restate it without even deciding to ✅ |

Reading builds *knowledge*. Repetition builds **automatic** habits: things you do without spending any thought on them, like the mirror check for an experienced driver. And only automatic habits survive interview nerves.

That's the second big reason for doing lots of practice mocks before the real one. Every session is another rep. Clarify, narrate, test. Clarify, narrate, test. Eventually your nervous brain's "default" *is* the good habit. 💪`,words:["clarifying","sorted","narrating","testing","trace","automatic"],quiz:{q:"You've read about clarifying questions many times but never practised them aloud. In a nervous real interview, what's most likely?",options:["You'll ask them perfectly","The interviewer will ask them for you","You'll skip them and start typing"],answer:2,why:"Under pressure your brain falls back on what you've DONE most, and you've never actually done this. Knowing isn't enough; only repetition makes it automatic."}},{emoji:"🎭",title:"Practice that actually transfers",explain:{what:"A self-mock is a practice interview you run alone, under realistic conditions: timed, recorded and spoken aloud.",how:"Copy the real interview: set a timer, record yourself, pick an unseen problem, and talk the whole way through instead of solving silently.",why:"Practice only carries over to the real interview if it copies the real conditions. Silent desk study trains problem solving, not performing under a clock and a watcher."},body:`Not all practice is equal. Picture two students preparing:

- **Student A** solves problems at their desk. They pause to make tea, look things up when stuck, never say a word, and take as long as they like. ☕
- **Student B** sets a timer, switches on a camera, picks a problem they've never seen, and talks out loud the whole time as if an interviewer were listening. 🎥

Student A is learning **algorithms**: step-by-step recipes for solving problems. That's valuable! But they're not training *interview performance*. In the real interview they'll face a clock, a watcher, and the need to talk, and none of that was practised.

Student B is doing a **self-mock**: a mock interview you run alone, timing yourself and recording your screen and voice. It's slightly uncomfortable, and that's the point. Practice **transfers** (carries over to the real event) only when it copies the real conditions. It's like rehearsing a speech: mumbling it in your head doesn't prepare you the way saying it out loud, standing up, does. 🎤

So here's the third reason for doing lots of practice mocks: **a realistic setting is what makes practice transfer**. A simple rule:

> **If you're not talking and timed, it's study, not a mock.**

Both kinds are useful. Just don't count Student A's afternoon as interview practice.`,words:["algorithm","self-mock"],quiz:{q:"Which session counts as a realistic self-mock?",options:["Solving a familiar problem silently over two hours","Reading model answers out loud","A 45-minute timer, camera on, unseen problem, talking aloud throughout"],answer:2,why:"It copies the real thing: a time limit, being watched, a new problem and narration. Silent, untimed solving is useful study but doesn't train interview performance."}},{emoji:"⏱️",title:"The recipe for a self-mock that counts",explain:{what:"The six ingredients of a realistic self-mock: about 45 minutes, camera and recording on, talking aloud, an unseen problem, no pausing, and a plain editor if needed.",how:"Set a 45-minute timer, start recording, pick a fresh medium problem, and talk through clarifying, planning, coding and tracing without stopping or looking anything up.",why:"Each ingredient copies a real pressure: the clock, being watched, having to speak, facing something new. Practice under the same pressures is what transfers."},body:`Here's exactly how to set one up. Each ingredient copies something about the real interview.

| Ingredient | How | Why |
|---|---|---|
| ⏲️ **Timed: about 45 minutes** | set a timer; stop when it rings, even if unfinished | many real **coding rounds** (the problem-solving part of an interview) at large companies are 45 minutes; Meta's **phone screen** (the first, shorter interview) is 35 minutes for **two** problems |
| 🎥 **Camera on, recording running** | a **recording** is a video of your screen and voice; most laptops have a built-in tool (on a Mac, QuickTime or the screenshot toolbar) | being watched, even by a camera, adds real pressure, and the video is what you'll review |
| 🗣️ **Talking aloud the whole time** | restate the problem, ask your clarifying questions out loud (and answer them yourself with sensible assumptions), explain your plan, trace your code aloud | pretend an interviewer is listening, because one will be |
| 🆕 **A problem you haven't seen** | pick a medium-difficulty problem you've never tried | re-solving a familiar one tests memory, not problem solving |
| 🚫 **No pausing, no searching** | no tea breaks, no looking things up | you can't in a real round |
| 📝 **A plain editor, if your target company uses one** | an **editor** is the program you type code into; use one without **autocomplete** (suggestions that finish your typing) and without running the code | Meta, for example, recommends practising exactly this way |

Notice the third row: you play **both** sides of the conversation. You ask *"can the list be empty?"* and then answer yourself, *"I'll assume it can"*. It feels silly. Do it anyway. 😄 It builds the clarifying habit you'll need when a real person is there.`,words:["coding round","phone screen","recording","editor","autocomplete"],quiz:{q:"Why pick a problem you've never seen for a self-mock?",options:["Because new problems are always easier","Because re-solving a familiar problem tests your memory, not your problem solving","Because the camera only records new problems"],answer:1,why:"In the real interview the problem will be new. A remembered solution hides weak problem solving and makes the session feel better than your skills really are."}},{emoji:"👥",title:"Peer mocks: add a real, unpredictable human",explain:{what:"A peer mock is a practice interview with another candidate, taking turns as interviewer and interviewee, for example on Pramp.",how:"You're paired with a partner. One asks the problem and answers questions while the other solves it out loud, then you swap roles.",why:"Self-mocks can't surprise you because you write both sides. A real person adds unexpected answers and follow-ups, which is what the real interview feels like."},body:`Self-mocks build volume, but they have one blind spot: **you write both sides of the conversation**. You never get:
- a follow-up question you didn't expect,
- an interviewer who stays silent when you want reassurance,
- an answer to your clarifying question that surprises you.

A **peer mock** fixes that. You practise with another candidate and take turns: one is the interviewer, the other solves the problem, then you swap. Two free places to find partners:

- **Pramp**: a free site that pairs you with a stranger for exactly this, swapping roles.
- **interviewing.io**: anonymous practice with working engineers.

Here's what another person adds. You ask, *"Is the list sorted?"* expecting "yes", and your partner says **"no"**. Suddenly your plan collapses and you have to think of a different approach, live, out loud. Or they interrupt halfway: *"Why did you choose that approach?"* Learning to handle surprises **calmly** is exactly what the real interview requires, and a self-mock can never give you surprises. 🎲

**Bonus:** being the *interviewer* teaches you too. Watching someone else sit silently for a full minute, or start coding before understanding the problem, makes the cost of those habits painfully obvious. You'll feel what the interviewer feels: *"I want to help, but I have no idea what they're thinking."* That memory sticks far better than any advice. 🪞`,words:["peer mock","Pramp","interviewing.io"],quiz:{q:"What can a peer mock give you that a self-mock can't?",options:["The unpredictability of another person asking questions and giving unexpected answers","A timer","A recording of your screen"],answer:0,why:"You can time and record yourself alone. What you can't do alone is be genuinely surprised, because you write both sides of the conversation."}},{emoji:"📅",title:"The weekly routine",explain:{what:"A weekly schedule: one self-mock each week, a peer mock every two weeks, and a review, score and log entry after every session.",how:"Run each mock, watch its recording the same day, score it, write one fix sentence, and add it to your log. Book the real mock once the log shows consistently good scores.",why:"A steady routine builds volume without burning out, and the log turns scattered sessions into visible progress that tells you what to work on and when you're ready."},body:`Good intentions fade; routines stick. Here's a simple schedule that fits around study:

| How often | What |
|---|---|
| **Every week** | one timed self-mock (45 minutes, camera on, talking aloud), reviewed and scored **the same day** |
| **Every two weeks** | one peer mock on Pramp or a similar site |
| **After every mock** | watch the recording, fill in your scores, write **one sentence** on what to fix, and add it all to your log |
| **When scores are consistently good** | book the mock with Mupiwa 🎉 |

A **log** is a running record of every session: the date, which problem, and your scores. Think of a training diary for a runner: each entry is small, but after a month you can see clearly whether your times are improving.

**How** it fits together: the self-mocks build volume and automatic habits, the peer mocks add surprises, the review turns each session into specific notes, and the log tracks your progress across weeks.

**Why "the same day"?** Because a recording you plan to watch "some time" is a recording you'll never watch. 😅 Reviewing while it's fresh also lets you compare what you *remember* with what the video *shows*, and that difference is surprisingly large, as the next bite explains.

Total cost: roughly one hour a week for a self-mock and its review, plus one hour every two weeks for a peer mock. Small, steady, and enough to transform how you perform.`,words:["log"],quiz:{q:"According to the routine, when should you book the mock with Mupiwa?",options:["When your logged scores are consistently good","After your very first self-mock","Only after 100 peer mocks"],answer:0,why:"The log tells you when you're ready, so the real mock becomes a measurement. Booking after one session wastes it; a fixed huge number is unnecessary."}},{emoji:"🪞",title:"Memory flatters you; the recording doesn't",explain:{what:"Reviewing the video of your mock instead of relying on how you remember it went.",how:"Watch the recording at 1.5 times speed with a notepad, and write a timestamp and a factual note next to each important moment.",why:"Memory keeps the good parts and drops the silences and skipped steps. The recording shows what the interviewer actually experienced, so it reveals what really needs fixing."},body:`Right after a mock, ask yourself how it went. Most people say something like *"pretty good, I talked most of the time and solved it"*. Then they watch the video and discover a minute and a half of total silence they have **no memory of**. 🙈

This isn't you being careless. Human memory is **kind** to us: it keeps the parts that went well and quietly drops the awkward moments. Great for self-esteem, terrible for improvement.

The recording has no such kindness. It shows **exactly what the interviewer experienced**: every pause, every moment you started typing too soon, every "I think that's it" without checking.

**How** to watch it:
- Play it at **1.5 times speed** (it's faster, and it makes watching yourself less cringe-worthy).
- Keep a notepad open.
- Write a **timestamp** (the time on the video, like 12:40) next to every notable moment.

Timestamps keep you honest:

| Feeling (from memory) | Fact (from the recording) |
|---|---|
| "I think I talked most of the time" | "silent from 12:40 to 14:05" |
| "I asked some questions" | "first line of code at 0:20; no questions" |

Facts tell you exactly what to fix. Feelings just make you feel okay. 📝

Yes, watching yourself is uncomfortable. Everyone hates it. But that discomfort *is* the lesson: you are seeing yourself through the interviewer's eyes, which is the only view that counts.`,words:["timestamp"],quiz:{q:"Which note from reviewing a recording is most useful?",options:['"It went okay overall"','"I felt I talked quite a lot"','"Silent from 12:40 to 14:05"'],answer:2,why:"A timestamped fact can't be argued with and points straight at a habit to fix. 'Felt I talked a lot' is exactly the kind of flattering memory the recording exists to check."}},{emoji:"🔍",title:"Failure patterns, part 1: silence and skipped questions",explain:{what:"The first two failure patterns to look for in a recording: silences over about 30 seconds, and starting to code without clarifying.",how:"Note the timestamp of every silence longer than 30 seconds, and measure the time from reading the problem to the first line of code (under 30 seconds usually means no clarification).",why:"Silence looks like no progress and hides the moment an interviewer could help. Skipping clarification can mean solving the wrong problem and wasting the whole session."},body:`What exactly are you hunting for in the recording? Five specific **failure patterns**: habits that cost marks again and again. Here are the first two.

**1. Silences longer than about 30 seconds.** 🤐
Write down the timestamp of every one.
- **Why it hurts:** to the interviewer, a long silence looks like *no progress*. They can't see inside your head. Worse, it hides the exact moment they could have given you a helpful hint. If you'd said *"I'm stuck on how to handle the case where the list isn't sorted"*, they might have nudged you. In silence, they can only wait and wonder.
- **Fix:** if you're thinking, say what you're thinking, even if it's messy: *"I'm considering two options..."*

**2. Skipping clarification and jumping straight to code.** 🏃
Measure the time from reading the problem to typing the first line of code.
- **Rule of thumb:** under 30 seconds usually means you didn't restate the problem or ask a single question.
- **Why it hurts:** you might solve the wrong problem. If you assumed the list was sorted and it isn't, all your code may be useless, and you won't find out until you've spent ten minutes on it.
- **Fix:** before typing anything, restate the problem in your own words and ask two or three questions (*"Can it be empty? Can there be repeated values? How big can it get?"*).

Both are easy to measure with timestamps, which is exactly what makes them easy to fix. ⏱️`,words:["failure pattern"],quiz:{q:"Your recording shows the first line of code typed 15 seconds after reading the problem. What does that most likely mean?",options:["You're very fast, which is great","You skipped restating the problem and asking clarifying questions","The recording is broken"],answer:1,why:"Under about 30 seconds almost always means no restatement and no questions. Speed here isn't a strength; it risks solving the wrong problem."}},{emoji:"🧾",title:"Failure patterns, part 2: no trace, no cost, narrating keys",explain:{what:"Three more failure patterns: no trace or edge cases before 'done', no complexity statement, and narrating your typing instead of your reasoning.",how:"While watching, check whether you traced an example and mentioned edge cases, whether you stated time and space complexity at the end, and whether your talk explained why rather than what your fingers did.",why:"Testing and complexity are graded steps that take moments to do. Interviewers can see your typing, so only narrated reasoning tells them how you think."},body:`Three more patterns to hunt for.

**3. Skipping testing, or declaring "done" without a trace.** ✅
Did you trace your code on an example, line by line, before saying "done"? Did you mention **edge cases**: unusual inputs at the boundaries, like an empty list or a single item?
- **Why it hurts:** verification (checking your code really works) is scored on its own. Saying *"I think that's it"* and stopping hands those marks away, and leaves any bug for the interviewer to find.

**4. Missing the complexity statement.** 📏
Did you finish by saying the **time and space complexity**? Time complexity is how the running time grows as the input grows; space complexity is how much extra memory grows. Both are written in **Big-O** notation, such as **O(n)**, meaning "grows in step with n, the number of items".
- **Why it hurts:** it's the last graded step, and it takes one sentence.

**5. Narrating keystrokes instead of reasoning.** ⌨️
Compare:
- ❌ *"Now I write a for loop."* That's just describing your fingers. (A **for loop** is code that repeats some steps once for each item in a list.)
- ✅ *"I go through the list once, comparing each value with the ones I've already seen, so it's O(n)."* That's explaining **why**.
- **Why it hurts:** the interviewer can already see what you're typing. What they can't see is your reasoning, which is what they're grading.

So your full review checklist is: long silences, skipped clarification, no trace before done, missing complexity, keystroke narration. Five things, one notepad. 🗒️`,words:["edge case","verification","time complexity","space complexity","Big-O","O(n)","for loop"],quiz:{q:"Which narration is reasoning rather than keystroke-narrating?",options:[`"Now I'm typing a for loop."`,`"I check each value once against what I've seen, so it's O(n)."`,'"Now I add a bracket."'],answer:1,why:"It explains WHY and what it costs. The other two only describe typing, which the interviewer can already see on the screen."}},{emoji:"📊",title:"Score dimensions, not feelings",explain:{what:"A rubric scores a mock on separate dimensions (clarification, communication, approach, correctness, testing), each from 1 to 5, instead of one overall feeling.",how:"After watching the recording, compare your behaviour in each dimension to the rubric's descriptions and pick a score from 1 to 5, using your timestamped notes as evidence.",why:"One overall score hides which habit is weak. Separate dimensions show the shape of your performance and point at exactly what to practise."},body:`After the review, you score the mock. But *"that went okay, 3 out of 5"* is useless: it can't tell you **what** to practise next. Was it your questions? Your code? Your testing?

So instead you use a **rubric**: a scoring guide that lists what's being judged and what each score means. Each separate thing being judged is called a **dimension**. Score each one from 1 to 5:

| Dimension | 1 (weak) | 3 (adequate) | 5 (strong) |
|---|---|---|---|
| **Clarification** | started coding immediately | asked some questions, no agreed example | restated, asked the questions that mattered, agreed an example |
| **Communication** | long silences, keystroke narration | talked mostly, some gaps over 30 seconds | continuous reasoning aloud, no long gaps |
| **Approach** | jumped to code with no plan | stated an approach, no **trade-offs** | **brute force** first, compared options by time and space, chose using the limits of the problem |
| **Correctness** | didn't reach working code | worked, with small bugs | correct, clean code |
| **Testing** | no testing | tested the easy example only | traced line by line, checked edge cases, stated complexity |

Two new words: **brute force** means the simplest, try-everything solution (often slow, but a good starting point), and a **trade-off** is what you give up to gain something, like using more memory to run faster. A **bug** is a mistake in code.

**Why separate dimensions?** A single number hides the *shape* of your performance. Imagine clarification = 1, testing = 1, everything else = 5. The average is about 3.4: "fine". But the dimensions shout: *your coding is great; two habits are broken*. That's something you can fix! 🔧

Score **honestly, from the recording**, not from memory.`,words:["rubric","dimension","trade-off","brute force","bug"],quiz:{q:"A mock gets clarification 1, communication 5, approach 5, correctness 5, testing 1. What does scoring by dimension reveal?",options:["The coding is strong but clarifying and testing habits are broken","Everything is about average","You should practise harder problems"],answer:0,why:"The average (about 3.4) looks fine and hides the real story. The dimensions show two specific habits at 1, which is exactly what to work on next."}},{emoji:"📈",title:"Let the log choose your focus",explain:{what:"Using your log of scores across weeks: each week's focus is the lowest-scoring dimension, and you book the real mock when scores are consistently high.",how:"After every mock, add the scores to the log. Each week, look at the last two or three sessions, pick the lowest dimension as the focus, and check whether every dimension is 4 or above three times in a row.",why:"Logged scores reveal trends a single session can't. Working on your weakest dimension improves you most, and requiring consistent scores avoids booking on one lucky day."},body:`Scores are only powerful once you **log them after every mock**, because then **trends** (patterns over time) become visible. A single session can be a fluke; three sessions in a row tell the truth. 📉📈

Each week, do this:

1. Look at your last two or three sessions in the log.
2. Find the **lowest-scoring dimension**. That's next week's **focus**.
3. Before each mock that week, write the focus on a sticky note and put it on your screen: *"trace before done"*.

**Why the lowest one?** Because it feels good to practise what you're already good at, and that's the trap. If testing averages 2 while everything else is 4, another week of solving harder problems won't help. Deliberately practising traces will. Improving your weakest link lifts your whole performance the most. 🔗

**When are you ready for the real mock?** A sensible rule:

> **Every dimension at 4 or above, in three sessions in a row.**

The exact number is your choice. The principle is being **consistent**, not having one lucky session. One great day might be an easy problem or a good mood; three in a row is a skill.

Here's a tiny example log:

| Date | Clarify | Communicate | Approach | Correct | Test |
|---|---|---|---|---|---|
| 5 Dec | 2 | 3 | 3 | 4 | 2 |
| 12 Dec | 4 | 3 | 3 | 4 | 2 |
| 19 Dec | 4 | 4 | 4 | 4 | 3 |

Testing is lowest across the three (2, 2, 3), so next week's focus is **testing**. Not ready yet: testing hasn't reached 4.`,words:["trend","focus"],quiz:{q:"Your last three sessions average: clarify 4, communicate 2, approach 4, correct 5, test 4. What's next week's focus?",options:["Correctness, because it's your best","Approach, chosen at random","Communication, because it's the lowest"],answer:2,why:"The rule is: lowest-scoring dimension becomes the focus. Practising your strongest area feels nice but barely moves your overall performance."}},{emoji:"🐍",title:"A script that finds your weakest habit, part 1",explain:{what:"Python code that stores the mock log and works out which dimension has the lowest average over the last three sessions.",how:"The log is a list of dictionaries, one per mock. The function takes the last three entries, averages each dimension with sum and len, then uses min to pick the dimension with the smallest average.",why:"It turns your habit-tracking into data, so 'what should I practise?' gets a precise answer instead of a hunch."},body:'Let\'s turn the log into **code** (instructions for a computer) in **Python**, a programming language that reads almost like English. First, storing the log and finding the weakest dimension:\n\n```python\nlog = [\n    {"date": "2026-12-05", "clarify": 2, "communicate": 3, "approach": 3, "correct": 4, "test": 2},\n    {"date": "2026-12-12", "clarify": 4, "communicate": 3, "approach": 3, "correct": 4, "test": 2},\n    {"date": "2026-12-19", "clarify": 4, "communicate": 4, "approach": 4, "correct": 4, "test": 3},\n]\n\nDIMENSIONS = ["clarify", "communicate", "approach", "correct", "test"]\n\n\ndef weakest_dimension(log, last=3):\n    recent = log[-last:]\n    averages = {}\n    for d in DIMENSIONS:\n        averages[d] = sum(entry[d] for entry in recent) / len(recent)\n    return min(averages, key=averages.get), averages\n```\n\n- `log = [ ... ]` is a **list**: items in order inside square brackets. Each item is a **dictionary**, written with curly brackets `{}`: a set of labelled values, like a form with fields. `"clarify": 2` means *"the field called clarify holds 2"*.\n- `DIMENSIONS` is a list of the five field names, so we can go through them one by one.\n- `def weakest_dimension(log, last=3):` creates a **function**: a named, reusable recipe. `last=3` means *"look at the last 3 sessions unless told otherwise"*.\n- `log[-last:]` takes the last three entries. Each item\'s position is its **index**; negative indexes count from the end, and `[-3:]` means *"from third-from-last to the end"*. So old sessions don\'t drown out recent progress.\n- `averages = {}` starts an empty dictionary to fill in.\n- The **for loop** goes through each dimension `d`. `sum(entry[d] for entry in recent)` adds up that dimension\'s score across the recent sessions, and `/ len(recent)` divides by how many there are (`len` counts items). That\'s the average.\n- `min(averages, key=averages.get)` finds the dimension name whose **average** is smallest. `key=averages.get` tells `min` to compare the averages, not the names alphabetically.\n- `return` hands back two things: the focus and all the averages.',words:["code","Python","list","dictionary","function","def","index","len","min","return"],quiz:{q:"For 'test', the last three scores are 2, 2 and 3. What average does the code compute?",options:["2","7","About 2.33"],answer:2,why:"sum adds them (2 + 2 + 3 = 7) and dividing by len(recent), which is 3, gives about 2.33. 7 is the total before dividing, a common slip."}},{emoji:"✅",title:"A script that finds your weakest habit, part 2",explain:{what:"A readiness check that says True only when every dimension scored 4 or more in each of the last three sessions.",how:"It returns False if there are fewer than three sessions; otherwise all(...) checks every score in the recent sessions against the threshold, and any single score below 4 makes the answer False.",why:"It encodes the 'consistent, not lucky' rule precisely, so the decision to book the real mock comes from evidence rather than mood."},body:`Now the readiness check, and running both:

\`\`\`python
def ready_for_real_mock(log, last=3, threshold=4):
    recent = log[-last:]
    if len(recent) < last:
        return False
    return all(entry[d] >= threshold for entry in recent for d in DIMENSIONS)


focus, avgs = weakest_dimension(log)
print("focus next week:", focus, avgs)
print("ready:", ready_for_real_mock(log))
\`\`\`

Line by line:
- \`threshold=4\` is the minimum score every dimension needs.
- \`if len(recent) < last:\` means *"if there are fewer than three sessions"* (\`<\` is "less than"). Then \`return False\`: not ready. **Why?** Being consistent can't be judged from one or two sessions.
- \`all(...)\` answers **True** only if *every* check inside is true. The check \`entry[d] >= threshold\` (\`>=\` means "is at least") runs for every recent session and every dimension: 3 × 5 = 15 checks. One score below 4 anywhere and the answer is **False**.
- \`focus, avgs = weakest_dimension(log)\` catches both things the function handed back.
- \`print\` shows text on the screen.

Running it on the three-week log prints:

\`\`\`text
focus next week: test {'clarify': 3.3333333333333335, 'communicate': 3.3333333333333335, 'approach': 3.3333333333333335, 'correct': 4.0, 'test': 2.3333333333333335}
ready: False
\`\`\`

(3.3333333333333335 is just 10 ÷ 3; the stray 5 at the end is a tiny rounding quirk in how computers store decimals.) Testing is lowest at about 2.33, matching what we found by hand. Not ready: several scores are below 4. 📋

**How much work is this?** It only ever looks at the last 3 sessions × 5 dimensions = at most 15 numbers, however long your log grows. So it's **O(1)**: constant work, no matter if you've logged 3 sessions or 300.`,words:["True","False",">=","all","print","O(1)"],quiz:{q:"Your last three sessions are all 5s, except one 3 for communication in the middle session. What does ready_for_real_mock return?",options:["True","False","It crashes"],answer:1,why:"all(...) needs EVERY score to be at least 4. One 3 anywhere in the last three sessions makes it False. That's the point: consistent, not mostly good."}},{emoji:"🎞️",title:"Worked example, part 1: reviewing a recording",explain:{what:"An annotated review of one recorded self-mock, written as timestamped facts.",how:"While watching, note each important moment with its time: when typing began, silences, good explanations, and how the session ended, marking each as a strength or a failure pattern.",why:"The notes reveal three costly moments (no clarification, a long silence, done without a trace) that memory would have hidden behind 'I solved it'."},body:`Let's review one real-feeling self-mock. Setup: 45-minute timer, camera on, plain editor, and an unseen problem called **"merge overlapping intervals"**. An **interval** is a range from a start to an end, like 1 to 5. To **merge** means to combine several things into one. The task: given several ranges, combine any that overlap, so 1–5 and 4–8 become 1–8.

Here are the notes taken while watching the recording:

\`\`\`text
00:00  read problem
00:20  started typing the function signature          <- no restatement, no questions
03:10  realised intervals might not be sorted; deleted code, started over
03:10 - 04:30  silent (80 seconds)                     <- long silence
04:30  "okay so if I sort by start time..."            <- good narration from here
11:00  explained sort is O(n log n), merge pass O(n)   <- good: complexity of approach
24:00  finished code, said "I think that's it"         <- declared done with no trace
24:30  stopped talking, ran out of ideas, sat idle
45:00  timer
\`\`\`

What's happening:
- **0:20**: typing after 20 seconds. Under 30 seconds means no clarifying questions. (The "function signature" is just the first line naming the function and its inputs.)
- **3:10**: the candidate discovers the ranges might not be in order, the exact question they should have asked at the start. Three minutes of work deleted. 😬
- **3:10 to 4:30**: an 80-second silence.
- **11:00**: a highlight! They explain that **sorting** (putting the ranges in order by start) costs **O(n log n)** and the merging pass costs O(n).
- **24:00**: "I think that's it", with no trace and no edge cases. Then 20 unused minutes.

Notice: timestamps and facts, not feelings. From memory, this candidate would have said *"I solved it and explained the sort"*. True! But that misses three costly moments. 🎯`,words:["interval","merge","sorting","O(n log n)"],quiz:{q:"At 3:10 the candidate deleted their code because the ranges might not be sorted. Which failure pattern caused that?",options:["Skipping clarification at the start","Missing the complexity statement","Narrating keystrokes"],answer:0,why:"'Are the intervals sorted?' is exactly the question clarification would have asked at 0:00. Skipping it cost three minutes of work and a restart."}},{emoji:"🧮",title:"Worked example, part 2: scoring with evidence",explain:{what:"Scoring the reviewed session dimension by dimension, with a piece of evidence from the notes beside each score, then writing one fix sentence.",how:"For each dimension, match the timestamped notes to the rubric and choose a score; write the supporting fact next to it; finish with a one-sentence fix for the weakest habits.",why:"Evidence keeps scores honest, and separate scores reveal that the coding was fine while two habits were at 1, which an overall 'okay' would have hidden."},body:`Now the candidate scores the session, with **evidence** from the notes for each number:

| Dimension | Score | Evidence |
|---|---|---|
| Clarification | **1** | typing at 0:20; the "is it sorted?" question came at 3:10 and cost a restart |
| Communication | **3** | good narration after 4:30, but an 80-second silence |
| Approach | **4** | sort then merge, complexity stated; didn't mention a brute force option first |
| Correctness | **4** | looks correct on reading, but unverified |
| Testing | **1** | declared done with no trace and no edge cases; 20 minutes unused |

**Why write evidence next to each score?** Because it stops you from being generous to yourself. "Communication: 4, I talked lots" is hard to give when the evidence column says *"80-second silence"*.

Now the payoff of separate dimensions. An overall feeling would be *"about 3 out of 5, okay"*. The dimensions show the real **shape**: the coding is fine (4 and 4), but **two habits are at 1**. That's a completely different message, and a much more useful one. 💡

Notice also that "Correctness: 4, unverified" connects to testing. Because there was no trace, nobody actually knows if the code works. Twenty unused minutes were more than enough to check it.

The review ends with **one sentence** on what to fix:

> *"Restate and ask three questions before typing anything; trace on an example before saying done."*

One sentence, not an essay. Short enough to write on a sticky note and actually remember next time. 🗒️`,words:["evidence"],quiz:{q:"Why did Testing get a 1 even though the code may well be correct?",options:["Because the candidate declared done with no trace and no edge cases","Because the code was too long","Because sorting is always wrong"],answer:0,why:"Testing scores whether you checked, not whether you got lucky. 'I think that's it' with no trace and no edge cases is a 1, however good the code looks."}},{emoji:"📆",title:"Worked example, part 3: four weeks of the log",explain:{what:"Four weeks of one candidate's log, showing how each week's focus is chosen from the lowest scores of the week before.",how:"After each week, find the lowest dimension (or dimensions), make it the focus with a sticky note, and keep logging until every dimension is 4 or above three sessions in a row.",why:"The log turns practice into a feedback loop: it shows progress, aims each week at the weakest habit, and signals when the real mock will be a fair measurement."},body:`Here's that candidate's log over four weeks. Watch how each week's focus comes from the week before:

| Week | Clarify | Communicate | Approach | Correct | Test | Focus chosen |
|---|---|---|---|---|---|---|
| 1 | 1 | 3 | 4 | 4 | 1 | clarification and testing |
| 2 | 3 | 3 | 4 | 4 | 3 | communication (silences) |
| 3 | 4 | 4 | 4 | 4 | 3 | testing (edge cases) |
| 4 | 4 | 4 | 4 | 5 | 4 | keep going: aim for 3 in a row at 4+ |

Step by step:
- **Week 1:** clarification and testing are both at 1, the lowest, so they become the focus. Sticky notes: *"restate first"* and *"trace before done"*.
- **Week 2:** both jumped from 1 to 3. 🎉 Now the lowest are communication, clarification and testing, all at 3. The candidate picks communication, because the silences were the most obvious problem in the recording.
- **Week 3:** communication up to 4, clarification up to 4. Testing is now the lone 3, so it becomes the focus, specifically edge cases.
- **Week 4:** everything is 4 or above! But that's only **one** session at that level. The readiness rule needs **three in a row**, so: keep going.

**Why is the log so powerful?**
1. **It makes progress visible.** Seeing 1 → 3 → 4 is genuinely motivating when practice feels like a slog. 🚀
2. **It tells you what to practise**, instead of guessing.
3. **It tells you when you're ready** to book the real mock, instead of hoping. Two more sessions like week 4, and Mupiwa's mock becomes a true measurement.`,words:[],quiz:{q:"After week 4, every score is 4 or higher. Should the candidate book the real mock now?",options:["Yes, one session at 4+ is enough","No, they need all 5s","No, the rule is 4+ in three sessions in a row, so a couple more first"],answer:2,why:"One good session could be luck. The readiness rule asks for being consistent: three sessions in a row at 4 or above. All 5s isn't required."}},{emoji:"🪤",title:"Traps that waste your practice",body:`1. **Practising silently and calling it a mock.** It trains problem solving, not interview performance. **Why it happens:** it's comfortable. **Fix:** if you're not talking and timed, it's study, not a mock.
2. **Not recording, because watching yourself is awkward.** Everyone hates it. **Fix:** remember that the discomfort is the point, because it shows what the interviewer saw. Watch at 1.5 times speed to make it bearable. 🙈
3. **Scoring from memory.** Memory is kind and forgets silences. **Fix:** score from the recording, with timestamps as evidence.
4. **One overall score.** *"3 out of 5"* can't tell you what to fix. **Fix:** score each dimension separately.
5. **Practising your strengths.** Redoing problems you're good at feels great. **Why it happens:** success is pleasant. **Fix:** let the log choose the weakest dimension as your focus.
6. **Booking the real mock too early.** If it's your first timed, spoken attempt, you waste a scarce session on first-time nerves. **Fix:** wait for consistent scores of 4 or more.
7. **Reusing problems you've seen.** A remembered solution hides weak problem solving. **Fix:** always use fresh problems.
8. **Playing only the interviewee in peer mocks.** **Fix:** take your turn as interviewer too; watching someone else's silences teaches you fast. 👀`,words:[],quiz:{q:"A friend says, 'I don't record my mocks; I remember how they went.' What's the best reply?",options:['"Fair enough, memory is reliable."','"Memory flatters you and forgets silences; the recording shows what an interviewer actually saw."','"Just do fewer mocks then."'],answer:1,why:"Memory keeps the good parts and drops the awkward ones. Without a recording you'll miss exactly the habits that need fixing."}},{emoji:"🎤",title:"How this connects to the real interview",body:`No interviewer will ask *"how did you practise?"* But mock practice is how every **graded** habit gets into your real interviews.

**It maps straight onto real scorecards.** Google's and Meta's coding rubrics score communication, problem solving, coding and verification. Line those up with your mock dimensions:

| Their rubric | Your dimension |
|---|---|
| communication | clarification and communication |
| problem solving | approach |
| coding | correctness |
| verification | testing |

So every week you raise a dimension, you're raising a real score. 📈

**Free resources for volume:**
- **Pramp** for peer mocks,
- **interviewing.io** for anonymous practice with engineers,
- **Google's Interview Warmup** for practising spoken answers.

**When you do the mock with Mupiwa:**
1. Tell him which dimension you've been working on, and ask him to watch that one specifically.
2. Ask him to score you on the **same rubric**, so his measurement slots straight into your log.
3. Afterwards, ask: *"What's the one thing that would most change your hiring decision?"* That question gets you the single most valuable piece of feedback in the fewest words. 🎯

That's how a scarce expert session becomes a precise measurement: you arrive practised, you tell him what to measure, and you record his answer in the same units you've been using all along.`,words:["Interview Warmup"],quiz:{q:"Why ask Mupiwa to score you on the same rubric as your self-mocks?",options:["So the session takes less time","So his scores slot straight into your log and can be compared with your own","Because experts don't have their own opinions"],answer:1,why:"Same dimensions, same scale: his measurement becomes another row in your log, directly comparable to your self-scores, showing whether your own scoring was honest."}},{emoji:"🏁",title:"Recap: practise until it's boring",body:`Here's everything in one place:

- 📏 Build **volume first**, so the real mock **measures** where you are instead of being a first attempt.
- 🔁 **Repetition** makes clarifying, narrating and testing **automatic**, which is what survives interview nerves.
- ⏱️ A realistic **self-mock**: about **45 minutes**, timed, **camera on**, **talking aloud throughout**, a fresh problem, no pausing.
- 👥 **Peer mocks** (like Pramp) add the **unpredictability of another person**; being the interviewer teaches you too.
- 🪞 Review the **recording**, not your memory. Memory flatters you; the recording shows what the interviewer experienced.
- 🔍 Hunt for: **silences over about 30 seconds**, **skipped clarification**, **"done" without a trace**, missing complexity, keystroke narration.
- 📊 Score **separate dimensions** (clarification, communication, approach, correctness, testing), not one feeling.
- 📈 **Log every session**; next week's focus is the **lowest dimension**; book the real mock when every dimension is **consistently 4+** (three in a row).

Next up: the **✅ Check** step. Then go set a 45-minute timer. 🎬`,words:[],quiz:{q:"Which plan best follows this lesson?",options:["Weekly recorded self-mocks, fortnightly peer mocks, score each dimension, log it, focus on the lowest","Read more about interviews until you feel ready, then book Mupiwa","Do one perfect mock and stop"],answer:0,why:"That's the full routine: volume, realistic conditions, honest scoring by dimension, and a log that picks your focus and tells you when you're ready."}}],glossary:[{term:"interview",meaning:"Here: a technical job interview, where an engineer gives you a problem, watches you solve it out loud and grades how you do."},{term:"mock interview",meaning:"A practice interview that copies the real format: a problem, a time limit, and someone (or a camera) watching."},{term:"real mock",meaning:"In this lesson, the mock interview with an experienced engineer such as Mupiwa, treated as a measurement of your level."},{term:"measurement",meaning:"A check that tells you where you stand right now, so you can decide what to work on next."},{term:"clarifying",meaning:"Asking questions about a problem before you start solving it, such as 'can the list be empty?'."},{term:"sorted",meaning:"Arranged in order, usually smallest to biggest or A to Z."},{term:"narrating",meaning:"Saying your reasoning out loud as you work, also called thinking aloud."},{term:"testing",meaning:"Checking that your solution really works, especially on tricky inputs, before saying you're done."},{term:"trace",meaning:"Running your code by hand on an example, writing down the value at each step, to check it works."},{term:"automatic",meaning:"Done without having to decide or think about it, like an experienced driver checking mirrors."},{term:"algorithm",meaning:"A step-by-step recipe for solving a problem."},{term:"self-mock",meaning:"A mock interview you run alone: timed, recorded, and talking aloud as if someone were listening."},{term:"coding round",meaning:"The part of a job interview where you solve a programming problem while being watched."},{term:"phone screen",meaning:"An early, shorter interview, often by video call, used to decide who goes on to the full interviews."},{term:"recording",meaning:"A video of your screen and your voice, made so you can watch your mock afterwards."},{term:"editor",meaning:"The program you type code into, rather like a word processor for code."},{term:"autocomplete",meaning:"A feature that suggests or finishes words and code for you as you type."},{term:"peer mock",meaning:"A mock interview with another candidate, where you take turns being interviewer and interviewee."},{term:"Pramp",meaning:"A free website that pairs you with another candidate for peer mock interviews, swapping roles."},{term:"interviewing.io",meaning:"A website for anonymous practice interviews with working engineers."},{term:"log",meaning:"A running record of every practice session, with its date, problem and scores."},{term:"timestamp",meaning:"The time on a recording when something happened, such as 12:40, written next to a note."},{term:"failure pattern",meaning:"A habit that keeps costing marks, such as long silences or skipping questions."},{term:"edge case",meaning:"An unusual input at the boundary of what's allowed, such as an empty list or a single item."},{term:"verification",meaning:"Checking that your code really works, for example by tracing it and testing edge cases."},{term:"time complexity",meaning:"How the running time of a solution grows as its input gets bigger."},{term:"space complexity",meaning:"How much extra memory a solution needs as its input gets bigger."},{term:"Big-O",meaning:"A short way of writing how work grows with input size, such as O(1) or O(n)."},{term:"O(n)",meaning:"'Linear': the work grows in step with the number of items. Twice the items, twice the work."},{term:"for loop",meaning:"Code that repeats some steps once for each item in a list, written for item in items:"},{term:"rubric",meaning:"A scoring guide that lists what is being judged and what each score means."},{term:"dimension",meaning:"One separate thing being scored, such as clarification or testing."},{term:"trade-off",meaning:"What you give up to gain something else, such as using more memory to run faster."},{term:"brute force",meaning:"The simplest, try-everything way of solving a problem. Often slow, but a good starting point."},{term:"bug",meaning:"A mistake in code that makes it behave differently from what was intended."},{term:"trend",meaning:"A pattern over time, such as a score steadily rising across several weeks."},{term:"focus",meaning:"The one dimension you deliberately practise during a given week, chosen because it scores lowest."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A collection of items kept in order, written in Python with square brackets, like [1, 2, 3]."},{term:"dictionary",meaning:'A set of labelled values, written with curly brackets, like {"clarify": 2}. You look values up by their label.'},{term:"function",meaning:"A named, reusable recipe of instructions. It takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function, as in def weakest_dimension(log):"},{term:"index",meaning:"An item's position number in a list, counting from 0. Negative indexes count back from the end."},{term:"len",meaning:"A Python tool that counts the items in a list: len([4, 1, 7]) is 3."},{term:"min",meaning:"A Python tool that gives back the smallest item; with key= it compares by a chosen value."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"True",meaning:"Python's value for 'yes, this is so'."},{term:"False",meaning:"Python's value for 'no, this is not so'."},{term:">=",meaning:"Python's 'is at least' check: 4 >= 4 is True and 3 >= 4 is False."},{term:"all",meaning:"A Python tool that gives True only if every check inside it is true."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"O(1)",meaning:"'Constant': the amount of work stays the same, however many items there are."},{term:"interval",meaning:"A range from a start to an end, such as 1 to 5."},{term:"merge",meaning:"To combine two or more things into one, such as joining overlapping ranges into a single range."},{term:"sorting",meaning:"Putting items into order. A good method takes about n × log n steps for n items."},{term:"O(n log n)",meaning:"The cost of good sorting: n items times log n, where log n is how many times you can halve n before reaching 1."},{term:"evidence",meaning:"A fact from your notes or recording that backs up a score, such as 'silent from 3:10 to 4:30'."},{term:"Interview Warmup",meaning:"A free Google tool for practising spoken answers to interview questions."}]};export{e as default};
