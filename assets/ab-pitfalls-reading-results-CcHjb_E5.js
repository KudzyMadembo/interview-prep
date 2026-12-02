const e={id:"ab-pitfalls-reading-results",unitId:"experimentation-ab",order:3,title:"Pitfalls and reading A/B results",summary:"Most experiments that lead to a wrong decision were read badly, not designed badly. This lesson covers the traps interviewers probe: peeking and early stopping, novelty and primacy, sample ratio mismatch, multiple comparisons, and interference between users, each with numbers and code you can check. It ends with a fixed order for reading a results table and a full annotated readout.",keyPoints:["Peeking daily and stopping at the first p below 0.05 inflated false positives from 5 to about 20 percent in a simulation; fix the duration or use a sequential method.","Novelty shows up as a lift that decays by week of exposure and is concentrated in returning users; primacy is the reverse, with effects growing later.","A sample ratio mismatch (for example 500,000 vs 496,000, p about 0.00006) means something removes users from one arm; the lift is confounded and the test is invalid until explained.","Thirty comparisons at 5 percent produce about 1.5 false positives by chance; the pre-registered primary decides and other wins are hypotheses or need correction.","Interference in marketplaces and social products biases user-level tests; cluster randomisation or switchbacks fix it at a cost in power.","Read results in order: validity, primary with confidence interval, guardrails, diagnostics, segments, then a decision with stated uncertainty."],body:"",resources:[{title:"Evan Miller: How not to run an A/B test",url:"https://www.evanmiller.org/how-not-to-run-an-ab-test.html",type:"article",free:!0},{title:"Trustworthy Online Controlled Experiments: companion site",url:"https://experimentguide.com/",type:"book",free:!0},{title:"Evan Miller: Chi-squared test calculator",url:"https://www.evanmiller.org/ab-testing/chi-squared.html",type:"tool",free:!0},{title:"Khan Academy: Inference for categorical data (chi-square)",url:"https://www.khanacademy.org/math/statistics-probability/inference-categorical-data-chi-square-tests",type:"course",free:!0}],video:{youtubeId:"dLwH1kp03kE",title:"A/B Testing Mistakes to Avoid in Your Data Science Interview: Tips and Tricks!",channel:"Emma Ding"},check:[{q:"You planned 50/50 and observe 500,000 versus 496,000 users. Why is this a problem even though it looks close, and what do you do with the metric readout?",rubric:["A chi-squared test shows this imbalance is extremely unlikely by chance","Something systematically removes users from one arm: bot filters, crashes, logging drops, caching","Any lift is confounded by whoever went missing","Treat the test as invalid until the SRM is explained and fixed"]},{q:"A redesigned button shows a 10 percent lift in week one and 1 percent by week three. Name the effect and describe how you would have detected it earlier.",rubric:["Novelty effect: users click new things because they are new","Compare lift by week of exposure and split new versus returning users","Run at least two weeks and read the trend, not just the aggregate","Primacy is the opposite pattern where effects appear later"]},{q:"The readout table has 20 metrics and 10 segments and three are significant. Explain in what order you read the table and how you treat those three.",rubric:["Order: validity checks, primary metric with CI, guardrails, diagnostics, then segments","At 5 percent alpha, several false positives are expected among 30 comparisons","The pre-registered primary decides; the others are hypotheses for follow-up or need correction","End with a decision and state what you are unsure about"]}],bites:[{emoji:"🩺",title:"The table that lies",body:`An A/B test finishes and you get a **results table**: rows of numbers, each with a lift, a range and a p-value, and some cells coloured **green**. 🟩 It's very tempting to scan for green and shout *"We won!"*

But that table can mislead you in several well-known ways. Here's the surprising truth: **most experiments that lead to a wrong decision weren't badly designed. They were badly read.** 📖

Think of a doctor reading your blood test. 🩸 Before believing your cholesterol is high, a good doctor checks:
- the sample was labelled with **your** name,
- it wasn't left in a hot car all afternoon,
- you didn't eat before the test as instructed.

*Only then* do they read the number. And if they ran 30 different tests, they know one or two will come back "slightly abnormal" **by pure chance** in a perfectly healthy person.

Reading an A/B test is exactly the same job: check the sample is sound, then read the numbers, knowing that some "abnormal" results are just luck.

**The traps this lesson covers, the ones interviewers probe most:**
1. 👀 **Peeking**: stopping the moment results look good.
2. ✨ **Novelty and primacy**: effects that fade, or grow, over time.
3. ⚖️ **Sample ratio mismatch**: the groups aren't the sizes you planned.
4. 🎰 **Multiple comparisons**: look at enough numbers and something turns green by luck.
5. 🕸️ **Interference**: users in one group affecting users in the other.

Then you'll get a **fixed order** for reading any results table, and a full worked readout. By the end, when someone says *"the test shows a 3 percent lift, do we ship?"*, you'll answer like an experienced analyst. 🧑‍🔬`,quiz:{q:"According to this lesson, why do most experiments lead to wrong decisions?",options:["The maths is too hard","They were badly read, not badly designed","Computers make mistakes"],answer:1,why:"The table can mislead in well-known ways; the fix is a disciplined way of reading it."}},{emoji:"🧰",title:"Words you'll need",explain:{what:"The basic vocabulary: arms (control and treatment), metric roles (primary, guardrail, diagnostic), lift (absolute or relative), MDE, segment and confounded.",how:"Compute lift both ways: 4.20 minus 4.00 is 0.20 percentage points absolute, and 0.20 divided by 4.00 is 5 percent relative. Always say which one you mean.",why:"Every trap and every step of the reading order uses these words, and mixing up absolute and relative lift is a classic way to mislead people."},body:`A quick toolkit, so nothing later trips you up.

An **experiment**, or **A/B test**, randomly splits users into groups and compares them. The **control** sees the current version; the **treatment** sees the new one. Each group is an **arm**.

A **metric** is a number measuring something, like **conversion** (the share of users who buy). Metrics play three roles:
- the **primary metric** is the one agreed in advance to decide ship or not;
- a **guardrail metric** must not get worse, and can veto a win;
- a **diagnostic metric** helps explain *why* the primary moved.

The **lift** is the difference between treatment and control. Say control converts at 4.00 percent and treatment at 4.20 percent:

\`\`\`text
absolute lift = 4.20 − 4.00 = 0.20 percentage points
relative lift = 0.20 ÷ 4.00 = 0.05 = 5 percent
\`\`\`

A **percentage point** is the unit for the gap between two percentages. Same change, two descriptions, so always say which. 🗣️

The **minimum detectable effect** (**MDE**) is the smallest lift the business said was worth shipping, decided before the test.

Two more words we'll lean on:
- A **segment** is a subgroup of users: iPhone users, new users, users in one country. 📱
- **Confounded** means the effect you measured is mixed up with some other difference between the groups, so you can't tell which one caused it. Like comparing two diets where one group also happened to start jogging. 🏃

Hold on to *confounded*: it's the word that explains why several of the traps are so dangerous.`,words:["experiment","A/B test","control","treatment","arm","metric","conversion","primary metric","guardrail metric","diagnostic metric","lift","percentage point","minimum detectable effect","MDE","segment","confounded"],quiz:{q:"Control converts at 5.0%, treatment at 5.5%. What is the relative lift?",options:["0.5 percent","10 percent","5.5 percent"],answer:1,why:"The absolute lift is 0.5 percentage points; relative is 0.5 ÷ 5.0 = 0.10 = 10 percent."}},{emoji:"🔥",title:"p-values, false positives and intervals",explain:{what:"A p-value measures how surprising a result would be if the change did nothing; a false positive is a fake win; a confidence interval is a range of plausible true lifts.",how:"Call a result significant when p is below alpha (0.05). Build a 95 percent interval as estimate plus or minus 1.96 standard errors, then compare the whole interval with the MDE.",why:"These are the numbers in every results table. Knowing what they promise (and what they don't) is the basis for spotting every trap in this lesson."},body:`Three tools for deciding whether a lift is real.

The **p-value** is the probability of seeing a difference at least this large **if the change truly did nothing**. A small p-value means *"luck alone would rarely produce this"*. Below **0.05** is the usual bar, and clearing it is called **statistical significance**.

A **false positive** is declaring a winner when the change actually did nothing. Like a smoke alarm going off because you made toast. 🍞🚨 **Alpha** is the false-positive rate you accept per test, usually 0.05: if the change does nothing, you'll wrongly call a win 5 percent of the time.

A **confidence interval** (**CI**) is a range of plausible values for the true lift. Reporting *"0.09 to 0.31 points"* is more honest than just *"0.2 points"*, because it shows how unsure you are.

The interval is computed from the **standard error**: how much the measured lift would wobble from one repeat of the experiment to the next, purely by luck. A 95 percent interval is roughly:

\`\`\`text
estimate ± 1.96 × standard error
example: 0.20 ± 1.96 × 0.056 = 0.20 ± 0.11 → 0.09 to 0.31 points
\`\`\`

Compare the interval with the MDE:

| Interval vs MDE (say 0.12) | Meaning |
|---|---|
| entirely above 0.12 | confidently worth shipping |
| **straddles** 0.12 (0.09 to 0.31) | real, but might be smaller than worth it |
| entirely below 0.12 | real or not, too small to matter |

Keep the smoke alarm in mind: **every** green cell has a chance of being toast. 🍞 The traps ahead are all ways that chance gets much bigger than the 5 percent you think you're accepting.`,words:["p-value","statistical significance","false positive","alpha","confidence interval","CI","standard error"],quiz:{q:"A lift's 95% interval is 0.02 to 0.10 points; the MDE is 0.15. What do you conclude?",options:["Ship: it's significant","It's a false positive","Probably real, but even the top of the range is below what the business said was worth it"],answer:2,why:"The interval excludes zero, so it's likely real, but it sits entirely below the 0.15 MDE: too small to matter."}},{emoji:"👀",title:"Trap 1: peeking",explain:{what:"Peeking is checking results during a test and stopping the moment p dips below 0.05; doing so is called early stopping.",how:"Because the p-value bounces day to day, checking 14 times gives 14 chances to touch 0.05 by luck. Stopping at the first touch takes the luckiest moment, not the real answer.",why:'It quietly multiplies the false-positive rate (from 5 to about 20 percent here), and the pressure to stop early on a "winning" test is constant in real teams.'},body:`The p-value's promise, *"only 5 percent false wins"*, has fine print: **you look once, at a planned end point.**

**Peeking** means checking results while the test runs and **stopping as soon as they look significant**. It feels efficient. It's actually a trap. 🪤

Why? Results bounce around day to day, like a share price. 📈📉 Picture the p-value of a change that does **nothing**, checked daily:

\`\`\`text
day:      1     2     3     4     5     6     7    ...  14
p-value:  0.61  0.33  0.08  0.04  0.19  0.47  0.22 ...  0.55
                            ^ peeker stops here and "wins"
\`\`\`

A patient analyst reads day 14 (p = 0.55) and correctly finds nothing. The peeker stopped on day 4, the one moment the random bounce dipped under 0.05.

The bouncing only has to **touch the line once**. If you check every day for 14 days and stop at the first dip, you're effectively running **14 tests and taking the first win**. It's like flipping a coin until you get heads, then announcing *"this coin lands heads!"* 🪙

**Early stopping**, ending a test before its planned length because the numbers look good, is the action peeking leads to.

How much worse does it get? You don't have to take anyone's word for it. In the next two sections we'll **simulate** it: run thousands of pretend experiments on a computer where we *know* the change does nothing, and count how often each approach declares a false win.

Spoiler: reading once gives about **5 percent** false wins. Peeking daily gives about **20 percent**. Four times as many. 😬`,words:["peeking","early stopping"],quiz:{q:"Why does stopping at the first daily p below 0.05 inflate false positives?",options:["Because the p-value only has to dip below 0.05 once among many looks, purely by chance","Because daily data is less accurate","It doesn't, if the sample is large"],answer:0,why:"Each look is another chance for a random bounce to cross the line. Stopping at the first crossing takes the luckiest moment."}},{emoji:"🐍",title:"The simulation, part 1: a p-value function",explain:{what:"A Python function for the two-proportion z-test: it pools the buying rate, computes the standard error, divides the gap by it to get z, and turns z into a p-value.",how:"pooled = total buyers over total users; se = square root of pooled × (1 − pooled) × (1/n_a + 1/n_b); z = gap ÷ se; p = erfc(|z| ÷ √2).",why:`It's the engine of the peeking simulation and of the worked readout, and "how many standard errors apart?" is the core idea behind every significance test.`},body:'To simulate, we need code that computes a p-value. This is the **two-proportion z-test**, the usual test comparing two conversion rates, written in **Python** (a programming language):\n\n```python\nfrom math import sqrt, erfc\n\ndef p_value(buy_a, n_a, buy_b, n_b):\n    pooled = (buy_a + buy_b) / (n_a + n_b)\n    se = sqrt(pooled * (1 - pooled) * (1 / n_a + 1 / n_b))\n    z = (buy_b / n_b - buy_a / n_a) / se\n    return erfc(abs(z) / sqrt(2))\n```\n\nLine by line:\n- `from math import sqrt, erfc` borrows two maths tools: `sqrt` (square root) and `erfc`, a function that turns a z-score into a probability.\n- `def p_value(...)` creates a **function** (a named, reusable recipe). It takes buyers and users for group A, then for group B.\n- `pooled` combines both groups into one overall buying rate. If the change does nothing, both groups share this rate.\n- `se` is the **standard error** of the difference: how much the gap between the groups would wobble by luck alone, given that rate and these group sizes.\n- `z` is the **z-score**: the actual gap in conversion rates divided by `se`, meaning *"how many wobbles apart are the groups?"*\n- `erfc(abs(z) / sqrt(2))` turns that into a two-sided p-value. `abs` drops any minus sign, so a gap in either direction counts.\n\nTry it by hand with the worked example later in the lesson: 10,000 buyers of 250,000 versus 10,475 of 249,400.\n\n```text\nrates: 4.000% vs 4.200%, gap = 0.200 points\nse ≈ 0.056 points\nz ≈ 0.200 ÷ 0.056 ≈ 3.56\np ≈ 0.0004\n```\n\nA z of about 3.6 means the groups are 3.6 wobbles apart: very unlikely to be luck. 🎯 A z of about 2 gives p near 0.05; a z of about 1 is nothing special.',words:["two-proportion z-test","Python","function","z-score"],quiz:{q:"A z-score of 0.5 means...",options:["The groups are half a standard error apart, easily explained by luck","The result is highly significant","Half the users converted"],answer:0,why:"z counts how many standard errors (luck-sized wobbles) separate the groups. Half a wobble is nothing unusual."}},{emoji:"🎰",title:"The simulation, part 2: 2,000 fake experiments",explain:{what:"A simulation of 2,000 A/A tests (no real difference) comparing how often daily peeking and reading once declare a false win.",how:"Each fake test adds 1,000 random users per group per day for 14 days, checks the p-value daily, and records whether it ever dipped below 0.05 versus whether it was below 0.05 at the end.",why:"It proves the peeking problem with numbers you can rerun: about 5 percent false wins when reading once, about 20 percent when peeking daily."},body:`Now simulate **A/A tests**: experiments where both groups get the **same** experience, here a 10 percent buying rate. Since nothing differs, **every "win" is a false positive.** 🎭

\`\`\`python
import random

def one_aa_test(days=14, users_per_day=1000, rate=0.10):
    buy_a = buy_b = n_a = n_b = 0
    ever_significant = False
    for day in range(days):
        buy_a += sum(random.random() < rate for _ in range(users_per_day))
        buy_b += sum(random.random() < rate for _ in range(users_per_day))
        n_a += users_per_day
        n_b += users_per_day
        if p_value(buy_a, n_a, buy_b, n_b) < 0.05:
            ever_significant = True
    final_win = p_value(buy_a, n_a, buy_b, n_b) < 0.05
    return ever_significant, final_win

random.seed(7)
runs = [one_aa_test() for _ in range(2000)]
print("peeking daily:", sum(r[0] for r in runs) / len(runs))
print("reading once: ", sum(r[1] for r in runs) / len(runs))
\`\`\`

Output:

\`\`\`text
peeking daily: 0.2015
reading once:  0.051
\`\`\`

(Run it, it needs the \`p_value\` function from part 1 above it.)

The key lines:
- The **for loop** repeats once per day for 14 days.
- \`random.random() < rate\` is True 10 percent of the time, like one user deciding to buy. \`sum(...)\` counts the Trues among 1,000 users: that day's buyers.
- After each day, if the running p-value dips below 0.05, \`ever_significant\` becomes True. That's what a **daily peeker** would have acted on.
- \`final_win\` checks **only day 14**: what a disciplined analyst reads.
- \`random.seed(7)\` fixes the random draws so you get the same numbers every run.
- The last lines run **2,000** fake experiments and print the share of false wins each way.

| Approach | False wins |
|---|---|
| read once at day 14 | 5.1% ✅ as promised |
| peek daily, stop at first dip | 20.2% 🚨 four times as many |

With more looks, it gets worse still.`,words:["A/A test","for loop"],quiz:{q:"In the simulation, what share of A/A tests did a daily peeker wrongly call a win?",options:["About 5 percent","About 20 percent","About 50 percent"],answer:1,why:"Peeking daily produced 0.2015, about 20 percent, versus 0.051 when reading once at the planned end."}},{emoji:"⏱️",title:"The honest fixes for peeking",explain:{what:"The fixes for peeking: fix the duration and read once, or use sequential testing, designed for repeated looks.",how:"Either stick to a planned read date, or use alpha spending or a pre-set Bayesian decision rule. Watch dashboards for breakage, but never make the ship call on an early look.",why:"It keeps the false-positive rate at the 5 percent you promised, and gives you a clear, defensible answer when stakeholders push to ship early."},body:`Two honest options:

**1. Fix the sample size and duration in advance, and read once.** The plan says *"two weeks"*; you read at two weeks. That's the 5 percent row of the simulation. 📅

**2. Use sequential testing.** **Sequential testing** means statistical approaches *designed* for repeated looks, which keep the overall false-positive rate at the intended 5 percent. Examples you can name:
- **alpha spending**: split your 5 percent false-positive "budget" across the planned looks, so each early look must clear a much stricter bar;
- a **Bayesian decision rule**: an approach that tracks the probability the treatment is better, with a stopping rule chosen in advance.

You don't need the maths of these for an interview. You need to know they exist, and that ordinary p-values are **not** one of them.

The slogan: **looking is fine; deciding on an early look is not.** 👁️✅ 🛑❌

Do watch the dashboard daily, to catch a **broken page**, a crash or an error that's harming users. Stopping a test because something is broken is responsible. Stopping because it *looks like a win* is peeking.

What to say when a **stakeholder** (someone who owns the decision, like a product manager) asks *"it's already significant on day 4, can we ship?"*:

> *"That p-value isn't the one you think it is, because we've looked many times. Our simulation shows daily peeking turns a 5 percent false-win rate into about 20 percent. We agreed on two weeks; let's read it then."*

Calm, specific, backed by a number. That's what seniority sounds like. 🧑‍💼`,words:["sequential testing","alpha spending","Bayesian decision rule","stakeholder"],quiz:{q:"On day 3 a guardrail shows the new page crashing for many users. What do you do?",options:["Stop or fix it now: catching breakage is a valid reason to act early","Wait for day 14, stopping early is peeking","Ship, since crashes don't affect conversion"],answer:0,why:"Looking is fine. Acting early to stop harm is responsible; peeking is stopping early because the result looks like a win."}},{emoji:"✨",title:"Trap 2: novelty",explain:{what:"The novelty effect is a lift driven by curiosity about something new, which fades over time and shows up mainly in returning users.",how:"Break the lift down by week of exposure and by new versus returning users. Novelty looks like a decaying lift among returning users, while new users show a steady, lower lift from the start.",why:"Reading only the early or overall average overstates the lasting effect, here 10 percent apparent versus about 1 percent real, leading to over-promised launches."},body:`People click on new things **because they're new**. 🆕 This is the **novelty effect**: a lift driven by curiosity that fades once the newness wears off.

A redesigned button shows a **10 percent lift in week one** and **1 percent by week three**. Break the lift down two ways: by **week of exposure** (how long each user has been seeing the change) and by **new versus returning users**.

| Week | Lift, all users | Lift, returning users | Lift, new users |
|---|---|---|---|
| 1 | 10% | 13% | 1.2% |
| 2 | 4% | 5% | 1.1% |
| 3 | 1% | 1% | 1.0% |

Read it like a detective. 🕵️
- **Returning users** know the old button. They *notice* the change, poke at it, and their lift starts high (13 percent) then decays.
- **New users** never saw the old button. To them it's simply "the button", nothing new about it, so they show a **steady 1 percent** from the start.

That pattern is the fingerprint of novelty: **a lift that decays by week, concentrated in returning users**, with new users showing the lasting effect from day one. The true long-run effect here is about **1 percent**; the early 10 percent was curiosity.

Now imagine the test ran only one week and you read the **overall average**: you'd report 10 percent and ship expecting ten times the real benefit. 😬 Even over all three weeks, the blended figure would be around 5 percent, still five times too high.

Think of a new café on your street: everyone pops in during week one. ☕ The real question is who's still going in month two.`,words:["novelty effect","week of exposure"],quiz:{q:"Why do new users reveal the lasting effect when novelty is present?",options:["New users are more representative of all customers","New users have never seen the old version, so nothing feels new to them","New users buy more"],answer:1,why:"Novelty requires noticing a change. New users have no old version to compare with, so their steady lift is the best estimate of the lasting effect."}},{emoji:"🔄",title:"Primacy, and catching both early",explain:{what:"The primacy effect is the reverse of novelty: users resist a change at first and the benefit appears later, so the lift grows over time.",how:"Run at least two weeks, read lift by week of exposure, and split new versus returning users. A shrinking lift with returning users above new users is novelty; a growing one with returning users below is primacy.",why:"Both make a short test or a single aggregate number misleading. These three habits let you estimate the lasting effect, which is what the business actually gets."},body:`**Primacy** is novelty's mirror image. The **primacy effect** is when users **resist** a change at first because they're used to the old way, and the benefit **appears later**. 🐢

Think of a keyboard shortcut moving, or a supermarket rearranging its aisles. 🛒 Regulars are annoyed and slower at first; a month later they're fine, and maybe faster. New shoppers never knew the old layout, so they get the full benefit from day one.

| Pattern | Returning users | New users | Trend over weeks |
|---|---|---|---|
| novelty | start **above** new users, decay | steady | lift **shrinks** |
| primacy | start **below** new users, catch up | steady | lift **grows** |

**How would you have caught either one earlier?** Three habits:

1. **Run at least two weeks**, so there's a trend to see at all.
2. **Read the lift by week of exposure**, not just the overall average. A falling line means novelty; a rising one means primacy.
3. **Split new versus returning users.** New users show the lasting effect from day one; the gap between the two groups reveals which effect is at work.

And read the **trend, not just the aggregate**. The **aggregate** is the single overall number for the whole test, which blends early and late weeks together and hides the shape.

**Worked check.** Returning users: 6 percent lift in week one, 2 percent in week two. New users: a steady 2 percent both weeks.

\`\`\`text
returning: 6% → 2%   (decaying, starts above new users)
new:       2% → 2%   (steady)
→ novelty; best estimate of the lasting effect = 2%
\`\`\`

If instead returning users went 0% → 2% while new users held at 2%, that's primacy, and the lasting effect is still about 2 percent. 🎯`,words:["primacy effect","aggregate"],quiz:{q:"Returning users show 0% lift in week one and 3% in week three; new users show a steady 3%. Which effect?",options:["Novelty","Neither","Primacy"],answer:2,why:"Returning users start below new users and catch up: they resisted the change at first. That's primacy, and the lasting effect is about 3 percent."}},{emoji:"⚖️",title:"Trap 3: sample ratio mismatch, by hand",explain:{what:"A sample ratio mismatch (SRM) is a group-size imbalance bigger than chance allows; a chi-squared test measures how surprising the gap is.",how:"Expected per arm is half the total (498,000). Square each arm's gap (2,000) and divide by expected, then add: 8.03 + 8.03 = 16.06, which corresponds to p of about 0.00006.",why:"A split that looks close can be wildly unlikely at large sample sizes. Spotting it is the first step of reading any result, and interviewers test it directly."},body:`You planned **50/50** and got:

\`\`\`text
control:   500,000 users
treatment: 496,000 users
\`\`\`

Only 0.4 percent apart. Surely that's noise? 🤔

A **sample ratio mismatch** (**SRM**) means group sizes differ from the planned split **by more than chance allows**. To check, use a **chi-squared test**, which compares **observed** counts with **expected** counts and says how surprising the gap is.

Step by step:

\`\`\`text
total users      = 500,000 + 496,000 = 996,000
expected per arm = 996,000 ÷ 2       = 498,000

gap, control     = 500,000 − 498,000 = +2,000
gap, treatment   = 496,000 − 498,000 = −2,000

chi-squared = 2,000^2 / 498,000 + 2,000^2 / 498,000
            = 4,000,000 / 498,000 + 4,000,000 / 498,000
            = 8.03 + 8.03
            = 16.06
\`\`\`

The recipe: for each arm, **square the gap and divide by the expected count**, then add them up. Squaring makes every gap count as positive.

A chi-squared of **16.06** with two groups corresponds to a p-value of about **0.00006**. In words: if the split were truly random, a gap this big would happen about **6 times in 100,000 experiments**. 😮

Why does 4,000 count as huge? Because with a million users, a fair coin lands **extremely** close to exact. Flip a coin 10 times and 6–4 is nothing. Flip it a million times and the typical drift is only about 500 either way. A gap of 2,000 from the middle is four times that typical drift, which is wildly unlikely.

**So this is not luck. Something is wrong with the experiment.** The next sections show how to check it in code and what to do.`,words:["sample ratio mismatch","SRM","chi-squared test"],quiz:{q:"Planned 50/50: 100,000 vs 98,500 users. What's chi-squared (expected 99,250 each)?",options:["About 11.3","About 5.7","About 1.1"],answer:0,why:"Each gap is 750: 750² ÷ 99,250 = 5.67, times two = 11.3. That's above the usual 10.8 alarm line (p below 0.001), so it's an SRM."}},{emoji:"💻",title:"The SRM check in code",explain:{what:"A Python function that computes the chi-squared statistic and p-value for a two-arm split and flags an SRM when p is below 0.001.",how:"It computes the expected count, sums squared gaps over expected, converts to a p-value with erfc, and prints a verdict using an f-string to format the numbers.",why:"Running this automatically on every experiment catches broken splits before anyone reads the metrics. 500,000 vs 496,000 fails; 250,000 vs 249,400 passes."},body:`The same check as a reusable function:

\`\`\`python
from math import sqrt, erfc

def srm_check(n_control, n_treatment):
    expected = (n_control + n_treatment) / 2
    chi2 = ((n_control - expected) ** 2 + (n_treatment - expected) ** 2) / expected
    p = erfc(sqrt(chi2 / 2))
    return chi2, p

for a, b in [(500_000, 496_000), (250_000, 249_400)]:
    chi2, p = srm_check(a, b)
    verdict = "SRM - stop" if p < 0.001 else "ok"
    print(f"{a:,} vs {b:,}: chi2 = {chi2:.2f}, p = {p:.6f}, {verdict}")
\`\`\`

Output:

\`\`\`text
500,000 vs 496,000: chi2 = 16.06, p = 0.000061, SRM - stop
250,000 vs 249,400: chi2 = 0.72, p = 0.395860, ok
\`\`\`

Line by line:
- \`expected = (n_control + n_treatment) / 2\` is the count each arm should have under a perfect 50/50 split.
- \`chi2 = ...\` adds up the squared gaps divided by the expected count, exactly the hand recipe. \`** 2\` means squared.
- \`p = erfc(sqrt(chi2 / 2))\` converts a two-group chi-squared into its p-value.
- The loop checks two experiments. \`500_000\` is just 500000 with an underscore for readability.
- \`verdict\` is \`"SRM - stop"\` if p is below **0.001**, otherwise \`"ok"\`. Why 0.001 and not 0.05? You run this check on *every* experiment, and throwing out a test is a big step, so you want to be very sure first.
- The \`print\` line uses an **f-string**: a **string** (a piece of text) with \`f\` in front, where values inside \`{ }\` are filled in. \`{a:,}\` adds thousands commas; \`{chi2:.2f}\` shows 2 decimal places.

Two experiments, two verdicts:

| Split | Gap | chi-squared | p | Verdict |
|---|---|---|---|---|
| 500,000 vs 496,000 | 4,000 | 16.06 | 0.00006 | 🚨 stop |
| 250,000 vs 249,400 | 600 | 0.72 | 0.40 | ✅ ok |

A chi-squared of about **10.8** corresponds to p = 0.001, so that's a handy number to remember as the alarm line. 🔔`,words:["f-string","string"],quiz:{q:"Why use a strict threshold of p < 0.001 for the SRM check?",options:["Because chi-squared is inaccurate","It's checked on every test and discarding a test is a big step, so you want to be very sure","Because 0.05 is only for conversion"],answer:1,why:"The check runs routinely on every experiment; a strict bar avoids throwing away healthy tests by chance while still catching real breakage."}},{emoji:"🕳️",title:"What causes an SRM, and what to do",explain:{what:"An SRM is caused by something systematically removing users from one arm, such as bot filters, crashes, redirects losing logging, or caching.",how:"Assume the missing users are a non-random group, so the lift is confounded. Don't read metrics; break the imbalance down by platform, browser, country and day to find the cause, fix it, and rerun.",why:"Because the lost users differ from the rest, any measured lift could come from who's missing rather than from the change. Reading results anyway risks shipping a fake win."},body:`An SRM means **something is systematically removing users from one arm.** "Systematically" means it's a repeatable cause, not luck. Common culprits:

- 🤖 A **bot filter** (a rule that removes automated, non-human traffic) that is triggered by something in the new version, so some real treatment users get classified as bots and dropped.
- 💥 A **crash** on one platform in the new version, so those users never record that they saw it.
- ↪️ A **redirect** (sending the browser on to a different page) that loses the event recording the visit, or any other **logging drop** where visits stop being recorded for one arm.
- 🗄️ **Caching** (keeping saved copies of pages to serve them faster) that serves the *control* page to some users assigned to treatment.

**Why it's so dangerous: the missing users are not random.** Suppose the new version crashes on old Android phones. Then:

\`\`\`text
control:   everyone, including old-Android users
treatment: everyone EXCEPT old-Android users
\`\`\`

If old-Android users buy less than average, treatment now *looks* better simply because its weakest buyers vanished. 🎩🐇 You're comparing *"all users"* with *"all users minus one group"*, not control with treatment. The lift is **confounded by whoever went missing**: you can't separate the effect of the change from the effect of the missing group.

**The rule: an SRM makes the test invalid until it's explained and fixed.**
- **Don't read the metrics**, not even *"just to see"*. Once you've seen a big lift, you'll be tempted to explain the SRM away. 🙈
- Investigate: break the imbalance down by platform, browser, country and day to find where users go missing.
- Fix the cause, then rerun the test.

Saying this firmly in an interview is one of the clearest signals of experience. 💪`,words:["bot filter","crash","redirect","logging drop","caching"],quiz:{q:"There's an SRM, but the treatment shows a big conversion lift. What do you do?",options:["Ship, the lift is big enough to survive","Remove a matching number of control users at random","Treat the test as invalid: find and fix what removes users, then rerun"],answer:2,why:"The lift is confounded by whoever went missing. Randomly trimming control doesn't fix that, because the missing treatment users weren't random."}},{emoji:"🎟️",title:"Trap 4: multiple comparisons",explain:{what:"Multiple comparisons: checking many metrics or segments raises the chance that some look significant by luck.",how:"Expected false wins = number of comparisons × 0.05 (30 × 0.05 = 1.5). The chance of at least one = 1 − 0.95 to the power of the number of comparisons (79 percent for 30).",why:"A big results table almost always contains some green by chance, so a few significant cells among many are expected even when the change does nothing."},body:`One metric at alpha 0.05 gives a 5 percent false-positive chance. Each extra metric is **another lottery ticket**. 🎟️🎟️🎟️ This is the problem of **multiple comparisons**: running many tests at once raises the chance that some come out "significant" by luck.

Assume the change does **nothing**. With 20 metrics, each has a 95 percent chance of correctly showing nothing:

\`\`\`text
chance ALL 20 show nothing  = 0.95^20 = 0.358
chance AT LEAST ONE "wins"  = 1 − 0.358 = 0.64, about 64 percent
\`\`\`

(0.95^20 means 0.95 multiplied by itself 20 times.) So with 20 metrics and a useless change, you'd see a green cell **about two times in three**. 😱

**Segments are the same problem in disguise.** Checking one metric in 10 segments is 10 more tests. A table with 20 metrics and 10 segments has **30 comparisons**:

\`\`\`text
expected false positives = 30 × 0.05 = 1.5
chance of at least one   = 1 − 0.95^30 = 1 − 0.215 = 0.79, about 79 percent
\`\`\`

So if a 30-comparison table shows **three** "significant" results, roughly **one or two could be pure noise** even if the change did nothing.

And watch out: the segment that "wins" is often the **smallest** and noisiest. With few users, the numbers swing the most, so small groups are the likeliest to cross the line by chance. 🎢

| Comparisons | Expected false wins | Chance of ≥1 |
|---|---|---|
| 1 | 0.05 | 5% |
| 15 | 0.75 | 54% |
| 20 | 1.0 | 64% |
| 30 | 1.5 | 79% |

*"The lift was only in iPhone users aged 25 to 34"* is a **hypothesis**, not a finding.`,words:["multiple comparisons","hypothesis"],quiz:{q:"A table has 15 metrics, and the change does nothing. Chance at least one is significant at 0.05?",options:["About 54 percent","About 5 percent","About 15 percent"],answer:0,why:"1 − 0.95^15 = 1 − 0.463 = 0.54, about 54 percent."}},{emoji:"🛡️",title:"Defences against the lottery",explain:{what:"Defences against multiple comparisons: the pre-registered primary decides, guardrails check harm, other results are hypotheses, and corrections like Bonferroni apply when deciding on many.",how:"Bonferroni divides alpha by the number of tests (0.05 ÷ 30 = 0.0017). Benjamini-Hochberg controls the share of false wins among your discoveries. Say which one you used.",why:"It keeps your real false-positive rate honest, so a lucky segment or secondary metric can't sneak through as a decision."},body:`How do you read a big table without being fooled?

**1. The pre-registered primary metric decides.** **Pre-registered** means written down in advance. Because it was chosen before launch, it's a **single honest test** with a true 5 percent false-positive rate. 🎯

**2. Guardrails are checked for harm**, often with a **one-sided test**: a test that only asks *"did it get worse?"*, not *"did it change in either direction?"*

**3. Everything else is a hypothesis.** Secondary metrics and segments generate ideas for a **follow-up test**; they don't decide this one. 💡

**4. Correct when you must decide on many.** If you genuinely have to make decisions on many comparisons, make each one pass a stricter bar:
- The **Bonferroni correction** divides alpha by the number of tests. For 30 comparisons:

\`\`\`text
0.05 ÷ 30 = 0.0017
\`\`\`

  Each comparison must now have p below 0.0017 to count. Simple and strict.
- **Benjamini-Hochberg** is a gentler approach. Instead of guarding against *any* false win, it controls the **share** of false wins among the results you call wins (say, at most 5 percent of your "discoveries" are fake). Useful when you're screening many metrics for ideas.

Whichever you use, **say which**.

**Worked check.** A segment shows p = 0.03 in a 30-comparison table.

\`\`\`text
ordinary bar:   0.03 < 0.05    → looks significant
Bonferroni bar: 0.03 > 0.0017  → not significant
\`\`\`

It fails the corrected bar. Verdict: an interesting hypothesis, worth its own test, not a reason to act now. 🧪`,words:["pre-registered","one-sided test","follow-up test","Bonferroni correction","Benjamini-Hochberg"],quiz:{q:"With 15 metrics, what Bonferroni threshold does each need to pass?",options:["0.05","0.0033","0.75"],answer:1,why:"0.05 ÷ 15 = 0.0033. Better still, let the pre-registered primary decide and treat the rest as hypotheses."}},{emoji:"🕸️",title:"Trap 5: interference",explain:{what:"Interference (network effects, spillover) is when one user's treatment affects another user's outcome, biasing user-level tests.",how:"Marketplaces and ride-hailing exaggerate effects (treated users take shared supply); social products shrink them (control friends catch the effect). Fix with cluster randomisation or switchbacks.",why:"It silently biases the answer in common products. The fixes cost statistical power, a trade-off interviewers want you to state."},body:`A user-level test assumes one user's treatment **doesn't affect another user's outcome**. When that breaks, it's called **interference**, also known as **network effects** or **spillover**. 🌊 It happens in several common settings, and the direction of the error depends on the setting:

- 🛍️ **Marketplaces** (platforms where buyers and sellers trade). Give treated buyers a discount: they buy more, removing stock that control buyers would have bought. Control looks *worse* than normal, so the effect is **exaggerated**.
- 🚗 **Ride-hailing.** Treated riders get faster matching and grab drivers who'd have served control riders. Again **exaggerated**.
- 👥 **Social networks.** A treated user's new post format is seen by their control friends, who start engaging too. Control looks *better* than it should, so the effect is **shrunk towards zero**.
- 📦 **Shared budgets or waiting lines**: advertisers' budgets, support lines and delivery capacity are shared between arms.

\`\`\`text
true effect of a discount:          +2%
measured (control loses stock):     +5%   ← exaggerated
\`\`\`

**Fixes:**
- **Cluster randomisation**: randomise whole cities, regions or friend communities, so interaction stays mostly within one arm. A **cluster** is a group of users randomised together.
- **Switchbacks**: alternate the *whole* system between control and treatment in time blocks, such as every hour. ⏰
- Budget-split designs, which give each arm its own separate slice of a shared budget.

**The cost, which you should say out loud:** you have far fewer independent units (50 cities instead of 5 million users), so much less **power** (the chance of detecting a real effect), and you must analyse at the cluster level.

In an interview, if the product is a marketplace or social, **name interference before you're asked**. 🎤`,words:["interference","network effects","spillover","marketplace","cluster randomisation","cluster","switchback","power"],quiz:{q:"In a social app, treated users' new feature spreads to their control friends. Which way is the estimate biased?",options:["Exaggerated","Shrunk towards zero, because control improves too","Not biased"],answer:1,why:"Control friends start engaging as well, so the gap between arms narrows: the measured effect understates the true one."}},{emoji:"🧂",title:"Three more traps worth naming",explain:{what:"Three more traps: dilution (unexposed users shrink the lift), ratio metrics with the wrong denominator, and outliers dominating revenue.",how:"Analyse only users who triggered the change (same rule in both arms), use the denominator that matches the randomisation unit, and cap extreme values (winsorising).",why:"Each makes the measured number stop reflecting the change itself, leading to missed effects or misleading wins."},body:`**Dilution.** 💧 If only **20 percent** of assigned users ever reached the changed page, the other 80 percent add identical noise to both arms. The measured lift across *all* assigned users is roughly **one-fifth** of the effect on users who actually saw it:

\`\`\`text
effect on exposed users: +5%
share exposed:           20%
measured lift, everyone: 0.20 × 5% ≈ +1%
\`\`\`

Fix: analyse users who actually **triggered** the change (reached the page), applying **the same rule to both arms**. In control, that means users who reached the page and *would have* seen the change.

**Ratio metrics.** ➗ A ratio metric divides one count by another, like clicks per session. *Click-through per session* and *per user* can move in **opposite directions** if the treatment changes how many sessions (visits) people have.

\`\`\`text
control:   10 clicks over 5 sessions = 2.0 per session; 10 per user
treatment: 12 clicks over 8 sessions = 1.5 per session; 12 per user
\`\`\`

(Imagine one user per arm, to keep it simple.) Per session went **down**, per user went **up**. Which is right? Pick the **denominator** (the bottom of the fraction) that matches what you randomised. If you randomised users, use **per user**.

**Outliers.** 🐋 An **outlier** is a value far from the rest. One bulk order of 12,000 can decide a revenue test on its own. Cap extreme values (replace anything above a limit with the limit), also called **winsorising**, and say so in the plan:

\`\`\`text
orders: 20, 35, 50, 80, 12000
capped at 900: 20, 35, 50, 80, 900
\`\`\`

All three share a theme: make sure the number you compare actually reflects the **change**, not noise, mismatched units or one lucky whale.`,words:["dilution","triggered","ratio metric","session","denominator","outlier","winsorising"],quiz:{q:"Only 10% of assigned users reach the changed page, where the effect is +4%. Roughly what lift do you measure across everyone?",options:["+0.4%","+40%","+4%"],answer:0,why:"Dilution: 0.10 × 4% = 0.4%. Analysing only triggered users (in both arms) recovers the real effect."}},{emoji:"📋",title:"Reading a results table, in order",explain:{what:"A fixed six-step order for reading results: validity, primary metric with CI, guardrails, diagnostics, segments, then a decision with stated uncertainty.",how:"Go step by step and don't skip: confirm the experiment is sound before reading any outcome, let the pre-registered primary lead, check guardrails, use diagnostics to test the story, and leave segments for last.",why:"The order protects you from the traps: broken data, cherry-picking and lucky segments can't sway a decision already structured this way."},body:`Here's the core skill. **Fix the order, and never skip a step.** 🪜

1. **Validity.** 🩺 Is the experiment sound? The SRM check passes, exposure logging matches assignment (treatment users really saw the change), and the groups looked alike *before* the test started.
2. **Primary metric.** 🎯 Point estimate, confidence interval, p-value. Is the interval entirely above the MDE, straddling it, or below it?
3. **Guardrails.** 🛡️ Any significant harm? Or an interval that can't rule out harm beyond the agreed limit?
4. **Diagnostics.** 🔍 Does the mechanism story hold? If conversion rose, did add-to-cart rise too?
5. **Segments.** 🧩 Anything surprising, labelled **exploratory** (an idea for later, not a decision).
6. **Decision.** ✅ Ship, rework or stop, with the reason and **what you're still unsure about**.

**Why this order?**
- **Validity first**, because if the experiment is broken, every number after it is meaningless, and once you've seen a juicy lift you'll want to explain the problem away. Like the doctor checking the label before reading the cholesterol. 🏷️
- **Primary before everything else**, because it was pre-registered: it's the one honest test.
- **Guardrails before diagnostics**, because they can veto the decision; diagnostics only explain it.
- **Segments last**, because they're the lottery tickets. By then you already know the decision, so a lucky segment can't hijack it.
- **End with a decision**, because analysis exists to support one. And state the uncertainty, so nobody mistakes your best estimate for a guarantee.

Memory hook: **"Valid Primary Guards Diagnose Segments, Decide"** (V-P-G-D-S-D). 🧠

The next three sections walk through a full readout in exactly this order.`,words:["exploratory"],quiz:{q:"What comes immediately after the validity checks?",options:["The primary metric with its confidence interval","Segments","Diagnostics"],answer:0,why:"Order: validity, primary with CI, guardrails, diagnostics, segments, decision."}},{emoji:"🛒",title:"Worked readout, part 1: validity and primary",explain:{what:"The first two steps of a full readout: confirm validity (no SRM, exposure logged, groups alike beforehand), then read the primary metric with its interval.",how:"Chi-squared 0.72 (p = 0.40) passes. Conversion 4.00 vs 4.20 percent gives a 0.20-point lift with standard error 0.056, so the interval is 0.09 to 0.31 points and p = 0.0004.",why:"It shows the habit of checking validity before outcomes, and of comparing the whole interval (not just the estimate) with the MDE."},body:`A retailer tested a **"customers also bought"** carousel (a sliding row of product suggestions) on product pages for **two full weeks**. 🎠

**The plan, written before launch:**
- primary metric: purchase conversion, baseline **4.0 percent**, MDE **0.12 points** (3 percent relative);
- guardrails: page load time (+100 ms max) and return rate (+0.2 points max);
- the readout table has 20 metrics and 10 segments.

**Step 1: Validity.** 🩺

| Arm | Users |
|---|---|
| Control | 250,000 |
| Treatment | 249,400 |

Chi-squared = 0.72, p = 0.40 (from the code earlier): **no SRM**. Exposure logs show the carousel appeared for 99.7 percent of treatment users. Before the test, conversion was 4.01 versus 3.99 percent: the groups started alike. ✅ *Only now* are we allowed to look at outcomes.

**Step 2: Primary metric.** 🎯

| Arm | Users | Buyers | Conversion |
|---|---|---|---|
| Control | 250,000 | 10,000 | 4.00% |
| Treatment | 249,400 | 10,475 | 4.20% |

\`\`\`text
absolute lift  = 4.20 − 4.00 = 0.20 points
relative lift  = 0.20 ÷ 4.00 = 5%
standard error = sqrt(0.04×0.96/250,000 + 0.042×0.958/249,400)
               = 0.00056, which is 0.056 points
95% CI         = 0.20 ± 1.96 × 0.056 = 0.20 ± 0.11 → 0.09 to 0.31 points
p              = 0.0004
\`\`\`

**Commentary:** significant (p far below 0.05), and the best estimate, 0.20, is above the MDE of 0.12. 🎉 But look at the interval: 0.09 to 0.31 **straddles** the MDE. The true lift could be slightly *below* what the business said was worth it. Note that for the decision.`,words:["carousel"],quiz:{q:"The interval 0.09 to 0.31 points versus an MDE of 0.12 means...",options:["The result is not significant","The lift is real but could be slightly below the business's threshold","The lift is definitely above the MDE"],answer:1,why:"The interval excludes zero (significant) but its lower end, 0.09, is below 0.12: it straddles the MDE."}},{emoji:"🔎",title:"Worked readout, part 2: the rest of the table",explain:{what:"The rest of the readout: guardrails within limits but one interval worth flagging, diagnostics supporting the mechanism, one segment result treated as a hypothesis, and a weekly trend check.",how:"Compare guardrail intervals with their limits, check the diagnostic story, count comparisons (30 × 0.05 = 1.5 expected false wins), apply Bonferroni (0.0017) to the segment, and read the lift by week.",why:"It shows how to treat each kind of number correctly, so an unlucky segment or a borderline guardrail informs the decision without hijacking it."},body:`**Step 3: Guardrails.** 🛡️
- Page load time: **+22 ms** (limit +100). ✅
- Return rate: 8.1 versus 8.0 percent, interval **−0.1 to +0.3 points** (limit +0.2).

**Commentary:** the return-rate interval can't fully rule out a rise of 0.3, just above the 0.2 limit. Not a breach, but **flag it** and keep monitoring after launch. ⚠️

**Step 4: Diagnostics.** 🔍 Add-to-cart up 6 percent; 70 percent of the extra purchases contained an item clicked in the carousel.

**Commentary:** the mechanism holds: the carousel itself is causing the extra buying, not some side effect. ✅

**Step 5: Segments and the rest of the table.** 🧩 Three of the 30 comparisons are significant:
1. the primary (conversion),
2. add-to-cart,
3. *"Android tablet users: conversion −8 percent, p = 0.03"*.

\`\`\`text
expected false positives among 30 comparisons = 30 × 0.05 = 1.5
Bonferroni bar = 0.05 ÷ 30 = 0.0017
tablet segment: p = 0.03 > 0.0017 → fails the corrected bar
\`\`\`

**Commentary:** with 30 comparisons, about 1.5 false positives are expected by chance. The tablet result is a **small, noisy segment** that fails the corrected bar. It's a hypothesis: check whether the carousel displays badly on tablets, and if so, test a fix. 📱

**Step 6: Weekly trend.** 📈 Week one lift 0.22 points; week two 0.18 points.

**Commentary:** a slight decline, possibly mild novelty. Not enough to change the decision, but worth confirming with a holdout (next section).

Notice how calm this is. Each number has a place, and nothing surprising was allowed to skip ahead. 🧘`,words:["page load time"],quiz:{q:"Why isn't the Android tablet result (p = 0.03) treated as a finding?",options:["Tablets don't matter","Negative results are always ignored","Among 30 comparisons, about 1.5 false wins are expected, and p = 0.03 fails the Bonferroni bar of 0.0017"],answer:2,why:"It's a small, noisy segment among many comparisons. It becomes a hypothesis to investigate, such as checking the carousel's display on tablets."}},{emoji:"🗣️",title:"Worked readout, part 3: the decision",explain:{what:"The final step: a clear decision with its reasons, the specific uncertainties, and a concrete plan, such as a holdout, to reduce them.",how:"State the verdict, the primary lift with its interval, guardrail and mechanism status, then name each doubt and attach a follow-up: a 5 percent holdout and a separate test for the tablet issue.",why:"Analysis exists to support decisions. Stating uncertainty plainly builds trust and shows interviewers judgement, not just arithmetic."},body:`Step 6 of the order: **decide**, with the reason and the uncertainty. Here's how you'd say it:

> *"**Ship.** Validity checks pass. Conversion rose 0.20 points (5 percent relative), with an interval of 0.09 to 0.31. Guardrails are within limits, and the mechanism is supported by add-to-cart and carousel clicks.*
>
> *I'm unsure about two things. First, the true lift could be slightly below our 0.12 MDE. Second, the return-rate interval doesn't fully exclude a breach of the 0.2-point limit.*
>
> *So I'd keep a **5 percent holdout** for a month to confirm the lasting effect and returns, and investigate the tablet display as a separate hypothesis."*

A **holdout** is a small group kept on the **old** version after launch, so you can keep measuring the difference over a longer period. 🧊 It's cheap insurance: 95 percent of users get the improvement, and you still learn whether the effect lasts (novelty) and whether returns creep up (the guardrail worry).

**Why this answer is strong:**

| Part | What it shows |
|---|---|
| clear verdict first | you can make a call |
| numbers with interval | honesty about precision |
| guardrails and mechanism | you checked costs and the *why* |
| named uncertainties | you know exactly where the risk is |
| a concrete next step | you turn doubts into actions |

Compare the weak version: *"It's significant, so ship."* That ignores the interval, the guardrail risk, the novelty hint and the tablet result.

The goal isn't certainty, which you'll never have. It's a **decision with stated uncertainty and a plan to reduce it**. 🎯`,words:["holdout"],quiz:{q:"What is a holdout?",options:["A small group kept on the old version after launch to keep measuring the difference","Users removed from the analysis","A delay before launching"],answer:0,why:"A holdout lets most users get the change while you confirm the lasting effect and watch guardrails over a longer period."}},{emoji:"🚧",title:"Common mistakes",body:`The errors that turn good experiments into bad decisions:

1. **Reading metrics before the SRM check.** It feels harmless, but once you've seen a big lift, you'll want to explain the SRM away. 🙈 Check validity first.
2. **Stopping when p first dips below 0.05.** That's peeking: false positives rise to around 20 percent or more. Fix the duration or use sequential testing.
3. **Trusting week-one results.** Novelty inflates early lifts. Read the trend by week and split new versus returning users.
4. **Celebrating a segment win.** With many segments, some win by chance. Treat it as a hypothesis for a new test.
5. **Ignoring the interval.** A significant result whose interval straddles the MDE is weaker than it looks.
6. **Assuming users are independent in a marketplace or social product.** Interference biases the result; consider clusters or switchbacks.
7. **Ending without a decision.** Analysis exists to support a decision. State it, with what you're still unsure about.

A pattern runs through all seven: each is a way of letting **hope** read the table instead of **discipline**. 🧭 The fixed reading order is the antidote.`,quiz:{q:'A colleague reports "significant lift among Safari users on weekends" from a 40-segment breakdown. Best response?',options:["Ship to Safari users on weekends","Discard the whole experiment","Treat it as a hypothesis: with 40 segments, about 2 false wins are expected by chance"],answer:2,why:"40 × 0.05 = 2 expected false positives. A segment win is an idea for a follow-up test, not a decision."}},{emoji:"🎤",title:"How this shows up in interviews",body:`The classic question: *"The test shows a 3 percent lift. Do we ship?"*

**Don't answer immediately.** Say:
> *"First I want to check validity, especially the sample ratio. Then the primary metric with its interval, then guardrails, diagnostics, and segments last."*

**Then ask questions:**
- How long did it run, and was the duration **fixed in advance**? (peeking, novelty)
- What were the group sizes? (SRM)
- How many metrics and segments were examined? (multiple comparisons)
- Could users affect each other? (interference)

**Interviewers usually plant one trap:**

| Clue in the question | Trap | Your move |
|---|---|---|
| "after 3 days it was significant" | peeking | fixed duration or sequential testing |
| "the lift was big in week one" | novelty | lift by week; new vs returning |
| "control 500k, treatment 496k" | SRM | chi-squared; invalid until fixed |
| "it won in one segment" | multiple comparisons | hypothesis; correction |
| marketplace, rides, social | interference | clusters or switchbacks |

**Naming the category of trap gets most of the credit.** 🏅

**Expected follow-ups, with answers:**
- *"How would you detect novelty?"* Lift by week of exposure, split new versus returning users, at least two weeks.
- *"What would cause an SRM?"* Bot filters, crashes, redirects losing logging, caching.
- *"How many false positives among 30 comparisons?"* About 1.5, at alpha 0.05.

**End with a decision** and the one follow-up test you'd run. 🎯`,quiz:{q:"An interviewer says the ride-hailing test gave treated riders 15% faster pickups. What trap should you raise?",options:["Novelty","Interference: treated riders take drivers from control riders, exaggerating the effect","Multiple comparisons"],answer:1,why:"Drivers are shared between arms, so control gets worse service and the measured gap is exaggerated. Suggest switchbacks or city clusters."}},{emoji:"🏁",title:"Recap: read before you believe",body:`Your checklist:

- 👀 **Peeking** and stopping at the first p below 0.05 inflates false positives (about **20 percent** in a 14-look simulation, versus 5 percent reading once). Fix the duration or use **sequential testing**. Looking is fine; deciding early is not.
- ✨ **Novelty**: a lift that decays week by week, concentrated in **returning users**. Detect it with lift **by week of exposure**, **new versus returning** users, over **at least two weeks**. **Primacy** is the reverse: effects grow later.
- ⚖️ **SRM**: a chi-squared test (500,000 vs 496,000 gives 16.06, p about 0.00006) shows the gap isn't chance. Something **removes users from one arm** (bot filters, crashes, redirects, caching); the lift is **confounded**; the test is **invalid until explained and fixed**.
- 🎟️ **Multiple comparisons**: 30 comparisons at 5 percent give about **1.5** false positives. The **pre-registered primary decides**; the rest are hypotheses or need correction (Bonferroni: 0.05 ÷ 30).
- 🕸️ **Interference** in marketplaces and social products biases user-level tests; use **clusters** or **switchbacks**, at a cost in power.
- 📋 **Reading order**: validity → primary with CI → guardrails → diagnostics → segments → **decision with stated uncertainty**.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You're reading like a pro now! 🎉`,quiz:{q:"Last one! What's the first thing you check in any results table?",options:["The segment with the biggest lift","Validity: the sample ratio and exposure logging","The p-value of the primary metric"],answer:1,why:"If the experiment is broken, every number is meaningless. Validity first, then primary, guardrails, diagnostics, segments, decision."}}],glossary:[{term:"experiment",meaning:"Randomly splitting users into groups, showing each a different version, and comparing outcomes."},{term:"A/B test",meaning:"Another name for such an experiment, comparing a control (A) with a treatment (B)."},{term:"control",meaning:"The group that sees the current version."},{term:"treatment",meaning:"The group that sees the new version."},{term:"arm",meaning:"One of the groups in an experiment."},{term:"metric",meaning:"A number measuring something, such as conversion."},{term:"conversion",meaning:"The share of users who complete a goal, such as buying."},{term:"primary metric",meaning:"The one metric agreed in advance to decide whether to ship."},{term:"guardrail metric",meaning:"A metric that must not get worse; it can veto a win."},{term:"diagnostic metric",meaning:"A metric that helps explain why the primary moved."},{term:"lift",meaning:"The difference between treatment and control, either absolute (in percentage points) or relative (as a share of control)."},{term:"percentage point",meaning:"The unit for the gap between two percentages: 4.00% to 4.20% is 0.20 points."},{term:"minimum detectable effect",meaning:"The smallest lift the business said was worth shipping, set before the test."},{term:"MDE",meaning:"Short for minimum detectable effect."},{term:"segment",meaning:"A subgroup of users, such as iPhone users, new users, or users in one country."},{term:"confounded",meaning:"When the measured effect is mixed up with another difference between the groups, so you can't tell which caused it."},{term:"p-value",meaning:"The probability of seeing a difference at least this large if the change truly did nothing."},{term:"statistical significance",meaning:"Clearing the pre-agreed p-value bar (usually 0.05), so luck alone is an unlikely explanation."},{term:"false positive",meaning:"Declaring a winner when the change actually did nothing."},{term:"alpha",meaning:"The false-positive rate you accept per test, usually 0.05."},{term:"confidence interval",meaning:"A range of plausible values for the true lift, such as 0.09 to 0.31 points."},{term:"CI",meaning:"Short for confidence interval."},{term:"standard error",meaning:"How much a measured number would wobble from one repeat of the experiment to the next, purely by luck."},{term:"peeking",meaning:"Checking results while a test runs and stopping as soon as they look significant."},{term:"early stopping",meaning:"Ending a test before its planned length because the numbers look good."},{term:"two-proportion z-test",meaning:"The usual test comparing two rates, such as two conversion rates, giving a p-value."},{term:"Python",meaning:"A popular programming language."},{term:"function",meaning:"A named, reusable recipe of instructions; in Python you create one with def."},{term:"z-score",meaning:"How many standard errors apart two groups are; about 2 corresponds to p near 0.05."},{term:"A/A test",meaning:'An experiment where both groups get the identical experience, so any "win" is a false positive.'},{term:"for loop",meaning:"Python code that repeats its indented lines once for each item, such as once per day."},{term:"sequential testing",meaning:"Statistical approaches designed for repeated looks that keep the overall false-positive rate at the intended level."},{term:"alpha spending",meaning:"A sequential approach that splits the false-positive budget across planned looks, making early looks stricter."},{term:"Bayesian decision rule",meaning:"An approach that tracks the probability the treatment is better, with a stopping rule set in advance."},{term:"stakeholder",meaning:"A person who owns or is affected by the decision, such as a product manager."},{term:"novelty effect",meaning:"A lift driven by curiosity about something new, which fades over time."},{term:"week of exposure",meaning:"How long a user has been seeing the change, used to check whether the lift fades or grows."},{term:"primacy effect",meaning:"Users resisting a change at first because they are used to the old way, so the benefit appears later."},{term:"aggregate",meaning:"The single overall number for the whole test, blending all weeks and users together."},{term:"sample ratio mismatch",meaning:"Group sizes that differ from the planned split by more than chance allows."},{term:"SRM",meaning:"Short for sample ratio mismatch."},{term:"chi-squared test",meaning:"A test comparing observed counts with expected counts, saying how surprising the gap is."},{term:"f-string",meaning:"Python text with f in front, where values inside curly brackets are filled in."},{term:"string",meaning:"A piece of text inside a program."},{term:"bot filter",meaning:"A rule that removes automated, non-human traffic from the data."},{term:"crash",meaning:"When an app or page stops working suddenly, so the user's visit may never be recorded."},{term:"redirect",meaning:"Automatically sending the browser on to a different page."},{term:"logging drop",meaning:"When the record of a user's visit is lost, so the user disappears from the data."},{term:"caching",meaning:"Keeping saved copies of pages to serve them faster, which can show some users the wrong version."},{term:"multiple comparisons",meaning:"Running many tests at once, which raises the chance that some come out significant by luck."},{term:"hypothesis",meaning:"An idea to be tested, rather than a finding to act on."},{term:"pre-registered",meaning:"Written down in advance, before the data is seen."},{term:"one-sided test",meaning:"A test that only asks whether a number got worse (or better), not whether it changed in either direction."},{term:"follow-up test",meaning:"A new experiment run specifically to check an idea raised by an earlier one."},{term:"Bonferroni correction",meaning:"Dividing alpha by the number of tests, so each must clear a stricter bar: 0.05 / 30 = 0.0017."},{term:"Benjamini-Hochberg",meaning:"A gentler correction that controls the share of false wins among the results you call wins."},{term:"interference",meaning:"When one user's treatment affects another user's outcome."},{term:"network effects",meaning:"Another name for interference, common in social products."},{term:"spillover",meaning:"Another name for interference: the treatment's effect spills over to control users."},{term:"marketplace",meaning:"A platform where buyers and sellers trade."},{term:"cluster randomisation",meaning:"Randomising whole groups (cities, regions, friend communities) so interaction stays within one arm."},{term:"cluster",meaning:"A group of users randomised together."},{term:"switchback",meaning:"Alternating the whole system between control and treatment in time blocks, such as every hour."},{term:"power",meaning:"The chance of detecting a real effect of the planned size."},{term:"dilution",meaning:"When users who never saw the change are included, shrinking the measured lift."},{term:"triggered",meaning:"Describes users who actually reached the point where the change could affect them."},{term:"ratio metric",meaning:"A metric that divides one count by another, such as clicks per session."},{term:"session",meaning:"One visit to a website or app."},{term:"denominator",meaning:"The bottom of a fraction: what you divide by."},{term:"outlier",meaning:"A value far from the rest, such as one enormous order."},{term:"winsorising",meaning:"Capping extreme values at a limit so a single outlier cannot dominate."},{term:"exploratory",meaning:"Meant to generate ideas for later tests rather than to decide now."},{term:"carousel",meaning:"A sliding row of items, such as product suggestions, on a web page."},{term:"page load time",meaning:"How long a web page takes to appear."},{term:"holdout",meaning:"A small group kept on the old version after launch, to keep measuring the difference."}]};export{e as default};
