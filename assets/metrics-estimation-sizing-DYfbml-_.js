const e={id:"metrics-estimation-sizing",unitId:"metrics-product-sense",order:4,title:"Estimation and sizing questions",summary:"Estimation questions such as 'how many videos are uploaded per day?' test whether you can build a defensible number from pieces you know, not whether you know the answer. This lesson teaches a six-step method: clarify scope, write the equation first, label anchors and assumptions, round and carry powers of ten, sanity check, and finish with a range. Three full worked examples cover uploads, email storage and a market size, including reconciling two estimates that disagree.",keyPoints:["Clarify scope, then write the equation before any numbers, such as monthly users x share who upload x uploads per uploader.","Label every input as an anchor you know or an assumption you are guessing, and flag the weakest one (here the share who upload).","Round to one or two significant figures; unjustified precision is a liability and slows arithmetic, while getting the power of ten right matters most.","Do top-down and bottom-up when you can; a factor of four gap is normal, so name the assumption that explains it and reconcile into a range.","Sanity check against a known quantity to catch order-of-magnitude errors.","Finish with a range and convert it into a stakeholder unit such as dollars, servers or hours."],body:"",resources:[{title:"Khan Academy: Scientific notation and orders of magnitude",url:"https://www.khanacademy.org/math/pre-algebra/pre-algebra-exponents-radicals",type:"course",free:!0},{title:"Our World in Data: reference statistics for population and technology",url:"https://ourworldindata.org/",type:"tool",free:!0},{title:"Lenny's Newsletter: product and market sizing discussions",url:"https://www.lennysnewsletter.com/",type:"article",free:!0},{title:"StrataScratch: product and business case questions",url:"https://www.stratascratch.com/",type:"practice",free:!0}],video:{youtubeId:"Xh6uGFgHruA",title:"How To Answer Estimation Questions Like A Product Manager",channel:"Aced (formerly Exponent)"},check:[{q:"Estimate the number of videos uploaded to a large video platform per day, speaking the decomposition before any numbers, and name your weakest assumption.",rubric:["Write the equation first: internet users x platform penetration x share who upload x uploads per uploader","Fill terms with stated anchors and assumptions, rounding to one significant figure","Flag the share-who-upload assumption as the most uncertain","Give a range rather than a single number"]},{q:"Your top-down estimate is 17 million and your bottom-up is 4 million. What do you say to the interviewer and why is this not a failure?",rubric:["A factor of four gap is normal for Fermi estimates","Identify which assumption explains the gap","Reconcile into a range, e.g. 5 to 15 million, and state what would narrow it","Doing both methods and reconciling is the strongest possible answer"]},{q:"Why does the lesson tell you to round aggressively and finish with a sanity check and a stakeholder unit?",rubric:["Precision you cannot justify is a liability and slows arithmetic","Carrying powers of ten carefully matters more than digits","A sanity check against a known quantity catches order-of-magnitude errors","Convert to dollars, servers or hours so the stakeholder can act on it"]}],bites:[{emoji:"🫙",title:"How many jelly beans are in the jar?",body:`*"How many videos are uploaded to YouTube every day?"*
*"How much storage does Gmail need per year?"*
*"How big is the market for a dog-walking app in the US?"*

These are **estimation questions** (also called sizing questions): you're asked for a number you can't look up, and you're expected to build it from pieces you *can* guess. They appear in analyst interviews at Google, Amazon, Microsoft and Meta, and in consulting-style rounds everywhere.

Most people's first reaction is panic: *"I don't know that number!"* 😰 That's fine. **Nobody does.** The interviewer doesn't want the true answer; they want to watch you **build** a sensible one.

Think of guessing the jelly beans in a jar. 🫘 You could stare and blurt *"a thousand?"*. Or you could estimate how many beans fit across the bottom (say 50), how many layers high the jar is (say 20), and multiply: **50 × 20 = 1,000**. The second way might still be wrong, but it's wrong in a way you can **explain and fix** ("oh, the jar narrows at the top, so fewer"), and it's usually close.

That approach has a name: a **Fermi estimate**, after the physicist Enrico Fermi, famous for quick, reasonable answers built from rough pieces. (He reportedly estimated the strength of the first atomic bomb test by dropping scraps of paper and watching how far the blast pushed them.)

**In this lesson you'll learn:**
- a six-step approach for any sizing question,
- how to multiply enormous numbers in your head without losing zeros,
- three full examples: video uploads, email storage and a market size,
- what to do when two estimates disagree by four times (spoiler: it's normal),
- and how to finish with a number someone can actually act on. 🎯`,words:["estimation question","Fermi estimate"],quiz:{q:'What is the interviewer really testing with "How many videos are uploaded per day?"',options:["Whether you've memorised the real figure","Whether you can build a sensible, explainable number from pieces you can guess","How fast you can do long multiplication"],answer:1,why:"Nobody is expected to know the true figure. The test is the building: breaking the question into pieces, guessing each sensibly, and explaining and checking the result."}},{emoji:"🧱",title:"The six-step approach",explain:{what:"A six-step approach for estimation questions: clarify scope, write the equation, label the inputs, compute with rounded numbers, sanity check, give a range.",how:"Go in order, saying each step out loud; where possible, estimate twice (from a big population down, and from one unit up) and compare.",why:"Each step protects the next: right question, visible logic, honest inputs, fast arithmetic, errors caught, and an answer that admits its uncertainty."},body:`Every sizing question, from jelly beans to exabytes, follows the same six steps:

| # | step | what you say |
|---|---|---|
| 1 | **Clarify scope** | "Worldwide or one country? Per day or per year?" |
| 2 | **Write the equation first** | "Uploads = users × share who upload × uploads each." |
| 3 | **Fill each term, labelled** | "5.5 billion internet users, that's something I know. 5 percent upload, that's my guess." |
| 4 | **Compute with rounded numbers** | "2.5 billion × 0.05 is about 125 million." |
| 5 | **Sanity check** | "Does that make sense next to something I know?" |
| 6 | **Give a range** | "So 5 to 10 million a day; the uploader share drives most of the doubt." |

And a bonus that makes answers shine: **if you can, do it twice**, once starting from a big population and narrowing down, once starting from a single unit and scaling up. If the two agree within a factor of two or three, that's the strongest possible answer. If they don't, explaining why is *still* a strong answer.

Why this order? Each step protects the next:
- Clarifying stops you answering the wrong question.
- The equation, said *before* any numbers, lets the interviewer follow you and challenge the right piece.
- Labelling shows which numbers are solid and which are soft.
- Rounding keeps the arithmetic fast and honest.
- The sanity check catches a lost zero before you say it out loud.
- The range is the honest way to state an answer built from guesses.

The next cards take each step in turn. 🪜`,quiz:{q:"Why say the equation BEFORE putting any numbers in?",options:["Because numbers are forbidden in interviews","So the interviewer can follow your logic and challenge a specific piece, and so you can check yourself","Because equations are more impressive"],answer:1,why:"An equation stated first makes your reasoning visible: the interviewer can say 'I'd question the share who upload' instead of being lost in a stream of numbers. It also makes your own mistakes easier to spot."}},{emoji:"🎯",title:"Step 1: clarify the scope",explain:{what:"Scope is exactly what's being counted: which place, which time period, which thing.",how:"Before any maths, ask (or decide and announce) worldwide or one country, per day or per year, uploads or views, and which items count.",why:"Each scope choice can change the answer by a factor of 10 to 365. Clarifying is part of the grade, and it's the cheapest way to avoid a perfectly calculated answer to the wrong question."},body:`**Scope** means exactly what's being counted: where, over what period, and which thing. Asking about it is *part of the grade*, not a delay.

Take *"how many videos are uploaded?"*. Look how much the answer swings with scope:

\`\`\`text
per day vs per year:        x 365
worldwide vs one country:   could be x 10 to x 100
uploads vs views:           views are hundreds of times bigger
all videos vs long videos:  could halve it, or less
\`\`\`

Get one of those wrong and your carefully built answer is off by a factor of 365 before you've done any arithmetic. 😬

Good clarifying questions:
- *"Worldwide, or one country?"*
- *"Per day, or per year?"*
- *"Uploads, or views?"*
- *"All lengths, including short clips?"*

Usually the interviewer answers quickly ("worldwide, all videos, per day") or says *"your call"*. If it's your call, **choose and say so**: *"I'll do worldwide per day, all lengths."* That's a perfectly good answer; stating it means nobody is confused later.

Why do interviewers care so much? Because in a real job, half of all wasted analysis comes from answering a slightly different question than the one the asker had in mind. A ten-second clarification is the cheapest insurance there is. 🛡️`,words:["scope"],quiz:{q:"You estimate 6 billion uploads, then realise the interviewer meant per DAY and you computed per YEAR. Roughly what's the per-day figure?",options:["About 6 billion","About 16 million","About 2 trillion"],answer:1,why:"Divide by 365: 6,000,000,000 ÷ 365 ≈ 16.4 million. Multiplying instead (2 trillion) goes the wrong way. One scope slip changes the answer by a factor of 365, which is why you clarify first."}},{emoji:"🧮",title:"Step 2: write the equation first",explain:{what:"Decomposition means writing the unknown as an equation of smaller pieces you can each guess, either top-down (from a big population) or bottom-up (from one unit).",how:"Write the equation in words before any numbers, such as monthly users × share who upload × uploads each ÷ 30, keeping each piece's units (per month, per day) consistent.",why:"Small pieces are far easier to guess than the whole, and a visible equation lets the interviewer follow and challenge the right piece."},body:`**Decomposition** means writing the big unknown as an **equation** (a statement that one thing equals a combination of others) made of smaller pieces you can each guess.

Jelly beans: \`beans = beans per layer × number of layers\`.

Videos uploaded per day:

\`\`\`text
uploads per day = monthly users
                x share who upload in a month
                x uploads per uploader per month
                / 30
\`\`\`

Each piece is easier to think about than the whole. You have *no idea* how many uploads happen daily, but you can have a decent guess at "what share of people ever post a video?".

Why divide by 30? Because the pieces are monthly, and a month has about 30 days. Keeping the **units** straight (per month, per day, per person) is half the battle.

There are two directions to decompose:

| direction | starts from | example |
|---|---|---|
| **top-down** | a big population, narrowed with percentages and rates | world internet users → those on the platform → those who upload → uploads each |
| **bottom-up** | one unit (one store, one user, one server), scaled up | hours of video uploaded per minute → videos per minute → videos per day |

Top-down is usually easier to start; bottom-up is often more grounded in something real. Doing both gives you two independent answers to compare, and that comparison is where the best answers come from. 🔍

Say the equation out loud before *any* numbers: *"I'll estimate it as monthly users times the share who upload, times uploads each, divided by 30."* The interviewer can now follow every step.`,words:["decomposition","equation","unit","top-down","bottom-up"],quiz:{q:"Which is a BOTTOM-UP way to estimate coffee shops in a city?",options:["City population × share who buy coffee out × cups per day ÷ cups a shop sells per day","Count shops along a typical street, then multiply by the number of similar streets","Look up the answer online"],answer:1,why:"Bottom-up starts from one unit (one street's shops) and scales up. The first option starts from the whole population and narrows down, which is top-down."}},{emoji:"🏷️",title:"Step 3: anchors versus assumptions",explain:{what:"An anchor is a number you know; an assumption is a number you're guessing and say so. The weakest assumption is the least certain one that moves the answer most.",how:"As you fill each term, say 'I know...' or 'I'll assume...', and flag the input you'd most like to check.",why:"Labels let the interviewer challenge the right piece, show your judgement, and point to where your range's uncertainty comes from. Saying 'I'll assume X' also stops you freezing over unknown facts."},body:`Now fill in each piece, and **label** every number as one of two kinds:

- An **anchor** is a number you actually know, or can recall reasonably well: *"the world has about 8 billion people"*, *"about 5.5 billion people use the internet"*.
- An **assumption** is a number you're guessing, said out loud *as* a guess: *"I'll assume 5 percent of users upload."*

Sounds like:
> *"Monthly users: about 5.5 billion people are online, and roughly half use the platform monthly, so about 2.5 billion. That's an anchor. Share who upload: most people only watch. I'll **assume** 5 percent, and that's my weakest assumption, so I'll flag it."*

Why label?
1. **The interviewer can challenge the right piece.** If they think 5 percent is too high, they can say so, and you just update that one number.
2. **It shows judgement.** Knowing which numbers are solid and which are soft is exactly what the skill is about.
3. **It tells you where to focus.** Your **weakest assumption** (the one you're least sure of, which also moves the answer most) is where the uncertainty in your range comes from, and what you'd check first in real life.

And if you don't know an anchor? Don't freeze. 🧊 Say: *"I don't know that number, so I'll assume X and flag it."* That's a perfectly good move. Turning a gap in your knowledge into a labelled assumption is the whole trick of Fermi estimation.

Here, the share who upload is the weakest link: it could plausibly be 1 percent or 10 percent, and the answer moves in proportion.`,words:["anchor","assumption","weakest assumption"],quiz:{q:'In "2.5 billion monthly users × 5% who upload × 4 uploads each", which input is the weakest assumption?',options:["The 2.5 billion monthly users","The 5 percent who upload","The 30 days in a month"],answer:1,why:"The uploader share is a pure guess that could be anywhere from about 1 to 10 percent, a tenfold spread that moves the answer tenfold. Monthly users is a commonly cited anchor, and 30 days is simply true."}},{emoji:"🔟",title:"Powers of ten without fear",explain:{what:"Scientific notation writes a number as a value between 1 and 10 times a power of ten, like 1.8 × 10^9 for 1.8 billion.",how:"Move the decimal point until one digit is in front of it; the number of moves is the exponent. Thousand is 10^3, million 10^6, billion 10^9, trillion 10^12.",why:"In estimation the power of ten (order of magnitude) matters far more than the digits. Writing it as one exponent makes lost or extra zeros easy to spot."},body:`Estimation numbers are huge, so you need a tidy way to write them.

**Order of magnitude** means the size of a number in powers of ten. 3,000 and 7,000 are the same order of magnitude (thousands). 3,000 and 300,000 differ by **two** orders (×100).

A **power of ten** is 10 multiplied by itself some number of times: 10² = 100, 10³ = 1,000, 10⁹ = 1,000,000,000 (a billion). The small raised number is the **exponent**: it counts the zeros after the 1.

**Scientific notation** writes any number as *(a number between 1 and 10) × (a power of ten)*:

\`\`\`text
1,800,000,000  =  1.8 x 10^9     (move the decimal point 9 places)
       40      =  4   x 10^1
    5,400      =  5.4 x 10^3
\`\`\`

(The \`^\` symbol means "to the power of", since raised numbers are hard to type. In Python you'd write \`1.8e9\`.)

Handy ladder to memorise:

| word | power of ten |
|---|---|
| thousand | 10^3 |
| million | 10^6 |
| billion | 10^9 |
| trillion | 10^12 |

Why bother? Because in estimation, **being off by 20 percent is fine; being off by a factor of 1,000 is fatal.** 💀 Say "1.8 billion" in one step and "1.8 million" in the next (you dropped three zeros) and your answer is a thousand times wrong. Scientific notation makes the zeros visible as a single number (the exponent) that you can track and double-check.`,words:["order of magnitude","power of ten","exponent","scientific notation"],quiz:{q:"What is 45,000,000 in scientific notation?",options:["4.5 × 10^7","45 × 10^6","4.5 × 10^6"],answer:0,why:"Move the decimal point until one digit is in front: 4.5, which took 7 moves, so 4.5 × 10^7. 45 × 10^6 equals the same value but isn't proper scientific notation (the front number must be between 1 and 10); 4.5 × 10^6 is ten times too small."}},{emoji:"✂️",title:"Step 4: round hard, keep the zeros",explain:{what:"Round each input to one or two significant figures, but track the power of ten carefully.",how:"To multiply, multiply the front numbers and add the exponents; to divide, divide the front numbers and subtract the exponents. Use 10^5 seconds per day and 3 × 10^7 per year.",why:"Precision you can't justify misleads and slows your arithmetic, while a lost power of ten makes the answer a thousand times wrong. Rounding plus careful exponents avoids both."},body:`Round every input to one or two **significant figures** (the meaningful leading digits). 1,834 to one significant figure is **2,000**; to two, **1,800**.

**Why round so aggressively?**
- **Precision you can't justify is a liability.** If your uploader share is a guess between 1 and 5 percent, saying "1,834,562,000" claims a certainty you don't have. That's **false precision**, and interviewers notice it. 🙄
- **It slows the arithmetic.** 2 × 4 is instant; 1.834 × 3.97 in your head is a nightmare and invites mistakes.

What *does* deserve care: the **power of ten**. The trick for multiplying big numbers is:

> **multiply the front numbers, add the exponents.**

\`\`\`text
1.8 billion x 40 x 75
= (1.8 x 10^9) x (4 x 10^1) x (7.5 x 10^1)
front numbers:  1.8 x 4 x 7.5 = 54
exponents:      9 + 1 + 1     = 11
result:         54 x 10^11 = 5.4 x 10^12
\`\`\`

(54 × 10^11 is tidied to 5.4 × 10^12 by moving the decimal one place, which adds one to the exponent.)

For division: **divide the front numbers, subtract the exponents.**

\`\`\`text
5.4 x 10^15  /  1.8 x 10^9   =   (5.4 / 1.8) x 10^(15 - 9)   =   3 x 10^6
\`\`\`

Two time shortcuts worth memorising:
- a day has 86,400 seconds: call it **100,000 (10^5)**;
- a year has about 31.5 million seconds: call it **3 × 10^7**.

Rounded numbers plus careful exponents: fast, honest, and almost never off by a thousand. ⚡`,words:["significant figure","false precision"],quiz:{q:"Compute 3.2 × 10^8 × 25 × 4 × 10^3 without a calculator.",options:["3.2 × 10^12","3.2 × 10^13","32 × 10^11"],answer:1,why:"Write 25 as 2.5 × 10^1. Front numbers: 3.2 × 2.5 × 4 = 32. Exponents: 8 + 1 + 3 = 12. So 32 × 10^12, which tidies to 3.2 × 10^13. The first option dropped a power of ten."}},{emoji:"🧪",title:"Steps 5 and 6: sanity check, then a range",explain:{what:"A sanity check compares your answer with something you know; a range states the answer as low-to-high; a stakeholder unit turns it into dollars, servers or hours.",how:"Compare per-person amounts and known totals against your result, fix anything absurd, then give a low-to-high range, name the assumption driving the spread, and convert to the unit the decision-maker uses.",why:"Sanity checks catch order-of-magnitude slips, ranges are honest about uncertainty, and stakeholder units let someone actually act on the number."},body:`**Step 5: Sanity check.** Compare your answer with something you know, to catch big errors. 🚨

Example: suppose a slip gave you **5 billion uploads per day**. Check it against an anchor:

\`\`\`text
5 billion uploads/day  vs  8 billion people on Earth
-> more than half of every human alive uploads a video EVERY day?
\`\`\`

Obviously not. Somewhere a power of ten slipped. A sanity check catches that before you say it out loud. Good comparisons: per-person amounts ("how much per user per day is that?"), totals you know (world population, a country's spending), and physical limits (hours in a day).

**Step 6: Give a range.** A **range** is a low and high estimate, like *"5 to 15 million"*, instead of one falsely precise number. And name the assumption that drives most of the spread:

> *"About 4 to 15 million a day, most likely 5 to 10 million. The uploader share drives most of that range."*

Why a range? Because your answer is built from guesses, and pretending otherwise is false precision again. A range is honest, and it tells the listener how much to trust the middle.

**Bonus: convert to a stakeholder unit.** A **stakeholder** is the person who'll act on your answer. A **stakeholder unit** is the form they can act on:

| stakeholder | wants it in |
|---|---|
| finance | dollars |
| infrastructure team | **servers** (the computers that store and serve data) |
| operations | hours or people |

"2 exabytes" means little to a budget holder; "60,000 servers a year" or "$5 billion market" does. 💼`,words:["sanity check","range","stakeholder","stakeholder unit","server"],quiz:{q:"Your estimate implies every person on Earth sends 400 text messages per hour. What should you do?",options:["Present it confidently: estimates can be surprising","Treat it as a failed sanity check, find the slipped power of ten or bad assumption, and fix it","Round it to 500 per hour"],answer:1,why:"400 per hour per person is physically absurd (one every 9 seconds, all day and night), so something is off, probably a lost power of ten. A sanity check exists to catch exactly this before you say it."}},{emoji:"📹",title:"Example 1: uploads per day, top-down",explain:{what:"A top-down estimate of daily video uploads: internet users × penetration × share who upload × uploads each ÷ 30.",how:"State the equation, fill each term labelled as anchor or assumption (5.5 billion users, half on the platform, 5 percent upload, 4 each), and compute with rounded numbers: about 17 million a day.",why:"It shows every step of the approach on a real question, and flagging the uploader share reveals which guess the answer depends on most."},body:`Let's do a full one. *"How many videos are uploaded to a large video platform per day?"*

**Clarify:** *"Worldwide, all video lengths, per day?"* Yes.

**Equation first, said out loud:**

\`\`\`text
uploads per day = internet users
                x platform penetration
                x share who upload in a month
                x uploads per uploader per month
                / 30
\`\`\`

(**Penetration** is the share of a population that uses a product: if half of internet users use the platform, its penetration is 50 percent.)

**Fill it in, labelling each number:**

| term | value | kind |
|---|---|---|
| internet users | 5.5 billion | anchor |
| platform penetration | about half | anchor (commonly cited) |
| = monthly users | about 2.5 billion | rounded |
| share who upload in a month | 5 percent | **assumption, my weakest** |
| uploads per uploader per month | 4 | assumption (a few post daily, most rarely) |

**Compute, rounded:**

\`\`\`text
2.5 x 10^9 x 0.05  = 1.25 x 10^8 uploaders   (125 million)
125 million x 4    = 500 million uploads per month
500 million / 30   = about 17 million per day
\`\`\`

Check the first line with the exponent trick: 0.05 = 5 × 10^−2, so 2.5 × 5 = 12.5 and 9 − 2 = 7: 12.5 × 10^7 = 1.25 × 10^8. ✅

So top-down says **about 17 million uploads a day**.

Why flag the 5 percent? Because if it's really 2 percent, the answer drops to about 7 million; if 10 percent, it rises to about 33 million. That one guess swings the answer more than any other input, and the interviewer should know it. 🏷️`,words:["penetration"],quiz:{q:"Keep everything the same but change the uploader share from 5 percent to 1 percent. What does the top-down estimate become?",options:["About 3.3 million per day","About 17 million per day","About 85 million per day"],answer:0,why:"The answer moves in proportion to the share: 1 percent is a fifth of 5 percent, so 17 million ÷ 5 ≈ 3.3 million. (2.5 billion × 0.01 × 4 ÷ 30 ≈ 3.3 million.)"}},{emoji:"⏱️",title:"Example 1: the bottom-up check",explain:{what:"A bottom-up estimate of the same quantity, starting from a commonly cited figure of about 500 hours of video uploaded per minute.",how:"Convert hours to minutes (× 60), minutes of video to videos (÷ an assumed 10-minute average), and per minute to per day (× 1,440): about 4.3 million a day.",why:"An independent second route tests the first. Landing in the same order of magnitude is reassuring, and the size of the gap points at the shakiest assumption."},body:`Now estimate the same thing from a completely different direction. A **commonly cited figure** is that about **500 hours of video** are uploaded to the platform every minute. Start from that single unit, one minute, and scale up:

\`\`\`text
500 hours x 60                  = 30,000 minutes of video uploaded per minute
assume 10 minutes per video:
  30,000 / 10                   = 3,000 videos per minute
3,000 x 60 minutes x 24 hours   = 4,320,000 videos per day
                                ~ 4.3 million per day
\`\`\`

Step by step:
- Hours to minutes: × 60.
- Minutes of video to number of videos: ÷ the average length. **10 minutes is an assumption**: lots of short clips, some long ones.
- Per minute to per day: × 60 minutes × 24 hours = × 1,440.

So bottom-up says **about 4.3 million a day**.

Uh-oh. 😬 Top-down said 17 million. Bottom-up says 4.3 million. That's a gap of about **4 times**:

\`\`\`text
17 / 4.3 = about 3.9
\`\`\`

Is your estimate ruined? **No!** This is the most useful moment in the whole exercise. Two independent routes that land within a factor of a few of each other are actually reassuring: they agree on the **order of magnitude** (millions per day, not thousands or billions). And the *size* of the gap is a clue pointing at which assumption is shaky.

Before reconciling, let's see the arithmetic written as code, then come back to the gap.`,words:["commonly cited figure"],quiz:{q:"In the bottom-up, if the average video were 5 minutes instead of 10, what would the daily estimate become?",options:["About 2.2 million","About 4.3 million","About 8.6 million"],answer:2,why:"Halving the average length doubles the number of videos for the same 30,000 minutes per minute: 6,000 videos a minute × 1,440 = about 8.6 million a day."}},{emoji:"🐍",title:"Both estimates in Python",explain:{what:"The two upload estimates written as a short Python calculation, one labelled input per line.",how:"Each input is a variable with a comment marking it as anchor or assumption; the top-down multiplies the chain and divides by 30, the bottom-up converts hours to videos per day, and print shows both and their ratio.",why:"Labelled inputs on separate lines mirror what you say out loud and make it easy to change one assumption and rerun, which is how you reconcile estimates."},body:'In a live interview you can jot this in a scratch notebook. **Code** is a set of instructions for a computer; **Python** is a programming language that reads almost like English.\n\n```python\n# Top-down: videos uploaded per day\nmonthly_users = 2.5e9           # anchor: roughly half of 5.5 billion internet users\nuploader_share = 0.05           # assumption: the weakest link\nuploads_per_uploader = 4        # assumption: per month\ntop_down = monthly_users * uploader_share * uploads_per_uploader / 30\n\n# Bottom-up: from hours of video uploaded per minute\nhours_per_minute = 500          # commonly cited figure\navg_video_minutes = 10          # assumption\nbottom_up = hours_per_minute * 60 / avg_video_minutes * 60 * 24\n\nprint(f"top-down  {top_down / 1e6:.0f} million per day")\nprint(f"bottom-up {bottom_up / 1e6:.1f} million per day")\nprint(f"ratio     {top_down / bottom_up:.1f}x")\n```\n\nOutput (I ran it):\n\n```text\ntop-down  17 million per day\nbottom-up 4.3 million per day\nratio     3.9x\n```\n\nLine by line:\n- Text after `#` is a **comment**: a note for humans that the computer ignores. Here each comment says whether the input is an anchor or an assumption, exactly what you\'d say out loud.\n- `monthly_users = 2.5e9` stores a value in a **variable**: a named jar you can use later. `2.5e9` is Python\'s scientific notation for 2.5 × 10^9.\n- `*` means multiply and `/` means divide. The top-down line multiplies the chain and divides by 30 days.\n- The bottom-up line converts hours to minutes (`* 60`), minutes of video to videos (`/ avg_video_minutes`), and per minute to per day (`* 60 * 24`).\n- `print(f"...")` shows a line on screen. In this **f-string** (text with `{}` holes that get filled in), `/ 1e6` converts to millions, `:.0f` shows no decimal places and `:.1f` shows one.\n\nWhy bother writing it out? One input per line, each labelled, makes it trivial to change an assumption and rerun: exactly what you\'ll do in the next card. 🔁',words:["code","Python","comment","variable","f-string"],quiz:{q:"In the code, what does `2.5e9` mean?",options:["2.5 × 9","2.5 × 10^9, which is 2.5 billion","2.5 to the power of 9"],answer:1,why:"In Python, `e9` means 'times 10 to the power 9', so 2.5e9 is 2,500,000,000. It's just scientific notation typed on one line."}},{emoji:"🤝",title:"Reconcile: a gap of four is normal",explain:{what:"Reconciling means explaining why two estimates differ and combining them into one honest range.",how:"Accept that a factor of two to four is normal, find the shakiest assumption (here the 5 percent uploader share), see whether a more reasonable value closes the gap (1 to 2 percent gives 3.3 to 6.7 million), then give a range and the fact that would narrow it.",why:"Doing two approaches and reconciling them shows the most judgement of any answer: the disagreement becomes evidence about which guess is weak."},body:`Top-down: 17 million. Bottom-up: 4.3 million. A gap of about four times. What now?

**First: a factor of four gap is normal for Fermi estimates.** You built each from several guesses, each maybe off by 50 percent or so; multiply a few of those together and a factor of 2 to 4 appears easily. It's not a failure. 🙂

**Second: find which assumption explains the gap.** To **reconcile** means to work out why two numbers differ and bring them together. Ask: which route rests on firmer ground?

- Bottom-up starts from a published figure (500 hours a minute). Probably closer.
- Top-down's weakest link is the **5 percent uploader share**. What if it's lower?

\`\`\`text
uploader share 2%:  2.5 x 10^9 x 0.02 x 4 / 30 = about 6.7 million
uploader share 1%:  2.5 x 10^9 x 0.01 x 4 / 30 = about 3.3 million
\`\`\`

With 1 to 2 percent of users uploading, top-down lands at **3.3 to 6.7 million**, right next to bottom-up's 4.3 million. The gap is explained. ✅

**Third: give a range and say what would narrow it.**

> *"My top-down is 17 million and my bottom-up is about 4 million. The gap is mostly my 5 percent uploader assumption, which is probably high. I'd put it at **about 4 to 15 million per day, most likely 5 to 10 million**. To narrow it, I'd want the real share of monthly users who upload."*

That paragraph is **the strongest possible answer**: two independent approaches, the gap explained by a named assumption, an honest range, and the one fact that would tighten it. An interviewer will remember it far longer than a lucky single number. 🏆`,words:["reconcile"],quiz:{q:"Your top-down says 17 million and your bottom-up says 4 million. Which response is strongest?",options:['"Let me just average them: 10.5 million."',`"A gap of four is normal here; it's mostly my uploader-share assumption, so I'd say 4 to 15 million, most likely 5 to 10, and I'd check the real uploader share to narrow it."`,'"I must have made a mistake; let me start over."'],answer:1,why:"It treats the gap as normal, names the assumption that explains it, reconciles into a range, and says what would narrow it. Averaging hides the reasoning, and starting over throws away two useful estimates."}},{emoji:"📧",title:"Example 2: how much storage does email need?",explain:{what:"An infrastructure sizing estimate: users × emails per day × average size × 365, adjusted for replication, deduplication and compression.",how:"Use anchors (1.8 billion users) and assumptions (40 emails a day, 75 KB each), multiply with the exponent trick to get 5.4 PB a day and about 2 EB a year, then multiply for copies and divide for deduplication.",why:"It shows the approach works on very different questions, and that careful units (KB to PB to EB) matter as much as the guesses."},body:`*"How much storage does Gmail need per year?"* First, the units of data size. A **byte** is a tiny unit of computer storage, enough for one letter of text. Then each step up is **1,000 times** the last:

| unit | bytes | feel |
|---|---|---|
| **kilobyte (KB)** | 10^3 | a short text email (a few KB) |
| **megabyte (MB)** | 10^6 | a phone photo (about 3 MB) |
| gigabyte (GB) | 10^9 | a feature film |
| **terabyte (TB)** | 10^12 | a large home hard drive |
| **petabyte (PB)** | 10^15 | a thousand terabytes |
| **exabyte (EB)** | 10^18 | a million terabytes |

**Equation:** \`storage per year = users × emails per user per day × average email size × 365\`, then adjust for copies.

| term | value | kind |
|---|---|---|
| users | about 1.8 billion | anchor (commonly cited) |
| emails received per user per day | 40 (many promotional) | assumption |
| average email size | 75 KB (mostly text; a few big attachments) | assumption |

**Compute** with the exponent trick from earlier:

\`\`\`text
1.8 x 10^9 x 40 x 75 KB    = 5.4 x 10^12 KB per day
x 10^3 bytes per KB        = 5.4 x 10^15 bytes = 5.4 PB per day
5.4 PB x 365               = about 2,000 PB = 2 EB per year
\`\`\`

**Adjust both ways:**
- **Replication**: storing several copies of data so it survives a broken disk. Say 3 copies: × 3.
- **Deduplication**: storing identical data (the same newsletter sent to millions) only once. **Compression**: squeezing data to take less space. Both divide by some factor.

> *"A few exabytes of raw mail per year, around 5 to 10 exabytes with replication."*

That's the answer. But who can act on "exabytes"? Next card. 🖥️`,words:["byte","kilobyte","megabyte","terabyte","petabyte","exabyte","replication","deduplication","compression"],quiz:{q:"Using the same approach, how much new email storage per DAY would 1 billion users × 50 emails × 100 KB need?",options:["5 PB","5 TB","50 PB"],answer:0,why:"Front numbers: 1 × 5 × 1 = 5. Exponents: 10^9 × 10^1 × 10^2 KB = 5 × 10^12 KB. Times 10^3 bytes per KB gives 5 × 10^15 bytes, which is 5 PB. 5 TB loses three zeros."}},{emoji:"🖥️",title:"Convert to servers, then sanity check",explain:{what:"Converting the storage estimate into servers (a stakeholder unit) and checking it against a per-user amount.",how:"Divide 2 EB (2 million TB) by an assumed 100 TB per server to get 20,000, multiply by 3 copies for about 60,000; then divide the daily total by users to get about 3 MB each.",why:"Servers are what the infrastructure team buys, so the answer becomes actionable; and 3 MB per user per day (about one photo) confirms the order of magnitude is sensible."},body:`An infrastructure team buys **servers**, not exabytes. So convert. **Assume one storage server holds 100 TB**:

\`\`\`text
2 EB = 2 x 10^18 bytes = 2,000,000 TB          (10^18 / 10^12 = 10^6)
2,000,000 TB / 100 TB per server = 20,000 servers of raw data per year
x 3 copies (replication)          = about 60,000 servers per year
\`\`\`

> *"Roughly 50,000 to 100,000 storage servers' worth of new capacity a year."*

That's something a **capacity planner** (the person who decides how much computing equipment to buy, and when) can act on. They can price it, schedule it and argue about it. "2 exabytes" they'd have to convert themselves. 💼

**Sanity check:** spread the daily total across users.

\`\`\`text
5.4 PB per day / 1.8 billion users
= 5.4 x 10^15 bytes / 1.8 x 10^9
= (5.4 / 1.8) x 10^(15 - 9)
= 3 x 10^6 bytes
= about 3 MB per user per day
\`\`\`

3 MB is roughly **one phone photo's worth** of email per person per day. For a busy inbox with newsletters and the occasional attachment, that feels plausible. ✅

Had we slipped a power of ten and got 3 GB per user per day (a thousand photos' worth, every day, for every user), the sanity check would have screamed. That's its job: catch the order-of-magnitude error before anyone builds 60 million servers. 😅`,words:["capacity planner"],quiz:{q:"A different estimate gives 600 MB of new email per user per day. What does the sanity check suggest?",options:["Plausible: inboxes are big","Suspicious: that's about 200 phone photos' worth per person per day, so look for a slipped factor","It proves the estimate is exactly right"],answer:1,why:"600 MB is about 200 three-megabyte photos every day for every user, which is far beyond a normal inbox. That points to a slipped power of ten or a wildly high assumption, such as attachment size."}},{emoji:"🐕",title:"Example 3: sizing a dog-walking market",explain:{what:"A top-down market size: households narrowed by dog ownership, location and app use, times spend per customer, then turned into revenue with a take rate.",how:"Multiply 130 million households × 45% × 20% × 25% to get 3 million customers, times 1,600 dollars a year for about 5 billion dollars of gross bookings, then × a 20% take rate for about 1 billion dollars of revenue.",why:"Business sizing uses exactly the same approach; the funnel of percentages makes every assumption visible and challengeable, and gross bookings versus revenue is the distinction a business cares about."},body:`*"How big is the market for a dog-walking app in the US?"* A **market size** is the total amount customers would spend on something in a year. This one is top-down, narrowing a big population like a funnel:

\`\`\`text
market = households
       x share with a dog
       x share in dense, higher-income areas
       x share who would use an app
       x spend per customer per year
\`\`\`

(A **household** is a group of people living together in one home.)

| step | value | kind |
|---|---|---|
| US households | 130 million | anchor |
| with a dog: × 45% | about 60 million | anchor, rough |
| dense area and can pay: × 20% | 12 million | assumption |
| would use an app: × 25% | 3 million | **assumption, weakest** |

**Spend per customer:**

\`\`\`text
2 walks a week x 20 dollars per walk x 40 weeks = 1,600 dollars a year
\`\`\`

Why 40 weeks, not 52? To allow for customers stopping, holidays and **seasonality** (patterns that repeat with the calendar, like fewer walks booked in winter).

**Multiply:**

\`\`\`text
gross bookings  = 3 million customers x 1,600 dollars  = 4.8 billion dollars, about 5 billion dollars
revenue at a 20% take rate                     = about 1 billion dollars
\`\`\`

Two business words:
- **Gross bookings**: the total amount customers pay through the app, before anyone takes a cut.
- **Take rate**: the share of each payment the app keeps as its **revenue** (money the business takes in). The rest goes to the dog walkers.

So: about 5 billion dollars in bookings, about 1 billion dollars in revenue for the app. 🐾 Now, does that pass the sanity check? Next card.`,words:["market size","household","seasonality","gross bookings","take rate","revenue"],quiz:{q:"If the app's take rate were 15 percent instead of 20, what would its revenue be on 4.8 billion dollars of gross bookings?",options:["About 0.72 billion dollars","About 4.1 billion dollars","About 0.96 billion dollars"],answer:0,why:"Revenue = gross bookings × take rate = 4.8 × 0.15 = 0.72 billion dollars. 0.96 billion dollars is the 20 percent version; 4.1 billion dollars is what the walkers receive, not the app."}},{emoji:"🚨",title:"The sanity check that saves you",explain:{what:"Using a known total (about 10 billion dollars on all US pet services) to test and revise the 5-billion-dollar dog-walking estimate.",how:"Compare your answer with a bigger total it must fit inside; if it takes an implausible share, find the most generous assumption (app adoption), adjust it, and restate the answer as a range (1 dollars to 3 billion).",why:"A sanity check can change your answer, not just confirm it, and it tells you which assumption to validate first. That's the difference between a guess and an estimate."},body:`Our dog-walking estimate says **5 billion dollars** in gross bookings. Now compare it with something we know:

> US spending on **all** pet services (grooming, boarding, walking, training) is commonly reported at around **10 billion dollars a year**.

\`\`\`text
our app-only dog-walking market:   5 billion dollars
ALL pet services, every channel:   about 10 billion dollars
5 / 10 = half of everything?!
\`\`\`

An app for one kind of service, used by one slice of dog owners, taking **half** of all US pet-services spending? That seems far too high. 🤨 One of our assumptions is generous.

Which one? The softest candidates:
- **25 percent app adoption** among dog owners in dense, wealthy areas,
- **2 paid walks every week** for 40 weeks.

Try halving app adoption to 12.5 percent:

\`\`\`text
1.5 million customers x 1,600 dollars = 2.4 billion dollars, about 2.5 billion dollars
\`\`\`

That's a quarter of all pet-services spending: still big, but no longer absurd.

What you say:
> *"My first pass gave 5 billion dollars, but against total pet-services spending that looks high. I'd revise to **1 to 3 billion dollars** in gross bookings, and I'd validate app adoption first."*

Notice what happened: the sanity check didn't just *confirm* the answer, it **changed** it, and it told you which assumption to test first. That's the approach working exactly as intended. 🎯

**Pattern across all three examples:** equation before numbers; every number labelled; rounded figures with careful powers of ten; a sanity check that caught or confirmed the scale; a range in a unit someone can use.`,quiz:{q:`Why is "I'd validate app adoption first" a good thing to say?`,options:["Because app adoption is the easiest number to look up","Because it's the most uncertain assumption and moves the answer the most, so checking it narrows the range fastest","Because interviewers like hearing about apps"],answer:1,why:"The assumption to check first is the one with the biggest uncertainty times impact. App adoption is a pure guess, and the answer scales directly with it, so pinning it down shrinks the range most."}},{emoji:"🎒",title:"Anchors worth carrying",explain:{what:"A short list of approximate facts (people, time, data sizes, money) to start estimates from.",how:"Memorise a few round numbers like 8 billion people, 130 million US households, 86,400 seconds a day and 3 MB per photo, and combine them to derive new ones.",why:"Every estimate begins from at least one anchor; solid anchors make the whole chain more trustworthy and reduce how much you need to guess."},body:`Anchors are your raw material. Carry a pocketful of approximate ones (for estimation only; they shift over time):

**People**
- World population: about **8 billion**. Internet users: about **5.5 billion**. Smartphones in use: around **7 billion**.
- US: about **330 million** people, **130 million** households, **260 million** adults, **160 million** employed.
- China and India: about **1.4 billion** each. EU: about **450 million**. UK: about **68 million**. Zimbabwe: about **16 million**.

**Time**
- A day: **86,400** seconds (call it **100,000**).
- A year: **8,760** hours, about **31.5 million** seconds.

**Data**
- A text email: a few **KB**. A phone photo: about **3 MB**. A minute of HD (high-definition) video: about **100 MB**.

**Money**
- US **GDP** (gross domestic product: the total value of everything a country produces in a year): roughly **$27 trillion**.
- **Median** US household income (the middle value: half of households earn more, half less): roughly **$75,000**.

Derive more from these on the spot: *"130 million households and 330 million people means about 2.5 people per household."* *"8,760 hours a year means a habit of one hour a day is about 4 percent of the year."* 🧠

Why carry anchors? Every estimate starts from at least one, and a solid anchor makes the rest of the chain trustworthy. When you don't have one, label an assumption instead; but the more anchors you hold, the fewer guesses you need.`,words:["GDP","median"],quiz:{q:"Using the anchors, roughly how many people live in an average US household?",options:["About 2.5","About 1.3","About 4"],answer:0,why:"330 million people ÷ 130 million households ≈ 2.5. Combining two anchors like this is a quick way to create a third one on the spot."}},{emoji:"🪤",title:"Traps that sink estimates",body:`Each one is common; each has a simple fix:

1. **Starting with numbers instead of an equation.** *Why it happens:* numbers feel like progress. *Result:* the interviewer can't follow and you can't check yourself. *Fix:* say the equation first.
2. **Not labelling assumptions.** *Why:* it feels like admitting weakness. *Fix:* say "assume" every time you guess, so the interviewer can challenge the right piece.
3. **False precision.** *Why:* the calculator showed lots of digits. *Result:* "16,666,667 uploads" signals you don't understand the uncertainty. *Fix:* round to one or two significant figures.
4. **Losing a power of ten.** *Why:* mental arithmetic with zeros is slippery. *Fix:* write the exponents down; count zeros twice.
5. **No sanity check.** *Result:* you announce that every human uploads a video daily. *Fix:* compare with a known quantity before speaking.
6. **A single number instead of a range.** *Fix:* give a range and the assumption that drives it.
7. **Freezing when you don't know an anchor.** *Why:* it feels like the test is knowledge. It isn't. *Fix:* "I don't know that number, so I'll assume X and flag it."
8. **Panicking when two approaches disagree.** *Why:* it looks like failure. *Fix:* a factor of four is normal; name the assumption that explains it and reconcile into a range.`,quiz:{q:"Which answer shows FALSE precision?",options:['"About 5 to 10 million uploads a day."','"Roughly 17 million, though my uploader share is shaky."','"Exactly 16,666,667 uploads a day."'],answer:2,why:"Eight significant figures from inputs that are rough guesses claims a certainty you don't have. Ranges and rounded figures with a named weak assumption are honest about the uncertainty."}},{emoji:"🎤",title:"How this sounds in the interview",body:`**Talk the whole time.** Silence while you scribble is the one thing that makes these go badly; the interviewer is grading your thinking, so let them hear it. 🗣️

A good rhythm:
1. *"Let me clarify: worldwide, per day, all videos?"*
2. *"I'll estimate it as monthly users times the share who upload times uploads each, divided by 30."*
3. *"About 2.5 billion monthly users, that's an anchor. I'll **assume** 5 percent upload, which is my weakest assumption."*
4. *"2.5 billion times 0.05 is 125 million; times 4 is 500 million a month; about 17 million a day."*
5. *"Sanity check: that's about 1 in 150 monthly users uploading on a given day, which seems plausible."*
6. *"Let me cross-check bottom-up... 4.3 million. A gap of four is normal; it's my uploader share. So 4 to 15 million, most likely 5 to 10."*

**If the interviewer offers a correction** (*"I'd say only 1 percent upload"*), take it gracefully and recompute on the spot. They're testing whether you can update, not whether you were right first time. 🔄

**Company flavour** (same structure every time):
- **Amazon** frames these as business cases: *"how many delivery vans does a city need?"*
- **Google** and **Meta** lean toward product or infrastructure scale.
- **Microsoft** often asks market sizing.

**Follow-ups to expect:**
- *"Which assumption would you validate first?"* → The one with the biggest uncertainty times impact.
- *"Your two approaches disagree; what now?"* → Name the assumption that explains the gap; give a range.
- *"What does that mean for the business?"* → Convert to dollars, servers or hours.`,quiz:{q:'Mid-estimate, the interviewer says "I think your 5 percent uploader share is too high." Best response?',options:["Defend 5 percent firmly to show confidence","Thank them, swap in their figure, recompute out loud, and update the range","Abandon the estimate and start a new approach"],answer:1,why:"Interviewers often nudge an assumption to see if you can update. Changing one labelled input and recomputing is exactly what the structure is built for; digging in or starting over misses the point."}},{emoji:"🏁",title:"Recap: build it, check it, range it",body:`You can now take on any "how many / how much" question calmly:

- 🎯 **Clarify scope**: where, what period, which thing. One slip can cost a factor of 365.
- 🧮 **Write the equation before any numbers**, such as internet users × penetration × share who upload × uploads each.
- 🏷️ **Label every input** as an **anchor** (you know it) or an **assumption** (you're guessing), and **flag the weakest one**, like the share who upload.
- ✂️ **Round aggressively** to one or two significant figures: precision you can't justify is a liability and slows your arithmetic. **Carry powers of ten carefully**: multiply front numbers, add exponents.
- 🧪 **Sanity check** against a known quantity to catch order-of-magnitude errors (3 MB of email per user per day: about one photo, plausible; $5 billion for dog walking: half of all pet services, too high).
- 🤝 **Do top-down and bottom-up** when you can. A **factor of four gap is normal**: name the assumption that explains it and reconcile into a range. That's the strongest possible answer.
- 💼 **Finish with a range in a stakeholder unit**: dollars, servers or hours.

Next up: the **✅ Check**. You'll estimate uploads out loud, reconcile two disagreeing estimates, and explain why rounding and sanity checks matter. Go size something! 🎉`,quiz:{q:'Last one! Which finish is strongest for "How much email storage per year?"',options:['"2,000 petabytes."','"A few exabytes of raw mail, 5 to 10 with replication: roughly 50,000 to 100,000 storage servers a year, and the average email size is my weakest assumption."',`"It's impossible to know without the real data."`],answer:1,why:"It gives a range, converts to a unit the infrastructure team can act on (servers), and names the assumption that drives the uncertainty. A bare number lacks all three, and refusing to estimate fails the question."}}],glossary:[{term:"estimation question",meaning:"An interview question asking for a number you can't look up, such as daily video uploads, to be built from pieces you can guess. Also called a sizing question."},{term:"Fermi estimate",meaning:"A quick, reasonable estimate built by multiplying rough pieces, named after the physicist Enrico Fermi."},{term:"scope",meaning:"Exactly what is being counted: which place, which time period, and which thing."},{term:"decomposition",meaning:"Writing a big unknown as an equation of smaller pieces you can each guess."},{term:"equation",meaning:"A statement that one quantity equals a combination of others, such as uploads = users × share who upload × uploads each."},{term:"unit",meaning:"What a number is measured in, such as per day, per month, per person, bytes or dollars."},{term:"top-down",meaning:"Estimating by starting from a big population and narrowing it down with percentages and rates."},{term:"bottom-up",meaning:"Estimating by starting from one unit, such as one store, one user or one minute, and scaling up."},{term:"anchor",meaning:"A number you actually know or can recall reasonably well, such as the world having about 8 billion people."},{term:"assumption",meaning:"A number you are guessing, said out loud as a guess, such as 'assume 5 percent of users upload'."},{term:"weakest assumption",meaning:"The guess you are least sure of that also moves the answer most; the first thing to check."},{term:"order of magnitude",meaning:"The size of a number in powers of ten. 3,000 and 7,000 are the same order of magnitude; 3,000 and 300,000 differ by two."},{term:"power of ten",meaning:"10 multiplied by itself a number of times: 10^3 is 1,000 and 10^9 is a billion."},{term:"exponent",meaning:"The small raised number in a power of ten, counting the zeros: in 10^9 the exponent is 9."},{term:"scientific notation",meaning:"Writing a number as a value between 1 and 10 times a power of ten, like 1.8 × 10^9 (or 1.8e9 in Python)."},{term:"significant figure",meaning:"A meaningful leading digit. Rounding 1,834 to one significant figure gives 2,000."},{term:"false precision",meaning:"Quoting more exact digits than your inputs can justify, such as 16,666,667 from rough guesses."},{term:"sanity check",meaning:"Comparing your answer with something you know, to catch big errors such as a lost power of ten."},{term:"range",meaning:"A low and a high estimate, such as 5 to 15 million, instead of one falsely precise number."},{term:"stakeholder",meaning:"The person who will act on your answer, such as a finance manager or an infrastructure lead."},{term:"stakeholder unit",meaning:"The form a decision-maker can act on, such as dollars, servers, hours or people."},{term:"server",meaning:"A computer in a data centre that stores data or does work for many users over the internet."},{term:"penetration",meaning:"The share of a population that uses a product, such as half of internet users using a video platform."},{term:"commonly cited figure",meaning:"A number widely published and repeated, good enough to use as an anchor in an estimate."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"A popular programming language that reads almost like English; handy as a calculator during interviews."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"variable",meaning:"A name that holds a value so you can use it later, like a labelled jar."},{term:"f-string",meaning:"Python text written with an f before the quotes, where {} holes are filled in with values, optionally formatted."},{term:"reconcile",meaning:"To work out why two numbers differ and bring them together into one honest answer."},{term:"byte",meaning:"A tiny unit of computer storage, roughly enough for one letter of text."},{term:"kilobyte",meaning:"KB: about a thousand bytes. A short text email is a few kilobytes."},{term:"megabyte",meaning:"MB: about a million bytes. A phone photo is about 3 megabytes."},{term:"terabyte",meaning:"TB: about 10^12 bytes, a trillion. A large home hard drive holds a few terabytes."},{term:"petabyte",meaning:"PB: about 10^15 bytes, a thousand terabytes."},{term:"exabyte",meaning:"EB: about 10^18 bytes, a million terabytes."},{term:"replication",meaning:"Storing several copies of data so it survives if one disk breaks."},{term:"deduplication",meaning:"Storing identical data, such as the same newsletter sent to millions, only once."},{term:"compression",meaning:"Squeezing data so it takes up less storage space."},{term:"capacity planner",meaning:"The person who decides how much computing equipment, such as servers, to buy and when."},{term:"market size",meaning:"The total amount customers would spend on a product or service in a year."},{term:"household",meaning:"A group of people living together in one home."},{term:"seasonality",meaning:"Patterns that repeat with the calendar, such as fewer dog walks booked in winter."},{term:"gross bookings",meaning:"The total amount customers pay through a marketplace before anyone takes a cut."},{term:"take rate",meaning:"The share of each transaction a marketplace keeps as its own revenue."},{term:"revenue",meaning:"The money a business takes in from sales, before costs are taken off."},{term:"GDP",meaning:"Gross domestic product: the total value of everything a country produces in a year."},{term:"median",meaning:"The middle value when numbers are sorted: half are above it and half below."}]};export{e as default};
