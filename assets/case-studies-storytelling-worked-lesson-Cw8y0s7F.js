const e={id:"case-studies-storytelling-worked-lesson",unitId:"case-studies-storytelling",order:1,title:"Turn analysis into a decision",summary:"Analysis only matters if it helps someone decide something, so start by identifying the audience and the decision. This lesson shows how to decompose a metric before proposing causes, present magnitude, comparison and the strongest evidence, and name what is uncertain with one action that would resolve it. Two annotated examples work an orders drop with flat visits and an observational notifications finding presented without overclaiming.",keyPoints:["Identify the audience and the decision before presenting numbers; different audiences need different detail, and analysis nobody acts on is wasted.","Framing around the decision keeps the analysis from becoming a tour of everything you found and tells you which evidence and caveats matter.","Decompose orders into eligible visits x checkout start rate x completion rate to locate a change before proposing causes; flat visits point to conversion or completion.","Present the magnitude, the comparison period and the strongest evidence, and offer an alternative explanation such as a tracking change with the check that settles it.","For observational findings, separate what the data shows from what you infer, name confounders such as motivated users opting in, and propose an experiment or matched comparison.","End with what remains uncertain and one concrete action, with an owner and a time, that would resolve it."],body:"",resources:[],video:{youtubeId:"r5_34YnCmMY",title:"Telling Stories with Data in 3 Steps (Quick Study)",channel:"Harvard Business Review"},check:[{q:"Orders are down 10 percent while visits are flat. Give the first two sentences of your update to the product lead and explain why you decomposed before explaining.",rubric:["Restate the decision the lead needs to make and the magnitude versus the comparison period","Decompose orders into eligible visits x conversion x completed checkouts to locate the change","Flat visits point to conversion or checkout completion, so name the next breakdown","Offer one plausible alternative explanation such as a tracking change"]},{q:"Your finding is observational: users who enabled notifications retain better. How do you present it without overclaiming, and what do you propose next?",rubric:["Separate what the data shows from what you infer","Name plausible confounders such as motivated users being more likely to enable notifications","Propose an experiment or a matched comparison to test causality","State what remains uncertain and one action that would resolve it"]},{q:"Why does the lesson insist on identifying the audience and the decision before presenting any numbers?",rubric:["Different audiences need different levels of detail and different actions","Framing around the decision keeps the analysis from becoming a tour of everything you found","It determines which evidence is strongest and which caveats matter","Analysis nobody acts on is wasted"]}],bites:[{emoji:"🗺️",title:"Two days of analysis, zero decisions",body:`You spent two days on an **analysis** (digging through data to answer a question). You found ten interesting things and made fifteen charts. You walk into the meeting and start at the beginning:

> *"So first I pulled the data, and I noticed..."*

Five minutes later the **product lead** (the person in charge of what a product team works on) interrupts: *"Sorry, what should I do?"* You haven't said. The meeting ends with "send me the slides", and nothing happens. 😶

**Analysis nobody acts on is wasted.** The job isn't to *find things*; it's to help someone make a **decision**: a choice they have to make, like "where should my team look first?" or "should we launch this?".

Think of a **satnav** 🧭. It doesn't narrate every road it considered. It says *"turn left in 200 metres"*, and if you want, you can look at the map to see why. A good analyst works the same way: know who's driving and where they're going, give them the next turn, and keep the map ready.

**In this lesson you'll learn to:**
- identify the audience and the decision *first*,
- break a number into parts before guessing causes,
- present how big a change is, compared with what, and the strongest evidence,
- say what's uncertain and the one action that would settle it,
- present "these two things go together" findings honestly, without overclaiming.

You'll finish with full sample updates you can copy. These are exactly the skills a **case interview** tests (a round where you're given a business situation, often with data, and asked to reason your way to a recommendation out loud), so this is your foundation for those too. 🎯`,words:["analysis","product lead","decision","case interview"],quiz:{q:"What is the main job of an analysis, according to this lesson?",options:["To help someone make a decision","To find as many interesting patterns as possible","To produce detailed charts"],answer:0,why:"Findings and charts are only useful if they change what someone does. An analysis that supports no decision, however clever, ends with 'send me the slides' and nothing happening."}},{emoji:"🧭",title:"Step 1: who is it for, and what will they decide?",explain:{what:"Step 1 is naming your audience and the decision they have to make before looking at any data.",how:"Ask who will read the update and what choice it should help them make, then restate it back: 'you need to decide where to send the team first'.",why:"The same finding needs a different update for a product lead, an executive and an engineer, and the restated decision becomes your filter for what to include."},body:`Before you open any data, answer two questions: **who is this for, and what will they decide?**

- Your **audience** is who will read or hear your update.
- Your **stakeholder** is the person who asked or will act on the answer (often the same person).

Take one question, *"why did orders fall?"*, asked by three different people:

| audience | the decision they face | what they need from you |
|---|---|---|
| **product lead** | where to point the team first: checkout engineers, the payments partner, or marketing | a direction today, detail on request |
| **executive** (a senior leader responsible for a whole business area) | is money at risk, and is someone on it? | impact in money or orders, who owns it, when we'll know more |
| **engineer** (the person who builds and fixes the product) | exactly what to fix | which step, which device, which error, since when |

Same data, three very different updates. 🎭 The executive doesn't want error codes; the engineer can't act without them.

So step 1 sounds like this, said back to the person who asked:
> *"Let me restate: you need to decide where to send the team first, and you'd like a direction today. Is that right?"*

Restating the decision does two things. It checks you've understood the real question (maybe they actually need to decide whether to warn customers!). And it gives you a filter for everything that follows: every number you present should help with *that* decision. 🔍`,words:["audience","stakeholder","executive","engineer"],quiz:{q:"An executive asks why orders fell. Which update fits them best?",options:["A table of error codes by app version",`"Orders are down 10 percent because of a card-payment problem; the payments team is on it and we'll know the cause today."`,"A walkthrough of how you cleaned the data"],answer:1,why:"Executives need impact, cause if known, owner and timing. Error codes suit the engineer who will fix the problem, and the cleaning steps suit nobody in a first update."}},{emoji:"🎯",title:"Why the decision comes first",explain:{what:"The four reasons to identify the audience and decision before presenting numbers.",how:"Different audiences need different detail; the decision stops the update becoming a tour of findings; it tells you which evidence and caveats matter; and unused analysis is wasted.",why:"It turns 'here's everything I found' into 'here's what you should do and why', which is the only kind of update that leads to action."},body:`Interviewers often ask straight out: *"Why identify the audience and the decision before presenting any numbers?"* Four reasons:

**1. Different audiences need different levels of detail and different actions.** The executive wants "is revenue at risk, is someone on it"; the engineer wants the exact step, device and error. One update can't serve both well.

**2. Framing around the decision keeps the analysis from becoming a tour of everything you found.** 🚌 Ten interesting facts with no decision attached are noise. One fact that changes what someone does is the job. Without a decision to aim at, you'll be tempted to show every chart you made, because each one cost you effort.

**3. It decides which evidence is strongest and which caveats matter.** A **caveat** is a warning about what might make your conclusion less certain. Say the decision is "escalate to the payments partner or not". Then the strongest evidence is anything that isolates payments. A caveat about mobile app tracking only matters if it could change *that* choice. The decision is your filter for both.

**4. Analysis nobody acts on is wasted.** If you can't say what decision your work supports, you're not finished.

A quick test before any meeting: finish this sentence.

\`\`\`text
"This update helps [WHO] decide [WHAT], and my answer is [WHAT TO DO]."
\`\`\`

If you can't fill the three blanks, you're not ready to present, however many charts you have. 📋`,words:["caveat"],quiz:{q:"You have ten interesting findings, but only two affect whether the product lead should escalate to the payments partner. What should you present first?",options:["All ten, in the order you found them","The most surprising one, whatever it's about","The two that bear on the escalation decision, with the rest available if asked"],answer:2,why:"Framing around the decision means leading with what changes the choice. The other eight can sit in an appendix; presenting them all turns the update into a tour."}},{emoji:"🧩",title:"Step 2: decompose before you explain",explain:{what:"Decomposition means writing a metric as parts that multiply or add up to it, such as orders = eligible visits × checkout start rate × completion rate.",how:"Compute each part before and after; because they multiply, the part that fell by the same percentage as the total is where the change lives, and that picks the next breakdown.",why:"It locates the change before you propose causes, so you don't send a team to fix the homepage when the problem is in checkout."},body:`When a number moves, the temptation is to jump to a cause: *"the new homepage must be confusing!"* That's a **hypothesis**: a specific, testable explanation. Hypotheses are fine, but not yet. First, **break the number into parts and see which part moved.**

That's **decomposition**: writing a number as a product (or sum) of parts. For an online shop:

\`\`\`text
orders = eligible visits x checkout start rate x checkout completion rate
\`\`\`

Some words:
- An **eligible visit** is a visit that could plausibly lead to an order; here, one that viewed at least one product page.
- **Checkout** is the set of pages where you pay and confirm an order.
- A **conversion rate** is the share of people at one step who reach a later step. Two of them here:
  - **checkout start rate**: the share of eligible visits that start checkout;
  - **checkout completion rate**: the share of started checkouts that finish with an order.

Check the equation with small numbers: 1,000 visits × 10% start checkout × 80% complete = 1,000 × 0.10 × 0.80 = **80 orders**. ✅

**Why multiplication helps:** a 10 percent fall in orders *must* come from a 10 percent fall in one part, or smaller falls in several. So:

| what you see | where the problem must be |
|---|---|
| visits down 10%, rates flat | traffic: split visits by source next |
| visits flat | conversion to checkout, or checkout completion: split those next |

If visits are flat, the homepage theory is probably wrong already, since the homepage brings people *in*. Decomposition **locates** the change before you propose causes, and tells you **which breakdown to run next**. 🔦`,words:["hypothesis","metric","decomposition","eligible visit","checkout","conversion rate","checkout start rate","completion rate"],quiz:{q:"Orders fell 15 percent. Eligible visits fell 15 percent; both rates are flat. What's your next breakdown?",options:["Visits by traffic source and country","Checkout completion by payment method","Nothing: the drop is explained"],answer:0,why:"Since the rates didn't move, the whole drop is in visits. The next question is where the missing visitors would have come from: split visits by traffic source (search, ads, social) and country."}},{emoji:"📏",title:"Step 3: how big, compared with what, and the best evidence",explain:{what:"A complete finding states its magnitude, its comparison period (and whether the change is unusual), and the strongest evidence.",how:"Say the change in percent and absolute terms, name the baseline (such as week over week) and the normal range, then give the one fact that best locates the change.",why:"Each piece answers a question the listener would otherwise ask: is that a lot, compared with when, and how do you know?"},body:`Every finding needs three things:

1. **Magnitude**: how big the change is, in absolute numbers *and* percent.
2. **Comparison**: compared with what period (the **comparison period**, or **baseline**), and whether that's unusual.
3. **The strongest evidence**: the single fact that most supports where the change lives.

Watch a weak finding become a strong one:

\`\`\`text
weak:    "Orders fell."
better:  "Orders fell 10 percent."
strong:  "Orders fell 10 percent week over week, from 20,000 to 18,000,
          well outside the usual plus or minus 2 percent,
          and all of the drop is in checkout completion."
\`\`\`

What each piece adds:
- **"10 percent... from 20,000 to 18,000"**: both the percentage (how worried to be) and the absolute number (2,000 orders, which someone can turn into money).
- **"week over week"**: the comparison. *Week over week* means this week compared with last week. Without a comparison, "18,000 orders" means nothing: is that high? low?
- **"well outside the usual plus or minus 2 percent"**: tells the listener this isn't normal wobble. Weekly numbers always jiggle a little; a change is only news if it's bigger than the usual jiggle.
- **"all of the drop is in checkout completion"**: the strongest evidence, straight from the decomposition.

Why insist on all three? Because each one answers a question the listener will otherwise ask, out loud or silently: *"Is that a lot?" "Compared with when?" "How do you know?"* Answer them before they're asked. 💡`,words:["magnitude","comparison period","week over week","strongest evidence"],quiz:{q:"Which is the strongest way to state the finding?",options:['"Orders were 18,000 this week."','"Orders fell a lot recently."','"Orders fell 10 percent week over week (20,000 to 18,000), far outside the usual ±2 percent, all in checkout completion."'],answer:2,why:"It gives magnitude (percent and absolute), the comparison period and normal range, and the strongest evidence of where the drop lives. The others leave the listener asking 'is that a lot?' and 'where?'"}},{emoji:"❔",title:"Step 4: what's uncertain, and the one action that settles it",explain:{what:"Step 4 is stating what you don't yet know and one action, with an owner and a time, that would resolve it.",how:"Name the specific doubt (such as a tracking change), the check that settles it (such as orders from the payment system), who does it and by when.",why:"Honest, specific uncertainty with a plan makes you more credible and stops teams chasing a problem that might be a measurement glitch."},body:`You'll rarely be certain. That's fine. Pretending to be certain is not. So say:

1. **What you don't know yet**, in one or two *specific* sentences.
2. **One action** that would resolve it, with an **owner** (who does it) and a **time** (by when).

Example:
> *"I haven't ruled out a tracking change; the finance team's order count from the payment system will confirm or rule it out by noon."*

That needs a word: **tracking** (or **instrumentation**) is the code inside a website or app that records events like "order placed". If a new release moves or breaks that code, a metric can drop **when reality didn't**: customers kept ordering; we just stopped writing it down. 📝

Notice the shape of a good uncertainty sentence:

| part | in the example |
|---|---|
| what's uncertain, specifically | "a tracking change" (not "there may be some issues") |
| the action | "the order count from the payment system" |
| owner | "the finance team" |
| time | "by noon" |

Why only *one* action? Because a list of five possible checks leaves the listener with homework; one named action, with an owner and a time, gets done. ✅

And why mention uncertainty at all? Because if you present the payment problem as certain and it turns out to be a tracking glitch, you've sent a whole team chasing a ghost, and your next update will be believed a little less. Naming the doubt, *and* how it'll be settled, makes you more credible, not less.`,words:["owner","tracking","instrumentation"],quiz:{q:"Which uncertainty statement is most useful?",options:['"There might be some data issues."',`"I'm not sure about anything yet."`,`"I haven't ruled out a tracking change; finance will compare with payment-system orders by noon."`],answer:2,why:"It names the specific doubt (a tracking change), the action that resolves it (a second source), who does it (finance) and when (noon). Vague doubts give the listener nothing to act on."}},{emoji:"🍦",title:"Step 5: correlation is not causation",explain:{what:"An observational finding is a pattern in existing data; it shows correlation (things moving together), not necessarily causation. A confounder is a third factor that drives both.",how:"Ask what else could make both things rise together (sunshine for ice cream and sunburn; loyalty for app use and spending), then present the finding in three layers: what the data shows, what you infer, what could make you wrong.",why:"Acting on a correlation as if it were a cause (pushing everyone to the app) can waste money and change nothing, because the real driver was the confounder."},body:`Many findings come from data that already exists, rather than from a test you designed. That's an **observational finding**: a pattern seen in existing data, without anyone being randomly assigned to groups.

Observational findings show a **correlation**: two things moving together. They don't necessarily show **causation**: one thing *making* the other happen.

The classic example: ice cream sales and sunburn rise together. 🍦☀️ Does ice cream burn you? Of course not. **Sunshine** drives both: sunny days mean more ice cream *and* more sunburn.

Sunshine here is a **confounder**: a third factor that drives both things you're comparing, creating a misleading correlation.

\`\`\`text
          sunshine (confounder)
          /                \\
   ice cream sales      sunburn
          \\_ _ _ _ _ _ _ /
        correlated, but no arrow between them
\`\`\`

Business data is full of confounders:
- *"Customers who use our app spend twice as much!"* Maybe loyal, high-spending customers are just the ones who bother to download the app.
- *"Users who join our community forum stay longer!"* Maybe keen users are the ones who join forums.

In both cases, the "obvious" action (push everyone to the app; force everyone into the forum) might do almost nothing, because the thing you'd change isn't the real cause. 💸

So when you present an observational finding, use **three labelled layers**:
1. **What the data shows**: the pattern, with numbers.
2. **What I infer**: the explanation you believe, and how confident you are.
3. **What could make the inference wrong**: the plausible confounders.

Keeping the layers separate is what "not overclaiming" means.`,words:["observational finding","correlation","causation","confounder"],quiz:{q:"Students who attend optional revision sessions get higher grades. Which is a plausible confounder?",options:["Motivation: keen students are both more likely to attend and more likely to study hard anyway","The colour of the revision room","The time of year exams happen"],answer:0,why:"Motivation could drive both attending and doing well, so some or all of the grade gap might not be caused by the sessions. Room colour and exam timing don't plausibly drive both."}},{emoji:"🎲",title:"Testing causation: experiments and matched comparisons",explain:{what:"An experiment (A/B test) randomly assigns users to versions; a matched comparison compares groups made similar on likely confounders.",how:"Random assignment spreads every confounder evenly by chance; matching balances only the confounders you choose and can measure, such as earlier spending or day-one activity.",why:"They're the two ways to test whether a correlation is causal. Experiments can claim causation; matched comparisons get closer but carry caveats about confounders you didn't measure."},body:`Once you've named the confounders, propose a way to **test causality**. Two tools:

**1. An experiment (A/B test).** You **randomly assign** users to versions: say half get version A, half get version B. Because who lands in which group is decided by chance (like a coin flip), confounders like motivation **balance out**: each group gets about the same mix of keen and casual users. So if the groups end up different, the version caused it. 🎲

\`\`\`text
10,000 new users, coin flip each:
  group A (5,000): about 30% keen, 70% casual
  group B (5,000): about 30% keen, 70% casual    <- same mix, by chance
any difference in results -> caused by A vs B
\`\`\`

This is the best design there is: the one that lets you claim causation.

**2. A matched comparison.** Sometimes you can't run an experiment (too slow, too costly, or unfair to withhold something). Then compare groups that you've *made similar* on the likely confounders. For example: compare app users and web users who **spent the same amount before** the app existed. If the app users still spend more afterwards, the app probably helps; if the gap vanishes, it was loyalty all along.

A matched comparison gets **closer** to a fair comparison, but it can only balance the confounders you thought of and measured. An experiment balances even the ones you didn't think of. ⚖️

| tool | balances confounders you measured | ...and ones you didn't | claim causation? |
|---|---|---|---|
| raw comparison | no | no | no |
| matched comparison | yes | no | "probably", with caveats |
| experiment | yes | yes | yes |`,words:["experiment","A/B test","randomly assign","matched comparison"],quiz:{q:"Why does random assignment let an experiment claim causation?",options:["Because random groups are always larger","Because chance spreads confounders like motivation evenly across groups, so the only systematic difference is the version","Because it removes all noise from the data"],answer:1,why:"A coin flip doesn't care how keen a user is, so each group ends up with a similar mix. Any big difference in results then comes from the version, not from who was in each group. Random groups still have some noise, which is why sample size matters."}},{emoji:"🛒",title:"Example A: orders down, visits flat",explain:{what:"The first worked example: orders fell 10 percent with visits flat, decomposed into visits, checkout start rate and completion rate.",how:"Compute each part for both weeks: visits 300,000 both weeks, start rate 8.0 percent both weeks, completion 83.3 to 75.0 percent, a 10 percent fall that matches orders exactly.",why:"Locating the drop in completion rules out homepage, marketing and pricing explanations at once, and names the next breakdown: payment method, device and app version."},body:`**The situation:** the product lead messages: *"Orders down 10 percent this week, visits look normal. What's going on?"*

**Restate the decision.** The lead needs to decide **where to send the team first**. Audience: the product lead, who wants a direction today, with detail available on request.

**Decompose.** Fill in the equation for both weeks:

| part | last week | this week | change |
|---|---|---|---|
| eligible visits | 300,000 | 300,000 | 0% |
| checkout starts | 24,000 | 24,000 | |
| checkout start rate | 24,000 ÷ 300,000 = 8.0% | 8.0% | 0% |
| orders | 20,000 | 18,000 | −10% |
| completion rate | 20,000 ÷ 24,000 = 83.3% | 18,000 ÷ 24,000 = 75.0% | −10% |

Check the equation reproduces the orders: 300,000 × 0.08 × 0.833 = 24,000 × 0.833 = **20,000** ✅; and 24,000 × 0.75 = **18,000** ✅.

The completion rate's change: 75.0 ÷ 83.3 = 0.90, a **10 percent fall**, exactly matching orders.

👉 *Commentary:* visits and checkout starts are flat; **the entire drop is in completion**. People are arriving, browsing and starting checkout as usual, and then failing (or giving up) at the payment stage.

That immediately rules out a whole family of explanations: the homepage, marketing, search ranking, product prices putting people off. All of those would show up *before* checkout starts. 🙅

And it tells you the next breakdown: **completion by payment method, device and app version**. Something is going wrong between "start checkout" and "order placed", and those three splits are the fastest way to find out where.`,quiz:{q:"Visits and checkout starts are flat; completion fell from 83% to 75%. Which explanation is now LEAST likely?",options:["A problem with card payments","A bug on the final checkout page","A confusing new homepage"],answer:2,why:"The homepage affects whether people arrive and browse, which would show in visits or checkout starts. Both are flat, so the problem is inside checkout: payments or the checkout pages themselves."}},{emoji:"🐍",title:"Checking the decomposition in code",explain:{what:"Python code that splits orders into their three parts, computes each part's week-on-week ratio, and multiplies the ratios back together.",how:"A function turns raw counts into a visit count and two rates; a for loop divides this week by last week for each part and multiplies the ratios into a running product.",why:"It shows exactly which part moved (completion, 0.900), and because the product of the ratios must match the change in orders, it proves the decomposition is complete."},body:`**Code** (instructions for a computer) in **Python** (a programming language that reads almost like English) can do the same check for any number of parts:

\`\`\`python
last_week = {"eligible_visits": 300_000, "checkout_starts": 24_000, "orders": 20_000}
this_week = {"eligible_visits": 300_000, "checkout_starts": 24_000, "orders": 18_000}

def factors(week):
    return {
        "eligible visits": week["eligible_visits"],
        "checkout start rate": week["checkout_starts"] / week["eligible_visits"],
        "completion rate": week["orders"] / week["checkout_starts"],
    }

before, after = factors(last_week), factors(this_week)
product = 1.0
for name in before:
    ratio = after[name] / before[name]
    product *= ratio
    print(f"{name:20} x{ratio:.3f}  ({ratio - 1:+.1%})")
print(f"{'orders':20} x{product:.3f}  ({product - 1:+.1%})")
\`\`\`

Output (I ran it):

\`\`\`text
eligible visits      x1.000  (+0.0%)
checkout start rate  x1.000  (+0.0%)
completion rate      x0.900  (-10.0%)
orders               x0.900  (-10.0%)
\`\`\`

Block by block:
- \`last_week\` and \`this_week\` are **variables** (named jars) each holding a **dictionary**: a set of *name: value* pairs, like \`"orders": 20_000\`. (\`20_000\` is 20,000 written readably.)
- \`def factors(week):\` creates a **function**, a named reusable recipe. Given one week's counts, it gives back (\`return\`) the three parts: the visit count and two rates (\`/\` means divide).
- The **for loop** repeats its indented lines once per part. For each, it divides this week's value by last week's: a **ratio** of 1.000 means no change, 0.900 means a 10 percent fall.
- \`product *= ratio\` means "multiply product by ratio and keep the result". After the loop, \`product\` is all three ratios multiplied together.
- \`print(f"...")\` shows each line; the codes after \`:\` format the numbers (\`:+.1%\` shows a signed percentage).

**Why multiply the ratios?** Because orders *equal* the product of the parts, the product of the ratios must equal the change in orders: 1.000 × 1.000 × 0.900 = **0.900**. If it didn't, the decomposition would be missing a piece. It's a built-in completeness check. ✅`,words:["code","Python","variable","dictionary","function","for loop","ratio","print"],quiz:{q:"If visits had a ratio of 0.95, start rate 1.00 and completion 0.95, what would the orders ratio be?",options:["0.90","0.9025, about a 10 percent fall","1.90"],answer:1,why:"Multiply the ratios: 0.95 × 1.00 × 0.95 = 0.9025, so orders fell about 9.75 percent. Adding them (1.90) is the wrong operation; the parts multiply, so their ratios multiply too."}},{emoji:"💳",title:"Next breakdown: payment method",explain:{what:"Segmenting checkout completion by payment method to see where the lost orders are concentrated.",how:"Compute completion rates for card and digital wallet in both weeks, then each method's share of the lost orders: card lost 1,980 of 2,000, which is 99 percent.",why:"Concentrating the drop in one segment turns 'checkout is broken' into a lead a specific team can chase: card payments."},body:`The decomposition says the drop lives in checkout completion. Now **segment** it. **Segmentation** means splitting users or events into groups (by device, country, payment method) to see where a change is concentrated.

Completion by **payment method** (how the customer pays):
- **card**: a debit or credit card;
- **digital wallet**: a payment app on the phone that stores your card details for you.

| payment method | starts | completed last week | completed this week | completion change |
|---|---|---|---|---|
| card | 18,000 | 15,300 (85.0%) | 13,320 (74.0%) | −1,980 |
| digital wallet | 6,000 | 4,700 (78.3%) | 4,680 (78.0%) | −20 |
| **total** | **24,000** | **20,000** | **18,000** | **−2,000** |

Check the percentages by hand: 15,300 ÷ 18,000 = 0.85, and 13,320 ÷ 18,000 = 0.74. Wallet: 4,700 ÷ 6,000 = 0.783 and 4,680 ÷ 6,000 = 0.78. And the pieces add up: −1,980 − 20 = −2,000 ✅.

Now the key number:

\`\`\`text
share of lost orders from card payments = 1,980 / 2,000 = 0.99 = 99 percent
\`\`\`

👉 *Commentary:* **card payments account for 99 percent of the lost orders.** Wallet payments are basically unchanged (78.3 to 78.0 percent, a wobble). That's a strong lead to a **payment-side problem**: something about processing cards.

Notice how much narrower the search is now:

\`\`\`text
orders down 10%
  -> all in checkout completion        (decomposition)
     -> 99% in card payments           (segmentation)
        -> payments team, card processing
\`\`\`

Each step cut the haystack. 🌾 But before telling anyone "it's a card-payment problem", there's one more thing to rule out.`,words:["segmentation","payment method","digital wallet"],quiz:{q:"If card completions had fallen by 1,000 and wallet completions by 1,000, what would you conclude?",options:["It's a card problem","It's a wallet problem","The drop is spread across both, so look for something common to checkout, not one payment method"],answer:2,why:"An even split points away from either payment method and toward something both share, such as the checkout page itself, a device, or an app version. Only a lopsided split singles out one method."}},{emoji:"🕵️",title:"The alternative explanation: is it tracking?",explain:{what:"An alternative explanation is a different story that fits the same data; here, a tracking change that stopped recording some card orders.",how:"Ask what else could produce the same picture, then name a second, independent source (the payment provider's charge count) whose answer would tell the two stories apart.",why:"A real payment failure and a tracking glitch look identical on the dashboard but need different teams and urgency. Offering the alternative and its check prevents sending the wrong team."},body:`Before you announce "card payments are failing", offer **one plausible alternative explanation** and the check that settles it.

The strongest alternative here is a **tracking change**: a change in the code that records "order placed". 📝

\`\`\`text
REAL PROBLEM                          TRACKING PROBLEM
customer pays by card                 customer pays by card
payment FAILS                         payment SUCCEEDS
no order                              order exists, but the
                                      "order placed" event isn't recorded
dashboard: card orders down           dashboard: card orders down
\`\`\`

Both stories produce *exactly the same picture* on the dashboard. If a recent release moved the "order placed" event so that some card orders aren't logged, orders would "fall" with no customer affected at all.

How do you tell them apart? A **second source**: an independent record of the same thing. Here, the **payment provider** (the outside company that actually handles card payments) keeps its own count of successful card charges.

| what the payment provider's count shows | conclusion |
|---|---|
| card charges **also** fell about 11 percent | real problem: customers really couldn't pay |
| card charges **flat** | tracking problem: customers paid, we just didn't record it |

Why bother, when the payment story looks so convincing? Because the two need **completely different fixes and teams**. A real payment failure means the payments team and the provider, urgently, plus lost revenue. A tracking problem means the analytics engineers, and no revenue lost at all. Sending the wrong team wastes a day and leaves the real issue unfixed. 🔧`,words:["alternative explanation","tracking change","second source","payment provider"],quiz:{q:"The payment provider says successful card charges were flat this week. What does that mean?",options:["Customers paid normally; our recording of 'order placed' probably broke","Customers really couldn't pay by card","Wallet payments are the problem"],answer:0,why:"An independent source shows charges went through as usual, so real orders didn't fall. The drop is in our recording: a tracking change. Revenue is fine; the fix belongs to whoever owns the event logging."}},{emoji:"✉️",title:"The update for the product lead",explain:{what:"A three-sentence update for the product lead: the finding with magnitude, comparison and location; the recommended direction; the uncertainty with one resolving action.",how:"Sentence one gives the decomposition and segmentation results with numbers; sentence two answers the decision; sentence three names the tracking doubt, the check, who does it and by when.",why:"It gives the lead everything needed to act in the order they need it, without a tour of the analysis, and stays honest about the one thing that could change the answer."},body:`Here's the update, three sentences long:

> **(1)** "Orders fell 10 percent week over week (20,000 to 18,000) while visits and checkout starts were flat, so the whole drop is in checkout completion, specifically card payments: card completion fell from 85 to 74 percent, while wallet payments were unchanged. **(2)** I'd point the payments team at this first. **(3)** One thing I haven't ruled out is a tracking change on the order event; I've asked finance for the card-charge count from the payment provider, which will confirm whether real orders fell, and I'll update you by noon."

Why each sentence works:

| sentence | what it does | pieces from this lesson |
|---|---|---|
| 1 | says **how big**, **compared with what**, and **where** | magnitude (10%, 20,000 to 18,000), comparison (week over week), decomposition result (completion), segmentation (cards), strongest evidence (85 to 74%) |
| 2 | answers **the decision** | where to send the team |
| 3 | names **what's uncertain** and **one action** that resolves it | tracking change; finance; payment-provider count; by noon |

Notice what's **missing**: no "first I pulled the data", no list of the fifteen charts, no detour through things that didn't matter. The working-out is available if asked; the update is the destination. 🧭

Notice also the order. The lead could stop reading after sentence two and still act correctly. That's deliberate: **put the most decision-relevant information first**, so even a busy reader who skims gets it.

Test yourself against the satnav: does this say "turn left in 200 metres"? Yes: *"point the payments team at card completion."* And is the map ready? Yes: the tables are one click away.`,quiz:{q:`Why does the update put "I'd point the payments team at this first" in sentence two rather than at the end?`,options:["Because it's shorter","Because caveats must always come last","Because the decision is the point; a busy reader who stops early should still know what to do"],answer:2,why:"Putting the decision-relevant line early means even a skimming reader gets the action. The uncertainty still matters, so it follows straight after, with its own owner and time."}},{emoji:"👔",title:"Same finding, three audiences",explain:{what:"Tailoring one finding into three updates: short impact-and-owner for an executive, direction for a product lead, full detail for an engineer.",how:"Keep the finding the same but change the length, the jargon and the focus to match each audience's decision: is someone on it, which team first, what exactly to fix.",why:"Too much detail loses the executive; too little leaves the engineer starting from scratch. Matching the update to the decision is what gets it acted on."},body:`The *finding* doesn't change. The *update* does.

**For the executive:**
> "Orders are down 10 percent this week because of a problem completing card payments. The payments team is investigating, and we expect to know the cause today. If it continues, it costs about 2,000 orders a week."

Shorter, no step names (nobody needs "checkout completion rate" at this level), focused on **impact** and **ownership**.

**For the product lead:** the three-sentence update from the last card: where to send the team, plus the uncertainty and its check.

**For the engineer:**
- the payment-method table,
- completion by **device** and **app version**,
- **timestamps** (exact dates and times) showing when card completion started falling.

Detail is useful here, because they'll act on it directly: *"it started at 14:05 on Tuesday, only on app version 6.3, only for one card network"* might point straight at the broken line of code. 🔧

| | executive | product lead | engineer |
|---|---|---|---|
| length | 3 short sentences | 3 sentences | tables and timelines |
| jargon | none | some | plenty |
| focus | impact, owner, when | where to focus | exactly what broke, when |
| the decision | "is someone on it?" | "which team first?" | "what do I fix?" |

Why tailor at all? Because the wrong level of detail fails in both directions: the executive drowns in error codes and stops listening; the engineer gets "a card-payment problem" and has to start the investigation all over again. 🎯`,words:["timestamp"],quiz:{q:"An engineer asks about the order drop. Which is most useful for them?",options:['"Orders are down; the payments team is on it."',"Completion by payment method, device and app version, with the exact time card completion started falling","A summary of revenue impact for the quarter"],answer:1,why:"The engineer has to find and fix the fault, so they need the exact step, segment and start time. The first option suits an executive, and quarterly revenue is a finance question."}},{emoji:"🔔",title:"Example B: do notifications cause retention?",explain:{what:"An observational finding: users who enabled notifications retain at 60 percent versus 35 percent, with a PM wanting to force the prompt on everyone.",how:"State what the data shows, then list plausible confounders that could drive both enabling notifications and retention: motivation, platform and device, and acquisition channel.",why:"Users chose to enable notifications, so the gap might be keenness, not notifications. Forcing the prompt on that basis could annoy users without improving retention."},body:`**The situation:** you notice something striking about **push notifications** (messages an app sends to your phone's lock screen):

\`\`\`text
users who enabled notifications in week 1:   60% 30-day retention
users who did not:                           35% 30-day retention
\`\`\`

(**30-day retention** is the share of new users still active 30 days after joining.)

A **PM** (product manager: the person who decides what the product does next) says: *"Great, let's force the **notification prompt** on everyone!"* (The notification prompt is the pop-up asking "Allow notifications?")

**What the data shows** is clear: 60 versus 35 percent. But this is an **observational finding**: nobody was randomly assigned. Users *chose* whether to enable notifications. So: what could make "notifications cause retention" wrong? Name the plausible confounders:

- **Motivation** 💪: keen users are more likely *both* to enable notifications *and* to come back. The notifications might not be causing anything; they might just be a sign of keenness.
- **Platform and device**: phone **operating systems** (the phone's core software, like iOS or Android) handle permission pop-ups differently, so the share who enable notifications differs by platform, and device type may also relate to retention.
- **Acquisition channel** (where users came from): users who arrived through a friend's referral might both enable notifications more *and* retain better, because a friend is already using the app.

Each confounder could produce the whole 25-point gap with **zero** effect from notifications. If that's true, forcing the prompt on everyone would annoy people and change nothing. 😬

How much of the gap is real? That's the next card.`,words:["push notification","30-day retention","PM","notification prompt","operating system","acquisition channel"],quiz:{q:'Which is the strongest confounder for "notification users retain better"?',options:["Users' motivation: keen users both enable notifications and return more","The colour of the notification icon","The number of employees at the company"],answer:0,why:"Motivation plausibly drives both enabling notifications and coming back, so it could create the gap on its own. Icon colour and company size don't plausibly drive both behaviours."}},{emoji:"⚖️",title:"The matched comparison: how much is left?",explain:{what:"A matched comparison of notification and non-notification users who were equally active on day one.",how:"Restrict both groups to users with 3+ sessions on day one, recompute retention (62 versus 55 percent), and compare the gap with the raw one: 25 points shrank to 7.",why:"It shows most of the raw gap was motivation, turning an overclaim into an honest 'may help, but far less than it looks', while showing what's still uncertain."},body:`To get closer to a fair comparison, **match on the main confounder**. We can't measure motivation directly, but we can measure something that reflects it: how active people were on **day one**, before notifications could have made much difference.

Compare only users who were similarly engaged on day one, say **3 or more sessions** (visits) on their first day:

| group (3+ sessions on day 1) | 30-day retention |
|---|---|
| enabled notifications | 62% |
| did not enable | 55% |

Now compare the gaps, in **percentage points** (the plain difference between two percentages):

\`\`\`text
raw comparison:      60% - 35% = 25 points
matched comparison:  62% - 55% =  7 points
shrinkage:           25 - 7    = 18 points explained by day-one engagement
\`\`\`

👉 *Commentary:* the gap **shrank from 25 points to 7**. Most of the original gap (18 of 25 points, about 72 percent) was motivation: keen users enable notifications *and* come back. But **some may remain**: among equally keen users, those with notifications still retain 7 points better.

Is that 7 points real? Maybe, maybe not:
- it could be a genuine effect of notifications,
- or other confounders we didn't match on (platform, channel) could explain some of it,
- and day-one sessions are only a rough stand-in for motivation.

So the matched comparison changed the story from *"notifications are a retention miracle"* to *"notifications may help, but probably far less than the raw numbers suggest"*. That's a much more honest claim, and it saves the PM from building a whole plan on a 25-point effect that's mostly an illusion. 🪄

To settle what's left, you need the one design that balances every confounder at once: an experiment.`,words:["session","percentage point"],quiz:{q:"Raw gap: 30 points. After matching on prior engagement: 28 points. What does that suggest?",options:["Prior engagement explained very little; most of the gap remains (though other confounders could still exist)","Prior engagement explained most of the gap","The finding is proven causal"],answer:0,why:"Matching only shrank the gap by 2 points, so engagement wasn't the main driver here. That strengthens the case for a real effect, but matching can't rule out confounders you didn't measure, so it isn't proof."}},{emoji:"🗣️",title:"Presenting it without overclaiming",explain:{what:"An honest presentation of an observational finding: what the data shows, the confounder, the matched result, a cautious inference, and an experiment as the next action.",how:"State the raw gap, name motivation as the confounder, give the matched 7-point gap, say 'may help, but far less', and propose randomising the prompt and measuring the whole groups.",why:"Separating what the data shows from what you infer, and testing causality before acting, stops a team from rebuilding the product around an effect that's mostly an illusion."},body:`Here's the update:

> "Users who enable notifications retain far better, 60 versus 35 percent at 30 days, but much of that is because engaged users are more likely to turn them on: among users equally active on day one, the gap shrinks to 7 points. So notifications may help, but probably far less than the raw numbers suggest. I recommend an experiment: randomly show half of new users an extra prompt explaining why notifications are useful, and measure 30-day retention for the whole group, not just those who opt in. That will tell us the real effect before we change the prompt for everyone."

Why it works:

| layer | in the update |
|---|---|
| **what the data shows** | 60 versus 35 percent at 30 days |
| **what could make the inference wrong** | engaged users are more likely to turn them on (the main confounder) |
| **matched comparison** | among equally active users, the gap is 7 points |
| **what I infer, honestly hedged** | "may help, but probably far less" |
| **what's uncertain + one action** | the true effect; an experiment, before changing the prompt for everyone |

**The clever detail:** the experiment randomises the **prompt**, not the notification setting itself. Why? You can't force users to **opt in** (choose to switch something on); people decide that themselves. If you compared only those who opted in, motivation would sneak right back in. 🕳️ So you compare **everyone who was shown the extra prompt** with **everyone who wasn't**, whatever they then chose. Since the coin flip decided who saw the prompt, the two groups have the same mix of keen and casual users, and any retention difference is caused by the prompt.

\`\`\`text
new users --coin flip--> shown extra prompt (half)   -> measure ALL of them
                      \\-> normal experience (half)   -> measure ALL of them
\`\`\`

That's how you go from "these go together" to "this causes that", honestly. ✅`,words:["opt in"],quiz:{q:"In the experiment, why measure retention for EVERYONE shown the extra prompt, not just those who enabled notifications?",options:["Because it's quicker","Because comparing only those who opted in lets motivation back in; comparing whole randomised groups keeps the comparison fair","Because notifications don't matter"],answer:1,why:"Who opts in is still the user's choice, and keen users opt in more. Comparing the full randomised groups (shown the prompt versus not) keeps the coin flip's balance, so the difference is caused by the prompt."}},{emoji:"🪤",title:"Traps that bury good analysis",body:`Each of these turns solid work into a meeting that goes nowhere:

1. **Narrating your steps.** *"First I pulled the data..."* *Why it happens:* it's the order you lived it in. *Fix:* start with the answer and the decision.
2. **Explaining before decomposing.** *Why:* a cause pops into your head first. *Result:* proposing causes before you know which part moved sends teams the wrong way (the homepage team, when it was cards). *Fix:* decompose, then explain.
3. **A number without a comparison.** *"Orders are 18,000"* means nothing. *Fix:* give last week and the normal range.
4. **One update for every audience.** *Why:* it's less work. *Fix:* executives need impact and ownership; engineers need detail.
5. **Presenting correlation as causation.** *Why:* the obvious story is tempting. *Fix:* name confounders, show a matched comparison if you can, and propose an experiment.
6. **Listing every caveat.** *Why:* it feels thorough and safe. *Result:* the important doubt is buried among trivial ones. *Fix:* give the one or two that could **change the decision**.
7. **No next step.** *Why:* you think the findings speak for themselves. They don't. *Fix:* end with one action, an owner and a time.
8. **Skipping the alternative explanation.** *Fix:* name the most plausible one (often a tracking change) and the check that settles it.`,quiz:{q:"Your update lists eight caveats. What's the better approach?",options:["Keep all eight to be thorough","Remove all caveats to sound confident","Give the one or two that could change the decision, and keep the rest for anyone who asks"],answer:2,why:"Caveats exist to protect the decision. Eight of equal weight bury the one that matters; none at all overclaims. Lead with those that could change what the listener should do."}},{emoji:"🎤",title:"How this sounds in a case interview",body:`In case interviews and **take-home debriefs** (meetings where you present an analysis you did beforehand), interviewers listen for three habits: you **restate the decision**, you **decompose before explaining**, and you **finish with an action**.

Given *"orders are down 10 percent while visits are flat"*, say:
> *"Let me restate: you need to know where to focus. Orders are visits times conversion times completion. Visits are flat, so I'd break down conversion and completion next, by payment method, device and app version. I'd also rule out a tracking change by checking orders from a second source."*

Given an observational finding, say *"this is a correlation"* **before they do**, name a confounder, and propose an experiment:
> *"That's a correlation: motivated users may be the ones who enable notifications. I'd match on day-one activity to see how much of the gap is left, and run an experiment on the prompt to measure the real effect."*

**Follow-ups to expect:**
- *"What if visits had fallen too?"* → Then split by traffic source first: search, ads, social, referral.
- *"How would you explain this to the CEO?"* → Impact, cause if known, owner, and when you'll know more. Three sentences.
- *"What if you can't run an experiment?"* → A matched comparison, or a **before-and-after with a control group** (compare the change in a group that got the new thing with the change in a similar group that didn't, over the same period), and state the uncertainty that remains.

Keep your answers short and ordered: decision, finding, evidence, uncertainty, action. The interviewer is imagining you in front of their leadership team; show them you'd make the meeting end with a decision, not "send me the slides". 🎯`,words:["take-home debrief","control group"],quiz:{q:`The interviewer says "Users who join our forum stay twice as long." What's the strongest first response?`,options:[`"That's a correlation; keen users may be the ones who join. I'd compare equally active users, then test with an experiment."`,'"Then we should push everyone to join the forum."','"Forums are outdated."'],answer:0,why:"Naming it as a correlation, offering the obvious confounder, and proposing a matched comparison then an experiment is exactly what interviewers listen for. Jumping to action overclaims."}},{emoji:"🏁",title:"Recap: from analysis to decision",body:`You now know how to make analysis matter:

- 🧭 **Identify the audience and the decision before presenting any numbers.** Different audiences need different detail, the decision keeps you from touring every finding, it picks your strongest evidence and caveats, and **analysis nobody acts on is wasted**.
- 🧩 **Decompose** the metric (eligible visits × checkout start rate × completion rate) to **locate the change before proposing causes**.
- 🔀 **Flat visits point to conversion or checkout completion**; name the next breakdown (payment method, device, app version).
- 📏 Present **magnitude, the comparison period and the strongest evidence**: "down 10 percent week over week, 20,000 to 18,000, all in card completion".
- 🕵️ Offer a plausible **alternative explanation**, such as a **tracking change**, and the **second source** that settles it.
- 🍦 For **observational findings**, separate **what the data shows** from **what you infer**, name **confounders** (motivated users opt in), and propose an **experiment** or **matched comparison**.
- ❔ State **what remains uncertain** and **one action**, with an owner and a time, that would resolve it.

Next up: the **✅ Check**. You'll write the first two sentences of an update, present an observational finding without overclaiming, and explain why the decision comes first. Go make your analysis count! 🎉`,quiz:{q:"Last one! Which opening is best for a VP?",options:['"I looked at March checkout data, cleaned duplicates, and built a funnel by device."','"March revenue was 6 percent below plan because mobile checkout completion fell from 80 to 72 percent after the 4 March release; the mobile team has a fix, and I recommend shipping it this week."','"There are many interesting patterns in the March data."'],answer:1,why:"It leads with impact and cause, gives the comparison (plan, 80 to 72 percent), and ends with a decision and next step. Narrating the steps or teasing 'interesting patterns' leaves the VP without anything to act on."}}],glossary:[{term:"analysis",meaning:"Digging through data to answer a question, such as why orders fell."},{term:"product lead",meaning:"The person in charge of what a product team works on and where it focuses."},{term:"decision",meaning:"A choice someone has to make, such as where to send a team first or whether to launch something."},{term:"case interview",meaning:"An interview round where you're given a business situation, often with data, and reason your way to a recommendation out loud."},{term:"audience",meaning:"Who will read or hear your update. Different audiences need different detail and want different actions."},{term:"stakeholder",meaning:"The person who asked the question or will act on the answer, such as a product lead or an executive."},{term:"executive",meaning:"A senior leader responsible for a whole business area, who mostly needs impact, ownership and timing."},{term:"engineer",meaning:"A person who builds and fixes the product's software, and needs exact details to act."},{term:"caveat",meaning:"A warning about what might make a conclusion less certain."},{term:"hypothesis",meaning:"A specific, testable explanation, such as 'a payment provider change is failing card payments'."},{term:"metric",meaning:"A number that measures something about a business or product, such as orders per week, with a precise definition."},{term:"decomposition",meaning:"Writing a metric as parts that multiply or add up to it, so you can see which part moved."},{term:"eligible visit",meaning:"A visit that could plausibly lead to an order; here, one that viewed at least one product page."},{term:"checkout",meaning:"The set of pages where a shopper pays for and confirms an order."},{term:"conversion rate",meaning:"The share of people at one step who reach a later step."},{term:"checkout start rate",meaning:"The share of eligible visits that go on to start checkout."},{term:"completion rate",meaning:"The share of started checkouts that finish with an order."},{term:"magnitude",meaning:"How big a change is, in absolute numbers and as a percentage."},{term:"comparison period",meaning:"What you compare against, such as last week or the same week last year. Also called the baseline."},{term:"week over week",meaning:"Comparing this week with last week."},{term:"strongest evidence",meaning:"The single fact that most supports where a change lives or what caused it."},{term:"owner",meaning:"The person or team responsible for doing an action."},{term:"tracking",meaning:"The code in a website or app that records events such as 'order placed'."},{term:"instrumentation",meaning:"Another word for tracking: the recording code that writes events down as they happen."},{term:"observational finding",meaning:"A pattern seen in existing data, without anyone being randomly assigned to groups."},{term:"correlation",meaning:"Two things moving together, which does not by itself mean one causes the other."},{term:"causation",meaning:"One thing actually making another happen."},{term:"confounder",meaning:"A third factor that drives both things being compared, creating a misleading correlation, like sunshine behind ice cream sales and sunburn."},{term:"experiment",meaning:"A test where users are randomly assigned to versions so that the only systematic difference between groups is the version."},{term:"A/B test",meaning:"Another name for an experiment comparing version A with version B on randomly assigned users."},{term:"randomly assign",meaning:"To decide by chance, like a coin flip, which group each user goes into."},{term:"matched comparison",meaning:"Comparing groups that have been made similar on likely confounders, to get closer to a fair comparison."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"A popular programming language that reads almost like English; widely used for data work."},{term:"variable",meaning:"A name that holds a value so you can use it later, like a labelled jar."},{term:"dictionary",meaning:'A set of name: value pairs in curly brackets, like {"orders": 20000}.'},{term:"function",meaning:"A named, reusable recipe of instructions, created with def, that hands back a result."},{term:"for loop",meaning:"Code that repeats the indented lines once for each item, such as each part of a decomposition."},{term:"ratio",meaning:"One number divided by another; here this week's value divided by last week's, where 1.0 means no change."},{term:"print",meaning:"A Python instruction that shows a result on the screen."},{term:"segmentation",meaning:"Splitting users or events into groups, such as by device, country or payment method, to see where a change is concentrated."},{term:"payment method",meaning:"How a customer pays, such as by card or with a digital wallet."},{term:"digital wallet",meaning:"A payment app on a phone that stores card details and pays on your behalf."},{term:"alternative explanation",meaning:"A different story that fits the same data, which you should name and check before concluding."},{term:"tracking change",meaning:"A change to the recording code that makes a metric move even though real behaviour didn't."},{term:"second source",meaning:"An independent record of the same thing, used to check whether a change is real."},{term:"payment provider",meaning:"The outside company that actually processes card payments for a shop."},{term:"timestamp",meaning:"The exact date and time something happened."},{term:"push notification",meaning:"A message an app sends to your phone's lock screen, even when the app is closed."},{term:"30-day retention",meaning:"The share of new users still active 30 days after joining."},{term:"PM",meaning:"Short for product manager: the person who decides what a product should do next."},{term:"notification prompt",meaning:"The pop-up an app shows asking whether you'll allow it to send notifications."},{term:"operating system",meaning:"A phone or computer's core software, such as iOS or Android, which apps run on top of."},{term:"acquisition channel",meaning:"Where a user came from, such as an advert, a search engine or a friend's referral."},{term:"session",meaning:"One visit to an app or website, from opening it to leaving."},{term:"percentage point",meaning:"The plain difference between two percentages: 62 percent minus 55 percent is 7 percentage points."},{term:"opt in",meaning:"To choose to switch something on yourself, such as allowing notifications."},{term:"take-home debrief",meaning:"A meeting where you present an analysis you completed on your own beforehand."},{term:"control group",meaning:"A similar group that did not get the change, used as a comparison to see what would have happened anyway."}]};export{e as default};
