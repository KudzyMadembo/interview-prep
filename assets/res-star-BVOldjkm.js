const e={id:"res-star",unitId:"resume-star",order:3,title:"STAR with numbers",summary:"Behavioural questions such as 'tell me about a time you disagreed with a teammate' are scored, and they can sink an offer on their own. STAR (Situation, Task, Action, Result) gives your answer a shape: about twenty seconds of context, most of your time on what you personally did, and a result with a number or a clear lesson. Prepare five distinct stories in advance and learn to match each question to the trait it is really testing.",keyPoints:["Behavioural rounds are scored: Meta grades eight named signals, Amazon scores every interview against its Leadership Principles, and Google has rejected strong coders on its behavioural round.","Situation and Task together take about 20 seconds: only the context needed to understand the decision you faced.","Action is the core: say 'I', not 'we', and name the decisions that were yours and why you made them.","Result needs a number (time saved, errors cut, users served, before and after) or, if there is none, what was learned or changed afterwards.","A tight answer leaves time for follow-up questions, which is where interviewers probe depth.","Prepare five stories: a technical challenge, a failure, a disagreement, something you taught yourself, something you shipped.","Pick a story by the trait the question is testing (ownership, conflict handling, learning), and do not reuse one story for every question."],body:"",resources:[{title:"Tech Interview Handbook: Behavioural interview guide",url:"https://www.techinterviewhandbook.org/behavioral-interview/",type:"article",free:!0},{title:"Google Interview Warmup",url:"https://grow.google/certificates/interview-warmup/",type:"tool",free:!0,note:"Practise answering out loud and get a transcript."}],video:{youtubeId:"XOt6wywt4i8",title:"Your Guide to Amazon Interview Success (US)",channel:"Inside Amazon"},check:[{q:"Explain why the Situation and Task parts of a STAR answer should take about twenty seconds, and what goes wrong when they run long.",rubric:["The interviewer is evaluating what you did, so time spent on context is time not spent on your actions and results.","Long setups bury the point and often drift into 'we' language about the team rather than your decisions.","Twenty seconds forces you to pick only the context needed to understand the decision you faced.","A tight opening also leaves room for follow-up questions, which is where interviewers probe depth."]},{q:"Rewrite the Result 'the project was a success' as a strong STAR result, and explain what makes your version better.",rubric:["Attach a number: time saved, error rate reduced, users served, a before/after comparison.","If there is no clean metric, state what was learned or what changed in how the team worked afterwards.","A measurable result lets the interviewer verify impact and signals that you tracked outcomes, not just activity.","Numbers also open the door to follow-ups you can actually answer, which builds credibility."]},{q:"Why prepare five distinct stories in advance, and how would you pick which one to use when a question does not obviously match any of them?",rubric:["Behavioural questions cluster around a few themes (challenge, failure, disagreement, self-learning, delivery), so five stories cover most prompts.","Preparing them lets you focus on the Action detail under pressure instead of searching your memory.","Map the question to the underlying trait the interviewer wants (ownership, conflict handling, learning) and pick the story that best shows that trait.","Avoid reusing one story for every question; interviewers compare notes and want breadth."]}],bites:[{emoji:"🚂",title:"Two friends, one interview",body:`Imagine asking two friends how their job interview went.

Friend one spends four minutes on the train journey, the building, the receptionist and the weather, then shrugs: *"...and it went fine, I think."* You still have no idea what happened. 🙃

Friend two says: *"They asked me to speed up a slow search in their database. I found the cause, fixed it, and it went from eight seconds to under one. They looked impressed."* Same length of chat, ten times the information.

(A **database** is an organised store of information kept on a computer, like a giant searchable filing cabinet. That's all you need to know about it here.)

A tech company's interview day usually has several parts. Some test coding. Others are **behavioural interviews** (also called *the behavioural round*): the interviewer asks about things you have **actually done before**, because how you behaved in the past is the best clue to how you'll behave at work. The questions almost always start *"Tell me about a time when..."*.

These questions reward friend two. They are not small talk: they are scored, and a weak score here can cost you the **job offer** on its own.

**In this lesson you'll learn:**
- a four-part recipe (with a catchy name) that turns a rambling story into a tight two-minute answer,
- how long each part should take, and why,
- why saying "I" beats saying "we",
- how to finish with a number instead of "it went well",
- and how five prepared stories can cover almost any question. 🚀`,words:["database","behavioural interview","job offer"],quiz:{q:"What do behavioural interview questions ask you about?",options:["Brain-teaser puzzles you solve on the spot","Things you have actually done before","Your favourite programming tools"],answer:1,why:`They ask about real past situations ("Tell me about a time when..."), because past behaviour is the best predictor of how you'll act at work. Puzzles belong to other rounds.`}},{emoji:"🏆",title:"This round is scored, for real",explain:{what:"The behavioural round is a formal, graded part of the interview, not a friendly chat.",how:"Interviewers listen for evidence of specific qualities (called signals), write that evidence down, and score it. The scores go into the hiring decision next to your coding scores.",why:"A weak behavioural score can sink an offer on its own, even with perfect coding, so it deserves real preparation, just like coding does."},body:`Many people treat *"tell me about a time..."* as a friendly warm-up. Big mistake. Here's how three famous companies run it:

- **Meta** (the company behind Facebook and Instagram) grades its behavioural round on **eight named signals**. A **signal** is a quality the interviewer is hunting for evidence of; they write down every piece of evidence for or against it. Meta's eight are: motivation, **proactivity** (acting before anyone asks you to), working in unstructured environments (where nobody tells you exactly what to do), perseverance, conflict resolution, empathy, growth and communication. Candidates are expected to show good evidence on nearly all of them. Fail this round and there is no offer.
- **Amazon** scores every interview against its **Leadership Principles**: 16 written company values such as *Customer Obsession*, *Ownership*, *Dive Deep* and *Deliver Results*. Interviewers ask questions designed to test them. Amazon also includes a **Bar Raiser**: a specially trained interviewer from outside the hiring team whose job is to protect the hiring bar (the minimum quality Amazon will accept). Since 2024, Bar Raisers are back on entry-level software engineer interviews.
- **Google** calls its behavioural round **Googleyness and Leadership**. One Google new-graduate guide describes a candidate with *perfect* coding scores who was rejected because their behavioural answers lacked structure and **impact** (the difference your work made, ideally measured with a number).

So you can be a brilliant coder and still lose the offer here. 😬 The good news: this is the easiest round to prepare for, and this lesson shows you how.`,words:["signal","proactivity","Leadership Principles","Bar Raiser","Googleyness and Leadership","impact"],quiz:{q:"A candidate aces every coding question but tells long, vague stories in the behavioural round. What can happen?",options:["They get the job anyway, because only coding counts","The behavioural round is skipped for strong coders","They can be rejected because of the behavioural round alone"],answer:2,why:"The behavioural round is scored separately and can sink an offer by itself. Google has rejected candidates with perfect coding scores for answers that lacked structure and impact."}},{emoji:"⭐",title:"Meet STAR",explain:{what:"STAR is a four-part structure for answering behavioural questions: Situation, Task, Action, Result.",how:"You say the background (Situation), what you personally had to achieve (Task), what you did and why (Action), and what changed (Result), in that order, in about two minutes.",why:"A fixed shape stops you rambling, puts most of your time where the scoring happens (your own actions), and makes your answer easy for the interviewer to follow and write down."},body:`The go-to recipe for behavioural answers is called **STAR**. Each letter is one part of your answer, told in this order:

- **S**ituation: the **context**, meaning the background facts someone needs to follow the story. Where, when, what was going on.
- **T**ask: *your* specific goal or responsibility. What did *you* have to achieve?
- **A**ction: what *you* did, step by step, and why.
- **R**esult: what changed because of it, with a number or a clear lesson.

Think of a good film trailer: a two-second shot to show where we are, then lots of action, then the big payoff. Nobody makes a trailer that is 90% shots of the scenery. 🎬

A good STAR answer lasts about **two minutes**. Here's roughly how the time splits:

| Part | What it contains | Roughly how long |
|---|---|---|
| Situation | where, when, what was going on: 1-2 sentences | together about 20 seconds |
| Task | your specific goal: 1 sentence | (included above) |
| Action | what **you** did, step by step, and why | about 60 to 80 seconds |
| Result | what changed, with a number or a lesson | about 15 to 20 seconds |

Check the sum: 20 + 80 + 20 = 120 seconds, which is two minutes. Notice where the time goes: the **Action** gets more than half of it. That's on purpose, and the next few steps of this lesson explain why.`,words:["STAR","context"],quiz:{q:"In a two-minute STAR answer, which part should get the most time?",options:["Situation","Result","Action"],answer:2,why:"Action gets about 60 to 80 seconds, more than half the answer, because it's where you show what you did. Situation is tempting because it feels necessary, but together with Task it should take only about 20 seconds."}},{emoji:"⏱️",title:"Twenty seconds of scene-setting",explain:{what:"The rule that Situation and Task together take only about 20 seconds: two or three sentences.",how:"Ask 'what does the listener need to know for my decision to make sense?' Keep just what the project was, what went wrong or was needed, and what you were responsible for. Cut everything else.",why:"The interviewer scores your actions, not the background. Long setups waste that time, bury the point and drift into 'we' language about the team instead of your own decisions."},body:`Here's the rule: **Situation and Task together take about 20 seconds.** That's two or three sentences. Why so strict?

**1. The interviewer is scoring what *you* did.** Every second spent on background is a second *not* spent on your actions and results, which is where the marks are.

**2. Long setups bury the point.** By the time you finally reach your action, the interviewer has half-forgotten what the question was.

**3. Long setups drift into "we".** Describing the team, the project and the company naturally pulls you into talking about everyone, and you never get round to your own decisions.

Twenty seconds forces you to choose **only the context needed to understand the decision you faced**. Ask yourself: *what does the listener need to know for my action to make sense?* Usually just three things:

1. what the project was,
2. what went wrong or what was needed,
3. what *you* were responsible for.

Compare:

> ❌ *"So this was in my second year, and our university runs this programme where you join a team, and there were five of us, and we met every Tuesday, and the lecturer was really strict about..."* (25 seconds and we haven't reached the problem)

> ✅ *"In a second-year team project, we built a booking website for a local gym. I owned the payment page, and a week before launch about one payment in ten was failing."* (8 seconds, and we know exactly what's at stake)

Everything you cut can still come out later if the interviewer asks for it.`,words:[],quiz:{q:"Which is the BEST reason to keep your Situation short?",options:["Time spent on background is time not spent on your own actions and results, which is what gets scored","Interviewers dislike hearing about universities","Short sentences always sound more impressive"],answer:0,why:"The scoring happens on what you did. Background is only there to make your decision understandable; beyond that, it eats the time your actions need. It isn't about universities being boring or about sentence length."}},{emoji:"🎾",title:"Leave room for the follow-ups",explain:{what:"A follow-up question is one the interviewer asks after your answer to dig deeper, such as 'why that approach?'.",how:"A tight two-minute answer leaves the rest of the time free. The interviewer uses it to ask follow-ups, and you show depth in how you answer them.",why:"Follow-ups are where interviewers check your story is real and how deeply you understand it. A five-minute monologue leaves no time for them, so you lose your best chance to shine."},body:`A behavioural answer isn't a speech. It's more like a tennis rally: you serve your two-minute story, and the interviewer hits back with **follow-up questions**, questions asked after your answer to dig deeper:

- *"Why did you choose that approach?"*
- *"What did your teammate think?"*
- *"How did you measure that?"*
- *"What would you do differently?"*
- *"What was the hardest part for you personally?"*

Follow-ups are where interviewers test **depth**: how well you really understand what happened and why. Anyone can memorise a nice story. Only someone who truly did the work can answer *"why that approach and not the obvious one?"* calmly and in detail.

Now the maths. Amazon's own preparation guidance describes **two or three** past-experience questions per interview. Suppose the behavioural part of an interview has about 15 minutes:

| Your answer length | Answers that fit in 15 minutes | Time left for follow-ups |
|---|---|---|
| 2 minutes each | 3 answers = 6 minutes | about 9 minutes 😎 |
| 5 minutes each | 3 answers = 15 minutes | none 😬 |

With five-minute answers, the interviewer never gets to probe. You've lost the chance to show depth, and some interviewers will simply cut you off mid-story.

So a tight opening has a hidden bonus: **it leaves room for follow-up questions, which is where interviewers probe depth.** Short isn't just polite. It's strategic. 🧠`,words:["follow-up question","depth"],quiz:{q:"You have 15 minutes for three behavioural questions. If each answer takes 5 minutes, how much time is left for follow-ups?",options:["About 9 minutes","None","About 5 minutes"],answer:1,why:"3 answers × 5 minutes = 15 minutes, which is everything. With 2-minute answers you'd use 6 minutes and leave about 9 for follow-ups, where interviewers probe depth."}},{emoji:"🙋",title:'Say "I", not "we"',explain:{what:"The rule that the Action describes your own decisions using 'I', not the team's using 'we'.",how:"Credit others once in passing ('my teammate handled X, so I focused on Y'), then describe each step you took with 'I' and say why you took it.",why:"The interviewer is deciding whether to hire you, not your team. 'We decided' hides your contribution; 'I proposed..., because...' shows your judgement. It's accurate, not boastful."},body:`The **Action** is the heart of the answer. And the interviewer has one burning question: *which decisions were **yours**?*

Compare these two:

> ❌ *"We decided to rewrite the payment page."*

> ✅ *"I proposed rewriting the payment page, because the old one sent the same request twice when people double-clicked."*

The first tells the interviewer nothing about you. Did you suggest it? Argue against it? Make the tea while others decided? 🫖 The second shows your idea *and* your thinking.

**Why do people say "we" so much?** It's a natural habit, especially if you were raised to be modest about teamwork, and team projects really are shared. But think about who's being hired: you, not your team. Saying "I" isn't boastful. It's **accurate**: it tells the interviewer which part was yours.

**How to stay generous *and* clear:** credit the team once, in passing, then switch to "I":

> *"My teammate handled the design, so I focused on the payment logic. I first..."*

That one sentence shows you're a good teammate, and everything after it is clearly about you.

A quick self-test while practising: record yourself answering, then count the "we"s in the Action part. If there are more "we"s than "I"s, the interviewer can't see you in your own story. 🔍`,words:[],quiz:{q:"Which Action sentence tells the interviewer the most about the candidate?",options:['"We rewrote the page and it worked."','"The team was great and everyone helped."','"I proposed rewriting the page, because it sent payments twice on a double-click."'],answer:2,why:`It names a decision that was the candidate's own and the reason for it. The "we" sentence might be true, but it hides who did what, so the interviewer can't score it.`}},{emoji:"🤔",title:'Every action needs a "because"',explain:{what:"Good Actions give the reason for each decision, not just the decision itself.",how:"After each step, add 'because...': 'I tested on a copy of the data, because a mistake on the real data would affect customers.'",why:"The reason reveals your judgement, which is what the interviewer is trying to predict. Without it, the step could have been luck or someone else's instruction."},body:`"I" tells the interviewer *what* you did. **"Because"** tells them *how you think*, and that's the real prize.

> ❌ *"I added logging to the payment step."*

> ✅ *"I added logging around the payment step first, **because** I suspected the failures were timeouts rather than bad data."*

Two words to unpack:
- **Logging** means making a program write notes about what it's doing (a "log", like a ship's log) so you can read afterwards what happened and when.
- A **timeout** is when a program waits for a reply, gives up after a set time limit, and reports a failure.

The second version shows **judgement**: the ability to choose sensibly between options. The candidate had a theory (timeouts), and picked a first step that would test it. That's exactly the kind of thinking a company wants to predict.

**Why does the reason matter so much?** Without it, the interviewer can't tell whether you chose the step yourself, followed someone's instruction, or got lucky. With it, they can see your thinking and even agree or disagree with it in a follow-up, which is a great conversation to have.

**How to do it:** after each step in your Action, quickly ask yourself *"why did I do that?"* and add the answer:

| Step | + because |
|---|---|
| I timed each part of the job | because I didn't know which part was slow |
| I tested on a copy of the data | because a mistake on the real data would affect customers |
| I asked the user to show me the error | because the written bug report was vague |

(A **bug** is a mistake in a program that makes it behave wrongly. A bug report is someone's written description of one.)`,words:["logging","timeout","judgement","bug"],quiz:{q:'Why is "I added logging because I suspected timeouts" stronger than "I added logging"?',options:["It's longer, and longer answers score higher","It shows the reasoning behind the choice, so the interviewer can see your judgement","It uses a technical word"],answer:1,why:`The "because" shows a theory and a sensible way to test it. Length alone doesn't score, and jargon without reasoning shows nothing about how you think.`}},{emoji:"📏",title:"Results need a number",explain:{what:"A strong Result is measurable: a number such as time saved, errors cut, users served, or a before-and-after comparison.",how:"Ask 'success by what measure?', find how things were before and after your work, and say both numbers plainly: 'from two days to 20 minutes'.",why:"A number lets the interviewer verify your impact, shows you tracked outcomes rather than just activity, and invites follow-ups you can answer, which builds credibility."},body:`The most common weak ending in the world: ***"...and the project was a success."*** 😴

What does the interviewer write down? Nothing. They can't check it, and they won't remember it.

A strong **Result** is measurable. It contains a **metric**: a number that measures something, like minutes saved or errors per week. The four classic kinds:

| Kind | Example |
|---|---|
| time saved | "the weekly report went from two days to 20 minutes" |
| errors reduced | "failed uploads dropped from about 30 a week to 2" |
| users served | "120 students used it in the first month" |
| before-and-after | "the page went from taking 8 seconds to appear to under 1" |

A **before-and-after** comparison gives two numbers: how things were *before* your work and how they were *after*. It's the clearest kind, because the difference *is* your impact.

**Why does a number help so much? Three reasons:**

1. **It lets the interviewer verify impact.** "From two days to 20 minutes" is a fact they can picture and judge.
2. **It signals you tracked outcomes, not just activity.** **Activity** is what you did ("I wrote lots of code"). An **outcome** is what changed in the world because of it ("the report now takes 20 minutes"). Companies value people who check whether their work actually made a difference.
3. **It opens the door to follow-ups you can actually answer.** *"How did you measure that?"* *"Two days to 20 minutes, which part was slowest?"* Answering these well builds **credibility**: the interviewer's belief that your story is true and that you really did it.

Numbers are like receipts. 🧾 Anyone can say they bought something; the receipt proves it.`,words:["metric","before-and-after","outcome","credibility"],quiz:{q:"Which Result is strongest?",options:['"Failed uploads dropped from about 30 a week to 2."','"The project was a big success."','"I worked really hard on uploads for weeks."'],answer:0,why:'It gives a before-and-after outcome the interviewer can verify. "I worked really hard" is tempting but it only describes activity, not what changed.'}},{emoji:"🛠️",title:'Rewrite "the project was a success"',explain:{what:"A recipe for turning a vague Result into a strong one, plus a fallback for when no number exists.",how:"1) Ask success by what measure; 2) find the before and after; 3) add a correctness or adoption fact; 4) if no number exists, say what you learned or what changed in how the team worked afterwards.",why:"A number, or a concrete lesson or change, can be checked and remembered. 'A success' can't, so it earns nothing on the scoresheet."},body:`Let's turn the weak result into a strong one with a four-step recipe. Our example: a student tool that finds suppliers owned by the same parent company.

1. **Ask: success by what measure?** Faster? More accurate? More people using it? Less manual work? → *It got faster, and its answers were correct.*
2. **Find the before and after.** → *A run took about 40 minutes before, under 2 minutes after.*
3. **Add a correctness or adoption fact if you have one.** **Adoption** means people actually starting to use something. → *All 50 supplier pairs the customer had checked by hand matched.*
4. **If no number exists, say what was learned or what changed afterwards.**

Result: ***"The run went from about 40 minutes to under two, and all 50 hand-checked pairs matched."*** 💥

**What if there's honestly no number?** That's common for student projects, and for failure stories. Then state **what you learned** or **what changed in how the team worked** afterwards. That's still concrete:

> *"Since then I write a test for the edge case before fixing any bug."*

> *"The team adopted my checklist for every release."*

Two terms there: an **edge case** is an unusual input at the extreme end of what's possible (an empty form, a name with an apostrophe, a date of 29 February) that is easy to forget. A **release** is a moment when a new version of a piece of software is handed to its users.

Why do these count? Because they're **checkable and specific**: a real habit or a real change, not a feeling. *"It was a success"* is neither.

⚠️ One rule: never invent numbers. If you only know the time saved, use just that.`,words:["adoption","edge case","release"],quiz:{q:"Your failure story has no clean number at the end. What's the best Result?",options:['"It all worked out in the end."',"Make up a realistic percentage",'"Since then I write a test for the edge case before fixing any bug."'],answer:2,why:"When there's no honest number, a concrete lesson or change in how you work is the right Result. Inventing a number is tempting but dishonest, and it falls apart the moment a follow-up asks how you measured it."}},{emoji:"📚",title:"Five stories cover most questions",explain:{what:"A story bank: five prepared stories, one for each theme that behavioural questions cluster around.",how:"Prepare one strong story each for a technical challenge, a failure, a disagreement, something you taught yourself and something you shipped. Note each one's STAR beats and numbers on a card.",why:"Questions vary in wording but keep returning to the same few themes, so five well-prepared stories cover most of what you'll be asked."},body:`Behavioural questions come in a thousand wordings, but they **cluster** around a few themes, like songs that are all secretly the same four chords. 🎸 Prepare one strong story for each of these five themes and you can answer most questions:

1. **A technical challenge**: a hard problem you solved.
2. **A failure or mistake**: something that went wrong, what you did about it, what you learned.
3. **A disagreement or conflict**: with a teammate, manager or user, and how you resolved it.
4. **Something you taught yourself**: a tool, language or idea you learned quickly because you needed it.
5. **Something you shipped**: to **ship** something means to finish it and deliver it to real users. Ideally this one had a deadline.

This set of prepared stories is your **story bank**: stories you can adapt to many different questions, like money in the bank you can spend in different shops.

**How to build it:** for each story, write a little card:

\`\`\`text
STORY: slow supplier report      THEME: technical challenge
S: final-year team project, tool for a supplier company
T: I owned the searches; main one took ~40 min per run
A: timed each step -> found the slow search -> changed how
   data was stored -> tested on a copy -> checked 50 known pairs
R: 40 min -> under 2 min; 50/50 pairs correct; lesson: measure first
TRAITS: problem solving, ownership, impact
\`\`\`

Notice it's **bullet points, not a script**: the beats (the key moments, in order) and the numbers. That's all you need to remember.

Where do stories come from? University projects, part-time jobs, clubs and societies, volunteering, personal projects. A story doesn't need to be grand. It needs a clear decision by you and a clear result.`,words:["ship","story bank"],quiz:{q:"Which is NOT one of the five themes to prepare a story for?",options:["A failure or mistake","Your favourite film","A disagreement or conflict"],answer:1,why:"The five themes are a technical challenge, a failure, a disagreement, something self-taught and something shipped. Your favourite film might be a fun chat, but it isn't evidence of how you work."}},{emoji:"🧯",title:"Why prepare before the day?",explain:{what:"Preparing your stories before the interview, so you don't have to find them under pressure.",how:"You write and rehearse each story's beats and numbers in advance. On the day you just recognise the theme, pick the story, and put your attention on telling it.",why:"Searching your memory under pressure eats your attention. With stories ready, you can focus on the Action detail, which is where the scoring happens."},body:`Picture a fire drill. 🚒 Nobody practises walking to the exit because walking is hard. They practise because in a real emergency your brain is busy panicking, and a rehearsed route frees it up.

Interviews work the same way. When the interviewer says *"Tell me about a time you disagreed with someone,"* an unprepared candidate's brain does two hard jobs at once:

1. **Search:** flick through years of memories looking for a suitable story, under pressure, with someone watching.
2. **Tell:** structure it, remember the details, pick the numbers, say "I" not "we".

Searching uses almost all of your attention, so the telling suffers. The result: a vague Situation, a rushed Action, and *"it went well"* at the end.

**With a story bank, step 1 is already done.** You recognise the theme, pick the card, and spend all your attention on step 2, especially on **telling the Action in detail**: your decisions and the reasons for them. That's where the scoring happens, so that's where you want your brain power.

Preparing also means you'll have **checked your numbers** calmly beforehand (*was it 40 minutes or 30?*), rather than guessing out loud.

**How to practise:**
- Say each story aloud, timed. Aim for about two minutes.
- Record one, listen back, count your "we"s.
- Ask a friend to fire follow-ups at you: *"Why?"* *"What would you change?"*

One warning: memorise the **beats and the numbers, not the sentences**. A word-for-word script sounds robotic, and it shatters the moment a follow-up takes you off-script. 🤖`,words:[],quiz:{q:"What's the main benefit of preparing stories in advance?",options:["You can recite them word for word","You don't waste attention searching your memory, so you can focus on telling the Action in detail","You never have to answer follow-up questions"],answer:1,why:"Preparation removes the memory search, freeing your attention for the detail that's scored. Reciting word for word is a trap: it sounds robotic and breaks under follow-ups."}},{emoji:"🎯",title:"Match the question to the trait",explain:{what:"A way to choose a story when a question doesn't obviously match any of your prepared ones.",how:"Work out which trait the question is really testing (ownership, conflict handling, learning...), pick the story that best shows that trait, and emphasise the part of it that does.",why:"Interviewers score traits, not topics. Matching on the trait lets five stories answer dozens of differently worded questions, and keeps your answer on target."},body:`Real questions rarely match your story labels. *"Tell me about a time you went beyond your role"* isn't one of the five themes. Now what?

**Step 1: find the trait.** A **trait** is a quality of how you work, such as curiosity, persistence or taking responsibility. Behind every behavioural question is a trait the interviewer wants evidence of. Ask yourself: *what are they really trying to find out about me?*

**Step 2: pick the story that best shows that trait.**

| Question | Trait being tested | Story that shows it |
|---|---|---|
| "A time you went beyond your role" | **ownership**, proactivity | the shipped project where you also fixed the broken launch step nobody owned |
| "A time you received critical feedback" | growth, learning | the failure story, focusing on how you changed |
| "A time you worked with little direction" | working in **ambiguity** | the self-taught story |
| "A time you had to persuade someone" | conflict handling, communication | the disagreement story |

Two words from the table:
- **Ownership** means treating a problem as yours to solve, even when it isn't officially your job. (Amazon has a Leadership Principle with exactly this name.)
- **Ambiguity** means a situation that's unclear: the goal is fuzzy, or nobody has told you how to do it.

**Step 3: tell it with that trait in the spotlight.** The same story can show different traits depending on what you emphasise. Your slow-report story can show *ownership* (you took on the problem) or *learning* (you had to learn something new fast to fix it). Lean on the part that answers the question.

This is why the source of the question matters too: Amazon's questions map to its Leadership Principles, Meta's to its eight signals. If you know a company's list, you know the traits they'll test. 🗺️`,words:["trait","ownership","ambiguity"],quiz:{q:'"Tell me about a time you received critical feedback." Which trait is this mostly testing?',options:["Growth and learning: how you changed afterwards","How fast you can code","Whether you have ever been wrong"],answer:0,why:"Feedback questions test growth: did you listen, change and improve? Admitting you were wrong is part of it, but the scored part is what you did next."}},{emoji:"🔁",title:"Don't play the same song four times",explain:{what:"The rule not to tell the same story to every interviewer in one set of interviews.",how:"Use a different story for each question. If you must reuse one, tell a different part of it with a different emphasis, and keep a quick note of which story went to which interviewer.",why:"Interviewers in the same loop often compare notes. Hearing one story four times suggests you only have one experience; they want breadth."},body:`Picture a band that plays its one hit four times in a row. The first time is great. By the fourth, the audience is checking their phones. 🎵

The same happens with stories. An **interview loop** is the full set of interviews a company gives you for one job, often four or five back to back, each with a different interviewer. And here's the catch: **interviewers in the same loop often compare notes afterwards.** They meet, share what they heard, and decide together.

If all four of them heard your slow-report story, what do they conclude? *"This person has had exactly one interesting experience."* Even if it's a brilliant story, it suggests a lack of **breadth**: a wide range of different experiences.

**Rule: don't reuse one story for every question.** That's the whole reason you prepared five.

**What if you really must reuse a story?** Sometimes a question fits only one story. Then tell a **different part of it with a different emphasis**:

| Interviewer | Question | Part of the slow-report story |
|---|---|---|
| 1 | "A hard technical problem" | finding and fixing the slow search |
| 3 | "Learning something quickly" | how you learned to read the search's step-by-step plan in two days |

Same project, two genuinely different stories. That shows depth without looking repetitive.

**How to keep track on the day:** jot down which story you used with which interviewer between rounds. A tiny list on a notepad saves you from accidentally playing your greatest hit twice. ✍️`,words:["interview loop","breadth"],quiz:{q:"Why is telling the same story to all four interviewers risky?",options:["They compare notes and it suggests you have only one experience worth telling","Stories expire after one use","It's against interview rules"],answer:0,why:"There's no formal rule against it, but interviewers often meet afterwards and share what they heard. Four copies of one story looks like a lack of breadth."}},{emoji:"🐍",title:"A tiny story picker in Python",explain:{what:"A short Python program that picks an unused story matching the trait a question tests.",how:"Each story is stored with the set of traits it shows. The function checks the stories in order and returns the first one that has the trait and hasn't been used yet, marking it as used.",why:"Writing the rule as code makes it exact: match on the trait, never repeat, and notice when nothing fits (a gap in your bank)."},body:'Here\'s a fun way to see the picking rule clearly: as a tiny program. **Code** is a set of instructions for a computer, written in a **programming language**, a set of words and rules the computer understands. We\'ll use **Python**, which reads almost like English.\n\n```python\nstories = {\n    "slow-report": {"challenge", "ownership", "impact"},\n    "missed-edge-case": {"failure", "growth", "learning"},\n    "design-disagreement": {"conflict", "communication", "persuasion"},\n    "learned-neo4j": {"learning", "ambiguity", "curiosity"},\n    "booking-app-launch": {"shipped", "ownership", "deadline"},\n}\n\ndef pick_story(trait, used):\n    for name, traits in stories.items():\n        if trait in traits and name not in used:\n            used.add(name)\n            return name\n    return None\n```\n\nLine by line:\n- Text in quotes, like `"slow-report"`, is a **string**: the way code stores a piece of text.\n- `stories = { ... }` makes a **dictionary** and names it `stories`. A dictionary is a lookup table of pairs: each **key** (here, a story\'s short name) is linked to a **value** (here, the traits that story shows). Like a real dictionary: word → meaning.\n- Each value in curly brackets, like `{"challenge", "ownership", "impact"}`, is a **set**: a bag of items with no repeats, where asking "is this in the bag?" is quick.\n- `def pick_story(trait, used):` creates a **function**: a named, reusable recipe. `def` is the Python word that starts one. It takes two inputs: the trait a question tests, and `used`, the set of stories already told.\n- `for name, traits in stories.items():` is a **for loop**: it repeats the indented lines once for each story, in order, giving us its name and its traits.\n- `if trait in traits and name not in used:` asks two things: does this story show the trait, *and* have we not told it yet? `in` means "is it inside?"\n- If both are true, `used.add(name)` marks it as told, and `return name` hands the name back and stops. **`return`** means "give this answer back and finish".\n- If no story fits, `return None` hands back **`None`**, Python\'s word for "nothing". That tells you there\'s a gap in your story bank. 🕳️',words:["code","programming language","Python","string","dictionary","key","value","set","function","def","for loop","return","None"],quiz:{q:"What does `pick_story` return when no unused story has the trait?",options:["The first story in the list","`None`, meaning nothing fits","A random story"],answer:1,why:"The loop finds no match, so the function reaches `return None`. That's the program telling you your story bank has a gap for that trait."}},{emoji:"🧾",title:"Trace the picker, step by step",explain:{what:"A by-hand run of the story picker on three questions from one interview loop.",how:"For each question we check the stories in order, skip any that lack the trait or are already used, pick the first that fits, and add it to the used set.",why:"Tracing shows the two rules working together: the second 'ownership' question gets a different story, which is exactly the breadth rule."},body:`Let's **trace** the program: follow it by hand, one step at a time, writing down what it does. Here are the last lines, which ask three questions in one interview loop:

\`\`\`python
used = set()
for trait in ["ownership", "learning", "ownership"]:
    print(trait, "->", pick_story(trait, used))
\`\`\`

- \`used = set()\` starts with an empty set: no stories told yet.
- The \`for\` loop goes through three question traits: ownership, learning, ownership again. The square brackets make a **list**: items kept in order.
- **\`print\`** shows something on the screen. Here it shows the trait, an arrow, and the chosen story.

Now the trace. Stories are always checked in the same order: slow-report, missed-edge-case, design-disagreement, learned-neo4j, booking-app-launch.

| Question trait | Stories checked, in order | Picked | \`used\` afterwards |
|---|---|---|---|
| ownership | slow-report: has ownership, not used ✅ | slow-report | {slow-report} |
| learning | slow-report: no learning ❌; missed-edge-case: has learning, not used ✅ | missed-edge-case | {slow-report, missed-edge-case} |
| ownership | slow-report: already used ❌; missed-edge-case: no ownership ❌; design-disagreement: no ❌; learned-neo4j: no ❌; booking-app-launch: has ownership, not used ✅ | booking-app-launch | all three |

What appears on screen:

\`\`\`text
ownership -> slow-report
learning -> missed-edge-case
ownership -> booking-app-launch
\`\`\`

Look at the third row. 👀 The *second* ownership question gets a **different** story, even though slow-report matches too. That's the breadth rule from the last bite, written as code: match the trait, and never tell the same story twice in one loop.`,words:["trace","list","print"],quiz:{q:'If a FOURTH question tested "ownership", what would `pick_story` return?',options:["`None`","slow-report","booking-app-launch"],answer:0,why:"Both stories with ownership (slow-report and booking-app-launch) are already in `used`, so nothing fits and it returns `None`. That's your cue to add another ownership story to the bank, or reuse one with a different emphasis."}},{emoji:"🥴",title:"Worked example: the rambling answer",explain:{what:"A sample weak answer to 'tell me about a difficult technical problem', marked the way an interviewer would mark it.",how:"We read it, then check it against STAR: how much is Situation, who is 'we', how much of the problem is described, and whether the Result can be checked.",why:"Seeing the typical mistakes all at once makes them easy to spot in your own answers: long setup, 'we', a skipped Action and a vague Result."},body:`Time to see STAR in action. The question:

> ***"Tell me about a time you solved a difficult technical problem."***

Here's a **weak answer**, about three and a half minutes when spoken:

> *"So this was in my final year, we had this group project, there were four of us, and the professor wanted us to build a data pipeline for a local business, they were a supplier company and they had lots of spreadsheets, and we spent the first few weeks just understanding the data, and there were lots of meetings, and eventually we decided to use a graph database, and we built it, and there were some performance issues but we fixed them, and in the end the project was a success and the client was happy."*

Two terms in there:
- A **data pipeline** is a chain of steps that automatically collects data, cleans it up and moves it somewhere useful, like a factory conveyor belt for information.
- A **graph database** is a database that stores things (like suppliers and companies) and the links between them (like "is owned by"), so it's quick to follow connections.

And a **client** is the customer a piece of work is done for.

**Now let's mark it, like an interviewer would:** 📝

| Problem | Evidence |
|---|---|
| Over half of it is Situation | train-of-thought background: final year, four people, spreadsheets, meetings |
| "We" throughout | the interviewer can't tell what *this* candidate did |
| The actual difficult problem gets one clause | "some performance issues but we fixed them" |
| The Result can't be verified | "a success", "the client was happy" |

The painful part: there's probably a **great** story hidden in here. The "performance issues" were the interesting part, and they got eight words. Let's dig the story out in the next bite. ⛏️`,words:["data pipeline","graph database","client"],quiz:{q:"What's the biggest problem with the weak answer's Action?",options:["It's too technical",'The actual problem and fix get one vague clause, all in "we"',"It mentions a database"],answer:1,why:`The scored part, what the candidate did and why, is squeezed into "some performance issues but we fixed them". Technical words aren't the problem; missing decisions are.`}},{emoji:"🌟",title:"Worked example: the STAR version",explain:{what:"The same story rebuilt as Situation, Task and Action, with commentary on why each part works.",how:"Situation and Task give only the needed context plus the problem's number. The Action lists the candidate's own steps, each with its reason: measure, find the cause, fix it, check it.",why:"Every sentence now gives the interviewer something to score: a clear decision by this person and the thinking behind it."},body:`The same story, rebuilt. Read each part, then the commentary in *italics*.

> **Situation:** *"In a final-year group project, four of us built a tool for a supplier company to find suppliers owned by the same parent firm."*
>
> **Task:** *"I owned the graph searches, and two weeks before the deadline the main search was taking about 40 minutes per run, which made the nightly report impossible."*

*Two sentences, about 20 seconds. Only the context needed: what the project was, what this candidate owned, and the specific problem, with a number (40 minutes).*

> **Action:** *"I first timed each step and found almost all the time was in one search matching suppliers by company name. I looked at the query plan and saw it was comparing every supplier with every other supplier, so the work grew with the square of the number of suppliers. I changed the approach: I cleaned the names once when the data was loaded in, stored the parent company as its own node, and linked suppliers to it, so the search only had to follow links instead of comparing every pair. I tested it on a copy of the data and checked the matches against 50 pairs the client had confirmed by hand before switching over."*

New words: a **query** is a question you send to a database, like *"which suppliers share a parent?"*. A **query plan** is the database's step-by-step description of how it will answer that question, which you can read to find slow steps. A **node** is one item stored in a graph database, such as one company.

Why does "grows with the square" hurt? With 1,000 suppliers, every-pair comparing means about 1,000 × 1,000 = 1 million checks. Double to 2,000 suppliers and it's about 4 million. 😱

*About 60-70 seconds. Every sentence starts with "I" and pairs a decision with its reason: measure first, find the cause, change how the data is stored, verify against known answers. This is what the interviewer writes down.*`,words:["query","query plan","node"],quiz:{q:"Why did the candidate time each step BEFORE changing anything?",options:["To find which step was actually slow, instead of guessing","Because timing is required by databases","To make the answer longer"],answer:0,why:"Measuring first shows judgement: fix the real cause, not a guessed one. In the Result we'll see their first guess had been the wrong step."}},{emoji:"🎉",title:"Worked example: the Result",explain:{what:"The Result of the STAR worked example, and a side-by-side comparison with the weak answer.",how:"The Result gives a before-and-after number, a correctness check and a one-line lesson, in about 20 seconds.",why:"It turns a vague 'success' into facts the interviewer can verify and ask about, which builds credibility through the follow-ups."},body:`And the finish:

> **Result:** *"The run went from about 40 minutes to under two, the nightly report worked for the rest of the project, and all 50 hand-checked pairs matched. What I took from it is to measure before speeding things up; my first guess had been the wrong step."*

*About 20 seconds. It has:*
- *a before-and-after number (40 minutes → under 2), which is a 20-times speed-up,*
- *a correctness check (50 of 50 matched), so the speed didn't come at the cost of wrong answers,*
- *a short lesson, which shows growth.*

**Now count the whole answer:**

| Part | Weak version | STAR version |
|---|---|---|
| Situation + Task | about 2 minutes | about 20 seconds |
| Action | one vague clause | about 60-70 seconds, all "I" + "because" |
| Result | "a success" | 40 → 2 minutes, 50/50 correct, a lesson |
| Total | about 3.5 minutes | about 2 minutes |

Shorter **and** far more informative. 🤯

**And the follow-ups are now easy.** The interviewer might ask *"How did you read the query plan?"* or *"Why make the parent company its own node?"*. The candidate can answer both, because they really did it. Each good answer adds credibility. Compare the weak version: *"What were the performance issues?"* would have left them scrambling.

**The pattern to copy:**

\`\`\`text
S: one sentence of where/what
T: one sentence of what I owned + the problem, with a number
A: "What I did was..." 3-5 decisions, each with "because"
R: "The result was..." before -> after, a check, a lesson
\`\`\``,words:[],quiz:{q:"The run went from 40 minutes to 2 minutes. How many times faster is that?",options:["2 times","38 times","20 times"],answer:2,why:"40 ÷ 2 = 20, so it's 20 times faster. 38 is the number of minutes saved (40 − 2), not how many times faster."}},{emoji:"🪤",title:"Traps that sink good stories",body:`Everyone falls into at least one of these. Here's why each happens and how to dodge it:

1. **The long Situation.** *Why it happens:* context feels necessary for the story to make sense. *Fix:* cut to two sentences. The interviewer will ask if they need more.
2. **"We" throughout.** *Why:* it feels modest and natural, especially in team projects. *Fix:* credit the team once, then switch to "I" for your decisions.
3. **Actions without reasons.** *Why:* the reason feels obvious to you, because you were there. *Fix:* add "because..." after every step. "I tested on a copy" is weaker than "I tested on a copy, because a mistake on the real data would hit customers."
4. **Vague results.** *Why:* nobody measured at the time, or it feels awkward to brag. *Fix:* find a number, or state the lesson or the change in how you work.
5. **Failure stories with no failure.** *Why:* admitting a real mistake feels risky. Answering *"a time you failed"* with a disguised success (*"I just worked too hard"*) looks evasive. *Fix:* choose a real mistake with a real lesson. Interviewers are scoring growth, and you can't grow from a fake failure.
6. **One story for everything.** *Why:* you have a favourite. *Fix:* interviewers compare notes, so use different stories, or different parts of one.
7. **Memorising word for word.** *Why:* it feels safe. *Fix:* recited answers sound robotic and fall apart under follow-ups. Memorise the beats and the numbers, not the sentences.
8. **Inventing numbers.** *Why:* you know numbers help. *Fix:* only use numbers you can explain. *"How did you measure that?"* is a very common follow-up. 🧐`,words:[],quiz:{q:`Asked "Tell me about a time you failed", a candidate says "I'm a perfectionist and work too hard." What's the problem?`,options:["It's a disguised success, so it looks evasive and shows no growth","It's too short","Nothing, it's a safe answer"],answer:0,why:"Interviewers want a real mistake and what you learned. A fake failure dodges the question, and it's so common that interviewers recognise it instantly."}},{emoji:"🎤",title:"How this plays out on the day",body:`**Behavioural questions appear in every interview loop**, at tech companies and elsewhere:

- **Amazon:** its own preparation guidance describes two or three past-experience questions per interview, scored with STAR against the Leadership Principles, plus a Bar Raiser on entry-level interviews.
- **Meta:** the behavioural round grades eight signals, and candidates are expected to show positive evidence on nearly all of them.
- **Google:** the Googleyness and Leadership round is scored, and it rewards structure and impact.
- **Large non-tech employers** (banks, retailers, consultancies) often use a **recorded video interview**: you answer fixed questions to a camera, with a time limit, and someone watches it later. STAR matters even *more* here, because nobody can ask you to clarify. Your structure has to do all the work. 📹

**What to say, out loud, as a template:**
> *"In [one sentence of situation], I was responsible for [task]. **What I did was** [steps, each with because]. **The result was** [before → after, or a lesson]."*

Those two signposts, *"What I did was..."* and *"The result was..."*, help the interviewer write their notes. They literally know which box on the scoresheet you're filling.

**Follow-ups to expect** (prepare an answer for each of your five stories):
- *"What would you do differently?"*
- *"What did your teammate think?"*
- *"How did you measure that?"*
- *"What was the hardest part for you personally?"*

A tight STAR answer leaves time for these, and they're where interviewers test depth. 💪`,words:["recorded video interview"],quiz:{q:"Why does STAR matter even more in a recorded video interview?",options:["The video is shorter","Nobody can ask you to clarify, so your structure must carry the whole answer","Recorded interviews don't score results"],answer:1,why:"In a live interview a confused interviewer can ask a follow-up. On a recording they can't, so a clear Situation-Task-Action-Result shape is your only guide for the listener."}},{emoji:"🏁",title:"Recap: STAR with numbers",body:`Look at what you can now do:

- 🏆 **Behavioural rounds are scored** (Meta's eight signals, Amazon's Leadership Principles, Google's Googleyness and Leadership) and can cost you an offer on their own.
- ⭐ **STAR** = Situation, Task, Action, Result, in about two minutes.
- ⏱️ **Situation + Task ≈ 20 seconds**: only the context needed to understand your decision. Long setups waste scoring time, bury the point and drift into "we".
- 🎾 Short answers **leave room for follow-ups**, which is where interviewers probe depth.
- 🙋 **Action ≈ 60-80 seconds**: say "I" for your decisions, and add **"because"** to show judgement.
- 📏 **Result ≈ 20 seconds** with a **number**: time saved, errors cut, users served, or before-and-after. It lets the interviewer verify impact, shows you tracked outcomes, and invites follow-ups you can answer.
- 🛠️ **No clean number?** Say what you learned or what changed in how the team worked.
- 📚 **Five stories** (challenge, failure, disagreement, self-taught, shipped) cover most questions, and preparing them frees your attention for the Action.
- 🎯 **Match the question to the trait** it tests, pick the story that best shows it, and don't reuse one story across the loop.

Next up: the **✅ Check**. You'll explain these ideas in your own words. Go get that offer! 🎉`,words:[],quiz:{q:"Which answer shape is best?",options:['5 minutes of background, then "we did it and it worked"','20 seconds of context, about a minute of "I did X because Y", then a before-and-after number',`One sentence: "I'm a great problem solver."`],answer:1,why:`That's STAR with numbers: short context, a detailed Action in "I" with reasons, and a measurable Result, leaving time for follow-ups.`}}],glossary:[{term:"database",meaning:"An organised store of information kept on a computer, like a giant searchable filing cabinet."},{term:"behavioural interview",meaning:'An interview, or part of one, where you are asked about things you did in the past, to predict how you will behave at work. Questions usually start "Tell me about a time when...". Also called the behavioural round.'},{term:"job offer",meaning:"A company's formal invitation to hire you, made after you pass its interviews."},{term:"signal",meaning:"A quality the interviewer is looking for evidence of, such as ownership or handling conflict. They note evidence for or against each one."},{term:"proactivity",meaning:"Acting before anyone asks you to: spotting a problem or chance and doing something about it yourself."},{term:"Leadership Principles",meaning:"Amazon's 16 written company values, such as Customer Obsession, Ownership, Dive Deep and Deliver Results. Amazon interview questions are designed to test them."},{term:"Bar Raiser",meaning:"At Amazon, a specially trained interviewer from outside the hiring team whose job is to keep the hiring bar high. Used on entry-level software engineer interviews again since 2024."},{term:"Googleyness and Leadership",meaning:"The name of Google's behavioural interview round."},{term:"impact",meaning:"The difference your work made, ideally measured with a number."},{term:"STAR",meaning:"A structure for answering behavioural questions: Situation (the context), Task (your goal), Action (what you did and why), Result (what changed)."},{term:"context",meaning:"The background facts someone needs in order to follow a story or understand a decision."},{term:"follow-up question",meaning:'A question the interviewer asks after your answer to dig deeper, such as "why did you choose that?" or "what would you do differently?".'},{term:"depth",meaning:"How well you really understand the details of what happened and why. Interviewers test it with follow-up questions."},{term:"logging",meaning:"Making a program write notes about what it is doing as it runs, so you can read afterwards what happened and when."},{term:"timeout",meaning:"When a program waiting for a reply gives up after a set time limit and reports a failure."},{term:"judgement",meaning:"The ability to choose sensibly between options, and to explain why you chose as you did."},{term:"bug",meaning:"A mistake in a program that makes it behave wrongly."},{term:"metric",meaning:"A number that measures something, such as minutes saved or errors per week."},{term:"before-and-after",meaning:"A comparison giving how things were before your work and how they were after it, such as 8 seconds before and 1 second after."},{term:"outcome",meaning:"What actually changed in the world because of your work, as opposed to activity, which is just what you did."},{term:"credibility",meaning:"Being believed: the listener's trust that your story is true and that you really did what you describe."},{term:"adoption",meaning:"People actually starting to use something, such as a tool or a checklist."},{term:"edge case",meaning:"An unusual input at the extreme end of what is possible, such as an empty form or a date of 29 February, that is easy to forget to handle."},{term:"release",meaning:"A moment when a new version of a piece of software is handed to its users."},{term:"ship",meaning:"To finish a piece of work and deliver it to real users."},{term:"story bank",meaning:"A set of prepared stories (about five) that you can adapt to answer many different behavioural questions."},{term:"trait",meaning:"A quality of how you work, such as curiosity, persistence or taking responsibility."},{term:"ownership",meaning:"Treating a problem as yours to solve, even when it is not officially your job. Also one of Amazon's Leadership Principles."},{term:"ambiguity",meaning:"A situation that is unclear: the goal is fuzzy, or nobody has said how to do the work."},{term:"interview loop",meaning:"The full set of interviews a company gives you for one job, often four or five in a row with different interviewers."},{term:"breadth",meaning:"A wide range of different experiences, as opposed to one experience told many times."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"string",meaning:'How code stores a piece of text, written inside quotes, like "slow-report".'},{term:"dictionary",meaning:"In Python, a lookup table of pairs written in curly brackets: each key is linked to a value, like a word linked to its meaning."},{term:"key",meaning:"The label you look things up by in a dictionary, such as a story's short name."},{term:"value",meaning:"The information a dictionary stores next to a key, such as the traits a story shows."},{term:"set",meaning:"In Python, a bag of items with no repeats, written in curly brackets. Checking whether something is in it is quick."},{term:"function",meaning:'A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets, like pick_story("learning", used).'},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"for loop",meaning:"Code that repeats the indented lines below it once for each item in a collection, in order."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"None",meaning:`Python's word for "nothing" or "no answer".`},{term:"trace",meaning:"To follow a program by hand, one step at a time, writing down what it does at each step."},{term:"list",meaning:'A collection of items kept in order, written in Python with square brackets, like ["a", "b"].'},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"data pipeline",meaning:"A chain of steps that automatically collects data, cleans it and moves it somewhere useful, like a conveyor belt for information."},{term:"graph database",meaning:'A database that stores things and the links between them (like "supplier A is owned by company B"), so following connections is quick.'},{term:"client",meaning:"The customer a piece of work is done for."},{term:"query",meaning:'A question sent to a database, such as "which suppliers share a parent company?".'},{term:"query plan",meaning:"A database's step-by-step description of how it will answer a query. Reading it helps you find slow steps."},{term:"node",meaning:"One item stored in a graph database, such as one company or one supplier."},{term:"recorded video interview",meaning:"An interview where you answer fixed questions to a camera within a time limit, and someone watches the recording later."}]};export{e as default};
