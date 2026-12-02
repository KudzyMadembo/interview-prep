const e={id:"stats-descriptive-distributions",unitId:"statistics-probability",order:2,title:"Descriptive statistics and distributions",summary:"Before any test or model, describe the data: its centre, its spread, its shape and its outliers. This lesson defines mean, median, variance, standard deviation and percentiles from scratch, shows with real numbers how one big customer can lift the average by 20 percent while the typical customer does not change, and introduces the distributions that describe most product data: normal, binomial, Poisson and log-normal. It ends with the Central Limit Theorem, the reason averages of skewed data can still be compared with a t-test once samples are large.",keyPoints:["The mean is pulled by extreme values; the median is not. Revenue, session length and delivery time are usually right-skewed, so report the median, percentiles or a trimmed mean alongside the mean.","Before calling a rise in average revenue good news, check whether the median moved or whether a few large accounts moved the mean. Look at the histogram before quoting any summary.","Variance is the average squared distance from the mean; standard deviation is its square root, in the data's units. Both describe spread among values.","Binomial describes the number of successes in n independent yes/no trials (conversions out of visitors). Poisson describes counts of independent events per interval (errors per hour), with mean equal to variance. Log-normal describes positive, right-skewed quantities (session lengths).","Naming the distribution tells you which summary to report and which test is appropriate.","The Central Limit Theorem: the distribution of a sample mean becomes approximately normal as the sample grows, whatever the shape of the data. That is why a t-test on skewed revenue works with a few hundred users per group.","Heavy tails and extreme whales slow that convergence; then consider a trimmed mean or a rank-based test such as Mann-Whitney. The CLT concerns the mean, not the raw data."],body:"",resources:[{title:"Khan Academy: Statistics and probability",url:"https://www.khanacademy.org/math/statistics-probability",type:"course",free:!0},{title:"Seeing Theory: visual introduction to probability and statistics",url:"https://seeing-theory.brown.edu/",type:"tool",free:!0},{title:"pandas user guide: descriptive statistics",url:"https://pandas.pydata.org/docs/user_guide/basics.html#descriptive-statistics",type:"article",free:!0},{title:"StatQuest (Josh Starmer) on YouTube",url:"https://www.youtube.com/@statquest",type:"video",free:!0}],video:{youtubeId:"SzZ6GpcfoQY",title:"Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!!",channel:"StatQuest with Josh Starmer"},check:[{q:"Average revenue per user rose 20 percent last quarter. What do you check before calling it good news, and what statistics do you report alongside the mean?",rubric:["Check whether the median moved or a few large accounts pulled the mean","Revenue is right-skewed, so report median, percentiles or a trimmed mean alongside the mean","Look at the histogram before quoting any summary","Mention that mean is sensitive to outliers while median is not"]},{q:"Explain why a t-test can be valid on heavily skewed revenue data once samples are large, and when you would still hesitate.",rubric:["Central Limit Theorem: the sampling distribution of the mean becomes approximately normal regardless of the data's shape","Needs a reasonably large n per group, a few hundred for typical product data","Heavy tails or extreme whales slow convergence; consider trimmed means or a rank test","The test concerns the mean, not the raw distribution"]},{q:"Match each situation to a distribution and justify it: count of conversions out of 1,000 visitors, number of server errors per hour, session lengths.",rubric:["Conversions out of n trials: binomial","Rare event counts per interval: Poisson","Positive skewed quantities like session length: log-normal","Choosing the distribution tells you which summary statistic and test are appropriate"]}],bites:[{emoji:"📱",title:"Ten friends and their phone bills",body:`Ten friends compare their monthly phone bills. Nine of them pay between 4 and 10 dollars. The tenth runs a small business from their phone and pays 37.

Add them up and divide by ten: the **average bill is 10 dollars**. Yet nine of the ten pay 10 or less. 🤔

Next month, the business owner's bill jumps to 57. Everyone else's stays exactly the same. The average bill is now **12 dollars: a 20 percent rise!** 📈

So... has the typical friend's bill gone up? **Not by a cent.**

This is what happens to *"average revenue per user"* in almost every company. A few huge customers dominate the total, so the average moves when *they* move, whatever most customers are doing. An analyst who announces *"revenue per user is up 20 percent!"* without checking what happened to the typical user can mislead a whole company. Interviewers know this, and they love asking about it.

The tools for answering *"what does this data actually look like?"* are called **descriptive statistics**: numbers and pictures that summarise data's centre, spread, shape and oddities, *before* you run any fancy test.

**By the end you'll be able to:**
- compute and interpret the mean, median, variance, standard deviation and percentiles,
- recognise the four patterns that describe most product data (and say *why* each fits),
- and explain the Central Limit Theorem well enough to justify, or doubt, a test on lopsided data.

Every number here was checked in Python. Let's look at some bills. 🧾`,words:["descriptive statistics"],quiz:{q:"In the story, the average bill rose 20 percent. How many friends' bills actually went up?",options:["One","Five","All ten"],answer:0,why:"Only the business owner's bill changed (37 to 57). That single change added 20 dollars to the total, which lifted the average from 10 to 12 for everyone."}},{emoji:"🌍",title:"Population, sample, and describing first",explain:{what:"The population is every unit you care about; a sample is the part you measured; descriptive statistics summarise a sample's centre, spread, shape and oddities.",how:"Before any test, compute a few summary numbers (centre and spread) and draw a picture of the data's shape, then look for anything strange.",why:"Summary numbers can mislead (as the 20 percent rise did). Describing first shows you which summaries to trust and which test fits."},body:`Two words every statistics conversation starts with:

- The **population** is every unit you care about: all your users, all deliveries.
- A **sample** is the units you actually measured. Most data you analyse is a sample. The number of units in it is called **n**.

Why *describe* data before doing anything clever? Because summaries can lie, and only a quick look reveals how. Picture a doctor who prescribes medicine before even looking at the patient. 🩺 Descriptive statistics are the "looking at the patient" step.

They answer four questions:

| Question | Tools you'll meet |
|---|---|
| **Centre**: what's a typical value? | mean, median, trimmed mean |
| **Spread**: how different are values? | variance, standard deviation, percentiles |
| **Shape**: symmetric or lopsided? | histogram, skew |
| **Oddities**: anything strange? | outliers, spikes, two humps |

Throughout, we'll use small tables you can check by hand. The ten users from the phone-bill story become our main example: their revenue (money they paid the company) in two quarters (three-month periods of the year: Q1 is January to March, Q2 is April to June).

| user | Q1 revenue | Q2 revenue |
|---|---|---|
| 1 | 4 | 4 |
| 2 | 5 | 5 |
| 3 | 6 | 6 |
| 4 | 6 | 6 |
| 5 | 7 | 7 |
| 6 | 8 | 8 |
| 7 | 8 | 8 |
| 8 | 9 | 9 |
| 9 | 10 | 10 |
| 10 | 37 | 57 |

Only user 10 changes. Keep an eye on them. 👀`,words:["population","sample","n","revenue","quarter"],quiz:{q:"A company studies 500 of its 80,000 users. Which is the sample?",options:["The 500 users studied","The 80,000 users","Users not studied"],answer:0,why:"The sample is the units actually measured: the 500. The population is all 80,000 users the company cares about."}},{emoji:"⚖️",title:"Mean vs median: who moved?",explain:{what:"The mean adds all values and divides by the count; the median is the middle value after sorting. The mean is pulled by outliers, the median isn't.",how:"Every value feeds its full size into the mean, so one huge value drags it. The median only depends on the order of values, so changing the biggest value doesn't move it.",why:"Average revenue can rise because one whale grew, while the typical customer stays flat. Comparing mean and median is the first check before calling a change good news."},body:`The **mean** is the everyday average: add up the values, divide by how many there are. The **median** is the middle value once the values are sorted (with an even count, the average of the two middle ones).

**Mean.**

\`\`\`text
Q1: 4 + 5 + 6 + 6 + 7 + 8 + 8 + 9 + 10 + 37 = 100,  100 ÷ 10 = 10
Q2: the total rises by 20 (37 → 57) to 120,       120 ÷ 10 = 12
\`\`\`

Up 20 percent. 📈

**Median.** The ten values are already sorted. With ten values, the middle two are the 5th and 6th:

\`\`\`text
4, 5, 6, 6, [7, 8], 8, 9, 10, 37
              ↑  ↑
median = (7 + 8) ÷ 2 = 7.5     (same in Q2: only the last value changed)
\`\`\`

**The typical user didn't change at all.** 😮

Why do they behave so differently? The mean is **sensitive to outliers**: every value contributes its *full size*. User 10 alone supplies 37 of Q1's 100, more than a third of the total! The median only cares about *which value sits in the middle*, so user 10 could earn a million and the median wouldn't budge.

An **outlier** is a value far from the rest. Very big customers like user 10 are nicknamed **whales** 🐋: few in number, huge in size.

Neither number is "the right one". They answer different questions:
- The **mean** ties to totals: 12 × 10 users = the 120 actually in the bank.
- The **median** describes the typical user.`,words:["mean","median","outlier","whale"],quiz:{q:"If user 10's Q2 revenue were 1,037 instead of 57, what would the Q2 median be?",options:["7.5","103.7","12"],answer:0,why:"The median is the average of the 5th and 6th sorted values, 7 and 8, so 7.5. Changing the largest value never moves the middle. The mean, though, would jump to 110."}},{emoji:"✂️",title:"Trimmed means and reporting both",explain:{what:"A trimmed mean drops a fixed share of the smallest and largest values (say 10 percent from each end) and averages the rest.",how:"Sort the values, remove the chosen share from the bottom and top, and take the ordinary mean of what remains. Here: drop 4 and 37, average the other eight, giving 7.375.",why:"It keeps most of the data but stops a few extreme values from controlling the result. Reporting it (or the median) next to the mean reveals whether a change is broad or driven by a few whales."},body:`A middle path between mean and median: the **trimmed mean**. Drop a small fixed share of the smallest *and* largest values, then average what's left.

With ten users, trimming 10 percent from each end means dropping one value at each end:

\`\`\`text
Q1 sorted: [4], 5, 6, 6, 7, 8, 8, 9, 10, [37]   drop 4 and 37
remaining: 5 + 6 + 6 + 7 + 8 + 8 + 9 + 10 = 59
trimmed mean = 59 ÷ 8 = 7.375                 (same in Q2: 57 gets dropped too)
\`\`\`

| | Q1 | Q2 | change |
|---|---|---|---|
| Mean | 10 | 12 | +20% |
| Median | 7.5 | 7.5 | 0% |
| Trimmed mean (10%) | 7.375 | 7.375 | 0% |

Three summaries, one story: **the rise came entirely from one user.** 🕵️

This "average revenue per user" figure has a common nickname, **ARPU**. When revenue is lopsided (a long tail of big spenders, which revenue almost always is), report the mean **alongside** a robust summary, meaning one that outliers can't drag around: the median, a trimmed mean, or **percentiles** (coming up in a moment).

**Report both, and explain any gap.** For example:

> *"ARPU rose 20 percent, from 10 to 12 dollars. The median user is flat at 7.50; the whole increase comes from our largest account."*

That sentence is honest, useful, and exactly what an interviewer wants to hear. It also points to the real business question: *what happened with that one big account?*`,words:["trimmed mean","ARPU","robust"],quiz:{q:"Values 1, 2, 3, 4, 100. What is the trimmed mean after dropping one value from each end?",options:["22","2.5","3"],answer:2,why:"Drop 1 and 100, leaving 2, 3, 4. Their mean is 9 ÷ 3 = 3. The untrimmed mean, 110 ÷ 5 = 22, is dragged up by the 100."}},{emoji:"📏",title:"Spread: variance and standard deviation",explain:{what:"Variance is the average squared distance of values from the mean (dividing by n − 1 for a sample); standard deviation (SD) is its square root, in the data's units.",how:"Subtract the mean from each value, square the results, add them, divide by n − 1 to get the variance, then take the square root to get the SD.",why:"They measure how spread out values are, which you need to judge whether a difference is big or ordinary. Because squaring magnifies large deviations, they're sensitive to outliers."},body:`Centre isn't enough; two groups with the same average can be very different. Spread measures how far values sit from each other. Take five delivery times in minutes: **18, 20, 22, 25, 35**.

\`\`\`text
mean       = (18 + 20 + 22 + 25 + 35) ÷ 5 = 120 ÷ 5 = 24
deviations = −6, −4, −2, 1, 11          (each value minus 24)
squares    = 36, 16, 4, 1, 121          (sum = 178)
variance   = 178 ÷ (5 − 1) = 44.5       (a sample divides by n − 1)
SD         = square root of 44.5 ≈ 6.67 minutes
\`\`\`

Step by step:
- A **deviation** is a value's distance from the mean (value minus mean). Deviations always add to zero (−6 − 4 − 2 + 1 + 11 = 0), so we **square** them (multiply each by itself) to make them all positive.
- **Variance** is the average squared deviation. For a sample we divide by n − 1 rather than n, a small correction because deviations measured from the sample's own mean come out slightly too small.
- **Standard deviation** (**SD**) is the **square root** of the variance (the number that, times itself, gives the variance). It puts spread back in minutes.

**Reading it:** a typical delivery is roughly 6 to 7 minutes from the average.

Now notice: the 35-minute delivery contributes **121 of the 178**, about two thirds of the total! 😮 Squaring makes big deviations dominate, so **the SD is sensitive to outliers too**, just like the mean.

Variance and SD both describe spread **among the values themselves**. That's different from how sure you are of the average, which is a separate idea for another lesson.`,words:["deviation","square","variance","standard deviation","SD","square root"],quiz:{q:"Values 3, 5, 7 (mean 5). What is the sample variance?",options:["4","8","2"],answer:0,why:"Deviations −2, 0, 2; squares 4, 0, 4; sum 8. Divide by n − 1 = 2 to get 4. The SD would be the square root of 4, which is 2."}},{emoji:"📊",title:"Percentiles: describing the tail",explain:{what:"A percentile is the value below which a given share of the data falls; p50 is the median, p90 is the value 90 percent of observations are below.",how:"Sort the values and find the point a chosen share of the way along. The interquartile range (IQR) is p75 minus p25: the width of the middle half.",why:"Percentiles describe the tail (the slow deliveries, the big spenders) that the mean hides, and the IQR measures spread without being dragged by outliers."},body:`A **percentile** answers *"what value is a given share of the data below?"* The p-th percentile is the value below which about p percent of the data falls.

- **p50** (the 50th percentile) is the median: half below, half above.
- **p90** is the value 90 percent of observations are below. If p90 delivery time is 33 minutes, **one customer in ten waits longer than 33 minutes.**
- **p25** and **p75** are called **quartiles**: they cut off the bottom quarter and the top quarter.

Picture 100 deliveries lined up from fastest to slowest. ⏱️ p90 is roughly the 90th one in the line.

**Why percentiles matter:** they describe the experience of people *in the tail* (the far end of the data, where the extreme values live), which the mean hides. Teams that run websites write their speed targets as p95 or p99 response times (how long a page takes to answer), because a fine-looking mean can hide the slow experiences users actually complain about.

A robust measure of spread built from percentiles: the **interquartile range** (**IQR**) = p75 − p25, the width of the middle half of the data. Unlike the SD, it ignores the extremes entirely.

For our five deliveries (18, 20, 22, 25, 35), Python's \`statistics.quantiles\` gives p25 = 19 and p75 = 30, so IQR = 30 − 19 = 11 minutes. With only five values, quartiles are rough guesses, so see the IQR shine on a bigger set: the 20 values 10, 11, 12, ..., 29 have an SD of about 5.9 and an IQR of 10.5. Turn the largest value, 29, into 500: the SD leaps to about 108, while the IQR stays exactly 10.5. 🛡️

One small warning: different tools (Excel, Python and others) use slightly different rules for percentiles of *small* samples. Don't panic if they disagree by a little.`,words:["percentile","p50","p90","quartile","tail","interquartile range","IQR"],quiz:{q:"A website's p99 page time is 4 seconds. What does that mean?",options:["99 percent of pages take 4 seconds","The average is 4 seconds","About 1 page view in 100 takes longer than 4 seconds"],answer:2,why:"p99 is the value 99 percent of observations are below, so about 1 percent are slower. It says nothing directly about the average."}},{emoji:"🖼️",title:"Shape: always look at the histogram",explain:{what:"A histogram is a bar chart counting how many values fall in each range; it shows the distribution's shape, such as skew.",how:"Split the range of values into equal-width bins, count the values in each, and draw a bar per bin. A long tail to the right means right skew, with the mean above the median.",why:"Shape decides which summary to trust. Skew, two humps, spikes and impossible values are invisible in a single number but obvious in a picture."},body:`A **distribution** is the pattern of how often each value occurs. You see it with a **histogram**: group values into ranges ("0 to 5 dollars", "5 to 10") and draw a bar for how many values fall in each.

Our Q1 revenue as a histogram:

\`\`\`text
revenue    users
0-10    | #########     (9 users)
10-20   |
20-30   |
30-40   | #             (user 10: 37)
\`\`\`

Nine bars bunched on the left, one far to the right. That picture says *"report the median"* more clearly than any rule. 🎨

This lopsidedness is called **skew**. **Right-skewed** data (also called positively skewed) has a long tail of large values stretching to the right. In right-skewed data, the **mean sits above the median**, because the tail drags the mean towards it. Here: mean 10, median 7.5.

Revenue, session lengths, delivery times and house prices are usually right-skewed: there's a floor (you can't spend less than zero) but no ceiling.

**Look at the histogram before quoting any summary.** It shows you at once:

| You see | It might mean |
|---|---|
| symmetric hump | mean and median agree; fine to use the mean |
| long right tail | report median and percentiles too |
| two humps | two different kinds of users mixed together |
| a tall spike at 0 | a default value recorded for missing data |
| impossible values | data errors (a negative age) |

None of these show up in a mean. Thirty seconds with a picture can save you from a wrong headline. 🙈`,words:["distribution","histogram","skew","right-skewed"],quiz:{q:"A dataset's mean is 45 and its median is 20. What shape is most likely?",options:["Symmetric","Every value equals 20","Right-skewed, with a long tail of large values"],answer:2,why:"A mean far above the median means a few large values are dragging the mean up: a long right tail. In symmetric data the two would be close."}},{emoji:"🚨",title:"Outliers: ask what they are first",explain:{what:"An outlier is a value far from the rest; it may be a data error, a real but rare event, or a member of a different population such as a bot.",how:"Inspect the row, find out where it came from, then fix or drop errors, keep real rare events (reporting robust statistics too), and analyse different populations separately.",why:"Deleting real outliers distorts totals and hides important facts (like one account driving growth); keeping errors or bots corrupts summaries. Each case needs its own treatment."},body:`You've spotted an outlier. Before deleting it, **decide what it is**, because different kinds need different treatment.

| Kind of outlier | Example | What to do |
|---|---|---|
| **Data error** | an age of −3, a 900-hour delivery | fix it if you can, otherwise drop it |
| **Real but rare event** | a genuine bulk order of 5,000 dollars | keep it, but also report robust statistics |
| **Different population** | a **bot** (an automated program pretending to be a user) making 10,000 visits | analyse it separately |

Why not just delete every outlier? Because the "outlier" might be the most important thing in your data. 🐋 If user 10 is a real customer paying 57 dollars a month, deleting them makes your revenue totals wrong, and hides the fact that one account drives your growth. That's a business risk worth flagging, not a nuisance to hide.

On the other hand, keeping a bot in your "user" data mixes two different things: the bot's behaviour says nothing about humans.

A good analyst's habit:
1. **Look** at the outlier's row: is it possible? (Ages can't be negative.)
2. **Ask** where it came from: a real customer, a test account, a bot, a typing slip?
3. **Decide** and **say** what you did: *"I kept the bulk order but report the median alongside the mean."*

The worst move is silently deleting values you don't like. That's how analyses become wrong without anyone noticing.`,words:["bot"],quiz:{q:"A customer's 5,000-dollar order is real and far above everyone else's. What should you do?",options:["Keep it and report the median or a trimmed mean alongside the mean","Delete it, it's an outlier","Change it to the average"],answer:0,why:"It's a real but rare event, so deleting it would make totals wrong. Keep it, and add robust statistics so it doesn't mislead about the typical customer."}},{emoji:"🔍",title:'Worked check: "ARPU is up 20 percent!"',explain:{what:"A step-by-step check for a rise in average revenue: histogram, mean versus median, percentiles, then the share coming from the biggest users.",how:"Look at the shape, see if the median moved with the mean, check whether p75 or p90 moved, measure how much of the increase came from the top 1 percent, then report robust statistics next to the mean.",why:"Right-skewed revenue lets a few whales move the mean alone. This routine separates broad growth from one big account, which lead to very different business decisions."},body:`Your manager is thrilled: *"Average revenue per user rose 20 percent last quarter!"* Before calling it good news, run this checklist, in this order.

**Step 1: look at the histogram.** Revenue is right-skewed: a tall bunch of small spenders and a thin tail of whales. Are there whales at all? Did the tail get longer?

**Step 2: compare the mean with the median.**

| | Q1 | Q2 |
|---|---|---|
| Mean | 10 | 12 (+20%) |
| Median | 7.5 | 7.5 (0%) |

The mean rose, the median didn't. 🚩 Something at the top moved, not the middle.

**Step 3: check percentiles.** Did p75 (the top quarter's threshold) or p90 move? Here, no: only the very top value changed.

**Step 4: find who drove it.** How much of the increase came from the top 1 percent of users? Here: user 10 went from 37 to 57, adding 20 of the total's 20-dollar rise. **100 percent of the growth is one account.**

**Step 5: report.** Mean *alongside* median, percentiles or a trimmed mean, plus the concentration:

> *"ARPU is up 20 percent, but the median is flat at 7.50 and the trimmed mean is unchanged at 7.375. The whole rise is one large account, which grew from 37 to 57. Good news for that relationship, but not a broad improvement; it's also a concentration risk if that account leaves."*

Why this order? The histogram tells you *which* summaries to trust; mean versus median tells you *whether* the change is broad; percentiles tell you *where* it happened; the top-1-percent share tells you *who*. The mean is sensitive to outliers; the median isn't. Use both.`,quiz:{q:"ARPU rose 15 percent and the median also rose about 15 percent. What does that suggest?",options:["The rise is probably broad, not just a few whales","One whale caused everything","The data must be wrong"],answer:0,why:"If the typical user (the median) moved as much as the mean, the increase reaches ordinary users. A whale-driven rise moves the mean while the median stays flat."}},{emoji:"🔔",title:"The normal distribution",explain:{what:"The normal distribution is the symmetric bell-shaped curve; about 68, 95 and 99.7 percent of values lie within 1, 2 and 3 SDs of the mean.",how:"Values bunch around the mean and fall off evenly on both sides. Knowing the mean and SD tells you roughly where most values will land.",why:"It describes noise and, crucially, averages of large samples. Many common tests assume something is roughly normal, so you need to recognise when it is and isn't."},body:`Statisticians have names for patterns that keep turning up. Knowing which one fits your data tells you what to report and which test to use. First, the most famous.

The **normal distribution** is the symmetric bell curve. 🔔 Most values cluster around the mean, and they thin out evenly on both sides. Its handy rule of thumb, often called **68-95-99.7**:

| within ... of the mean | share of values |
|---|---|
| 1 SD | about 68% |
| 2 SD (more precisely 1.96) | about 95% |
| 3 SD | about 99.7% |

**Example.** Delivery times normal with mean 30 and SD 5:

\`\`\`text
1 SD: 30 − 5 = 25  to  30 + 5 = 35    → about 68% of deliveries
2 SD: 30 − 10 = 20 to  30 + 10 = 40   → about 95% of deliveries
3 SD: 30 − 15 = 15 to  30 + 15 = 45   → about 99.7% of deliveries
\`\`\`

So a 47-minute delivery would be very unusual (more than 3 SD above the mean).

\`\`\`text
                 ▁▃▅▇█▇▅▃▁
           ▁▂▃▅▇█████████▇▅▃▂▁
   ───────────────┼───────────────
       20    25   30   35    40
\`\`\`

Where does it appear? Measurement noise, people's heights, and, most importantly for analysts, **averages of large samples**, even when the raw data isn't normal at all. That surprising fact is the Central Limit Theorem, coming later, and it's why the bell curve is everywhere in statistics. Meanwhile, notice what's *not* normal: revenue, with its long right tail, is clearly not a symmetric bell.`,words:["normal distribution"],quiz:{q:"Heights are normal with mean 170 cm and SD 10 cm. About what share are between 150 and 190 cm?",options:["About 68%","About 99.7%","About 95%"],answer:2,why:"150 and 190 are 20 cm, which is 2 SD, either side of 170. About 95 percent of a normal distribution lies within 2 SD of the mean."}},{emoji:"🪙",title:"Bernoulli and binomial: counting yeses",explain:{what:"A Bernoulli trial is one yes/no event with probability p; the binomial distribution is the number of yeses in n independent such trials.",how:"Count the ways k yeses can be arranged and multiply by p^k × (1 − p)^(n − k). Its mean is n × p and its variance n × p × (1 − p).",why:"Conversions out of visitors are binomial, so this tells you how much day-to-day wobble is normal (an SD of about 5 on 30) and points you to tests built for proportions."},body:`A **probability** is a number from 0 to 1 for how often something happens in the long run (0.5 = half the time). Two events are **independent** if one tells you nothing about the other, like two separate coin flips.

A **Bernoulli trial** is a single yes/no event with probability p of "yes": one visitor buys or doesn't, one coin lands heads or doesn't. A visitor buying is called a **conversion**.

The **binomial distribution** describes **how many yeses** you get from n independent Bernoulli trials, all with the same p. The probability of exactly k yeses is:

\`\`\`text
P(k) = (number of ways to choose which k trials are yes) × p^k × (1 − p)^(n − k)
\`\`\`

(\`p^k\` means p multiplied by itself k times.)

**Coin check:** three fair flips (p = 0.5), exactly two heads?

| way | probability |
|---|---|
| H H T | 0.5 × 0.5 × 0.5 = 0.125 |
| H T H | 0.125 |
| T H H | 0.125 |
| **total** | 3 × 0.125 = **0.375** |

The binomial's **mean is n × p** and its **variance is n × p × (1 − p)**.

**Product example:** 1,000 visitors, each converting with p = 0.03.

\`\`\`text
mean     = 1000 × 0.03 = 30 conversions
variance = 1000 × 0.03 × 0.97 = 29.1
SD       = square root of 29.1 ≈ 5.39
\`\`\`

So 25 or 36 conversions on a given day is just **ordinary noise** (about one SD from 30), not a crisis or a triumph. 🎢

Binomial fits whenever you count yeses out of a fixed number of attempts: conversions out of visitors, clicks out of views, faulty items out of a batch.`,words:["probability","independent","Bernoulli trial","conversion","binomial distribution"],quiz:{q:"200 visitors each convert with p = 0.1. What is the expected (mean) number of conversions?",options:["20","10","2"],answer:0,why:"The binomial mean is n × p = 200 × 0.1 = 20. The variance would be 200 × 0.1 × 0.9 = 18."}},{emoji:"🐟",title:"Poisson: counting events per hour",explain:{what:"The Poisson distribution describes counts of independent events in a fixed stretch of time occurring at a steady average rate; its mean equals its variance.",how:"With an average of 2 per hour, P(k) = e^(−2) × 2^k ÷ k!; for another average rate, swap that number in for both 2s. Compare the counts' variance with their mean: if the variance is much bigger, events are bursty and Poisson doesn't fit.",why:"It models errors, tickets and arrivals, tells you how many are normal (2 or 3 errors in an hour are common), and its mean-equals-variance check catches bursty data."},body:`The **Poisson distribution** (said "pwah-son", French for fish 🐟) describes **counts of independent events in a fixed stretch of time** when events happen at a steady average rate: errors per hour on a **server** (a computer that runs a website or app and answers requests), support tickets per day, cars passing per minute.

If errors average 2 per hour, the probability of exactly k errors in an hour is:

\`\`\`text
P(k) = e^(−2) × 2^k ÷ k!
\`\`\`

Here **e** is a special mathematical constant, about 2.718, and **k!** ("k **factorial**") means k × (k − 1) × ... × 1, so 3! = 3 × 2 × 1 = 6 (and 0! = 1 by definition). e^(−2) is about 0.135.

| errors in an hour | calculation | probability |
|---|---|---|
| 0 | 0.135 × 1 ÷ 1 | 0.135 |
| 1 | 0.135 × 2 ÷ 1 | 0.271 |
| 2 | 0.135 × 4 ÷ 2 | 0.271 |
| 3 | 0.135 × 8 ÷ 6 | 0.180 |
| 4 or more | 1 − (the four above) | 0.143 |

**The magic property:** a Poisson's **mean equals its variance**. 🪄 That gives a quick health check. If your hourly error counts average 2 but have a variance of 9, the events are *not* independent: errors are arriving in **bursts** (say, during an outage, one failure triggers many). Then Poisson is the wrong model, and treating it as Poisson would make big spikes look far rarer than they really are.

Binomial versus Poisson: binomial counts yeses out of a *fixed number of attempts* (1,000 visitors). Poisson counts events with *no fixed number of attempts*, just a rate per hour.`,words:["Poisson distribution","server","e","factorial"],quiz:{q:"Hourly support tickets average 5 with a variance of 5.2. Does Poisson look reasonable?",options:["Yes, the variance is close to the mean","No, Poisson needs variance 0","No, the mean must be 1"],answer:0,why:"A Poisson's mean equals its variance, and 5 versus 5.2 is close. A variance far above the mean (say 20) would suggest bursts of related tickets."}},{emoji:"📈",title:"Log-normal: the long right tail",explain:{what:"A log-normal distribution describes positive values whose logarithm is normal: right-skewed, with a hump of ordinary values and a long tail of big ones.",how:"When many small effects multiply, logs turn them into a sum, which comes out normal. Undoing the log stretches the right side into a long tail, so the mean (e^2.5 ≈ 12.2) sits well above the median (e^2 ≈ 7.4).",why:"Session lengths and revenue usually look like this, so it tells you to report medians and percentiles (or analyse the log) rather than trusting the mean alone."},body:`First, a word. A **logarithm** (log for short) answers *"what power gives this number?"* The natural log uses e (about 2.718): log(e^2) = 2. Logs turn multiplying into adding and squash big numbers: e^2 ≈ 7.4, e^3 ≈ 20, e^5 ≈ 148.

The **log-normal distribution** describes a positive quantity whose **logarithm is normally distributed**. It arises when many small effects **multiply** together (a session lasts longer if you're interested × have time × the page opens quickly...). The result is right-skewed: a big hump of ordinary values and a long tail of large ones.

Session lengths, revenue per customer, house prices and file sizes all look like this.

**Example.** If the log of session length (in minutes) is normal with mean 2 and SD 1:

\`\`\`text
median session = e^2   ≈ 7.4 minutes
mean session   = e^2.5 ≈ 12.2 minutes
\`\`\`

(For a log-normal, the mean is e^(mean of log + SD of log squared ÷ 2) = e^(2 + 0.5) = e^2.5.)

The mean is **65 percent bigger** than the median, pulled up by the tail of very long sessions. 🤯

**What to do with log-normal data:**
- report the **median and percentiles**, not just the mean,
- or analyse the **logarithm** of the values, which is nicely bell-shaped.

**Power law** (briefly): even heavier tails, where a few items take most of the total: followers per account, sales per product, a few hits and many flops. The mean can be dominated by a handful of values, so report the **share held by the top 1 percent** too.`,words:["logarithm","log-normal distribution","power law"],quiz:{q:"For log-normal session lengths, which is usually bigger?",options:["The mean","They're always equal","The median"],answer:0,why:"The long right tail of very long sessions pulls the mean up, while the median stays at the middle value. In the example, mean ≈ 12.2 and median ≈ 7.4."}},{emoji:"🗺️",title:"Naming the distribution guides your choices",explain:{what:"Matching a situation to a named distribution: binomial for yeses out of n trials, Poisson for event counts per hour, log-normal for positive skewed quantities.",how:"Ask: is it yes/no out of a fixed number of attempts (binomial)? A count of events with no fixed number of attempts (Poisson)? A positive amount with a long right tail (log-normal)? Then use that distribution's recommended summary and test.",why:"The distribution decides what summary is honest (proportion, rate, median) and which hypothesis test is valid, so naming it is the first step of any sound analysis."},body:`Why bother naming the pattern? Because **the name tells you which summary to report and which test fits.** It's like a doctor's diagnosis: once you know what it is, you know what treatment to use. 🩺

| Situation | Distribution | Why it fits | What it tells you to do |
|---|---|---|---|
| Conversions out of 1,000 visitors | **binomial** | a fixed number of independent yes/no trials | report a proportion (30 of 1,000 = 3%); compare groups with a test built for proportions |
| Server errors per hour | **Poisson** | independent event counts at a steady rate, no fixed number of attempts | check variance ≈ mean; if far bigger, events are bursty and you need another model |
| Session lengths | **log-normal** | positive values, right-skewed, many multiplying effects | report median and percentiles; consider analysing the log |
| Measurement noise, averages of big samples | **normal** | symmetric bell | mean and SD describe it well; 68-95-99.7 rule applies |

A **hypothesis test** is a recipe for deciding whether a difference in your data (say, between two groups) is bigger than random noise would produce. A **proportion test** compares shares like conversion rates; a **t-test** compares means. Which test is appropriate depends on the distribution you've named.

So when an interviewer asks *"what distribution is this?"*, don't stop at the name. Give the **reason** it fits (yes/no trials? event counts? positive and skewed?) and **what it means for the analysis**. That second half is what separates a memorised answer from real understanding. 💡`,words:["hypothesis test","proportion test","t-test"],quiz:{q:"Number of customer complaints received per day, at a steady average rate. Which distribution?",options:["Binomial","Poisson","Log-normal"],answer:1,why:"It's a count of independent events per fixed stretch of time, with no fixed number of attempts: Poisson. Binomial needs a set number of yes/no trials."}},{emoji:"🎩",title:"The Central Limit Theorem",explain:{what:"The Central Limit Theorem (CLT): the sample mean of n independent values becomes approximately normally distributed as n grows, whatever the shape of the raw data.",how:"Averaging many values lets the rare large ones and common small ones balance out. The sampling distribution of the mean narrows (SD ÷ square root of n) and loses its skew as n increases.",why:"It's why a t-test, which needs a roughly normal sample mean, can be valid on skewed revenue data once groups are large enough."},body:`Here's a puzzle. 🧩 A t-test compares the means of two groups, and it relies on the **sample mean** being roughly normally distributed. Revenue is skewed, not normal. So why do analysts happily run t-tests on revenue?

The answer is one of the most important results in all of statistics: the **Central Limit Theorem** (**CLT**).

> If you take a sample of n independent values from almost any distribution and compute its mean, then as n grows, the distribution of that sample mean gets closer and closer to normal, centred on the true mean, with SD equal to the data's SD divided by the square root of n.

Unpack it with an analogy. Imagine a very lopsided dice: it lands on 1 most of the time but occasionally on 100. 🎲
- **One roll** is wildly unpredictable and lopsided.
- **The average of 300 rolls** comes out close to the true average almost every time, and if you repeated "average of 300 rolls" many times, those averages would form a neat bell shape.

Averaging lets the rare huge values and the common small ones balance out. The more values you average, the more symmetric the pattern of averages becomes.

**The key distinction:** the **raw data stays skewed**. Individual revenues are still lopsided. It's the **average of many draws** that becomes bell-shaped. The pattern of those averages has its own name: the **sampling distribution** of the mean (the distribution you'd get from computing the mean of many separate samples of the same size).

Since a t-test is a test *about the mean*, the CLT is exactly what it needs. Let's watch it happen. 👀`,words:["Central Limit Theorem","CLT","sampling distribution"],quiz:{q:"According to the CLT, what becomes approximately normal as n grows?",options:["The raw revenue values","The distribution of the sample mean","The median of every sample"],answer:1,why:"The CLT is about the mean of a sample. The raw data stays as skewed as ever, and the theorem says nothing about medians."}},{emoji:"🐍",title:"Worked example: watching the CLT in Python",explain:{what:"A simulation that draws many samples from skewed log-normal data and measures how lopsided the sample means are at different sample sizes.",how:"It makes 100,000 skewed session lengths, then for n = 5, 30 and 300 takes 3,000 samples, records each sample's mean, and reports the skewness of those means.",why:"Watching the skewness of the means shrink as n grows shows the Central Limit Theorem in action and tells you roughly how much data skewed data needs."},body:"Let's watch skewed session lengths become bell-shaped averages, using **Python** (a programming language for writing instructions a computer follows) to run a **simulation** (an experiment with made-up random data).\n\n```python\nimport random\nimport statistics\n\ndef skewness(values):\n    m = statistics.mean(values)\n    s = statistics.pstdev(values)\n    return sum(((v - m) / s) ** 3 for v in values) / len(values)\n\nrandom.seed(7)\nsessions = [random.lognormvariate(2, 1) for _ in range(100_000)]\nprint(\"raw\", round(statistics.mean(sessions), 2), round(statistics.median(sessions), 2), round(skewness(sessions), 2))\n\nfor n in (5, 30, 300):\n    means = [statistics.mean(random.sample(sessions, n)) for _ in range(3000)]\n    print(n, round(statistics.mean(means), 2), round(statistics.median(means), 2), round(skewness(means), 2))\n```\n\nBlock by block:\n- `import random` and `import statistics` bring in Python's ready-made toolkits for random numbers and for means, medians and SDs.\n- `def skewness(values):` creates a **function** (a named, reusable recipe) called `skewness`, measuring lopsidedness. It computes the mean `m` and SD `s`, standardises each value (`(v - m) / s`), cubes it (`** 3` means \"to the power 3\"), which lets big positive deviations dominate, and averages: `sum(...)` adds them up and `len(values)` counts them. `return` hands the answer back. **Skewness** of 0 means symmetric; positive means a long right tail.\n- `random.seed(7)` fixes the random numbers so every run gives the same output.\n- `sessions` is a **list** (an ordered collection) of 100,000 log-normal session lengths. `random.lognormvariate(2, 1)` draws one value whose log has mean 2 and SD 1; `for _ in range(100_000)` repeats that 100,000 times.\n- `print` shows the raw data's mean, median and skewness, rounded to 2 decimals.\n- `for n in (5, 30, 300):` is a **for loop**: it repeats the indented lines for each sample size. Each time it draws 3,000 samples of size n (`random.sample`), keeps each sample's mean, and prints the mean, median and skewness of those 3,000 means.",words:["Python","simulation","function","skewness","list","for loop"],quiz:{q:"What does a skewness of 0 mean?",options:["The data has a long right tail","All values are zero","The data is symmetric"],answer:2,why:"Skewness measures lopsidedness. Zero means balanced on both sides; a positive value means a long right tail of big values."}},{emoji:"📋",title:"Reading the output: how big is big enough?",explain:{what:"Interpreting the simulation: as sample size grows, the sample means stay centred on the true mean and their skewness shrinks towards 0.",how:"Compare the skewness column across rows: 1.94 at n = 5, 0.93 at n = 30, 0.35 at n = 300. Only around a few hundred does the sampling distribution look close to normal.",why:'It shows the CLT is real but gradual: the popular "n = 30" rule fails for heavily skewed data, and you need a few hundred per group for typical product data.'},body:`The program printed (Python 3.9):

\`\`\`text
raw 12.21 7.39 5.53
5 12.07 10.38 1.94
30 12.19 11.79 0.93
300 12.24 12.19 0.35
\`\`\`

Row by row:

| data | mean | median | skewness | what it says |
|---|---|---|---|---|
| raw sessions | 12.21 | 7.39 | 5.53 | very right-skewed; mean far above median |
| means of 5 | 12.07 | 10.38 | 1.94 | still clearly skewed |
| means of 30 | 12.19 | 11.79 | 0.93 | less skewed, but not yet symmetric |
| means of 300 | 12.24 | 12.19 | 0.35 | nearly symmetric; mean and median agree |

Three lessons in this table:

1. **The sample means always centre on the true mean** (about 12.2, matching e^2.5 from the log-normal bite), at every n.
2. **As n grows, their skew melts away.** 5.53 → 1.94 → 0.93 → 0.35. At n = 300 the pattern of means is close to the bell shape the t-test assumes. 🔔
3. **n = 30 is NOT enough here.** 😮 You'll often hear "30 is large enough" quoted as a rule. For data this skewed, the means of 30 still have skewness near 1. For typical product data, analysts want **a few hundred users per group**, and **the heavier the tail, the more you need**.

So the honest answer to *"can I run a t-test on skewed revenue?"* is: **yes, with a reasonably large n per group** (a few hundred for typical product data), because the test concerns the mean, and the CLT makes the mean approximately normal. Not "yes, always", and not "yes, from 30". The raw data's shape decides how much data "large enough" means.`,quiz:{q:"Based on the simulation, is n = 30 per group enough for a t-test on these session lengths?",options:["Not really: the means of 30 are still noticeably skewed; a few hundred is safer","Yes, 30 is always enough","No test can ever be used on skewed data"],answer:0,why:"At n = 30 the means still had skewness 0.93. At 300 it fell to 0.35. Skewed data needs larger samples before the CLT makes the mean close to normal."}},{emoji:"🐋",title:"When to still hesitate: whales and heavy tails",explain:{what:"The limits of the CLT: it concerns the mean only, it converges slowly with extreme whales or heavy tails, and it needs independent observations.",how:"With a huge outlier, one user can swing a group's mean, so the sample mean needs far more data to look normal. Trimming, capping, or a rank-based test like Mann-Whitney limits any one user's influence.",why:"Knowing when the t-test's justification weakens, and naming a robust alternative with a reason, is exactly the judgement interviewers look for."},body:`The CLT is powerful, but it has three limits worth saying out loud.

**1. It's about the mean, not the raw data.** The CLT doesn't make individual revenues normal, and it says nothing about medians. A t-test is a test *about means*, which is why the CLT is the right justification for it.

**2. Extreme whales and very heavy tails slow it down a lot.** If one customer is worth a thousand times the median, that single person can swing a group's mean on their own. 🐋 Imagine comparing two groups of 300 users; if one whale happens to land in group B, group B "wins", whatever the change you were testing. The sample mean then takes a *very* large n to settle into a bell shape. **Convergence** (getting close to the normal shape) is slow.

What to do then, and **say why**:
- a **trimmed mean** (drop the top and bottom few percent) or a **capped mean** (also called winsorised: replace values above, say, p99 with the p99 value), so no single user dominates;
- a **rank-based test**, which uses the *order* of values rather than their sizes, so a huge value just counts as "the largest". The common one is the **Mann-Whitney** test.

Then check whether your conclusion **holds under both** the ordinary t-test and the robust alternative. If it does, you can be confident; if not, the whales are driving the result.

**3. It needs independent observations.** Many sessions from the same user are linked, not independent, and the CLT's promise weakens.

| Situation | Hesitate? | Do |
|---|---|---|
| skewed revenue, a few hundred users per group, no extreme whales | not much | t-test is fine |
| 10 users per group | yes | collect more data; compare medians |
| one user worth 1,000 × the median | yes | trimmed or capped mean, Mann-Whitney |`,words:["convergence","capped mean","rank-based test","Mann-Whitney"],quiz:{q:"Two groups of 400 users; group B contains one customer worth 1,000 times the median. Best move?",options:["Trust the t-test, the CLT guarantees it","Delete the customer without saying anything","Also try a trimmed mean or Mann-Whitney test and see if the conclusion holds"],answer:2,why:"One whale can swing a mean by itself and slows the CLT's convergence. Checking a robust alternative (and saying why) shows whether the result is real. Silently deleting a real customer hides information."}},{emoji:"🚧",title:"Traps beginners fall into",body:`These catch people all the time:

1. **Quoting the mean of skewed data alone.** It happens because the mean is the default in every tool. Report the median and a percentile next to it.
2. **Celebrating a rising average without checking the median.** Check whether a few large accounts moved the mean (and how much of the rise came from the top 1 percent).
3. **Skipping the histogram.** Two humps, spikes at zero and impossible values only show up in a picture.
4. **Deleting outliers without asking what they are.** Errors, rare real events and different populations (bots) need different treatment.
5. **Assuming n = 30 is always enough.** For heavily skewed data it isn't: the simulation's means of 30 still had skewness near 1. Check how skewed the data is.
6. **Thinking the CLT makes the data normal.** It makes the *sample mean* approximately normal. The raw data stays skewed, and the test is about the mean.
7. **Calling every count Poisson.** Check that the variance is close to the mean. Bursty events (variance far above the mean) break the model.
8. **Forgetting that SD is sensitive to outliers too.** One 35-minute delivery supplied two thirds of the squared deviations. The IQR is a robust alternative.`,quiz:{q:"Your hourly error counts have mean 3 and variance 15. What's the most sensible conclusion?",options:["Errors arrive in bursts, so a plain Poisson model doesn't fit","Perfect Poisson data","The mean must be wrong"],answer:0,why:"A Poisson's variance should be close to its mean. Variance five times the mean means the events aren't independent, such as errors bunching together during an outage."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**"Average revenue per user rose 20 percent. Is that good news?"**
Answer in a fixed order: histogram, then mean versus median, then percentiles, then outliers.
> *"Revenue is right-skewed, so a few large accounts can move the mean on their own. I'd check whether the median and p75 moved, how much of the increase came from the top 1 percent of users, and report a trimmed mean alongside the raw mean."*

**"Can you run a t-test on skewed revenue?"**
> *"Yes, with enough data. The t-test is about the mean, and the Central Limit Theorem says the sample mean is approximately normal once each group has a few hundred users, even though revenue itself is skewed. If there are extreme whales, convergence is slow, so I'd also try a trimmed mean or a Mann-Whitney test and see if the conclusion holds."*

**"Which distribution: conversions out of 1,000 visitors? Server errors per hour? Session lengths?"**
> *"Binomial, because it's a fixed number of yes/no trials. Poisson, because they're independent event counts at a steady rate. Log-normal, because they're positive and right-skewed."*
Then add **why it matters**: binomial points to a proportion test; Poisson to checking variance against the mean; log-normal to reporting medians or analysing logs.

**Follow-ups to expect:**
- *"Why not just delete the outliers?"* Depends what they are: errors, rare real events or a different population.
- *"Is 30 per group enough?"* Not for heavily skewed data; a few hundred is safer.
- *"What's the difference between mean and median here?"* Mean ties to totals; median describes the typical user.

The pattern interviewers reward: **name it, justify it, and say what you'd do with it.** 💪`,quiz:{q:'Asked "what distribution fits session lengths?", which answer earns most credit?',options:['"Normal."',`"Log-normal, because sessions are positive and right-skewed, so I'd report the median and percentiles or analyse the log."`,'"Poisson."'],answer:1,why:"It names the right distribution, gives the reason it fits, and says what it changes about the analysis. Sessions aren't symmetric (so not normal) and aren't event counts (so not Poisson)."}},{emoji:"🏁",title:"Recap: describe before you decide",body:`Look at what you can now do:

- ⚖️ The **mean** is sensitive to outliers; the **median** is not. Right-skewed data has the mean above the median.
- 🐋 A 20 percent rise in average revenue can come from **one whale** while the median stays flat. Check the median, percentiles and the top 1 percent's share before celebrating.
- ✂️ Report the mean **alongside** robust summaries: median, percentiles or a trimmed mean.
- 📏 **Variance** and **SD** measure spread among values; **percentiles** and the **IQR** describe tails and the middle robustly.
- 🖼️ **Always look at the histogram first**: skew, two humps, spikes and impossible values hide inside averages.
- 🪙 **Binomial**: yeses out of n trials (mean n × p). 🐟 **Poisson**: event counts per hour, mean equals variance. 📈 **Log-normal**: positive, right-skewed quantities.
- 🗺️ **Naming the distribution** tells you which summary and test fit.
- 🎩 **CLT**: the sample mean is approximately normal for large n, whatever the data's shape, which justifies t-tests on skewed data with **a few hundred per group**.
- 🚧 Heavy tails and whales slow convergence: use **trimmed or capped means** or a **rank-based test** like Mann-Whitney. The CLT is about the **mean**, not the raw data.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! Which statement is right?",options:["The CLT makes raw revenue data normal","The CLT makes the sample mean approximately normal for large n, so t-tests on skewed revenue can work with a few hundred per group","The median is more sensitive to outliers than the mean"],answer:1,why:"The CLT concerns the sample mean, not the raw data. And it's the mean, not the median, that outliers drag around."}}],glossary:[{term:"descriptive statistics",meaning:"Numbers and pictures that summarise data's centre, spread, shape and oddities before any test is run."},{term:"population",meaning:"Every unit you care about, such as all of a company's users."},{term:"sample",meaning:"The units you actually measured, a part of the population."},{term:"n",meaning:"The number of units in a sample, its size."},{term:"revenue",meaning:"Money customers pay a company."},{term:"quarter",meaning:"A three-month period of the year; Q1 is January to March, Q2 April to June."},{term:"mean",meaning:"The everyday average: add up the values and divide by how many there are."},{term:"median",meaning:"The middle value once the values are sorted; with an even count, the average of the two middle values."},{term:"outlier",meaning:"A value far from the rest; it may be an error, a rare real event, or a different kind of unit."},{term:"whale",meaning:"A nickname for a very large customer: few in number but huge in the amount they spend."},{term:"trimmed mean",meaning:"The mean after dropping a small fixed share of the smallest and largest values, such as 10 percent from each end."},{term:"ARPU",meaning:"Average revenue per user: total revenue divided by the number of users."},{term:"robust",meaning:"Describes a summary that a few extreme values cannot drag around, such as the median."},{term:"deviation",meaning:"How far one value is from the mean: the value minus the mean."},{term:"square",meaning:"A number multiplied by itself, such as 6 × 6 = 36."},{term:"variance",meaning:"The average squared distance of values from the mean; for a sample, divide by n − 1."},{term:"standard deviation",meaning:"The square root of the variance: the typical distance of values from the mean, in the data's units."},{term:"SD",meaning:"Short for standard deviation."},{term:"square root",meaning:"The number that, multiplied by itself, gives the original: the square root of 36 is 6."},{term:"percentile",meaning:"The value below which a given share of the data falls; the 90th percentile has about 90 percent of values below it."},{term:"p50",meaning:"The 50th percentile, which is the median."},{term:"p90",meaning:"The 90th percentile: the value 90 percent of observations are below."},{term:"quartile",meaning:"The 25th or 75th percentile (p25 or p75), cutting off the bottom or top quarter of the data."},{term:"tail",meaning:"The far end of a distribution, where the rare extreme values live."},{term:"interquartile range",meaning:"p75 minus p25: the width of the middle half of the data, not affected by extremes."},{term:"IQR",meaning:"Short for interquartile range."},{term:"distribution",meaning:"The pattern of how often each value occurs in some data."},{term:"histogram",meaning:"A bar chart where each bar counts how many values fall in a range."},{term:"skew",meaning:"Lopsidedness of a distribution, with a longer tail on one side."},{term:"right-skewed",meaning:"Having a long tail of large values to the right; the mean sits above the median."},{term:"bot",meaning:"An automated program that acts like a user, such as making thousands of visits."},{term:"normal distribution",meaning:"The symmetric bell curve; about 68, 95 and 99.7 percent of values lie within 1, 2 and 3 SDs of the mean."},{term:"probability",meaning:"A number from 0 to 1 for how often something happens in the long run."},{term:"independent",meaning:"Describes events where one tells you nothing about the other, like two separate coin flips."},{term:"Bernoulli trial",meaning:"A single yes/no event with probability p of yes, such as one visitor buying or not."},{term:"conversion",meaning:"A visitor doing the thing you want, such as buying or signing up."},{term:"binomial distribution",meaning:"The number of yeses in n independent yes/no trials with the same probability p; mean n × p."},{term:"Poisson distribution",meaning:"Counts of independent events per fixed stretch of time at a steady average rate; its mean equals its variance."},{term:"server",meaning:"A computer that runs a website or app and answers requests from users."},{term:"e",meaning:"A special mathematical constant, about 2.718, used in growth and probability formulas."},{term:"factorial",meaning:"k! means k × (k − 1) × ... × 1, so 3! = 6; by definition 0! = 1."},{term:"logarithm",meaning:"The power you raise a base to in order to get a number; with base e, the log of e^2 is 2. Logs turn multiplying into adding."},{term:"log-normal distribution",meaning:"A pattern for positive values whose logarithm is normal: right-skewed with a long tail of big values."},{term:"power law",meaning:"A very heavy-tailed pattern where a few items take most of the total, such as followers per account."},{term:"hypothesis test",meaning:"A recipe for deciding whether a difference in data is bigger than random noise would produce."},{term:"proportion test",meaning:"A hypothesis test that compares shares, such as two conversion rates."},{term:"t-test",meaning:"A hypothesis test that compares means and relies on the sample mean being roughly normal."},{term:"Central Limit Theorem",meaning:"The result that the mean of a large sample of independent values is approximately normally distributed, whatever the shape of the data."},{term:"CLT",meaning:"Short for Central Limit Theorem."},{term:"sampling distribution",meaning:"The pattern of means you would get from many separate samples of the same size."},{term:"Python",meaning:"A popular programming language for writing instructions a computer follows."},{term:"simulation",meaning:"An experiment run inside a computer with made-up random data."},{term:"function",meaning:"A named, reusable recipe of instructions; in Python you create one with def."},{term:"skewness",meaning:"A number measuring lopsidedness: 0 for symmetric, positive for a long right tail."},{term:"list",meaning:"An ordered collection of items in Python, written in square brackets."},{term:"for loop",meaning:"Python code written for item in items: that runs the indented lines once for each item."},{term:"convergence",meaning:"Getting closer and closer to a target shape or value as more data is added."},{term:"capped mean",meaning:"A mean where values above a limit, such as p99, are replaced by that limit so no one value dominates; also called winsorised."},{term:"rank-based test",meaning:"A test that uses the order of values rather than their sizes, so one huge value just counts as the largest."},{term:"Mann-Whitney",meaning:"The common rank-based test for comparing two groups, robust to extreme values."}]};export{e as default};
