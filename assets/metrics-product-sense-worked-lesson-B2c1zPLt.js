const e={id:"metrics-product-sense-worked-lesson",unitId:"metrics-product-sense",order:1,title:"Define a metric before explaining movement",summary:"A metric can move because users changed, because the measurement changed, or because the mix of users changed, and only the first is a product story. This lesson shows how to define day-seven retention precisely enough that two analysts agree, using six users whose retention ranges from 33 to 67 percent depending on the definition. It then works a retention drop after an acquisition campaign question by question, separating mix shift from rate change with runnable code.",keyPoints:["Define a metric by its eligible population, event, time window and unit before explaining any movement.","Day-seven retention hides decisions: when the cohort starts, what counts as return activity, calendar day versus 24-hour window, and excluding cohorts that have not had a full observation window.","Check instrumentation, pipeline and definition changes first, because many sudden movements are measurement changes.","Compare retention within each channel, device or country before and after, and check whether the share of low-retention segments grew.","Stable within-segment rates with a shifted mix means composition, not behaviour; Simpson's paradox lets the total fall while every segment improves.","Separate mix and rate effects with two counterfactuals, and avoid telling a story first, which anchors you on a false cause."],body:"",resources:[],video:{youtubeId:"nPJKFWMiIC8",title:"Crack Metric/Business Case/Product Sense Problems for Data Scientists | Data Science Interviews",channel:"Emma Ding"},check:[{q:"Define day-seven retention precisely enough that two analysts would get the same number. What decisions are hidden in the definition?",rubric:["Eligible population and when the cohort starts","What counts as return activity (any open, or a meaningful action)","Whether day seven is a calendar day or a 24-hour window","Exclude cohorts that have not yet had a full observation window"]},{q:"Overall retention fell after an acquisition campaign. Explain how you distinguish weaker retention within channels from a change in channel mix.",rubric:["Compare retention within each channel before and after the campaign","Check whether the share of users from low-retention channels grew","If within-channel rates are stable but mix shifted, the cause is composition, not behaviour","Check instrumentation first in case logging changed"]},{q:"Why does the lesson say to check instrumentation and cohort composition before explaining a metric movement with a product story?",rubric:["Many sudden movements are logging, pipeline or definition changes","Composition shifts can move an aggregate without any user changing behaviour (Simpson's paradox)","Comparing within device, channel or geography isolates real behaviour change","Telling a story first risks anchoring on a false cause"]}],bites:[{emoji:"📉",title:'"Users hate the new onboarding!" ...or do they?',body:`A message pops up from a **product manager** (PM: the person who decides what a product should do next):

> *"Day-seven retention dropped from 42 to 36 percent after the marketing campaign. Users hate the new **onboarding**. Can you confirm?"*

(**Onboarding** is the set of welcome screens a new user goes through when they first open an app. A **marketing campaign** is a burst of advertising to bring in new users.)

It's very tempting to start hunting for proof that users hate the onboarding. Every app has *some* complaints, so you'd find them. 🙈 But two questions come first:

1. **What exactly does "day-seven retention" mean** in this company's numbers?
2. **Did the users change, or did *which* users we measured change?**

A **metric** is a number that measures something about a product, defined precisely. In this lesson you'll learn to:
- define a metric so tightly that two analysts get the **same** number (you'll see one metric give 33, 50 or 67 percent on the same six people!),
- check the **measurement** before believing the movement,
- separate a change *within* groups of users from a change in the *mix* of groups, including a famous paradox where every group improves and the total still falls,
- and write the answer to the PM in a few clear sentences.

No maths beyond percentages and averages, and every term gets explained as it shows up. Let's investigate. 🔎`,words:["product manager","onboarding","marketing campaign","metric"],quiz:{q:"Before looking for evidence that users hate the onboarding, what should you pin down first?",options:["Which competitor launched a better app","Exactly how the metric is defined, and whether the group of users being measured changed","How many complaints were posted online"],answer:1,why:"If the definition or the group of users changed, the number can move with no change in how anyone feels about onboarding. Complaints exist for every product, so finding some proves nothing."}},{emoji:"🏫",title:"Three reasons a number moves",explain:{what:"A metric can move for three reasons: users behaved differently, the measurement changed, or the mix of users being measured changed.",how:"Behaviour change is a real change in what people do. Measurement change is a change in how events are recorded or counted. Composition change shifts the overall average because more people sit in a higher- or lower-scoring group.",why:"Only behaviour change is a product story. The other two move numbers with no change in anyone's experience, so you must rule them out before explaining anything."},body:`Imagine a school reports that its **average** exam score fell (the average, or mean: add up all the scores and divide by how many there are). Before blaming the teachers, you'd ask:

- **Did the exam or the marking scheme change?** Then the number moved because the *measurement* changed.
- **Did the school admit a big new group of students who'd missed a year of school?** Then every existing classroom could be doing as well as ever, and the average would *still* fall, because the *mix* of students changed.
- **Did the students actually learn less?** Only this one is about teaching.

Metrics work exactly the same way. A number can move because:

| reason | what happened | a product story? |
|---|---|---|
| **behaviour change** | users really did something different | yes ✅ |
| **measurement change** | the way we record or count changed | no |
| **composition change** | the *mix* of people being measured changed | no |

**Composition** (or **mix**) means what share of the users comes from each group. "90 percent found us on their own, 10 percent came from ads" is a mix.

Let's see the mix effect with tiny numbers. Classroom A always averages 80, classroom B always averages 50:

\`\`\`text
Last year:  80 students in A, 20 in B  ->  (80 x 80 + 20 x 50) / 100 = 74
This year:  50 students in A, 50 in B  ->  (50 x 80 + 50 x 50) / 100 = 65
\`\`\`

Nobody taught worse. Both classrooms scored *exactly* the same as before. The average fell 9 points purely because more students sat in the lower-scoring classroom. 🤯

Only the first reason deserves a product story. So the job is to rule out the other two first.`,words:["average","behaviour change","measurement change","composition"],quiz:{q:"Classroom A averages 90 and classroom B averages 60, both unchanged. Last year 50 of 100 students were in B; this year 75 of 100. What happened to the overall average?",options:["It stayed at 75","It rose, because B grew","It fell from 75 to 67.5"],answer:2,why:"Last year (50 × 90 + 50 × 60) / 100 = 75. This year (25 × 90 + 75 × 60) / 100 = 67.5. A pure mix change: neither classroom changed, but more students are in the lower-scoring one."}},{emoji:"📏",title:"What a metric really needs: four parts",explain:{what:"A metric is fully defined only when it states its eligible population, the event that counts, the time window, and the unit being counted.",how:"Answer four questions: who can be counted, what action counts, over what time, and whether you count people or actions. DAU, for example, counts distinct people who did the event on one day.",why:"Each part is a decision that changes the number (2 versus 6 for the same day). Stating all four lets two analysts get the same value and stops arguments about whose number is right."},body:`"Active users" sounds obvious. It isn't. A metric is only properly defined when you've said four things:

| part | the question it answers | example |
|---|---|---|
| **eligible population** | who is allowed to be counted at all? | real accounts, not employees or test accounts |
| **event** | what action counts? | opened the app? sent a message? |
| **time window** | over what stretch of time? | one day, one week |
| **unit** | what are we counting? | distinct people, or actions? |

An **active user** is a user who did a qualifying action (the event) in a period. So:

- **DAU** (daily active users) = the number of **distinct** people (each counted once, however many times they acted) who did the event on a given day.
- **WAU** and **MAU** are the weekly and monthly versions.

Watch how the unit changes the answer. On Monday, Ana opens the app 5 times and Ben once:

\`\`\`text
unit = distinct people:  Ana, Ben          -> DAU = 2
unit = opens:            5 + 1             -> 6 "actives"?!
\`\`\`

Same day, same people, numbers 2 and 6. Each part of the definition is a decision, and each decision changes the number.

Why insist on all four? Because two analysts who skip them will compute different values, argue about who's right, and both be "correct". A precise definition turns the metric into something everyone can check. 🧾`,words:["eligible population","event","time window","unit","active user","DAU","distinct"],quiz:{q:"On Tuesday, Ana opens the app 3 times, Ben twice, and Cleo zero times. What is DAU?",options:["5","3","2"],answer:2,why:"DAU counts distinct people who were active: Ana and Ben, so 2. Five is the number of opens (the wrong unit), and Cleo didn't open the app, so she isn't active."}},{emoji:"🏋️",title:"Retention and cohorts",explain:{what:"Retention is the share of users who come back after some time; a cohort is a group who started at the same time; D7 retention is the share of a cohort active again seven days later.",how:"Pick a cohort (everyone who signed up on 1 July), count how many were active seven days later (8 July), and divide by the cohort's size: 40 ÷ 100 = 40 percent.",why:"Following a cohort compares like with like. D7 is an early sign of whether new users find the product worth returning to, which tells you whether the money spent acquiring them pays off."},body:`Think of a gym. 🏋️ In January, 100 people sign up. In February, how many still come? That's **retention**: the share of users who **come back** after some time.

To measure it fairly, you follow a **cohort**: a group of users who share a starting point, like "everyone who signed up on 1 July". It's like a school year group: they started together, so you follow them together. Mixing people who joined on different days would be unfair: someone who joined yesterday hasn't had a chance to come back yet.

**Day-seven retention** (often written **D7 retention**) is:

> the share of a cohort who are active again **seven days** after they started.

A tiny example:

\`\`\`text
cohort:    100 users signed up on 1 July
returned:  40 of them were active on 8 July (seven days later)
D7 retention = 40 / 100 = 40 percent
\`\`\`

Why do companies obsess over it? Getting a new user usually costs money (ads, promotions). If they never come back, that money is wasted. D7 retention is an early signal of whether people find the product worth returning to: early enough to act on, unlike waiting months.

But look at that definition again: *"active again seven days after they started"*. **Started** when? **Active** meaning what? **Seven days** measured how? Those innocent words hide four decisions, and each one can swing the number wildly. The next four cards take them one at a time. 🔍`,words:["retention","cohort","D7 retention"],quiz:{q:"A cohort of 250 users signed up on 3 March; 60 were active on 10 March. What is their D7 retention?",options:["24 percent","60 percent","4 percent"],answer:0,why:"60 ÷ 250 = 0.24, so 24 percent. Sixty is the count of returners, not the share, and 4 percent divides the wrong way."}},{emoji:"🕰️",title:"Hidden decision 1: who's in, and when does the clock start?",explain:{what:"The first hidden decision: who is eligible for the cohort, and the moment their clock starts.",how:"Exclude employee, test and bot accounts, choose the start event (install, account creation or finished onboarding), and choose the clock (usually UTC) for deciding which date someone signed up.",why:"Each choice changes who's in the cohort. Bots drag retention down, a later start event pushes it up, and mixed time zones put people in the wrong cohort, all with no change in behaviour."},body:`**Who is in the cohort?** That's the eligible population again. Common exclusions:
- **employee accounts** (staff testing their own app),
- **test accounts** (fake accounts made for checking features),
- **bots**: automated programs pretending to be users, for example to send spam.

Leave bots in, and a burst of bot sign-ups that never return makes retention plunge for no human reason. 🤖

**When does the clock start?** Three reasonable choices:

| clock starts at... | who gets in |
|---|---|
| app **install** (putting the app on a phone) | everyone who installed, even if they never made an account |
| account creation | people who made an account |
| finishing onboarding | only people who got through the welcome screens |

Each gives a different cohort. "Finishing onboarding" leaves out people who quit halfway, who are exactly the people least likely to return, so it gives a **higher** retention. If someone switches from "install" to "finished onboarding", retention jumps with nobody behaving differently.

**Which clock, literally?** Dates depend on the time zone. **UTC** ("Coordinated Universal Time") is the world's reference clock that companies often use so everyone agrees on dates. A user who signs up at 11 p.m. on 1 July in New York has already signed up on **2 July** in UTC. Use local time for some users and UTC for others, and people land in the wrong cohort.

So the first piece of the definition sounds like: *"accounts created that UTC date, excluding employee, test and flagged bot accounts."*`,words:["bot","test account","install","UTC"],quiz:{q:'A team changes the cohort start from "installed the app" to "finished onboarding". What happens to D7 retention?',options:["It goes up, because people who quit onboarding (unlikely to return) are no longer counted","It goes down, because fewer people are counted","Nothing, because the users are the same"],answer:0,why:"Dropping the people who gave up during onboarding removes many non-returners from the bottom of the fraction, so the share retained rises. Fewer people counted doesn't by itself mean a lower share."}},{emoji:"👆",title:"Hidden decision 2: what counts as coming back?",explain:{what:"The second hidden decision: which activity counts as a return, either any app open or only a meaningful action like viewing content.",how:"Write down the qualifying event. 'Any open' counts a one-second notification tap; 'meaningful action' counts only users who did something that shows real use.",why:"'Any open' can be inflated by notifications (30 percent became 45 in the example) without users getting any value, so requiring a meaningful action makes the metric track what you care about."},body:`On day seven, which of these users "came back"?

- Priya opened the app, read three articles and left a comment.
- Sam got a **push notification** (a pop-up message an app sends to your phone's lock screen), tapped it by accident, and closed the app after one second.

Under **"any open"**, both count. Under **"a meaningful action"** (doing something that shows real value, such as viewing content or sending a message), only Priya counts.

Why does it matter? Because "any open" is easy to **inflate**: push it up without anyone getting more value. Watch:

\`\`\`text
cohort: 1,000 users. 300 return on day seven on their own.
team sends a burst of push notifications on day seven;
150 extra users tap one and close the app.

"any open":          (300 + 150) / 1,000 = 45 percent
"meaningful action":  300 / 1,000        = 30 percent
\`\`\`

Retention "rose" 15 points under the loose definition, but nobody is getting more out of the product. 📣 If the dashboard switches between definitions (or notifications are paused), you'll see big swings that mean nothing.

That's why many companies require a **meaningful action** for retention. The trade-off: you have to agree what "meaningful" means, and write it down. Our definition so far: *"...the share with at least one content view..."*`,words:["push notification","meaningful action","inflate"],quiz:{q:'Under "any open", D7 retention is 52 percent; under "meaningful action", 38 percent. What do the 14 points in between represent?',options:["Users who returned but did nothing meaningful, such as one-second notification taps","Users who never returned","A calculation error"],answer:0,why:"Both numbers count the same cohort; the gap is users whose only day-seven activity didn't qualify as meaningful. They opened the app but didn't use it, which is why 'any open' is easier to inflate."}},{emoji:"📅",title:'Hidden decision 3: what does "day seven" mean?',explain:{what:"The third hidden decision: whether 'day seven' is a calendar day, a 24-hour window, or any day up to seven (rolling).",how:"Calendar day checks the date seven days after the signup date. The 24-hour window checks for activity 168 to 192 hours after the exact signup time. Rolling counts activity on any of days 1 to 7.",why:"The same visit can count under one rule and not another (154 hours: yes on the calendar, no in the window). Switching rules moves the metric with no change in users."},body:`Three common versions, each a different number:

**1. Calendar day.** The user was active on the calendar date seven days after their signup date. Signup day is day 0. Signed up any time on 1 July? Day seven is the whole of **8 July**, midnight to midnight.

**2. 24-hour window.** The user was active between **168 and 192 hours** after their *exact* signup time. Where do those numbers come from? 7 days × 24 hours = **168** hours; 8 days × 24 = **192**. So it's "the 24 hours that start exactly 7 days after you signed up".

**3. On or before day seven** (sometimes called **rolling retention**): active on *any* day from day 1 to day 7. Coming back on day 2 counts. This one is always **at least as high** as the other two, because it accepts more days.

Here's where the first two disagree. Signup at **11 p.m. on 1 July**, return at **9 a.m. on 8 July**:

\`\`\`text
calendar day:    8 July is day seven            -> counts ✅
24-hour window:  1 Jul 23:00 to 8 Jul 09:00
                 = 6 days + 10 hours
                 = 6 x 24 + 10 = 154 hours      -> below 168, too early ❌
\`\`\`

Same person, same visit, opposite answers. 😵 Late-night sign-ups get a "short" calendar day seven, and early-morning sign-ups get a "long" one.

There's no single right choice. Calendar days are simpler to explain on a dashboard; 24-hour windows treat everyone's elapsed time equally. What's *wrong* is not saying which one you use.`,words:["calendar day","24-hour window","rolling retention"],quiz:{q:"Someone signed up at 8 a.m. on 1 July and returned at 6 a.m. on 9 July. Under the 24-hour window rule, do they count?",options:["No, because 9 July is day eight on the calendar","Yes: that's 7 days and 22 hours, 190 hours, inside 168 to 192","No, because it's more than 168 hours"],answer:1,why:"From 1 July 08:00 to 9 July 06:00 is 7 days and 22 hours: 168 + 22 = 190 hours, inside the 168 to 192 window. On the calendar rule they'd miss (9 July is day eight), which is exactly how the two definitions disagree."}},{emoji:"⏳",title:"Hidden decision 4: don't grade unfinished exams",explain:{what:"An observation window is the time you must wait before a metric can be measured; an incomplete cohort is one that hasn't had its full window yet.",how:"For D7, a cohort is complete only once its seventh day has fully ended. Leave out every cohort whose day seven is today or later.",why:"Incomplete cohorts count everyone as 'not retained', so the chart dives at the end and fakes a drop. Excluding them is the fourth decision in a precise definition."},body:`To know whether someone came back on day seven, you have to **wait until day seven is over**. The waiting time a metric needs before it can be measured is its **observation window**.

Now the trap. Today is **5 July**. Your chart shows D7 retention for every cohort, including **1 July's**. But 1 July's day seven is **8 July**, which hasn't happened yet! Nobody in that cohort *could* have returned on day seven, so they all count as "not retained":

\`\`\`text
cohort    its day seven    finished by 5 July?   reported D7
28 June   5 July           no (still in progress)  far too low
1 July    8 July           no                      0 percent
4 July    11 July          no                      0 percent
\`\`\`

The line on the chart dives to zero at the end, and someone panics. 😱 That's an **incomplete cohort**: one that hasn't had its full observation window. **Exclude them**, and only report cohorts whose day seven has fully ended.

Put all four decisions together and you get a definition two analysts would compute identically:

> "D7 retention for a signup date is: among accounts created that UTC date (excluding employee, test and flagged bot accounts), the share with at least one content view on the UTC calendar date seven days later. Only cohorts whose day seven has fully ended are reported."

Check it covers everything: eligible population and cohort start ✅, what counts as a return ✅, calendar day versus window ✅, incomplete cohorts excluded ✅. That one sentence is what interviewers want when they ask *"how would you define retention?"*`,words:["observation window","incomplete cohort"],quiz:{q:"Today is 10 July. Which is the most recent cohort whose D7 retention you can report?",options:["9 July","3 July","2 July"],answer:2,why:"2 July's day seven was 9 July, which has fully ended. 3 July's day seven is today, 10 July, still in progress, so its number would be too low. 9 July's day seven isn't until 16 July."}},{emoji:"🧮",title:"Worked example: six users, calendar rule",explain:{what:"A hand-worked check of D7 retention for six users under the calendar-day rule, with and without the meaningful-action requirement.",how:"For each user, ask whether they returned on 8 July (day seven for a 1 July signup). Count the yeses and divide by six; then repeat, removing users whose only return wasn't meaningful.",why:"Working it by hand shows that each definition decision changes who counts: 67 percent with any open, 50 percent with meaningful actions only."},body:`Time to feel how much the definition matters. Six users signed up on 1 July. Here's every return visit they made:

| user | signed up | returned | what they did |
|---|---|---|---|
| u1 | 1 Jul 23:00 | 8 Jul 09:00 | viewed content |
| u2 | 1 Jul 08:00 | 9 Jul 06:00 | viewed content |
| u3 | 1 Jul 12:00 | 8 Jul 15:00 | viewed content |
| u4 | 1 Jul 10:00 | 3 Jul 11:00 | viewed content |
| u5 | 1 Jul 09:00 | 8 Jul 10:00 | tapped a notification only |
| u6 | 1 Jul 22:00 | 8 Jul 20:00 | viewed content |

**Calendar day rule:** did they return on **8 July**? Go user by user:

| user | returned on | 8 July? |
|---|---|---|
| u1 | 8 July | yes ✅ |
| u2 | 9 July | no (day eight) |
| u3 | 8 July | yes ✅ |
| u4 | 3 July | no (day two) |
| u5 | 8 July | yes ✅ |
| u6 | 8 July | yes ✅ |

4 of 6 = **67 percent** (4 ÷ 6 = 0.667).

Now add the **meaningful action** rule on top: u5 only tapped a notification, so u5 drops out. That leaves u1, u3 and u6: 3 of 6 = **50 percent**.

Same six people, same visits, and we've already got two answers. 👀 Next card: the 24-hour window.`,quiz:{q:'Under the calendar rule with "any open", which users count as retained?',options:["u1, u2, u3, u6","u1, u3, u5, u6","u2, u3, u5"],answer:1,why:"Those four returned on 8 July. u2 returned on 9 July (day eight) and u4 on 3 July (day two). u5 counts because 'any open' accepts a notification tap."}},{emoji:"⏱️",title:"Same six users, 24-hour window",explain:{what:"The same six users under the 24-hour window rule, completing all four combinations of definition choices.",how:"Count the hours from each exact signup time to the return (days × 24 + extra hours) and keep users between 168 and 192 hours. Then drop non-meaningful returns.",why:"Seeing 33, 50, 50 and 67 percent from identical behaviour makes the point unforgettable: a definition change alone can look like a dramatic drop."},body:`**24-hour window rule:** did they return between 168 and 192 hours after their exact signup time? Count the hours for each:

| user | signup to return | hours | in 168 to 192? |
|---|---|---|---|
| u1 | 1 Jul 23:00 to 8 Jul 09:00 = 6 days 10 h | 6 × 24 + 10 = 154 | no, too early |
| u2 | 1 Jul 08:00 to 9 Jul 06:00 = 7 days 22 h | 168 + 22 = 190 | yes ✅ |
| u3 | 1 Jul 12:00 to 8 Jul 15:00 = 7 days 3 h | 168 + 3 = 171 | yes ✅ |
| u4 | 1 Jul 10:00 to 3 Jul 11:00 = 2 days 1 h | 48 + 1 = 49 | no |
| u5 | 1 Jul 09:00 to 8 Jul 10:00 = 7 days 1 h | 168 + 1 = 169 | yes ✅ |
| u6 | 1 Jul 22:00 to 8 Jul 20:00 = 7 days minus 2 h | 168 − 2 = 166 | no, too early |

3 of 6 = **50 percent**. With meaningful actions only, u5 drops out: u2 and u3, 2 of 6 = **33 percent**.

All four answers together:

| definition | retained users | D7 retention |
|---|---|---|
| calendar day, any open | u1, u3, u5, u6 | 67% |
| calendar day, meaningful action | u1, u3, u6 | 50% |
| 24-hour window, any open | u2, u3, u5 | 50% |
| 24-hour window, meaningful action | u2, u3 | 33% |

Same six people, same behaviour, and "D7 retention" ranges from **33 to 67 percent**. 🤯 Notice u2 and u6 swap sides between rules: u6 counts on the calendar but is 2 hours short in the window; u2 misses the calendar day but lands at hour 190.

The lesson: if last month's dashboard used one definition and this month's another, you'd see a huge "drop" (67 to 33!) with no change in users at all.`,quiz:{q:'If a dashboard silently switched from "calendar day, any open" to "24-hour window, meaningful action", what would these six users show?',options:["No change, since behaviour is the same","A rise from 33 to 67 percent","A fall from 67 to 33 percent"],answer:2,why:"Calendar plus any open gave 67 percent; window plus meaningful gave 33 percent. That 34-point 'drop' is purely a measurement change, which is why you check definitions before telling a story."}},{emoji:"🐍",title:"Checking it with code, part 1: the data",explain:{what:"The six users stored as Python data: a dictionary of signup times, a list of return visits, and a helper function that turns text into real dates.",how:"The dictionary maps each user to a signup time; each tuple in the list holds (user, return time, meaningful?). The parse function uses strptime with a year-month-day pattern to convert text into a datetime.",why:"Writing the data down exactly is how you make a definition checkable, and dates must be real datetimes (not text) before you can count hours between them."},body:'**Code** is a set of instructions for a computer, written in a **programming language**. **Python** is one that reads almost like English. Here\'s how the six users look as Python data:\n\n```python\nfrom datetime import datetime, timedelta\n\nsignups = {\n    "u1": "2024-07-01 23:00", "u2": "2024-07-01 08:00", "u3": "2024-07-01 12:00",\n    "u4": "2024-07-01 10:00", "u5": "2024-07-01 09:00", "u6": "2024-07-01 22:00",\n}\n# (user, time, meaningful?) - meaningful means more than a notification tap\nreturns = [\n    ("u1", "2024-07-08 09:00", True), ("u2", "2024-07-09 06:00", True),\n    ("u3", "2024-07-08 15:00", True), ("u4", "2024-07-03 11:00", True),\n    ("u5", "2024-07-08 10:00", False), ("u6", "2024-07-08 20:00", True),\n]\n\ndef parse(text):\n    return datetime.strptime(text, "%Y-%m-%d %H:%M")\n```\n\n- Line 1 borrows two tools from Python\'s built-in date toolkit: **datetime** (a date plus a time of day) and **timedelta** (a length of time, like "7 days" or "168 hours").\n- `signups = { ... }` makes a **dictionary**: a set of *key: value* pairs, like a phone book. The key `"u1"` looks up the value `"2024-07-01 23:00"`. `signups` is a **variable**: a name holding a value.\n- Text in quotes is a **string** (Python\'s word for text).\n- A line starting with `#` is a **comment**: a note for humans that the computer ignores.\n- `returns = [ ... ]` is a **list** (items in order). Each item is a **tuple**: a small fixed bundle of values in round brackets, here (user, time, meaningful?). `True` and `False` are Python\'s yes and no.\n- `def parse(text):` creates a **function**: a named, reusable recipe. Give it some text, and `return` hands back the result.\n- `datetime.strptime(text, "%Y-%m-%d %H:%M")` reads text as a date using a pattern: `%Y` year, `%m` month, `%d` day, `%H` hour, `%M` minute. So `"2024-07-01 23:00"` becomes a real date-and-time you can subtract from another.\n\nWhy convert at all? Text can\'t be subtracted: "8 Jul 09:00" minus "1 Jul 23:00" means nothing to a computer until both are real dates.',words:["code","programming language","Python","datetime","timedelta","dictionary","variable","string","comment","list","tuple","function","return"],quiz:{q:'What does `parse("2024-07-08 09:00")` give back?',options:["The text unchanged","A real date-and-time: 8 July 2024 at 9 a.m.","The number of hours since signup"],answer:1,why:"parse uses strptime with the pattern year-month-day hour:minute to turn the text into a datetime, which can then be compared and subtracted. Hours since signup come later, by subtracting two datetimes."}},{emoji:"🔁",title:"Checking it with code, part 2: the rules",explain:{what:"The rules as a Python function that decides, for one user, whether they count as retained under a chosen definition, plus a loop that runs all four definitions.",how:"The function goes through the return visits one by one, skips the irrelevant ones, and checks either 'same date as signup plus 7 days' or 'between 168 and 192 hours later'. The outer for loop counts passing users and divide by six.",why:"Code makes the definition unambiguous and repeatable: two analysts running it get the same 67, 50, 50 and 33 percent, which is the whole point of defining a metric precisely."},body:`\`\`\`python
def d7_retained(user, window, meaningful_only):
    start = parse(signups[user])
    for who, when, meaningful in returns:
        if who != user or (meaningful_only and not meaningful):
            continue
        t = parse(when)
        if window == "calendar" and t.date() == start.date() + timedelta(days=7):
            return True
        if window == "24h" and timedelta(hours=168) <= t - start < timedelta(hours=192):
            return True
    return False

for window in ["calendar", "24h"]:
    for meaningful_only in [False, True]:
        kept = [u for u in signups if d7_retained(u, window, meaningful_only)]
        rate = len(kept) / len(signups)
        print(f"{window:8} meaningful_only={meaningful_only!s:5} {kept} {rate:.0%}")
\`\`\`

- \`d7_retained\` answers *"is this user retained under this rule?"* It looks up their signup time.
- \`for who, when, meaningful in returns:\` is a **for loop**: it repeats the indented lines once per return visit, unpacking each tuple into three names.
- \`if ... continue\` skips visits by other users (\`!=\` means "not equal"), and skips non-meaningful visits when \`meaningful_only\` is True.
- The calendar rule compares **dates only**: is the visit's date equal to signup date plus 7 days? (\`==\` means "is equal to".)
- The window rule subtracts times (\`t - start\` gives a timedelta) and checks it's at least 168 hours and under 192.
- If no visit qualifies, \`return False\`.
- The two \`for\` lines at the bottom try all four rule combinations. \`[u for u in signups if ...]\` builds a list of users who pass. \`len(...)\` counts items, so the rate is kept ÷ 6. \`print(f"...")\` shows a line on screen, with \`{rate:.0%}\` turning 0.667 into \`67%\`.

Output (I ran it):

\`\`\`text
calendar meaningful_only=False ['u1', 'u3', 'u5', 'u6'] 67%
calendar meaningful_only=True  ['u1', 'u3', 'u6'] 50%
24h      meaningful_only=False ['u2', 'u3', 'u5'] 50%
24h      meaningful_only=True  ['u2', 'u3'] 33%
\`\`\`

Exactly the hand-worked table. ✅ A definition written as code can't be misread.`,words:["for loop","!=","==","len","print"],quiz:{q:"In the window rule, why is the check `168 hours <= t - start < 192 hours` rather than `t - start == 168 hours`?",options:["Because subtracting times is inaccurate","Because day seven is a 24-hour stretch: any return from hour 168 up to (not including) hour 192 counts","Because 192 is the number of users"],answer:1,why:"The window is a whole 24-hour span starting exactly 7 days after signup. Requiring exactly 168 hours would only count someone who returned at that precise minute, which almost nobody does."}},{emoji:"🔧",title:"Back to the PM. Question 1: did the measurement change?",explain:{what:"The first question in any metric investigation: did the way we record, move or calculate the number change?",how:"Check app releases for renamed or removed events, changes to the calculation or bot filter, whether recent cohorts are complete, and whether a second source like server logs shows the same drop.",why:"Many sudden movements are measurement changes. Ruling them out first is cheap and stops a team chasing a product problem that doesn't exist."},body:`Now the real case. Overall D7 retention fell from **42.5 to 36.0 percent** after a campaign of ads on social media. Before any product story, ask four questions, in order. First: **did the measurement change?**

Every number on a dashboard comes from a chain of machinery:

\`\`\`text
user taps the app  ->  app records an "event"  ->  data pipeline moves it  ->  dashboard calculation
                       (instrumentation)            into tables              (definition)
\`\`\`

- **Instrumentation** is the recording code inside the app that writes down events ("app opened", "content viewed"). If it breaks or changes, metrics move without users doing anything different.
- The **data pipeline** is the chain of automatic jobs that moves recorded events into the tables dashboards read. A late or failed job looks like a drop.

What to check:
1. Did an **app release** (a new version of the app) rename or remove the event that counts as a return? A **bug** (a mistake in code) like that makes returns "disappear".
2. Did the retention calculation, or the bot filter, change?
3. Are the latest cohorts **complete** (have they had their full seven days)?
4. Does the drop appear in a **second source**, such as **server logs** (the records kept by the company's own computers that the app talks to)? If server logs show users returning as normal, the problem is in the recording, not the users.

Here, suppose all of these check out: same definition, complete cohorts, and raw event counts per platform are normal. ✅ The measurement is fine, so on to question 2.

Why first? Because it's cheap, and because a logging bug explained as "users hate onboarding" would send a whole team redesigning screens that were never the problem. 🛠️`,words:["instrumentation","data pipeline","app release","bug","server logs"],quiz:{q:"The dashboard shows D7 down 6 points, but server logs show the same share of users coming back as before. What's most likely?",options:["Users really are returning less","The onboarding is broken","A recording or pipeline problem: the app's events aren't reaching the dashboard"],answer:2,why:"If an independent source sees normal returns, the users didn't change; the measurement did. That points to instrumentation (a renamed or missing event) or the pipeline, not to user behaviour."}},{emoji:"🔀",title:"Question 2: did the mix change?",explain:{what:"Splitting the metric by acquisition channel (organic versus paid social) and checking each channel's share of new users before and after.",how:"Compute each channel's rate, then the overall weighted average: retained people ÷ all people. Then compute each channel's share: paid social went from 1,000 of 10,000 (10%) to 6,000 of 15,000 (40%).",why:"If the share of a low-retention channel grows, the overall rate falls even when nobody behaves differently. You can only see that by looking at segments, not the total."},body:`Next, split the cohorts by **acquisition channel**: where each user came from.
- **Organic**: found the app themselves (app store search, word of mouth).
- **Paid social**: clicked an ad on a social media site. That's what the campaign bought.

Each channel is a **segment**: a subgroup of users.

| | organic users | organic D7 | paid social users | paid social D7 | overall D7 |
|---|---|---|---|---|---|
| before campaign | 9,000 | 45% | 1,000 | 20% | 42.5% |
| after campaign | 9,000 | 46% | 6,000 | 21% | 36.0% |

Check the overall figures by hand. The overall rate is a **weighted average**: each channel's rate counts in proportion to how many users it has. Easiest way: count retained people, then divide by everyone.

\`\`\`text
Before: retained = 9,000 x 0.45 + 1,000 x 0.20 = 4,050 + 200 = 4,250
        overall  = 4,250 / 10,000 = 42.5%
After:  retained = 9,000 x 0.46 + 6,000 x 0.21 = 4,140 + 1,260 = 5,400
        overall  = 5,400 / 15,000 = 36.0%
\`\`\`

Now look at the **mix**, the share of users from each channel:

\`\`\`text
paid social share before:  1,000 / 10,000 = 10%
paid social share after:   6,000 / 15,000 = 40%
\`\`\`

The low-retention channel went from a tenth of new users to **four tenths**. 📈 The campaign worked as a campaign: it brought in 5,000 extra users. They just happen to come from a channel that always retains less.

Notice: 5,400 people were retained after, versus 4,250 before. **More** people came back in total, even though the *percentage* fell.`,words:["acquisition channel","organic","paid social","segment","weighted average"],quiz:{q:"Before: 9,000 organic at 45% and 1,000 paid at 20%. If paid had grown to 9,000 (organic unchanged, rates unchanged), what would overall D7 be?",options:["32.5%","42.5%","65%"],answer:0,why:"Retained = 9,000 × 0.45 + 9,000 × 0.20 = 4,050 + 1,800 = 5,850, out of 18,000 users: 5,850 ÷ 18,000 = 32.5%. Rates didn't change at all; the mix alone pulled the total down."}},{emoji:"🤯",title:"Question 3: Simpson's paradox",explain:{what:"Simpson's paradox is when every segment improves but the total gets worse (or vice versa), because the mix shifted toward a weaker segment.",how:"Compare within-segment rates before and after: here organic rose 45 to 46 and paid social 20 to 21, while overall fell 42.5 to 36.0 because paid social's share jumped from 10 to 40 percent.",why:"It proves a total can move without any user changing behaviour. Stable within-segment rates with a shifted mix means composition, not behaviour, so there's no product story to tell."},body:`Now ask: **did behaviour within each channel change?**

| channel | D7 before | D7 after | change |
|---|---|---|---|
| organic | 45% | 46% | +1 point |
| paid social | 20% | 21% | +1 point |
| **overall** | **42.5%** | **36.0%** | **−6.5 points** |

(A **percentage point** is the plain difference between two percentages: 45% to 46% is +1 point.)

Read that again. **Both channels improved.** The total **fell** by 6.5 points. 🤯

This is **Simpson's paradox**: every segment gets better, yet the total gets worse (or the reverse), because the mix moved toward a weaker segment. It's the extreme form of a **mix shift**: the overall metric moves because the shares of segments changed, not because anyone in them behaved differently. The opposite is a **rate change**: users *within* a segment really do behave differently.

Picture two buckets 🪣: a big one 45% full and a small one 20% full. You top each up a little (46% and 21%), but then pour in a lot more of the second kind. The combined level drops, even though each bucket rose.

How to read the evidence:

| within-segment rates | mix | conclusion |
|---|---|---|
| stable (or up) | shifted toward a weak segment | **composition**, not behaviour |
| down in every segment | stable | **behaviour** changed |
| both moved | both moved | split the effect (next card) |

Here the rates are stable-to-better and the mix shifted hard. So the "drop" is **composition, not behaviour**. Users don't hate the onboarding; if anything they like it slightly more.`,words:["percentage point","Simpson's paradox","mix shift","rate change"],quiz:{q:"Retention fell within EVERY channel by about 5 points, and the channel mix didn't change. What does that say?",options:["Behaviour really changed: look at releases and onboarding changes","It's Simpson's paradox","It's a mix shift"],answer:0,why:"With the mix stable and every segment down, composition can't explain it; users within each group are returning less. That's a real rate change worth a product investigation (after the measurement checks)."}},{emoji:"⚖️",title:"Question 4: how much is mix, how much is rate?",explain:{what:"Two counterfactual numbers split a change into a rate effect (behaviour within segments) and a mix effect (shares of segments).",how:"Old mix with new rates gives the rate effect (43.5 − 42.5 = +1.0); new mix with old rates gives the mix effect (35.0 − 42.5 = −7.5). Together they add to the observed −6.5, apart from any small interaction term.",why:"It puts a size on each explanation, so you can say exactly how much of a drop is composition and how much is real behaviour, instead of arguing in words."},body:`To put numbers on each cause, build two **counterfactuals**: "what if" figures where you change one thing and hold the other fixed.

Shares before: organic 90%, paid 10%. Shares after: organic 60% (9,000 of 15,000), paid 40%.

**What if only behaviour had changed?** Keep the **old mix**, use the **new rates**:

\`\`\`text
0.9 x 46% + 0.1 x 21% = 41.4% + 2.1% = 43.5%
43.5% - 42.5% = +1.0 point      <- the rate effect
\`\`\`

**What if only the mix had changed?** Use the **new mix**, keep the **old rates**:

\`\`\`text
0.6 x 45% + 0.4 x 20% = 27% + 8% = 35.0%
35.0% - 42.5% = -7.5 points     <- the mix effect
\`\`\`

Add them: **+1.0 − 7.5 = −6.5 points**, exactly the observed change. ✅

| effect | size | meaning |
|---|---|---|
| **rate effect** | +1.0 point | users within channels returned slightly *more* |
| **mix effect** | −7.5 points | more users came from the low-retention channel |
| total | −6.5 points | what the dashboard showed |

Usually the two effects don't add up *perfectly*: when both mix and rates move, there's a small leftover called the **interaction term** (the part caused by both changing together). Here it happens to be zero, but don't be alarmed if yours is a fraction of a point.

This is the sentence that wins the room: *"About 7.5 points of mix effect, offset by 1 point of genuine improvement."* It turns a vague worry into two numbers.`,words:["counterfactual","rate effect","mix effect","interaction term"],quiz:{q:"Old mix 50/50, new mix 20/80 (A/B). Rates stayed at A 60%, B 30%. What is the mix effect?",options:["0 points","−9 points","+9 points"],answer:1,why:"Old overall = 0.5 × 60 + 0.5 × 30 = 45%. New mix, old rates = 0.2 × 60 + 0.8 × 30 = 12 + 24 = 36%. 36 − 45 = −9 points. Rates didn't change, so the whole change is mix."}},{emoji:"🐍",title:"The mix-versus-rate split in code",explain:{what:"Python code that computes the overall rates and both counterfactuals from a small table of channels.",how:"Each channel maps to (users, rate). One function makes a weighted average, another turns counts into shares, and two sums mix one period's shares with the other period's rates.",why:"It's the hand calculation made repeatable, so the same split works for dozens of segments without arithmetic slips, and anyone can rerun it to check you."},body:`\`\`\`python
before = {"organic": (9000, 0.45), "paid_social": (1000, 0.20)}
after  = {"organic": (9000, 0.46), "paid_social": (6000, 0.21)}

def overall(groups):
    users = sum(n for n, rate in groups.values())
    retained = sum(n * rate for n, rate in groups.values())
    return retained / users

def shares(groups):
    users = sum(n for n, rate in groups.values())
    return {k: n / users for k, (n, rate) in groups.items()}

old_mix, new_mix = shares(before), shares(after)
old_rate = {k: r for k, (n, r) in before.items()}
new_rate = {k: r for k, (n, r) in after.items()}

old_mix_new_rates = sum(old_mix[k] * new_rate[k] for k in before)
new_mix_old_rates = sum(new_mix[k] * old_rate[k] for k in before)

print(f"overall before {overall(before):.1%}, after {overall(after):.1%}")
print(f"old mix, new rates {old_mix_new_rates:.1%}  (rate effect)")
print(f"new mix, old rates {new_mix_old_rates:.1%}  (mix effect)")
\`\`\`

Output (I ran it):

\`\`\`text
overall before 42.5%, after 36.0%
old mix, new rates 43.5%  (rate effect)
new mix, old rates 35.0%  (mix effect)
\`\`\`

Block by block:
- \`before\` and \`after\` are dictionaries mapping each channel to a pair: (number of users, retention rate).
- \`overall\` is the weighted average: \`sum(...)\` adds up users across channels, then adds up users × rate (retained people), and divides. \`.values()\` means "just the pairs, not the channel names".
- \`shares\` turns user counts into each channel's share of the total, like 1,000 ÷ 10,000 = 0.10.
- \`old_rate\` and \`new_rate\` pull out just the rates.
- The two counterfactual lines multiply one period's shares by the other period's rates and add across channels, the same sums you did by hand.
- \`{...:.1%}\` prints a decimal as a percentage with one decimal place: 0.435 becomes \`43.5%\`.

Why bother coding something you did by hand? With 12 channels × 5 countries, hand sums get error-prone. The code is the same idea at any size. 📐`,quiz:{q:"What does `shares(after)` return for paid_social?",options:["0.4","6000","0.21"],answer:0,why:"shares divides each channel's users by the total: 6,000 ÷ 15,000 = 0.4. 6,000 is the raw count and 0.21 is the retention rate, not the share."}},{emoji:"💬",title:"The answer to the PM (and the anchoring trap)",explain:{what:"The reply to the PM: the finding, the per-channel evidence, the mechanism, the size of each effect, and the real decision for marketing.",how:"Lead with the answer, back it with before-and-after rates per channel, name the composition change, size it (−7.5 mix, +1.0 rate), and point to acquisition cost as the next question.",why:"It turns a scary, wrong story into an accurate one with a clear owner. Following checks before stories protects you from anchoring on the first explanation you heard."},body:`Here's what you'd send back:

> "Retention did not fall because users dislike onboarding. Within every channel, D7 retention slightly *improved* (organic 45 to 46 percent, paid social 20 to 21 percent). The overall number fell because the campaign changed who we acquired: paid social users went from 10 to 40 percent of new signups, and they have always retained at about 20 percent. About 7.5 points of mix effect, offset by 1 point of genuine improvement. The question for marketing is whether these users are still worth their acquisition cost at 21 percent retention."

Why it works, sentence by sentence:
- **Opens with the answer** to the PM's actual question (no, it isn't onboarding).
- **Gives the evidence** with before-and-after numbers per channel.
- **Names the mechanism**: who was acquired changed.
- **Sizes it**: −7.5 mix, +1.0 rate.
- **Hands the real question to the right team**. **Acquisition cost** is what the company spends to gain one new user (ad money ÷ users gained). If paid users cost a lot and only 21 percent stick around, the campaign might not pay for itself. That's a marketing decision, not an onboarding redesign.

Now notice the PM's message *started* with a story: "users hate the new onboarding". That's dangerous because of **anchoring**: a thinking trap where the first explanation you hear sticks, and you then notice only evidence that supports it. ⚓ Every product has complaints; if you go looking for "onboarding is bad", you'll find tweets that seem to prove it.

The defence is the order you just followed: **measurement, then mix, then behaviour, then story.** Do the checks while you're still neutral, before any explanation has had a chance to grab you.`,words:["acquisition cost","anchoring"],quiz:{q:`Why is starting from the PM's story ("users hate onboarding") risky?`,options:["Because PMs are usually wrong","Because you'll tend to find supporting evidence for whatever story you start with, even a false one","Because stories take too long to write"],answer:1,why:"That's anchoring: the first explanation shapes what you look for, and every product has some complaints to 'confirm' it. The PM might even be right, but you only know after neutral checks."}},{emoji:"🧭",title:"Why measurement and mix come before the story",explain:{what:"The four reasons to check measurement and composition before telling any product story.",how:"Rule out logging, pipeline and definition changes; check whether segment shares moved; compare rates within device, channel and geography; and only then form an explanation.",why:"Sudden moves are often measurement, totals can move with no behaviour change, within-segment comparisons isolate real change, and early stories anchor you on false causes."},body:`Interviewers often ask straight out: *"Why check instrumentation and composition before a product story?"* Four reasons, each with an example:

**1. Many sudden movements are measurement changes.** A release that renames an event, a pipeline job that ran late, a stricter bot filter, a time-zone change, or a new metric definition can all move a number **overnight** with no change in users. Real behaviour rarely shifts that abruptly.

**2. Composition shifts can move the total without anyone changing.** Our total fell 6.5 points while both channels *improved*. That's Simpson's paradox, and you can't see it from the total alone.

**3. Comparing within segments isolates real behaviour change.** Split by **device** (iPhone, Android, web), **channel** and **geography** (country or region):

| within every segment... | means |
|---|---|
| retention fell | something changed for users: a real story |
| retention held | the mix changed: a composition story |

**4. Telling a story first risks anchoring on a false cause.** Once you believe "onboarding is broken", every complaint looks like proof. 🔒

A handy order to say out loud:

\`\`\`text
1. Is the number real?        (definition, instrumentation, pipeline, complete cohorts)
2. Did the mix change?        (shares by channel, device, country)
3. Did behaviour change?      (rates within each segment)
4. Only now: what's the story?
\`\`\`

Think of a doctor: check the thermometer works before diagnosing a fever. 🌡️`,words:["device","geography"],quiz:{q:"Which finding most strongly suggests a REAL change in user behaviour?",options:["The total fell but every segment's rate held steady","The total fell overnight right after an app release renamed an event","Retention fell within every device, channel and country, with the mix unchanged"],answer:2,why:"If rates fall inside every segment while the mix stays the same, composition can't explain it, so users really are behaving differently. Option one is composition; option two smells like a measurement change."}},{emoji:"🪤",title:"Traps that catch beginners",body:`Each one is easy to fall into, and easy to dodge once you've seen it:

1. **Using a metric name without a definition.** *Why it happens:* "retention" sounds self-explanatory. It has at least a dozen versions. *Fix:* state population, event, window and unit.
2. **Including cohorts that haven't had their full window.** *Why:* the chart shows every date by default. *Result:* recent cohorts dive toward zero. *Fix:* only report cohorts whose day seven has ended.
3. **Counting any open as retention.** *Why:* it's the easiest event to record. *Result:* notification bursts inflate it (30 percent became 45 in our example). *Fix:* decide whether a meaningful action is required, and say so.
4. **Only looking at the total.** *Why:* the dashboard headline is a total. *Result:* mix shifts stay invisible. *Fix:* always split by channel, platform, country, and new versus existing users.
5. **Assuming segment improvements mean the total improved.** *Why:* it feels like common sense. *Result:* Simpson's paradox surprises you. *Fix:* check the mix as well as the rates.
6. **Explaining before checking the data.** *Why:* stories are exciting; plumbing isn't. *Fix:* rule out logging, pipeline and definition changes first.
7. **Comparing percentages without counts.** *Why:* percentages look tidy. *Result:* you miss that 5,400 people were retained after versus 4,250 before. *Fix:* show both the rate and the number of people.`,quiz:{q:"A chart of D7 retention by signup date dives to 0 percent for the last six days. What's the first thing to suspect?",options:["Those cohorts haven't had their day seven yet (incomplete cohorts)","A sudden product disaster six days ago","Simpson's paradox"],answer:0,why:"A clean dive to zero exactly at the end of the chart is the signature of incomplete cohorts: their day seven hasn't arrived, so nobody can have returned on it. Rule that out before suspecting a disaster."}},{emoji:"🎤",title:"How this sounds in the interview",body:`Two questions come up constantly.

**Question 1: "How would you define retention for this product?"** Say the four decisions out loud, then one sentence:

> *"I'd decide four things: the eligible population and when the cohort starts, what counts as a return, whether day seven is a calendar day or a 24-hour window, and that we only report cohorts that have had their full window. So: among accounts created that UTC date, excluding employees, test accounts and bots, the share with at least one content view on the calendar date seven days later, reported only once day seven has ended."*

**Question 2: "Metric X dropped after Y. What happened?"** Lead with the order:

> *"Before a product story, I'd check instrumentation and the pipeline, then split by channel, device and country to separate a change in behaviour within segments from a change in mix."*

If they give numbers, compute **within-segment rates** and **segment shares** separately, and say "Simpson's paradox" out loud if it appears. Then size it: *"about 7.5 points of mix, 1 point of rate."* 💪

**Follow-ups to expect:**
- *"What if retention fell within every channel?"* Then behaviour changed: look at releases and onboarding changes, cohort by cohort, to find when it started.
- *"Which definition would you choose?"* A meaningful action, and a calendar day for simplicity on dashboards; then name the trade-off (late-night sign-ups get a shorter day seven).
- *"How would you check the logging?"* Compare event counts per platform with a second source like server logs, and check release notes for renamed events.`,quiz:{q:`The interviewer says: "Retention dropped after the campaign." What's the strongest first sentence?`,options:[`"Let's look at user complaints about the new features."`,'"The campaign probably attracted bad users."',`"First I'd confirm the measurement didn't change, then split by channel to separate mix from behaviour."`],answer:2,why:"It lays out a neutral order: measurement first, then mix versus rate. The other two jump to a story (complaints, 'bad users') before any evidence, which is exactly the anchoring trap."}},{emoji:"🏁",title:"Recap: define first, then explain",body:`Look at what you can do now:

- 📏 A metric is only defined when you state its **eligible population, event, time window and unit**.
- 🕰️ **D7 retention hides four decisions**: who's in and when the cohort starts, what counts as a return (any open or a meaningful action), **calendar day versus 24-hour window**, and **excluding cohorts without a full observation window**.
- 😵 The same six users gave **33, 50 or 67 percent** depending on those choices.
- 🔧 Check **instrumentation, pipeline and definition** changes before explaining any movement: many sudden moves are measurement.
- 🔀 Split by **channel, device and geography**. Stable within-segment rates plus a shifted mix means **composition, not behaviour**.
- 🤯 **Simpson's paradox**: both channels improved (+1 point each) while the total fell 6.5 points.
- ⚖️ Split the change with **two counterfactuals**: old mix with new rates (rate effect, +1.0), new mix with old rates (mix effect, −7.5).
- ⚓ Telling a product story first invites **anchoring** on a false cause. Measurement, then mix, then behaviour, then story.

Next up: the **✅ Check**. You'll define D7 retention precisely, separate mix from rate, and explain why measurement comes before the story. You're ready! 🎉`,quiz:{q:"Last one! Within-channel retention is flat, but the share of users from a low-retention channel tripled. What do you tell the PM?",options:["Users are behaving worse; fix the product","The drop is composition, not behaviour: who we acquired changed","The data must be broken"],answer:1,why:"Flat rates within each channel mean nobody's behaviour changed; the total fell because more users came from a channel that always retains less. That's a mix shift, and the decision belongs to whoever chose the acquisition channels."}}],glossary:[{term:"product manager",meaning:"The person who decides what a product should do next and why; often called a PM."},{term:"onboarding",meaning:"The set of welcome screens and first steps a new user goes through when they first open an app."},{term:"marketing campaign",meaning:"A burst of advertising or promotion designed to bring in new users."},{term:"metric",meaning:"A number that measures something about a product, defined precisely: who is counted, what event counts, over what time, per what unit."},{term:"average",meaning:"Also called the mean: add up all the values and divide by how many there are."},{term:"behaviour change",meaning:"A metric moving because users really did something different."},{term:"measurement change",meaning:"A metric moving because the way events are recorded, moved or counted changed, not because users changed."},{term:"composition",meaning:"Also called the mix: what share of users comes from each group, such as 90 percent organic and 10 percent paid."},{term:"eligible population",meaning:"Who is allowed into a metric at all, such as new accounts excluding employees, test accounts and bots."},{term:"event",meaning:"A recorded action a user takes in the product, such as opening the app or viewing content."},{term:"time window",meaning:"The stretch of time a metric covers, such as one day or one week."},{term:"unit",meaning:"What a metric counts, such as distinct people or individual actions."},{term:"active user",meaning:"A user who did a qualifying action in a given period."},{term:"DAU",meaning:"Daily active users: the number of distinct people who did the qualifying action on a given day. WAU and MAU are the weekly and monthly versions."},{term:"distinct",meaning:"Counted once each, however many times they appear. Someone who opens the app five times is one distinct user."},{term:"retention",meaning:"The share of users who come back after some time, like the share of January gym sign-ups still visiting in February."},{term:"cohort",meaning:"A group of users who share a starting point, such as everyone who signed up on 1 July. Like a school year group."},{term:"D7 retention",meaning:"Day-seven retention: the share of a cohort who are active again seven days after they started."},{term:"bot",meaning:"An automated program pretending to be a user, for example to send spam."},{term:"test account",meaning:"A fake account made by staff to check that features work, which should be left out of real metrics."},{term:"install",meaning:"Putting an app onto a phone or computer."},{term:"UTC",meaning:"Coordinated Universal Time: the world's reference clock, used so everyone agrees on which date something happened."},{term:"push notification",meaning:"A pop-up message an app sends to your phone's lock screen, even when the app is closed."},{term:"meaningful action",meaning:"An activity that shows a user really used the product, such as viewing content or sending a message, rather than just opening it."},{term:"inflate",meaning:"To push a number up without the thing it is meant to measure really improving."},{term:"calendar day",meaning:"A day-seven rule where the user must be active on the date seven days after their signup date, midnight to midnight."},{term:"24-hour window",meaning:"A day-seven rule where the user must be active between 168 and 192 hours after their exact signup time."},{term:"rolling retention",meaning:"A looser rule counting a user as retained if they were active on any day up to day seven. Always at least as high as the others."},{term:"observation window",meaning:"The time you must wait before a metric can be measured. You can't know about day seven until day seven is over."},{term:"incomplete cohort",meaning:"A cohort that hasn't yet had its full observation window, so its retention looks falsely low."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow, such as Python."},{term:"Python",meaning:"A popular programming language that reads almost like English; widely used for data work."},{term:"datetime",meaning:"Python's type for a date plus a time of day, which can be compared and subtracted."},{term:"timedelta",meaning:"Python's type for a length of time, such as 7 days or 168 hours."},{term:"dictionary",meaning:"A set of key: value pairs in curly brackets, like a phone book: look up a key to get its value."},{term:"variable",meaning:"A name that holds a value so you can use it later, like a labelled jar."},{term:"string",meaning:"Python's word for a piece of text, written in quotes."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"list",meaning:"Items kept in order inside square brackets, like [1, 2, 3]."},{term:"tuple",meaning:'A small fixed bundle of values in round brackets, like ("u1", "2024-07-08 09:00", True).'},{term:"function",meaning:"A named, reusable recipe of instructions, created with def. You give it inputs and it hands back a result."},{term:"return",meaning:"Inside a function, hands the result back to whoever used the function, and stops the function."},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a list, in order."},{term:"!=",meaning:"Python's 'is not equal to?' test."},{term:"==",meaning:"Python's 'is equal to?' test. A single = stores a value instead."},{term:"len",meaning:'A Python tool that counts the items in a list: len(["a", "b"]) is 2.'},{term:"print",meaning:"A Python instruction that shows a result on the screen."},{term:"paid social",meaning:"Users who arrived by clicking a paid advert on a social media site."},{term:"instrumentation",meaning:"The recording code inside an app that writes down events such as 'app opened'. If it changes, metrics move without users changing."},{term:"data pipeline",meaning:"The chain of automatic jobs that moves recorded events into the tables that dashboards read."},{term:"app release",meaning:"A new version of an app sent out to users."},{term:"bug",meaning:"A mistake in code that makes it do the wrong thing."},{term:"server logs",meaning:"Records kept by the company's own computers that the app talks to; a useful second source to compare against."},{term:"acquisition channel",meaning:"Where a user came from, such as organic search, paid social adverts or a friend's referral."},{term:"organic",meaning:"Users who found the app themselves, for example by searching the app store or hearing from a friend, without a paid advert."},{term:"segment",meaning:"A subgroup of users, such as one channel, one device type or one country."},{term:"weighted average",meaning:"An average where each group counts in proportion to its size: total retained people divided by total people."},{term:"percentage point",meaning:"The plain difference between two percentages: going from 45 percent to 46 percent is a rise of 1 percentage point."},{term:"Simpson's paradox",meaning:"When every segment improves but the total gets worse (or the reverse), because the mix shifted toward a weaker segment."},{term:"mix shift",meaning:"The overall metric moves because the shares of segments changed, even though each segment behaves the same."},{term:"rate change",meaning:"The overall metric moves because users within a segment really behave differently."},{term:"counterfactual",meaning:"A 'what if' number: what the metric would have been if only one thing had changed and everything else stayed fixed."},{term:"rate effect",meaning:"The part of a change caused by rates within segments moving: old mix combined with new rates, minus the old total."},{term:"mix effect",meaning:"The part of a change caused by segment shares moving: new mix combined with old rates, minus the old total."},{term:"interaction term",meaning:"A small leftover when both mix and rates change at once, so the rate and mix effects don't add up exactly."},{term:"acquisition cost",meaning:"What a company spends to gain one new user, such as advertising money divided by users gained."},{term:"anchoring",meaning:"A thinking trap where the first explanation you hear sticks, and you then notice only evidence that supports it."},{term:"device",meaning:"The kind of machine someone uses, such as an iPhone, an Android phone or a web browser."},{term:"geography",meaning:"Where users are, such as their country or region."}]};export{e as default};
