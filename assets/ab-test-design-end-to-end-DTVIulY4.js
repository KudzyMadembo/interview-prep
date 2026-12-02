const e={id:"ab-test-design-end-to-end",unitId:"experimentation-ab",order:2,title:"Designing an A/B test end to end",summary:"An experiment is a set of decisions made before any data arrives: the hypothesis, the one metric that decides, the guardrails, the smallest effect worth detecting, the unit you randomise, how many users you need and how long you run. This lesson walks through all seven decisions for a delivery-date test, with the sample size worked step by step and code to size the test and assign users. You will finish with a sequence you can say out loud in any interview.",keyPoints:["Write the hypothesis as: if we change X for users Y, metric Z moves by at least W because of mechanism M; the mechanism names the metric, the segment that should move most, and what would falsify it.","Pick one primary metric that is sensitive, attributable and tied to value; revenue is noisier and widget clicks measure engagement, not outcome.","Guardrails can veto a win, diagnostics explain but do not decide, and the ship rule is written down before launch to prevent rationalisation.","The MDE is a business choice (the smallest lift worth the cost); sample size follows from it, and halving the MDE quadruples the sample.","Run for whole weeks: long enough to reach the sample size, capture weekly seasonality and let novelty fade.","Randomise by user by default with a salted deterministic hash; use clusters or switchbacks when users affect each other or cannot be split.","Check the pipeline with an A/A test or sample ratio check before trusting any readout."],body:"",resources:[{title:"Evan Miller: Sample size calculator",url:"https://www.evanmiller.org/ab-testing/sample-size.html",type:"tool",free:!0},{title:"Trustworthy Online Controlled Experiments: companion site and chapter summaries",url:"https://experimentguide.com/",type:"book",free:!0},{title:"Khan Academy: Study design and experiments",url:"https://www.khanacademy.org/math/statistics-probability/designing-studies",type:"course",free:!0},{title:"Lenny's Newsletter: product metrics and experimentation posts",url:"https://www.lennysnewsletter.com/",type:"article",free:!0}],video:{youtubeId:"VuKIN9S8Ivs",title:"A/B Testing Made Easy: Real-Life Example and Step-by-Step Walkthrough for Data Scientists!",channel:"Emma Ding"},check:[{q:"Turn 'show delivery dates on the product page' into a full hypothesis statement, and explain what the mechanism clause buys you.",rubric:["Format: if we change X for users Y, metric Z moves by at least W because of M","Mechanism tells you which metric should move and which segment should move most","It also tells you what would falsify the idea","Example: purchase conversion rises because uncertainty about delivery causes abandonment"]},{q:"Why is purchase conversion a better primary metric than revenue or clicks on the new widget, and what role do guardrails and diagnostics play?",rubric:["Primary metric should be sensitive, attributable and tied to value; revenue is noisier and clicks measure engagement not outcome","Guardrails are things that must not get worse and can veto a win","Diagnostics explain the mechanism but do not decide","Write the ship rule down before launch to prevent rationalisation"]},{q:"Explain why you run an experiment for whole weeks and why you would run an A/A test or sample ratio check before trusting the pipeline.",rubric:["Whole weeks capture weekly seasonality and let novelty fade","Duration must also reach the planned sample size","An A/A test or ratio check verifies assignment and logging work before any real readout","The MDE is a business choice and sample size follows from it"]}],bites:[{emoji:"🗺️",title:'"Can you test it?"',body:`Your manager says: *"We want to show estimated delivery dates on product pages. Can you test it?"* 📦

If you jump straight to *"let's split traffic 50/50 and see what happens"*, you'll hit trouble within a week:
- Which number decides whether it worked?
- How long do you run?
- What if sales go up but returns go up too?
- What if the split itself is broken?

Without answers agreed in advance, every result turns into an argument, and the loudest person in the room wins. 📢

Think of planning a road trip. 🚗 Before you leave, you decide the destination, the route, how much fuel you need and the rules of the road. You don't set off and *then* decide where you were going based on where you ended up. An experiment is the same: **a set of decisions made before any data arrives.**

Interviewers at Meta, Amazon, Microsoft and Google ask *"how would you test this?"* about everything from a button colour to a search ranking. They're not grading whether you know a formula. They're grading whether you follow a **disciplined sequence**.

**This lesson gives you that sequence as seven steps:**
1. hypothesis and mechanism,
2. metrics and the ship rule,
3. the minimum detectable effect,
4. sample size and duration,
5. the randomisation unit,
6. validity checks,
7. the analysis plan.

We'll work all seven for the delivery-date example with real numbers, plus the Python you'd use to size the test and assign users. By the end you'll have a sequence you can say out loud in any interview. 🎤`,quiz:{q:"Why agree the deciding number before the test starts?",options:["So the result can't be argued into a win afterwards","Because the data needs it to load","It doesn't matter when you decide"],answer:0,why:"If the deciding metric is chosen after seeing results, there's always some number that looks good. Deciding first keeps the conclusion honest."}},{emoji:"🥤",title:"A/B tests in one minute",explain:{what:"An A/B test randomly splits people into a control arm (current version) and a treatment arm (new version) and compares a metric such as conversion rate.",how:"A coin flip assigns each person, making the arms alike on average. After the test, any difference in the metric is either the change or luck, and statistics tells them apart.",why:"It's the trustworthy way to learn whether a change caused an improvement, and the seven pre-launch decisions are what make its answer believable."},body:`Quick foundations, so every step makes sense.

An **experiment**, or **A/B test**, randomly splits people into groups, shows each group a different version, and compares an outcome. Like a blind taste test where a coin flip decides which drink each person gets. 🥤

- The **control** sees the current version: your *"what would have happened anyway"* reference.
- The **treatment** sees the new version (here, product pages *with* delivery dates).
- Each group is also called an **arm**.

**Randomisation** (using chance to decide each person's group) makes the arms alike on average in every way, including things you never measured. So if the treatment arm buys more, the only explanations left are *the change* or *luck*. Statistics separates those two.

A **metric** is a number computed from data to measure something, like *"share of visitors who buy"*. The **conversion rate** is the share of people who complete a goal: 3 buyers per 100 visitors is **3 percent**.

Here's the map of the seven decisions you'll make, all **before launch**:

| Step | Decision | Delivery-date answer (preview) |
|---|---|---|
| 1 | hypothesis and mechanism | uncertainty about delivery causes abandonment |
| 2 | metrics and ship rule | purchase conversion decides; returns and speed protect |
| 3 | minimum detectable effect | 2% relative lift, from the business |
| 4 | sample size and duration | about 1.27M per arm; 14 days |
| 5 | randomisation unit | user, via a salted hash |
| 6 | validity checks | sample ratio check, A/A test |
| 7 | analysis plan | two-proportion z-test; segments exploratory |

Don't worry about the unfamiliar words; each gets its own section. 🧭`,words:["experiment","A/B test","control","treatment","arm","randomisation","metric","conversion rate"],quiz:{q:"In the delivery-date test, which arm sees product pages WITHOUT delivery dates?",options:["Treatment","Control","Both"],answer:1,why:"The control sees the current version, which has no delivery dates. The treatment sees the new version with dates."}},{emoji:"💡",title:"Step 1: a hypothesis with a mechanism",explain:{what:"A hypothesis is a testable prediction in the form: if we change X for users Y, metric Z moves by at least W, because of mechanism M.",how:"Fill each slot concretely: the change, the audience, the deciding metric, the smallest move that matters, and the reason you expect it to work.",why:"A complete hypothesis defines the test's design (who, what metric, what size) and, through the mechanism, tells you where to look and how you could be proven wrong."},body:`A **hypothesis** is a specific, testable prediction about what your change will do and why. Write it in this exact form:

\`\`\`text
If we change X for users Y, metric Z will move by at least W, because of mechanism M.
\`\`\`

The **mechanism** is the *reason* you expect the change to work: the "because" part.

For the delivery dates:

\`\`\`text
If we show estimated delivery dates on product pages (X)
for all shoppers viewing a product (Y),
purchase conversion (Z) will rise by at least 2 percent relative (W),
because uncertainty about when an item will arrive causes shoppers to abandon (M).
\`\`\`

Each slot does a job:

| Slot | Meaning | Why it's needed |
|---|---|---|
| X | the change | makes the treatment precise |
| Y | who sees it | defines who's in the test |
| Z | the metric | names what decides |
| W | the minimum move | sets the MDE (step 3) |
| M | the mechanism | explains *why*, so you know where to look |

Compare a weak version: *"Delivery dates will improve the product page."* Improve what? For whom? By how much? Why? 🤷 Nobody could ever prove that wrong, and nobody could design a test from it.

The strong version is a **bet with all the terms written down**. You might lose the bet (conversion doesn't rise), and that's fine: you'll have learned something precise. The mechanism clause is the part beginners skip, and it's the part that buys the most, as the next section shows.`,words:["hypothesis","mechanism"],quiz:{q:"Which is a complete hypothesis?",options:['"Delivery dates will help."','"Conversion will go up."','"If we show delivery dates to all shoppers, purchase conversion rises at least 2% relative, because delivery uncertainty causes abandonment."'],answer:2,why:"It names the change, the audience, the metric, the minimum size and the mechanism. The others leave out what, for whom, how much or why."}},{emoji:"🔑",title:"What the mechanism buys you",explain:{what:"The mechanism clause predicts which metric should move, which segment should move most, and what result would falsify the idea.",how:'Ask "if this reason is true, what else must be true?": purchase conversion rises, the effect is biggest for long or uncertain deliveries, and an equal lift for next-day items would cast doubt on it.',why:"It turns a pass/fail test into an explanation you can check, guides which segments to examine, and protects you from crediting the wrong cause."},body:`Why insist on the *"because"* clause? It buys you **three things**. 🎁

**1. It tells you which metric should move.** If *uncertainty causes abandonment*, then **purchase conversion** should rise. If the dates instead made people browse more without buying, the mechanism would be wrong.

**2. It tells you which segment should move most.** A **segment** is a subgroup of users: new versus returning, mobile versus desktop. If the mechanism is "uncertainty about delivery", the biggest effect should appear among:
- shoppers who used to abandon at the product page,
- items with long or unpredictable delivery times,
- gift shoppers with a deadline 🎁, who care most about *when*.

**3. It tells you what would falsify the idea.** To **falsify** is to show a claim is wrong. Here's a result that would do it:

\`\`\`text
conversion lift, items arriving tomorrow:    +2%
conversion lift, items taking three weeks:   +2%
\`\`\`

If the lift is the same whether delivery is tomorrow or in three weeks, then delivery *uncertainty* probably isn't the reason, because long, uncertain deliveries should benefit most. Something else is going on (maybe the page just looks more trustworthy). 🕵️

A hypothesis that **no result could prove wrong** isn't useful: it can't teach you anything.

So the mechanism turns one yes/no test into a **richer check**: did the right metric move, in the right segment, in the right pattern? If yes to all three, you understand *why* it worked, and you can design the next improvement.`,words:["segment","falsify"],quiz:{q:"The delivery-date lift is identical for next-day and three-week items. What does this suggest?",options:["The delivery-uncertainty mechanism is probably not the reason","The mechanism is confirmed","The test must be repeated with bigger buttons"],answer:0,why:"If uncertainty drove abandonment, long deliveries should gain most. An equal lift across delivery times points to some other reason."}},{emoji:"🎯",title:"Step 2: choosing the primary metric",explain:{what:"The primary metric is the single metric agreed in advance to decide; a good one is sensitive, attributable and tied to value.",how:"Check candidates against the three properties. Purchase conversion per visitor passes: it moves visibly, the dates plausibly affect it, and it reflects real value. Record its baseline (3.0 percent).",why:'One well-chosen decider prevents cherry-picking and makes sure a "win" means something the business actually cares about.'},body:`You need **one** number that decides: the **primary metric**, agreed in advance. A good one has three properties:

| Property | Meaning | Question to ask |
|---|---|---|
| **Sensitive** | it actually moves when the mechanism works, instead of being drowned in noise | will a real effect show up within a couple of weeks? |
| **Attributable** | your change can plausibly cause it to move | is there a believable path from X to Z? |
| **Tied to value** | moving it is good for the business and the customer | would anyone celebrate if it rose? |

For delivery dates, the best choice is **purchase conversion per visitor**:

\`\`\`text
purchase conversion = buyers ÷ visitors who saw a product page
\`\`\`

Check it against the three properties:
- **Sensitive** ✅: buying is a yes/no for each visitor, and with lots of visitors a real change shows up.
- **Attributable** ✅: the dates appear on the product page, right where the buy decision happens.
- **Tied to value** ✅: more purchases is what the business and shoppers both want.

The **baseline** is the metric's current value without your change. Here it's **3.0 percent**. You'll need it for the sample size.

Why not the other obvious candidates, **revenue** and **clicks on the new widget**? Each fails one of the three tests in an instructive way, and that's next. 👇`,words:["primary metric","sensitive","attributable","baseline"],quiz:{q:'Which property does "homepage visits" fail as the primary metric for a product-page change?',options:["Attributable: the product-page change can't plausibly affect homepage visits","Tied to value","Nothing, it's perfect"],answer:0,why:"Visitors reach the homepage before ever seeing a product page, so the delivery dates can't plausibly change it. It isn't attributable to the change."}},{emoji:"🎢",title:"Why not revenue, or widget clicks?",explain:{what:"Revenue per visitor is too noisy to be a good decider, and widget clicks measure engagement rather than outcome (a vanity metric).",how:"A few big spenders make revenue averages swing wildly, needing far more users. Clicks rise just because something is new and clickable, without showing whether buying changed.",why:'Picking the wrong primary metric either makes the test far too slow (revenue) or lets a meaningless "win" through (clicks). Explaining why is a common interview question.'},body:`**Revenue per visitor** is tied to value, but it's **noisy**: it jumps around a lot by chance. Most visitors spend nothing, and a few spend hundreds.

Picture 10 visitors:

\`\`\`text
spend: 0, 0, 0, 0, 0, 0, 0, 0, 0, 500
average = 500 ÷ 10 = 50 per visitor
\`\`\`

Now suppose that one big spender had happened to land in the *other* group. This group's average would drop from 50 to **0**. 😱 One person's luck swings the result enormously. With noise like that, you need **far more users** to see a real effect through it. So revenue is often a guardrail or secondary metric instead of the decider.

Compare conversion: that big spender counts as just **one buyer**, the same as someone spending 5. One person can't swing a conversion rate wildly.

**Clicks on the delivery-date widget** are extremely sensitive (people *will* click a shiny new thing), but they measure **engagement** with the feature, not the **outcome** you care about. **Engagement** means interacting with something: clicking, scrolling, viewing. A widget can be clicked a lot and change nothing about buying. 🖱️

A metric that looks impressive but doesn't reflect real value is called a **vanity metric**. *"Widget clicks up 400 percent!"* sounds great in a slide and means nothing if purchases didn't move.

| Candidate | Sensitive | Attributable | Tied to value | Verdict |
|---|---|---|---|---|
| purchase conversion | ✅ | ✅ | ✅ | **primary** |
| revenue per visitor | ❌ noisy | ✅ | ✅ | guardrail / secondary |
| widget clicks | ✅ | ✅ | ❌ engagement | diagnostic at most |`,words:["noisy","engagement","vanity metric"],quiz:{q:"Why is revenue per visitor a weaker primary metric than purchase conversion here?",options:["Revenue isn't valuable","A few big spenders make it noisy, so you need far more users to detect a real change","Revenue can't be measured"],answer:1,why:"Revenue is valuable, but its averages swing wildly with a few large orders. Conversion treats every buyer as one, so it's far less noisy."}},{emoji:"🛡️",title:"Guardrails and diagnostics",explain:{what:"Guardrail metrics must not get worse and can veto a win; diagnostic metrics explain why the primary moved but never decide.",how:"Set a threshold for each guardrail (returns, page load time, service contacts) and check them all. Use diagnostics (add-to-cart, checkout starts, conversion by delivery time) to test the mechanism.",why:'Guardrails catch hidden costs of a "win"; diagnostics build understanding. Keeping their roles fixed stops people using whichever number looks best to decide.'},body:`Beyond the primary metric, two more kinds of metric, with very different jobs.

**Guardrail metrics** are things that **must not get worse**, each with a threshold. Like a rule on a diet that you still have to sleep enough: 😴 losing weight doesn't count if you stopped sleeping. A guardrail can **veto** a win.

For delivery dates:
- **Return rate**: if dates nudge people towards items they later send back, that's bad.
- **Page load time** (how long the page takes to appear): if computing dates slows the page, it could cost more sales than it wins.
- **Customer service contacts**: if the dates are wrong, people will complain. 📞

**Diagnostic metrics** help explain **why** the primary moved, but they **don't decide** anything:
- add-to-cart rate,
- checkout starts,
- product-page **bounce rate** (share of visitors who leave immediately),
- conversion split by delivery time.

Diagnostics test the mechanism. If conversion rose, did add-to-cart rise too? If not, something odd is going on. If conversion rose most for long-delivery items, the mechanism looks right. 🔍

| Kind | Job | Can it change the decision? |
|---|---|---|
| primary | decides | yes |
| guardrail | protects | yes: can veto a win |
| diagnostic | explains | no |

Keeping these roles separate matters. If diagnostics were allowed to decide, you'd be back to cherry-picking: *"conversion was flat, but add-to-cart was up, so it worked!"* No: diagnostics explain, they don't decide.`,words:["guardrail metric","page load time","diagnostic metric","bounce rate"],quiz:{q:"Conversion is flat but add-to-cart (a diagnostic) rose. What does the plan say?",options:["Ship, add-to-cart rose","Don't ship on that basis: diagnostics explain, they don't decide","Make add-to-cart the new primary metric"],answer:1,why:"Only the primary metric (with guardrails) decides. Promoting a diagnostic after seeing results is exactly the cherry-picking the plan prevents."}},{emoji:"📝",title:"The ship rule (and rationalisation)",explain:{what:"The ship rule is the written condition for launching the change, such as a significant primary-metric win with no guardrail breached, set before launch.",how:"Combine the primary metric's significance threshold (p below alpha, usually 0.05) with each guardrail's threshold, and write it so anyone could apply it mechanically.",why:"Writing it first prevents rationalisation, the after-the-fact explaining away of disappointing results, and keeps the decision calm and consistent."},body:`The **ship rule** is the written condition under which you'll launch the change to everyone. Write it **now**, before launch:

\`\`\`text
Ship if purchase conversion improves with p < 0.05 AND
return rate does not rise by more than 0.2 points AND
median page load does not rise by more than 100 ms.
\`\`\`

The words in it:
- The **p-value** is the chance of seeing a difference at least as large as yours **if the change truly did nothing**. "Significant at 5 percent" means the p-value is below 0.05.
- **Alpha** is the false-positive rate you accept, usually 0.05: a 5 percent chance of declaring a win when there is none. A **false positive** is exactly that: a "win" that isn't real.
- The **median** is the middle value when all page loads are sorted; **ms** means milliseconds (thousandths of a second).

**Why write it before launch?** To prevent **rationalisation**: the very human habit of explaining away a disappointing result after the fact. 🙈 It sounds like:

> *"Conversion was flat, but engagement with the widget was great, so let's ship."*

> *"Returns went up 0.4 points, but that's probably temporary."*

Two weeks into a project, everyone *wants* it to work. With the rule on paper, the decision is mechanical: check three conditions, apply the rule. The emotional debate never starts, because it was settled when nobody yet knew the answer.

A good test of your ship rule: **could someone else apply it to the results and reach the same decision without asking you?** If yes, it's precise enough.`,words:["ship rule","p-value","alpha","false positive","median","ms","rationalisation"],quiz:{q:"Which is an example of rationalisation?",options:[`"Conversion didn't move, but people loved clicking the widget, so let's ship."`,"Writing the ship rule before launch","Checking guardrails against their thresholds"],answer:0,why:"Switching to a different reason for shipping after the primary metric disappointed is rationalisation. The pre-written rule exists to prevent it."}},{emoji:"💰",title:"Step 3: the MDE is a business choice",explain:{what:"The minimum detectable effect (MDE) is the smallest improvement worth detecting, set by what would justify the feature's cost, not by statistics.",how:"Ask the stakeholder for the smallest lift worth building, express it in absolute terms (2 percent relative of 3.0 percent = 0.06 points = 0.0006), and feed that into the sample-size formula.",why:"The MDE drives how many users and how long the test needs. Getting it from the business ensures the test is sized to detect effects someone would actually act on."},body:`The **minimum detectable effect** (**MDE**) is the smallest improvement worth detecting. It's a **business choice, not a statistical one**. 🧑‍💼

Ask the **stakeholder** (the person who owns the decision, such as the product manager): *"What's the smallest lift that would justify building and maintaining this feature?"* Engineering time, data feeds for delivery estimates and ongoing support all cost money. An effect too small to pay for those costs isn't worth detecting.

Say the baseline conversion is **3.0 percent**, and the team says anything below a **2 percent relative lift** wouldn't pay for itself. Convert that into absolute terms:

\`\`\`text
2% relative of 3.0%  = 0.02 × 3.0 = 0.06 percentage points
So the MDE is 3.00% → 3.06%, an absolute change of 0.0006 as a decimal.
\`\`\`

Two units to keep straight:
- A **percentage point** is the unit for a difference between two percentages: 3.00% to 3.06% is **0.06 percentage points**.
- **Relative lift** is that difference divided by the baseline: 0.06 ÷ 3.00 = **2 percent**.

Same change, two descriptions. The sample-size formula needs the **absolute** one, as a decimal (0.0006).

**Your job as the analyst:** extract this number from the business, then translate it into a sample size. **The sample size follows from the MDE**, not the other way round. 🔁

The classic beginner mistake is picking "1 percent" from thin air because it sounds reasonable. Interviewers specifically listen for *"the MDE comes from what the change is worth to the business."*`,words:["minimum detectable effect","MDE","stakeholder","percentage point","relative lift"],quiz:{q:"Baseline conversion is 5%, and the business needs a 10% relative lift. What is the absolute MDE?",options:["10 percentage points","0.5 percentage points (0.005)","0.05 percentage points"],answer:1,why:"10% of 5% is 0.10 × 5 = 0.5 percentage points, which is 0.005 as a decimal."}},{emoji:"🧮",title:"Step 4: the sample size, worked by hand",explain:{what:"Sample size per group ≈ 2 × (1.96 + 0.84)² × p × (1 − p) ÷ MDE², for alpha 0.05 and 80 percent power.",how:"Plug in the baseline p = 0.03 and MDE = 0.0006: 15.68 × 0.0291 ÷ 0.00000036 ≈ 1,267,000 visitors per group.",why:"It turns the business's MDE into a concrete number of users, which then sets the test's duration. It also shows why tiny MDEs demand enormous samples."},body:`The **sample size** is how many units each group needs to detect the MDE reliably. Two settings control "reliably":
- **alpha** = 0.05 (the false-positive rate you accept),
- **power** = 80 percent: the chance of detecting a real effect of size MDE.

The common approximation for comparing two conversion rates:

\`\`\`text
n per group = 2 * (1.96 + 0.84)^2 * p * (1 - p) / MDE^2
\`\`\`

\`1.96\` comes from the 5 percent alpha and \`0.84\` from the 80 percent power; treat them as constants. \`p\` is the baseline and \`MDE\` the absolute lift, both as decimals.

Step by step, with p = 0.03 and MDE = 0.0006:

\`\`\`text
1.96 + 0.84               = 2.80
2.80^2                    = 7.84
2 * 7.84                  = 15.68
p * (1 - p) = 0.03 * 0.97 = 0.0291
15.68 * 0.0291            ≈ 0.4563
MDE^2 = 0.0006^2          = 0.00000036
0.4563 / 0.00000036       ≈ 1,267,000 visitors per group
\`\`\`

About **1.27 million visitors per group**. 🤯 That's a lot! Why so many? Because the MDE is tiny (0.06 points on a 3 percent base), and it's **squared** in the bottom of the fraction: 0.0006 × 0.0006 is a minuscule number, and dividing by a minuscule number gives a huge one.

What each part does:

| Part | Bigger means... | Why |
|---|---|---|
| p × (1 − p) | more users | noisier yes/no outcome |
| MDE² | fewer users | big effects are easy to see |
| (1.96 + 0.84)² | more users | stricter alpha or higher power demands more evidence |`,words:["sample size","power"],quiz:{q:"Using the formula, a baseline of 5% and MDE of 0.005 needs about how many users per group?",options:["About 298,000","About 2,980","About 29,800"],answer:2,why:"15.68 × 0.05 × 0.95 = 0.7448; 0.005² = 0.000025; 0.7448 ÷ 0.000025 ≈ 29,792 per group."}},{emoji:"📅",title:"Duration: why whole weeks",explain:{what:"Test duration is the sample size divided by daily traffic per group, then rounded up to whole weeks (here 6.3 days becomes 14).",how:"Compute the minimum days from the sample size, round up to whole weeks so every weekday is equally represented, and prefer two weeks so any novelty effect can fade.",why:"Too short can't detect the MDE; part-weeks bias results through weekday patterns; and early novelty can inflate effects that later disappear."},body:`The product pages get **400,000 visitors a day**, split evenly, so **200,000 per group per day**:

\`\`\`text
1,267,000 ÷ 200,000 ≈ 6.3 days
\`\`\`

So run for 7 days? No. You'd run for **two full weeks**, for three reasons:

**1. Reach the sample size.** Duration must be **at least** 6.3 days, or the test can't detect the MDE. This is the floor.

**2. Whole weeks capture weekly seasonality.** **Seasonality** means regular patterns over time, like weekends behaving differently from weekdays. Weekend shoppers browse differently from Tuesday-lunchtime shoppers. 🛋️ vs 💼

\`\`\`text
6-day test starting Monday:  Mon Tue Wed Thu Fri Sat        (no Sunday!)
14-day test:                 every weekday exactly twice ✅
\`\`\`

A part-week test over-represents some days and misses others, which **biases** the result (pushes it in one direction). Whole weeks give each day of the week equal weight.

**3. Let novelty fade.** The **novelty effect** is people trying something *because it's new*, which can inflate early results that then fade. ✨ In the first days, shoppers may react to the new dates just because they're new. A second week shows whether the effect lasts.

| Reason | Sets... |
|---|---|
| reach the sample size | the minimum (6.3 days) |
| weekly seasonality | rounding up to whole weeks |
| novelty fading | preferring at least two weeks |

So: **14 days**. Notice the logic runs one way: **MDE → sample size → minimum days → round up to whole weeks**. Saying "run for two weeks" *without* checking the sample size is just a guess.`,words:["seasonality","novelty effect"],quiz:{q:"The sample size needs 9 days of traffic. How long should the test run?",options:["9 days","7 days","14 days"],answer:2,why:"9 days is the minimum to reach the sample size; rounding up to whole weeks gives 14 days, balancing weekdays and letting novelty fade. 7 days is too short."}},{emoji:"📈",title:"When the sample size is huge",explain:{what:"Halving the MDE quadruples the required sample, because the MDE is squared in the formula's denominator.",how:"1 percent instead of 2 percent relative: MDE² falls to a quarter, so the sample rises from about 1.27 million to about 5.07 million per group (25 days instead of 6.3).",why:"It explains why chasing tiny effects gets very expensive, and why an impractical sample size means renegotiating the MDE or finding a more sensitive metric."},body:`What if the team wants to detect an even smaller lift: a **1 percent** relative MDE (0.03 points) instead of 2 percent?

The MDE **halves**. In the formula it's squared in the denominator, so MDE² **quarters**, and the sample **quadruples**:

\`\`\`text
MDE = 0.0003 → MDE^2 = 0.00000009 (a quarter of 0.00000036)
n ≈ 0.4563 / 0.00000009 ≈ 5,070,000 per group
5,070,000 / 200,000 ≈ 25 days
\`\`\`

| Relative MDE | Absolute MDE | Users per group | Days at 200k/day |
|---|---|---|---|
| 4% | 0.0012 | about 317,000 | 1.6 |
| 2% | 0.0006 | about 1,267,000 | 6.3 |
| 1% | 0.0003 | about 5,070,000 | 25 |

**Halve the MDE, quadruple the sample.** 📐 Each step down the table costs four times as much traffic.

**And if it came out at 90 days?** You wouldn't run a 90-day test. It would block other tests, the world would change during it, and novelty, seasons and product changes would muddy it. Instead, go back to the stakeholder with options:
1. **Accept a larger MDE**: "We can reliably detect 2 percent in two weeks, or 1 percent in nearly four. Is 1 percent really worth waiting for?"
2. **Choose a more sensitive metric**: one closer to the change (and less noisy), such as conversion among visitors who see long delivery times, if that still reflects value.

This is a real negotiation, not a maths problem, and it's exactly the trade-off interviewers want to hear you describe: **the MDE is a business choice, and the sample size follows from it**. 🤝`,quiz:{q:"A test sized for a 3% relative MDE needs 10 days. Roughly how long for a 1.5% MDE (same traffic)?",options:["40 days","20 days","15 days"],answer:0,why:"Halving the MDE quadruples the sample, so 10 days becomes about 40 days. That's the point to renegotiate the MDE or find a more sensitive metric."}},{emoji:"🎲",title:"Step 5: what gets the coin flip",explain:{what:"The randomisation unit is what each coin flip is for: user (default), session, cluster (a group randomised together), or switchback (alternating time blocks).",how:"Pick the unit where users experience the change and where the metric is measured. Use clusters when users affect each other (network effects) and switchbacks when users can't be split at all.",why:"The wrong unit gives inconsistent experiences, lets one arm's treatment leak into the other, or makes the statistics overconfident. Interviewers expect you to choose and justify it."},body:`The **randomisation unit** is the thing each coin flip is made for. Rule: randomise at the unit where the user **experiences** the treatment and where the metric is **measured**.

**User-level** (the default): flip once per person, using their logged-in **user id** (a unique code for each account), or a **cookie** (a small note saved in the visitor's browser so the site recognises it next time) for logged-out visitors. It keeps one person's experience consistent and stops one person contributing to both groups. 🙋

**Session-level**: flip separately for each **session** (one visit). More units, so more statistical power, but **a user can see both variants**. Use it only when the treatment matters within a single visit and seeing the same version on every visit doesn't.

**Cluster-level**: when treating one person affects others. A **cluster** is a group of users randomised together: a store, a city, a seller, a friend group. In a **marketplace** (buyers and sellers trading, like eBay), giving some buyers a discount can drain stock other buyers would have bought. In a social app, if your friend gets a new sharing feature, *your* behaviour changes too. These knock-on effects between users are called **network effects**. Randomising whole clusters keeps them inside one arm. The cost: far fewer clusters than users, so **much lower power**.

**Switchback**: when you can't split users at all, alternate whole **time blocks** between control and treatment, for everyone. 🔁 Example: a ride-sharing dispatch system, or prices, where everyone in a city must see the same thing at once.

\`\`\`text
Switchback, one city:
Mon 9-10am  control   | Mon 10-11am  treatment | Mon 11-12  control | ...
\`\`\`

| Situation | Unit |
|---|---|
| delivery dates on product pages | **user** |
| a change within one visit only | session |
| social feature, marketplace | cluster |
| dispatch system, city-wide pricing | switchback |`,words:["randomisation unit","user id","cookie","session","cluster","marketplace","network effects","switchback"],quiz:{q:"Testing a new feature that lets friends share playlists. Why might user-level randomisation fail?",options:["Users can't be identified","Playlists are too long","Network effects: treated friends change the behaviour of control friends, so randomise clusters of friends instead"],answer:2,why:"If my friend gets the feature and shares with me, my behaviour (in control) changes too. Cluster randomisation keeps connected users in the same arm."}},{emoji:"🧂",title:"Salted, deterministic hashing",explain:{what:"Assignment by a salted deterministic hash: hash the experiment name (the salt) plus the user id into a bucket from 0 to 99, and map buckets to arms.",how:"The same salt-plus-id always gives the same bucket, so users stay in their group. A different salt for each experiment reshuffles everyone, so splits in different tests are unrelated.",why:"It gives consistent experiences without storing a list, keeps the split random and balanced, and stops one experiment's assignment leaking into another's."},body:`How do you assign users so each one always lands in the **same** group? Use a **deterministic hash** of the unit id plus an experiment-specific **salt**.

- A **hash** is a recipe that turns any input (like \`"u1001"\`) into a random-looking number.
- **Deterministic** means the same input **always** gives the same output. So a returning user always gets the same number, so the same group. 🔁
- A **salt** is an extra piece of text mixed into the input, usually the experiment's name, like \`"delivery-dates-v1"\`.

\`\`\`text
input = salt + ":" + user id
"delivery-dates-v1:u1001"  → hash → bucket 76 → control
"delivery-dates-v1:u1002"  → hash → bucket 14 → treatment
"delivery-dates-v1:u1001"  → hash → bucket 76 → control   (same again ✅)
\`\`\`

A **bucket** here is a number from 0 to 99 made from the hash. Buckets 0 to 49 go to treatment and 50 to 99 to control: a 50/50 split.

**Why the salt?** Without it, every experiment would hash the same id the same way. User u1002 would be in treatment in **every** test the company runs, and u1001 in control in every test. Then being in treatment for the delivery test would predict being in treatment for the next test, and their effects would tangle together. 🧶

With a different salt per experiment, the split for each test is **independent** of the others: being in treatment in one test tells you nothing about any other.

\`\`\`text
"delivery-dates-v1:u1001" → bucket 76 → control
"new-search-v3:u1001"     → some other bucket, unrelated to 76
\`\`\`

Think of shuffling a fresh deck of cards for every game, instead of dealing everyone the same hand forever. 🃏`,words:["hash","deterministic","salt","bucket"],quiz:{q:"What goes wrong if every experiment uses the same unsalted hash of the user id?",options:["Users would switch groups on every visit","The same users would be in treatment in every experiment, tangling tests together","Nothing"],answer:1,why:"Without a salt, each user's bucket is identical across tests, so treatment groups overlap completely. A per-experiment salt makes each split independent."}},{emoji:"🐍",title:"The assignment code, line by line",explain:{what:"A short Python function that assigns a user to control or treatment by running the experiment name plus the user id through a hash to get a bucket from 0 to 99.",how:"It builds the salted text, hashes it with sha256, converts the result to a number, takes the remainder after dividing by 100, and sends buckets under 50 to treatment.",why:"It shows concretely how assignment can be random, balanced (about 50/50) and consistent for returning users, which is exactly what interviewers ask about."},body:'Here\'s assignment in **Python** (a programming language):\n\n```python\nimport hashlib\n\ndef assign(user_id, experiment="delivery-dates-v1"):\n    key = f"{experiment}:{user_id}".encode()\n    bucket = int(hashlib.sha256(key).hexdigest(), 16) % 100\n    return "treatment" if bucket < 50 else "control"\n\nfor user in ["u1001", "u1002", "u1003", "u1001"]:\n    print(user, assign(user))\n```\n\nOutput:\n\n```text\nu1001 control\nu1002 treatment\nu1003 control\nu1001 control\n```\n\nLine by line:\n- `import hashlib` brings in Python\'s built-in hash toolkit.\n- `def assign(...)` creates a **function** (a named, reusable recipe) taking a user id; the experiment name defaults to `"delivery-dates-v1"`, our salt.\n- `f"{experiment}:{user_id}"` glues the salt and id into one **string** (a piece of text), such as `"delivery-dates-v1:u1001"`. `.encode()` turns the text into **bytes** (the raw form computers store text in), which the hash needs.\n- `hashlib.sha256(key).hexdigest()` produces a long, random-looking code written in **hexadecimal** (counting in base 16, with digits 0 to 9 and letters a to f). Same key, same code, always.\n- `int(..., 16)` turns that code into a (huge) whole number. `% 100` keeps the **remainder** after dividing by 100, giving a bucket from 0 to 99. (17 % 5 is 2, because 17 = 3 × 5 + 2.)\n- `return "treatment" if bucket < 50 else "control"` hands back the group: buckets 0 to 49 go to treatment, 50 to 99 to control.\n- The **for loop** runs `assign` for each id in the list and prints the result.\n\nNotice `u1001` gets `control` **both** times: that\'s the sameness across visits we want. ✅ Running this for 100,000 made-up ids gave **50,093 control and 49,907 treatment**, close to 50/50 as expected.',words:["Python","function","string","bytes","hexadecimal","remainder","for loop"],quiz:{q:"What is 47 % 10 in Python?",options:["4","7","4.7"],answer:1,why:"% gives the remainder after dividing. 47 = 4 × 10 + 7, so the remainder is 7. This is how the code turns a huge number into a bucket from 0 to 99."}},{emoji:"⚖️",title:"Step 6: the sample ratio check",explain:{what:"A sample ratio check uses a chi-squared test to see whether group sizes differ from the planned split by more than chance allows; if so, that's a sample ratio mismatch (SRM).",how:"Compute the expected count per group, then sum (observed − expected)² ÷ expected over the groups. Here 25.3 is far above the usual 10.8 alarm line, so the split is broken.",why:"An SRM means users are being lost from one arm, usually not at random, so any measured lift could be an artefact. You must explain it before trusting results."},body:`Before you read a single metric, check that the experiment machinery works. First: **is the split what you planned?**

You planned 50/50. After two weeks:

\`\`\`text
control:   1,270,000 users
treatment: 1,262,000 users
\`\`\`

Close enough? Your eyes can't tell; a test can. A **chi-squared test** compares observed counts with the counts you expected:

\`\`\`text
Total = 2,532,000, so expected per group E = 1,266,000
chi-squared = (1,270,000 − 1,266,000)^2 / E + (1,262,000 − 1,266,000)^2 / E
            = 4,000^2 / 1,266,000 + 4,000^2 / 1,266,000
            = 16,000,000 / 1,266,000 + 16,000,000 / 1,266,000
            ≈ 12.64 + 12.64 ≈ 25.3
\`\`\`

Many teams flag a **sample ratio mismatch** (**SRM**: group sizes differing from the plan by more than chance allows) when chi-squared is above about **10.8**, which corresponds to a p-value below 0.001. At **25.3**, this is a mismatch. 🚨

A gap of 8,000 users sounds small next to 1.27 million, but with samples this big, a fair coin almost never drifts that far.

**What causes an SRM?** Something is **losing users from one arm**:
- a **bug** (a mistake in the code), such as the new page crashing on some phones before it logs the visit,
- a redirect that drops the logging,
- a **bot** filter (bots are automated programs pretending to be users) that treats the two pages differently.

**Why it's serious:** the missing users are probably *not* random (say, people on old phones). The arms are then no longer alike, and any lift could come from **who's missing**, not from the dates.

**Rule: do not read the metrics until the SRM is explained and fixed.** 🛑`,words:["chi-squared test","sample ratio mismatch","SRM","bug","bot"],quiz:{q:"A 50/50 test ends with 500,200 vs 499,800 users. Expected is 500,000 each. What's chi-squared?",options:["About 25","About 400","About 0.16, no SRM"],answer:2,why:"Each group is 200 off: 200² ÷ 500,000 = 0.08, twice gives 0.16. That's far below 10.8, so the split looks fine."}},{emoji:"🅰️",title:"A/A tests and exposure checks",explain:{what:"An A/A test gives both arms the identical experience to check the testing pipeline; an exposure check confirms treatment users actually saw the change.",how:"In an A/A test, group sizes should match the plan and only about 5 percent of metric comparisons should look significant. For exposure, log when the change is displayed and confirm it reached the treatment group.",why:"A broken pipeline makes every result untrustworthy, and a change that didn't display isn't being tested. Checking first saves you from acting on artefacts."},body:`Two more checks on the machinery before you trust any result.

**The A/A test.** Before trusting a new testing **pipeline** (the chain of code that assigns users, logs what they do and computes the metrics), run an experiment where **both arms get the identical, unchanged experience**. It tests the testing system itself. 🔧

Since nothing differs between the arms:
- group sizes should match the plan (no SRM),
- a metric should come out "significant" only about **5 percent** of the time, the alpha you accept.

\`\`\`text
Run 100 A/A comparisons (metrics × repeats):
healthy pipeline → about 5 "significant" results (pure chance) ✅
broken pipeline  → 30 "significant" results 🚨 something is wrong
\`\`\`

If an A/A test keeps producing "wins" between identical groups, the assignment or logging is broken, and **every real A/B result from that pipeline would be untrustworthy**. It's like checking a bathroom scale by weighing the same bag of flour twice: if the readings differ, don't trust it with anything else. ⚖️

What an A/A test or SRM check can catch:
- assignment code that doesn't really split 50/50,
- logging that drops events for one arm,
- crashes or bot filters removing users from one arm,
- metric calculations that show "significant" differences between identical groups far too often.

**The exposure check.** Did the treatment actually appear for users assigned to it? If the delivery dates failed to show for half the treatment group (say, the date service timed out), you're not testing "dates versus no dates"; you're testing something muddier. Log each time the dates are actually displayed, and check that treatment users really saw them. 👀`,words:["pipeline","A/A test","exposure check"],quiz:{q:'An A/A test shows 25 of 100 metric comparisons as "significant". What does that suggest?',options:["The pipeline is probably broken, since about 5 would be expected by chance","The unchanged page is better than itself","Everything is fine"],answer:0,why:"With identical arms, about 5 percent should look significant by chance at alpha 0.05. 25 percent means assignment, logging or metric calculations are faulty."}},{emoji:"📑",title:"Step 7: the analysis plan",explain:{what:"The analysis plan fixes the statistical test, who is included, how outliers are handled, and which segments are examined (as exploratory) before launch.",how:"Use a two-proportion z-test on conversion among product-page visitors, cap extreme revenue values at a high percentile for guardrails, and label segment cuts as idea-generating only.",why:"Pre-committing to one analysis prevents trying many and reporting the best, and labelling segments exploratory avoids mistaking chance patterns for decisions."},body:`Finally, write down **how** you'll analyse the results, before launch:

**The test.** A **two-proportion z-test** on purchase conversion: it compares two rates and gives a p-value, by measuring how far apart the two arms are compared with the usual size of chance wobble.

**Who is included.** Visitors who reached a product page, because **only they could see the dates**. Including people who never reached a product page would add identical noise to both arms and dilute the effect.

**Outliers.** An **outlier** is a value far from the rest. For revenue guardrails, **cap** extreme orders (replace anything above a limit with the limit), for example at the **99.9th percentile** (the value 99.9 percent of orders are below), so one bulk buyer can't decide the result. 🐋

\`\`\`text
orders: 20, 35, 50, ..., 80, 12,000
cap at 99.9th percentile (say 900): 20, 35, 50, ..., 80, 900
\`\`\`

**Segments.** List which you'll look at (new versus returning, long versus short delivery times) and label them **exploratory**: they generate ideas for future tests rather than deciding this one. Why? Slice the data into 20 segments and, by chance alone, about one will look "significant" at 0.05 even if the change does nothing. 🎲 Treating a lucky segment as a decision is just cherry-picking in disguise.

| Plan item | Our choice |
|---|---|
| test | two-proportion z-test on purchase conversion |
| population | visitors who reached a product page |
| outliers | cap revenue at the 99.9th percentile for guardrails |
| segments | new vs returning, delivery time: exploratory only |

Like everything else, writing this down **first** stops you from trying five analyses and reporting the one you like.`,words:["two-proportion z-test","outlier","cap","percentile","exploratory"],quiz:{q:"You look at 20 segments and one shows a significant lift. What's the right interpretation?",options:["About one in 20 would look significant by chance, so treat it as an idea to test properly later","Ship to that segment immediately","The whole test is invalid"],answer:0,why:`With 20 cuts at the 0.05 level, about one false "win" is expected. Exploratory segments suggest future tests; they don't decide this one.`}},{emoji:"🎤",title:"Worked example: the whole plan, out loud",explain:{what:"The complete seven-step experiment plan for the delivery-date test, as you would say it in an interview, with the reason for each line.",how:"Walk through hypothesis, metrics and ship rule, MDE, sample size and duration, randomisation unit, validity checks and analysis plan, with concrete numbers for each.",why:"Saying the full structure shows the disciplined sequence interviewers grade, and each line answers a question they'd otherwise ask."},body:`Here's the whole plan as you'd say it in an interview:

\`\`\`text
1. Hypothesis: If we show delivery dates on product pages for all shoppers,
   purchase conversion will rise by at least 2% relative, because delivery
   uncertainty causes abandonment.
2. Primary: purchase conversion per visitor (baseline 3.0%).
   Guardrails: return rate (+0.2 pt max), page load (+100 ms max), CS contacts.
   Diagnostics: add-to-cart, checkout starts, conversion by delivery time.
   Ship rule: primary significant at 0.05 and no guardrail breached.
3. MDE: 0.06 points (2% relative), set by the business.
4. Sample: ~1.27M per group. Traffic 200k per group per day -> 6.3 days.
   Duration: 14 days (whole weeks, novelty fades).
5. Unit: user id (cookie if logged out), salted hash, 50/50.
6. Validity: SRM chi-squared check, exposure logging, prior A/A on pipeline.
7. Analysis: two-proportion z-test on product-page visitors; segments exploratory.
\`\`\`

(CS means customer service.) **Why each line is there:**

- **Line 1** gives the interviewer the **mechanism**, so they know you'll look for the effect among long-delivery items, and what would prove you wrong.
- **Line 2** shows you know the difference between **deciding** (primary), **protecting** (guardrails) and **explaining** (diagnostics), and that the ship rule is fixed in advance.
- **Line 3** shows the MDE came **from the business**, which interviewers specifically listen for.
- **Line 4** connects **MDE → sample size → duration** and explains whole weeks. This is where many candidates lose points by just saying "two weeks".
- **Lines 5 to 7** show you won't trust a number until the **machinery is checked**, and that the analysis is fixed before the data exists.

Delivered calmly, this takes about two minutes, and it often leads the interviewer to skip ahead: *"Great, let's talk about what you'd do if the SRM check fails."* That's a good sign: they've seen the structure and want to probe depth. 💪`,quiz:{q:"Which line most directly shows the interviewer that the MDE came from the business?",options:["Line 5: unit","Line 3: MDE of 0.06 points, set by the business","Line 7: analysis"],answer:1,why:"Line 3 states the MDE and that it was set by the business, the point interviewers specifically listen for."}},{emoji:"🧪",title:"The sample size in code",explain:{what:"A Python function that computes the per-group sample size from the baseline rate and MDE, with alpha and power constants as defaults.",how:"It applies 2 × (z_a + z_b)² × p × (1 − p) ÷ MDE², then divides by daily traffic per group to get days. Calling it with half the MDE shows the sample quadrupling.",why:"It makes sizing quick and repeatable, so you can explore trade-offs (MDE versus duration) live with a stakeholder or interviewer."},body:'The sizing formula as a tiny Python function, so you can try different baselines and MDEs quickly:\n\n```python\ndef n_per_group(p, mde, z_a=1.96, z_b=0.84):\n    return 2 * (z_a + z_b) ** 2 * p * (1 - p) / mde ** 2\n\nn = n_per_group(0.03, 0.0006)\ndays = n / 200_000\nprint(round(n), round(days, 1))   # 1267467 6.3\n```\n\nLine by line:\n- `def n_per_group(p, mde, z_a=1.96, z_b=0.84):` creates a function. `z_a` and `z_b` **default** to the constants for alpha 0.05 and power 0.8, so you only need to pass them if you want different settings.\n- `return ...` hands back the formula\'s answer. `** 2` means "squared" (`**` is Python\'s power sign), and `*` and `/` multiply and divide.\n- `n = n_per_group(0.03, 0.0006)` runs it for our test: baseline 3 percent, MDE 0.06 points.\n- `days = n / 200_000` converts the sample into days at 200,000 users per group per day. Python lets you write `200_000` with an underscore for readability; it\'s just 200000.\n- `print(round(n), round(days, 1))` shows both, rounded. The `#` starts a **comment**, a note for humans: here, the expected output.\n\nIt prints `1267467 6.3`, matching the hand calculation. ✅\n\nNow play with it:\n\n| Call | Result | Lesson |\n|---|---|---|\n| `n_per_group(0.03, 0.0006)` | about 1,267,000 | our test |\n| `n_per_group(0.03, 0.0003)` | about 5,070,000 | halve the MDE, quadruple the sample |\n| `n_per_group(0.05, 0.005)` | about 29,800 | a bigger MDE needs far fewer users |\n\nBeing able to say *"let me just size that"* and produce a number in an interview is a real advantage. 🚀',words:["default","comment"],quiz:{q:"What does `n_per_group(0.03, 0.0012)` return, roughly (double our MDE)?",options:["About 317,000","About 5,070,000","About 2,534,000"],answer:0,why:"Doubling the MDE divides the sample by four: 1,267,000 ÷ 4 ≈ 317,000 per group."}},{emoji:"🚧",title:"Traps beginners fall into",body:`The mistakes that cost candidates (and companies) the most:

1. **Choosing a vanity metric as primary.** Widget clicks look great but measure engagement, not outcome. Pick a metric that is sensitive, attributable and tied to value.
2. **Treating the MDE as a statistics question.** Candidates pick "1 percent" from thin air. The MDE comes from what the change is worth to the business.
3. **Not connecting MDE to duration.** Saying "run for two weeks" without checking the sample size is a guess.
4. **Running a part-week test.** Weekday seasonality then biases the result. Round up to whole weeks.
5. **Skipping the validity checks.** An SRM or broken logging makes the lift meaningless. Run an A/A test on a new pipeline; check the ratio before every readout.
6. **Writing the ship rule after the results.** This invites rationalisation. Write it first.
7. **Hypothesis with no mechanism.** "Conversion will go up" tells you nothing about which segments or metrics to examine, or what would prove you wrong.
8. **Letting diagnostics decide.** "Conversion was flat but add-to-cart rose" isn't a win. Diagnostics explain; they don't decide.
9. **Using user-level randomisation when users affect each other.** Marketplaces and social features need clusters (or switchbacks).
10. **Treating a lucky segment as a result.** Segments are exploratory.`,quiz:{q:`A candidate says "I'd run it for two weeks" without any calculation. What's missing?`,options:["Nothing, two weeks is always right","A switchback design","The link from MDE to sample size to minimum duration, then rounding to whole weeks"],answer:2,why:"Duration must first reach the sample size implied by the MDE. Only then do you round up to whole weeks for seasonality and novelty."}},{emoji:"🎙️",title:"How this shows up in interviews",body:`When asked *"how would you test X?"*, **say the seven headings aloud before filling any in**:
> *"Hypothesis, metrics and ship rule, MDE, sample size and duration, randomisation unit, validity checks, analysis plan."*

Interviewers often then skip you ahead to the part they care about. That's good: it means they trust your structure.

**Have a number ready:**
> *"At a 3 percent baseline and a 2 percent relative MDE, this needs about 1.3 million users per arm, so I'd ask how much traffic the page gets before committing to a duration."*

**Mention guardrails before being asked.** It signals maturity.

**Tailor to the company:**
- For **Amazon**, tie the ship rule to a customer or cost outcome (returns, delivery promise accuracy).
- For **Meta**, mention **network effects** and cluster randomisation if the feature is social.

**Likely follow-ups, with answers:**
- *"Why not use revenue?"* It's noisy: a few big spenders swing it, so it needs far more users. I'd keep it as a guardrail.
- *"What if the sample size needs three months?"* Renegotiate the MDE with the stakeholder, or find a more sensitive metric.
- *"Why two weeks if you only need six days?"* Whole weeks capture weekly seasonality, and a second week lets novelty fade.
- *"How do you know the split works?"* An A/A test on the pipeline, plus a sample ratio check before every readout.
- *"What does the mechanism buy you?"* Which metric should move, which segment should move most, and what would falsify the idea.

Structure, numbers, then judgement. That's the whole game. 🏆`,quiz:{q:'"Why two weeks if you only need six days?" Best answer?',options:['"Two weeks is what everyone does."','"Whole weeks capture weekday patterns, and a second week lets novelty effects fade; six days is only the minimum to reach the sample size."','"To collect more data just in case."'],answer:1,why:"It names both reasons (seasonality and novelty) and distinguishes the minimum duration from the chosen one."}},{emoji:"🏁",title:"Recap: seven decisions before data",body:`Here's your interview-ready sequence:

- 🗺️ An experiment is **a set of decisions made before data arrives**.
- 💡 **Hypothesis**: *if we change X for users Y, metric Z moves by at least W because of mechanism M.* The mechanism names the **metric**, the **segment** that should move most, and what would **falsify** it.
- 🎯 The **primary metric** is **sensitive, attributable and tied to value**; revenue is noisier and widget clicks measure engagement, not outcome.
- 🛡️ **Guardrails** can veto a win; **diagnostics** explain but don't decide; the **ship rule** is written before launch to prevent **rationalisation**.
- 💰 The **MDE is a business choice**; the sample size follows from it. **Halving the MDE quadruples the sample.**
- 🧮 Delivery dates: 3% baseline, 0.06-point MDE → about **1.27M per group** → 6.3 days → **14 days**.
- 📅 Run **whole weeks**: reach the sample size, capture weekly seasonality, let novelty fade.
- 🎲 Randomise **by user** by default with a **salted deterministic hash**; use **clusters** or **switchbacks** when users affect each other or can't be split.
- ⚖️ Check the pipeline with an **A/A test** or **sample ratio check** before trusting any readout.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! Which sequence is right?",options:["Pick a duration, then work out the MDE","Get the MDE from the business, compute the sample size, then the duration rounded to whole weeks","Run until significant, then write the ship rule"],answer:1,why:"The MDE drives the sample size, which sets the minimum duration, rounded up to whole weeks. The ship rule is written before any of it runs."}}],glossary:[{term:"experiment",meaning:"Randomly splitting people into groups, showing each a different version, and comparing an outcome."},{term:"A/B test",meaning:"Another name for such an experiment, comparing a current version (A) with a new one (B)."},{term:"control",meaning:'The group that sees the current version, the "what would have happened anyway" reference.'},{term:"treatment",meaning:"The group that sees the new version being tested."},{term:"arm",meaning:"Another word for one group in an experiment."},{term:"randomisation",meaning:"Using chance to decide which group each person joins, so the groups are alike on average."},{term:"metric",meaning:"A number computed from data to measure something, such as the share of visitors who buy."},{term:"conversion rate",meaning:"The share of people who complete a goal; 3 buyers per 100 visitors is 3 percent."},{term:"hypothesis",meaning:"A specific, testable prediction about what a change will do and why."},{term:"mechanism",meaning:'The reason you expect a change to work: the "because" part of the hypothesis.'},{term:"segment",meaning:"A subgroup of users, such as new versus returning shoppers or mobile versus desktop."},{term:"falsify",meaning:"To show that a claim is wrong."},{term:"primary metric",meaning:"The single metric agreed in advance to decide whether to ship."},{term:"sensitive",meaning:"Describes a metric that visibly moves when the change really works, rather than being drowned in noise."},{term:"attributable",meaning:"Describes a metric your change can plausibly cause to move."},{term:"baseline",meaning:"A metric's current value without the change, such as 3.0 percent conversion."},{term:"noisy",meaning:"Jumping around a lot by chance, so real changes are hard to see."},{term:"engagement",meaning:"Interacting with something, such as clicking, scrolling or viewing, as opposed to a business outcome like buying."},{term:"vanity metric",meaning:"A metric that looks impressive but does not reflect real value, such as clicks on a new widget."},{term:"guardrail metric",meaning:"A metric that must not get worse beyond a threshold; it can veto a win."},{term:"page load time",meaning:"How long a web page takes to appear for the user."},{term:"diagnostic metric",meaning:"A metric that helps explain why the primary metric moved, but does not decide anything."},{term:"bounce rate",meaning:"The share of visitors who leave a page almost immediately without doing anything."},{term:"ship rule",meaning:"The written condition under which a change will be launched to everyone, set before the test."},{term:"p-value",meaning:"The chance of seeing a difference at least as large as yours if the change truly did nothing."},{term:"alpha",meaning:"The false-positive rate you accept, usually 0.05."},{term:"false positive",meaning:"Declaring a win, or an effect, that is not really there."},{term:"median",meaning:"The middle value when all values are sorted."},{term:"ms",meaning:"Milliseconds: thousandths of a second."},{term:"rationalisation",meaning:"Explaining away a disappointing result after the fact, such as switching to a different reason to ship."},{term:"minimum detectable effect",meaning:"The smallest improvement worth detecting, set by what would justify the cost of the feature."},{term:"MDE",meaning:"Short for minimum detectable effect."},{term:"stakeholder",meaning:"A person who owns or is affected by the decision, such as a product manager."},{term:"percentage point",meaning:"The unit for the difference between two percentages: 3.00% to 3.06% is 0.06 points."},{term:"relative lift",meaning:"A change divided by the baseline: 0.06 points on 3.00% is a 2 percent relative lift."},{term:"sample size",meaning:"The number of units needed in each group to detect the MDE reliably."},{term:"power",meaning:"The chance of detecting a real effect of size MDE; usually set to 80 percent."},{term:"seasonality",meaning:"Regular patterns over time, such as weekends behaving differently from weekdays."},{term:"novelty effect",meaning:"People trying something because it is new, inflating early results that later fade."},{term:"randomisation unit",meaning:"The thing each coin flip is made for: user, session, cluster or time block."},{term:"user id",meaning:"A unique code identifying each logged-in account."},{term:"cookie",meaning:"A small note a website saves in a visitor's browser so it can recognise that browser next time."},{term:"session",meaning:"One visit to a website or app, from arriving to leaving."},{term:"cluster",meaning:"A group of users randomised together, such as a store, city, seller or friend group."},{term:"marketplace",meaning:"A platform where buyers and sellers trade, such as eBay."},{term:"network effects",meaning:"Knock-on effects where one user's experience changes how other users behave."},{term:"switchback",meaning:"A design that alternates whole time blocks between control and treatment for everyone."},{term:"hash",meaning:"A recipe that turns any input, such as a user id, into a random-looking number."},{term:"deterministic",meaning:"Always giving the same output for the same input."},{term:"salt",meaning:"An extra piece of text, usually the experiment name, mixed into the hash input so each experiment's split is independent."},{term:"bucket",meaning:"A number from 0 to 99 made from the hash, used to place a user in an arm."},{term:"Python",meaning:"A popular programming language for writing instructions a computer follows."},{term:"function",meaning:"A named, reusable recipe of instructions; in Python you create one with def."},{term:"string",meaning:'A piece of text inside a program, written in quotes, like "u1001".'},{term:"bytes",meaning:"The raw form in which computers store text and other data."},{term:"hexadecimal",meaning:"Counting in base 16, using digits 0 to 9 and letters a to f."},{term:"remainder",meaning:"What is left over after dividing; Python writes it with %, so 17 % 5 is 2."},{term:"for loop",meaning:"Python code written for item in items: that runs the indented lines once for each item."},{term:"chi-squared test",meaning:"A test comparing observed counts with expected counts; here used to check the group split."},{term:"sample ratio mismatch",meaning:"Group sizes differing from the planned split by more than chance allows, signalling a bug."},{term:"SRM",meaning:"Short for sample ratio mismatch."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"bot",meaning:"An automated program that pretends to be a human user."},{term:"pipeline",meaning:"The chain of code that assigns users, logs what they do and computes the metrics."},{term:"A/A test",meaning:"An experiment where both groups get the identical experience, used to check the testing system itself."},{term:"exposure check",meaning:"Confirming that users assigned to the treatment actually saw the change."},{term:"two-proportion z-test",meaning:"A standard test comparing two rates and giving a p-value."},{term:"outlier",meaning:"A value far from the rest, such as one enormous order."},{term:"cap",meaning:"To replace values above a limit with the limit itself, so one extreme value cannot dominate."},{term:"percentile",meaning:"The value below which a given share of the data falls; the 99.9th percentile has 99.9 percent of values below it."},{term:"exploratory",meaning:"Describes analysis meant to generate ideas for future tests rather than to decide this one."},{term:"default",meaning:"A value a function uses automatically when you don't supply one."},{term:"comment",meaning:"A note for humans inside code; in Python it starts with # and the computer ignores it."}]};export{e as default};
