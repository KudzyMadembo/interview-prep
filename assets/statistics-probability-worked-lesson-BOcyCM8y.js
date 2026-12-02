const e={id:"statistics-probability-worked-lesson",unitId:"statistics-probability",order:1,title:"Separate observed variation from uncertainty",summary:"Standard deviation describes how much individual observations differ from each other; standard error describes how uncertain your estimate of the average is. Standard deviation does not shrink when you collect more data, but standard error does, roughly as the standard deviation divided by the square root of the sample size. This lesson builds both from scratch with delivery times, explains why that formula needs independent observations, and shows why a huge, biased sample can still give a confidently wrong answer.",keyPoints:["A population is everyone you care about; a sample is the part you measured. You use the sample's mean to estimate the population's mean.","Standard deviation (SD) measures spread among individual observations. It describes the data and does not shrink as the sample grows.","Standard error (SE) measures how much the sample mean would wobble from sample to sample. For independent observations, SE = SD / sqrt(n).","Quadrupling the sample halves the standard error: sqrt(400) / sqrt(100) = 2, so a sample of 400 has half the SE of a sample of 100 with the same SD.","The formula assumes independent observations. Repeated or clustered measurements (the same driver, the same user) carry less information, and the formula then understates the uncertainty.","A 95 percent confidence interval (roughly mean plus or minus 1.96 SE) is built by a procedure that captures the true value in about 95 percent of repeated samples, but only if its sampling assumptions hold.","More data shrinks random error but not bias. An opt-in or otherwise biased sample gives a narrow interval centred on the wrong value; check selection bias, dependence, skew and missing values first."],body:"",resources:[],video:{youtubeId:"XNgt7F6FqDU",title:"The standard error, Clearly Explained!!!",channel:"StatQuest with Josh Starmer"},check:[{q:"Two samples have equal sample standard deviations but sizes 100 and 400. Compare their standard errors and explain the assumption that makes the formula valid.",rubric:["Standard error is SD divided by the square root of n","sqrt(400)/sqrt(100) = 2, so the larger sample's standard error is half the size","Assumes independent observations; dependence makes the formula understate uncertainty","Standard deviation itself does not shrink with more data"]},{q:"A stakeholder says 'the standard deviation is huge so we cannot trust the average'. Explain the difference between spread and uncertainty in two sentences they would understand.",rubric:["Standard deviation describes how different individual observations are from each other","Standard error describes how uncertain the estimate of the mean is and shrinks with sample size","A wide spread with a large sample can still give a precise mean","Report the standard error or a confidence interval when speaking about the mean"]},{q:"Your 95 percent confidence interval is narrow, but the sample came from an opt-in survey. Why does more data not rescue it, and what would you check before trusting the interval?",rubric:["Increasing n narrows sampling uncertainty but leaves systematic bias untouched","Selection bias means the interval is centred on the wrong value","Check for dependence, skew, selection bias and missing values before trusting coverage","A frequentist interval's coverage guarantee holds only under its sampling assumptions"]}],bites:[{emoji:"🛵",title:"How long does delivery take?",body:`You run deliveries for a small restaurant. A customer asks: *"How long does delivery usually take?"*

You time five deliveries: **22, 35, 28, 41 and 24 minutes.** The average is 30 minutes. But look at those numbers: they're all over the place, from 22 to 41. 🤔

Hiding inside *"how sure are you?"* are actually **two different questions**:

1. **How different are individual deliveries from each other?** Quite different. One customer waits 22 minutes, another 41.
2. **How sure are you that the true long-run average is close to 30?** With only five deliveries, not very. With five hundred, much more.

**Statistics** (the science of learning about the world from data, while being honest about uncertainty) gives each question its own name and its own number:
- the spread of individual deliveries is the **standard deviation**,
- the uncertainty in your *estimate of the average* is the **standard error**.

Mixing them up is one of the most common mistakes in analyst interviews and in real reports. People say *"the standard deviation is huge, so the average is meaningless"* (wrong!), or quote a tiny standard error as if it described individual customers (also wrong!).

**By the end you'll be able to:**
- compute a mean, variance, standard deviation and standard error by hand,
- explain why the standard error shrinks with the *square root* of the sample size,
- build a rough 95 percent confidence interval,
- and spot when these numbers lie: when observations aren't independent, and when the sample itself is biased.

Every number here was checked in Python. Grab a calculator (or don't, we'll show every sum). 🧮`,words:["statistics"],quiz:{q:'Which question does "a customer might wait anywhere from 22 to 41 minutes" answer?',options:["How sure we are about the average","How different individual deliveries are from each other","Neither"],answer:1,why:"That's about the spread of individual deliveries, which the standard deviation measures. Uncertainty about the average is a different question, answered by the standard error."}},{emoji:"🌍",title:"Population, sample and n",explain:{what:"The population is the whole group you care about; a sample is the part you measured; n is the sample's size; an estimate is a number from the sample used to guess a population value.",how:"You measure a sample, compute something from it (like the average), and use that as your best guess, the estimate, for the same thing in the whole population.",why:"You can almost never measure everyone, so every real number in analytics is an estimate. Knowing how good an estimate is depends on n and on how the sample was chosen."},body:`Two words come first, because everything else is built on them.

The **population** is the *whole* group you want to know about: every delivery the restaurant has made or will ever make. You almost never get to measure all of it.

A **sample** is the part you *actually* measured: the 5 deliveries you timed. The number of things in the sample is called **n**. Here n = 5.

Think of tasting soup. 🍲 The population is the whole pot. The sample is one spoonful. You taste the spoon to judge the pot.

The number you compute from the sample to guess something about the population is called an **estimate**. Your sample's average (30 minutes) is an estimate of the population's true average, which you'll never know exactly.

| Thing | Delivery example | Do we know it? |
|---|---|---|
| Population | every delivery, ever | no, too big |
| Sample | the 5 we timed | yes |
| n | 5 | yes |
| Population average | the "true" typical time | no, that's what we want |
| Sample average | 30 minutes | yes: our estimate |

This lesson is really about one question: **how close is the estimate likely to be to the truth?** And, just as important: **when is the spoon lying about the pot?** (For example, if you only ever taste from the top where the fat collects. 🧈 Hold that thought for later.)`,words:["population","sample","n","estimate"],quiz:{q:"A company surveys 200 of its 50,000 customers. What is n?",options:["200","50,000","49,800"],answer:0,why:"n is the size of the sample, the people actually measured: 200. The 50,000 customers are the population."}},{emoji:"⚖️",title:"Mean and median",explain:{what:"The mean is the sum of the values divided by how many there are; the median is the middle value after sorting.",how:"Mean: add everything, divide by n. Median: sort the values and take the one in the middle (or average the two middle ones if n is even).",why:"The mean is what most formulas (including the standard error) are built on, but it's pulled around by extreme values, while the median isn't. Knowing both helps you choose the right summary."},body:`The **mean** is the ordinary average: add up the values and divide by how many there are.

For our deliveries:

\`\`\`text
22 + 35 + 28 + 41 + 24 = 150
150 ÷ 5 = 30 minutes
\`\`\`

So the mean is **30 minutes**.

The **median** is the middle value once you sort the values from smallest to largest:

\`\`\`text
sorted: 22, 24, 28, 35, 41
                ↑
             middle = 28
\`\`\`

So the median is **28 minutes**. (With an even number of values, the median is the average of the two middle ones.)

Why have two? They react differently to extreme values. Imagine one delivery got lost and took 120 minutes instead of 41:

| | Mean | Median |
|---|---|---|
| Original five | 30 | 28 |
| 41 becomes 120 | (150 − 41 + 120) ÷ 5 = 45.8 | still 28 |

One disaster dragged the mean up by almost 16 minutes, while the median didn't move at all, because it only cares about which value is in the middle. 🤯

The mean is the star of this lesson, because the standard error is all about how precisely we know the mean. But keep the median in your pocket: when a few values are extreme, it often describes a "typical" case better.`,words:["mean","median"],quiz:{q:"Times 10, 12, 14, 16, 98. What are the mean and median?",options:["Mean 30, median 14","Mean 14, median 30","Mean 14, median 14"],answer:0,why:"Sum = 10 + 12 + 14 + 16 + 98 = 150, and 150 ÷ 5 = 30. Sorted, the middle value is 14. The single 98 drags the mean far above the median."}},{emoji:"📏",title:"Deviations: distance from the mean",explain:{what:"A deviation is how far one value is from the mean: the value minus the mean.",how:"Subtract the mean from each value. Values below the mean give negative deviations, values above give positive ones; together they always sum to zero.",why:"Deviations are the raw material for measuring spread. Because they always cancel to zero, we must square them before averaging, which is where variance comes from."},body:`To measure *spread*, start with each value's distance from the mean. That distance is called a **deviation**: the value minus the mean.

| delivery | value | deviation (value − 30) |
|---|---|---|
| 1 | 22 | −8 |
| 2 | 35 | 5 |
| 3 | 28 | −2 |
| 4 | 41 | 11 |
| 5 | 24 | −6 |
| **sum** | 150 | **0** |

A negative deviation means "faster than average"; positive means "slower".

Natural idea: average the deviations to get "typical distance from the mean". But look at the sum: **0**. 😮 That's not a coincidence. The deviations from the mean *always* add up to zero, because the mean is exactly the balance point: the distances below it and above it cancel perfectly. (Check: −8 − 2 − 6 = −16, and 5 + 11 = 16.)

So a plain average of deviations is useless; it's always zero. We need a way to stop the positives and negatives cancelling.

The fix statisticians use is to **square** each deviation: multiply it by itself. A square is never negative: (−8) × (−8) = 64, and 5 × 5 = 25. Squaring also punishes big deviations far more than small ones: a deviation of 11 becomes 121, while a deviation of 2 becomes only 4.

That squaring step leads straight to the next idea: variance.`,words:["deviation","square"],quiz:{q:"Values 4, 6, 8 have mean 6. What do their deviations add up to?",options:["6","4","0"],answer:2,why:"The deviations are −2, 0 and +2, which add to 0. Deviations from the mean always sum to zero, which is why we square them first."}},{emoji:"🟦",title:"Variance, and the mysterious n − 1",explain:{what:"Variance is the average of the squared deviations from the mean. For a sample, you divide the sum of squares by n − 1.",how:"Find each deviation, square it, add the squares, then divide by n − 1 (sample variance) or by n (population variance, when you have everyone).",why:"It's the standard way to measure spread, and the stepping stone to standard deviation. The n − 1 corrects for the sample mean sitting closer to the sample values than the true mean does."},body:`**Variance** is the average squared deviation. Let's compute it.

| delivery | value | deviation | squared |
|---|---|---|---|
| 1 | 22 | −8 | 64 |
| 2 | 35 | 5 | 25 |
| 3 | 28 | −2 | 4 |
| 4 | 41 | 11 | 121 |
| 5 | 24 | −6 | 36 |
| **sum** | | 0 | **250** |

The sum of squares is 64 + 25 + 4 + 121 + 36 = **250**.

Now divide. Here's the twist: for a sample, we divide by **n − 1**, not n.

\`\`\`text
sample variance = 250 ÷ (5 − 1) = 250 ÷ 4 = 62.5
\`\`\`

**Why n − 1?** 🤔 The deviations were measured from the *sample's own* mean (30). The sample mean is, by its nature, the point that sits closest to these particular five values: it's their balance point. The true population mean is probably a little off to one side, so distances to *it* would be slightly bigger on average. Measuring from the sample mean therefore makes the spread look a little too small. Dividing by a slightly smaller number (4 instead of 5) nudges the answer up to correct for that.

If you *do* divide by n, you get 250 ÷ 5 = **50**, the **population variance** formula, used when you really have the whole population.

One awkward thing: the unit. Because we squared minutes, variance is in "square minutes", which nobody can picture. 62.5 square minutes of delivery time? 🤷 The next step fixes that.`,words:["variance","sample variance","population variance"],quiz:{q:"Values 2, 4, 6 (mean 4). What is the sample variance?",options:["8 ÷ 3, about 2.67","8 ÷ 2 = 4","6 ÷ 2 = 3"],answer:1,why:"Deviations −2, 0, 2; squares 4, 0, 4; sum 8. A sample divides by n − 1 = 2, giving 4. Dividing by n = 3 is the population formula."}},{emoji:"📐",title:"Standard deviation: spread in real units",explain:{what:"Standard deviation (SD) is the square root of the variance: a typical distance of individual values from the mean, in the original units.",how:"Compute the variance (average squared deviation, dividing by n − 1 for a sample), then take its square root. 62.5 square minutes becomes about 7.91 minutes.",why:`It describes how much individual observations differ from each other, in units people understand. It's the right number for "how varied are deliveries?", not for "how sure are we of the average?"`},body:`The **standard deviation** (**SD**) is simply the **square root** of the variance. A square root undoes a square: the square root of 25 is 5, because 5 × 5 = 25. Taking it puts spread back into the original units: minutes, not square minutes.

\`\`\`text
SD = square root of 62.5 ≈ 7.91 minutes
\`\`\`

(Check: 7.91 × 7.91 ≈ 62.6, close enough.)

**How to read it:** *a typical delivery is about 8 minutes away from the average of 30.* Some are closer (28 is only 2 away), some further (41 is 11 away), and the SD is a kind of typical distance.

Full recipe, in order:

| Step | Do this | Our result |
|---|---|---|
| 1 | mean | 30 |
| 2 | deviations | −8, 5, −2, 11, −6 |
| 3 | square them | 64, 25, 4, 121, 36 |
| 4 | add | 250 |
| 5 | ÷ (n − 1) = variance | 62.5 |
| 6 | square root = SD | 7.91 |

This number describes **customers' experience**. If you told a customer "about 30 minutes, give or take 8", you'd be using the SD correctly. Small SD: deliveries are reliable and similar. Big SD: they're unpredictable.

Notice what SD is *not*: it says nothing directly about how sure you are of the 30. That's a separate number, and confusing the two is the trap this whole lesson is about. 🪤`,words:["standard deviation","SD","square root"],quiz:{q:"A sample's variance is 16 square minutes. What is its SD?",options:["4 minutes","8 minutes","256 minutes"],answer:0,why:"SD is the square root of the variance. 4 × 4 = 16, so the SD is 4 minutes. 256 is 16 squared, the wrong direction."}},{emoji:"🧊",title:"More data doesn't shrink the SD",explain:{what:"The fact that the standard deviation measures a real feature of the population, so collecting more data doesn't make it shrink.",how:"As n grows, the sample SD settles towards the population's true spread (say 8 minutes). It wobbles less from sample to sample, but it doesn't head towards zero.",why:"People often expect more data to make everything smaller. Knowing SD stays put while uncertainty about the mean shrinks is the key to not confusing the two numbers."},body:`Here's a fact that surprises people: **if you timed 500 deliveries instead of 5, the SD would not drift towards zero.**

It would settle near the *true* spread of delivery times, maybe around 8 minutes, because deliveries genuinely vary that much. Traffic, rain, stairs, a forgotten drink: none of that goes away because you measured more deliveries.

A picture helps. A **distribution** is the full pattern of values something takes and how often each appears. It's usually drawn as a **histogram**: a bar chart where each bar counts how many values fall in a range.

\`\`\`text
Deliveries timed: 5           Deliveries timed: 500
20-25 | ##                    20-25 | ##########################
25-30 | #                     25-30 | ##########################################
30-35 | #                     30-35 | ##########################################
35-40 |                       35-40 | ##########################
40-45 | #                     40-45 | ##########
\`\`\`

With 500 deliveries the histogram gets smoother and its shape gets clearer, but it **doesn't get narrower**. The width is a fact about deliveries, not about how hard you looked. (These bars are a sketch for illustration, not real counts.)

So what *does* more data improve? Your **measurement** of the spread. With 5 deliveries, the SD of 7.91 is a shaky guess at the true spread; with 500, the SD is a reliable one. More data makes the SD **more accurate, not smaller**.

Remember it as: SD is a property of the **deliveries**. Something else, coming next, is a property of your **knowledge**, and *that* one shrinks. 📉`,words:["distribution","histogram"],quiz:{q:"You time 50 deliveries (SD 8 minutes), then 5,000. What do you expect the new SD to be?",options:["About 0.08 minutes","About 800 minutes","About 8 minutes"],answer:2,why:"SD describes how much individual deliveries vary, which doesn't change because you measured more of them. It settles near the true spread, about 8 minutes."}},{emoji:"🎲",title:"If you repeated the whole thing...",explain:{what:"The sampling distribution is the pattern you'd get from computing the mean of many separate samples of the same size; its SD is the standard error (SE).",how:"Each new sample gives a slightly different mean. Pile up those means and they form a distribution centred on the true mean, much narrower than the spread of single values.",why:'It turns "how sure are we?" into something measurable: if sample means barely wobble, one sample mean is a precise estimate.'},body:`Now the second question: **how far might our 30 be from the true long-run mean?**

Imagine repeating the whole exercise. Time another 5 deliveries and average them. Then another 5. And another. Many times. You would *not* get 30 every time:

| Repeat | five delivery times | sample mean |
|---|---|---|
| 1 | 22, 35, 28, 41, 24 | 30 |
| 2 | 19, 26, 31, 24, 35 | 27 |
| 3 | 38, 29, 33, 27, 38 | 33 |
| 4 | 25, 30, 22, 36, 32 | 29 |

(Repeats 2 to 4 are made-up illustrations; check one: 19 + 26 + 31 + 24 + 35 = 135, and 135 ÷ 5 = 27.)

The sample means themselves form a pattern. Collect thousands of them and draw their histogram: that's the **sampling distribution** of the mean. It's a distribution not of deliveries, but of *averages of deliveries*.

Two features make it special:
- It's centred on the true population mean (if the sample is drawn fairly).
- It's **much narrower** than the distribution of single deliveries, because averaging lets highs and lows cancel each other out. A single 41 is far from 30, but an average of five deliveries rarely is.

The standard deviation *of this sampling distribution*, meaning how much sample means typically wobble from one sample to the next, has its own name: the **standard error** (**SE**). It's the number that answers *"how sure are we of the average?"* 🎯

The great news: you don't actually need to repeat the experiment thousands of times. There's a formula.`,words:["sampling distribution","standard error","SE"],quiz:{q:"What does the standard error measure?",options:["How much individual deliveries differ","How much the sample mean would wobble from one sample to the next","The biggest delivery time"],answer:1,why:"SE is the SD of the sampling distribution: the typical wobble of sample means. How much individual deliveries differ is the SD, a different number."}},{emoji:"🧮",title:"The formula: SE = SD ÷ √n",explain:{what:"The formula for the standard error of a mean: SE = SD divided by the square root of n, valid for independent observations.",how:"Compute the sample SD, take the square root of the sample size, and divide. Five deliveries with SD 7.91: 7.91 ÷ 2.236 ≈ 3.54 minutes.",why:"It tells you how precise an average is without repeating the experiment, and it shows diminishing returns: halving uncertainty costs four times the data."},body:`For **independent observations** (more on that word later), the standard error is:

\`\`\`text
SE = SD / sqrt(n)
\`\`\`

\`sqrt(n)\` means the square root of n; \`/\` means divide.

For our five deliveries:

\`\`\`text
SE = 7.91 / sqrt(5) = 7.91 / 2.236 ≈ 3.54 minutes
\`\`\`

So the average of five deliveries can easily be off by 3 or 4 minutes. With n = 5, our 30 is quite rough.

**Why divide by the square root of n?** Averaging lets highs and lows cancel. One slow delivery drags a single measurement far from 30, but in an average of 100 deliveries it's diluted by 99 others. The cancelling gets better as n grows, but with **diminishing returns**: uncertainty falls with the square root of n, not with n itself.

See how slowly the square root grows (SD fixed at 8):

| n | sqrt(n) | SE = 8 / sqrt(n) |
|---|---|---|
| 1 | 1 | 8.0 |
| 4 | 2 | 4.0 |
| 16 | 4 | 2.0 |
| 100 | 10 | 0.8 |
| 400 | 20 | 0.4 |
| 1,600 | 40 | 0.2 |
| 1,000,000 | 1,000 | 0.008 |

Each time you want to **halve** the SE, you need **four times** the data. 🤯 A million deliveries pin the average down to within about a hundredth of a minute, while the SD stays at 8 the whole time.

Compare the two numbers side by side:

| | SD | SE |
|---|---|---|
| Describes | individual deliveries | the estimate of the mean |
| More data | settles, doesn't shrink | shrinks like 1 / sqrt(n) |`,words:["sqrt","diminishing returns"],quiz:{q:"SD is 10 and n is 25. What is the SE?",options:["0.4","10","2"],answer:2,why:"sqrt(25) = 5, and 10 ÷ 5 = 2. The SD (10) stays the same; only the SE depends on n."}},{emoji:"🏙️",title:"Worked example: two cities",explain:{what:"A side-by-side comparison of two samples with equal SD but sizes 100 and 400, showing the larger one has half the standard error.",how:"SE = 8 ÷ sqrt(100) = 0.8 and SE = 8 ÷ sqrt(400) = 0.4. The ratio sqrt(400) ÷ sqrt(100) = 2, so quadrupling n halves the SE.",why:"This exact comparison is a common interview question. A full answer gives the formula, the numbers, the fact that SD itself doesn't change, and the independence assumption."},body:`A delivery company compares two cities. **City A** timed n = 100 deliveries; **City B** timed n = 400. Both samples have **mean 30 minutes** and **SD 8 minutes**.

**Step 1: the SDs are equal, and that's fine.** Both cities' deliveries spread by about 8 minutes. Timing four times as many deliveries in City B did *not* make deliveries more alike. SD itself doesn't shrink with more data.

**Step 2: compute each standard error.**

\`\`\`text
City A: SE = 8 / sqrt(100) = 8 / 10 = 0.8 minutes
City B: SE = 8 / sqrt(400) = 8 / 20 = 0.4 minutes
\`\`\`

**Step 3: compare.** The ratio is sqrt(400) / sqrt(100) = 20 / 10 = **2**. So City B's standard error is **half** of City A's. Four times the data bought twice the precision. To halve the SE *again* you'd need 1,600 deliveries.

| | City A | City B |
|---|---|---|
| n | 100 | 400 |
| SD | 8 | 8 |
| sqrt(n) | 10 | 20 |
| SE | 0.8 | 0.4 |

**Step 4: state the assumption.** This only works if the deliveries are **independent observations**: knowing one delivery's time tells you nothing extra about another's. Deliveries by different drivers on different days are close to independent. If the deliveries were heavily clustered (say, City B's 400 came from just four drivers), the formula would claim more precision than the data really has. You'll see exactly how in a later section.

So, in one sentence for the interview: *"SE is SD over root n, so the sample of 400 has half the standard error of the sample of 100, since root 400 over root 100 is 2, assuming independent observations."* 🎤`,words:["independent observations"],quiz:{q:"City C has SD 8 and n = 1,600. Compared with City A (n = 100, SE 0.8), its SE is...",options:["0.2, a quarter","0.4, half","0.05, a sixteenth"],answer:0,why:"sqrt(1,600) = 40, so SE = 8 ÷ 40 = 0.2. Sixteen times the data gives sqrt(16) = 4 times the precision, a quarter of the SE, not a sixteenth."}},{emoji:"🔔",title:"The 95 percent confidence interval",explain:{what:"A 95 percent confidence interval is a range around the estimate, roughly the mean plus or minus 1.96 standard errors.",how:"Compute the SE, multiply by 1.96 (from the normal distribution, where 95 percent of values lie within 1.96 SDs of the centre), and subtract and add that to the mean. Small samples use a larger t-distribution multiplier.",why:"A range communicates uncertainty far better than a single number, and its width shows at a glance how precisely you know the mean."},body:`An estimate with an SE attached can be turned into a range of plausible values: a **confidence interval**.

First, a famous shape. The **normal distribution** is the symmetric, bell-shaped curve. 🔔 About **95 percent** of its values fall within **1.96 standard deviations** of the centre. For large samples, the sampling distribution of the mean is close to normal (that's a deep result of statistics, and it's why the bell curve is everywhere).

So a rough 95 percent confidence interval for the mean is:

\`\`\`text
mean − 1.96 × SE   to   mean + 1.96 × SE
\`\`\`

For our two cities:

\`\`\`text
City A: 30 − 1.96 × 0.8 = 28.43   to   30 + 1.96 × 0.8 = 31.57
City B: 30 − 1.96 × 0.4 = 29.22   to   30 + 1.96 × 0.4 = 30.78
\`\`\`

Check City A: 1.96 × 0.8 = 1.568, so 30 − 1.568 = 28.432 and 30 + 1.568 = 31.568.

Both cities "average 30 minutes", but we are **much surer** about City B: its interval is half as wide. 

One footnote for very small samples, like our five deliveries: there, the SD itself is shaky, so analysts use a slightly bigger multiplier from the **t-distribution** (a bell curve with fatter tails, built for small samples), about **2.78** for n = 5 instead of 1.96. For our five deliveries that gives roughly 30 ± 2.78 × 3.54, about 20 to 40 minutes. Five deliveries really don't tell you much! 😅

**Probability** here means a number from 0 to 1 saying how often something happens in the long run: 0.95 means 95 times out of 100. The next section explains exactly *what* happens 95 times out of 100, because it's not what most people think.`,words:["confidence interval","normal distribution","t-distribution","probability"],quiz:{q:"Mean 40, SE 1.5. What's the rough 95 percent confidence interval?",options:["38.5 to 41.5","37.06 to 42.94","10.6 to 69.4"],answer:1,why:"1.96 × 1.5 = 2.94, so 40 − 2.94 = 37.06 and 40 + 2.94 = 42.94. 38.5 to 41.5 uses only one SE; it would be roughly a 68 percent interval."}},{emoji:"🎯",title:"What the 95 percent really means",explain:{what:"The 95 percent describes the method: across many repeated samples, about 95 percent of the intervals it builds contain the true value (its coverage).",how:"Each sample gives a different interval. Built the right way, 95 in 100 of them capture the fixed, unknown true mean. Any single interval either contains it or doesn't.",why:"Saying it correctly is a common interview test, and knowing the guarantee rests on assumptions (independence, fair sampling, enough data) is what lets you spot when an interval can't be trusted."},body:`This is the most misquoted idea in statistics, so let's nail it.

The 95 percent is a property of the **method** (the step-by-step recipe used to build intervals), not of one interval.

Picture it like a ring toss at a fair. 🎪 The true population mean is a peg standing still (you can't see it). Each sample you take is one throw: you compute an interval, which is a ring that lands somewhere. A "95 percent method" is a way of throwing rings that lands around the peg **95 times out of 100**.

\`\`\`text
true mean:            |
sample 1:     [------|------]      contains it ✔
sample 2:        [---|---------]   contains it ✔
sample 3:                [---------]  misses ✘
sample 4:   [--------|---]         contains it ✔
...over many samples, about 95 in 100 rings catch the peg
\`\`\`

So:
- ✅ Correct: *"If we repeated this sampling many times and built an interval each time, about 95 percent of those intervals would contain the true mean."*
- ❌ Not quite: *"There's a 95 percent chance the true value is in this interval."* Once a particular ring has landed, it either caught the peg or it didn't.

This way of thinking, where probability means *long-run frequency over repeated samples*, is called **frequentist** statistics. The 95 percent promise is called the interval's **coverage**.

And here's the catch that matters most in real work: **that coverage guarantee holds only if the method's assumptions hold.** Specifically:
1. independent observations,
2. a sample that represents the population (drawn fairly),
3. a large enough n for the normal approximation.

Break one of these and the "95 percent" can quietly become 60 percent, or even 0 percent. The next two sections show how. 👇`,words:["method","frequentist","coverage"],quiz:{q:"Which statement about a 95 percent confidence interval is correct?",options:["95 percent of individual deliveries fall inside it","It is always right for large samples","The method captures the true mean in about 95 percent of repeated samples, if its assumptions hold"],answer:2,why:"It's about the mean, not individual deliveries, and the 95 percent describes the method over repeated samples. With broken assumptions (like a biased sample) it can be wrong at any size."}},{emoji:"🐍",title:"Watching it happen in Python",explain:{what:"A simulation that draws samples from a made-up population to measure the SD and the standard error directly.",how:"It creates 100,000 delivery times with mean 30 and SD 8, then for each sample size computes one sample's SD and the SD of 2,000 sample means.",why:"Seeing SD stay near 8 while the measured SE halves each time n quadruples proves the formula isn't magic: it's exactly what repeated sampling does."},body:"You can watch SD stay put while SE shrinks, using **Python** (a programming language: a way of writing instructions for a computer). This **simulation** (an experiment run inside the computer using made-up random data) invents a population and samples from it.\n\n```python\nimport random\nimport statistics\n\nrandom.seed(1)\npopulation = [random.gauss(30, 8) for _ in range(100_000)]\n\nfor n in (25, 100, 400):\n    sample = random.sample(population, n)\n    sample_sd = statistics.stdev(sample)\n    means = [statistics.mean(random.sample(population, n)) for _ in range(2000)]\n    print(n, round(sample_sd, 2), round(statistics.stdev(means), 2))\n```\n\nLine by line:\n- `import random` and `import statistics` bring in two ready-made toolkits that come with Python: one for random numbers, one for means and SDs.\n- `random.seed(1)` fixes the starting point of the random numbers, so you get the same output every run.\n- The `population` line makes a **list** (an ordered collection, in square brackets) of 100,000 made-up delivery times. `random.gauss(30, 8)` draws one number from a normal distribution with mean 30 and SD 8; `for _ in range(100_000)` repeats that 100,000 times (`_` is a throwaway name, and `100_000` is just 100000 written with a separator).\n- `for n in (25, 100, 400):` is a **for loop**: it runs the indented lines once for each of the three sizes.\n- `random.sample(population, n)` picks n deliveries without repeats; `statistics.stdev` gives their sample SD (dividing by n − 1).\n- The `means` line takes 2,000 separate samples of size n and keeps each sample's mean: a simulated sampling distribution!\n- `print` shows n, one sample's SD, and the SD of the 2,000 means (the SE, measured directly). `round(x, 2)` rounds to 2 decimals.\n\nOutput:\n\n```text\n25 7.58 1.63\n100 7.8 0.81\n400 8.25 0.4\n```\n\nThe middle column hovers around **8** at every size: spread doesn't shrink. The last column falls **1.63 → 0.81 → 0.40**, matching the formula: 8 / 5 = 1.6, 8 / 10 = 0.8, 8 / 20 = 0.4. 🎉",words:["Python","simulation","list","for loop"],quiz:{q:"In the simulation, n goes from 100 to 400. What happens to the last column (the measured SE)?",options:["It roughly halves","It roughly quarters","It stays near 8"],answer:0,why:"Four times the data gives sqrt(4) = 2 times the precision, so SE roughly halves (0.81 to 0.40). The middle column, the SD, is the one that stays near 8."}},{emoji:"🔗",title:"When the formula lies: dependence",explain:{what:"Dependence means observations are linked (repeats from the same person, driver or day), so they carry less independent information than their count suggests.",how:"SE = SD ÷ √n uses n as if every row were new information. With 100 people answering 4 times each, the real information is closer to n = 100, so the true SE is 0.8, not the 0.4 the formula reports.",why:"Dependence makes the formula understate uncertainty, so intervals are too narrow and results look more certain than they are. It's one of the most common hidden errors in real analytics."},body:`SE = SD ÷ √n quietly assumes every observation brings **new, independent information**. When observations are linked, we call that **dependence**, and the formula overstates how much you know.

**Example.** A delivery-satisfaction survey gets 400 responses. But they came from **100 people who each answered 4 times**, giving the same score each time. How much information do you *really* have? Only 100 people's opinions; the repeats add nothing new.

\`\`\`text
Honest:   SE = 8 / sqrt(100) = 8 / 10 = 0.8
Formula with n = 400:  SE = 8 / sqrt(400) = 8 / 20 = 0.4
\`\`\`

The formula claims **twice** the precision you actually have, and the confidence interval comes out half as wide as it should be. 😬

The same thing happens whenever data comes in **clusters** (groups of observations that resemble each other):
- deliveries by the same driver (a slow driver makes all their deliveries slow),
- many page views from the same user,
- consecutive days that look alike,
- customers from the same shop.

Think of asking 400 people for directions, versus asking one person 400 times. 🗺️ Same number of answers, very different amount of information.

**The fixes:**
1. **Analyse at the independent unit**: make one row per person (or driver), for example each person's average score, and compute the SE across those.
2. Use statistical methods built for clustered data.

The key interview question to ask yourself: *"What is the independent unit here: the row, or the person behind it?"*`,words:["dependence","cluster"],quiz:{q:"2,000 session lengths come from 50 users with 40 sessions each. What's the safest approach?",options:["Summarise to one value per user, then compute the SE across 50 users","Use n = 2,000 in the SE formula","Drop the SD"],answer:0,why:"Sessions from the same user are similar, so they aren't independent. Analysing one value per user uses the real independent unit, giving an honest (larger) SE."}},{emoji:"🧲",title:"When more data can't help: bias",explain:{what:"Bias is systematic error pushing an estimate one way; selection bias comes from who ends up in the sample, such as an opt-in survey.",how:"If slow-delivery customers reply more, respondents average 36 instead of the true 30. Bigger samples shrink the SE around 36, so the interval narrows around the wrong value.",why:"It shows that a narrow interval isn't a correct one. More data fixes random error, never bias, so you must judge how the sample was collected before trusting any interval."},body:`Now suppose the company emails **every** customer an *optional* survey: *"How long did your delivery take?"* Customers who waited ages are much more motivated to reply. The true average for all deliveries is **30 minutes**, but respondents average **36**.

This is **bias**: a systematic error that pushes an estimate in one direction. This particular kind is **selection bias**: the error comes from *who ends up in the sample*. An **opt-in** survey (people choose whether to answer) is a classic source.

Watch what more data does (SD 8):

| responses | SE | 95% interval | contains 30? |
|---|---|---|---|
| 100 | 8 / 10 = 0.8 | 36 ± 1.57 → 34.4 to 37.6 | no |
| 10,000 | 8 / 100 = 0.08 | 36 ± 0.16 → 35.8 to 36.2 | no |

The interval gets beautifully narrow... and it's **centred on the wrong number**. It *never* contains 30. 🎯❌ More data just makes you more confident in the wrong answer.

There are two kinds of error:
- **Random error**: the luck-of-the-draw wobble from sampling. More data shrinks it (that's the SE).
- **Systematic error** (bias): a push in one direction built into *how* the data was collected. More data does **nothing** to it, because every extra response comes through the same biased door. 🚪

Back to the soup: if you only ever taste from the top where the fat collects, a bigger spoon won't tell you the soup is mostly broth.

So a narrow interval means low **random** error. It says nothing about bias. The confidence interval's coverage promise only holds when the sample was drawn the way the method assumes, and an opt-in survey breaks that.`,words:["bias","selection bias","opt-in","random error","systematic error"],quiz:{q:"An opt-in survey gives a very narrow 95 percent interval. What's the right conclusion?",options:["It's precise, so it must be accurate","Collect more opt-in responses to remove the bias","It has little random error, but could still be centred on the wrong value because of selection bias"],answer:2,why:"Narrow means low random error. Selection bias is systematic, so more responses through the same door shrink the interval around the same wrong value."}},{emoji:"🔎",title:"Checklist before you trust an interval",explain:{what:"A four-point check before trusting a confidence interval: selection bias, dependence, skew and missing values.",how:"Ask who could get into the sample, whether rows repeat the same unit, whether the distribution has a long tail, and whether missing data was dropped for a reason linked to the outcome.",why:"The interval's coverage guarantee only holds under its sampling assumptions. These four checks are how you find out whether they hold."},body:`Before believing any confidence interval, run this four-point check. ✅

**1. Selection bias: who could end up in the sample, and who chose to?**
Opt-in surveys, only active users, only customers who didn't **churn** (churn means customers leaving or cancelling). If the people in the sample differ from the population in a way linked to what you're measuring, the interval is centred in the wrong place.

**2. Dependence: are there repeated measurements?**
The same person, driver, store or day appearing many times. If so, n overstates the information, and the SE is too small. Analyse at the independent unit.

**3. Skew: is the distribution lopsided?**
**Skew** means a long tail on one side, such as a few very slow deliveries (90 minutes, 120 minutes) among mostly 25 to 35.

\`\`\`text
count
 |  ###
 |  #####
 |  ######
 |  #######  ##
 |  #######  ####  #     #           <- long tail of slow deliveries
 +-------------------------------------- minutes
   20   30   40   50   60  ...  120
\`\`\`

With strong skew you need more data before the normal approximation behind "± 1.96 SE" is good, and the mean may not even be the right summary (the median might describe a typical delivery better).

**4. Missing values: what got dropped, and why?**
Were failed or cancelled deliveries removed? If missing values aren't random (say, the slowest deliveries were the ones cancelled), they bias the result too.

Only if the data passes these checks does the interval's "95 percent" coverage promise mean what it says. An interviewer who asks *"would you trust this interval?"* wants to hear this list. 📝`,words:["churn","skew","missing values"],quiz:{q:"Cancelled deliveries (usually the slowest ones) were deleted before analysis. Which checklist item is this?",options:["Dependence","Missing values","Skew"],answer:1,why:"Data was dropped, and not at random: the slowest deliveries are the ones missing. That biases the average downwards, even if everything else is fine."}},{emoji:"🗣️",title:"Spread vs uncertainty, for a stakeholder",explain:{what:"Explaining to a non-statistician that standard deviation is spread among individuals, while standard error is uncertainty about the average.",how:"Say what each number describes in one sentence each, then show the SE and confidence interval for the mean. Use SD for individual experience, SE or the interval for claims about the average.",why:"Decision-makers often distrust a good average because of a big SD. Clear, jargon-free wording keeps them from throwing away solid evidence, and interviewers test exactly this communication skill."},body:`A **stakeholder** is someone with an interest in your analysis, such as a manager or a customer, who usually isn't a statistician. One says: *"The standard deviation is huge, so we can't trust the average."*

They've mixed up spread and uncertainty. Your job is to untangle it **in two plain sentences**:

> *"The standard deviation tells us that individual deliveries vary a lot: some take 20 minutes, some 40. The standard error tells us how precisely we know the **average**, and because we measured 400 deliveries, we know it to within about a minute."*

Then back it with the numbers (SD 8, n = 400):

\`\`\`text
SE = 8 / sqrt(400) = 0.4 minutes
95% interval = 30 ± 1.96 × 0.4 = 29.2 to 30.8 minutes
\`\`\`

The key insight: **a wide spread with a large sample can still give a precise mean.** 🤯 Deliveries are unpredictable *individually*, but their *average* is pinned down tightly. Both facts are true at once.

When you talk about the mean, **report the standard error or, better, the confidence interval**: "average delivery is 30 minutes, and we're confident it's between 29.2 and 30.8." When you talk about what an individual customer experiences, use the SD: "most deliveries land within about 8 minutes of that."

| Stakeholder asks | Use |
|---|---|
| "How long will *my* delivery take?" | mean and SD |
| "Is our average under 31 minutes?" | mean and SE / confidence interval |`,words:["stakeholder"],quiz:{q:'A manager asks: "Is the average delivery under 31 minutes?" What should you report?',options:["The mean with its standard error or confidence interval","The SD, since it's bigger","The longest delivery"],answer:0,why:"The question is about the average, so report how precisely it's known: the SE or, better, a confidence interval. The SD describes individual deliveries."}},{emoji:"🚧",title:"Traps beginners fall into",body:`The classic mix-ups, and how to avoid them:

1. **Treating SD as uncertainty about the mean.** People see a big SD and distrust the average. The SD describes individuals. When talking about the mean, report the SE or a confidence interval.
2. **Expecting SD to shrink with more data.** It settles at the true spread. Only the SE shrinks.
3. **Thinking 4 times the data gives 4 times the precision.** Precision grows with the *square root*: 4 times the data **halves** the SE. Ten times the precision needs 100 times the data.
4. **Ignoring dependence.** Counting rows instead of independent units overstates n and understates the SE. Always ask: *what's the independent unit?*
5. **Believing a narrow interval is a correct interval.** Narrow means low random error, not low bias. An opt-in survey can give a razor-thin interval around the wrong value.
6. **Saying "there's a 95 percent chance the true value is in this interval".** The 95 percent describes how often the *method* works over repeated samples.
7. **Dividing by n instead of n − 1 for a sample variance.** It slightly underestimates spread (50 instead of 62.5 for our deliveries). Python's \`statistics.stdev\` already uses n − 1.
8. **Forgetting skew.** With a long tail, the normal approximation needs more data, and the median may be a better "typical" value than the mean.`,quiz:{q:"To make the SE ten times smaller, how much more data do you need (same SD)?",options:["10 times as much","100 times as much","1,000 times as much"],answer:1,why:"SE falls with the square root of n. To divide it by 10, sqrt(n) must grow 10 times, so n must grow 10 × 10 = 100 times."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Expect scenarios, not definitions.

**"Two samples have the same SD but sizes 100 and 400. How do their standard errors compare?"**
Give formula, numbers and assumption:
> *"SE is SD over root n, so 400 has half the standard error of 100, since root 400 over root 100 is 2. The SDs stay the same, because spread doesn't shrink with more data. That assumes independent observations; if users appear many times, the real uncertainty is larger."*

**"The SD is huge so we can't trust the average."** (the stakeholder version)
> *"The standard deviation tells us individual deliveries vary a lot. The standard error tells us how precisely we know the average, and with 400 deliveries that's within about a minute. Wide spread with a big sample can still give a precise mean; here's the confidence interval."*

**"Your 95 percent interval is very narrow, but it came from an opt-in survey."** (the judgement version)
> *"More data narrows random error but not selection bias, so the interval could be precisely centred on the wrong value. Before trusting it, I'd check who responded and why, repeated responses from the same people, skew, and missing data. The coverage guarantee only holds if the sampling assumptions do."*

**Likely follow-ups:**
- *"How many samples to halve the SE?"* Four times as many.
- *"What does 95 percent mean?"* About 95 percent of intervals from repeated samples contain the true value.
- *"How would you fix clustered data?"* Analyse one row per independent unit.

Interviewers are listening for that last step most of all: knowing **when the textbook formula stops applying**. 💪`,quiz:{q:"An interviewer asks you to compare SEs for n = 100 and n = 400 (same SD). Which answer is most complete?",options:['"The bigger sample is better."','"The bigger sample has a quarter of the SE."',`"SE = SD / root n, so n = 400 has half the SE, since root 400 / root 100 = 2; the SD doesn't change; this assumes independent observations."`],answer:2,why:"It gives the formula, the exact ratio, notes SD doesn't shrink, and states the independence assumption. A quarter is wrong: the SE falls with the square root of n."}},{emoji:"🏁",title:"Recap: spread vs uncertainty",body:`Here's everything you can now explain:

- 🌍 The **population** is everyone; a **sample** is who you measured (size **n**); the sample **mean** estimates the population mean.
- 📏 **Variance** = sum of squared deviations ÷ (n − 1); **SD** = its square root. Deliveries 22, 35, 28, 41, 24: mean 30, variance 62.5, SD ≈ 7.91.
- 🧊 **SD** measures spread among individual observations and **doesn't shrink** with more data.
- 🎲 **SE** measures how much the sample mean would wobble from sample to sample: **SE = SD ÷ √n**, for independent observations.
- 🏙️ **Four times the data halves the SE**: sqrt(400) ÷ sqrt(100) = 2.
- 🔔 A rough **95 percent confidence interval** is mean ± 1.96 SE. The 95 percent describes the method over repeated samples, and only if its assumptions hold.
- 🔗 **Dependence** (repeated or clustered observations) makes the formula understate uncertainty; analyse the independent unit.
- 🧲 More data shrinks **random error** but not **bias**: an opt-in sample gives a narrow interval centred on the wrong value.
- 🔎 Before trusting an interval, check **selection bias, dependence, skew and missing values**.
- 🗣️ To a stakeholder: SD = how different individuals are; SE / interval = how precisely we know the average.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! You collect 4 times as much data (same population). What happens?",options:["SD halves, SE stays the same","SD stays about the same, SE halves","Both halve"],answer:1,why:"SD describes the deliveries themselves, so it stays near the true spread. SE falls with the square root of n: sqrt(4) = 2, so it halves."}}],glossary:[{term:"statistics",meaning:"The science of learning about the world from data while being honest about how uncertain the conclusions are."},{term:"population",meaning:"The whole group you want to know about, such as every delivery a restaurant will ever make."},{term:"sample",meaning:"The part of the population you actually measured, such as 5 timed deliveries."},{term:"n",meaning:"The number of things in a sample, its size. Five timed deliveries means n = 5."},{term:"estimate",meaning:"A number computed from a sample to guess a population value, such as the sample mean."},{term:"mean",meaning:"The ordinary average: add up the values and divide by how many there are."},{term:"median",meaning:"The middle value once the values are sorted; with an even count, the average of the two middle ones."},{term:"deviation",meaning:"How far one value is from the mean: the value minus the mean."},{term:"square",meaning:"A number multiplied by itself, such as 5 × 5 = 25. Squares are never negative."},{term:"variance",meaning:"The average squared deviation from the mean; a measure of spread in squared units."},{term:"sample variance",meaning:"Variance computed from a sample, dividing the sum of squared deviations by n − 1."},{term:"population variance",meaning:"Variance computed when you have the whole population, dividing the sum of squared deviations by n."},{term:"standard deviation",meaning:"The square root of the variance: a typical distance of individual values from the mean, in the original units."},{term:"SD",meaning:"Short for standard deviation."},{term:"square root",meaning:"The number that, multiplied by itself, gives the original: the square root of 25 is 5."},{term:"distribution",meaning:"The full pattern of values a quantity takes and how often each one appears."},{term:"histogram",meaning:"A bar chart where each bar counts how many values fall within a range."},{term:"sampling distribution",meaning:"The pattern of means you would get from many separate samples of the same size."},{term:"standard error",meaning:"How much a sample mean typically wobbles from one sample to the next: the SD of the sampling distribution."},{term:"SE",meaning:"Short for standard error. For independent observations, SE = SD divided by the square root of n."},{term:"sqrt",meaning:"Short for square root, as in sqrt(400) = 20."},{term:"diminishing returns",meaning:"Each extra unit of effort buys less improvement than the one before."},{term:"independent observations",meaning:"Observations where knowing one value tells you nothing extra about another."},{term:"confidence interval",meaning:"A range around an estimate, built by a method that captures the true value a stated percentage of the time across repeated samples."},{term:"normal distribution",meaning:"The symmetric bell-shaped curve; about 95 percent of its values lie within 1.96 standard deviations of the centre."},{term:"t-distribution",meaning:"A bell-shaped curve with fatter tails, used instead of the normal curve for small samples, giving wider intervals."},{term:"probability",meaning:"A number from 0 to 1 saying how often something happens in the long run; 0.95 means 95 times in 100."},{term:"method",meaning:"A step-by-step recipe for computing something; here, the recipe for building an interval from a sample."},{term:"frequentist",meaning:"The view of probability as how often something happens over many repeated samples."},{term:"coverage",meaning:"How often an interval method captures the true value over repeated samples, such as 95 percent."},{term:"Python",meaning:"A popular programming language: a way of writing instructions a computer can follow."},{term:"simulation",meaning:"An experiment run inside a computer using made-up random data, to see what would happen."},{term:"list",meaning:"An ordered collection of items in Python, written in square brackets, like [22, 35, 28]."},{term:"for loop",meaning:"Python code written for item in items: that runs the indented lines once for each item."},{term:"dependence",meaning:"When observations are linked, such as repeats from the same person, so they carry less new information than their count suggests."},{term:"cluster",meaning:"A group of observations that resemble each other, such as all deliveries by the same driver."},{term:"bias",meaning:"A systematic error that pushes an estimate in one direction; more data does not fix it."},{term:"selection bias",meaning:"Bias caused by who ends up in the sample, such as only unhappy customers answering a survey."},{term:"opt-in",meaning:"Describes a sample where people choose whether to take part, such as an optional survey."},{term:"random error",meaning:"The luck-of-the-draw wobble in an estimate from sampling; it shrinks as n grows."},{term:"systematic error",meaning:"Error built into how data is collected, pushing results one way; another name for bias."},{term:"churn",meaning:"Customers leaving or cancelling a service."},{term:"skew",meaning:"A lopsided distribution with a long tail on one side, such as a few very slow deliveries."},{term:"missing values",meaning:"Data points that were never recorded or were dropped; if not random, they bias results."},{term:"stakeholder",meaning:"Someone with an interest in your analysis, such as a manager or client, who will act on it."}]};export{e as default};
