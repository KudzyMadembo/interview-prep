const e={id:"metrics-north-star-inputs-guardrails",unitId:"metrics-product-sense",order:2,title:"Defining metrics: North Star, inputs, guardrails and funnels",summary:"Product-sense interviews open with 'how would you measure success for X?', and a strong answer is a model rather than a list. This lesson teaches the five parts of that model: the value exchange, one North Star metric, the input metrics that drive it, the guardrails that protect it, and the funnel that shows where value leaks. It works a complete short-video example with numbers and shows how to write every metric as numerator, denominator, window and filter.",keyPoints:["Start from the value exchange: who uses the product and what each side gets.","A North Star measures delivered user value, leads revenue and can be moved by the teams who own it; good ones count value events such as nights booked or lessons completed.","Revenue is a lagging output that can rise while the product gets worse, for example through higher ad load, so it is a poor North Star for a product team.","Decompose the North Star into input metrics such as viewers x sessions per viewer x reels per session x minutes per reel, each with an owner; retention keeps breadth from leaking.","Guardrails are what you will not trade for the North Star, and they check that fixing one funnel stage does not harm quality or trust.","In a funnel, compute users lost at each stage and look first at the biggest absolute leak, not the biggest percentage.","Write every metric as numerator, denominator, time window and filter, and name how it could be gamed and the counter-metric that catches it."],body:"",resources:[{title:"Amplitude: The North Star Playbook (free book)",url:"https://amplitude.com/books/north-star",type:"book",free:!0},{title:"Lenny's Newsletter: Choosing your North Star metric",url:"https://www.lennysnewsletter.com/p/choosing-your-north-star-metric",type:"article",free:!0},{title:"Trustworthy Online Controlled Experiments: companion site (metric chapters)",url:"https://experimentguide.com/",type:"book",free:!0},{title:"StrataScratch: product sense and non-coding questions",url:"https://www.stratascratch.com/",type:"practice",free:!0}],video:{youtubeId:"ZwrRJlhJBrE",title:"How to Set a Great North Star Metric",channel:"Aced (formerly Exponent)"},check:[{q:"Why does the lesson argue revenue is usually a poor North Star for a product team, and what properties make a better one?",rubric:["Revenue is a lagging output that can rise while the product gets worse, e.g. through ad load","A North Star measures delivered user value and leads revenue","It must be movable by the product teams who own it","Examples are counts of value events such as nights booked or lessons completed"]},{q:"Decompose weekly watch minutes for a short-video product into input metrics and say which team could own each lever.",rubric:["Weekly viewers x sessions per viewer x reels per session x seconds per reel, or similar breadth, depth, frequency","Breadth is owned by growth, frequency by notifications or engagement, depth by recommendations","Retention is the long-term lever that keeps breadth from leaking","Each input should be arithmetically or logically linked to the North Star"]},{q:"A signup funnel loses 60 percent at step one and 30 percent at step four, but step four has far fewer users. Where do you look first and why?",rubric:["Compute the absolute number of users lost at each stage, not just the percentage","The biggest absolute leak is the first place to look","Every metric needs numerator, denominator, time window and filter written out","Guardrails ensure fixing one stage does not harm quality or trust"]}],bites:[{emoji:"🎬",title:'"How would you measure success for Reels?"',body:`This is one of the most common questions in a **product-sense interview**: a job interview that tests whether you understand what makes a product good for its users and its business. Every big company has a version: *"How would you measure success for Instagram Reels?"* (Reels is Instagram's **short-video feature**: a scrolling feed of clips under a minute or so.) *"...for Google Maps?" "...for Microsoft Teams?"*

The weak answer is a **list**:

> "Views, likes, shares, time spent, revenue."

Then the interviewer asks: *"Which one matters most? What if views go up and likes go down?"* ...and the list falls apart, because a list has no reasons inside it. 🫠

The strong answer is a **model**: a simple picture of *how the product creates value*, from which the numbers fall out naturally. Each number you track is a **metric**: a number that measures something, defined precisely.

**In this lesson you'll learn the five parts of that model:**
1. the **value exchange**: who uses the product and what each side gets;
2. one **North Star** metric;
3. the **input metrics** that drive it, each with a team that owns it;
4. the **guardrails** that protect it;
5. the **funnel** that shows where value leaks away.

You'll work a full short-video example with real numbers (4 billion minutes a week! 🤯), find the biggest leak in a sign-up funnel, and learn to write any metric so precisely that nobody can argue about it.`,words:["product-sense interview","short-video feature","metric"],quiz:{q:'Why does a list of metrics ("views, likes, shares, revenue") make a weak answer?',options:["It has too few metrics","It gives no reasons: you can't say which matters most or what to do when they disagree","Interviewers don't like the word revenue"],answer:1,why:"A list has no model behind it, so it can't rank the metrics or settle conflicts like views up and likes down. A model of how value is created tells you which number matters and why."}},{emoji:"🍽️",title:"A model, not a list: the restaurant",explain:{what:"A metrics model is a simple picture of how a product creates value, with five parts: value exchange, North Star, input metrics, guardrails and funnel.",how:"Pick one number that captures delivered value (North Star), list the levers that drive it (inputs), the limits you won't break (guardrails), and the steps where people drop out (funnel).",why:"A model ranks and connects metrics, so you can answer 'which matters most?' and 'what if two disagree?', which a flat list can't."},body:`Imagine running a restaurant. You *could* track a hundred numbers: tables served, average bill, food waste, staff hours, reviews...

But if you had to pick **one** number that says *"we're doing well because customers get what they came for"*, it might be **"diners who finish their meal and book again"**. That's your **North Star**. ⭐

Under it sit the **levers** the team actually pulls:
- how many people come in,
- how often they come back,
- how much they order each visit.

Around it sit things you **refuse to sacrifice**, even to grow: food safety, staff not burning out. Those are **guardrails**. 🚧

And along the way there's a **sequence** where customers can drop out: book a table → arrive → order → pay. That's a **funnel**.

| restaurant | product |
|---|---|
| what diners and staff each get | value exchange |
| diners who finish and rebook | North Star |
| visitors, visit frequency, order size | input metrics |
| food safety, staff wellbeing | guardrails |
| book → arrive → order → pay | funnel |

Same five parts, every product. Once you have the model, any metric question becomes: *which part of the model does this belong to?* "Revenue" isn't a separate item on a list any more; it's the result the North Star should predict. "Time spent" isn't the goal; it's an input or a warning sign depending on why it moved.

That's what interviewers are really checking: not whether you know metric names, but whether you can explain **how the product creates value** and measure that.`,words:["North Star","guardrail","funnel"],quiz:{q:'In the restaurant model, "food safety" is best described as a...',options:["North Star","Guardrail: something you refuse to sacrifice while growing","Input metric"],answer:1,why:"Food safety isn't the goal and isn't a lever for growth; it's a limit you won't break to grow. That's exactly what a guardrail is."}},{emoji:"🤝",title:"Part 1: the value exchange",explain:{what:"The value exchange says who uses the product and what each side gets from it.",how:"Name every side (viewers, creators, the company) and what each receives (entertainment, reach, attention to monetise), then find the moment where user value is actually delivered.",why:"Business value lasts only while users get value. Anchoring your metrics at the point of delivered value keeps them honest and shows the interviewer you think from the user's side."},body:`Before naming any metric, say **who uses the product and what each side gets**. That's the **value exchange**.

A ride app 🚗: riders get transport, drivers get income, and the company takes a fee on each ride.

For a short-video feature like Reels:
- **Viewers** get entertainment in short bursts.
- **Creators** (the people who make and post videos) get reach and an audience.
- **The company** gets attention it can show **ads** (paid adverts) against. Turning attention into money is called **monetising** it.

Here's the key rule: **the success metric should sit where user value is delivered.** Why? Because that's what makes the business value *last*. If viewers stop enjoying the videos, they leave, and the ad money leaves with them. Money is the *result* of value, not the source of it.

Where value is delivered, for different kinds of product:

| product type | value is delivered when... |
|---|---|
| **marketplace** (a site where buyers and sellers trade) | a transaction completes and both sides are happy |
| productivity tool | a task gets finished |
| **subscription** (paying regularly, e.g. monthly) | someone renews, and the *usage that predicts renewal* is the early sign |
| short-video feature | a viewer watches something worth their time, and creators keep posting |

Say it out loud in the interview: *"Viewers get quick entertainment, creators get reach, and we get attention to monetise. Success means viewers find videos worth their time, and creators keep posting."*

That one sentence anchors everything that follows in **user value**, which is the first thing the interviewer is listening for. 🎯`,words:["value exchange","creator","ad","monetise","marketplace","subscription"],quiz:{q:"For a ride app, where is user value delivered?",options:["When a rider opens the app","When the company's share price rises","When a ride is completed and both rider and driver are satisfied"],answer:2,why:"Value is delivered when both sides get what they came for: a ride for the rider, income for the driver. Opening the app is just activity, and share price is a distant financial result."}},{emoji:"⭐",title:"Part 2: what makes a good North Star",explain:{what:"A North Star metric is the one number that best captures the value a product delivers to users.",how:"Check three properties: it counts delivered value (value events like nights booked), it moves before revenue does (leading), and the owning teams can move it by building things.",why:"Steering by delivered value keeps the whole company pointed at what makes users stay, and because it leads revenue, you can spot and fix problems before the money is affected."},body:`A **North Star metric** is the single metric that best captures the value the product delivers to users. Like a ship's navigator steering by one fixed star 🌟: other readings matter, but this one sets the direction.

A good North Star has **three properties**:

1. **It measures delivered user value**, not just activity. "App opened" is activity; "lesson completed" is value.
2. **It leads revenue**: it moves *before* money does, so you can act early.
3. **It can be moved by the teams who own it**, through things they build.

Property 2 needs two words:
- A **leading metric** moves early and predicts what comes later.
- A **lagging metric** only shows results after the fact.

Example from a language app: lessons completed **today** predict subscription renewals **next year**. Lessons lead; renewals lag. If lessons start falling in March, you can fix things before renewals fall next spring. If you only watched renewals, you'd find out a year late. ⏰

Good North Stars from well-known products are **counts of value events, not money**. A **value event** is a moment when a user actually gets what they came for:

| product | North Star (a value event count) |
|---|---|
| travel booking site | nights booked |
| music app | time spent listening |
| work chat tool | messages sent in active teams |
| language app | lessons completed by daily learners |
| shopping subscription | items delivered to active members |

Notice: none of these is "revenue" and none is "app opens". Each counts a moment of value, which the product teams can push up by building better things, and which predicts the money later.`,words:["North Star metric","leading metric","lagging metric","value event"],quiz:{q:"Which is the best North Star for a recipe app?",options:["Recipes cooked (users marking a recipe as made)","Monthly revenue","App downloads"],answer:0,why:"Recipes cooked counts a value event: the user got what they came for. Revenue lags and can be pushed up in ways that hurt users; downloads measure interest, not value delivered."}},{emoji:"💸",title:"Why revenue makes a poor North Star",explain:{what:"Revenue is a lagging output metric: a result that moves late and that teams can't steer directly.",how:"It reflects causes from weeks or months earlier, and it can be pushed up by things that hurt users, such as doubling ad load, while the damage only shows up later as users leave.",why:"A product team steering by revenue can celebrate changes that make the product worse. Steering by delivered value catches the harm early and still predicts revenue."},body:`"Why not just use **revenue**, the money coming in?" Interviewers love asking this. Two reasons.

**1. Revenue is a lagging output.** An **output metric** is a result you care about but can't directly control. By the time revenue moves, the cause is weeks or months old. You're driving by looking in the rear-view mirror. 🪞

**2. Revenue can rise while the product gets worse.** The classic example is **ad load**: how many ads appear between videos. Watch what doubling it does (illustrative numbers):

\`\`\`text
                  ads every 10 reels    ads every 5 reels
month 1 revenue   100                   about 200  (twice the ads)
viewer mood       fine                  annoyed
month 6 viewers   steady                slowly leaving
month 12 revenue  steady                falling, because the viewers are gone
\`\`\`

In month 1 revenue *doubles* and everyone celebrates. 🎉 But viewers are being annoyed away, and a North Star of delivered value (say, minutes of happy watching) would have flagged it immediately. Revenue celebrates the damage until it's too late.

So the argument in one breath:
> *"Revenue is a lagging output that can rise while the product gets worse, for example through higher ad load. A North Star should measure delivered user value, lead revenue, and be movable by the product teams. Revenue is the long-term result my North Star should predict."*

That last sentence matters when someone says *"but leadership wants revenue!"*: you're not ignoring money, you're steering by the thing that produces it.

(A company-level finance team can and should watch revenue. The point is that a **product team** shouldn't steer by it.)`,words:["revenue","output metric","ad load"],quiz:{q:"Doubling ad load raises revenue this month. Why might a product team still reject it?",options:["Because revenue never matters","Because ads are illegal","Because revenue is lagging: viewers annoyed now may leave over the coming months, shrinking future revenue"],answer:2,why:"The short-term revenue jump hides a slow loss of viewers. A value-based North Star would show the harm now; revenue only shows it later. Revenue matters, but as an output to predict, not the steering wheel."}},{emoji:"👀",title:"Why not raw views? Choosing the Reels North Star",explain:{what:"A vanity metric rises without real value being delivered; raw views are one, because autoplay, shorter clips and clickbait inflate them.",how:"Pick a North Star that rewards chosen, meaningful watching, such as weekly watch minutes or weekly viewers with at least 10 minutes, and state why you rejected revenue and raw views.",why:"The threshold separates a million engaged viewers from four million bouncing ones even when total minutes match. Stating rejected options and trade-offs is what interviewers score."},body:`If not revenue, what about total **views**? Also risky. Views can rise while quality falls:

- **Autoplay**: the next video starts by itself, so a "view" happens even if nobody's watching.
- **Shorter clips**: more clips per minute means more views per minute, with no extra enjoyment.
- **Clickbait**: misleading thumbnails or titles that get a tap but disappoint.

A metric that goes up without real value being delivered is called a **vanity metric**: it looks good in a report, but tells you little. Downloads and raw views are the classic ones. 🪞

So for Reels, two reasonable North Stars:
- **weekly watch minutes**, the total minutes spent watching Reels in a week, or
- **weekly viewers who watched at least 10 minutes** of Reels.

**Say the trade-off you're making:**
> *"I prefer viewers with meaningful watch time over raw minutes, because raw minutes reward autoplay tricks. A viewer who watched 10 minutes chose to stay."*

Why does the threshold help? Compare two weeks:

\`\`\`text
week A: 1 million viewers x 12 minutes each  = 12 million minutes, 1 million qualify
week B: 4 million viewers x 3 minutes each   = 12 million minutes, 0 qualify
\`\`\`

Same total minutes, very different products: week A has a million genuinely engaged viewers; week B has lots of people bouncing off. The threshold version tells them apart.

There's no single right answer. Interviewers want to hear you **reject two options with reasons** (revenue: lags and can rise as the product worsens; raw views: inflated by autoplay) and **state your trade-off**. That reasoning is what gets remembered. 🧠`,words:["view","autoplay","clickbait","vanity metric","watch minutes"],quiz:{q:"Total watch minutes stayed flat, but viewers with 10+ minutes fell by half. What probably happened?",options:["More people watched briefly while fewer watched a lot: engagement got shallower","Nothing changed, since minutes are flat","Every viewer watched exactly 10 minutes"],answer:0,why:"Flat total minutes can hide a shift from many engaged viewers to many brief ones. The threshold metric exposes that, which is exactly why some teams prefer it over raw minutes."}},{emoji:"🌳",title:"Part 3: break the North Star into inputs",explain:{what:"Input metrics are drivers of the North Star that a team can directly influence, arranged as a metric tree that adds or multiplies up to it.",how:"Write the North Star as a product of factors: viewers × sessions per viewer × reels per session × minutes per reel, grouping them as breadth, frequency and depth.",why:"Each factor is a lever a team can pull, and because they multiply, a change in the North Star can be traced to whichever factor moved."},body:`A North Star is an outcome. Teams need **levers**. So you **decompose** it (split it into parts) into **input metrics**: drivers of the North Star that a team can directly influence. Amazon calls these "controllable inputs".

For weekly watch minutes, a neat split is a multiplication:

\`\`\`text
weekly watch minutes = weekly viewers
                     x sessions per viewer per week
                     x reels watched per session
                     x minutes watched per reel
\`\`\`

A **session** is one visit: from opening Reels to leaving.

Check it makes sense with tiny numbers: 2 viewers, each with 3 sessions, 4 reels per session, half a minute per reel: 2 × 3 × 4 × 0.5 = **12 minutes**. Count directly: each viewer has 3 × 4 = 12 reels, so 24 reels in total, each half a minute = 12 minutes. ✅

The factors fall into three ways to grow usage:

| way to grow | means | factor |
|---|---|---|
| **breadth** | more users | weekly viewers |
| **frequency** | more visits per user | sessions per viewer |
| **depth** | more use per visit | reels per session, minutes per reel |

This picture of a North Star split into inputs is often drawn as a **metric tree**: the North Star at the top, inputs branching underneath.

**Why multiplication is so handy:** because the inputs multiply, a 10 percent change in *any one* factor moves the North Star by 10 percent. So when the North Star moves, you can look down the tree and see which factor moved, and therefore whose lever it is. 🔍

The rule: each input must be **arithmetically or logically linked** to the North Star. "Number of employees" isn't an input to watch minutes; "reels per session" is.`,words:["decompose","input metric","session","breadth","frequency","depth","metric tree"],quiz:{q:"Watch minutes = viewers × sessions per viewer × reels per session × minutes per reel. If reels per session rises 20 percent and nothing else changes, watch minutes...",options:["Rise 5 percent","Rise 20 percent","Rise 80 percent"],answer:1,why:"Because the factors multiply, a 20 percent rise in one factor (× 1.2) multiplies the total by 1.2 too. Five percent would be splitting it across four factors, which isn't how multiplication works."}},{emoji:"👥",title:"Who owns which lever? (and the leaky bucket)",explain:{what:"Every input metric gets an owning team, and retention sits underneath breadth as the long-term lever.",how:"Breadth belongs to growth, frequency to notifications and engagement, depth to recommendations. This week's viewers are last week's retained viewers plus new and returning ones.",why:"Owners turn a metric movement into a conversation with the right team. Retention matters because every lost viewer must be replaced: at 80 percent retention, 20 million of 100 million every week."},body:`Each input should have a natural **owner**: the team whose work moves it.

| input | type | natural owner |
|---|---|---|
| weekly viewers | breadth | **growth team** (bringing in new users and re-engaging lapsed ones) |
| sessions per viewer | frequency | notifications and engagement teams |
| reels per session | depth | **recommendations** team, also called **ranking** |
| minutes per reel | depth | recommendations and creator tools |

Some words:
- The **growth team** works on getting more people to use the product.
- A **lapsed user** is someone who used to be active but stopped.
- The **recommendations** (or **ranking**) team builds the system that picks which video to show you next. Better picks mean you watch more reels per session and more of each reel.

Now the subtle one: **retention**, the share of users who come back after a period. It sits *underneath* breadth:

\`\`\`text
this week's viewers = last week's viewers who stayed (retention)
                    + new viewers
                    + returning lapsed viewers
\`\`\`

Say 100 million viewers last week. If 80 percent come back, the growth team must find **20 million** new or returning viewers just to stand still. If retention slips to 70 percent, they need **30 million**. 🪣 Growth without retention is filling a bucket with a hole in it.

That makes retention **the long-term lever that keeps breadth from leaking**. It's slow to move, but every point of retention saves the growth team millions of viewers every week, forever.

In an interview, naming an owner for each input shows you understand how a company is organised: a drop in sessions per viewer is a conversation with notifications, not with ranking.`,words:["owner","growth team","lapsed user","recommendations","ranking","retention"],quiz:{q:"Last week had 50 million viewers. Retention is 90 percent. How many new or returning viewers are needed to keep weekly viewers at 50 million?",options:["45 million","500,000","5 million"],answer:2,why:"90 percent of 50 million is 45 million who stay, so 50 − 45 = 5 million must come from new or returning viewers. Forty-five million is the number who stayed, not the gap."}},{emoji:"🧮",title:"Worked numbers: 4 billion minutes a week",explain:{what:"A worked calculation of the Reels metric tree: 200 million viewers × 5 sessions × 12 reels × 20 seconds = 4 billion minutes a week.",how:"Multiply the factors step by step, convert seconds to minutes, then change one factor (sessions 5 to 4.5) and see the North Star move by the same 10 percent.",why:"Real numbers show the tree working: a drop in the North Star traces straight to one factor and one owning team."},body:`Let's put numbers on the tree. Suppose:
- 200 million weekly viewers,
- 5 sessions each per week,
- 12 reels per session,
- 20 seconds per reel.

\`\`\`text
200,000,000 viewers x 5 sessions x 12 reels x 20 seconds
  200,000,000 x 5      = 1,000,000,000 sessions
  1,000,000,000 x 12   = 12,000,000,000 reels
  12,000,000,000 x 20  = 240,000,000,000 seconds
  240,000,000,000 / 60 = 4,000,000,000 minutes per week
\`\`\`

**4 billion minutes a week.** 🤯 That's about 7,600 years of watching, every week.

Now the useful part. Next week, **sessions per viewer** drops from 5 to 4.5, everything else flat:

\`\`\`text
200,000,000 x 4.5 x 12 x 20 / 60 = 3,600,000,000 minutes
change: 4.5 / 5 = 0.9, so a 10 percent drop
\`\`\`

Because the factors multiply, a 10 percent drop in sessions gives exactly a 10 percent drop in minutes: 4 billion to 3.6 billion. And the tree tells you **who to talk to**: sessions per viewer is a frequency lever, owned by notifications and engagement. Not ranking, not growth.

Say it like this:
> *"If minutes dropped 10 percent and sessions per viewer dropped 10 percent with everything else flat, I'd talk to the notifications and engagement teams first."*

Without the tree, "minutes fell 10 percent" is a mystery for everyone. With it, it's a named factor and a named owner. 🎯`,quiz:{q:"Using 200 million viewers, 5 sessions, 12 reels and 20 seconds per reel: if seconds per reel rises to 25, what are weekly minutes?",options:["5 billion","4.25 billion","4 billion"],answer:0,why:"25 ÷ 20 = 1.25, so minutes rise 25 percent: 4 billion × 1.25 = 5 billion. Directly: 200 million × 5 × 12 × 25 = 300 billion seconds ÷ 60 = 5 billion minutes."}},{emoji:"🚧",title:"Part 4: guardrails",explain:{what:"A guardrail metric is one that must not get worse while you push the North Star up, such as reports, crash rate or 28-day retention.",how:"List what you won't trade away (quality, safety, trust, creator supply, long-term retention, technical health) and block any launch that lifts the North Star but breaks one.",why:"Without guardrails, teams can hit the North Star by harming users, like removing email verification and letting in thousands of spam accounts. Guardrails make those trade-offs visible."},body:`A **guardrail metric** is one that must not get worse while you push the North Star up. Like the barrier on a mountain road: you can drive fast, but not off the cliff. 🏔️

Guardrails for Reels:

| area | guardrail |
|---|---|
| content quality and safety | reports and "not interested" taps per 1,000 views |
| trust and regulation | share of watch time from under-18 accounts; policy violations |
| supply health | creator posting rate (if creators stop posting, viewers follow) |
| long-term health | **28-day retention**: share of viewers still active 28 days later |
| technical | app **crash rate** (how often the app breaks and closes), video start time |

Why 28-day retention? To check you're not **borrowing engagement from the future**: tricks that boost this week's minutes but burn people out so they leave next month.

The rule: **a launch that lifts the North Star while breaking a guardrail does not ship.** (A **launch** is releasing a new feature or change to users.)

Guardrails also protect **funnel fixes**. Example: your sign-up flow loses lots of people at "verify your email". Remove that step and sign-ups jump. 🎉 But email verification was stopping **spam** accounts (fake accounts made to send junk). A guardrail on spam accounts tells you whether you just traded quality and trust for volume:

\`\`\`text
before: 30,000 sign-ups, 300 spam accounts   (1 percent)
after:  40,000 sign-ups, 6,000 spam accounts (15 percent)
real new users: 29,700 before vs 34,000 after
\`\`\`

Sign-ups +33 percent; real users only +14 percent; and 6,000 spammers now annoy everyone. The guardrail makes that visible before anyone celebrates.`,words:["guardrail metric","28-day retention","crash rate","launch","spam"],quiz:{q:'A change lifts watch minutes 5 percent but doubles "not interested" taps per 1,000 views. What should happen?',options:["Ship it: the North Star went up","Don't ship as is: it broke a guardrail on content quality","Ignore the taps, since they aren't the North Star"],answer:1,why:"A launch that lifts the North Star while breaking a guardrail doesn't ship. Doubled 'not interested' taps say viewers are seeing more things they don't want, which will hurt them (and the North Star) later."}},{emoji:"🎮",title:"Gaming and counter-metrics",explain:{what:"Gaming a metric means pushing it up without creating value; a counter-metric is chosen to catch that gaming.",how:"For each metric, name how it could be inflated (views by autoplay, DAU by aggressive notifications) and pair it with a metric that would move the other way (completion rate, notification opt-outs).",why:"People optimise what they're measured on. Counter-metrics keep a team honest, and naming them unprompted shows you've thought about how your own metric could mislead."},body:`**Gaming a metric** means making the number go up *without* creating real value. It's rarely evil; people just optimise what they're measured on. 🎯 (Economists call it Goodhart's law: "when a measure becomes a target, it ceases to be a good measure".)

So for every metric you name, ask two questions:
1. *How could a team make this go up without creating value?*
2. *What would catch them?*

The metric that catches it is a **counter-metric**: one chosen specifically to expose gaming of another.

| metric | how it can be gamed | counter-metric |
|---|---|---|
| views | autoplay, endless scroll | **completion rate**, "not interested" rate |
| completion rate | making reels shorter | minutes per viewer |
| DAU | aggressive notifications | notification **opt-outs**, 28-day retention |

Some words:
- **Completion rate**: the share of views where the viewer watched the video to the end.
- **Opt-out**: a user switching something off, like turning off notifications.
- **DAU** (daily active users): the number of distinct people active on a given day.

See how they chain? Views can be gamed by autoplay, so add completion rate. But completion rate can be gamed by making reels shorter (a 3-second clip is easy to finish), so add minutes per viewer. Each counter-metric closes a loophole in the one before. 🔒

In an interview, naming the gaming route *before* you're asked is a strong signal:
> *"DAU could be inflated by aggressive notifications, so I'd watch notification opt-outs and 28-day retention alongside it."*`,words:["gaming a metric","counter-metric","completion rate","opt-out","DAU"],quiz:{q:"A team is measured on completion rate. Which counter-metric best catches them making reels shorter?",options:["Number of creators","App crash rate","Minutes watched per viewer"],answer:2,why:"Shorter reels raise completion rate but cut watching time per reel; minutes per viewer would fall and expose it. Crash rate and creator counts don't respond to clip length."}},{emoji:"🪜",title:"Part 5: the funnel",explain:{what:"A funnel is an ordered sequence of steps users go through, with the share who make it from each step to the next.",how:"Define each stage with a clear event, a denominator (users at the previous stage), a time window and a rule to count each user once. Then compute step rates (stage ÷ previous) and cumulative rates (stage ÷ top).",why:"Funnels show exactly where value leaks out. Precise stage definitions stop repeat visits and late stragglers from distorting the rates."},body:`Where value needs **a sequence of steps**, define a **funnel**: the ordered steps users go through, with the share who make it from each step to the next. Like a kitchen funnel 🫗: wide at the top, narrow at the bottom, because people drop out at every step.

Example: a creator going from landing on the "start creating" page to their first post:

\`\`\`text
visited landing page -> started signup -> verified email -> completed profile -> made first post
\`\`\`

Two rates you'll compute:
- **Step rate** (or **conversion rate**): the share of users at one step who reach the next. If 40,000 of 100,000 visitors start signup, the step rate is 40,000 ÷ 100,000 = 40 percent.
- **Cumulative rate**: the share of the *top* of the funnel who reach a step. If 14,000 of the original 100,000 post, that's 14 percent.

Each stage must be defined precisely:
1. **a clear event**: exactly what counts as reaching it (for example "pressed Submit on the profile page");
2. **a denominator** (the "out of what" number): users who reached the *previous* stage;
3. **a time window**: within one session? within 7 days?
4. **a de-duplication rule**: count each user **once** per stage, even if they visit the page five times. (**De-duplication** means removing repeat counts.)

Why the fuss? Without de-duplication, a user who refreshes the sign-up page five times looks like five people, and the step rate looks five times worse than it is. Without a window, someone who verifies their email a year later still "converts". 📅

Next card: run the numbers on a real funnel and find where the most people leak out.`,words:["step rate","cumulative rate","denominator","time window","de-duplication"],quiz:{q:"8,000 users reached step 2 and 6,000 reached step 3. What is the step rate into step 3?",options:["75 percent","25 percent","133 percent"],answer:0,why:"Step rate = users at this step ÷ users at the previous step = 6,000 ÷ 8,000 = 0.75. Twenty-five percent is the share lost; 133 percent divides the wrong way round."}},{emoji:"🔢",title:"Find the biggest leak (count people, not percentages)",explain:{what:"The biggest absolute leak is the funnel step that loses the most people, which may not be the step with the biggest percentage drop.",how:"For each stage, subtract this stage's users from the previous stage's users, then rank the stages by people lost.",why:"Percentages hide scale: 10 percent of 100,000 (10,000 people) beats 30 percent of 1,000 (300 people). Starting with the biggest absolute leak points your effort where the most users are."},body:`The creator funnel, worked by hand:

| stage | users | step rate | users lost | cumulative |
|---|---|---|---|---|
| visited landing page | 100,000 | | | 100% |
| started signup | 40,000 | 40,000 ÷ 100,000 = 40% | **60,000** | 40% |
| verified email | 30,000 | 30,000 ÷ 40,000 = 75% | 10,000 | 30% |
| completed profile | 20,000 | 20,000 ÷ 30,000 = 66.7% | 10,000 | 20% |
| made first post | 14,000 | 14,000 ÷ 20,000 = 70% | 6,000 | 14% |

"Users lost" is simply previous stage minus this stage: 100,000 − 40,000 = 60,000, and so on.

Now the key habit: **look at the absolute number of users lost, not just the percentage.** 👥

- Step one loses **60 percent**: 60,000 people.
- The last step loses **30 percent**: 6,000 people.

So far they agree. But imagine the percentages were closer: a 30 percent leak at a stage with 1,000 users loses 300 people, while a 10 percent leak at a stage with 100,000 users loses **10,000**. The smaller *percentage* is the far bigger *problem*. Percentages hide scale; people don't.

**The biggest absolute leak is the first place to look.** Here that's step one, landing page to starting signup: 60,000 people walked away.

What might you check there? Is the "start" button visible on phones? Does the page explain why to become a creator? Is it slow to appear? Each is an idea to test, but at least you're testing in the right place. 🔦

Steps two and three tie at 10,000 lost each; you'd look at those next.`,words:["users lost","absolute leak"],quiz:{q:"Checkout funnel: 50,000 view cart, 20,000 enter address, 18,000 enter payment, 12,000 confirm. Where is the biggest absolute leak?",options:["Payment to confirm (33 percent lost)","Cart to address (30,000 lost)","Address to payment (2,000 lost)"],answer:1,why:"Cart to address loses 50,000 − 20,000 = 30,000 people, far more than payment to confirm (18,000 − 12,000 = 6,000) or address to payment (2,000). Look at cart to address first; payment to confirm is second."}},{emoji:"💰",title:"Check the payoff before you pick",explain:{what:"A payoff check estimates how many extra people reach the end of the funnel if you improve one step.",how:"Multiply the extra people at the improved step by the rates of all the later steps (10,000 × 0.35 ≈ 3,500 for step one), and compare with improving another step (20,000 × 0.10 = 2,000 for the last).",why:"It turns 'this step looks bad' into a number of users gained, so you can compare options. Adding the lower-intent caveat shows you know the estimate's limits."},body:`Finding the biggest leak is step one. Step two: **what would fixing it actually be worth?** Compare two possible improvements.

**Option A: lift step one** from 40 to 50 percent.

\`\`\`text
extra signup starts:  100,000 x (0.50 - 0.40) = 10,000
they still pass the later steps at the old rates:
  0.75 x 0.667 x 0.70 = about 0.35
extra first posts:    10,000 x 0.35 = about 3,500
\`\`\`

**Option B: lift the last step** from 70 to 80 percent.

\`\`\`text
extra first posts:    20,000 x (0.80 - 0.70) = 2,000
\`\`\`

Option A wins: about **3,500** extra creators versus **2,000**. ✅

Notice why: a gain at the top of the funnel has to survive all the later steps (only about 35 percent make it through), but it starts from a much bigger pool of people. A gain at the bottom keeps everyone, but the pool is small.

**One honest caveat** (a warning that might weaken your conclusion): people who leave at step one may be **lower intent**, meaning less determined to become creators in the first place. Persuade them to start signing up, and they might drop out later at higher rates than today's users, so Option A's real gain could be smaller than 3,500. Say that out loud; interviewers reward it. 🧠

And remember the guardrails from earlier: if you "fix" a step by removing it (like email verification), check that quality and trust didn't pay the price.

Percentages alone would have hidden the scale. The payoff check turns "this step looks bad" into "fixing this step is worth about 3,500 creators a week".`,words:["payoff","caveat","lower intent"],quiz:{q:"Why might lifting step one deliver fewer than 3,500 extra creators in reality?",options:["Because the arithmetic is wrong","Because people persuaded at step one may be less determined and drop out more at later steps","Because the last step always matters more"],answer:1,why:"The 3,500 estimate assumes the extra people behave like current users at later steps. If they're lower intent, they'll leak more along the way, so the real gain shrinks. The arithmetic itself is fine."}},{emoji:"🐍",title:"The funnel in Python",explain:{what:"Python code that takes the funnel's stages and prints each step's rate, users lost and cumulative rate.",how:"The stages sit in a list of (name, users) tuples. A for loop starting at index 1 compares each stage with the one before: divide for the step rate, subtract for the users lost, and divide by the top count for the cumulative rate.",why:"The same few lines handle any funnel, of any length, without arithmetic slips, and they print the users-lost column you need to find the biggest absolute leak."},body:`**Code** is a set of instructions for a computer, written in a programming language. **Python** reads almost like English. Here's the funnel table, calculated by code:

\`\`\`python
stages = [
    ("visited landing page", 100_000),
    ("started signup", 40_000),
    ("verified email", 30_000),
    ("completed profile", 20_000),
    ("made first post", 14_000),
]

first = stages[0][1]
for i in range(1, len(stages)):
    name, users = stages[i]
    prev_users = stages[i - 1][1]
    step_rate = users / prev_users
    lost = prev_users - users
    print(f"{name:22} {users:>7,}  step {step_rate:5.1%}  lost {lost:>7,}  cumulative {users / first:5.1%}")
\`\`\`

Output (I ran it):

\`\`\`text
started signup          40,000  step 40.0%  lost  60,000  cumulative 40.0%
verified email          30,000  step 75.0%  lost  10,000  cumulative 30.0%
completed profile       20,000  step 66.7%  lost  10,000  cumulative 20.0%
made first post         14,000  step 70.0%  lost   6,000  cumulative 14.0%
\`\`\`

Line by line:
- \`stages = [ ... ]\` is a **list** (items in order), stored in a **variable** (a named jar) called \`stages\`. Each item is a **tuple**: a small fixed bundle in round brackets, here (name, users). Writing \`100_000\` with an underscore is allowed and easier to read.
- \`stages[0][1]\` uses an **index** (a position number, counting from 0): item 0 is the first tuple, and position 1 inside it is the user count, 100,000.
- \`for i in range(1, len(stages)):\` is a **for loop**: repeat the indented lines with i = 1, 2, 3, 4. \`len\` counts the items (5) and \`range(1, 5)\` means 1 up to, not including, 5. We start at 1 because each step compares with the one before.
- Each round: unpack the name and users, grab the previous stage's users, divide for the step rate, subtract for the loss.
- \`print(f"...")\` shows a line. In this **f-string** (text with \`{}\` holes for values), \`:>7,\` right-aligns a number with commas and \`:5.1%\` shows a decimal as a percentage with one decimal place.`,words:["code","Python","list","variable","tuple","index","for loop","len","range","f-string"],quiz:{q:"In this code, what is `stages[2][1]`?",options:["40,000",'"verified email"',"30,000"],answer:2,why:'Index 2 is the third tuple, ("verified email", 30_000), and position 1 inside it is the number, 30,000. Position 0 would be the name; index 1 would be the 40,000 stage.'}},{emoji:"✍️",title:"Part 6: write every metric precisely",explain:{what:"Every metric should be written as a numerator, a denominator, a time window and a filter.",how:"Say what you count (3+ Reels for 3+ seconds), out of what (daily active app users), over what period (a UTC day), and who's excluded (employee and test accounts), with a reason for each threshold.",why:"Vague definitions produce dashboards nobody trusts and endless arguments about whose number is right. Four precise parts make the metric checkable by anyone."},body:`Every metric you name should be written as four parts:

| part | question | example |
|---|---|---|
| **numerator** | what are you counting? (the top of the fraction) | accounts that played 3+ Reels |
| **denominator** | out of what? (the bottom of the fraction) | daily active app users |
| **time window** | over what period? | one **UTC** calendar day |
| **filter** | who's excluded? | employee and test accounts |

(**UTC** is the world's reference clock, used so everyone agrees on which date something happened.)

Put together:

> "**Daily active Reels viewer**: a logged-in account (filter) that played at least 3 Reels for at least 3 seconds each (numerator event) in a UTC calendar day (window), excluding employee and test accounts (filter). Rate version: divided by daily active app users (denominator)."

If the interviewer asks *"why 3 seconds and 3 reels?"*, have the reason ready:
- **3 seconds** filters out accidental scroll-pasts (your thumb flicking past a video isn't watching it);
- **3 reels** filters out a single accidental tap.

Another example, from the funnel:

> "**First post**: a creator account's first public reel, within 7 days of first visiting the creation page, counted once per account, excluding test accounts."

Numerator (first public reel), window (7 days), de-duplication (once per account), filter (no test accounts). ✅

Why does this matter so much? Because **vague definitions produce dashboards nobody trusts**. If two teams compute "active viewer" differently, they'll argue about whose number is right instead of improving the product. A precise definition settles it before the argument starts. 🤝`,words:["numerator","filter","UTC","dashboard"],quiz:{q:"Which definition is complete?",options:['"Active viewers: people who use Reels a lot."','"Accounts that played at least 3 Reels for 3+ seconds each in a UTC day, excluding test accounts, divided by daily active app users."','"Total Reels views this quarter."'],answer:1,why:"It states the numerator (3+ Reels, 3+ seconds), the window (a UTC day), the filter (no test accounts) and the denominator (daily active app users). 'A lot' is undefined, and total views has no filter or denominator."}},{emoji:"🎬",title:"Worked example: the full answer, annotated",explain:{what:"A complete, annotated answer to 'how would you measure success for a short-video feature?' covering all six parts.",how:"Value exchange, then a North Star with two rejected options, then the input tree with numbers and owners, guardrails, the funnel's biggest absolute leak with a payoff check, and one precise definition.",why:"It shows the model in action, so you can see what each part contributes and which part earns the most credit."},body:`*"How would you measure the success of a short-video feature?"* Here's a complete answer, with why each part works:

**1. Value exchange.** *"Viewers get quick entertainment, creators get reach, and we get attention to monetise. Success means viewers find videos worth their time, and creators keep posting."*
👉 Anchors everything in user value: the first thing the interviewer checks.

**2. North Star.** *"Weekly watch minutes from viewers with at least 10 minutes in the week. Not revenue, because ad load can raise revenue while hurting the experience, and revenue lags. Not raw views, because autoplay inflates them."*
👉 Two rejected options, each with a reason. That reasoning is what gets remembered.

**3. Input tree with numbers.** *"200 million weekly viewers × 5 sessions × 12 reels × 20 seconds is 4 billion minutes a week. If sessions per viewer fell from 5 to 4.5, minutes would fall 10 percent, and I'd talk to notifications and engagement, not ranking."*
👉 The tree turns a vague drop into a named owner.

**4. Guardrails.** *"Reports and 'not interested' per 1,000 views, creator posting rate, 28-day viewer retention, crash rate, and teen watch-time share."*
👉 Mentioning guardrails *unprompted* signals maturity.

**5. Funnel.** *"For creators: landing page to first post. The biggest absolute leak is step one, 60,000 of 100,000 lost. Lifting it from 40 to 50 percent is worth about 3,500 first posts versus 2,000 from fixing the last step, though step-one leavers may be lower intent."*
👉 People, not percentages, plus an honest caveat.

**6. Definitions.** *"First post: a creator account's first public reel, within 7 days of first visiting the creation page, counted once per account, excluding test accounts."*
👉 Numerator, window, de-duplication, filter: every time.

Notice the shape: a model, from value to measurement, not a list. Spend most of your time on part 2; interviewers remember the North Star reasoning far more than the guardrail list. ⏱️`,quiz:{q:"Which part of the answer deserves the most time?",options:["Choosing the North Star and explaining the trade-offs","Listing as many guardrails as possible","Reading out every funnel percentage"],answer:0,why:"Interviewers remember reasoning, and the North Star choice (with rejected options and why) is where your reasoning shows most. Long lists of guardrails or percentages add little."}},{emoji:"🪤",title:"Traps that sink metric answers",body:`Each of these is common, and each has a simple fix:

1. **Listing metrics without a model.** *Why it happens:* lists feel thorough. *Fix:* start from the value exchange; let the metrics follow from it.
2. **Picking revenue as the North Star.** *Why:* money feels like the real goal. *Problem:* it lags and can rise while the product gets worse (ad load). *Fix:* a value-event count that leads revenue.
3. **Picking a vanity metric** like views or downloads. *Why:* big numbers look impressive. *Problem:* they rise without value delivered. *Fix:* add a threshold (10+ minutes) or pick a value event.
4. **Inputs that don't connect.** *Why:* brainstorming drifts. *Fix:* each input should multiply or add up to the North Star, or clearly drive it.
5. **Forgetting guardrails.** *Why:* the question asked about success, not harm. *Problem:* a North Star with no guardrails invites gaming. *Fix:* name quality, trust, supply, long-term and technical guardrails.
6. **Reading funnels in percentages only.** *Why:* percentages are what dashboards show. *Problem:* a big percentage of a small stage can be fewer people than a small percentage of a huge one. *Fix:* compute users lost at every stage.
7. **Undefined metrics.** *Why:* "active user" sounds obvious. *Fix:* numerator, denominator, time window and filter, every time.`,quiz:{q:"A funnel loses 60 percent at step one and 30 percent at step four, but step four has far fewer users. Where do you look first?",options:["Step four, because 30 percent of anything is serious","Whichever step is easiest to change","Compute users lost at each: step one almost certainly loses far more people, so start there"],answer:2,why:"Compare absolute numbers lost. Sixty percent of a large top stage dwarfs thirty percent of a small late stage, so step one is the biggest absolute leak and the first place to look."}},{emoji:"🎤",title:"How this sounds in the interview",body:`**Structure out loud, before any detail:**
> *"First I'll lay out the value exchange, then pick a North Star, break it into inputs, set guardrails, and look at the funnel."*

Then spend most of your time on the **North Star choice and its trade-offs**. Use **numbers and thresholds** when you define things ("3+ reels for 3+ seconds", "10+ minutes a week"): they make you sound precise and give the interviewer something to push on.

**Follow-ups to expect:**
- *"What if leadership wants revenue as the goal?"* → Explain leading versus lagging: *"Revenue is the long-term output; my North Star predicts it and catches problems like rising ad load early."*
- *"How would someone game your metric?"* → Name the route and the counter-metric: *"Autoplay inflates views, so I'd watch completion rate."*
- *"Watch minutes dropped 10 percent. Where do you look?"* → Walk down the tree: viewers, sessions per viewer, reels per session, minutes per reel. Find the factor that moved, then its owner.

**Tailor to the company:** 🏢
- **Amazon**: frame inputs as *controllable inputs* versus outputs.
- **Microsoft** and **Apple**: lean on quality guardrails and long-term satisfaction.
- **Google** and **Meta**: be precise about definitions (numerator, denominator, window, filter).

The whole thing should feel like explaining a machine: here's what it's for, here's the dial that shows it's working, here are the levers, here are the safety limits, here's where it leaks. ⚙️`,quiz:{q:'The interviewer asks: "Why not just use revenue?" Which answer is strongest?',options:['"Revenue lags and can rise while the product worsens, like with higher ad load; my North Star measures delivered value and predicts revenue."',`"Revenue isn't important for product teams."`,'"Because everyone else uses engagement."'],answer:0,why:"It names both problems (lagging, can rise as the product worsens) with an example, and connects the North Star back to revenue. Saying revenue doesn't matter, or appealing to what others do, gives no reasoning."}},{emoji:"🏁",title:"Recap: from value to measurement",body:`Here's your five-part model, plus the habit that holds it together:

- 🤝 **Value exchange first**: who uses the product and what each side gets. Measure where user value is delivered.
- ⭐ **North Star**: measures **delivered user value**, **leads revenue**, and is **movable by the owning teams**. Good ones count value events: nights booked, lessons completed.
- 💸 **Revenue** is a **lagging output** that can rise while the product gets worse (higher ad load). Raw views are a vanity metric (autoplay).
- 🌳 **Input tree**: viewers × sessions per viewer × reels per session × minutes per reel = **breadth × frequency × depth**, each with an **owner** (growth, notifications and engagement, recommendations). **Retention** keeps breadth from leaking.
- 🚧 **Guardrails** are what you won't trade away, and they check that a funnel fix doesn't harm quality or trust. Pair every metric with a **counter-metric** against gaming.
- 🪜 **Funnels**: compute **users lost** at each stage and look first at the **biggest absolute leak**, then check the payoff.
- ✍️ Write every metric as **numerator, denominator, time window and filter**.

Next up: the **✅ Check**. You'll argue against revenue as a North Star, decompose watch minutes with owners, and find the leak that matters. Off you go! 🎉`,quiz:{q:"Last one! Which North Star best fits a language-learning app?",options:["Monthly revenue","Daily app opens","Daily learners who complete at least one lesson"],answer:2,why:"It counts a value event (actual learning), leads revenue (learners keep subscribing) and is movable by product teams. Revenue lags and can be pushed by annoying upsells; app opens can be inflated by notifications."}}],glossary:[{term:"product-sense interview",meaning:"A job interview that tests whether you understand what makes a product valuable to its users and its business."},{term:"short-video feature",meaning:"A part of an app showing a scrolling feed of short video clips, such as Instagram Reels."},{term:"metric",meaning:"A number that measures something, defined precisely by what it counts, out of what, over what time, and who is excluded."},{term:"North Star",meaning:"Short for North Star metric: the one number a product steers by, like a navigator steering by one fixed star."},{term:"guardrail",meaning:"Short for guardrail metric: something you refuse to let get worse while growing, like food safety in a restaurant."},{term:"funnel",meaning:"An ordered sequence of steps users go through, such as visit, sign up, first post. Some people drop out at each step."},{term:"value exchange",meaning:"Who uses a product and what each side gets from it. A ride app gives riders transport, drivers income, and the company a fee."},{term:"creator",meaning:"Someone who makes and posts content, such as short videos, for others to watch."},{term:"ad",meaning:"A paid advert shown to users; the main way many free apps make money."},{term:"monetise",meaning:"To turn something, such as users' attention, into money, for example by showing ads."},{term:"marketplace",meaning:"A product where buyers and sellers trade with each other, such as a travel booking site or a second-hand goods site."},{term:"subscription",meaning:"Paying regularly (for example monthly) to keep using a product."},{term:"North Star metric",meaning:"The single metric that best captures the value a product delivers to users, used to set the direction for every team."},{term:"leading metric",meaning:"A metric that moves early and predicts what comes later, such as lessons completed today predicting renewals next year."},{term:"lagging metric",meaning:"A metric that only shows results after the fact, such as revenue or renewals."},{term:"value event",meaning:"A moment when a user actually gets what they came for, such as a night booked or a lesson completed."},{term:"revenue",meaning:"The money a business takes in from sales or ads, before costs are taken off."},{term:"output metric",meaning:"A result you care about but can't directly control, such as revenue or the North Star itself."},{term:"ad load",meaning:"How many ads appear in a product, such as one ad every five videos."},{term:"view",meaning:"One time a video starts playing for a user, whether or not they really watch it."},{term:"autoplay",meaning:"When the next video starts playing by itself, without the viewer choosing it."},{term:"clickbait",meaning:"A misleading title or picture designed to get a tap, which then disappoints."},{term:"vanity metric",meaning:"A metric that looks impressive and goes up without real value being delivered, such as downloads or raw views."},{term:"watch minutes",meaning:"The total minutes users spend watching videos in a period, such as a week."},{term:"decompose",meaning:"To split a number into parts that add or multiply up to it, so you can see which part moved."},{term:"input metric",meaning:"A driver of the North Star that a team can directly influence, such as sessions per viewer."},{term:"session",meaning:"One visit to a product, from opening it to leaving."},{term:"breadth",meaning:"Growing usage by getting more users."},{term:"frequency",meaning:"Growing usage by getting each user to visit more often."},{term:"depth",meaning:"Growing usage by getting more use out of each visit."},{term:"metric tree",meaning:"A picture of the North Star at the top with its input metrics underneath, adding or multiplying up to it."},{term:"owner",meaning:"The team whose work directly moves a given metric and who answers for it."},{term:"growth team",meaning:"The team that works on bringing in new users and winning back ones who stopped."},{term:"lapsed user",meaning:"Someone who used to be an active user but stopped using the product."},{term:"recommendations",meaning:"The system (and team) that picks which item, such as which video, to show each user next."},{term:"ranking",meaning:"Another name for recommendations: ordering items so the ones a user will most likely enjoy come first."},{term:"retention",meaning:"The share of users who come back after a period of time."},{term:"guardrail metric",meaning:"A metric that must not get worse while you push the North Star up, such as crash rate or user reports."},{term:"28-day retention",meaning:"The share of users still active 28 days later; a check that short-term gains aren't burning people out."},{term:"crash rate",meaning:"How often the app breaks and suddenly closes, usually per number of sessions."},{term:"launch",meaning:"Releasing a new feature or change to users."},{term:"spam",meaning:"Junk content or fake accounts created to send unwanted messages."},{term:"gaming a metric",meaning:"Making a number go up without creating real value, such as autoplaying videos to inflate views."},{term:"counter-metric",meaning:"A metric chosen specifically to catch someone gaming another metric."},{term:"completion rate",meaning:"The share of views where the viewer watched the video to the end."},{term:"opt-out",meaning:"A user switching something off, such as turning off an app's notifications."},{term:"DAU",meaning:"Daily active users: the number of distinct people active in a product on a given day."},{term:"step rate",meaning:"Also called conversion rate: the share of users at one funnel step who reach the next step."},{term:"cumulative rate",meaning:"The share of users from the very top of the funnel who reach a given step."},{term:"denominator",meaning:"The bottom of a fraction: the 'out of what' number, such as users who reached the previous step."},{term:"time window",meaning:"The period a metric covers or allows, such as one day or within 7 days."},{term:"de-duplication",meaning:"Removing repeat counts so each user is counted only once per stage."},{term:"users lost",meaning:"How many people drop out between two funnel steps: users at the earlier step minus users at the later one."},{term:"absolute leak",meaning:"The number of people lost at a funnel step, as opposed to the percentage lost."},{term:"payoff",meaning:"What an improvement would actually be worth, such as how many extra people reach the end of the funnel."},{term:"caveat",meaning:"A warning attached to a conclusion about what might make it less certain."},{term:"lower intent",meaning:"Less determined to finish; people who drop out early are often less committed than those who continue."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"A popular programming language that reads almost like English; widely used for data work."},{term:"list",meaning:"Items kept in order inside square brackets, like [1, 2, 3]."},{term:"variable",meaning:"A name that holds a value so you can use it later, like a labelled jar."},{term:"tuple",meaning:'A small fixed bundle of values in round brackets, like ("started signup", 40000).'},{term:"index",meaning:"A position number in a list, counting from 0: item 0 is the first, item 1 the second."},{term:"for loop",meaning:"Code that repeats the indented lines once for each value, such as each step of a funnel."},{term:"len",meaning:"A Python tool that counts the items in a list: len of a five-stage list is 5."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(1, 5) gives 1, 2, 3, 4."},{term:"f-string",meaning:"Python text written with an f before the quotes, where {} holes are filled with values, optionally formatted."},{term:"numerator",meaning:"The top of a fraction: what you are counting."},{term:"filter",meaning:"A rule saying who or what is left out of a metric, such as employee and test accounts."},{term:"UTC",meaning:"Coordinated Universal Time: the world's reference clock, used so everyone agrees on dates."},{term:"dashboard",meaning:"A screen of charts and headline numbers that a business checks regularly."}]};export{e as default};
