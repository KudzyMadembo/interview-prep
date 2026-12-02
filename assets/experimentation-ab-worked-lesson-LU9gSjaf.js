const e={id:"experimentation-ab-worked-lesson",unitId:"experimentation-ab",order:1,title:"Design an experiment before looking at outcomes",summary:"An A/B test only answers a question if you decide the rules before any data arrives: what changes, who gets the coin flip, which metric decides, what must not get worse, and how long you run. This lesson builds that plan for a new checkout page and works a full example from users and conversions to lift, uncertainty and sample size. It also explains why you randomise by user and why stopping the moment p drops below 0.05 is a trap.",keyPoints:["Write the treatment, randomisation unit, primary metric, guardrails, minimum detectable effect, ship rule and duration down before launch.","Randomise a checkout test by user: it keeps each person's experience consistent, matches the unit you measure, and stops session-level data from faking a bigger sample and understating variance.","Decide in advance how users who never reach checkout are handled, usually by analysing only users who reach the trigger page.","From 8 to 9 percent is a 1 percentage point absolute lift and a 12.5 percent relative lift; report both plus an uncertainty interval.","A guardrail such as refund rate, page load time or support contacts can veto a winning primary metric.","Peeking and stopping at the first p below 0.05 inflates false positives; fix the duration or use a sequential design, and check the assignment ratio and logging before reading any lift."],body:"",resources:[],video:{youtubeId:"IH2YdosJEZM",title:"Randomization Units in A/B Testing: Easy Explanation for Data Science Interviews",channel:"Emma Ding"},check:[{q:"You are testing a new checkout page. Explain why you randomise by user rather than by session or page view, and what goes wrong if you do not.",rubric:["A user who visits several times would see different variants and the experience would be inconsistent","Outcomes are measured per user, so assignment and measurement should share a unit","Session-level randomisation inflates sample size and understates variance","Define how users who never reach checkout are handled"]},{q:"Conversion moved from 8 to 9 percent. State the absolute and relative lift, and give one guardrail that could change your recommendation to ship.",rubric:["Absolute lift is 1 percentage point; relative lift is 12.5 percent","Report both plus an uncertainty interval","A guardrail such as refund rate, page load time or support contacts could veto the win","Decide the ship rule and guardrails before looking at outcomes"]},{q:"A stakeholder checks the dashboard daily and wants to stop as soon as p drops below 0.05. Explain the problem and the legitimate alternative.",rubric:["Repeated looks with a fixed threshold inflate the false-positive rate well above 5 percent","Either fix the duration in advance and read once, or use a sequential design built for repeated looks","Looking is fine; deciding on an early look is not","Also check assignment ratio and instrumentation before interpreting any lift"]}],bites:[{emoji:"🚪",title:"The shop owner's freshly painted door",body:`A shop owner repaints the front door bright red on Monday. On Tuesday, more customers come in. 🎨 Was it the door? Or was Tuesday payday? Or sunny? Or did a local blog mention the shop?

**Comparing "before" and "after" can't tell these apart.** Everything else that changed between Monday and Tuesday gets mixed in with the door.

Product teams at Google, Meta and Amazon face this puzzle every day. They change a page, a button or an email, a number moves, and they need to know: *did **our change** move it?*

The tool for this is a **controlled experiment**, usually called an **A/B test**. Instead of comparing Monday with Tuesday, you show the old version and the new version **at the same time** to two randomly chosen groups of people, and compare the groups. Payday, sunshine and news stories hit both groups equally, so the only systematic difference left is your change. 🎯

Here's the twist that this lesson is about: **most of the work happens before any data arrives.** If you decide what counts as success *after* seeing the numbers, you'll almost always find a way to call the result a win. (There's always *some* number on the dashboard that went up.)

**By the end you'll be able to:**
- design a simple experiment out loud in an interview, using a new checkout page as the example,
- explain why you randomise by **user** (not by visit),
- calculate absolute and relative lift and put an uncertainty range around them,
- work out how many users you need and how long to run,
- and explain why checking the dashboard daily and stopping early is a trap. 🪤`,words:["controlled experiment"],quiz:{q:`Why can't "before versus after" prove the new door caused more customers?`,options:["Other things that changed at the same time (payday, weather) are mixed in","Doors never affect customers","You need at least a year of data"],answer:0,why:"Anything else that changed between the two days could explain the jump. Running both versions at the same time, on random groups, removes those other explanations."}},{emoji:"🥤",title:"A/B tests: a coin flip for every person",explain:{what:"An A/B test randomly assigns people to a control group (current version) or a treatment group (new version) at the same time and compares an outcome between them.",how:"A coin flip (randomisation) decides each person's group, so the groups are alike on average in every way. Any remaining difference in outcomes is either caused by the change or by luck.",why:"It's the only reliable way to know whether your change caused a metric to move, rather than payday, weather or news, which hit both groups equally."},body:`An **A/B test** (or **experiment**) randomly splits people into groups, shows each group a different version of something, and compares an outcome. Think of a blind taste test where a coin flip decides which cola each person drinks. 🥤

- The **control** (group A) sees the current, unchanged version. It's your *"what would have happened anyway"* reference.
- The **treatment** (group B, also called the **variant**) sees the new version.
- **Arm** is another word for one of these groups.

**Randomisation** means using chance (like a coin flip) to decide which group each person joins. This is the magic ingredient. ✨ Because a coin doesn't care who you are, the two groups end up alike **on average in every way**: age, country, how keen a shopper they are, even things you never measured or thought of.

\`\`\`text
              everyone arriving this fortnight
                          |
                     coin flip 🪙
                    /            \\
           control (A)          treatment (B)
        old 3-page checkout    new 1-page checkout
                    \\            /
                 compare % who buy
\`\`\`

So if group B buys more, there are only two explanations left:
1. the new checkout caused it, or
2. plain luck in who landed where.

The statistics in this lesson are about telling those two apart. And the **design**, written before launch, is about making sure nothing else sneaks in.

Notice what *didn't* need to happen: you didn't need to find "similar" people by hand or adjust for payday. Running both arms **at the same time**, on **randomly assigned** people, handles all of that for free.`,words:["A/B test","experiment","control","treatment","variant","arm","randomisation"],quiz:{q:"What does randomisation guarantee about the two groups?",options:["They're alike on average in every way, even in things you didn't measure","They're exactly identical","They contain only new users"],answer:0,why:"A coin flip doesn't depend on anything about the person, so on average the groups match on every trait. Small chance differences remain, which statistics accounts for."}},{emoji:"📜",title:"Write the rules before the game",explain:{what:"The pre-launch plan: six decisions written down before any data arrives (treatment, randomisation unit, primary metric and baseline, guardrails, MDE and ship rule, duration and who is counted).",how:"Agree each item with the team and record it. After the test, you apply the written rules rather than choosing what counts based on the results.",why:"With many metrics, chance alone makes some look good. Fixing the rules in advance stops you talking yourself into a false win, and it keeps hard decisions calm."},body:`Think of an experiment like a bet with a friend: you agree the rules **before** the game starts, because afterwards, whoever is losing argues for different rules. 🎲

Why is this so important? A company dashboard shows dozens of numbers. If the change does nothing at all, some of them will go up and some down by pure chance. If you pick which number "counts" *after* looking, you'll almost always find a green one and call it a win. That's not analysis; it's storytelling.

So, **before launch**, write down six things:

| # | Decision | Checkout example |
|---|---|---|
| 1 | **The treatment**: exactly what changes | a one-page checkout replacing the three-page one, on web and app |
| 2 | **The randomisation unit**: who gets the coin flip | the user |
| 3 | **The primary metric and baseline** | share of users reaching checkout who buy; currently 8% |
| 4 | **Guardrails**: what must not get worse | refund rate, page load time, support contacts |
| 5 | **MDE and ship rule** | ship if significantly better by at least 1 point and no guardrail breached |
| 6 | **Duration and who is counted** | 14 days; only users who reach checkout |

Vague treatments ("improve checkout") give vague results, so item 1 is written precisely. The rest of the lesson unpacks each row.

In an interview, saying these six headings **out loud before filling them in** shows structure immediately. It's the single best habit for any "how would you test X?" question. 💪`,quiz:{q:"Why must the primary metric be chosen before seeing results?",options:["Because the dashboard can't show it later","Because metrics change every day","Because with many metrics some move by chance, and choosing afterwards lets you pick a lucky one"],answer:2,why:`If the change does nothing, chance still moves some metrics up. Picking the decider after looking means you can almost always find a "win" that isn't real.`}},{emoji:"🌡️",title:"Metrics, baselines and the primary metric",explain:{what:"A metric is a number that measures the business; the baseline is its current value; the primary metric is the single metric agreed in advance to decide whether to ship.",how:"Pick one metric the change directly affects, measured per user, and record its recent value as the baseline (here 8 percent purchase conversion among users who reach checkout).",why:"One pre-agreed decider prevents cherry-picking, and the baseline is needed to calculate how many users the test needs."},body:`A **metric** is a number you compute to measure something, such as *"share of users who bought something"*. Think of it as a thermometer reading for the business. 🌡️

The **conversion rate** is the share of people who complete a goal (here, buying):

\`\`\`text
conversion rate = buyers ÷ users
160 buyers ÷ 2,000 users = 0.08 = 8%
\`\`\`

The **baseline** is the metric's value **today**, without your change. If 8 percent of checkout visitors currently buy, 8 percent is the baseline. You get it from recent data (say, the last month), and you need it to plan the test's size.

The **primary metric** is the **one** metric you agree, in advance, will decide whether to ship. Just one, because:
- with one decider, there's no room to cherry-pick later;
- with five "deciders", one will look good by luck surprisingly often.

For the checkout test:

\`\`\`text
Primary metric: purchase conversion = buyers ÷ users who reached checkout
Baseline:       8%
\`\`\`

Choosing the primary metric well matters. It should be:
- **directly affected** by the change (a checkout redesign affects buying, not how many people visit the homepage),
- **measured per user** (the thing you randomised),
- **sensitive** enough to move within a couple of weeks.

Other metrics still get reported (as secondary or as guardrails), but they don't decide the outcome on their own.`,words:["metric","conversion rate","baseline","primary metric"],quiz:{q:"Which is the best primary metric for a checkout redesign test?",options:["Number of homepage visits","Share of users reaching checkout who buy","Number of products in the catalogue"],answer:1,why:"The checkout change directly affects whether people who reach checkout buy. Homepage visits happen before checkout, so the change can't affect them."}},{emoji:"🚧",title:"Guardrails: what must not get worse",explain:{what:"A guardrail metric is one that must not get worse, with a written threshold; it can veto shipping even when the primary metric wins.",how:"List the likely hidden costs of the change (refunds, page load time, support contacts), set a maximum allowed worsening for each before launch, and check them all in the readout.",why:"Changes often trade one number for another. Guardrails catch those hidden costs, and pre-set thresholds stop the team arguing them away after a win."},body:`A **guardrail metric** is a metric that **must not get worse**, even if the primary metric improves. Like a speed limit on a road trip: 🚗 arriving early doesn't count if you broke the limit to do it.

Why do you need them? Because it's easy to "improve" one number by damaging another:
- a pushier checkout might raise purchases but also raise **refunds** (people buy by mistake),
- a heavier page might look nicer but slow down the **page load time** (how long the page takes to appear),
- a confusing new flow might raise **support contacts** (customers emailing for help).

For each guardrail, write a **threshold**: the line it must not cross.

\`\`\`text
Guardrails:  refund rate must not rise by more than 0.5 percentage points
             median page load must not rise by more than 200 ms
             support contacts per 1,000 orders must not rise by more than 10%
\`\`\`

(**ms** means milliseconds: thousandths of a second. The **median** is the middle value when all page load times are sorted.)

**A guardrail can veto a winning primary metric.** If conversion goes up but refunds rise past their threshold, you don't ship, however good the conversion number looks. That's not a failure of the test; it's the test doing its job by catching a hidden cost. 🛡️

Write the thresholds **before launch**. Deciding afterwards whether a 1.5-point rise in refunds "really matters" is exactly the kind of after-the-fact negotiation the plan is there to prevent.`,words:["guardrail metric","page load time","threshold","ms","median"],quiz:{q:"Conversion rises significantly, but support contacts rise 30% against a 10% threshold. What does the ship rule say?",options:["Ship, because the primary metric won","Ship, but only on weekends","Don't ship, because a guardrail was breached"],answer:2,why:"Guardrails can veto a winning primary metric. The threshold was agreed in advance, so breaching it means not shipping as is."}},{emoji:"📏",title:"The MDE and the ship rule",explain:{what:"The MDE is the smallest lift worth catching; the ship rule is the written condition for releasing the change, usually a significant primary-metric win with no guardrail breached.",how:"Agree the MDE from what's worth building (here 1 point), then write the rule: significant at the 0.05 level on the primary metric AND all guardrails within thresholds.",why:"It turns the end-of-test decision into a check against pre-agreed conditions, protecting the team from wishful thinking after the results arrive."},body:`Before launch you also decide **how big a win has to be to matter**, and **exactly what result means "ship"**.

The **minimum detectable effect** (**MDE**) is the smallest lift you care about catching. If anything below a 1-point lift wouldn't be worth the cost of building and maintaining the new checkout, the MDE is **1 point** (8% → 9%). It's a **business** judgement, and it drives how many users you'll need (smaller MDE = many more users).

Two statistical words appear in the ship rule:
- A result is **statistically significant** when it would be **unlikely to appear by pure luck** if the change truly did nothing.
- The **p-value** is the probability of seeing a difference **at least as big** as the one you saw, **if the change truly had no effect**. A small p-value (below a threshold agreed in advance, usually **0.05**) is evidence the effect is real. ⚠️ It is **not** the probability that your change works.

Now the **ship rule**, written in plain words:

> *"We ship if conversion improves by a statistically significant amount at the 0.05 level and no guardrail crosses its threshold. A lift below 1 point is not worth the maintenance cost."*

**To ship** just means to release the change to all users.

This written rule is your **protection against yourself**. 🧘 After two weeks of work, everyone *wants* a win. With the rule on paper, the decision is mechanical: check the conditions, apply the rule. No late-night debates about whether p = 0.06 is "basically significant".`,words:["minimum detectable effect","MDE","statistically significant","p-value","ship"],quiz:{q:"What does a p-value of 0.01 mean?",options:["There's a 99% chance the change works","The lift is 1%","If the change truly did nothing, a difference this big would appear about 1% of the time"],answer:2,why:"The p-value describes how surprising the data is if there's no real effect. It isn't the probability the change works, and it isn't the size of the lift."}},{emoji:"🎯",title:"Choosing the randomisation unit",explain:{what:"The randomisation unit is what the coin is flipped for: a user, a session (one visit), a page view, a device or a city.",how:"Each unit gets its own random assignment. Finer units (page views, sessions) mean one person can land in different groups; per-user assignment keeps each person in one group.",why:"The unit decides whether each person has a consistent experience and whether the statistics are honest. For a checkout test the right unit is the user."},body:`The **randomisation unit** is the *thing* the coin is flipped for. It's one of the most important design decisions, and interviewers love asking about it. The options:

| Unit | Coin flipped once per... |
|---|---|
| **user** | person (account or browser) |
| **session** | visit: from arriving on the site to leaving |
| **page view** | each time a page is shown |
| **device** | phone, laptop, tablet |
| **city** | whole city at once |

A **session** is one visit to a website or app, from arriving to leaving. **One person can have many sessions.** A **page view** is a single page being shown; one session can contain many.

\`\`\`text
Kudzai (one user)
├── Monday session:    home → product → checkout     (3 page views)
├── Tuesday session:   product → checkout            (2 page views)
└── Thursday session:  checkout → BUY                (2 page views)
\`\`\`

One user, three sessions, seven page views, **one** purchase.

If the coin were flipped per **page view**, Kudzai might see seven different random versions. Per **session**, three. Per **user**, **one version, every time**.

**For a checkout page, the answer is the user.** 🙋 The next three sections give the three reasons, because a full interview answer names all three:
1. a consistent experience,
2. assignment and measurement sharing a unit,
3. honest variance (not faking a bigger sample).`,words:["randomisation unit","session","page view"],quiz:{q:"A user makes 4 visits and views 10 pages. With session-level randomisation, up to how many coin flips affect them?",options:["1","4","10"],answer:1,why:"Session-level randomisation flips once per visit, so 4 flips. They could see both versions. User-level would flip once; page-view-level up to 10 times."}},{emoji:"☕",title:"Reason 1: a consistent experience",explain:{what:"Reason 1 for user-level randomisation: each person always sees the same version, so their experience is consistent.",how:"Assign once per user and keep them in that group on every visit. Session-level assignment can show the same person different versions, which confuses them and mixes the arms.",why:"Flip-flopping experiences make some users leave because of the inconsistency itself, so the test measures confusion instead of the design."},body:`Picture a coffee shop testing a new loyalty card. ☕ If the cashier flipped a coin on **every visit**, a regular customer would get the new card on Monday, the old one on Tuesday, and the new one again on Wednesday.

They'd be confused. And you couldn't say which card changed their behaviour, because **they experienced both**.

That's exactly what happens if you randomise a checkout page by session or page view:

\`\`\`text
Session-level randomisation, one shopper:
visit 1 → NEW one-page checkout   "oh, that's different"
visit 2 → OLD three-page checkout "wait, where did it go?"
visit 3 → NEW one-page checkout   "this site is broken" → leaves 😤
\`\`\`

Some shoppers abandon **because things keep changing**. Your experiment then measures **confusion**, not the design. Both arms get contaminated: the "new checkout" group includes people who also saw the old one, and vice versa, so the comparison is no longer *old versus new* but *mixed versus mixed*.

With **user-level** randomisation:

\`\`\`text
visit 1 → NEW    visit 2 → NEW    visit 3 → NEW   (always the same)
\`\`\`

Each person has one coherent experience, so their behaviour reflects that version alone.

This matters most for anything people **notice and remember**: layouts, prices, recommendations, features. For an invisible change (say, faster computers behind the scenes), inconsistency matters less, but the next two reasons still apply.`,quiz:{q:"With session-level randomisation, a shopper sees the new checkout, then the old, then quits. What's the problem for the experiment?",options:["Nothing, it's more data","The shopper's behaviour reflects both versions and the confusion, so it doesn't cleanly measure either design","The shopper must be deleted"],answer:1,why:"The shopper experienced both arms. Their quitting may come from the inconsistency itself, so neither arm's result reflects its design alone."}},{emoji:"🧾",title:"Reason 2: assign and measure in the same unit",explain:{what:"Reason 2: the unit you randomise (assign) should match the unit you measure, so each outcome clearly belongs to one arm.",how:"If the metric is per user, assign per user. Then every purchase belongs to a person who saw only one version, and counts cleanly for that arm.",why:"If assignment is per session but the outcome is per user, one purchase can be shaped by both versions, and crediting it to either arm muddles the comparison."},body:`The question you care about is: *does a **user** buy?* A purchase belongs to a **person**, who may have browsed across several sessions before buying.

Now imagine flipping the coin **per session** but counting purchases **per user**:

\`\`\`text
Kudzai
├── Monday session    → assigned NEW  (browsed checkout, didn't buy)
├── Tuesday session   → assigned OLD  (browsed again)
└── Thursday session  → assigned NEW  → BUYS 🛒
\`\`\`

Which version gets credit for the purchase? Thursday's session was NEW, but Monday's NEW session and Tuesday's OLD session both shaped the decision. You could credit NEW, or OLD, or both, and each choice gives a different answer. The comparison is **muddled**.

**The rule: the unit you randomise should match the unit you measure.** If the metric is "share of **users** who buy", randomise **users**. Then each user belongs to exactly one arm, and their purchase (or not) cleanly counts for that arm.

| Metric measured per... | Randomise by... |
|---|---|
| user (did they buy?) | user |
| page view (did this page load fast?) | page view is OK |
| city (local delivery times) | city |

For example, a test that only changes how fast a single page loads, measured per page view, *could* be randomised by page view, because the outcome belongs to the page view itself and nothing carries over. But the checkout outcome belongs to the person, so: **user**. 🙋`,quiz:{q:'A test measures "share of users who subscribe within 7 days". What randomisation unit fits best?',options:["User","Page view","Session"],answer:0,why:"The outcome belongs to the user (did they subscribe over a week of visits?), so assign per user. Then every subscription counts cleanly for one arm."}},{emoji:"👯",title:"Reason 3: don't fake a bigger sample",explain:{what:"Reason 3: data points from the same person aren't independent, so session-level randomisation makes the sample look bigger than it is and understates variance.",how:"Five sessions from one person carry far less than five people's information. Formulas that treat them as independent underestimate the spread of results, giving intervals that are too narrow and p-values that are too small.",why:'This creates false "significant" results from noise. Randomising and analysing per user keeps one independent row per person, so the uncertainty is honest.'},body:`This reason is the subtle one, and the one that most impresses interviewers. 🧠

The statistics behind a p-value assume each data point is **independent**: knowing one tells you nothing about another. But sessions from the **same person** are alike. A keen shopper is keen in every session; a bargain hunter hesitates in every session.

So if one person makes five sessions, you have **five rows of data** but **much less than five people's worth of independent information**. It's like asking one friend the same question five times and counting it as five opinions. 🗣️🗣️🗣️🗣️🗣️

The formulas don't know this. They see five rows and assume five independent opinions, so they think **the sample is larger than it is**.

**Variance** here means the spread of results you'd get if you reran the test with new random people. When the formula thinks the sample is bigger than it really is, it **underestimates variance**. Then:

\`\`\`text
variance underestimated
   → uncertainty interval comes out too narrow
   → p-value comes out too small
   → you declare "significant" results that are really noise 🚨
\`\`\`

A rough feel for the size: if 10,000 users each make about 4 sessions, a session-level analysis treats 40,000 rows as independent. If sessions from the same user were near-identical, the honest amount of information is closer to 10,000, and the interval should be about twice as wide (because uncertainty shrinks with the square root of the sample: the square root of 4 is 2).

Randomising **and** analysing by user keeps one row per independent unit, so the variance is honest.`,words:["independent","variance"],quiz:{q:"Session-level analysis treats 40,000 sessions from 10,000 users as independent. What's the likely effect?",options:["The p-value comes out too small, so noise can look significant","The p-value comes out too large","No effect at all"],answer:0,why:"Treating linked sessions as independent overstates the sample and understates variance, shrinking the interval and the p-value, which produces false wins."}},{emoji:"🔐",title:"Keeping each user in their group",explain:{what:"A hash turns a user id (or cookie) into a random-looking but repeatable number, used to assign each user to the same group on every visit.",how:"Compute the hash of the user's id and use it (for example, even or odd) to pick the group. The same id always gives the same number, so the same group, with no list to store.",why:"It gives each person a consistent experience across visits and devices while keeping the split random and balanced, which is what user-level randomisation needs."},body:`How do you make sure a user lands in the **same** group every time they return? You can't flip a fresh coin on each visit (that's session-level randomisation again!).

First you need something that identifies the person:
- a **user id**: a unique number or code for each account, for logged-in users;
- a **cookie**: a small note a website saves in the visitor's browser, so it can recognise the same browser next time, for logged-out visitors. Use a long-lived one.

Then you assign groups with a **hash**: a **function** (a fixed recipe that turns an input into an output) that turns the user id into a number that **looks random** but is **always the same for the same id**.

\`\`\`text
user id        hash → number      even/odd?   group
"user_1001"  → 83,529,117,402      odd        treatment
"user_1002"  → 12,004,883,916      even       control
"user_1001"  → 83,529,117,402      odd        treatment  (same again!)
\`\`\`

(The hash numbers here are made up to illustrate the idea.)

Think of it like sorting people by the last digit of their passport number: it's effectively random with respect to shopping habits, but **you get the same answer every time you ask**. 🛂

Why a hash rather than storing a list of who's in which group?
- **No list to maintain**: any part of the system can recompute the group instantly from the id.
- **Consistent everywhere**: web and app give the same answer for the same user id.
- **Balanced**: about half of ids come out even, half odd, matching the planned 50/50 split.

For logged-out visitors, the cookie plays the role of the id, with one weakness: clear your cookies or switch browsers and you may get a new id, and possibly the other version.`,words:["user id","cookie","hash","function"],quiz:{q:"Why use a hash of the user id instead of a fresh random coin flip on each visit?",options:["A hash is faster to type","The hash gives the same group every time for the same user, while still being effectively random","Hashes always put users in control"],answer:1,why:"A fresh flip per visit would be session-level randomisation. Hashing the id is repeatable, so a returning user stays in their group, and it's still unrelated to their behaviour."}},{emoji:"🚪",title:"Who is counted: trigger-based analysis",explain:{what:"Trigger-based analysis counts only users who reach the point where the change could affect them (here, the checkout page); including everyone else causes dilution.",how:"Log when each user hits the trigger page, include only those users from both groups, and compute the metric among them. Apply the same rule to control and treatment.",why:"Unaffected users add noise but no signal, shrinking the visible lift (1 point becomes 0.2). Deciding the rule in advance also prevents choosing who counts based on results."},body:`Most visitors **never reach checkout**: they browse and leave. A checkout change can't possibly affect them. So how do you treat them in the analysis? **Decide in advance**, and treat both groups the same way.

The usual choice is **trigger-based analysis**: a user only enters the analysis when they reach the checkout page, called the **trigger**. 🚦

Why not just include everyone who visited? Because of **dilution**: the many people who never saw checkout add identical noise to both groups and **shrink the measured lift**.

**Worked numbers.** Say 100,000 visitors per group, of whom 20,000 reach checkout. Among those 20,000, conversion goes from 8% to 9%.

\`\`\`text
Trigger-based (only users who reached checkout):
   control:   1,600 ÷ 20,000 = 8.0%
   treatment: 1,800 ÷ 20,000 = 9.0%     lift = 1.0 point

Everyone who visited (nobody else buys):
   control:   1,600 ÷ 100,000 = 1.6%
   treatment: 1,800 ÷ 100,000 = 1.8%    lift = 0.2 points
\`\`\`

Same 200 extra buyers, but the "everyone" view spreads them over five times as many people. The lift looks five times smaller and is much harder to detect, because 80,000 unaffected people per group add noise without adding signal. 🔇

**Important:** the trigger must be applied **identically** to both groups (everyone who reaches the checkout page, whichever version they'd see). And whatever you choose, **write it down before launch**, because choosing who to count *after* seeing results is yet another way of picking the answer you like.`,words:["trigger-based analysis","trigger","dilution"],quiz:{q:"If only 10% of visitors reach checkout and the triggered lift is 2 points, roughly what lift would an all-visitors analysis show?",options:["2 points","0.2 points","20 points"],answer:1,why:"The same extra buyers are spread over 10 times as many people, so the lift is diluted about tenfold: 2 ÷ 10 = 0.2 points (assuming non-triggered visitors never buy)."}},{emoji:"📐",title:"Absolute lift, relative lift and percentage points",explain:{what:"Lift is the difference between treatment and control: absolute lift is the plain difference in percentage points; relative lift divides it by the control rate.",how:"8% to 9%: absolute = 9 − 8 = 1 percentage point; relative = 1 ÷ 8 = 12.5%. Add an uncertainty interval to show how sure you are.",why:"The two numbers describe the same change but sound very different, so reporting both (plus an interval) prevents results being overstated or misread."},body:`Suppose conversion moves from **8 percent** in control to **9 percent** in treatment. **Lift** is how much the treatment differs from control, and there are two ways to say it:

\`\`\`text
Absolute lift = treatment rate − control rate = 9% − 8% = 1 percentage point
Relative lift = absolute lift ÷ control rate  = 1 ÷ 8    = 0.125 = 12.5%
\`\`\`

A **percentage point** is the unit for differences between two percentages. Going from 8% to 9% is a rise of **1 percentage point**, but a rise of **12.5 percent**. Same fact, two numbers! 🤯

| Way to say it | Answers the question... |
|---|---|
| absolute: +1 point | how many extra buyers per 100 users? (one more) |
| relative: +12.5% | how big is the change compared with where we started? |

Both are correct. Headlines love relative lift because it sounds bigger: *"12.5 percent more sales!"* 📰 But "one extra buyer per 100 users" is the same result. A careful analyst reports **both**, so nobody is misled.

**Watch the baseline.** The same absolute lift means very different relative lifts at different baselines:

| control → treatment | absolute | relative |
|---|---|---|
| 8% → 9% | +1 point | +12.5% |
| 4% → 5% | +1 point | +25% |
| 50% → 51% | +1 point | +2% |

**But neither number says how sure you are.** With only 50 users per group, "8 versus 9 percent" could easily be luck. So you also report an **uncertainty interval** (a **confidence interval**): a range of plausible values for the true lift, such as *"between 0.45 and 1.55 points"*. A single number hides how unsure you are; the interval shows it. The worked example computes one step by step.`,words:["lift","absolute lift","relative lift","percentage point","confidence interval"],quiz:{q:"Conversion moves from 4% to 5%. What are the absolute and relative lifts?",options:["1 percentage point and 25%","1 percentage point and 20%","25 points and 1%"],answer:0,why:"Absolute: 5 − 4 = 1 point. Relative: 1 ÷ 4 = 0.25 = 25%. Dividing by the treatment rate (1 ÷ 5 = 20%) is the common slip."}},{emoji:"📋",title:"Worked example, step 1: the written plan",explain:{what:"The complete written plan for the checkout experiment: treatment, randomisation, who is analysed, primary metric and baseline, MDE, significance threshold, guardrails and ship rule.",how:"Fill in each heading before launch with concrete, checkable values (by user id, 50/50; trigger at checkout; 8 percent baseline; 1-point MDE; 0.05, read once; refund and page-load thresholds).",why:"A complete plan answers every later argument in advance, and its numbers (baseline, MDE) feed straight into the sample-size calculation."},body:`You're the analyst for a shop testing a **one-page checkout**. Here's the full plan, written **before launch**:

\`\`\`text
Treatment:         one-page checkout (control: current three-page checkout)
Randomisation:     by user id, 50/50, hashed so users stay in their group
Who is analysed:   users who reach the checkout page during the test (trigger)
Primary metric:    purchase conversion = buyers / users who reached checkout
Baseline:          8%  (from the last month of data)
MDE:               1 percentage point absolute (8% -> 9%)
Significance:      0.05 threshold, read once at the end
Guardrails:        refund rate must not rise > 0.5 points
                   median page load must not rise > 200 ms
Ship rule:         significant lift on primary AND no guardrail breached
\`\`\`

Read it as a checklist that answers every question someone might argue about later:

- **What changed?** One clearly described treatment.
- **Who got the coin flip?** Users, assigned by a hash, so experiences are consistent.
- **Who counts?** Only users who reached checkout, so the lift isn't diluted.
- **What decides?** One primary metric with a known baseline.
- **How big must the win be?** An MDE of 1 point, a business judgement.
- **When do we look?** Once, at the end (more on why later).
- **What could veto it?** Two guardrails with numeric thresholds.
- **What exactly means "ship"?** A rule combining all of the above.

Notice **"read once at the end"**. That line will matter a lot when a stakeholder starts checking the dashboard daily. 👀

Next step: how many users does this plan need, and so how long must it run?`,quiz:{q:"Which line of the plan protects against choosing who to count after seeing results?",options:["Who is analysed: users who reach the checkout page","Baseline: 8%","Treatment: one-page checkout"],answer:0,why:"Fixing the analysis population (triggered users) in advance stops anyone redefining who counts to produce a nicer result."}},{emoji:"🧮",title:"Worked example, steps 2-3: sample size and duration",explain:{what:"Sample size is how many users each group needs to detect the MDE with 80 percent power; duration is that number divided by daily traffic, rounded up to whole weeks.",how:"n ≈ 15.68 × p × (1 − p) ÷ MDE² = 15.68 × 0.0736 ÷ 0.0001 ≈ 11,540 per group. At 1,430 per group per day that's 8.1 days, rounded up to 14.",why:"Too few users can't detect the effect you care about. Whole weeks balance weekday patterns and let novelty effects fade, so the result reflects normal behaviour."},body:`**Step 2: sample size.** How many users per group do we need to reliably detect a 1-point lift? **Power** is the chance of detecting the effect if it really is as big as the MDE; the usual target is 80 percent. A standard approximation for a 0.05 threshold and 80 percent power:

\`\`\`text
n per group = 2 * (1.96 + 0.84)^2 * p * (1 - p) / MDE^2
\`\`\`

\`1.96\` and \`0.84\` are fixed numbers that come from the 0.05 threshold and 80 percent power; treat them as constants. \`p\` is the baseline (0.08) and MDE is 0.01, both as decimals.

\`\`\`text
1.96 + 0.84               = 2.80
2.80^2                    = 7.84
2 * 7.84                  = 15.68
p * (1 - p) = 0.08 * 0.92 = 0.0736
15.68 * 0.0736            ≈ 1.154
MDE^2 = 0.01^2            = 0.0001
1.154 / 0.0001            ≈ 11,540 users per group
\`\`\`

The **sample size** is about **11,540 users per group**.

**Step 3: duration.** About 2,860 users reach checkout per day, so each group gets about 1,430 per day:

\`\`\`text
11,540 ÷ 1,430 ≈ 8.1 days  → round UP to whole weeks → 14 days
\`\`\`

**Why whole weeks?** Behaviour differs by weekday: weekend shoppers aren't weekday shoppers. 📅 A test that runs Monday to the following Tuesday over-represents some days. Whole weeks give every weekday equal weight.

**Why not stop at 8 days anyway?** Two weeks also gives any **novelty effect** time to fade: people click on new things simply *because* they're new, so early results can look better than the long-run effect. ✨

After 14 days each group has about 20,000 users; we'll use exactly 20,000 to keep the arithmetic clean.`,words:["power","sample size","novelty effect"],quiz:{q:"A test needs 21,000 users per group and gets 2,000 per group per day. How long should it run?",options:["10.5 days","7 days","14 days"],answer:2,why:"21,000 ÷ 2,000 = 10.5 days, which rounds up to whole weeks: 14 days. Whole weeks balance weekday patterns."}},{emoji:"🩺",title:"Worked example, step 4: check the test is healthy",explain:{what:"Health checks before reading results: the assignment ratio (looking for a sample ratio mismatch, SRM) and instrumentation (the logging that records what users did).",how:"Compare group sizes with the planned split; a gap bigger than chance allows signals a bug. Confirm the key events (like purchases) are logged correctly in both versions.",why:"A broken split or broken logging produces fake lifts that look exactly like real ones. Checking first stops you trusting, or acting on, a result from a broken test."},body:`**Before you read any lift**, early or late, check that the experiment itself worked. Two checks:

**1. The assignment ratio.** If you planned 50/50, are the group sizes close to equal? Here: control 20,000, treatment 20,000. ✅

If the split were off by more than chance allows, that's a **sample ratio mismatch** (**SRM**). For example, planned 50/50 but you got 20,800 versus 19,200 (52/48). With 40,000 users, a fair coin almost never produces a gap that big. It's a sign of a **bug** (a mistake in the code): maybe the new page crashes on some phones and those users never get logged, or a redirect drops people from one arm.

Why it matters: if some users are lost from one group **for a reason linked to their behaviour** (say, older phones), the groups are no longer alike, and any lift might come from *who's missing*, not from the design. 🕳️

**2. Instrumentation.** **Instrumentation** is the logging code that records what users saw and did. Are purchases and page views logged correctly in **both** versions of the page? A new page is new code, and new code can forget to send the "purchase" event. If treatment's purchase logging were broken, you'd see a fake *drop*; if control double-counted, a fake gap the other way. **A lift caused by a logging bug looks exactly like a real lift.**

Here, the logging team confirms purchase events are recorded in both versions. ✅

\`\`\`text
Health checks          result
assignment ratio       20,000 vs 20,000 → OK, no SRM
instrumentation        purchases logged in both arms → OK
\`\`\`

Only now do we look at the outcome.`,words:["sample ratio mismatch","SRM","bug","instrumentation"],quiz:{q:"A planned 50/50 test ends with 51,000 users in control and 49,000 in treatment. What should you do first?",options:["Investigate a possible sample ratio mismatch before reading the lift","Celebrate, the treatment won","Ignore it, splits are never exact"],answer:0,why:"With 100,000 users, a 51/49 split is far bigger than chance usually allows. It suggests some users are being lost from one arm, which can fake a lift, so investigate first."}},{emoji:"📊",title:"Worked example, steps 5-6: the readout",explain:{what:"The readout: each group's conversion, the absolute and relative lift, and a 95 percent uncertainty interval built from the standard error.",how:"Rates 8.0% and 9.0% give a 1-point (12.5%) lift. SE = sqrt(0.08 × 0.92 ÷ 20,000 + 0.09 × 0.91 ÷ 20,000) ≈ 0.279 points; the interval is 1.0 ± 1.96 × 0.279 ≈ 0.45 to 1.55 points.",why:"The interval shows how sure we are: it's entirely above zero, so the lift is unlikely to be luck. But significance on the primary metric is only half the ship rule."},body:`**Step 5: the readout.**

| Group | Users | Buyers | Conversion |
|---|---|---|---|
| Control | 20,000 | 1,600 | 1,600 ÷ 20,000 = 8.0% |
| Treatment | 20,000 | 1,800 | 1,800 ÷ 20,000 = 9.0% |

\`\`\`text
Absolute lift = 9.0% − 8.0% = 1.0 percentage point
Relative lift = 1.0 ÷ 8.0   = 12.5%
\`\`\`

**Step 6: uncertainty.** The **standard error** (SE) measures how much the lift would wobble if we reran the test with new random users. For a difference of two rates:

\`\`\`text
SE = square root of ( p1*(1-p1)/n1 + p2*(1-p2)/n2 )
   = sqrt( 0.08*0.92/20000 + 0.09*0.91/20000 )
   = sqrt( 0.00000368 + 0.000004095 )
   = sqrt( 0.000007775 )
   ≈ 0.00279   (0.279 percentage points)
\`\`\`

A 95 percent interval is the lift plus or minus 1.96 × SE (1.96 comes from the bell-shaped normal curve, where 95 percent of values fall within 1.96 SEs of the centre):

\`\`\`text
1.96 × 0.279 ≈ 0.547 points
Interval = 1.0 − 0.547  to  1.0 + 0.547
         ≈ 0.45 to 1.55 percentage points
\`\`\`

\`\`\`text
      0         0.45        1.0         1.55
      |──────────[═══════════●═══════════]
   zero is well outside the interval ✅
\`\`\`

The whole interval is above zero, and the p-value from a standard test is about **0.0003**, far below 0.05. **The lift is statistically significant.** 🎉

But we're not done. The ship rule has two parts, and we've only checked one.`,words:["standard error"],quiz:{q:"If the 95% interval had been −0.2 to +2.2 points, what would that mean?",options:["Zero is plausible, so the result isn't significant at 0.05","The lift is definitely 1 point","The guardrails failed"],answer:0,why:`An interval that includes zero means "no effect" can't be ruled out at the 5 percent level, even though the best guess is still +1 point.`}},{emoji:"🛑",title:"Worked example, step 7: the guardrail veto",explain:{what:"Applying the guardrails: a breached guardrail vetoes shipping even when the primary metric wins significantly.",how:"Compare each guardrail's change with its threshold. Refunds rose 1.5 points against a 0.5-point limit, so the ship rule says don't ship; investigate why and propose a fix to re-test.",why:"It shows guardrails catching a hidden cost (wrong-address returns) that a conversion-only view would miss, and how a pre-written rule keeps the decision calm."},body:`**Step 7: guardrails.**

\`\`\`text
Guardrail          control   treatment   change       threshold     verdict
refund rate        2.0%      3.5%        +1.5 points  ≤ +0.5 points ❌ BREACHED
median page load   (within its 200 ms limit)                          ✅
\`\`\`

Refund rate rose from 2.0 to 3.5 percent of orders: a rise of **1.5 points**, **three times** the 0.5-point threshold.

Digging in: the one-page design made it easy to buy **before checking the delivery address**, so more orders went to the wrong place and were returned. 📦↩️

**By the rule written in Step 1, we do not ship**, even though the primary metric won significantly.

Recommendation to the team:

> *"Conversion rose by 1.0 point (12.5 percent relative, 95 percent interval 0.45 to 1.55 points), which is a real and valuable win. But refunds rose 1.5 points, three times our guardrail, because the new page lets people buy before checking their address. We recommend adding an address-confirmation step and re-testing."*

Notice how **calm** this is. Without the pre-written rule, the meeting would become a debate: *"surely refunds don't matter that much?"*, *"maybe the refund spike is temporary?"* With the rule, the decision is already made; the discussion moves straight to **fixing** the problem. 🧘

Also notice that a vetoed test is **not a failed test**. It found a big conversion gain *and* the specific flaw blocking it. That's a very useful result: the next version can keep the gain and fix the flaw.`,quiz:{q:"What's the best next step after this guardrail veto?",options:["Ship anyway because conversion won","Delete the refund data","Fix the address step and run a new test"],answer:2,why:"The test found both a conversion gain and the flaw causing refunds. Fixing the flaw and re-testing keeps the gain while respecting the guardrail."}},{emoji:"🐍",title:"The same numbers in Python",explain:{what:"A short Python program that reproduces the readout: rates, lifts, the 95 percent interval, the z-test p-value and the sample size.",how:"It computes rates from counts, the unpooled SE for the interval, a pooled SE for the two-proportion z-test, converts z to a p-value with erfc, and prints everything formatted.",why:"Reproducing the hand calculation in code confirms every number and shows you understand each step rather than trusting a dashboard blindly."},body:`Here's the readout in **Python** (a programming language), using only built-in maths tools:

\`\`\`python
from math import sqrt, erfc

n_c, buy_c = 20000, 1600      # control users and buyers
n_t, buy_t = 20000, 1800      # treatment users and buyers

p_c = buy_c / n_c
p_t = buy_t / n_t
abs_lift = p_t - p_c
rel_lift = abs_lift / p_c

se = sqrt(p_c * (1 - p_c) / n_c + p_t * (1 - p_t) / n_t)
low, high = abs_lift - 1.96 * se, abs_lift + 1.96 * se

pooled = (buy_c + buy_t) / (n_c + n_t)
se_pooled = sqrt(pooled * (1 - pooled) * (1 / n_c + 1 / n_t))
z = abs_lift / se_pooled
p_value = erfc(abs(z) / sqrt(2))

print(f"control {p_c:.1%}, treatment {p_t:.1%}")
print(f"absolute lift {abs_lift * 100:.2f} points, relative {rel_lift:.1%}")
print(f"95% interval {low * 100:.2f} to {high * 100:.2f} points")
print(f"z = {z:.2f}, p = {p_value:.4f}")

n_needed = 2 * (1.96 + 0.84) ** 2 * 0.08 * 0.92 / 0.01 ** 2
print(f"users needed per group: {n_needed:.0f}")
\`\`\`

Output:

\`\`\`text
control 8.0%, treatment 9.0%
absolute lift 1.00 points, relative 12.5%
95% interval 0.45 to 1.55 points
z = 3.59, p = 0.0003
users needed per group: 11540
\`\`\`

Line by line:
- \`from math import sqrt, erfc\` brings in square root and \`erfc\`, a maths tool that converts a z-score into a p-value. Text after \`#\` is a **comment**: a note for humans the computer ignores.
- The \`n_\` / \`buy_\` lines store raw **counts**. Always start from counts, so you can check the rates yourself.
- \`p_c\`, \`p_t\` are the rates; \`abs_lift\` is the difference; \`rel_lift\` divides by the control rate.
- \`se\`, \`low\`, \`high\` are the standard error and 95 percent interval from Step 6.
- The \`pooled\` lines run the **two-proportion z-test**: assume no difference, combine both groups into one rate, and count how many standard errors apart the groups are. That count is the **z-score**: 3.59 means the gap is 3.59 times bigger than typical luck.
- \`erfc(abs(z) / sqrt(2))\` turns z into a two-sided p-value (a gap this large in either direction).
- In \`print(f"...")\`, \`{p_c:.1%}\` formats a decimal as a percentage.
- The last two lines reproduce the Step 2 sample size. ✅`,words:["Python","comment","two-proportion z-test","z-score"],quiz:{q:"What does z = 3.59 tell you?",options:["The lift is 3.59 points","The observed gap is 3.59 standard errors from zero, far more than typical luck","3.59% of users converted"],answer:1,why:"z measures the gap in standard-error units. 3.59 SEs is very unusual if there were no effect, which is why p is about 0.0003."}},{emoji:"👀",title:"Peeking: why you don't stop at the first p < 0.05",explain:{what:"Peeking is checking results repeatedly while a test runs and stopping as soon as p dips below 0.05; it inflates false positives far above 5 percent.",how:'Each look gives random wobble another chance to cross the line. With 14 daily looks at a useless change, about 22 percent of tests falsely "win". Fix the duration and read once, or use a sequential design that raises the bar for early looks.',why:`It's a very common real-world mistake that turns noise into shipped "wins". Knowing the fix (fixed duration or sequential design) and that looking for breakages is still fine is a classic interview answer.`},body:`A stakeholder opens the dashboard every morning and wants to ship the day the p-value dips under 0.05. It sounds sensible. **It isn't.** 🙅

The 0.05 threshold promises: *"if the change did nothing, there's a 5 percent chance of a result this extreme by luck."* That promise only holds **if you look once, at the end**.

Results wobble day to day. If the change does **nothing** and you check 14 times, the wobble only needs to cross the line on **one** of those days for you to stop and declare victory.

\`\`\`text
p-value over 14 days for a change that does NOTHING:
day:  1    2    3    4    5    6    7    8 ...
p:   0.61 0.34 0.09 0.04 0.12 0.30 0.48 0.27 ...
                     ↑ "Significant! Ship it!" 🎉 ... but it was just a wobble
\`\`\`

(Those p-values are an illustration.) It's like flipping a coin repeatedly and stopping the first time you get a run of heads that "looks suspicious": given enough looks, it will happen. 🪙

In a **simulation** of a two-week test where the change truly does nothing, checking daily and stopping at the first p below 0.05 produced a false "win" about **22 percent** of the time, instead of the promised 5 percent. More looks make it worse. This habit is called **peeking**, and the false wins it creates are **false positives**.

**The legitimate alternatives:**
1. **Fix the duration in advance and read once.** Compute the sample size, run until you reach it (whole weeks), decide at the end.
2. **Use a sequential design**: testing approaches built for repeated looks (names you may hear: sequential testing, alpha spending). They **raise the bar for early looks** so the overall false-positive rate stays at 5 percent.

**Looking is fine; deciding on an early look is not.** 👍 Watch the dashboard daily to catch broken pages or crashing apps (and check the assignment ratio and instrumentation). Just don't make the ship decision early from a fixed 0.05 threshold.`,words:["simulation","peeking","false positive","sequential design"],quiz:{q:"Which daily habit is fine during a fixed-duration test?",options:["Stopping as soon as p < 0.05","Watching the dashboard to catch broken pages, without deciding early","Changing the primary metric if another looks better"],answer:1,why:"Looking for breakages is good practice. Deciding to ship on an early look, or switching metrics, inflates false positives."}},{emoji:"🪤",title:"Traps beginners fall into",body:`The mistakes that ruin real experiments:

1. **Deciding the metric after seeing results.** It happens because many metrics are on the dashboard and one is always green. Write the primary metric, guardrails and ship rule **before launch**.
2. **Randomising by session or page view for a multi-visit flow.** It feels like "more data". It gives users inconsistent experiences, muddles which version gets credit, and understates variance. Randomise by **user** unless you have a specific reason not to.
3. **Reporting only relative lift.** "12.5 percent better" sounds huge; "one extra buyer per 100 users" is the same fact. Report both, plus an interval.
4. **Stopping on the first significant day.** That's peeking. Fix the duration or use a sequential design.
5. **Ignoring the people who never saw the change.** Decide in advance whether you analyse triggered users only, and apply the same rule to both groups.
6. **Trusting a lift without checking the split and logging.** A 50/50 test that ends 52/48 on a large sample, or a page whose purchase events stopped logging, produces a fake lift. Check first.
7. **Running for a few days and stopping mid-week.** Weekday patterns and novelty effects distort short tests. Run whole weeks.
8. **Ignoring guardrails because the primary metric won.** The guardrail threshold was agreed for exactly this moment.`,quiz:{q:'A teammate wants to randomise a "saved cart" feature by page view "to get more data". Which reason against it is correct?',options:["Page views are always slower","Page views from the same person aren't independent, so variance is understated and false wins appear","Page views can't be counted"],answer:1,why:"Many page views from one person carry far less than that many people's information. Treating them as independent shrinks the interval and p-value. It also gives inconsistent experiences."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Classic questions: *"How would you test a new checkout page?"* and *"Conversion went from 8 to 9 percent; should we ship?"*

**Design questions:** say the **six headings out loud** before filling them in:
> *"Treatment, randomisation unit, primary metric and baseline, guardrails, MDE and ship rule, duration and who is counted."*

Then justify the unit with **all three reasons**:
> *"By user: it keeps each person's experience consistent, it matches the unit we measure (a purchase belongs to a person), and it keeps the variance honest, because sessions from the same person aren't independent and would make the sample look bigger than it is. I'd analyse users who reach checkout, decided in advance."*

**Readout questions:** a strong answer sounds like:
> *"The absolute lift is 1 percentage point and the relative lift is 12.5 percent. I'd want the confidence interval as well. Before I believe it, I'd check the assignment ratio and that purchase logging works in both arms. Then I'd look at the guardrails we agreed, such as refund rate, page load time and support contacts, because any of them could veto the win."*

**Follow-ups to expect:**
- *"The PM wants to stop early because it's already significant."* Explain peeking (false positives far above 5 percent), offer a sequential design, and note that looking is fine but deciding early isn't.
- *"How long would you run it?"* Sample size from baseline and MDE, divided by daily traffic, rounded up to whole weeks.
- *"What about users who never reach checkout?"* Trigger-based analysis, decided in advance, to avoid dilution.

Structure first, numbers second, recommendation last. 💪`,quiz:{q:"An interviewer asks why you'd randomise a checkout test by user. Which answer is most complete?",options:[`"It's the standard."`,`"Consistent experience, matching assignment and measurement units, and honest variance since sessions from one person aren't independent."`,'"Users are easier to count."'],answer:1,why:`It gives all three reasons interviewers look for. "It's the standard" shows no understanding of why.`}},{emoji:"🏁",title:"Recap: design before data",body:`Here's what you can now do:

- 🥤 An **A/B test** randomly splits users into **control** and **treatment** at the same time, so the only systematic difference is your change.
- 📜 Write down the **treatment, randomisation unit, primary metric and baseline, guardrails, MDE and ship rule, duration and who is counted** before launch.
- 🙋 Randomise a checkout test **by user**: consistent experience, assignment and measurement share a unit, and honest variance (sessions inflate the sample and understate variance).
- 🚪 Decide in advance how users who never reach checkout are handled; **trigger-based analysis** avoids dilution.
- 📐 8% → 9% is a **1 percentage point** absolute lift and a **12.5 percent** relative lift; report both plus an interval (here 0.45 to 1.55 points).
- 🧮 Sample size ≈ 15.68 × p × (1 − p) ÷ MDE² (about 11,540 per group here); run **whole weeks**.
- 🛑 A **guardrail** such as refund rate, page load time or support contacts can **veto** a winning primary metric.
- 👀 **Peeking** with a fixed 0.05 threshold inflates false positives (about 22 percent with daily looks); fix the duration or use a **sequential design**. Looking is fine; deciding early is not.
- 🩺 Check the **assignment ratio** (SRM) and **instrumentation** before interpreting any lift.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! A test shows a significant 1-point conversion win but page load time rose past its guardrail. What does the plan say?",options:["Ship, conversion won","Don't ship as is; the guardrail vetoes it","Extend the test until page load improves by itself"],answer:1,why:"The ship rule needs a significant primary win AND no guardrail breached. A breached guardrail vetoes shipping, whatever the primary metric did."}}],glossary:[{term:"controlled experiment",meaning:"A comparison where people are randomly split into groups that see different versions at the same time, so the change is the only systematic difference."},{term:"A/B test",meaning:"Another name for a controlled experiment comparing a current version (A) with a new one (B)."},{term:"experiment",meaning:"Here, an A/B test: randomly split people into groups, show each a version, and compare an outcome."},{term:"control",meaning:'The group that sees the current, unchanged version; the "what would have happened anyway" reference.'},{term:"treatment",meaning:"The group that sees the new version being tested."},{term:"variant",meaning:"Another word for a version being tested, usually the new one."},{term:"arm",meaning:"Another word for one group in an experiment, such as the control arm."},{term:"randomisation",meaning:"Using chance, like a coin flip, to decide which group each person joins, so groups are alike on average."},{term:"metric",meaning:"A number computed to measure something, such as the share of users who bought."},{term:"conversion rate",meaning:"The share of people who complete a goal, such as 160 buyers out of 2,000 users = 8 percent."},{term:"baseline",meaning:"A metric's current value without the change, such as today's 8 percent conversion."},{term:"primary metric",meaning:"The one metric agreed in advance to decide whether to ship."},{term:"guardrail metric",meaning:"A metric that must not get worse beyond a set threshold, even if the primary metric improves."},{term:"page load time",meaning:"How long a web page takes to appear for the user."},{term:"threshold",meaning:"A pre-agreed line a number must not cross, such as refunds rising by at most 0.5 points."},{term:"ms",meaning:"Milliseconds: thousandths of a second."},{term:"median",meaning:"The middle value when all values are sorted."},{term:"minimum detectable effect",meaning:"The smallest lift a test is designed to reliably catch; chosen from what is worth building."},{term:"MDE",meaning:"Short for minimum detectable effect."},{term:"statistically significant",meaning:"Describes a result that would be unlikely to appear by pure luck if the change truly did nothing."},{term:"p-value",meaning:"The probability of seeing a difference at least this big if the change truly had no effect; not the probability the change works."},{term:"ship",meaning:"To release a change to all users."},{term:"randomisation unit",meaning:"The thing the coin is flipped for: a user, a session, a page view, a device or a city."},{term:"session",meaning:"One visit to a website or app, from arriving to leaving; one person can have many."},{term:"page view",meaning:"One page being shown to a visitor; a session can contain many."},{term:"independent",meaning:"Describes data points where knowing one tells you nothing about another."},{term:"variance",meaning:"Here, the spread of results you would get if you reran the test with new random people."},{term:"user id",meaning:"A unique number or code identifying each account."},{term:"cookie",meaning:"A small note a website saves in a visitor's browser so it can recognise that browser next time."},{term:"hash",meaning:"A fixed recipe that turns an input like a user id into a random-looking number that is always the same for the same input."},{term:"function",meaning:"A fixed recipe that takes an input and gives back an output."},{term:"trigger-based analysis",meaning:"Counting only users who reached the point where the change could affect them, such as the checkout page."},{term:"trigger",meaning:"The event or page that brings a user into the analysis, such as reaching checkout."},{term:"dilution",meaning:"Shrinking of the measured lift caused by including many people the change could not affect."},{term:"lift",meaning:"How much the treatment's metric differs from the control's."},{term:"absolute lift",meaning:"The plain difference between treatment and control rates, such as 9% − 8% = 1 percentage point."},{term:"relative lift",meaning:"The absolute lift divided by the control rate, such as 1 ÷ 8 = 12.5 percent."},{term:"percentage point",meaning:"The unit for the difference between two percentages: 8% to 9% is 1 percentage point."},{term:"confidence interval",meaning:"A range of plausible values for the true effect, such as 0.45 to 1.55 points; also called an uncertainty interval."},{term:"power",meaning:"The chance a test detects an effect if it really is as big as the MDE; usually 80 percent."},{term:"sample size",meaning:"How many units (here, users) each group needs to reliably detect the MDE."},{term:"novelty effect",meaning:"People engaging with something simply because it is new, making early results look better than the long-run effect."},{term:"sample ratio mismatch",meaning:"Groups ending up a different size from the plan by more than chance allows; a sign of a bug."},{term:"SRM",meaning:"Short for sample ratio mismatch."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"instrumentation",meaning:"The logging code that records what users saw and did."},{term:"standard error",meaning:"How much an estimate, such as a lift, would wobble if the test were rerun with new random users."},{term:"Python",meaning:"A popular programming language for writing instructions a computer follows."},{term:"comment",meaning:"A note for humans inside code; in Python it starts with # and the computer ignores it."},{term:"two-proportion z-test",meaning:"A standard test comparing two rates by measuring how many standard errors apart they are."},{term:"z-score",meaning:"How many standard errors a difference is from zero; bigger means less likely to be luck."},{term:"simulation",meaning:"Running many pretend experiments on a computer with random data to see what happens."},{term:"peeking",meaning:"Checking results repeatedly while a test runs and stopping as soon as they look significant."},{term:"false positive",meaning:"Declaring a win (or effect) that is not really there."},{term:"sequential design",meaning:"A testing method built for repeated looks that raises the bar for early looks, keeping false positives at the planned rate."}]};export{e as default};
