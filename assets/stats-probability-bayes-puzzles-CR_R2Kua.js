const e={id:"stats-probability-bayes-puzzles",unitId:"statistics-probability",order:3,title:"Probability, Bayes and the common interview puzzles",summary:"Probability questions in analyst interviews are a handful of patterns in disguise: conditional probability, Bayes' rule with a base rate, expected value and its linearity, and counting with complements. This lesson builds the rules from coin flips and dice, then uses natural frequencies (imagine 10,000 people) to show why a 95 percent accurate bot detector flags mostly humans when bots are rare. It finishes with the hat-matching puzzle and a simulation you can run to check any answer.",keyPoints:['Probability is a long-run frequency between 0 and 1. Use the complement for "at least one": P(at least one) = 1 - P(none).',"Conditional probability P(A given B) is the share of B cases in which A also happens. P(A given B) and P(B given A) are different numbers; confusing them is the most common probability error.","P(positive given disease) is the test's sensitivity, a property of the test; P(disease given positive) is what the patient wants to know. Bayes' rule links them through the base rate and the overall positive rate.","Solve base-rate problems with natural frequencies: 10,000 users, 1 percent bots gives 100 bots (95 flagged) and 9,900 humans (495 flagged), so only 95 of 590 flagged users, about 16 percent, are bots.","A low base rate dominates the accuracy figure: when the condition is rare, false positives from the large group swamp true positives from the small one.","Expected value is the probability-weighted average of outcomes. The expectation of a sum is the sum of expectations, even when the parts are dependent.",'Hat puzzle: give each of 10 people an indicator for "got own hat", each with probability 1/10; by linearity the expected number of matches is 10 * 1/10 = 1.',"Set up every puzzle the same way: define events, write what you know, draw a tree or 2x2 table, compute, sanity check, and offer to verify with a simulation."],body:"",resources:[{title:"Khan Academy: Probability",url:"https://www.khanacademy.org/math/statistics-probability/probability-library",type:"course",free:!0},{title:"3Blue1Brown: Bayes theorem, the geometry of changing beliefs",url:"https://www.youtube.com/watch?v=HZGCoVF3YvM",type:"video",free:!0},{title:"Seeing Theory: Compound probability and Bayesian inference",url:"https://seeing-theory.brown.edu/compound-probability/index.html",type:"tool",free:!0},{title:"Brilliant: Probability fundamentals (free preview content)",url:"https://brilliant.org/wiki/probability/",type:"article",free:!0}],video:{youtubeId:"lG4VkPoG3ko",title:"The medical test paradox, and redesigning Bayes' rule",channel:"3Blue1Brown"},check:[{q:"A bot classifier is 95 percent accurate and 1 percent of users are bots. A user is flagged. Walk through with natural frequencies why the user is probably not a bot.",rubric:["Take 10,000 users: 100 bots, of which about 95 are flagged","9,900 humans, of which 5 percent, about 495, are flagged","Flagged users are 590 and only 95 are bots, so roughly 16 percent","The low base rate dominates the accuracy figure"]},{q:"Explain the difference between P(positive given disease) and P(disease given positive), and why interviewers set traps around it.",rubric:["The first is test sensitivity, a property of the test; the second is what the patient wants to know","Bayes connects them through the base rate and the overall positive rate","Confusing them is the most common probability error","Set up events explicitly and draw a tree or 2x2 table before computing"]},{q:"How many matching pairs do you expect when 10 people's hats are shuffled and handed back? Explain the linearity trick and why dependence does not break it.",rubric:["Define an indicator for each person getting their own hat, each with probability 1/10","Expectation of a sum is the sum of expectations, giving 10 x 1/10 = 1","Linearity holds even though the indicators are dependent","Offer to verify with a simulation of many random trials"]}],bites:[{emoji:"🧪",title:"The 99 percent test that's usually wrong",body:`A friend takes a home test for a rare illness. It comes back **positive**. The box says the test is *"99 percent accurate"*. Your friend panics: *"So there's a 99 percent chance I have it!"*

Almost everyone's gut agrees. Almost everyone is **wrong**. 😱

If the illness affects only 1 person in 1,000, the real chance your friend is ill is about **2 percent**. Not 99. Two.

How can that be? The trap is mixing up two questions that sound alike:
- *"If someone **is ill**, how likely is a positive test?"* That's a fact about the test.
- *"If someone **tests positive**, how likely are they to be ill?"* That's what your friend wants to know, and it depends hugely on **how rare** the illness is to begin with.

This is the single most tested idea in probability interviews for analysts. And it's everywhere at work: fraud alerts, spam filters, bot detectors and medical screening all have exactly this shape.

**By the end you'll be able to:**
- use the basic rules of probability on coins and dice,
- read conditional probabilities from a table,
- solve "rare condition" problems with an approach that's hard to get wrong: **counting imaginary people**,
- use expected value and a beautiful trick called linearity to crack puzzles that look impossible,
- and check any answer with a short Python simulation.

Probability questions in interviews are a handful of patterns in disguise. Let's learn to see through the disguises. 🥸`,quiz:{q:"Before learning anything: a test catches 99 percent of ill people, and the illness is very rare. A random person tests positive. Is it likely they're ill?",options:["Yes, 99 percent likely","Not necessarily: rarity matters a lot","It's exactly 50/50"],answer:1,why:"The 99 percent is about ill people testing positive, not about positive people being ill. When the illness is rare, most positives can be false alarms, as you'll see."}},{emoji:"🎲",title:"The language of chance",explain:{what:"Probability is a number from 0 to 1 for how often an event happens in the long run; an event is a set of outcomes from the sample space of all possible outcomes.",how:"List the possible outcomes (the sample space), mark the ones that make up your event, and if all outcomes are equally likely, divide the count in the event by the total count.",why:"Clear names for experiments, outcomes and events turn vague word puzzles into precise sums. Naming events is the first step of every interview probability answer."},body:`A few words first, so every puzzle can be stated precisely.

- An **experiment** is anything with an uncertain result: flipping a coin, rolling a die, a user visiting a website.
- An **outcome** is one possible result: heads; a 4.
- The **sample space** is the list of *all* possible outcomes. For a die: 1, 2, 3, 4, 5, 6.
- An **event** is a set of outcomes you care about: "rolling an even number" is the event {2, 4, 6}.
- A **probability** is a number from 0 to 1 for how often an event happens **in the long run**. 0 means impossible, 1 means certain, 0.5 means half the time.

We write **P(A)** for "the probability of event A". When all outcomes are equally likely, you can count:

\`\`\`text
P(event) = number of outcomes in the event ÷ number of outcomes in the sample space

P(even on a die) = 3 ÷ 6 = 0.5        (outcomes 2, 4, 6)
P(more than 4)   = 2 ÷ 6 ≈ 0.333      (outcomes 5, 6)
\`\`\`

"Long run" matters: roll a die 6 times and you might get no sixes at all. Roll it 6 million times and very close to one sixth will be sixes. Probability describes that long-run share. 🎰

Everything in this lesson, from coins to bot detectors, is built from these five words. When a puzzle feels slippery, your first move is always to **name the events** with letters and say what's known.`,words:["experiment","outcome","sample space","event","probability","P(A)"],quiz:{q:"A die is rolled once. What is P(rolling a number less than 3)?",options:["1/6","1/2","1/3"],answer:2,why:"The event is {1, 2}: two outcomes out of six. 2 ÷ 6 = 1/3."}},{emoji:"✖️",title:"Multiplying: two things both happening",explain:{what:"Independent events don't affect each other's chances; for them, the multiplication rule says P(A and B) = P(A) × P(B).",how:"Each step of a tree diagram splits the remaining probability. The chance of a whole path is the product of the chances along it: heads then heads is 0.5 × 0.5 = 0.25.",why:"It lets you combine many simple chances (several flips, several visits) into one, which is the building block of most puzzles. But it only works when the events really are independent."},body:`Two events are **independent** if knowing one happened doesn't change the probability of the other. Two separate coin flips are independent: the coin has no memory. 🪙

For independent events, the **multiplication rule** says:

\`\`\`text
P(A and B) = P(A) × P(B)
\`\`\`

**Two heads in two flips:** 0.5 × 0.5 = **0.25**.

Why multiply? Picture it as a **tree diagram**: a drawing that splits once for each step, with every path being one possible sequence.

\`\`\`text
            ┌─ H  → HH  (0.5 × 0.5 = 0.25)
     ┌─ H ──┤
     │      └─ T  → HT  (0.25)
start┤
     │      ┌─ H  → TH  (0.25)
     └─ T ──┤
            └─ T  → TT  (0.25)
\`\`\`

Half the time the first flip is heads, and *of those*, half the time the second is heads too: a half of a half is a quarter. The four paths are equally likely and add up to 1.

**Three heads in three flips:** 0.5 × 0.5 × 0.5 = 0.125, or 1 in 8.

⚠️ The rule needs independence. If events are linked, multiplying gives the wrong answer. Example: P(rain today) × P(you're late today) ignores that rain *causes* lateness, so it underestimates how often both happen. You'll see real numbers for this in the rain table soon.`,words:["independent","multiplication rule","tree diagram"],quiz:{q:"A fair coin is flipped and a fair die is rolled. What's P(heads and a six)?",options:["1/12","1/8","2/3"],answer:0,why:"The coin and die are independent, so multiply: 1/2 × 1/6 = 1/12."}},{emoji:"🔄",title:'The complement trick for "at least one"',explain:{what:'The complement of an event is "not that event"; P(not A) = 1 − P(A). For "at least one", use 1 − P(none).',how:'Instead of adding up every way to get one or more successes, compute the single way to get none (usually by multiplying independent "no" chances) and subtract it from 1.',why:'"At least one" questions are interview favourites, and the complement turns a messy count into one multiplication and one subtraction.'},body:`The **complement** of event A is "not A": everything else in the sample space. Since something must happen:

\`\`\`text
P(not A) = 1 − P(A)
\`\`\`

This is the secret weapon for any question with **"at least one"** in it. 🗡️ "At least one" has many ways to happen (one, two, three...), but its complement, **"none"**, has exactly one way.

\`\`\`text
P(at least one) = 1 − P(none)
\`\`\`

**At least one head in three flips.** "None" means three tails: 0.5 × 0.5 × 0.5 = 0.125. So:

\`\`\`text
P(at least one head) = 1 − 0.125 = 0.875
\`\`\`

Compare the long way: count every sequence with one or more heads (HTT, THT, TTH, HHT, HTH, THH, HHH): 7 out of 8 = 0.875. Same answer, much more work. 😮‍💨

**At least one six in four rolls of a die.** Each roll has a 5/6 chance of *not* being a six, and the rolls are independent, so:

\`\`\`text
P(no six in four rolls) = 5/6 × 5/6 × 5/6 × 5/6 = (5/6)^4 ≈ 0.482
P(at least one six)     = 1 − 0.482 = 0.518
\`\`\`

(\`(5/6)^4\` means 5/6 multiplied by itself four times.) Just over half! Gamblers in the 1600s bet on exactly this.

**Business example:** a user sees an ad 50 times and clicks with probability 0.02 each time, independently. P(no clicks) = 0.98^50 ≈ 0.364, so P(at least one click) = 1 − 0.364 ≈ **0.636**. Small chances add up over many attempts.`,words:["complement"],quiz:{q:"A machine fails on any given day with probability 0.1, independently. What's P(at least one failure in 2 days)?",options:["0.2","0.01","0.19"],answer:2,why:"P(no failure in 2 days) = 0.9 × 0.9 = 0.81, so P(at least one) = 1 − 0.81 = 0.19. Adding 0.1 + 0.1 = 0.2 double counts the days when both fail."}},{emoji:"➕",title:"Adding: one thing or another",explain:{what:"The addition rule: P(A or B) = P(A) + P(B) − P(A and B), subtracting the overlap that would otherwise be counted twice.",how:"Add the two probabilities, then subtract the probability that both happen. If they can't both happen, there's nothing to subtract.",why:"Adding overlapping probabilities is a very common mistake that gives answers that are too big (even above 1). The subtraction keeps the count honest."},body:`For "A **or** B" (at least one of them happens), use the **addition rule**:

\`\`\`text
P(A or B) = P(A) + P(B) − P(A and B)
\`\`\`

Why the subtraction? Outcomes in **both** A and B get counted twice when you add, once inside P(A) and once inside P(B). Subtracting P(A and B) removes the double count.

**Die example.** A = "even" = {2, 4, 6}. B = "more than 4" = {5, 6}.

\`\`\`text
P(A)       = 3/6
P(B)       = 2/6
P(A and B) = 1/6          (only 6 is in both)
P(A or B)  = 3/6 + 2/6 − 1/6 = 4/6 ≈ 0.667
\`\`\`

Check by listing: A or B = {2, 4, 5, 6}, four outcomes out of six. ✅ Without the subtraction you'd get 5/6, counting the 6 twice.

Think of two overlapping circles of friends at a party. 🎉 To count everyone who's in *either* circle, add both circles, then subtract the people standing in the overlap, or you've greeted them twice.

**Special case:** if A and B **can't both happen** (a die can't show 1 and 2 at once), P(A and B) = 0, and the rule is just P(A) + P(B).

Common slip: adding chances that overlap. "There's a 10 percent chance of failure each day, so 20 percent over two days" double counts the days where both fail. That's why the complement trick (1 − 0.81 = 0.19) is safer for "at least one".`,words:["addition rule"],quiz:{q:"In a class, P(plays football) = 0.5, P(plays tennis) = 0.3, P(both) = 0.1. What's P(football or tennis)?",options:["0.8","0.7","0.9"],answer:1,why:"0.5 + 0.3 − 0.1 = 0.7. Simply adding gives 0.8, which counts the 0.1 who play both twice."}},{emoji:"🌧️",title:"Conditional probability: zooming in",explain:{what:"Conditional probability P(A given B) is the chance of A when we know B happened: the share of B cases in which A also happens.",how:"Restrict to the cases where B happened and count how often A happens among them. As a formula: P(A given B) = P(A and B) ÷ P(B).",why:'Almost every real question is conditional ("given the alert fired, is it fraud?"). And P(A given B) is usually a different number from P(B given A), which is the root of most probability traps.'},body:`**Conditional probability** is the probability of A when we already know B happened. We write **P(A given B)**. The trick: *restrict your attention to the cases where B happened*, and ask how often A happens among those. 🔍

A delivery service recorded 100 deliveries:

| | late | on time | total |
|---|---|---|---|
| rain | 12 | 18 | 30 |
| dry | 7 | 63 | 70 |
| total | 19 | 81 | 100 |

This is a **2x2 table**: two rows (rain, dry) by two columns (late, on time), plus totals.

\`\`\`text
P(late)            = 19 ÷ 100 = 0.19   (all deliveries)
P(late given rain) = 12 ÷ 30  = 0.40   (zoom into the rain row)
P(rain given late) = 12 ÷ 19  ≈ 0.63   (zoom into the late column)
\`\`\`

For P(late given rain), we ignore the 70 dry deliveries entirely: the "world" is now just the 30 rainy ones, and 12 of those were late.

The general formula says the same thing with probabilities:

\`\`\`text
P(A given B) = P(A and B) ÷ P(B)
P(late given rain) = 0.12 ÷ 0.30 = 0.40
\`\`\`

where P(late and rain) = 12 ÷ 100 = 0.12 and P(rain) = 30 ÷ 100 = 0.30. Same answer. ✅

**Look closely:** P(late given rain) = 0.40, but P(rain given late) = 0.63. **Different numbers, answering different questions.** The first asks "of rainy deliveries, how many were late?" The second asks "of late deliveries, how many were in rain?" Swapping them is the #1 probability error, and the next section is about why it matters so much.`,words:["conditional probability","P(A given B)","2x2 table"],quiz:{q:"Using the table, what is P(on time given dry)?",options:["63 ÷ 81","63 ÷ 70 = 0.9","63 ÷ 100"],answer:1,why:"Given dry means zoom into the dry row: 70 deliveries, 63 on time. 63 ÷ 70 = 0.9. Dividing by 81 would be P(dry given on time), the swapped question."}},{emoji:"🔗",title:"Checking independence (don't assume it)",explain:{what:"Checking independence means testing whether knowing B changes the chance of A: independent means P(A given B) = P(A).",how:"Compare P(A) with P(A given B). If they differ (0.19 versus 0.40 for lateness and rain), the events are dependent and the multiplication rule doesn't apply.",why:"Multiplying chances of dependent events gives wrong answers (0.057 instead of 0.12 here). Checking or stating independence is a sign of careful reasoning."},body:`The rain table also teaches a second lesson. Events A and B are independent only if knowing B **doesn't change** the chance of A:

\`\`\`text
independent  means  P(A given B) = P(A)
\`\`\`

Check lateness and rain:

\`\`\`text
P(late)            = 0.19
P(late given rain) = 0.40
\`\`\`

Knowing it rained **more than doubles** the chance of lateness. So lateness and rain are **not independent**. They're **dependent**: one tells you something about the other. ☔

Now see what goes wrong if you wrongly assume independence and use the multiplication rule anyway:

| | Calculation | P(late and rain) |
|---|---|---|
| Wrongly assuming independence | 0.19 × 0.30 | 0.057 |
| Truth from the table | 12 ÷ 100 | 0.12 |

The wrong approach says late-and-rainy happens about 6 times in 100; really it's 12 times. Off by a factor of two! 😬

Real-world events are dependent far more often than people expect: rain and lateness, a user's first and second purchase, two transactions from the same stolen card, errors on a website during an outage.

**The habit:** never assume independence silently. Either **check** it with data (does P(A given B) roughly equal P(A)?) or **state it** out loud as an assumption: *"I'll assume clicks on different days are independent."* Interviewers notice when you do this, and they notice even more when you don't.`,words:["dependent"],quiz:{q:"P(buys) = 0.1 and P(buys given visited twice) = 0.1. What can you conclude?",options:["Buying and visiting twice look independent","Buying and visiting twice are dependent","Nothing at all"],answer:0,why:"Knowing the user visited twice didn't change the chance of buying (0.1 either way), which is exactly what independence means."}},{emoji:"🩺",title:"Base rates, sensitivity and false alarms",explain:{what:"The base rate is how common a condition is before evidence; sensitivity is P(positive given condition); the false positive rate is P(positive given no condition).",how:"Sensitivity and the false positive rate describe the test. The base rate describes the population. Combining all three tells you how many positives are real.",why:`People quote a test's accuracy as if it answered "am I ill given a positive?", but that answer depends heavily on the base rate. Rare conditions mean most alarms are false.`},body:`Back to the medical test. Three numbers describe any test, alarm or detector:

| Term | Meaning | Illness example |
|---|---|---|
| **Base rate** (or prevalence) | how common the condition is *before* any evidence | 1 in 1,000 people (0.001) |
| **Sensitivity** | P(test positive given condition present): how often it catches real cases | 0.99 |
| **False positive rate** | P(test positive given condition absent): how often it raises a false alarm | 0.05 |

A **false positive** is a false alarm: the test says "yes" for someone who doesn't have the condition. A **true positive** is a correct catch.

Notice what the box's "99 percent accurate" really described: the **sensitivity**, a property of the **test**, measured in a lab on people *known* to be ill. It doesn't depend on how common the illness is.

But your friend's question is the reverse: P(ill given positive). That depends on **all three** numbers, especially the base rate. 🎯

Why the base rate matters so much, in a picture: false alarms come from the **healthy** group, and true catches come from the **ill** group. When the illness is rare, the healthy group is *enormous*. Even a small false-alarm rate applied to an enormous group produces a crowd of false positives, which can easily outnumber the true positives from the tiny ill group.

It's like a smoke alarm in a kitchen: 🔥 real fires are rare, burnt toast is common. Most times the alarm goes off, it's toast, even though the alarm is excellent at detecting real fires.

Next: let's put actual counts on this.`,words:["base rate","sensitivity","false positive rate","false positive","true positive"],quiz:{q:"Which number describes the test itself, not the population?",options:["The base rate","The share of positives who are ill","The sensitivity"],answer:2,why:"Sensitivity, P(positive given ill), is measured on people known to be ill, so it's a property of the test. The share of positives who are ill depends on the base rate too."}},{emoji:"👥",title:"Natural frequencies: imagine 100,000 people",explain:{what:'Natural frequencies means stating probabilities as counts of imaginary people ("99 out of 5,094") instead of decimals.',how:"Pick a round population, split it by the base rate, apply the test's rates to each group to get counts, then look only at the group matching the evidence and divide.",why:"Counts make base-rate problems concrete and hard to fumble. They show at a glance why rare conditions produce mostly false positives."},body:`Here's the approach that's hard to get wrong: **natural frequencies**. Instead of juggling decimals, imagine a round number of people and **count**. 🧮

The illness affects 1 in 1,000. The test catches 99 percent of real cases and gives a false positive to 5 percent of healthy people. Imagine **100,000** people:

\`\`\`text
100,000 people
├── 100 ill (1 in 1,000)
│    ├── 99 test positive    (99 percent)
│    └──  1 test negative
└── 99,900 healthy
     ├── 4,995 test positive (5 percent false alarms)
     └── 94,905 test negative
\`\`\`

Each step is simple arithmetic:
- 100,000 ÷ 1,000 = 100 ill; the rest, 99,900, are healthy.
- 99 percent of 100 = 99 true positives.
- 5 percent of 99,900 = 4,995 false positives.

Now **restrict to the evidence**: your friend tested positive, so look only at the positives.

\`\`\`text
all positives = 99 + 4,995 = 5,094
ill positives = 99
P(ill given positive) = 99 ÷ 5,094 ≈ 0.019, about 1.9 percent
\`\`\`

🤯 Of everyone who tests positive, fewer than 2 in 100 are actually ill. False alarms outnumber real cases by about **50 to 1** (4,995 versus 99).

**Sanity check in words:** "False alarms come from the huge healthy group, true alarms from the tiny ill group, so false alarms win."

Is the test useless? No! A positive raised the chance from 0.1 percent (1 in 1,000) to 1.9 percent: about **19 times** more likely. That's why a positive screening test is usually followed by a **second, different test**, not by treatment.`,words:["natural frequencies"],quiz:{q:"Using 100,000 people, how many healthy people test positive?",options:["4,995","99","5,094"],answer:0,why:"There are 99,900 healthy people, and 5 percent of them get a false positive: 0.05 × 99,900 = 4,995. 5,094 is all positives, ill and healthy together."}},{emoji:"🔁",title:"Bayes' rule: the formula behind the counts",explain:{what:"Bayes' rule: P(H given E) = P(E given H) × P(H) ÷ P(E). It turns the chance of evidence given a cause into the chance of the cause given the evidence.",how:"Multiply the sensitivity P(E given H) by the base rate P(H), then divide by the overall chance of the evidence, P(E), which adds up both ways the evidence can occur.",why:`It's the exact bridge between "how good is the test?" and "what does a positive mean for me?", and it explains why the base rate matters so much.`},body:`The counting you just did has a formula, **Bayes' rule**. It turns P(evidence given cause) into P(cause given evidence).

\`\`\`text
P(H given E) = P(E given H) × P(H) ÷ P(E)
\`\`\`

- **H** is the **hypothesis**: the claim you're weighing, here "the person is ill".
- **E** is the **evidence**: what you observed, here "a positive test".
- **P(H)** is the base rate (0.001).
- **P(E given H)** is the sensitivity (0.99).
- **P(E)** is the **overall chance of the evidence**, counting *both* ways it can happen (ill and positive, or healthy and positive):

\`\`\`text
P(E) = P(E given H) × P(H) + P(E given not H) × P(not H)
     = 0.99 × 0.001 + 0.05 × 0.999
     = 0.00099 + 0.04995
     = 0.05094
\`\`\`

Then:

\`\`\`text
P(ill given positive) = 0.99 × 0.001 ÷ 0.05094 = 0.00099 ÷ 0.05094 ≈ 0.0194
\`\`\`

Exactly the 1.9 percent from the counts. ✅ The two approaches are the same calculation: 0.00099 matches 99 out of 100,000, and 0.05094 matches 5,094 out of 100,000.

So **Bayes connects the two conditionals through the base rate and the overall positive rate**: multiply the sensitivity by the base rate, then divide by how often positives happen at all.

The formula is correct but easy to fumble under interview pressure (one misplaced 0.999 and you're lost). That's why many analysts **think in counts** and use the formula only as a check. Use whichever you're steadier with, and say which you're doing.`,words:["Bayes' rule","hypothesis","evidence"],quiz:{q:"In Bayes' rule for a medical test, what is P(E)?",options:["The sensitivity","The overall chance of a positive test, from ill and healthy people combined","The base rate"],answer:1,why:"P(E) counts every way a positive can happen: ill people testing positive plus healthy people with false alarms. Here it's 0.05094."}},{emoji:"🤖",title:"Worked example: is the flagged user a bot?",explain:{what:"A full base-rate problem: a 95 percent accurate bot classifier with 1 percent bots gives only about a 16 percent chance that a flagged user is a bot.",how:"Define events, take 10,000 users, split into 100 bots and 9,900 humans, flag 95 bots and 495 humans, then divide bots among the 590 flagged: 95 ÷ 590 ≈ 0.16.",why:'This exact question is an interview classic. Walking through the counts step by step shows clear reasoning and avoids the trap of answering "95 percent".'},body:`The interview version: **"A bot classifier is 95 percent accurate and 1 percent of users are bots. A user is flagged. How likely is it to be a bot?"**

A **classifier** is a program that sorts things into groups, here "bot" or "human". (A **bot** is an automated program pretending to be a person.)

First, a **clarifying question** (a question to pin down what's meant): take "95 percent accurate" to mean it flags 95 percent of bots and wrongly flags 5 percent of humans. Ask the interviewer to confirm; it earns credit.

**Step 1: define events.** B = user is a bot. F = user is flagged.
Known: P(B) = 0.01, P(F given B) = 0.95, P(F given not B) = 0.05. Wanted: **P(B given F)**.

**Step 2: pick a round population.** 10,000 users.

**Step 3: split by the base rate.** 1 percent of 10,000 = **100 bots**; the other **9,900 are humans**.

**Step 4: apply the classifier to each group.** 95 percent of 100 bots = 95 flagged. 5 percent of 9,900 humans = 495 flagged.

| | flagged | not flagged | total |
|---|---|---|---|
| bots | 95 | 5 | 100 |
| humans | 495 | 9,405 | 9,900 |
| total | **590** | 9,410 | 10,000 |

**Step 5: restrict to the evidence.** The user is flagged, so look only at the flagged column: 590 users, of whom 95 are bots.

\`\`\`text
P(B given F) = 95 ÷ 590 ≈ 0.161, about 16 percent
\`\`\`

**Step 6: check with the formula.**

\`\`\`text
0.95 × 0.01 ÷ (0.95 × 0.01 + 0.05 × 0.99) = 0.0095 ÷ 0.059 ≈ 0.161
\`\`\`

Same answer. ✅ So a flagged user is **probably not a bot**: about five in six flagged users are humans. 😮`,words:["classifier","bot","clarifying question"],quiz:{q:"Same classifier, but 10 percent of users are bots. Out of 10,000 users, what share of flagged users are bots?",options:["About 16 percent","About 95 percent","About 68 percent"],answer:2,why:"1,000 bots → 950 flagged; 9,000 humans → 450 flagged. 950 ÷ (950 + 450) = 950 ÷ 1,400 ≈ 0.68. A higher base rate makes a flag far more trustworthy."}},{emoji:"⚖️",title:"Why the base rate wins",explain:{what:"When a condition is rare, false positives from the large group swamp true positives from the small group, so the base rate dominates a test's accuracy.",how:"Compare 5 percent of 9,900 humans (495) with 95 percent of 100 bots (95). Raising the base rate to 10 or 50 percent flips the balance, raising precision to 68 or 95 percent.",why:"It explains why fraud alerts and bot flags are mostly false alarms, and leads to sensible actions: review instead of ban, combine signals, or raise the threshold."},body:`Why did a 95-percent-accurate classifier produce mostly wrong flags? Put the two sources of flags side by side:

\`\`\`text
true flags  = 95%  of a SMALL group  (100 bots)    = 95
false flags = 5%   of a HUGE group   (9,900 humans) = 495
\`\`\`

The human group is **99 times larger** than the bot group. So even a small 5 percent false-alarm rate, applied to that huge group, outnumbers 95 percent of the tiny group, about **5 to 1**. **The low base rate dominates the accuracy figure.** 🏋️

Watch how the answer changes with the base rate alone (same 95 percent and 5 percent rates, 10,000 users):

| share of bots | bots flagged | humans flagged | P(bot given flagged) |
|---|---|---|---|
| 1% | 95 | 495 | 95 ÷ 590 ≈ 16% |
| 10% | 950 | 450 | 950 ÷ 1,400 ≈ 68% |
| 50% | 4,750 | 250 | 4,750 ÷ 5,000 = 95% |

Same classifier, wildly different meaning of a flag! Only when bots are half the users does "95 percent accurate" mean "95 percent of flags are right".

**The share of flags that are correct** has a name: **precision**. Here, precision is 16 percent at a 1 percent base rate.

**Practical follow-ups an interviewer will love:**
- Don't ban flagged users automatically; use the flag to **prioritise manual review**.
- **Combine** it with a second, independent signal (like the medical second test).
- Raise the classifier's **threshold** (the score it needs before flagging), which cuts false alarms at the cost of missing some bots.

Each one is a way to make the evidence stronger than the base rate is weak.`,words:["precision","threshold"],quiz:{q:"A fraud detector has the same 95/5 rates, and 0.1 percent of transactions are fraud. Compared with the 1 percent bot case, its precision will be...",options:["Lower","Higher","The same"],answer:0,why:"A rarer condition means the false alarms from the huge honest group dominate even more, so a smaller share of flags are real: precision drops (to under 2 percent here)."}},{emoji:"🐍",title:"Checking the answer with a simulation",explain:{what:"A simulation (Monte Carlo) estimates a probability by generating many random trials on a computer and counting outcomes.",how:"For each of 100,000 pretend users, randomly decide bot or human using the base rate, randomly decide flagged using the right rate, and count. Bots flagged ÷ all flagged estimates P(bot given flagged).",why:"It checks a pen-and-paper answer independently, and it works even for puzzles too messy for a formula."},body:"A **simulation** (also called **Monte Carlo**, after the casino 🎰) estimates a probability by generating many random trials on a computer and counting. Here it is in **Python**, a programming language:\n\n```python\nimport random\n\nrandom.seed(3)\nflagged = 0\nbots_flagged = 0\nfor _ in range(100_000):\n    is_bot = random.random() < 0.01\n    if is_bot:\n        flag = random.random() < 0.95\n    else:\n        flag = random.random() < 0.05\n    if flag:\n        flagged += 1\n        if is_bot:\n            bots_flagged += 1\nprint(bots_flagged / flagged)\n```\n\nLine by line:\n- `import random` brings in Python's random-number toolkit. `random.seed(3)` fixes the random sequence so the result is repeatable.\n- `flagged = 0` and `bots_flagged = 0` start two counters at zero.\n- `for _ in range(100_000):` is a **for loop**: it repeats the indented lines 100,000 times, once per simulated user (`_` is a throwaway name).\n- `random.random()` gives a random decimal between 0 and 1, so `random.random() < 0.01` is **True** about 1 percent of the time. That decides whether this user is a bot.\n- `if is_bot:` ... `else:` is a choice: **if** the condition is true, run the first block; otherwise run the `else` block. A bot is flagged with probability 0.95, a human with 0.05.\n- `flagged += 1` adds one to the counter (`+=` means \"add to what's already there\"). If the flagged user is also a bot, `bots_flagged` goes up too.\n- The last line divides: the share of flagged users who are bots.\n\nWith seed 3 it printed about **0.163**, close to the exact 0.161. More trials would get closer still.\n\nOffering a simulation in an interview isn't a dodge; it's what working analysts do to check a tricky answer. 💪",words:["simulation","Monte Carlo","Python","for loop","if","+="],quiz:{q:"In the code, what does `random.random() < 0.05` represent for a human?",options:["A 5 percent chance of being flagged","A 95 percent chance of being flagged","The base rate of bots"],answer:0,why:"random.random() is between 0 and 1, so it's below 0.05 about 5 percent of the time: the false positive rate for humans."}},{emoji:"🪤",title:"The swapped-conditional trap",explain:{what:"The swapped-conditional trap is confusing P(positive given disease), the test's sensitivity, with P(disease given positive), what the patient wants to know.",how:"The first is measured on people known to be ill; the second depends on the base rate and the overall positive rate, linked by Bayes' rule. Naming events, writing both conditionals and drawing a table keeps them apart.",why:"It's the most common probability error, the two sound identical in plain English, and mixing them up leads to harmful decisions, so interviewers test it deliberately."},body:`Put the two numbers from the illness example side by side:

| | Value | What it is | Depends on base rate? |
|---|---|---|---|
| P(positive given disease) | 0.99 | the test's **sensitivity**, a property of the test | no |
| P(disease given positive) | 0.019 | what the **patient** wants to know | yes, heavily |

**Bayes connects them** through the base rate and the overall positive rate: 0.99 × 0.001 ÷ 0.05094 ≈ 0.019.

**Why do interviewers set traps around this?** Because the two sound the same in English: *"the test is 99 percent accurate for the disease"* could be read either way. And confusing them causes real harm 💥:
- unnecessary, frightening medical treatment,
- banning genuine users flagged as bots,
- freezing legitimate payments flagged as fraud.

Confusing P(A given B) with P(B given A) is **the most common probability error** there is. It has a name in courtrooms too ("the prosecutor's fallacy"), where "the chance of this evidence if innocent is tiny" gets misheard as "the chance of innocence is tiny".

**The defence is mechanical, not clever:**
1. **Name the events** with letters (D = disease, + = positive).
2. **Write which conditional you have** ("I have P(+ given D)") and **which you want** ("I want P(D given +)").
3. **Draw a tree diagram or a 2x2 table** before computing anything.
4. Compute, then **sanity check** (a quick "does this make sense?" test) in words.

If you follow those steps every time, the trap can't catch you, because you never let the two conditionals blur together. ✍️`,words:["sanity check"],quiz:{q:`A spam filter catches 98 percent of spam. Someone says "so a flagged email is 98 percent likely to be spam". What's wrong?`,options:["Nothing, that's right","They swapped P(flagged given spam) for P(spam given flagged), which also depends on how common spam is and the false alarm rate","Spam filters can't be measured"],answer:1,why:"98 percent is the sensitivity, P(flagged given spam). P(spam given flagged) needs the base rate of spam and the false positive rate, combined with Bayes' rule."}},{emoji:"💰",title:"Expected value: the long-run average",explain:{what:"A random variable is a number that depends on chance; its expected value is the long-run average, each value times its probability, added up.",how:"List the possible values and their probabilities, multiply each pair, and add. For a fair die: (1 + 2 + ... + 6) × 1/6 = 3.5. Waiting for a success with chance p takes 1 ÷ p attempts on average.",why:`Expected value turns uncertain outcomes into one comparable number ("40 cents per play"), and it's the tool behind the most elegant interview puzzles.`},body:`New pattern. A **random variable** is a number that depends on chance: the value a die shows, the money a game pays, the number of people who get their own hat back.

Its **expected value** is the **long-run average**: each possible value times its probability, all added up. We write it E(X).

**A fair die:**

\`\`\`text
E(die) = 1 × 1/6 + 2 × 1/6 + 3 × 1/6 + 4 × 1/6 + 5 × 1/6 + 6 × 1/6
       = (1 + 2 + 3 + 4 + 5 + 6) × 1/6
       = 21 ÷ 6 = 3.5
\`\`\`

You can never *roll* 3.5, but averaged over thousands of rolls, that's where you'll land. 🎲

**A game:** pays 10 dollars with probability 0.2, costs you 2 dollars otherwise (probability 0.8).

\`\`\`text
E(game) = 10 × 0.2 + (−2) × 0.8 = 2 − 1.6 = 0.4 dollars per play
\`\`\`

Positive, so on average you win 40 cents per play. Play 1,000 times and expect to be about 400 dollars up (with some luck either way).

**Waiting for a success.** If each try succeeds with probability p, the expected number of attempts until the first success is **1 ÷ p**.

| Situation | p | Expected attempts |
|---|---|---|
| rolling a six | 1/6 | 1 ÷ (1/6) = 6 |
| a coin landing heads | 1/2 | 2 |
| a 2 percent click | 0.02 | 50 |

Expected value is how businesses price insurance, judge promotions and compare options: *"on average, what does this give us per customer?"* 📊`,words:["random variable","expected value"],quiz:{q:"A raffle ticket wins 50 dollars with probability 0.01 and nothing otherwise. What's its expected value?",options:["0.50 dollars","50 dollars","5 dollars"],answer:0,why:"50 × 0.01 + 0 × 0.99 = 0.50. If the ticket costs more than 50 cents, buying it loses money on average."}},{emoji:"🧲",title:"Linearity: the rule that ignores dependence",explain:{what:"Linearity of expectation: the expected value of a sum equals the sum of the expected values, E(X + Y) = E(X) + E(Y), even when X and Y are dependent.",how:"Split the quantity you want into simple parts, find each part's expected value separately, and add them. How the parts depend on each other doesn't matter.",why:"It turns problems with messy dependence (where most rules fail) into a few easy sums, which is exactly how many famous interview puzzles are solved."},body:`Here's a rule so useful it feels like cheating. **Linearity of expectation** says:

\`\`\`text
E(X + Y) = E(X) + E(Y)
\`\`\`

The expected value of a sum is the sum of the expected values. ✨

**Easy example:** the total of two dice. E(first) = 3.5, E(second) = 3.5, so E(total) = 3.5 + 3.5 = **7**. No need to list all 36 combinations.

**Now the magic part: it holds even when X and Y are dependent.** Most probability rules (like multiplying) need independence. This one doesn't. 🤯

**Dependent example.** Roll **one** die. Let X be the number shown, and Y be **7 minus** the number shown (so if X is 2, Y is 5). X and Y are completely dependent: knowing X tells you Y exactly.

\`\`\`text
E(Y) = 7 − 3.5 = 3.5
E(X + Y) = E(X) + E(Y) = 3.5 + 3.5 = 7
\`\`\`

Check directly: X + Y is always exactly 7, whatever the roll, so its expected value is obviously 7. ✅ Linearity got it right despite total dependence.

**Why does it work?** Averages simply add up. If you average X over many trials, and average Y over the same trials, the average of their sums is the sum of their averages. Nothing about *how* X and Y are linked enters that arithmetic.

**Why it matters:** it lets you break a scary count into tiny pieces, find each piece's expected value (often trivial), and just add. You don't need to understand how the pieces interact. That's the key to puzzles that look impossible, like the one coming next. 🎩`,words:["linearity of expectation"],quiz:{q:"Three dice are rolled. What is the expected total?",options:["10.5","18","3.5"],answer:0,why:"Each die has expected value 3.5, and by linearity the expected total is 3.5 + 3.5 + 3.5 = 10.5. No need to list all 216 combinations."}},{emoji:"🎩",title:"The hat puzzle",explain:{what:"The hat puzzle asks how many of n people expect to get their own hat back after a random shuffle; the answer is 1, found with indicators and linearity.",how:"Give each person an indicator (1 if they get their own hat). Each has probability 1/10, so expected value 1/10. Adding ten of them by linearity gives 10 × 1/10 = 1.",why:"It shows how linearity cracks a problem that looks like it needs millions of cases, and that it works even though the indicators are dependent."},body:`**Ten people throw their hats in a pile. The hats are shuffled and handed back at random. How many people do you expect to get their own hat?**

The slow, list-everything way: list every possible shuffle. There are 10 × 9 × 8 × ... × 1 = **3,628,800** of them. 😵 No thanks.

The linearity way: build the count from tiny pieces.

**Step 1: an indicator for each person.** An **indicator** is a random variable that is 1 if an event happens and 0 if not. Let I₁ be 1 if person 1 gets their own hat, 0 otherwise. Same for I₂ up to I₁₀.

**Step 2: each indicator's expected value.** Person 1's returned hat is equally likely to be any of the 10 hats, so P(own hat) = 1/10. An indicator's expected value equals its event's probability:

\`\`\`text
E(I₁) = 1 × 1/10 + 0 × 9/10 = 1/10
\`\`\`

The same is true for every person.

**Step 3: add with linearity.** The total number of matches is I₁ + I₂ + ... + I₁₀. So:

\`\`\`text
E(matches) = 1/10 + 1/10 + ... + 1/10   (ten times)
           = 10 × 1/10 = 1
\`\`\`

**One match, on average.** 🎉

**But aren't the indicators dependent?** Yes! If nine people got their own hats, the tenth *must* too (only their hat is left). Linearity doesn't care, as you saw in the last section.

**Bonus:** the answer is 1 for **any** number of people. With n people, each indicator has expected value 1/n, and n × 1/n = 1. A hundred people, a million people: still one match expected. 🤯`,words:["indicator"],quiz:{q:"Twenty people shuffle their hats. How many do you expect to get their own hat?",options:["2","1","20"],answer:1,why:"Each of 20 indicators has probability 1/20, so by linearity the expected total is 20 × 1/20 = 1. It's 1 for any group size."}},{emoji:"🔀",title:"Simulating the hat puzzle",explain:{what:"A simulation that shuffles 10 hats 100,000 times and averages the number of people who get their own hat back.",how:"Number the hats 0 to 9, shuffle them, count positions where the person's number equals the hat's number, repeat many times and average.",why:"It independently confirms the linearity answer of 1, and offering this kind of check shows an interviewer you verify your reasoning."},body:"Always offer to verify a slick answer. Here's a simulation of many random hat shuffles:\n\n```python\nimport random\n\ndef matches(n):\n    hats = list(range(n))\n    random.shuffle(hats)\n    return sum(1 for person, hat in enumerate(hats) if person == hat)\n\nrandom.seed(3)\ntrials = 100_000\nprint(sum(matches(10) for _ in range(trials)) / trials)\n```\n\nLine by line:\n- `def matches(n):` creates a **function**: a named, reusable recipe. This one takes a number of people `n` and returns how many got their own hat in one random shuffle.\n- `hats = list(range(n))` makes a **list** (an ordered collection) of hats numbered 0 to 9, where hat i belongs to person i. (`range(n)` counts 0, 1, ..., n − 1.)\n- `random.shuffle(hats)` mixes the list into a random order, like handing hats back at random.\n- `enumerate(hats)` pairs each position (the person) with the hat they received. The `sum(1 for ... if person == hat)` adds 1 for every person whose hat number matches their own number: the count of matches.\n- `return` hands that count back to whoever used the function.\n- `random.seed(3)` makes the run repeatable; `trials = 100_000` sets how many shuffles to try.\n- The last line runs `matches(10)` 100,000 times, adds up all the matches, and divides by the number of trials: the average number of matches.\n\nIt prints about **1.003**. ✅ Matches the exact answer of 1.\n\nThe pattern for any puzzle: **set up** the events, **solve** with the right trick, **check** with a quick simulation of many random trials. If the simulation disagrees, one of them has a mistake, and finding which one is how you learn.",words:["function","list","return"],quiz:{q:"If you changed `matches(10)` to `matches(50)`, roughly what would the program print?",options:["About 5","About 50","About 1"],answer:2,why:"Linearity says the expected number of matches is n × 1/n = 1 for any n, so the simulation would still print about 1."}},{emoji:"🚪",title:"Other classic puzzles, briefly",explain:{what:"Three classic puzzles: the birthday problem, Monty Hall, and two children, each solved by a pattern you already know.",how:`Birthday: 1 minus the product of "all different" chances. Monty Hall: the host's informed choice makes switching win 2/3. Two children: list the sample space BB, BG, GB after ruling out GG.`,why:"Interviewers reuse these classics. Recognising the pattern (complement, conditioning, sample space) lets you solve variants you've never seen."},body:`A few more famous puzzles, each one a pattern you already know.

**🎂 The birthday problem.** With 23 people in a room, what's the chance at least two share a birthday? Pattern: **complement plus multiplication**.

\`\`\`text
P(all different) = 365/365 × 364/365 × 363/365 × ... × 343/365 ≈ 0.493
P(at least one shared) = 1 − 0.493 ≈ 0.507
\`\`\`

Just over half, with only 23 people! 🤯 (Each new person must avoid all earlier birthdays: the second avoids 1, the third avoids 2, and so on down to the 23rd avoiding 22.) It's surprising because there are so many *pairs*: 23 people make 253 pairs.

**🐐 Monty Hall.** Three doors: one car, two goats. You pick a door. The host, who **knows** where the car is, opens a *different* door showing a goat, and offers a switch. Should you? **Yes: switching wins 2/3 of the time.** Your first pick was right only 1/3 of the time; the host's choice isn't random (he never reveals the car), so his action carries information. Pattern: **conditioning on informative evidence**. If in doubt, simulate it!

**👦 Two children.** A family has two children, and you're told *"at least one is a boy"*. What's the chance both are boys? Pattern: **write out the sample space**. Equally likely possibilities: BB, BG, GB, GG. "At least one boy" rules out GG, leaving BB, BG, GB. Only BB has two boys:

\`\`\`text
P(both boys given at least one boy) = 1 ÷ 3
\`\`\`

Not 1/2, which is the gut answer.

Notice the theme: every "trick" puzzle is one of a few patterns (complement, conditioning, sample space, linearity). Name the pattern out loud, and you're halfway done. 🧭`,words:["birthday problem","Monty Hall"],quiz:{q:"In Monty Hall, why does switching win 2/3 of the time?",options:["Because the host's door choice is random","Because two doors are left, so it's 50/50","Because your first pick was right only 1/3 of the time and the host never reveals the car"],answer:2,why:"Your first pick wins 1/3 of the time. The other 2/3 of the time the car is behind one of the other doors, and the host (who knows) opens the goat one, so switching gets the car."}},{emoji:"🚧",title:"Traps beginners fall into",body:`The mistakes that catch almost everyone:

1. **Swapping the conditional.** Treating P(positive given ill) as P(ill given positive). Write both with letters and say which one you have and which you want.
2. **Ignoring the base rate.** Rare conditions make most positives false. Start every such problem by **splitting the population by the base rate** (10,000 users → 100 bots, 9,900 humans).
3. **Assuming independence.** Multiplying chances of related events (rain and lateness) gives wrong answers: 0.057 instead of the true 0.12. Check it or state it.
4. **Adding probabilities that overlap.** P(A or B) needs the subtraction of P(A and B) unless they can't both happen. "10 percent a day, so 20 percent over two days" is wrong.
5. **Thinking linearity needs independence.** It doesn't; that's its power (the hat puzzle's indicators are dependent).
6. **Racing to a number.** Interviewers grade the setup. Define events, draw the tree or table, *then* compute.
7. **Taking "accurate" at face value.** "95 percent accurate" could mean several things. Ask what it measures: catching bots, or avoiding false alarms, or both.
8. **Forgetting the sanity check.** After computing, say in words why the answer makes sense ("false alarms from the big group swamp true catches from the small one").`,quiz:{q:`You're told "a test is 90 percent accurate". What's the best first move?`,options:["Answer 90 percent","Ask whether that means it catches 90 percent of real cases, avoids false alarms 90 percent of the time, or both","Assume it's 50 percent"],answer:1,why:'"Accurate" is ambiguous. Pinning down sensitivity and the false positive rate with a clarifying question is the right setup before any Bayes calculation.'}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Use the same routine for every probability puzzle:**
1. **Restate and clarify.** *"So 1 percent of users are bots, the classifier catches 95 percent of bots, and wrongly flags 5 percent of humans? Let me check I've got that right."*
2. **Define events** with letters.
3. **Announce the approach.** *"I'll use 10,000 imaginary users so the numbers are concrete."*
4. **Draw the tree or 2x2 table**, then compute.
5. **Sanity check in one sentence.** *"Only about 16 percent of flagged users are bots, because the human group is 99 times larger, so its 5 percent false alarms swamp the true catches."*
6. **Offer a simulation** to verify.

**Follow-ups to expect:**
- *"How would you improve precision?"* Raise the threshold, add a second independent signal, or send flagged users to manual review rather than banning them.
- *"What's the difference between sensitivity and P(bot given flagged)?"* Sensitivity is a property of the classifier; P(bot given flagged) is what we want to know. Bayes links them through the base rate and the overall flag rate.
- *"What if bots were 10 percent of users?"* Then 950 of 1,400 flags are bots, about 68 percent: the base rate changes everything.

**For expected-value puzzles:** name the trick, *"indicators and linearity of expectation"*, say that **it works despite dependence**, give the number (10 × 1/10 = 1), and offer to verify with a simulation of many random trials.

Interviewers are grading **the setup and the explanation** more than the final number. A clear table with a small arithmetic slip beats a lucky correct guess. 💪`,quiz:{q:"Which answer to the bot question would impress an interviewer most?",options:['"95 percent, since the classifier is 95 percent accurate."','"With 10,000 users: 100 bots, 95 flagged; 9,900 humans, 495 flagged; so 95 of 590, about 16 percent. The low base rate dominates. I could check it with a quick simulation."',`"It's impossible to know."`],answer:1,why:'It sets up natural frequencies, computes clearly, explains why in one sentence, and offers verification. "95 percent" is the swapped-conditional trap.'}},{emoji:"🏁",title:"Recap: patterns in disguise",body:`Here's what you've got now:

- 🎲 **Probability** is a long-run frequency from 0 to 1. For **"at least one"**, use **1 − P(none)**.
- ✖️ Multiply for **independent** events; ➕ add with the overlap subtracted for "or". Never assume independence silently.
- 🌧️ **P(A given B)** restricts to the cases where B happened. It is **not** P(B given A).
- 🩺 **Sensitivity**, P(positive given disease), is a property of the test; **P(disease given positive)** is what the patient wants, and it depends on the **base rate**.
- 🔁 **Bayes' rule** links them: P(H given E) = P(E given H) × P(H) ÷ P(E).
- 👥 **Natural frequencies** make it safe: 10,000 users, 1 percent bots → 100 bots (95 flagged), 9,900 humans (495 flagged) → 95 of 590 flagged, **about 16 percent**.
- ⚖️ A **low base rate dominates the accuracy figure**: false alarms from the big group swamp true catches from the small one.
- 💰 **Expected value** is a probability-weighted average; **linearity** holds even for dependent parts, so the hat puzzle gives 10 × 1/10 = **1** match, for any group size.
- 🧭 Routine: **define events, draw a tree or table, compute, sanity check, simulate.**

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! 2 percent of users are bots; a classifier flags 95 percent of bots and 5 percent of humans. Out of 10,000 users, about how many flagged users are bots?",options:["190 of 680, about 28 percent","95 percent of them","490 of 680"],answer:0,why:"200 bots → 190 flagged; 9,800 humans → 490 flagged. Total flagged 680, of which 190 are bots: about 28 percent. Doubling the base rate raised the share, but most flags are still humans."}}],glossary:[{term:"experiment",meaning:"Anything with an uncertain result, such as flipping a coin or a user visiting a website."},{term:"outcome",meaning:"One possible result of an experiment, such as heads, or rolling a 4."},{term:"sample space",meaning:"The list of all possible outcomes of an experiment; for a die, 1 to 6."},{term:"event",meaning:"A set of outcomes you care about, such as rolling an even number."},{term:"probability",meaning:"A number from 0 to 1 for how often an event happens in the long run; 0 is impossible, 1 is certain."},{term:"P(A)",meaning:"Shorthand for the probability of event A."},{term:"independent",meaning:"Describes events where knowing one happened does not change the chance of the other, like two coin flips."},{term:"multiplication rule",meaning:"For independent events, P(A and B) = P(A) × P(B)."},{term:"tree diagram",meaning:"A drawing that splits once for each step of a chance process, so every path is one possible sequence of results."},{term:"complement",meaning:'The event "not A"; its probability is 1 − P(A).'},{term:"addition rule",meaning:"P(A or B) = P(A) + P(B) − P(A and B); the subtraction removes outcomes counted twice."},{term:"conditional probability",meaning:"The probability of one event when we already know another happened."},{term:"P(A given B)",meaning:"The probability of A among only the cases where B happened; P(A and B) ÷ P(B)."},{term:"2x2 table",meaning:"A table with two rows and two columns of counts (such as bot or human by flagged or not), plus totals."},{term:"dependent",meaning:"Describes events where knowing one changes the chance of the other, such as rain and late deliveries."},{term:"base rate",meaning:"How common something is before any evidence, such as 1 in 1,000 people having an illness; also called prevalence."},{term:"sensitivity",meaning:"The probability a test is positive when the condition is really present: how often it catches real cases."},{term:"false positive rate",meaning:"The probability a test is positive when the condition is absent: how often it raises a false alarm."},{term:"false positive",meaning:"A false alarm: a positive result for someone who does not have the condition."},{term:"true positive",meaning:"A correct catch: a positive result for someone who really has the condition."},{term:"natural frequencies",meaning:"Stating probabilities as counts of imaginary people, such as 99 out of 5,094, rather than as decimals."},{term:"Bayes' rule",meaning:"The formula P(H given E) = P(E given H) × P(H) ÷ P(E), which reverses a conditional probability using the base rate."},{term:"hypothesis",meaning:'The claim you are weighing up, such as "this person is ill".'},{term:"evidence",meaning:"What you observed, such as a positive test or a bot flag."},{term:"classifier",meaning:"A program that sorts things into groups, such as labelling each user as bot or human."},{term:"bot",meaning:"An automated program that pretends to be a human user."},{term:"clarifying question",meaning:"A question asked to pin down exactly what a problem means before solving it."},{term:"precision",meaning:"The share of flagged cases that are really positive, such as 95 of 590 flagged users being bots."},{term:"threshold",meaning:"The score a classifier needs before it flags something; raising it means fewer flags and fewer false alarms."},{term:"simulation",meaning:"Estimating an answer by generating many random trials on a computer and counting what happens."},{term:"Monte Carlo",meaning:"Another name for simulation with random trials, named after the famous casino."},{term:"Python",meaning:"A popular programming language for writing instructions a computer follows."},{term:"for loop",meaning:"Python code written for item in items: that repeats the indented lines once for each item."},{term:"if",meaning:"The Python word for a choice: if a condition is true, run the indented lines; else run other lines."},{term:"+=",meaning:"Shorthand for adding to what is already there: count += 1 means count = count + 1."},{term:"sanity check",meaning:"A quick test of whether an answer makes sense, often explained in one plain sentence."},{term:"random variable",meaning:"A number that depends on chance, such as the value a die shows."},{term:"expected value",meaning:"The long-run average of a random variable: each possible value times its probability, added up."},{term:"linearity of expectation",meaning:"The rule that the expected value of a sum is the sum of the expected values, even when the parts are dependent."},{term:"indicator",meaning:"A random variable that is 1 if an event happens and 0 if not; its expected value equals the event's probability."},{term:"function",meaning:"A named, reusable recipe of instructions; in Python you create one with def."},{term:"list",meaning:"An ordered collection of items in Python, written in square brackets."},{term:"return",meaning:"Inside a Python function, hands a result back to whoever used the function."},{term:"birthday problem",meaning:"The puzzle showing that with just 23 people there is about a 51 percent chance two share a birthday."},{term:"Monty Hall",meaning:"The puzzle where switching doors after the host reveals a goat wins two times in three."}]};export{e as default};
