const e={id:"case-interview-structure",unitId:"case-studies-storytelling",order:2,title:"Case interview structure: clarify, frame, analyse, recommend",summary:"Analyst case interviews give you a business situation and some data, then watch how you think. This lesson teaches a four-step loop: clarify the goal and constraints, frame the problem as a MECE tree of testable questions, analyse the branches with arithmetic said aloud, and recommend a decision with risks and a test. It works a full ride-hailing case as an annotated dialogue, including how to close when time runs short.",keyPoints:["Clarify first: restate the goal in one sentence, confirm the metric, and ask about baseline, period, scope, recent changes and the decision the analysis informs.","Avoid fishing for every number up front; ask only what changes the shape of the problem, and checkpoint with the interviewer before framing.","Frame with a MECE tree, ideally from a formula such as supply = drivers x hours per driver, giving branches of fewer joining, more leaving, or fewer hours; MECE prevents double counting and missed causes.","Say which branch you will open first and why, and write the tree where the interviewer can see it.","Analyse each branch with hypothesis, data, calculation and implication, doing the arithmetic aloud and closing unsupported branches explicitly.","When time is short, prioritise by impact and confidence, name the branches you skip and why, and recommend a decision with the quantified reason, the two biggest risks and a test."],body:"",resources:[{title:"Lenny's Newsletter: product and analytics case thinking",url:"https://www.lennysnewsletter.com/",type:"article",free:!0},{title:"StrataScratch: business case and product sense questions",url:"https://www.stratascratch.com/",type:"practice",free:!0},{title:"Trustworthy Online Controlled Experiments: companion site (deciding with data)",url:"https://experimentguide.com/",type:"book",free:!0},{title:"Khan Academy: Statistics and probability (for the arithmetic under pressure)",url:"https://www.khanacademy.org/math/statistics-probability",type:"course",free:!0}],video:{youtubeId:"Pn6z5PlL78E",title:"Case Interview Framework – Broad Then Deep",channel:"Aced (formerly Exponent)"},check:[{q:"Driver supply in one city fell 15 percent. Build the first level of your driver tree and explain why it must be mutually exclusive and collectively exhaustive.",rubric:["Supply equals drivers times hours per driver, so branches are fewer joining, more leaving, or same drivers working fewer hours","MECE prevents double counting and ensures no cause is missed","Say which branch you will start with and why","Write the tree where the interviewer can see it"]},{q:"What do you clarify in the first three minutes of a case, and what kind of question should you avoid asking?",rubric:["Restate the goal in one sentence and confirm the metric of success","Ask about baseline, period, scope, recent changes and what decision the analysis informs","Avoid fishing for every number; ask only what changes the shape of the problem","Checkpoint with the interviewer before framing"]},{q:"You have analysed two of four branches and time is short. How do you prioritise, what do you say about the skipped branches, and how do you close?",rubric:["Prioritise by impact and confidence","Explicitly name the branches you are skipping and why","Recommend a decision with the quantified reason, the two biggest risks and the next analysis or experiment","Do the arithmetic aloud so the reasoning is visible"]}],bites:[{emoji:"🚕",title:"Lagos is losing drivers. What do you do?",body:`A **case interview** question sounds like this:

> *"Our **ride-hailing** business in Lagos has seen **driver supply** fall 15 percent over two months. What should we do?"*

(**Ride-hailing** is booking a car and driver through an app, like Uber or Bolt. **Supply** is how much driving the drivers offer, here the total hours they spend online and available.)

You have 30 to 45 minutes, a whiteboard or shared document, and an interviewer who hands you data **only when you ask for it**. There's no single right answer. The interviewer is grading **how you think**: do you understand the goal, do you break the problem into sensible pieces, do you use numbers, and do you reach a decision? 🧠

Picture a **plumber** called to a house where the water pressure has dropped. 🔧 A bad plumber starts replacing pipes at random. A good one asks a few questions (every tap or just one? since when? did anything change?), then reasons from the structure: water comes from the mains, through the meter, through the pipes, to the taps, so the problem is in one of those parts. They check the part that splits the possibilities fastest, follow the evidence, and finish with *"here's what I'll fix, here's the risk, here's how we'll know it worked."*

Analyst case interviews at Amazon, Google, Meta, Microsoft and large companies reward exactly that pattern, as a **four-step loop**:

1. **Clarify** the goal and constraints,
2. **Frame** the problem as a tree of testable questions,
3. **Analyse** the branches with data,
4. **Recommend** a decision, with risks and a test.

You'll learn each step, then follow the Lagos case all the way through as a dialogue, including the moment the clock runs out. ⏰`,words:["case interview","ride-hailing","supply"],quiz:{q:"What is the interviewer mainly grading in a case interview?",options:["Whether you reach the one correct answer","How you think: understanding the goal, breaking the problem down, using numbers, reaching a decision","How much you already know about Lagos"],answer:1,why:"Case questions have no single right answer. Interviewers watch your structure and reasoning on the way to a decision, which is why the four-step loop matters more than any fact."}},{emoji:"🔁",title:"The four-step loop and its clock",explain:{what:"The four-step loop for case interviews: clarify, frame, analyse, recommend, with a rough time budget for each.",how:"Spend 2 to 3 minutes clarifying, 3 to 5 framing, 10 to 15 analysing and 2 to 3 recommending, announcing each step aloud, and loop back when evidence demands it.",why:"Each step protects the next, from solving the wrong problem to wandering to never reaching a decision, and announcing them keeps you and the interviewer in step."},body:`Here's the whole loop, with roughly how long each step takes in a 30 to 45 minute case:

| step | time | what you do | plumber version |
|---|---|---|---|
| **1. Clarify** | 2 to 3 min | restate the goal, confirm what's being measured, ask the few questions that change the problem | "every tap? since when?" |
| **2. Frame** | 3 to 5 min | split the problem into a tree of testable questions, and pick where to start | "mains, meter, pipes, taps" |
| **3. Analyse** | 10 to 15 min | open branches one by one with data and arithmetic said out loud | "pressure's fine at the meter, so it's the pipes" |
| **4. Recommend** | 2 to 3 min | a decision, the reason in numbers, the two biggest risks, a test | "I'll replace this pipe; here's the risk" |

Why a loop and not a straight line? Because analysis often sends you back. You might find that a branch you closed needs reopening, or that the goal was different from what you thought. Saying *"let me go back and check"* is a strength, not a failure.

Why this order? Each step protects the next one:
- **Clarifying** stops you solving the wrong problem.
- **Framing** stops you wandering: you know which questions exist and which one to ask first.
- **Analysing** with visible arithmetic lets the interviewer follow (and give you credit).
- **Recommending** turns all that thinking into something a business can do.

**Say each step out loud as you enter it:** *"Let me clarify first..."*, *"Here's how I'd frame it..."*, *"Let me dig into this branch..."*, *"To recommend..."*. The interviewer always knows where you are, and so do you. 🗺️`,quiz:{q:"You're 25 minutes into a 30-minute case, still analysing. What should you do?",options:["Keep analysing until time runs out","Move to a recommendation now, saying which branches you haven't explored","Ask for more time"],answer:1,why:"Recommending takes 2 to 3 minutes and is never optional. Running out of time mid-analysis with no recommendation is one of the worst outcomes; naming what you skipped keeps it honest."}},{emoji:"🗣️",title:"Step 1a: restate the goal, confirm the metric",explain:{what:"The opening move: restate the problem in one sentence and confirm exactly which metric defines success.",how:"Say the goal back ('driver hours online fell 15 percent; you want to restore supply, right?') and check the definition and comparison period in one question.",why:"Restating catches misunderstandings early, and the same situation can show 0, −15 or −32 percent depending on which metric you pick."},body:`First move: **restate the problem in your own words and confirm it.**

> *"So driver hours online in Lagos fell 15 percent since September, and you want to know how to restore supply. Is that right?"*

That one sentence catches misunderstandings *before* you spend ten minutes on the wrong thing. Maybe they actually want to know whether to *enter* a new city, or whether to cut prices. 🙃 In a case, the interviewer plays the **stakeholder**: the person who'll act on your recommendation.

Then **confirm the metric of success**. A **metric** is a precisely defined number. "Supply" could mean several different metrics, and they can move differently:

| possible meaning of "supply" | September | November | change |
|---|---|---|---|
| active drivers per week | 20,000 | 20,000 | 0% |
| hours drivers spent online per week | 600,000 | 510,000 | −15% |
| completed trips per week | 1,200,000 | 816,000 | −32% |

Same city, same two months: one metric says **nothing happened**, another says **−15 percent**, another says **−32 percent**! 😮 If you analyse the wrong one, you'll explain the wrong drop.

So ask:
> *"By 'supply', do you mean total hours drivers spend online? And the comparison is September versus now?"*

That's a single question that confirms both the metric and what it's compared against. Efficient, and it shows the interviewer you know that numbers only mean something once they're defined.`,words:["stakeholder","metric","restate"],quiz:{q:'Why confirm what "supply" means before analysing?',options:["Because different definitions (drivers, hours, trips) can move very differently, so you might explain the wrong change","To fill time while you think","Because interviewers expect you to ask exactly three questions"],answer:0,why:"In the table, the same two months show 0, −15 and −32 percent depending on the definition. Confirming the metric makes sure you explain the change the stakeholder actually cares about."}},{emoji:"❓",title:"Step 1b: ask only what changes the shape",explain:{what:"Clarifying questions are the few that change the shape of the problem: baseline and period, scope, recent changes, and the decision and budget.",how:"Ask those four, avoid fishing for every number, then checkpoint ('anything else I should know?') before framing, all within two or three minutes.",why:"Each answer redraws the problem (only Lagos versus every city; budget or none), while fishing signals no plan. The checkpoint often surfaces a hint."},body:`Next, ask the few questions whose answers **change the shape of the problem**:

| question | why it matters |
|---|---|
| **Baseline and period**: compared with when? Is 15 percent unusual for this time of year? | the **baseline** (what you compare against) might show this happens every year |
| **Scope**: only Lagos, or every city? | **scope** is the problem's boundaries. If *every* city fell, look for a company-wide cause |
| **Recent changes**: anything we launched or changed? Anything happening in the city? | a change at the right moment is your best lead |
| **The decision**: what will this inform, by when, and is there a **budget**? | the budget (money available) rules some answers in or out |

Each answer *redraws* your problem. "Every city fell" sends you looking at company-wide changes; "only Lagos" sends you to local ones. "No budget" rules out "pay drivers more".

**What to avoid: fishing.** 🎣 That means asking for every number up front: *"Can I have all the data on drivers, riders, fares, costs...?"* It signals you don't have a plan; you're hoping the answer jumps out of a pile. Instead, ask for data **when a branch of your tree needs it**. Your questions should show you know *why* you're asking.

**Checkpoint before framing.** A **checkpoint** is a short pause to check in before moving on:
> *"Before I structure it, is there anything else I should know?"*

It's polite, it shows you value their input, and interviewers sometimes drop a useful hint right here. 💡 Then move on: the whole clarify step should take two or three minutes, not ten.`,words:["baseline","scope","budget","fishing","checkpoint"],quiz:{q:'Which is "fishing" rather than a good clarifying question?',options:['"Is this only Lagos, or every city?"','"Can you give me all the data you have on drivers, riders, fares and costs?"','"Has anything launched or changed recently?"'],answer:1,why:"Asking for everything shows no plan and wastes the interviewer's time. The other two each change the shape of the problem: scope points to local versus company-wide causes; recent changes point to likely culprits."}},{emoji:"🌳",title:"Step 2a: the issue tree",explain:{what:"An issue tree (driver tree) splits a problem into branches, and those into smaller branches, until each end point is a testable question.",how:"Start from the problem, split it by how the system works (mains, meter, pipes, taps; or drivers and hours), and keep splitting until each leaf can be checked with data.",why:"A tree organises your thinking, shows overlaps and gaps, tells you where to start, and lets the interviewer follow and steer you."},body:`Now **frame** the problem. The tool is an **issue tree** (also called a **driver tree**): a diagram that splits a problem into **branches**, each of which can split again, until every end point is a question you can test with data. Like a family tree, but for causes. 👪

\`\`\`text
Water pressure dropped
|-- the mains supply is low
|-- the meter is faulty
|-- a pipe is blocked or leaking
|      |-- pipe to the kitchen
|      |-- pipe to the bathroom
|-- the taps themselves are clogged
\`\`\`

Each end point (a "leaf") is a **hypothesis**: a specific, testable explanation, such as "a pipe to the bathroom is blocked". You test it with data ("pressure at the bathroom pipe is normal": closed).

Why build a tree instead of just listing ideas?

| a list of ideas | an issue tree |
|---|---|
| "maybe earnings? competitors? the app? fuel? weather?" | organised by how the system actually works |
| ideas overlap and gaps are invisible | each level splits cleanly |
| no obvious place to start | you can pick the branch that splits the possibilities fastest |
| the interviewer can't follow | the interviewer can see it, correct it, and nudge you |

A good tree turns a vague problem ("supply fell") into a set of yes/no questions you can knock off one by one. 🎳

The hard part is making the first level split **cleanly**, so you neither count anything twice nor miss anything. That has a name: MECE. Next card.`,words:["issue tree","branch","hypothesis"],quiz:{q:"What should each end point (leaf) of an issue tree be?",options:["A solution to implement","A question or hypothesis you can test with data","A person to blame"],answer:1,why:"The tree breaks the problem down until each leaf can be checked with data, like 'did hours per driver fall?'. Solutions come at the recommend step, once the testing has found the cause."}},{emoji:"🧺",title:"Step 2b: MECE, the laundry rule",explain:{what:"MECE means mutually exclusive (branches don't overlap) and collectively exhaustive (together they cover every possibility).",how:"Check your first level: could any cause fit two branches (overlap)? Is there any cause with no branch (gap)? Building the level from a formula guarantees both.",why:"Overlaps double count, so you 'explain' 130 percent of a drop and can't rank causes; gaps let the real cause escape your search entirely."},body:`The first level of your tree should be **MECE** (say "mee-see"): **mutually exclusive, collectively exhaustive**.

- **Mutually exclusive**: the branches **don't overlap**, so nothing is counted twice.
- **Collectively exhaustive**: together, the branches **cover every possibility**, so nothing is missed.

Think of sorting laundry into **whites**, **colours** and **darks** 🧺: every item goes into exactly one pile (no overlap), and there's a pile for everything (no gaps).

**What goes wrong without "mutually exclusive"?** Double counting. Suppose your branches overlap, say "drivers earn less" and "drivers got fewer incentive payments" (which is *part* of earning less):

\`\`\`text
hours lost:                          90,000
"explained" by lower earnings:       70,000
"explained" by fewer incentives:     47,000   (overlaps with the 70,000!)
total "explained":                  117,000   = 130 percent of the drop?!
\`\`\`

You've "explained" more than happened, which means you can't tell which cause really matters. 🤯

**What goes wrong without "collectively exhaustive"?** A missed cause. If your branches are "earnings" and "competitors", but the real reason is that the app now sends drivers on longer pickups, you'll never find it, because there's no branch for it.

Example of a non-MECE first level for driver supply:

\`\`\`text
BAD:   earnings | incentives | competitors      (overlaps, and gaps)
GOOD:  fewer joining | more leaving | same drivers working fewer hours
\`\`\`

The good version can't overlap or miss, because, as the next card shows, it comes straight from a formula. ✅`,words:["MECE","mutually exclusive","collectively exhaustive","double counting","incentive"],quiz:{q:`A candidate's first-level branches are "earnings", "incentives" and "competitors". What's wrong?`,options:["Nothing, it's MECE","Incentives are part of earnings (overlap, so double counting), and causes like longer pickups have no branch (a gap)","It has too few branches"],answer:1,why:"Incentives sit inside earnings, so the branches overlap and could 'explain' more than 100 percent of the drop. And with no branch for operational causes, the real one might be missed. MECE needs no overlaps and no gaps."}},{emoji:"🧮",title:"Step 2c: build the tree from a formula",explain:{what:"Building the tree from a formula: supply = active drivers × hours per driver, with the driver count changing by joiners minus leavers.",how:"Write the formula, then make each term a branch: fewer joining, more leaving, or the same drivers working fewer hours; list candidate causes under each.",why:"A formula guarantees the branches are MECE, since every change in hours must come from headcount or hours per driver, and it shows the interviewer real structure rather than a list of guesses."},body:`The cleanest way to get a MECE tree is from a **formula**: an equation describing how the number is built.

\`\`\`text
driver supply (hours online) = number of active drivers x hours per driver
change in active drivers     = drivers joining - drivers leaving
\`\`\`

Any change in hours *must* come from a change in headcount (via joining or leaving) or in hours per driver, or both. There's nowhere else for it to come from. So the first level is automatically MECE:

\`\`\`text
Supply fell 15%
|-- A. Fewer drivers joining
|      acquisition channels, onboarding friction, licence rules, competitor sign-up bonuses
|-- B. More drivers leaving or going inactive
|      earnings, costs, experience (safety, app, support), competitor poaching
|-- C. Same drivers working fewer hours
       earnings per hour, costs (fuel), external events, app or dispatch changes
\`\`\`

Some words from the leaves:
- **Acquisition channels**: where new drivers come from (ads, referrals from other drivers, sign-up events).
- **Onboarding**: the steps to get started (document checks, training). **Friction** means anything that slows or blocks those steps.
- **Poaching**: a competitor luring your drivers away, often with better pay.
- **Dispatch**: the app's system for matching drivers to riders.

Check it with small numbers: 100 drivers × 10 hours = 1,000 hours. If hours fall to 850, either drivers fell (85 × 10), or hours per driver fell (100 × 8.5), or some mix. Every possibility lands in A, B or C. ✅

Why does this matter in an interview? Because "I built the branches from the formula, so they can't overlap or miss anything" is a sentence that makes interviewers relax. You've shown structure, not guesswork. 🏗️`,words:["formula","active driver","hours per driver","acquisition channel","onboarding","friction","poaching","dispatch"],quiz:{q:"Supply went from 100 drivers × 10 hours to 100 drivers × 8.5 hours. Which branch holds the whole drop?",options:["A: fewer drivers joining","B: more drivers leaving","C: same drivers working fewer hours"],answer:2,why:"Headcount stayed at 100, so joining and leaving balanced; all the change is hours per driver falling from 10 to 8.5. That's branch C."}},{emoji:"🧭",title:"Step 2d: pick the first branch, and show your tree",explain:{what:"Choosing which branch to open first (the one that splits possibilities fastest) and writing the tree where the interviewer can see it.",how:"Say the first split out loud with your reason, ask for exactly that number, and draw the tree on the board or shared document. For other cases, build a tree from a profit formula, a funnel or a stakeholder map.",why:"One well-chosen number can close half the tree, and a visible tree lets the interviewer follow, correct and nudge you toward the planted answer."},body:`**Say which branch you'll start with, and why.** Pick the question whose answer **splits the possibilities fastest**:

> *"The quickest split is: did headcount fall, or did hours per driver fall? That one number tells me whether to open A and B, or C."*

Then ask for exactly that number. One answer can close two of your three branches, the analyst's version of the plumber checking pressure at the meter first. 🎯

**Write the tree where the interviewer can see it**: on the whiteboard, in the shared document, or on paper held up to the camera. Why?
- They can **follow** your reasoning.
- They can **correct** you ("we don't track that").
- They can **point you** to the branch where they've planted the answer ("interesting, tell me more about C").

A tree in your head helps nobody else. A tree on the board turns the interview into a conversation. 🤝

**Other tree shapes** for other cases. Choose whichever makes the branches separate cleanly:

| case type | tree from... |
|---|---|
| profits falling | \`profit = revenue − cost\`, then \`revenue = customers × frequency × price\` |
| sign-ups falling | a **funnel**: the sequence of steps people go through (visit → sign up → verify), with a branch per step |
| a new policy | a **stakeholder map**: one branch per group affected (drivers, riders, regulators) |

(**Revenue** is money coming in; **profit** is what's left after costs.)

All of these give branches that don't overlap and don't leave gaps, which is the whole point.`,words:["revenue","profit","funnel","stakeholder map"],quiz:{q:'Why ask "did headcount fall, or hours per driver?" first?',options:["Because it's the easiest number to remember","Because one answer splits the tree fastest, closing either branches A and B or branch C","Because headcount is always the cause"],answer:1,why:"Start with the question that eliminates the most possibilities at once. If headcount is flat, joining and leaving are unlikely; if hours per driver is flat, the problem is headcount."}},{emoji:"🔬",title:"Step 3: analyse, out loud",explain:{what:"Analysing a branch means stating the hypothesis, the data needed, the calculation and the implication, with arithmetic said aloud.",how:"Write the formula, then the numbers, with units; read tables as totals, then biggest changes, then ratios; close each branch out loud with its reason; label assumptions when data is missing.",why:"Visible arithmetic lets the interviewer follow, credit and correct you; explicit closes show deliberate progress through the tree."},body:`For each branch you open, say four things:

| # | say | example |
|---|---|---|
| 1 | **the hypothesis** | "drivers are working fewer hours because earnings per hour fell" |
| 2 | **the data you need** | "trips per online hour and pay per trip" |
| 3 | **the calculation** | "earnings per hour = trips per hour × pay per trip" |
| 4 | **the implication** | "earnings fell 20 percent, bigger than the hours drop, so this fits" |

(An **implication** is what a result means for your question: "so this branch is likely" or "so we can close it".)

**Do the arithmetic aloud.** Write the formula *before* the numbers, round sensibly, and say the units:
> *"Hours per driver: 600,000 hours over 20,000 drivers, so 30 hours a week. Now 510,000 over 20,000, so 25.5. That's the whole 15 percent."*

Why aloud? If you calculate silently and announce "25.5", the interviewer can't follow, can't give you credit for the approach, and can't catch a slip before it ruins your conclusion. 🗣️

**Given a table?** Read it in this order: **totals** first, then the **biggest changes**, then **ratios** (one number divided by another, like trips per hour). That stops you drowning in small details.

**Close branches explicitly.** 🚪
> *"Headcount is flat, so A and B are unlikely. I'll focus on C."*

Saying a branch is closed is as valuable as a finding: it shows you're moving on *deliberately*, not forgetting.

**Data doesn't exist?** Say what you'd collect, make a stated **assumption** (a number you're guessing, labelled as a guess), and keep going: *"We don't track that, so I'll assume X and flag it."*`,words:["implication","ratio","assumption"],quiz:{q:'Why close branches out loud ("headcount is flat, so A and B are unlikely")?',options:["It isn't needed; the interviewer will work it out","To use up time","It shows you're moving on deliberately with a reason, which earns credit and lets the interviewer object if they disagree"],answer:2,why:"An explicit close turns a silent jump into visible reasoning. The interviewer knows you checked, sees why, and can say 'actually, look again' if they planted something there."}},{emoji:"🎯",title:"Step 4: recommend like a decision-maker",explain:{what:"A recommendation states the decision first, then the reason in numbers, the two biggest risks, and next steps, ideally a test before a full rollout.",how:"Use the template: decision; what changed from X to Y and why; two risks each with a guardrail or check; a test in part of the market with a success target.",why:"Decision-first is what a stakeholder needs; numbers make it credible; risks show judgement; a test admits uncertainty and limits the cost of being wrong."},body:`The **recommendation** has four parts, in this order:

1. **The decision**: what to do, said first.
2. **The reason, in numbers**: the evidence that justifies it.
3. **The two biggest risks**: what could go wrong, and how you'd watch for it.
4. **Next steps**: ideally a **test** before a full **rollout** (releasing a change to everyone).

Why that order? Because the listener needs the *what* before the *why*. A recommendation that starts with "so, first we looked at..." buries the decision.

Why a test? Because it shows you know what you don't know. Running a change in *part* of the city first (say, half the zones for two weeks) and comparing with the other half tells you whether it really works, before you bet everything on it. 🧪

Why name risks? Because a recommendation with no risks sounds **naive** (you haven't thought about what could go wrong), and one with no test sounds **overconfident**.

A **guardrail metric** is a useful tool for risks: a number that must not get worse while you fix the main problem. If your fix might bring back a problem the company was trying to solve, watch that problem's number as a guardrail.

Template:
\`\`\`text
"I recommend [DECISION].
 Reason: [NUMBER] changed from [X] to [Y] because [MECHANISM].
 Biggest risks: [RISK 1], which we'd watch via [GUARDRAIL]; [RISK 2], which we'd check by [ACTION].
 Next: test it in [PART] for [TIME]; success looks like [METRIC] back to [TARGET]."
\`\`\`

Fill that in and you've given the interviewer exactly what a real stakeholder needs to say yes or no. ✅`,words:["recommendation","test","rollout","guardrail metric"],quiz:{q:"Which recommendation is strongest?",options:['"We should probably look into a few things."',`"Pay drivers more; I'm confident it'll work."`,'"Revert the dispatch change in half the zones for two weeks: earnings per hour fell 20 percent after it. Risks: unfulfilled requests rise (watch as a guardrail) and competitor pay (check in parallel)."'],answer:2,why:"It leads with a decision, gives the reason in numbers, names two risks with how to watch them, and tests before a full rollout. The others are vague or overconfident with no evidence or risks."}},{emoji:"⏰",title:"When time runs short",explain:{what:"Closing under time pressure: prioritise by impact and confidence, name the branches you skip, and still recommend.",how:"Pick the branch that could explain most of the drop with the strongest evidence, say aloud which branches you haven't explored and why, then give a decision with risks and a test.",why:"Naming skipped branches shows deliberate judgement instead of forgetfulness, and a recommendation with partial evidence is far better than none."},body:`You've analysed two of four branches. Two minutes left. What now?

**1. Prioritise by impact and confidence.**
- **Impact**: how much of the drop could this branch explain?
- **Confidence**: how strong is the evidence so far?

The branch with high impact *and* high confidence is the one to recommend on. A branch that could explain only a sliver of the drop, or where you have no evidence yet, can wait.

**2. Name the branches you're skipping, and why.** Out loud. 📢
> *"I've looked at pricing in depth but not at product quality or competitor launches; I'm prioritising pricing because it explains most of the drop and the timing matches the 1 March price rise."*

This matters because silently ignoring branches looks like you forgot them. Naming them shows judgement: you *chose* where to spend limited time, the way a real analyst does every day.

**3. Still close with a recommendation.** Never run out of time mid-analysis without one. Even partial evidence supports a cautious decision, especially a **test**:
> *"I recommend testing a partial rollback of the price rise in two regions for four weeks. The biggest risks are lost margin if volume doesn't recover, and missing a competitor effect, so I'd check competitor prices in parallel. Success is order volume back within 2 percent of February in the test regions."*

(**Margin** is the profit made on each sale.)

A good rule: when the interviewer says *"we're short on time"*, that's not a request to talk faster. It's a cue to **recommend now**. ⏱️`,words:["impact","confidence","margin"],quiz:{q:"Two minutes remain. Branch X has strong evidence and could explain most of the drop; branch Y is unexplored. What do you do?",options:["Rush into branch Y so nothing is missed","Recommend based on X, say you're skipping Y and why, and suggest checking Y in parallel","Say you can't recommend anything without exploring Y"],answer:1,why:"Prioritise by impact and confidence: X is high on both. Name Y as skipped with a reason and propose checking it, then close with a recommendation. Rushing or refusing leaves the interviewer with nothing."}},{emoji:"🎬",title:"Worked case, part 1: clarifying",explain:{what:"The opening of the Lagos case: confirming the metric and baseline, then scope, demand, recent changes and the decision.",how:"One question pins supply to weekly online hours (600,000 to 510,000, −15 percent); three more establish only Lagos, flat demand, no known launches, and a tight budget.",why:"Each answer narrows the search (local causes, driver side, cheap fixes) before any framing, which is exactly what clarifying is for."},body:`Now the Lagos case as a dialogue, with commentary. 🎬

**Interviewer:** Driver supply in Lagos has fallen 15 percent over two months. What should we do?

**Candidate:** Let me restate to make sure I've got it: by "supply" do you mean total hours drivers spend online? And the comparison is September versus now?

**Interviewer:** Yes. Weekly online hours went from 600,000 in September to 510,000 in November.

👉 *Commentary:* the candidate confirmed the **metric** and the **baseline** in one question, and now has the magnitude:

\`\`\`text
510,000 / 600,000 = 0.85   ->   a 15 percent fall
600,000 - 510,000 = 90,000 hours a week lost
\`\`\`

**Candidate:** Is this only Lagos? Has rider demand changed? And has anything launched or changed recently?

**Interviewer:** Only Lagos. **Ride requests** are flat at about 1.3 million a week. Nothing major launched that I know of.

(**Demand** is what the other side of the market wants: here, **ride requests**, the number of times riders ask for a car.)

**Candidate:** And the decision: is this about choosing an intervention, and is there a budget constraint?

**Interviewer:** Yes, leadership wants a recommendation this week. Budget is tight.

👉 *Commentary:* four focused questions: **scope** (only Lagos, so look for local causes), **demand** (flat, so riders aren't the problem), **recent changes** (none known, though note "that I know of"), and the **decision and budget** (tight, so expensive fixes are unlikely to fly). **No fishing.** Each answer redrew the problem.

Notice something subtle: demand is flat but supply fell 15 percent. That means riders are probably waiting longer or not getting cars at all. Keep that in your pocket. 🧐`,words:["demand","ride request"],quiz:{q:"Ride requests are flat while driver hours fell 15 percent. What does that suggest?",options:["Riders likely face longer waits or unfilled requests, and the cause is on the driver side","Riders are the problem","Nothing changed"],answer:0,why:"If demand held steady but supply fell, the gap shows up as riders waiting or going unserved. It also tells you not to spend time on rider-side branches: the change is in driver supply."}},{emoji:"✂️",title:"Part 2: framing and the first split",explain:{what:"Framing the Lagos case with the three-branch tree, then using one number (active drivers) to close two branches.",how:"Headcount is flat at 20,000 with normal joining and leaving, so A and B close; hours per driver fell from 30 to 25.5, which is the whole 15 percent, so C opens.",why:"Choosing the split that eliminates the most possibilities, and saying the closes out loud, turns a vague problem into one open branch in a couple of minutes."},body:`**Candidate:** Before I structure it, anything else I should know? ... Okay. Supply is drivers times hours per driver, and the driver count changes by joiners minus leavers. So it's fewer joining, more leaving, or the same drivers working fewer hours. *(Writes the three-branch tree.)* The fastest split is whether headcount or hours per driver moved. Do we have active drivers per week?

👉 *Commentary:* checkpoint ✅, formula ✅, MECE tree written where it can be seen ✅, first branch chosen with a reason ✅, and a request for exactly one number.

**Interviewer:** About 20,000 active drivers in both periods. Around 1,000 join and 1,000 leave each month, same as usual.

**Candidate:** Then **headcount** (the number of drivers) is flat, so branches A and B are unlikely. Hours per driver:

\`\`\`text
September:  600,000 hours / 20,000 drivers = 30 hours a week
November:   510,000 hours / 20,000 drivers = 25.5 hours a week
change:     25.5 / 30 = 0.85, a 15 percent fall: the whole drop
\`\`\`

So I'll open branch C. The first thing I'd check there is earnings per hour, which is trips per online hour times pay per trip. Do we have those?

👉 *Commentary:* **one number closed two branches.** The candidate said so explicitly ("A and B are unlikely") and showed the arithmetic aloud.

Look at the tree now:

\`\`\`text
Supply fell 15%
|-- A. Fewer drivers joining              CLOSED (1,000 joining, as usual)
|-- B. More drivers leaving               CLOSED (1,000 leaving, as usual)
|-- C. Same drivers working fewer hours   OPEN: 30 -> 25.5 hours, the whole drop
       earnings per hour   <- checking next
       costs (fuel)
       external events
       app or dispatch changes
\`\`\`

Two-thirds of the problem eliminated with one question. That's the power of a formula-based tree. ✂️`,words:["headcount"],quiz:{q:"If instead headcount had fallen from 20,000 to 17,000 with hours per driver flat at 30, which branches would you open?",options:["Only C","A and B: ask how many joined versus left","None, since hours per driver is fine"],answer:1,why:"A headcount drop comes from fewer joiners, more leavers, or both, so you'd open A and B and ask for monthly joiners and leavers. C would close, because hours per driver didn't change."}},{emoji:"💰",title:"Part 3: are drivers earning less per hour?",explain:{what:"Testing the earnings branch: earnings per hour = trips per online hour × pay per trip.",how:"Plug in the numbers: 2.0 × 1,500 = 3,000 naira falling to 1.6 × 1,500 = 2,400, a 20 percent fall caused entirely by fewer trips per hour, then ask why trips per hour fell.",why:"A 20 percent cut in hourly earnings explains drivers working 15 percent fewer hours, and digging one level deeper (why fewer trips?) moves toward a cause the company controls."},body:`**Interviewer:** Pay per trip to the driver is unchanged at 1,500 naira. Trips per online hour fell from 2.0 to 1.6.

(The **naira** is Nigeria's currency.)

**Candidate:** So **earnings per hour** (what a driver makes for each hour online) went from:

\`\`\`text
September:  2.0 trips/hour x 1,500 naira = 3,000 naira an hour
November:   1.6 trips/hour x 1,500 naira = 2,400 naira an hour
change:     2,400 / 3,000 = 0.80, a 20 percent fall
\`\`\`

That's bigger than the 15 percent drop in hours, which fits drivers logging off because each hour is worth less. But with demand flat, why would trips per hour fall? Either drivers are spending longer getting to riders, or more time idle, or riders are cancelling. Do we have pickup times?

👉 *Commentary:* look at the four-part analysis:

| part | here |
|---|---|
| hypothesis | drivers work fewer hours because each hour earns less |
| data | pay per trip, trips per online hour |
| calculation | 2.0 × 1,500 = 3,000 → 1.6 × 1,500 = 2,400 |
| implication | a 20 percent pay cut per hour; drivers responding by working 15 percent less makes sense |

But the candidate **didn't stop** at "earnings fell". Pay per trip didn't change, so the earnings drop comes entirely from **trips per hour**. Why would that fall when riders are still requesting just as many rides? The candidate lists three possible reasons (longer pickups, more idle time, more cancellations) and asks for the data that tests the first. 🔎

That's the habit to copy: **keep asking "why?" one level down**, with arithmetic, until you reach something the company actually controls. "Earnings fell" isn't actionable. The reason earnings fell might be.`,words:["naira","earnings per hour","trips per online hour"],quiz:{q:"Pay per trip is unchanged, but trips per hour fell from 2.0 to 1.5. By how much did earnings per hour fall?",options:["25 percent","50 percent","0 percent"],answer:0,why:"Earnings per hour = trips per hour × pay per trip. With pay fixed, earnings move with trips: 1.5 ÷ 2.0 = 0.75, a 25 percent fall (3,000 to 2,250 naira)."}},{emoji:"⏱️",title:"Part 4: one level deeper, to the cause",explain:{what:"Following the trips-per-hour drop down to its cause: longer pickups after the app's matching radius was doubled on 3 October.",how:"Convert trips per hour to minutes per trip (60 ÷ 2.0 = 30, 60 ÷ 1.6 = 37.5), compare the 7.5 extra minutes with the 6 extra minutes of pickup (80 percent), then ask what changed in dispatch at that time.",why:"It reaches a cause the company controls and links every step with numbers and timing, from the radius change to the 15 percent drop in supply."},body:`**Interviewer:** Average **pickup time** (how long a driver takes to reach the rider after accepting) rose from 6 to 12 minutes in early October.

**Candidate:** That's large. If a trip cycle was about 30 minutes, and it's now about 37.5 minutes, the extra 6 minutes of pickup explains most of the 7.5. Did anything change in dispatch in early October?

Where do 30 and 37.5 come from? A **trip cycle** is the full time per trip: getting to the rider plus driving them. If a driver completes 2.0 trips per hour, each cycle takes:

\`\`\`text
September:  60 minutes / 2.0 trips = 30 minutes per trip cycle
November:   60 minutes / 1.6 trips = 37.5 minutes per trip cycle
extra time per trip:           37.5 - 30 = 7.5 minutes
extra pickup time:             12 - 6    = 6 minutes
share explained by pickups:    6 / 7.5   = 80 percent
\`\`\`

**Interviewer:** The **matching radius** was widened from 3 to 6 kilometres on 3 October, to reduce unfulfilled requests.

(The matching radius is how far away the app will look for a driver to send to a rider.)

💡 There it is. Widening the radius means drivers get sent to riders up to twice as far away. Longer pickups → fewer trips per hour → lower earnings per hour → drivers log off → less supply. A chain from a company decision all the way to the 15 percent drop:

\`\`\`text
radius 3 km -> 6 km  (3 October)
  -> pickups 6 -> 12 minutes
    -> trips per hour 2.0 -> 1.6
      -> earnings per hour 3,000 -> 2,400 naira
        -> hours per driver 30 -> 25.5
          -> supply down 15 percent
\`\`\`

👉 *Commentary:* the candidate kept asking "why" one level down, with arithmetic, until reaching something the company **controls**. And the timing matches: early October for the pickup jump, 3 October for the change. 🎯`,words:["pickup time","trip cycle","matching radius"],quiz:{q:"If trips per hour had fallen from 2.0 to 1.5, how long would each trip cycle be?",options:["30 minutes","45 minutes","40 minutes"],answer:2,why:"Trip cycle = 60 minutes ÷ trips per hour = 60 ÷ 1.5 = 40 minutes. Thirty is the old cycle at 2.0 trips per hour; 45 would mean only 1.33 trips per hour."}},{emoji:"🐍",title:"The arithmetic in Python",explain:{what:"A short Python check of hours, trips and earnings per hour for both months, plus the cost of closing the earnings gap with incentives.",how:"Two dictionaries hold each month's numbers; a for loop multiplies them out; two more lines compute the 600-naira hourly gap and its weekly cost across all driver hours.",why:"It confirms the hand arithmetic, sizes the incentive option (about 306 million naira a week), and reveals that the fulfilment rate fell from about 92 to 63 percent."},body:`You might check the numbers in a scratch cell. **Code** is a set of instructions for a computer; **Python** is a programming language that reads almost like English.

\`\`\`python
sept = {"drivers": 20_000, "hours_per_driver": 30.0, "trips_per_hour": 2.0, "pay_per_trip": 1_500}
nov = {"drivers": 20_000, "hours_per_driver": 25.5, "trips_per_hour": 1.6, "pay_per_trip": 1_500}

for label, m in [("September", sept), ("November", nov)]:
    hours = m["drivers"] * m["hours_per_driver"]
    trips = hours * m["trips_per_hour"]
    earn_per_hour = m["trips_per_hour"] * m["pay_per_trip"]
    print(f"{label:9} hours {hours:>9,.0f}  trips {trips:>9,.0f}  earnings/hour {earn_per_hour:,.0f} naira")

gap = (sept["trips_per_hour"] - nov["trips_per_hour"]) * nov["pay_per_trip"]
weekly_cost = gap * nov["drivers"] * nov["hours_per_driver"]
print(f"incentive to close the gap: {gap:,.0f} naira/hour, about {weekly_cost / 1e6:,.0f} million naira/week")
\`\`\`

Output (I ran it):

\`\`\`text
September hours   600,000  trips 1,200,000  earnings/hour 3,000 naira
November  hours   510,000  trips   816,000  earnings/hour 2,400 naira
incentive to close the gap: 600 naira/hour, about 306 million naira/week
\`\`\`

Line by line:
- \`sept\` and \`nov\` are **variables** (named jars), each holding a **dictionary**: a set of *name: value* pairs, like \`"drivers": 20_000\` (20,000 written readably).
- The **for loop** repeats its indented lines once for each month, with \`label\` set to the month's name and \`m\` to its dictionary.
- Each round computes total hours (drivers × hours per driver), completed trips (hours × trips per hour) and earnings per hour (trips per hour × pay per trip). \`*\` means multiply.
- \`gap\` is the hourly earnings lost: 0.4 fewer trips × 1,500 naira = **600 naira**. \`weekly_cost\` is what an incentive closing that gap on every online hour would cost: 600 × 20,000 × 25.5 = about **306 million naira a week**.
- \`print(f"...")\` shows each line; in this **f-string**, the codes after \`:\` add commas and drop decimals.

Now look at the trips line. 👀 Completed trips fell from 1.2 million to 816,000 while requests stayed at 1.3 million:

\`\`\`text
September:  1,200,000 / 1,300,000 = about 92 percent of requests fulfilled
November:     816,000 / 1,300,000 = about 63 percent
\`\`\`

The change meant to *reduce* unfulfilled requests has made them **worse**. 🤯`,words:["code","Python","variable","dictionary","for loop","f-string","fulfilment rate"],quiz:{q:"Why does the code compute `weekly_cost`?",options:["To show what closing the earnings gap with incentives would cost, about 306 million naira a week, which matters with a tight budget","To calculate the company's total revenue","To count how many drivers left"],answer:0,why:"It sizes the obvious alternative fix (pay drivers 600 naira more per hour) so the recommendation can compare options. With a tight budget, 306 million naira a week is a strong reason to fix the cause instead."}},{emoji:"🏁",title:"Part 5: the close, under time pressure",explain:{what:"The candidate's final recommendation for Lagos, made under time pressure.",how:"Name the skipped sub-branches and why, then give the decision (test reverting the radius in half the zones), the quantified reason, the rejected incentive option with its cost, two risks with how to watch them, and a success measure.",why:"It shows every habit at once: prioritising by impact and confidence, a decision first, numbers, honest risks and a test, all in about ninety seconds."},body:`**Interviewer:** We're short on time. What do you recommend?

**Candidate:** I've analysed two of the four sub-branches under C: earnings per hour and dispatch changes. I'm skipping costs, such as fuel prices, and external events, such as protests or flooding, because the timing matches the 3 October dispatch change exactly and the mechanism explains most of the trips-per-hour fall; I'd still check fuel prices quickly to be safe.

My recommendation: **test reverting the matching radius from 6 back to 3 kilometres in half of Lagos's zones for two weeks**, rather than paying incentives. Reason: earnings per hour fell 20 percent, from 3,000 to 2,400 naira, because pickups doubled from 6 to 12 minutes after the radius change, and hours per driver fell 15 percent in response. Closing that gap with incentives would cost about 600 naira per hour, roughly 300 million naira a week, which doesn't fit a tight budget, and wouldn't fix the cause.

The two biggest risks: first, reverting may bring back the unfulfilled requests the change was meant to fix, so we measure fulfilment as a guardrail; second, if a competitor has also raised driver pay, some drivers may not come back even with better earnings, so I'd pull competitor fares in parallel. Success looks like trips per hour back near 2.0 and hours per driver back near 30 in the test zones.

👉 *Commentary, piece by piece:*

| piece | in the close |
|---|---|
| skipped branches named, with why | fuel, external events: timing and mechanism point elsewhere |
| prioritised by impact and confidence | the dispatch change explains most of the drop, with matching timing |
| decision first | test reverting the radius in half the zones |
| quantified reason | 3,000 → 2,400 naira; pickups 6 → 12 minutes; hours −15% |
| alternative sized and rejected | incentives ≈ 300 million naira/week |
| two risks, each with a watch | fulfilment as a guardrail; competitor fares |
| test and success measure | two weeks, half the zones; trips/hour ≈ 2.0, hours ≈ 30 |

A complete, honest, actionable close in about ninety seconds. 🏆`,quiz:{q:"Why does the candidate recommend a TEST in half the zones rather than reverting everywhere at once?",options:["Because tests are always required by law","Because reverting might bring back unfulfilled requests; testing in half the zones measures the real effect and limits the risk","Because half the zones don't use the app"],answer:1,why:"The original change was meant to fix unfulfilled requests, so reverting carries a real risk. Comparing test zones with the rest shows whether supply recovers and what happens to fulfilment, before committing the whole city."}},{emoji:"🧰",title:"Practice: build a tree for falling revenue",explain:{what:"Applying the same framing to a new case: revenue = paying subscribers × average revenue per subscriber, with subscribers changing by new minus cancelled.",how:"Write the formula, make each term a branch (fewer new, more cancellations, lower revenue per subscriber), then ask first for the subscriber count to close branches quickly.",why:"Many business cases share the 'count × amount per unit, with count = in minus out' shape. Recognising it lets you build a MECE tree in seconds."},body:`Try the approach on a new case: *"A **subscription** app's monthly revenue fell 8 percent."* (A subscription means paying regularly, such as monthly, to keep using something.)

**Step 1: the formula.**

\`\`\`text
revenue = paying subscribers x average revenue per subscriber
change in subscribers = new subscribers - cancellations
\`\`\`

(**Average revenue per subscriber** is total revenue divided by the number of paying subscribers. A **cancellation** is a subscriber stopping their payments.)

**Step 2: the MECE first level.**

\`\`\`text
Revenue fell 8%
|-- A. Fewer new subscribers
|-- B. More cancellations
|-- C. Lower revenue per subscriber
       discounts, people moving to cheaper plans, currency changes
\`\`\`

Check it's MECE: every change in revenue is a change in subscriber count (via new or cancelled) or in revenue per subscriber. No overlaps, no gaps. ✅

**Step 3: the first number to ask for.** The subscriber count over time:
- If it's **flat**, A and B are unlikely: open C.
- If it **fell**, ask for new versus cancelled to choose between A and B.

Check with small numbers: 1,000 subscribers × 10 dollars = 10,000 dollars. Revenue at 9,200 (−8 percent) could be 920 subscribers × 10 dollars (headcount) or 1,000 × 9.20 dollars (revenue per subscriber). The subscriber count tells you which.

Notice the shape is *identical* to Lagos: a product of two things, one of which changes by "in minus out". Many business cases fit this pattern: customers × spend, stores × sales per store, drivers × hours. Recognise it and you'll frame in seconds. ⚡`,words:["subscription","average revenue per subscriber","cancellation"],quiz:{q:"Revenue fell 8 percent while paying subscribers stayed exactly flat. Which branch do you open?",options:["Fewer new subscribers","More cancellations","Lower revenue per subscriber"],answer:2,why:"With subscribers flat, all of the change must come from revenue per subscriber (discounts, cheaper plans, currency). New and cancelled subscribers balanced out, so A and B close."}},{emoji:"🪤",title:"Traps that sink case interviews",body:`Each of these is common. Here's why it happens and how to dodge it:

1. **Jumping to solutions.** *"Pay drivers more!"* in minute one. *Why:* it feels decisive. *Problem:* it ignores the cause and the budget (306 million naira a week, and wouldn't fix pickups). *Fix:* clarify and frame first.
2. **Fishing for data.** *Why:* more data feels safer. *Problem:* it signals no plan. *Fix:* ask for the one number that splits your tree.
3. **A non-MECE tree.** *Why:* brainstorming produces overlapping ideas. *Problem:* "earnings" and "incentives" as siblings double count; missing branches miss the cause. *Fix:* build the first level from a formula.
4. **Silent arithmetic.** *Why:* nerves, or wanting to look quick. *Problem:* the interviewer can't follow or give credit, and slips go uncaught. *Fix:* formula, numbers, units, out loud.
5. **Not closing branches.** *Problem:* the interviewer can't tell whether you checked or forgot. *Fix:* "this branch is unlikely because..."
6. **Running out of time without a recommendation.** *Why:* analysis is absorbing. *Fix:* always save two minutes; "we're short on time" means recommend now.
7. **No risks or test.** *Problem:* without risks you sound naive; without a test, overconfident. *Fix:* two risks with how to watch them, and a test before a rollout.
8. **Clinging to a wrong branch.** *Fix:* if the evidence turns, say so and switch. Recovering well scores higher than never erring.`,quiz:{q:`A candidate says "25.5" without showing how they got it. What's the problem?`,options:["None, the answer is correct","The interviewer can't follow the reasoning or catch slips, so the candidate gets less credit and risks errors","They should have rounded to 26"],answer:1,why:"Saying '510,000 hours over 20,000 drivers is 25.5' makes the method visible. A bare number hides the reasoning, which is what the interviewer is grading."}},{emoji:"🎤",title:"How this sounds in the interview",body:`**Signpost every step as you enter it:**
> *"Let me clarify first." "Here's how I'd frame it." "Let me dig into this branch." "To recommend..."*

**Check in at transitions:** *"Is there a branch I'm missing?"* It invites the interviewer to steer you, and they often will. 🧭

**Write the tree where it can be seen.** Always.

**If you go down the wrong branch, say so and switch:** *"The numbers don't support this; I'll close it and open C."* Recovering well scores higher than never making a mistake, because real analysis is full of dead ends.

**Company flavours:**
- **Amazon** pushes towards customer impact and a decision with an **owner** (the person responsible for acting).
- **Google** and **Meta** cases often hinge on **metric definitions** and a proposed **experiment** (a test where groups are randomly given different versions, so you can measure the real effect).
- **Large non-tech companies** lean towards a profitability tree and operations.

**Follow-ups to expect:**
- *"What if headcount had fallen instead?"* → Open joining versus leaving; check the sign-up steps and **churn** reasons (churn: customers or drivers leaving).
- *"How would you measure success?"* → A primary metric (hours per driver back near 30) plus guardrails (fulfilment rate).
- *"What if leadership insists on incentives?"* → Size the cost (about 300 million naira a week to close the whole gap) and propose a targeted test, such as incentives only at peak hours in a few zones.

Calm, structured, numerical, decisive. That's what they're picturing in front of their leadership team. 💼`,words:["owner","experiment","churn"],quiz:{q:"Midway through, your numbers show the branch you opened can't explain the drop. What's the best move?",options:["Keep going so you don't look indecisive","Ask the interviewer for the answer","Say the evidence doesn't support it, close the branch, and open the next most promising one"],answer:2,why:"Changing course with a stated reason shows exactly the judgement interviewers want. Clinging to a dead branch wastes time; asking for the answer skips the thinking they're grading."}},{emoji:"🏁",title:"Recap: clarify, frame, analyse, recommend",body:`You've got the full loop:

- 🗣️ **Clarify**: restate the goal in one sentence, **confirm the metric** (hours online, not drivers or trips), and ask about **baseline, period, scope, recent changes and the decision**. **Avoid fishing** for every number; ask only what changes the shape of the problem. **Checkpoint** before framing.
- 🌳 **Frame** with a **MECE** issue tree, ideally from a **formula**: supply = drivers × hours per driver, with drivers changing by joiners minus leavers, giving **fewer joining, more leaving, or the same drivers working fewer hours**. MECE prevents **double counting** and **missed causes**.
- 🧭 **Say which branch you'll open first and why** (the split that closes the most), and **write the tree where the interviewer can see it**.
- 🔬 **Analyse** with **hypothesis, data, calculation, implication**; **do the arithmetic aloud** (600,000 ÷ 20,000 = 30; 510,000 ÷ 20,000 = 25.5) and **close branches explicitly**.
- ⏰ **Short on time?** Prioritise by **impact and confidence**, **name the branches you skip and why**.
- 🎯 **Recommend** a decision with the **quantified reason**, the **two biggest risks** and a **test** (revert the radius in half the zones; watch fulfilment; check competitor pay).

Next up: the **✅ Check**. You'll build the driver tree, list your clarifying questions, and close a case under time pressure. Go crack it! 🎉`,quiz:{q:'Last one! Which first-level tree for "driver supply fell 15 percent" is MECE?',options:["Earnings | incentives | competitors","App problems | driver unhappiness | weather","Fewer joining | more leaving | same drivers working fewer hours"],answer:2,why:"It comes from supply = drivers × hours per driver, with drivers = joiners − leavers, so every change lands in exactly one branch. The others overlap (incentives are part of earnings; unhappiness overlaps app problems) and leave gaps."}}],glossary:[{term:"case interview",meaning:"An interview round where you're given a business situation and reason to a recommendation out loud, asking for data as you go."},{term:"ride-hailing",meaning:"Booking a car and driver through a phone app, as with Uber or Bolt."},{term:"supply",meaning:"In a marketplace, the capacity the providing side offers; for ride-hailing, the hours drivers spend online and available."},{term:"stakeholder",meaning:"The person who will act on your recommendation; in a case interview, the interviewer plays this role."},{term:"metric",meaning:"A precisely defined number, such as total hours drivers spent online per week."},{term:"restate",meaning:"To say the problem back in your own words to check you've understood it."},{term:"baseline",meaning:"The period or value you compare against, such as September's hours."},{term:"scope",meaning:"The boundaries of a problem: which city, which product, which time period."},{term:"budget",meaning:"The money available to spend on a fix."},{term:"fishing",meaning:"Asking for every number up front instead of asking for the data a specific question needs; it signals no plan."},{term:"checkpoint",meaning:"A short pause to check in with the interviewer before moving to the next step."},{term:"issue tree",meaning:"A diagram that splits a problem into branches, and those into smaller branches, until each end point is a testable question. Also called a driver tree."},{term:"branch",meaning:"One part of an issue tree: a possible area where the cause could be, which can split into smaller branches."},{term:"hypothesis",meaning:"A specific, testable explanation, such as 'drivers work fewer hours because earnings per hour fell'."},{term:"MECE",meaning:"Mutually exclusive, collectively exhaustive: branches that don't overlap and together cover every possibility."},{term:"mutually exclusive",meaning:"Not overlapping: nothing can belong to two branches at once, so nothing is counted twice."},{term:"collectively exhaustive",meaning:"Covering everything: together the branches include every possible cause, so nothing is missed."},{term:"double counting",meaning:"Counting the same thing in two places, so the parts add up to more than the whole."},{term:"incentive",meaning:"An extra payment to encourage behaviour, such as a bonus per hour at busy times."},{term:"formula",meaning:"An equation describing how a number is built, such as supply = drivers × hours per driver."},{term:"active driver",meaning:"A driver who was online and available at least once in the period."},{term:"hours per driver",meaning:"Average hours each active driver spends online in a week: total hours divided by active drivers."},{term:"acquisition channel",meaning:"Where new drivers or customers come from, such as adverts, referrals or sign-up events."},{term:"onboarding",meaning:"The steps a new driver or user goes through to get started, such as document checks and training."},{term:"friction",meaning:"Anything that slows down or blocks people from completing a step."},{term:"poaching",meaning:"A competitor luring your drivers or staff away, often with better pay."},{term:"dispatch",meaning:"The app's system for matching drivers to riders."},{term:"revenue",meaning:"The money a business takes in from sales, before costs."},{term:"profit",meaning:"What is left from revenue after costs are paid: profit = revenue − cost."},{term:"funnel",meaning:"A sequence of steps people go through, such as visit, sign up, verify, with some dropping out at each."},{term:"stakeholder map",meaning:"A tree with one branch per group affected by a decision, such as drivers, riders and regulators."},{term:"implication",meaning:"What a result means for your question, such as 'so this branch is likely' or 'so we can close it'."},{term:"ratio",meaning:"One number divided by another, such as trips per hour."},{term:"assumption",meaning:"A number you are guessing, said out loud as a guess, when the real data isn't available."},{term:"recommendation",meaning:"Your proposed decision, with the reason in numbers, the main risks and the next steps."},{term:"test",meaning:"Trying a change in part of the market first, such as half the zones for two weeks, to measure its real effect."},{term:"rollout",meaning:"Releasing a change to everyone."},{term:"guardrail metric",meaning:"A number that must not get worse while you fix the main problem, such as the share of ride requests fulfilled."},{term:"impact",meaning:"How much of the problem a branch or cause could explain."},{term:"confidence",meaning:"How strong the evidence for a branch or conclusion is so far."},{term:"margin",meaning:"The profit made on each sale after its direct costs."},{term:"demand",meaning:"What the other side of a market wants; for ride-hailing, ride requests."},{term:"ride request",meaning:"One time a rider asks the app for a car."},{term:"headcount",meaning:"The number of people in a group, here the number of active drivers."},{term:"naira",meaning:"The currency used in Nigeria, written as an amount followed by naira."},{term:"earnings per hour",meaning:"What a driver makes for each hour online: trips per online hour × pay per trip."},{term:"trips per online hour",meaning:"How many trips a driver completes, on average, in each hour they're online."},{term:"pickup time",meaning:"How long a driver takes to reach the rider after accepting a request."},{term:"trip cycle",meaning:"The full time per trip, from accepting a request to dropping the rider off: 60 minutes divided by trips per hour."},{term:"matching radius",meaning:"How far away the app will look for a driver to send to a rider."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"A popular programming language that reads almost like English; handy as a calculator in interviews."},{term:"variable",meaning:"A name that holds a value so you can use it later, like a labelled jar."},{term:"dictionary",meaning:'A set of name: value pairs in curly brackets, like {"drivers": 20000}.'},{term:"for loop",meaning:"Code that repeats the indented lines once for each item, such as each month."},{term:"f-string",meaning:"Python text written with an f before the quotes, where {} holes are filled with values, optionally formatted."},{term:"fulfilment rate",meaning:"The share of ride requests that end in a completed trip: completed trips divided by requests."},{term:"subscription",meaning:"Paying regularly, such as monthly, to keep using a product."},{term:"average revenue per subscriber",meaning:"Total revenue divided by the number of paying subscribers."},{term:"cancellation",meaning:"A subscriber stopping their regular payments."},{term:"owner",meaning:"The person or team responsible for acting on a decision."},{term:"experiment",meaning:"A test where groups are randomly given different versions, so you can measure the real effect of a change."},{term:"churn",meaning:"Customers, drivers or subscribers leaving; also the rate at which they leave."}]};export{e as default};
