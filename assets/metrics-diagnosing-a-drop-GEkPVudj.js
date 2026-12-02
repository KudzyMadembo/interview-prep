const e={id:"metrics-diagnosing-a-drop",unitId:"metrics-product-sense",order:3,title:"Diagnosing a metric drop",summary:"'Daily active users fell 10 percent yesterday, what do you do?' is the most common product analytics question at large tech companies, and the answer is a procedure, not a guess. This lesson teaches six steps: clarify the comparison and normal range, confirm the number is real, segment to localise the drop, separate mix shift from rate change, check internal and external causes, and finish with ranked hypotheses and a next check. A full investigation is worked question by question with numbers and code.",keyPoints:["Clarify first: how the metric is defined, what it is compared with (yesterday, same weekday last week, a forecast), and how big the move is relative to normal variation.","A sudden step points to a release, outage or data break; a gradual slope points to behaviour, seasonality or competition.","Rule out data problems such as partial days, logging changes and definition changes before any product story, ideally with a second data source.","Segment by platform, app version, country, tenure and channel, and rank segments by absolute contribution to the drop.","For ratio metrics, compare within-segment rates and segment shares separately, because Simpson's paradox can move the total opposite to every segment.","Check internal causes (releases, experiments, outages, policy) and external ones (holidays, platform changes, news), then present ranked hypotheses with evidence for and against and the next concrete check."],body:"",resources:[{title:"Lenny's Newsletter: analytics and metrics posts",url:"https://www.lennysnewsletter.com/",type:"article",free:!0},{title:"Mode SQL Tutorial: Using SQL date functions and CASE",url:"https://mode.com/sql-tutorial/sql-case/",type:"course",free:!0},{title:"Khan Academy: Simpson's paradox and confounding (study design)",url:"https://www.khanacademy.org/math/statistics-probability/designing-studies",type:"course",free:!0},{title:"StrataScratch: product analytics interview questions",url:"https://www.stratascratch.com/",type:"practice",free:!0}],video:{youtubeId:"-TNeIdOc1F8",title:'Product manager METRICS interview - "Engagement drops 10%" (with ex-Meta PM)',channel:"IGotAnOffer: Product management"},check:[{q:"DAU is down 10 percent since yesterday. What do you ask before touching data, and how does a step versus a slope change your hypotheses?",rubric:["How is the metric defined and compared to what: yesterday, same weekday last week, forecast","How big is 10 percent relative to normal variation","A step suggests a release or outage; a slope suggests behaviour, seasonality or competition","Rule out data problems before product stories"]},{q:"Explain mix shift versus rate change with a concrete example, and why Simpson's paradox is the risk when you skip this step.",rubric:["Rate change: users within a segment behave differently","Mix shift: the composition changed, e.g. more low-engagement new users, while within-segment rates held","Simpson's paradox: the aggregate can move opposite to every segment","Compare within-segment rates and segment shares separately"]},{q:"You find the drop is concentrated in Android users on one app version in one country. How do you finish the investigation and present it?",rubric:["Check internal causes: releases, experiments, outages, policy changes on that version","Check external causes: holidays, platform changes, news in that country","Present a ranked hypothesis with evidence for and against","State the next concrete check, such as crash logs for that version"]}],bites:[{emoji:"📉",title:"DAU fell 10 percent. Now what?",body:`*"Daily active users fell 10 percent yesterday. What do you do?"*

This is probably the single most common **product analytics** question (product analytics: using data about how people use a product to make it better) at Google, Meta, Amazon and Microsoft. It's also a real Tuesday-morning event in every analytics team. ☕😬

**DAU** (daily active users) is the number of **distinct** people (each counted once, however often they show up) who did a qualifying action on a given day, such as opening the app and loading their feed. A **metric** is any number like this, measuring something with a precise definition.

The weak answer jumps straight to a cause: *"Maybe a competitor launched something"* or *"Maybe users hate the new design."* That's guessing, and the interviewer is waiting for you to stop.

Think of a doctor whose patient says *"I feel 10 percent worse."* 🩺 A good doctor doesn't announce a diagnosis. First: worse than when, and is that unusual for you? Then: is the thermometer working? Then: where exactly does it hurt? Then: what changed recently? Food, travel, new medicine? Only then: *"My leading theory is X; here's the test that will confirm it."* Each question narrows the search.

That's your value as an analyst: **you don't guess, you narrow.**

In this lesson you'll learn a six-step procedure, then follow a full investigation with real numbers, from "DAU is down 10 percent" all the way to "Android users in Brazil on app version 14.2 can't log in". You'll finish with a **hypothesis** (a specific, testable explanation), the evidence for and against it, and the next check, which is exactly how interviewers want it to end. 🕵️`,words:["product analytics","DAU","distinct","metric","hypothesis"],quiz:{q:`What's wrong with answering "Maybe a competitor launched something" straight away?`,options:["Competitors never affect DAU","It's a guess: you haven't checked whether the drop is unusual, real, or where it lives","Interviewers don't want to hear about competitors"],answer:1,why:"Competitors can matter, but naming a cause before narrowing is guessing. The procedure checks size, reality and location first, and only then lines up causes, so the answer rests on evidence."}},{emoji:"🗺️",title:"The six-step map",explain:{what:"A six-step procedure for diagnosing a metric drop: clarify, check it's real, segment, separate mix from rate, check causes, and finish with a hypothesis and next check.",how:"Go in order; each step answers one question, narrows where to look, and can end the investigation early, for example if the move is normal or the data is broken.",why:"It replaces guessing with narrowing. Interviewers plant the answer in one of the steps, so following the map guarantees you ask the question that reveals it."},body:`Here's the whole procedure on one card. Each step answers one question, and each answer narrows the search for the next:

| step | question it answers | doctor version |
|---|---|---|
| **0. Clarify** | What exactly moved, compared with what, and is it unusual? Sudden or gradual? | "Worse than when? Is that normal for you?" |
| **1. Is it real?** | Did users change, or did our measuring break? | "Is the thermometer working?" |
| **2. Segment** | Which group of users does the drop live in? | "Where does it hurt?" |
| **3. Mix or rate?** | Did behaviour change, or just the mix of who we measured? | "Are you sicker, or did different patients come in?" |
| **4. Causes** | What changed inside the company, or outside it, for that group? | "Any new medicine? Travel?" |
| **5. Hypothesis** | What's the best explanation, how sure are we, and what's the next check? | "I think it's X. This test will confirm it." |

Why this order? Each step is **cheaper** than the next and can **end** the investigation early:
- If step 0 shows a 10 percent move is normal for that day, you're done.
- If step 1 finds a broken data feed, you're done (and very glad you didn't tell a product story).
- If step 2 finds the drop is 90 percent in one country, steps 3 to 5 only need to look there.

Interviewers often plant the answer in one of these steps (a holiday, a logging change, one platform) and reveal it only when you ask the right question. Following the map makes sure you ask. 🧭`,quiz:{q:"Why check whether the number is real (step 1) BEFORE segmenting (step 2)?",options:["Because segmenting a broken number wastes time and can produce a convincing but false story","Because segmenting is illegal without permission","There's no reason; the order doesn't matter"],answer:0,why:"If the data feed broke, every segment will show strange patterns that look like real findings. Confirming the number is real first means your segmentation explains users, not a measurement glitch."}},{emoji:"❓",title:"Step 0a: what exactly, compared with what?",explain:{what:"Clarifying means pinning down how the metric is defined and what it's compared with (yesterday, the same weekday last week, or a forecast).",how:"Ask what counts as active and which time zone defines a day, then ask for the baseline. Prefer the same weekday last week when the metric has a weekly cycle.",why:"A weekly cycle makes every Saturday look like a drop against Friday. The right baseline removes false alarms before any work starts."},body:`Before touching any data, ask questions as if the interviewer were the **stakeholder** (the person who asked and will act on the answer).

**1. How is the metric defined?** What counts as "active": any app open, or loading the feed? Which **time zone** (the clock setting used for dates) decides when "a day" starts and ends? A different definition gives a different number.

**2. Compared to what?** That's the **baseline**: what you compare against. Options:
- yesterday,
- the **same weekday last week** (a **week-over-week** comparison),
- a **forecast**: a prediction of what the number *should* have been.

Many products have a strong **weekly cycle**: weekends look different from weekdays. Watch what goes wrong if you compare with yesterday:

\`\`\`text
          Mon    Tue    Wed    Thu    Fri    Sat    Sun
DAU (M)   10.0   10.1   10.0   10.0   9.6    8.0    8.5
Sat vs Fri:  8.0 / 9.6 = 0.83  ->  "a 17 percent drop!"
\`\`\`

That "drop" happens **every single Saturday**. 🙃 Comparing Saturday with *last* Saturday removes the weekly pattern: 8.0 versus 8.0, no change.

So the clarifying question sounds like:
> *"Is this compared with yesterday or the same weekday last week? And is 'active' defined as opening the app, or loading the feed?"*

It takes ten seconds and can dissolve a "crisis" on the spot.`,words:["stakeholder","time zone","baseline","week-over-week","forecast","weekly cycle"],quiz:{q:"A food-delivery app's DAU is always highest on Fridays. This Saturday is 12 percent below Friday. What's the right first move?",options:["Compare with last Saturday, since Saturday-versus-Friday may drop every week","Alert the team: 12 percent is a big drop","Check what competitors did on Saturday"],answer:0,why:"With a weekly cycle, Saturday may always be lower than Friday. Comparing the same weekday last week removes that pattern and shows whether anything unusual happened."}},{emoji:"📏",title:"Step 0b: is 10 percent unusual?",explain:{what:"Normal variation (noise) is how much a metric moves on ordinary days for no particular reason.",how:"Look at the last 8 to 12 same-weekday changes to find the usual range, then see whether today's move falls well outside it.",why:"The same 10 percent drop is a fire for a metric that normally moves 1 percent and barely news for one that swings 8 percent. Size only means something next to normal."},body:`A 10 percent drop means *nothing* on its own. 🤷 You need to know how much the metric moves on an ordinary day for no particular reason. That ordinary wobble is called **normal variation** (or **noise**).

Compare two products:

\`\`\`text
Product A: last 8 Tuesdays, week-over-week change
  +6%  -7%  +8%  -5%  +4%  -8%  +7%  -6%     -> normal range about -8% to +8%
Product B: last 8 Tuesdays, week-over-week change
  +0.4% -1.0% +1.5% -0.6% +0.9% -1.5% +0.2% -0.8%  -> normal range about -1.5% to +1.5%
\`\`\`

- For **product A**, a 10 percent drop is a little outside the usual range. Worth a look, but not a fire.
- For **product B**, a 10 percent drop is more than **six times** bigger than anything in two months. 🔥 That's real news.

Why does noise exist at all? Millions of small things nudge a metric every day: weather, a viral post, a slow evening of TV, random chance in who happens to open the app. They mostly cancel out, but not perfectly.

How to ask it:
> *"How much does this metric normally move week over week? Over the last couple of months, what's the typical range?"*

If you can, look at a chart of the last 8 to 12 same-weekday changes. A drop well outside that band deserves the full investigation; a drop inside it might just be a bad Tuesday.

Asking this shows the interviewer you think in **signal versus noise**: the real change you're looking for, versus the everyday jiggle around it. 📻`,words:["normal variation","noise","signal"],quiz:{q:"A metric's week-over-week changes have ranged from −2% to +2% for months. This week it fell 3%. How should you treat it?",options:["As noise, since 3% is small","As outside the normal range: worth investigating, though not as dramatic as a 10% drop","As proof of a broken app"],answer:1,why:"Three percent is outside the usual −2% to +2% band, so it's more than ordinary wobble and worth checking. It's not proof of anything yet; the next steps decide whether it's real and where it lives."}},{emoji:"📐",title:"Step 0c: a step or a slope?",explain:{what:"The shape of a drop: a step is a sudden jump from one day or hour to the next; a slope is a gradual change over weeks.",how:"Look at the daily (or hourly) numbers around the drop. A step points to a release, outage or data break; a slope points to behaviour, seasonality or competition.",why:"Large groups of people rarely change behaviour at the same hour, so a step almost always means something happened at that moment. The shape halves your list of suspects."},body:`The **shape** of the drop is a huge clue. Two shapes:

\`\`\`text
STEP (sudden)                       SLOPE (gradual)
10.0 10.0 10.0 10.0  9.0  9.0       10.0  9.9  9.8  9.7  9.6  9.5
                     ^ overnight                 over six weeks
\`\`\`

- A **step** is a sudden jump between one day (or hour) and the next.
- A **slope** is a gradual change over weeks.

**A step points to something that happened at a moment:**
- a **release**: a new version of the app or website going out to users;
- an **outage**: a period when a system is broken or down;
- a **data break**: the recording or delivery of data failing.

**A slope points to things that build up slowly:**
- **behaviour**: people gradually using the product differently (getting bored of a feature, say);
- **seasonality**: patterns that repeat with the calendar, like fewer students using a study app in summer;
- **competition**: a rival product slowly winning people over.

Why does shape matter so much? Thousands of people don't all change their minds at the same hour. 🕐 If DAU fell off a cliff between 8 p.m. and 9 p.m. on Monday, "users got bored" is almost impossible; "something broke at 8 p.m." is very likely.

So in the interview:
> *"Is this a one-day step, or has it been sliding for weeks? A step makes me think release, outage or data break; a slope makes me think behaviour, seasonality or competition."*

One question, and half your possible causes move to the bottom of the list. ✂️`,words:["step","slope","release","outage","data break","seasonality","competition"],quiz:{q:"Weekly purchases fell 3 percent slowly over six weeks, across all countries. Which cause moves UP your list?",options:["A broken release last Tuesday","A seasonal pattern or a competitor's promotion","A data feed that stopped yesterday"],answer:1,why:"A slow, uniform slope points to things that build up over time: seasonality, competition, behaviour. Releases and data breaks usually cause a sudden step, often in one platform or version."}},{emoji:"🌡️",title:"Step 1: is the number real?",explain:{what:"Checking that a drop is real means ruling out measurement problems: a late pipeline, broken logging, a changed definition, or a time shift.",how:"Check the pipeline finished, look for releases that changed the 'active' event, look for changes to the calculation or bot filter, check time zones and daylight saving, and compare with a second, independent source.",why:"Many sudden drops are measurement glitches; a pipeline that stopped at 18:00 alone fakes a 25 percent drop. Telling a product story about a broken thermometer wastes everyone's time."},body:`Most sudden drops are **measurement problems**, not user problems. Check the thermometer before diagnosing the fever. Some machinery first:

- **Instrumentation** (or **logging**): the code inside the app, or on the company's **server** (the company's own computers that the app talks to), that records events like "app opened". If it breaks, the metric falls even though users didn't change.
- The **data pipeline**: the chain of automatic jobs that moves recorded events into the tables dashboards read.

Check, in this order:

**1. Pipeline.** Did yesterday's data finish arriving? A job that stopped at 18:00 gives a **partial day**:

\`\`\`text
data present: 00:00 to 18:00 = 18 of 24 hours
18 / 24 = 0.75  ->  the day looks about 25 percent short
\`\`\`

(Roughly, since activity isn't spread evenly across hours.) A partial day looks *exactly* like a dramatic drop. 😱

**2. Logging.** Did an app release change or remove the event that defines "active"? A renamed event means "active" users suddenly stop being counted.

**3. Definition.** Did anyone change the calculation, the **bot filter** (the rule that removes automated fake users), or the **de-duplication** (removing repeat counts of the same person)?

**4. Time zones and daylight saving.** When clocks jump an hour for **daylight saving time**, events can slide across the midnight boundary into the wrong day.

**5. A second source.** Compute the same thing from an independent source, like the server's own login records versus the app's events. If **both** drop, the drop is probably real. If only **one** drops, suspect logging. ✅

Say out loud: *"I want to rule out a data issue before I tell a product story."* Interviewers nod at that.`,words:["instrumentation","logging","server","data pipeline","partial day","bot filter","de-duplication","daylight saving time","second source"],quiz:{q:"The app's 'active' events fell 10 percent, but the server's successful-login records are flat. What's most likely?",options:["Users really left","A logging problem: the app stopped recording some activity","A holiday"],answer:1,why:"An independent source says users are logging in as normal, so the users didn't change; the app's recording did. That points to instrumentation, such as a renamed or missing event, not real behaviour."}},{emoji:"🔪",title:"Step 2: segment to find where it lives",explain:{what:"Segmenting means splitting the metric by platform, app version, country, tenure and channel to find which group the drop lives in.",how:"Compare each segment with the same weekday last week, compute how many users each lost, and rank by that absolute contribution. Then read the pattern: concentrated in one segment, or uniform.",why:"A big percentage in a tiny segment explains almost nothing, while a small percentage in a huge segment can explain most of the drop. Localising turns a vague problem into one a specific team can act on."},body:`Now **localise** the drop: find which group of users it lives in. Split the metric into **segments** (subgroups of users) along every **dimension** (a way of splitting) you have, comparing each with the same weekday last week:

- **platform**: iOS (iPhone), Android, web;
- **operating system version**: the phone's own software version, like iOS 18;
- **app version**: which release of *our* app the user runs, like 14.1 or 14.2;
- **country**;
- **tenure**: new versus existing users;
- **acquisition channel**: where users came from (ads, search, a friend);
- logged-in versus guest users, and which part of the product they used.

Then **rank segments by absolute contribution to the drop**: how many users each one lost. Not by percentage!

\`\`\`text
segment A:   20,000 users, fell 50 percent  -> lost  10,000
segment B: 4,000,000 users, fell 5 percent  -> lost 200,000
\`\`\`

Segment A's 50 percent looks terrifying, but it explains 10,000 users. Segment B's "mere" 5 percent explains **20 times more**. The segment that lost the most users is where the story is. 📍

Two patterns:
- **Concentrated**: one platform, one country or one version carries most of the drop. Something happened **to that segment**.
- **Uniform**: everything is down by about the same percentage. Something **global**: a holiday, a shared system outage, or a definition change. Uniform drops are rarer than people expect.

Why segment at all? Because "DAU fell" can't be fixed, but "Android in Brazil fell" can be handed to a specific team with a specific question.`,words:["localise","segment","dimension","platform","operating system","app version","tenure","acquisition channel","absolute contribution","concentrated","uniform"],quiz:{q:"Total DAU fell by 300,000. Segment X fell 40 percent (losing 12,000 users); segment Y fell 6 percent (losing 240,000). Where do you dig first?",options:["Segment Y: it lost far more users","Segment X: 40 percent is alarming","Neither, the drop must be uniform"],answer:0,why:"Rank by absolute contribution: Y explains 240,000 of the 300,000 lost users, X only 12,000. X's big percentage is a small segment swinging, not the main story."}},{emoji:"⚖️",title:"Step 3: rate change or mix shift?",explain:{what:"For ratio metrics, a rate change means users within a segment behave differently; a mix shift means the share of users from each segment changed.",how:"Compute the ratio within each segment and each segment's share, before and after. Sessions per DAU went 3.8 to 3.6 even though new users went 2.0 to 2.1 and existing users 4.0 to 4.1.",why:"They lead to opposite actions: a rate change needs a product investigation; a mix shift needs a look at who you're acquiring. Mixing them up sends the wrong team hunting."},body:`When a **ratio metric** moves (a metric that's one number divided by another, like sessions per user, conversion rate or retention), there are two very different stories:

- **Rate change**: users *within* a segment behave differently. Existing users open the app less often. That's a real behaviour story.
- **Mix shift**: the **composition** (what share of users comes from each segment) changed, while each segment behaves the same. For example, a big ad campaign brings in lots of new users, who naturally use the app less, so the average falls even though *nobody's* behaviour changed.

A concrete example with **sessions per DAU** (the average number of **sessions**, or visits, per daily active user):

| | new users | sessions each | existing users | sessions each | overall |
|---|---|---|---|---|---|
| last week | 1M | 2.0 | 9M | 4.0 | ? |
| this week | 3M | 2.1 | 9M | 4.1 | ? |

Work out "overall" by hand: total sessions ÷ total users.

\`\`\`text
last week: (1M x 2.0 + 9M x 4.0) / 10M = (2 + 36) / 10 = 38 / 10 = 3.8
this week: (3M x 2.1 + 9M x 4.1) / 12M = (6.3 + 36.9) / 12 = 43.2 / 12 = 3.6
\`\`\`

Now look closely:
- New users: 2.0 → 2.1. **Up.** ⬆️
- Existing users: 4.0 → 4.1. **Up.** ⬆️
- Overall: 3.8 → 3.6. **Down.** ⬇️

Both groups *improved*, and the total *fell*. How? Next card. 🤯`,words:["ratio metric","rate change","mix shift","composition","session","sessions per DAU"],quiz:{q:"Which situation is a pure MIX SHIFT?",options:["Existing users open the app less often than before","Each group behaves exactly as before, but a bigger share of users now comes from a low-usage group","A logging bug hides half the sessions"],answer:1,why:"Mix shift means segment shares changed while within-segment behaviour stayed put. Option one is a rate change, and option three is a measurement problem."}},{emoji:"🤯",title:"Simpson's paradox: everyone up, total down",explain:{what:"Simpson's paradox is when every segment improves but the total gets worse (or the reverse), because the mix shifted toward a weaker segment.",how:"The total is a weighted average of segment rates. If a low-rate segment's share grows (new users 10% to 25%), the average falls even when every segment's rate rises.",why:"Skip this check and you'll hunt for a product problem that doesn't exist. Comparing within-segment rates and segment shares separately catches it every time."},body:`Here's what happened in that example. Look at the **share** of users who are new:

\`\`\`text
last week: 1M new out of 10M = 10 percent new
this week: 3M new out of 12M = 25 percent new
\`\`\`

New users use the app less (about 2 sessions) than existing users (about 4). When new users go from 10 to 25 percent of everyone, the overall average gets pulled toward the lower number, even though *both* groups improved a little.

Think of it as a **weighted average**: each group's rate counts in proportion to its size. More weight on the low group means a lower average. ⚖️

This is **Simpson's paradox**: every segment improves, yet the total gets worse (or the reverse), because the mix moved. It's the extreme case of a mix shift.

**The risk if you skip this step:** you'd see "sessions per DAU fell from 3.8 to 3.6", go hunting for a product problem, maybe blame a recent design change, and find *something* (every product has complaints). Meanwhile nothing is broken: you just acquired lots of new users, which is good news! 🎉

**The defence, every time a ratio metric moves:** compare **within-segment rates** and **segment shares** separately.

| what you check | in our example |
|---|---|
| within-segment rates | new 2.0 → 2.1, existing 4.0 → 4.1: both up |
| segment shares | new users 10% → 25% |
| conclusion | mix shift, not a behaviour problem |

Then the right follow-up question isn't "what broke?" but "where did all those new users come from, and will they become heavier users over time?"`,words:["share","weighted average","Simpson's paradox"],quiz:{q:"Desktop converts at 7% and mobile at 3%, in both weeks. Desktop's share of visitors fell from 50% to 40%. What happened to overall conversion?",options:["It stayed at 5.0%, since rates didn't change","It rose to 5.4%","It fell from 5.0% to 4.6%, purely from mix"],answer:2,why:"Last week 0.5 × 7 + 0.5 × 3 = 5.0%. This week 0.4 × 7 + 0.6 × 3 = 2.8 + 1.8 = 4.6%. Rates didn't move at all; more traffic came from mobile, which always converts less."}},{emoji:"🏢",title:"Step 4: what changed, inside and outside?",explain:{what:"Internal causes are things the company did (releases, experiments, outages, policy changes); external causes come from outside (holidays, news, competitors, operating system updates).",how:"For the segment where the drop lives, list everything that changed in both buckets and line them up against the hour the drop began; causes that match in time and place become suspects.",why:"A drop in one country could be your release or a national holiday. Checking both buckets, timed to the hour, stops you blaming the wrong thing."},body:`Once you know *where* the drop lives, line up *what changed* there. Two buckets.

**Internal causes** (things the company did):
- app releases and **deploys** (sending new software to the live site or servers);
- **feature flags**: on/off switches that turn a feature on for some users without a new release;
- **experiments** that ramped up: tests where some users get a new version and others don't, to compare them;
- pricing or policy changes, marketing spend, notification volume;
- outages: check the **incident log**, the record of everything that broke and when.

**External causes** (things outside the company):
- public holidays and school terms in the affected country;
- weather, big news or sports events;
- competitor promotions;
- **operating system updates** or app store changes (Apple or Google changing something on their side);
- payment provider outages, changes in traffic from search or social media.

**Seasonality**: compare with the same period last year, and with the usual weekday pattern.

The key move: **line the release and incident calendar up against the hour the drop started.** 🕐

\`\`\`text
Mon 19:00   DAU normal
Mon 20:00   release 14.2 goes out        <- something happened here
Mon 21:00   Android logins start falling
\`\`\`

A cause that starts at the same hour as the drop, in the same segment, is a strong suspect. A cause that started a week earlier, or in a different country, probably isn't.

Why check both buckets? Because a drop in one country could be your release, *or* a national holiday. Each needs ruling in or out with evidence.`,words:["internal cause","external cause","deploy","feature flag","experiment","incident log","operating system update"],quiz:{q:"A drop in Germany started on 3 October. Which is an EXTERNAL cause worth checking?",options:["A national holiday in Germany that day","A feature flag turned on for German users","A new app release"],answer:0,why:"3 October is German Unity Day, a public holiday, and holidays are classic external causes. Feature flags and releases are internal: things the company itself did."}},{emoji:"🧪",title:"Step 5: hypothesis, evidence, next check",explain:{what:"The final step: a one-sentence testable hypothesis, evidence for and against, ranked alternatives, a confidence level, the next check, and what to tell the stakeholder now.",how:"State the most likely cause specifically, list what supports and what would contradict it, rank the other explanations, say how sure you are, and name the single test that would confirm or kill it.",why:"Evidence against keeps you honest, ranked alternatives give a plan B, and a next check plus a recommendation turns a diagnosis into action."},body:`Finish like a scientist, not a storyteller. Write it in this shape:

\`\`\`text
Leading hypothesis:  one sentence, specific and testable
Evidence FOR:        what you found that supports it
Evidence AGAINST:    what would contradict it (and whether you've seen any)
Alternatives:        the other explanations, ranked
Confidence:          high / medium / low
Next check:          the single test that would confirm or kill it
Tell them today:     what the stakeholder should know and do now
\`\`\`

A **hypothesis** must be **testable**: there must be something you could look at that would prove it wrong. "Users are unhappy" isn't testable. "Release 14.2 broke login on Android" is: check login error rates on 14.2.

Your **confidence level** is how sure you are, said in plain words. It tells the stakeholder whether to act now or wait.

Why list evidence **against**? Because it's the honest part, and the part that protects you. If you only collect evidence *for* your idea, you'll find some, whatever the truth is. Actively asking "what would prove me wrong?" is how good analysts avoid fooling themselves. 🪞

Why rank alternatives? Because you might be wrong, and the stakeholder needs to know what you'd check next if the first idea dies.

Why end with a **next check**? Because "I think it's the release" leaves everyone waiting, while "I'll check the crash logs for 14.2 within the hour" moves things forward. 🏃

And always say what you'd tell the stakeholder **today**, before the next check comes back. A diagnosis with no recommendation is only half an answer.`,words:["testable","confidence level"],quiz:{q:"Which is a properly testable hypothesis?",options:['"Users are unhappy with us."','"Something is wrong with the app."',`"Release 14.2 broke login on Android in Brazil; login error rates on 14.2 will be far above 14.1's."`],answer:2,why:"It names a specific cause, segment and a check that could prove it wrong (compare login errors on 14.2 versus 14.1). The other two can't be proved or disproved by any particular piece of data."}},{emoji:"🧩",title:"Worked example, Q1 and Q2: size and shape",explain:{what:"The first two questions of the worked example: how big the drop is against normal variation, and whether it's a step or a slope.",how:"Compare yesterday with last Tuesday (−10 percent), set it against the normal range (−1.5 to +1.5 percent), then look at the daily numbers to see a one-day step.",why:"Two quick questions establish that the drop is real news and sudden, which focuses the search on something that happened between Monday and Tuesday."},body:`Let's run the whole procedure on a real-feeling case.

**The question:** *"DAU was 9.0 million yesterday (Tuesday). It's down 10 percent. What happened?"*

**Q1. Compared to what, and is 10 percent unusual?**
You ask; the interviewer answers: compared with **last Tuesday, 10.0 million**. Over the past eight weeks, week-over-week changes for Tuesdays ranged from **−1.5 to +1.5 percent**.

\`\`\`text
change:        (9.0 - 10.0) / 10.0 = -0.10 = -10 percent
normal range:  -1.5 to +1.5 percent
-10 / -1.5  =  about 6.7 times the biggest normal drop
\`\`\`

👉 *Commentary:* a 10 percent drop is several times larger than anything normal. This is real news, not noise. Full investigation, go.

**Q2. Step or slope?**
Daily DAU, in millions:

\`\`\`text
Tue  Wed  Thu  Fri  Sat  Sun  Mon   Tue
10.0 10.0 10.0 10.0 9.9 10.0 9.95   9.0
                                    ^ one-day step
\`\`\`

👉 *Commentary:* flat for a week, then a one-day step. That points to a **release, an outage, or a data break**, not a slow change in behaviour. Competitors and seasonality move to the bottom of the list. Notice how much two questions have already narrowed things: we're now looking for *something that happened between Monday and Tuesday*.

If instead the numbers had been sliding 10.0, 9.8, 9.6... for six weeks, we'd be thinking about seasonality, a competitor or slowly changing habits. Same "10 percent", completely different investigation. 🔀`,quiz:{q:'In this example, why do competitors "move to the bottom of the list"?',options:["Because competitors are never a cause","Because the drop is a one-day step, and competitors usually win users gradually","Because the interviewer said so"],answer:1,why:"A competitor can matter, but it typically pulls users away slowly (a slope). An overnight step points to something that happened at a moment: a release, an outage or a data break."}},{emoji:"🔍",title:"Q3: is the number real?",explain:{what:"Applying step 1 to the case: check the pipeline, the definition and a second source before trusting the drop.",how:"Confirm all hourly data arrived with normal row counts, confirm the calculation didn't change, and compare with the server's login records, which also fell about 10 percent.",why:"The same step shape can come from a broken pipeline or logging bug. Two independent sources agreeing shows the drop is a real change in users, which decides who needs to act."},body:`**Q3. Is the number real?** Three checks, three answers from the interviewer:

| check | finding | what it rules out |
|---|---|---|
| **pipeline** | all 24 hourly batches of data arrived, with normal row counts | a partial day |
| **definition** | no changes to the DAU calculation this month | a definition change |
| **second source** | successful logins recorded on the **server** also fell about 10 percent | an app-side logging bug |

(A **row count** is just how many records arrived; a normal count means the data delivery wasn't cut short.)

👉 *Commentary:* two independent sources agree. The app's events dropped **and** the server's own login records dropped by the same amount. A **bug** (a mistake in code) in the app's logging would only affect the app's events; the server wouldn't notice. So this is probably a **real change in users getting into the app**.

Why bother, when the step already looked dramatic? Because the very same step shape is produced by a pipeline that stopped early, or a release that renamed the "active" event. Without this check you can't tell "users can't get in" from "we stopped counting users who got in". Those need completely different fixes, owned by different teams. 🔧

Here's how each data problem would have looked:

\`\`\`text
partial day:        hourly batches missing after some hour; second source normal
logging bug:        app events down; server logins normal
definition change:  calculation edited recently; second source normal
real user change:   app events AND server logins both down   <- our case
\`\`\`

Real users, real drop. On to: *where*?`,words:["row count","bug"],quiz:{q:"If app events had fallen 10 percent but server logins were flat, what would you conclude?",options:["Users really left","Probably a logging bug in the app: users got in, but their activity wasn't recorded","A partial day"],answer:1,why:"The server sees normal logins, so users are getting in; the app just isn't recording their activity properly. That's a logging problem. A partial day would show missing hourly batches instead."}},{emoji:"📊",title:"Q4: where does it live?",explain:{what:"Segmenting the worked example: the drop by platform and country, with each segment's change, percentage change and share of the total drop.",how:"For each segment, subtract last Tuesday from yesterday, divide by last Tuesday for the percentage, and divide by the total change for the share; then check the changes add up to −1,000.",why:"It shows 90 percent of the drop lives in Android users in Brazil, so every later question can focus there, and the reconciliation proves nothing is double-counted."},body:`**Q4. Segment.** Split by platform, then split Android by country (numbers in thousands of users):

| segment | last Tuesday | yesterday | change | % change | share of drop |
|---|---|---|---|---|---|
| iOS | 4,000 | 3,970 | −30 | −0.8% | 3% |
| web | 1,000 | 990 | −10 | −1.0% | 1% |
| Android, Brazil | 1,200 | 300 | **−900** | **−75.0%** | **90%** |
| Android, other countries | 3,800 | 3,740 | −60 | −1.6% | 6% |
| **total** | **10,000** | **9,000** | **−1,000** | **−10.0%** | **100%** |

How each column is built, using Android, Brazil:

\`\`\`text
change         = yesterday - last Tuesday = 300 - 1,200 = -900
% change       = change / last Tuesday    = -900 / 1,200 = -75.0%
share of drop  = change / total change    = -900 / -1,000 = 90%
\`\`\`

And a **reconciliation** check (making sure the pieces add back up to the total): −30 − 10 − 900 − 60 = −1,000 ✅. That works because the segments don't overlap and together cover everyone.

👉 *Commentary:* **90 percent of the drop is Android users in Brazil.** Every other segment moved by 1.6 percent or less, inside or near normal variation. The drop is **concentrated**, so something happened *to that segment*.

Notice how the table ranks by absolute change: Brazil's −900 thousand is the story. Even if some tiny segment (say, a smartwatch app with 2,000 users) had fallen 50 percent, it would be a footnote.

Notice too that iOS users in Brazil aren't in the Android row. If they turn out to be flat (spoiler: they are), that will matter a lot in Q7. 🇧🇷`,words:["share of drop","reconciliation"],quiz:{q:"If a segment went from 800 to 600 (thousands) and the total change was −1,000, what is its share of the drop?",options:["20 percent","25 percent","60 percent"],answer:0,why:"Its change is 600 − 800 = −200, and −200 ÷ −1,000 = 0.20, so 20 percent. Twenty-five percent is its own percentage fall (200 ÷ 800), a different number."}},{emoji:"🐍",title:"Ranking segments in code",explain:{what:"Python code that computes each segment's change, percentage change and share of the drop, then lists them biggest loss first.",how:"A list of (name, before, after) tuples is summed for the totals; a for loop builds a row per segment; sorted() orders the rows by their change, most negative first.",why:"It applies the 'rank by absolute contribution' rule automatically, and works just as well with 200 segments as with 4."},body:`The same table, computed by **code** (instructions for a computer, here in **Python**, a programming language that reads almost like English):

\`\`\`python
# DAU in thousands: (segment, same weekday last week, yesterday)
segments = [
    ("iOS", 4_000, 3_970),
    ("web", 1_000, 990),
    ("Android, Brazil", 1_200, 300),
    ("Android, other countries", 3_800, 3_740),
]

total_before = sum(before for _, before, _ in segments)
total_after = sum(after for _, _, after in segments)
total_change = total_after - total_before
print(f"total {total_before:,} -> {total_after:,} ({total_change / total_before:.1%})")

rows = []
for name, before, after in segments:
    change = after - before
    rows.append((change, name, change / before, change / total_change))

for change, name, pct, share in sorted(rows):
    print(f"{name:26} change {change:>5,}  ({pct:6.1%})  share of drop {share:5.1%}")
\`\`\`

Output (I ran it):

\`\`\`text
total 10,000 -> 9,000 (-10.0%)
Android, Brazil            change  -900  (-75.0%)  share of drop 90.0%
Android, other countries   change   -60  ( -1.6%)  share of drop  6.0%
iOS                        change   -30  ( -0.8%)  share of drop  3.0%
web                        change   -10  ( -1.0%)  share of drop  1.0%
\`\`\`

Block by block:
- \`#\` starts a **comment**: a note for humans that the computer ignores.
- \`segments\` is a **list** (items in order) of **tuples** (small fixed bundles in round brackets): (name, before, after). \`4_000\` is just 4,000 written readably.
- \`sum(before for _, before, _ in segments)\` adds up the "before" numbers. \`_\` is a conventional "don't care" name for parts we skip.
- \`rows = []\` starts an empty list. The **for loop** repeats its indented lines for each segment, computing the change, the percentage and the share, and \`.append(...)\` adds them to \`rows\`.
- \`sorted(rows)\` puts the rows in order by their first item, the change, so the **most negative** (biggest loss) comes first. That's the "rank by absolute contribution" rule in one word.
- \`print(f"...")\` shows a line; the codes after \`:\` format numbers with commas and percentages.`,words:["code","Python","comment","list","tuple","for loop","sorted"],quiz:{q:"Why does the code sort by `change` rather than by percentage change?",options:["Because percentages can't be sorted","To rank segments by absolute contribution, so the segment that lost the most users comes first","Because change is always positive"],answer:1,why:"Ranking by the absolute change puts the biggest loss (Brazil, −900) at the top. Sorting by percentage could put a tiny segment with a big percentage first and send you the wrong way."}},{emoji:"🔬",title:"Q5 and Q6: which version? mix or rate?",explain:{what:"Narrowing the Brazil Android drop by app version, and checking whether the mix of users changed.",how:"Compare versions: 980,000 users moved from 14.1 to 14.2 overnight but only 80,000 were active on 14.2; signups and campaigns were normal, so composition didn't change.",why:"It pins the drop on one version, released at one hour to one country, and rules out a mix shift, leaving a rate change caused by something in 14.2."},body:`**Q5. Narrow further: which app version?** Android in Brazil, by version (thousands):

| app version | last Tuesday | yesterday |
|---|---|---|
| 14.1 | 1,200 | 220 |
| 14.2 | 0 | 80 |

Release 14.2 went out **to Brazil only** on Monday at 20:00. That's a **staged rollout**: releasing a new version to a fraction of users or countries first, to catch problems before everyone gets it.

Work out what happened:

\`\`\`text
users who left 14.1 (mostly by updating): 1,200 - 220 = 980 thousand
users active on 14.2 yesterday:           80 thousand
share of updaters still active:           80 / 980 = about 8 percent
\`\`\`

Update downloads confirm about 980,000 Brazilian users installed 14.2 overnight. Only about 8 percent of them showed up active on Tuesday. Meanwhile users still on 14.1 (220,000) behave normally for their numbers. 😮

👉 *Commentary:* the users who updated **mostly vanished**. That's a version-specific problem, and the staged rollout is the reason it's "only" Brazil.

**Q6. Mix or rate?** DAU is a count, not a ratio, but check composition anyway: did a campaign flood in new users, or did signups change?

New-user signups were normal and no campaign started.

👉 *Commentary:* no mix story here. It's a **rate change** concentrated in one version: the same kind of users, behaving very differently (well, being *able* to behave very differently) after updating. Checking it anyway takes a minute and closes off Simpson's paradox as an explanation.`,words:["staged rollout"],quiz:{q:"Of 980,000 Brazilian users who updated to 14.2, only 80,000 were active. If 14.2 were fine, roughly how many would you expect to be active?",options:["About 80,000, which is normal","About 980,000, since active users stayed active before the update","About 1,200,000"],answer:1,why:"These were active users on 14.1 the week before, and 14.1 users who didn't update behaved normally. So nearly all 980,000 should have stayed active; 80,000 means something in 14.2 is stopping them."}},{emoji:"🗓️",title:"Q7: inside or outside?",explain:{what:"Checking internal and external causes for the segment where the drop lives, using a comparison group to rule explanations in or out.",how:"Match internal changes (release 14.2 at 20:00, Brazil only) to the hour the drop began, then test external ideas against iOS users in Brazil, who would feel any country-wide event.",why:"'Brazil' invites a holiday or football story; iOS Brazil being flat kills those with evidence and leaves the Android release as the cause that fits."},body:`**Q7. Internal and external causes**, for Android users in Brazil.

**Internal:**
- Release 14.2 (Monday 20:00, Brazil only) lines up with the start of the drop **to the hour**. ✅
- No experiments ramped up. No incident logged.

**External:**
- No public holiday in Brazil that day.
- **iOS users in Brazil are flat.** 🔑

That last point is the clever one. *"Brazil"* alone could have meant a national event: a holiday, a huge football match, a nationwide internet problem. Any of those would hit iPhone users in Brazil just as hard as Android users. But iOS Brazil didn't move. So whatever happened only affected **Android** users in Brazil, and only those who **updated** to 14.2.

\`\`\`text
explanation                   would hit iOS Brazil?   iOS Brazil actually...
national holiday              yes                     flat  -> ruled out
big football match            yes                     flat  -> ruled out
country-wide internet outage  yes                     flat  -> ruled out
Android release 14.2          no                      flat  -> fits ✅
\`\`\`

👉 *Commentary:* the external check matters, because "the drop is in Brazil" invites a Brazil-shaped story. Using a **comparison group** (similar users who *weren't* exposed to the suspected cause) is how you kill tempting explanations with evidence rather than opinion.

Notice we didn't need a holiday calendar to rule out the holiday: a group that would have been affected *wasn't*. That's often the fastest test available. ⚡`,words:["comparison group"],quiz:{q:"A drop is concentrated in Android users in Spain. iOS users in Spain also fell by the same amount. Which explanation becomes MORE likely?",options:["Something affecting everyone in Spain, such as a holiday or major event","An Android-only release bug","A logging change in the Android app"],answer:0,why:"If iPhone users in Spain fell just as much, the cause isn't Android-specific, so country-wide events (holiday, outage, major news) move up. An Android-only bug or logging change wouldn't touch iOS users."}},{emoji:"🏆",title:"Q8 and Q9: rank, check, present",explain:{what:"The final step of the worked example: ranked hypotheses with evidence for and against, then the next check and the message for the stakeholder.",how:"List the leading hypothesis and alternatives, note the evidence that supports or contradicts each, assign confidence, name the next check (crash logs and login error codes for 14.2), and recommend an action now.",why:"It turns the investigation into a decision: what probably happened, how sure we are, what to do right away, and how we'll confirm it."},body:`**Q8. Ranked hypotheses.**

| # | hypothesis | evidence for | evidence against | confidence |
|---|---|---|---|---|
| 1 | **Release 14.2 broke login on Android** | concentrated on 14.2 in Brazil; starts the hour of rollout; server-side **failed** login attempts from Android in Brazil rose sharply overnight | none yet | **high** |
| 2 | 14.2 broke logging only (users active, events lost) | concentrated on 14.2 | server-side *successful* logins also fell, and failed attempts rose | low |
| 3 | a Brazil-wide external event | drop is in Brazil | iOS and web in Brazil are flat | very low |

👉 *Commentary:* each alternative is killed (or nearly) by a specific piece of evidence, not a feeling.

**Q9. Next concrete check, and what to say today.**

> *"Next check: login error codes and **crash logs** for Android 14.2. Today I'd tell the stakeholder: DAU fell 10 percent because about 900,000 Android users in Brazil who updated to 14.2 overnight appear unable to log in. I recommend **pausing the 14.2 rollout** now and asking the Android team to check login errors; I'll confirm with crash and error data within the hour."*

(**Crash logs** are automatic reports the app sends when it breaks, saying where and why. **Error codes** are short labels for what went wrong, like "wrong password" or "server unreachable".)

Why this ending works:
- **A clear finding** with a number (900,000 users, 10 percent).
- **An honest level of certainty** ("appear unable"): it's still a hypothesis until the next check.
- **An action now** (pause the rollout, so no more users get the broken version) and **an owner** (the Android team).
- **A deadline for the confirmation** (within the hour). ⏱️

Amazon interviewers in particular expect you to end with an action, not just a diagnosis.`,words:["crash logs","error codes"],quiz:{q:"Why recommend pausing the 14.2 rollout BEFORE the crash-log check confirms the cause?",options:["Because the evidence is already strong, and every hour of waiting lets more users install a version that seems to lock them out","Because pausing a rollout proves the hypothesis","Because it's always safest to stop all releases"],answer:0,why:"Confidence is high and the cost of waiting is real (more users broken). Pausing is cheap and reversible. It doesn't prove anything, and stopping every release would be an overreaction."}},{emoji:"🪤",title:"Traps that sink drop diagnoses",body:`Here's how candidates go wrong, why, and how to dodge each:

1. **Jumping to causes.** *Why:* it feels decisive. *Fix:* clarify the comparison, the normal range and the shape first.
2. **Comparing with yesterday when there's a weekly cycle.** *Why:* "yesterday" is the obvious comparison. *Result:* every Saturday "drops". *Fix:* use the same weekday last week.
3. **Skipping the data checks.** *Why:* the drop looks so real. *Result:* you explain a partial day or a renamed event. *Fix:* pipeline, logging, definition, time zones, second source.
4. **Ranking segments by percentage.** *Why:* big percentages grab attention. *Result:* a tiny segment's −50 percent steals the story. *Fix:* rank by absolute contribution.
5. **Ignoring mix when a ratio moves.** *Why:* the total looks like one number. *Result:* Simpson's paradox fools you into hunting a problem that doesn't exist. *Fix:* within-segment rates and segment shares, separately.
6. **Stopping at "where".** *Why:* finding Brazil Android feels like the answer. *Fix:* finish with internal and external causes, ranked hypotheses and a next check.
7. **No recommendation.** *Why:* analysts like to be sure first. *Fix:* say what should happen now (pause the rollout) and what you'll confirm next.`,quiz:{q:"Sessions per user fell 5 percent. You segment by new versus existing users and see both groups' rates went UP. What's the most likely explanation?",options:["A bug in the session counter","A mix shift: a bigger share of users are new, and new users have fewer sessions","Both groups are lying"],answer:1,why:"Both segments improving while the total falls is Simpson's paradox, caused by a shift in mix toward the lower-usage group. Check the segment shares to confirm before suspecting a bug."}},{emoji:"🎤",title:"How this sounds in the interview",body:`**Say the steps before doing any of them:**
> *"I'd clarify the metric, the baseline and the normal range; check whether it's a step or a slope; rule out data issues; segment to localise; separate mix from rate; check internal and external events; then form a hypothesis and test it."*

Then **ask your clarifying questions as if the interviewer were the stakeholder.** They usually have a planted answer (one country, one platform, a holiday, a logging change) and will reveal it if you ask the right question. Good questions to have ready:
- *"Compared with yesterday or the same weekday last week?"*
- *"How much does this usually move?"*
- *"Sudden or gradual?"*
- *"Does a second source, like server logins, show the same drop?"*
- *"Is it concentrated in a platform, version or country?"*

**Follow-ups to expect:**
- *"What if the drop is the same everywhere?"* → A global cause: holiday, shared outage, definition or pipeline change.
- *"What if only the app-side events fell?"* → A logging bug; check the server's records.
- *"What would you do about it?"* → An action and an owner: pause the rollout, Android team checks login errors.

**Company flavour:** Meta and Google love this question and will probe the data checks and segmentation. Amazon adds *"and what would you do about it?"*, so always end with an action. 🏁

Keep your tone calm and methodical. The interviewer is picturing you on a real Tuesday morning: they want the person who narrows, not the person who panics. 🧘`,quiz:{q:'The interviewer says: "DAU dropped the same 10 percent in every country, platform and version." Which cause moves to the top?',options:["A bug in one app version","A global cause: a shared outage, a holiday affecting most users, or a definition or pipeline change","A competitor in one country"],answer:1,why:"A uniform drop across every segment points away from anything segment-specific (one version, one country) and toward something that touches everyone, which very often means the data or a shared system."}},{emoji:"🏁",title:"Recap: narrow, don't guess",body:`You now have a procedure for the most common analytics question there is:

- ❓ **Clarify first**: the metric's definition, the **baseline** (same weekday last week, not just yesterday), and how big the move is against **normal variation**.
- 📐 **Step or slope?** A step suggests a **release, outage or data break**; a slope suggests **behaviour, seasonality or competition**.
- 🌡️ **Is it real?** Rule out pipeline, logging, definition and time-zone problems before any product story, and confirm with a **second source**.
- 🔪 **Segment** by platform, app version, country, tenure and channel, and **rank by absolute contribution** to the drop.
- ⚖️ **Mix or rate?** For ratio metrics, compare **within-segment rates** and **segment shares** separately; **Simpson's paradox** can move the total opposite to every segment.
- 🏢 **Causes**: check **internal** ones (releases, experiments, outages, policy) and **external** ones (holidays, platform changes, news), timed to the hour.
- 🧪 **Finish** with ranked hypotheses, evidence for and against, the **next concrete check**, and a **recommendation**.
- 🇧🇷 Worked case: −10 percent → 90 percent in Android Brazil → version 14.2 → login failures → pause the rollout, check crash logs.

Next up: the **✅ Check**. You'll walk the clarifying questions, explain mix versus rate, and finish an investigation. You've got this! 🎉`,quiz:{q:"Last one! A drop is concentrated in one app version in one country, starting the hour that version was released. What's your next concrete check?",options:["Survey users about the app's design","Crash logs and error codes for that version, compared with the previous version","Wait a week to see if it recovers"],answer:1,why:"The evidence points at the release, so the fastest test is the version's crash and error data against the old version's. A survey is slow and vague, and waiting lets the damage spread."}}],glossary:[{term:"product analytics",meaning:"Using data about how people use a product to understand it and make it better."},{term:"DAU",meaning:"Daily active users: the number of distinct people who did a qualifying action, such as loading their feed, on a given day."},{term:"distinct",meaning:"Counted once each, however many times they appear."},{term:"metric",meaning:"A number that measures something, with a precise definition of who, what event and what time period."},{term:"hypothesis",meaning:"A specific, testable explanation, such as 'release 14.2 broke login on Android in Brazil'."},{term:"stakeholder",meaning:"The person who asked the question and will act on the answer, such as a product manager."},{term:"time zone",meaning:"The clock setting used to record times; it decides when 'a day' starts and ends."},{term:"baseline",meaning:"What you compare a number against: yesterday, the same weekday last week, or a forecast."},{term:"week-over-week",meaning:"Comparing a day or week with the same day or week one week earlier."},{term:"forecast",meaning:"A prediction of what a number should have been, based on past patterns."},{term:"weekly cycle",meaning:"A pattern that repeats every week, such as lower usage at weekends."},{term:"normal variation",meaning:"How much a metric moves on ordinary days for no particular reason. Also called noise."},{term:"noise",meaning:"The everyday random wobble in a metric that doesn't mean anything has really changed."},{term:"signal",meaning:"A real change you are looking for, as opposed to the everyday wobble (noise) around it."},{term:"step",meaning:"A sudden jump in a metric between one day or hour and the next."},{term:"slope",meaning:"A gradual change in a metric spread over weeks."},{term:"release",meaning:"A new version of an app or website going out to users."},{term:"outage",meaning:"A period when a system is broken or down, so people can't use it."},{term:"data break",meaning:"A failure in how data is recorded or delivered, which makes numbers look wrong even though users didn't change."},{term:"seasonality",meaning:"Patterns that repeat with the calendar, such as fewer students using a study app in summer."},{term:"competition",meaning:"Rival products winning users or attention away from yours."},{term:"instrumentation",meaning:"The recording code inside an app or on a server that writes down events such as 'app opened'."},{term:"logging",meaning:"Recording events automatically as they happen; another word for what instrumentation does."},{term:"server",meaning:"One of the company's own computers that the app talks to over the internet, for example to check logins."},{term:"data pipeline",meaning:"The chain of automatic jobs that moves recorded events into the tables dashboards read."},{term:"partial day",meaning:"A day whose data didn't finish arriving, so it looks falsely low."},{term:"bot filter",meaning:"The rule that removes automated fake users (bots) from metrics."},{term:"de-duplication",meaning:"Removing repeat counts so each person is counted only once."},{term:"daylight saving time",meaning:"Moving clocks forward or back an hour for part of the year, which can shift events into a different day."},{term:"second source",meaning:"An independent way of measuring the same thing, such as server login records versus app events."},{term:"localise",meaning:"To find which group of users a change lives in."},{term:"segment",meaning:"A subgroup of users, such as one platform, one country or one app version."},{term:"dimension",meaning:"A way of splitting users into segments, such as by country or by platform."},{term:"platform",meaning:"The kind of device or system people use the product on: iOS (iPhone), Android or the web."},{term:"operating system",meaning:"The phone or computer's own core software, such as iOS or Android, which apps run on top of."},{term:"app version",meaning:"Which release of the app a user is running, such as 14.1 or 14.2."},{term:"tenure",meaning:"How long someone has been a user; often simplified to new versus existing."},{term:"acquisition channel",meaning:"Where a user came from, such as an advert, a search engine or a friend."},{term:"absolute contribution",meaning:"How many users a segment lost, as opposed to its percentage change; used to rank segments."},{term:"concentrated",meaning:"A drop is concentrated when one segment carries most of it while the others stay roughly flat."},{term:"uniform",meaning:"A drop is uniform when every segment falls by about the same percentage."},{term:"ratio metric",meaning:"A metric that is one number divided by another, such as sessions per user or conversion rate."},{term:"rate change",meaning:"A metric moving because users within a segment behave differently."},{term:"mix shift",meaning:"A metric moving because the share of users from each segment changed, while each segment behaves the same."},{term:"composition",meaning:"What share of users comes from each segment, such as 10 percent new and 90 percent existing."},{term:"session",meaning:"One visit to a product, from opening it to leaving."},{term:"sessions per DAU",meaning:"The average number of visits per daily active user: total sessions divided by DAU."},{term:"share",meaning:"The fraction of all users who belong to a segment, such as 3 million new out of 12 million, or 25 percent."},{term:"weighted average",meaning:"An average where each group counts in proportion to its size."},{term:"Simpson's paradox",meaning:"When every segment improves but the total gets worse (or the reverse), because the mix shifted toward a weaker segment."},{term:"internal cause",meaning:"Something the company itself did that could move a metric, such as a release, experiment, outage or price change."},{term:"external cause",meaning:"Something outside the company that could move a metric, such as a holiday, the news, a competitor or a phone software update."},{term:"deploy",meaning:"To send new software out to the live website or the company's servers."},{term:"feature flag",meaning:"An on/off switch that turns a feature on for some users without releasing a new version."},{term:"experiment",meaning:"A test where some users get a new version and others don't, so the two groups can be compared."},{term:"incident log",meaning:"The record of everything that broke and when, kept by the engineering team."},{term:"operating system update",meaning:"A new version of a phone's core software released by its maker, such as Apple or Google."},{term:"testable",meaning:"Able to be proved wrong by some specific piece of evidence you could look at."},{term:"confidence level",meaning:"How sure you are of a conclusion, said plainly as high, medium or low."},{term:"row count",meaning:"How many records arrived in a batch of data; a normal count means delivery wasn't cut short."},{term:"bug",meaning:"A mistake in code that makes it do the wrong thing."},{term:"share of drop",meaning:"A segment's change divided by the total change: how much of the overall drop that segment explains."},{term:"reconciliation",meaning:"Checking that the pieces add back up to the total, such as segment changes summing to the overall change."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"A popular programming language that reads almost like English; widely used for data work."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"list",meaning:"Items kept in order inside square brackets, like [1, 2, 3]."},{term:"tuple",meaning:'A small fixed bundle of values in round brackets, like ("web", 1000, 990).'},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a list."},{term:"sorted",meaning:"A Python tool that returns items in order, smallest first; tuples are ordered by their first item."},{term:"staged rollout",meaning:"Releasing a new version to a fraction of users or countries first, to catch problems before everyone gets it."},{term:"comparison group",meaning:"Similar users who weren't exposed to a suspected cause, used to check whether that cause explains a change."},{term:"crash logs",meaning:"Automatic reports an app sends when it breaks, saying where and why."},{term:"error codes",meaning:"Short labels a system gives for what went wrong, such as 'wrong password' or 'server unreachable'."}]};export{e as default};
