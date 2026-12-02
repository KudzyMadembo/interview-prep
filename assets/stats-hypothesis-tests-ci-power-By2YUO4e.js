const e={id:"stats-hypothesis-tests-ci-power",unitId:"statistics-probability",order:4,title:"Hypothesis tests, p-values, confidence intervals and power",summary:"A hypothesis test asks whether a difference you observed is bigger than random noise would easily produce. This lesson builds the idea from a coin that might be unfair, then works a real A/B test by hand: the null hypothesis, the p-value and what it does not mean, the 95 percent confidence interval, Type I and Type II errors, and power. It also covers which test to use for conversion rates versus revenue, and why halving the effect you want to detect quadruples the sample you need.",keyPoints:['The null hypothesis says "no real difference". The p-value is the probability of data at least this extreme if the null were true. It is not the probability the null is true, and it says nothing about how big the effect is.',"The significance level (alpha, usually 0.05) is the false-positive rate you accept: a Type I error is declaring an effect that is not there; a Type II error is missing one that is.","Power is the probability of detecting a real effect of a given size; 80 percent is the usual target. Alpha, power, minimum detectable effect and sample size trade off: fix three and the fourth follows.","Report the effect with a 95 percent confidence interval (estimate plus or minus 1.96 standard errors). It shows the range of plausible effects; if it excludes zero, the result is significant at 5 percent.","Sample size grows with the variance of the metric and with 1 divided by the square of the effect. Halving the minimum detectable effect quadruples the sample. Choosing the effect worth detecting is a business decision.","Conversion rates: two-sample z-test for proportions, or chi-squared on the 2x2 table (same answer). Revenue or time: Welch's t-test, which does not assume equal variances.","The Central Limit Theorem justifies the t-test on skewed revenue once each group has a few hundred users; with heavy tails, consider trimmed means or the Mann-Whitney test and say why.","Statistical significance is not practical significance. Always say whether the effect is big enough to matter."],body:"",resources:[{title:"Khan Academy: Significance tests (hypothesis testing)",url:"https://www.khanacademy.org/math/statistics-probability/significance-tests-one-sample",type:"course",free:!0},{title:"Evan Miller: Sample size calculator",url:"https://www.evanmiller.org/ab-testing/sample-size.html",type:"tool",free:!0},{title:"Seeing Theory: Frequentist inference",url:"https://seeing-theory.brown.edu/frequentist-inference/index.html",type:"tool",free:!0},{title:"SciPy stats reference",url:"https://docs.scipy.org/doc/scipy/reference/stats.html",type:"article",free:!0}],video:{youtubeId:"vemZtEM63GY",title:"p-values: What they are and how to interpret them",channel:"StatQuest with Josh Starmer"},check:[{q:"A PM reads p = 0.03 and says 'there is a 97 percent chance the feature works'. Correct them precisely and say what you would report instead.",rubric:["p is the probability of data at least this extreme if the null were true, not the probability the null is false","It says nothing about effect size","Report the effect with a 95 percent confidence interval, which shows the range of plausible lifts","Add whether the effect is practically significant"]},{q:"Your test needs a 2 percent relative lift to be worth shipping but the team wants to detect 1 percent. What happens to the required sample size and why?",rubric:["Sample size scales with variance over the square of the effect size","Halving the minimum detectable effect quadruples the sample","Trade-off among alpha, power, effect size and sample size","The MDE should be a business decision about what is worth detecting"]},{q:"You compare conversion rates in one test and revenue per user in another. Which test for each, and what assumption lets you use it on skewed revenue?",rubric:["Conversion: two-sample z-test or chi-squared on the 2x2 table","Revenue: Welch's t-test, which does not assume equal variances","CLT justifies the t-test on skewed data once each group has a few hundred users","With heavy tails, consider trimmed means or Mann-Whitney and say why"]}],bites:[{emoji:"🪙",title:"Nine heads out of ten",body:`A friend hands you a coin and swears it's fair. You flip it 10 times and get **9 heads**. Is the coin rigged? 🤨

Maybe. But fair coins *do* sometimes land heads 9 times out of 10. The real question is: **how often?** If the answer is "almost never", you start doubting your friend. If it's "fairly often", 9 heads isn't much evidence of anything.

That reasoning, *"how surprising would this be if nothing were going on?"*, is the whole logic of a **hypothesis test**: a recipe for deciding whether a difference you observed is bigger than random noise would easily produce.

Companies use it every single day. A team changes the checkout button and the share of visitors who buy goes from **4.1 percent to 4.6 percent**. Is the new button better? Or is that the kind of wobble you'd see between *any* two groups of users?

- Ship a change that does nothing, and you waste effort and may hide real problems.
- Ignore a change that works, and you leave money on the table. 💸

Every experiment readout, and every *"is this change real?"* interview question, rests on the ideas in this lesson.

**By the end you'll be able to:**
- explain a p-value correctly to a non-technical colleague (most people can't!),
- run a test for two conversion rates by hand and in Python,
- build and read a confidence interval,
- explain false alarms, missed effects and power,
- estimate how many users a test needs,
- and choose between a z-test, a t-test and a rank test.

All arithmetic was checked in Python. Let's flip some coins. 🪙`,words:["hypothesis test"],quiz:{q:"What's the key question a hypothesis test asks?",options:["Is my favourite option the best?","How surprising would this data be if nothing were really going on?","What is the exact true value?"],answer:1,why:`A test measures how unusual the data would be under a "no real difference" assumption. If it would be very unusual, that's evidence something is going on.`}},{emoji:"🛒",title:"Rates, lifts and percentage points",explain:{what:"An A/B test randomly splits users into a control (A) and a treatment (B) and compares a metric such as conversion rate between them.",how:"Count conversions in each group and divide by users to get each rate. Describe the change either in percentage points (the plain difference) or as a relative lift (the difference divided by the control rate).",why:"Random assignment means differences come from the change or from chance, and a hypothesis test separates the two. Clear units (points versus relative lift) stop results being misread."},body:`First, the vocabulary of experiments.

An **A/B test** (also called an experiment) randomly splits users into two groups: **A** sees the current version (the **control**), **B** sees the new version (the **treatment**). Because the split is random, any difference in behaviour is either caused by the change or by chance. This lesson is about telling those apart.

The **population** is everyone the decision is about (all future users). The **sample** is the users actually in your test.

A **conversion** is a user doing the thing you want (buying, signing up). A **proportion** (or rate) is the share of users with a yes:

\`\`\`text
conversion rate = conversions ÷ users
A: 410 ÷ 10,000 = 0.041 = 4.1%
B: 460 ÷ 10,000 = 0.046 = 4.6%
\`\`\`

A **metric** is any number you track to measure success: conversion rate, revenue per user, minutes watched.

Now a subtle but important pair of words for describing the change:

| Way to describe it | Calculation | Value |
|---|---|---|
| **Percentage points** (absolute difference) | 4.6% − 4.1% | +0.5 points |
| **Relative lift** (change as a share of the starting value) | 0.005 ÷ 0.041 | about +12% |

Both describe the same change! "Conversion up 12 percent" and "conversion up half a point" are the same result. Always say which one you mean, because mixing them up makes a change sound 24 times bigger or smaller. 🤯 The size of a difference, however you express it, is called the **effect size**.`,words:["A/B test","control","treatment","population","sample","conversion","proportion","metric","percentage points","relative lift","effect size"],quiz:{q:"Conversion goes from 5% to 6%. What is the relative lift?",options:["20%","1%","6%"],answer:0,why:"The absolute change is 1 percentage point. Relative to the starting 5%, that's 1 ÷ 5 = 0.2, a 20% relative lift."}},{emoji:"📏",title:"Spread, standard error and the bell curve",explain:{what:"The standard error (SE) measures how much an estimate would wobble from sample to sample; the normal distribution describes that wobble for large samples.",how:"Estimate the spread of individual values (variance p × (1 − p) for a yes/no outcome), shrink it by the sample size to get the SE, then use the bell curve: about 95 percent of estimates land within 1.96 SEs of the truth.",why:'Every test and interval in this lesson measures distances in SE units. Knowing that 1.96 SEs covers 95 percent is what turns a gap into a judgement of "unusual or not".'},body:`Three ideas from basic statistics, quickly, because tests are built on them.

**The mean** is the average. **Variance** measures how spread out individual values are (the average squared distance from the mean), and the **standard deviation** (**SD**) is its square root, putting spread back in the original units.

**The standard error** (**SE**) is different: it measures how much an *estimate* (a sample mean, a conversion rate, or the difference between two rates) would wobble from one sample to the next if you reran the test. It shrinks as the sample grows, roughly as SD ÷ square root of n (n is the number of users).

For a yes/no outcome with rate p, one user's variance is simply **p × (1 − p)**. For our 4.35 percent rate: 0.0435 × 0.9565 ≈ 0.0416.

**The normal distribution** is the symmetric bell curve. 🔔 The key fact:

\`\`\`text
about 95% of values lie within 1.96 SDs of the centre
                    ▁▃▅▇█▇▅▃▁
              ▁▂▃▅▇█████████▇▅▃▂▁
   ──────|───────────┼───────────|──────
       −1.96         0         +1.96
       (2.5% beyond)        (2.5% beyond)
\`\`\`

Why does it show up in tests? Because averages and rates computed from large samples follow a bell curve around the truth. So an estimate's wobble is described by its SE, and a gap of more than about 2 SEs is unusual.

**Probability** is a number from 0 to 1 for how often something happens in the long run. "Unusual" means low probability.`,words:["mean","variance","standard deviation","SD","standard error","SE","normal distribution","probability"],quiz:{q:"A yes/no metric has rate 0.5. What is one user's variance, p × (1 − p)?",options:["0.5","1","0.25"],answer:2,why:"0.5 × (1 − 0.5) = 0.5 × 0.5 = 0.25. That's actually the largest a yes/no variance can be; rates near 0 or 1 have smaller variance."}},{emoji:"⚖️",title:"Null and alternative hypotheses",explain:{what:"The null hypothesis (H0) says nothing is going on (no difference); the alternative (H1) says there is a difference. A test asks how surprising the data would be if H0 were true.",how:"Assume H0, work out how unusual the observed data would be, and reject H0 only if it would be very unusual. A two-sided test counts unusual results in both directions.",why:'Framing the question as "surprising under no-difference?" gives a fair, pre-agreed standard of evidence, like "innocent until proven guilty".'},body:`A **hypothesis** is a precise claim about the population that data can support or contradict. A test always pits two against each other:

- The **null hypothesis**, written **H0** ("H-zero"): the *"nothing is going on"* claim. The coin is fair. The two buttons convert equally.
- The **alternative hypothesis**, written **H1**: what you suspect instead. The coin is biased. The rates differ.

Think of a courtroom. ⚖️ The defendant is presumed innocent (H0) unless the evidence is strong enough to make innocence hard to believe. The test never *proves* innocence; it only asks whether the evidence is convincing enough to reject it.

The test always works **under the null**: it asks, *"suppose H0 were true; how surprising is our data?"* If very surprising, we **reject the null**. If not, we **fail to reject** it, which is like a "not guilty" verdict: not proof of innocence, just not enough evidence.

**Two-sided or one-sided?**
- A **two-sided** test counts surprises in *both* directions (B much better *or* much worse). This is the default.
- A **one-sided** test counts only one direction. Use it only if you decided *before seeing data* that only one direction matters. Choosing after you've seen the data is cheating, because it makes "significant" easier to reach.

| | Coin | Checkout test |
|---|---|---|
| H0 | P(heads) = 0.5 | rate A = rate B |
| H1 (two-sided) | P(heads) ≠ 0.5 | rate A ≠ rate B |

(\`≠\` means "is not equal to".)`,words:["hypothesis","null hypothesis","H0","alternative hypothesis","H1","reject the null","two-sided","one-sided"],quiz:{q:"For an A/B test of a new button, what's the null hypothesis?",options:["The new button converts better","The new button converts worse","The two buttons have the same true conversion rate"],answer:2,why:'The null is always the "nothing is going on" claim: no difference between A and B. "Better" or "different" belongs in the alternative.'}},{emoji:"🔢",title:"The coin test by hand: a first p-value",explain:{what:"The p-value is the probability, assuming the null hypothesis is true, of getting a result at least as extreme as the one you observed.",how:"List how likely each possible result is under the null, then add up the probabilities of all results as extreme or more extreme than yours (in both directions for a two-sided test). For 9 heads: 22 ÷ 1,024 ≈ 0.021.",why:'It puts a number on "how surprising": a small p-value means data like yours would rarely happen if nothing were going on.'},body:`**Step 1, the null:** the coin is fair, P(heads) = 0.5.

**Step 2: how surprising is 9 heads, if the null is true?**

Ten flips have 2 × 2 × ... × 2 (ten times) = 2^10 = **1,024** equally likely sequences (HHTHT...). How many give exactly k heads? That count is called **"10 choose k"**: the number of ways to choose which k of the 10 flips are heads.

| heads | ways ("10 choose k") |
|---|---|
| 10 | 1 (all heads) |
| 9 | 10 (the single tail can be any of 10 flips) |
| 8 | 45 |
| 7 | 120 |
| ... | ... |
| 1 | 10 |
| 0 | 1 |

"At least as extreme as 9 heads", counting **both directions** (two-sided), means 9 or 10 heads, *or* 1 or 0 heads (just as lopsided towards tails):

\`\`\`text
P(10 heads) + P(9 heads) + P(1 head) + P(0 heads)
= (1 + 10 + 10 + 1) ÷ 1024 = 22 ÷ 1024 ≈ 0.021
\`\`\`

That number is the **p-value**: **the probability, assuming the null hypothesis is true, of getting a result at least as extreme as the one observed.**

So a fair coin produces something this lopsided about **2 percent** of the time. Pretty rare! 🤔

Now compare **7 heads**. At least as extreme means 7, 8, 9 or 10 heads, or 3, 2, 1 or 0:

\`\`\`text
(1 + 10 + 45 + 120) × 2 ÷ 1024 = 352 ÷ 1024 ≈ 0.344
\`\`\`

Fair coins do *that* about a third of the time. 7 heads is no real evidence against fairness. 🪙`,words:["10 choose k","p-value"],quiz:{q:"Under a fair coin, what's the two-sided p-value for 10 heads out of 10?",options:["2 ÷ 1024 ≈ 0.002","1 ÷ 1024","10 ÷ 1024"],answer:0,why:"As extreme as 10 heads means all heads or all tails: 1 + 1 = 2 sequences out of 1,024, so about 0.002."}},{emoji:"🚦",title:"Alpha: drawing the line in advance",explain:{what:"The significance level (alpha, usually 0.05) is the cut-off chosen in advance: if the p-value is below it, you reject the null and call the result statistically significant.",how:"Before the test, set alpha. After it, compare: p below alpha means reject the null; p at or above alpha means fail to reject.",why:"A fixed, pre-agreed line keeps decisions honest. Alpha is also exactly the false-alarm rate you accept when nothing is really going on."},body:`How small must the p-value be before we reject the null? You choose a cut-off **before** running the test: the **significance level**, called **alpha** (α). It's usually **0.05**.

\`\`\`text
if p < alpha:  reject the null   → "statistically significant"
if p ≥ alpha:  fail to reject    → "not statistically significant"
\`\`\`

- **9 heads:** p = 0.021 < 0.05 → reject. This coin is probably not fair. 🚩
- **7 heads:** p = 0.344 ≥ 0.05 → fail to reject. No real evidence of unfairness.

**Statistically significant** just means "p fell below alpha": the data would be unusual under the null.

**Why 0.05?** It's a convention, not a law of nature: it means accepting about a 1 in 20 chance of a false alarm when nothing is going on. Fields with costly false alarms use stricter levels (physics famously uses about 0.0000003).

**Why decide in advance?** If you pick the cut-off after seeing p = 0.07, it's tempting to say "well, 0.1 seems fine". That's moving the goalposts, and it quietly makes false alarms much more likely. Decide alpha, two-sided versus one-sided, and the sample size **before** looking at results. 📋

A useful way to see alpha: the p-value is a *"surprise meter"*, and alpha is the line where you say *"OK, that's too surprising to blame on luck."*`,words:["significance level","alpha","statistically significant"],quiz:{q:"Alpha is 0.05 and a test gives p = 0.08. What's the correct conclusion?",options:["Reject the null","Fail to reject the null: not enough evidence at this level","Change alpha to 0.1 and reject"],answer:1,why:"0.08 is above 0.05, so we fail to reject. Changing alpha after seeing the result moves the goalposts and inflates false alarms."}},{emoji:"🚫",title:"What a p-value is NOT",explain:{what:"The p-value is the chance of data this extreme if the null were true. It is not the probability the null is true, not the chance the feature works, and not a measure of effect size.",how:"Because it's calculated assuming no difference, it can only describe how surprising the data is under that assumption. Effect size and uncertainty come from the estimate and its confidence interval.",why:'Misreading p-values leads teams to overclaim ("97 percent sure") or chase tiny but "significant" effects. Correcting this precisely is a staple interview question.'},body:`This is the most misunderstood number in business. Learn the exact sentence:

> **p = 0.03 means: "If there were truly no difference, data this extreme would turn up about 3 percent of the time."**

Now the traps:

**❌ "There's a 3 percent chance the null is true."** No. The p-value is *computed by assuming the null is true*, so it can't also tell you the probability that the null is true. It's like asking "if this coin were fair, how often would I see 9 heads?" That's a different question from "how likely is it that this coin is fair?" (which would also depend on how common rigged coins are).

**❌ "1 − p = 0.97, so there's a 97 percent chance the feature works."** No, for the same reason. This is the classic product-manager slip. 🙅

**❌ "A tiny p-value means a big effect."** No! A tiny p-value can come from a **tiny effect measured on a huge sample**. With millions of users, a 0.1-point lift can give p below 0.000001. **The p-value says nothing about effect size.**

**What to report instead:** the **effect** (how big the difference is) with a **95 percent confidence interval** (a range of plausible true effects, coming soon), plus whether the effect is big enough to **matter for the business**.

A **PM** (product manager: the person who decides what a product team builds) says *"p = 0.03, so 97 percent chance it works!"* Your polite correction:

> *"The p-value is the chance of seeing a difference this big if the feature did nothing. Three percent is rare enough that we think something's going on, but it isn't the probability the feature works, and it doesn't tell us how big the effect is. Here's the estimated lift with its 95 percent interval, and whether that range is big enough to matter."*`,words:["PM"],quiz:{q:"A test with 4 million users per group gives p = 0.0001. What can you conclude about the effect's size?",options:["Nothing from p alone: with huge samples even tiny effects get tiny p-values","It must be a large effect","It must be a 99.99 percent improvement"],answer:0,why:"p-values shrink with sample size as well as with effect size. You need the estimated effect and its interval to judge how big it is."}},{emoji:"🚨",title:"Two ways to be wrong",explain:{what:"A Type I error is a false alarm (declaring an effect that isn't there, probability alpha); a Type II error is a missed effect (probability beta).",how:"Lowering alpha makes false alarms rarer but real effects easier to miss, and vice versa. More data reduces both at once.",why:"Every test decision risks one of these two errors, and their costs differ by situation. Knowing alpha is the false-alarm rate explains why many experiments produce some false wins."},body:`Any decision from a test can go wrong in two ways. Think of a smoke alarm. 🔥

| | Truth: no real effect | Truth: real effect |
|---|---|---|
| **Test says "significant"** | ❌ **Type I error** (false alarm) | ✅ correct catch |
| **Test says "not significant"** | ✅ correct | ❌ **Type II error** (missed effect) |

- A **Type I error** is rejecting a null that is true: declaring an effect that isn't there. The alarm goes off for burnt toast. 🍞 Its probability is **alpha**.
- A **Type II error** is failing to reject a null that is false: missing a real effect. The alarm stays silent during a real fire. Its probability is called **beta** (β).

**They trade off.** Make the alarm less sensitive (lower alpha) and you get fewer false alarms but miss more fires. Make it more sensitive and the reverse. The only way to reduce *both* is a better alarm, which in testing means **more data**.

**Alpha in practice:** alpha = 0.05 means that across many tests of changes that truly do nothing, about **1 in 20** will come out "significant" by chance alone.

\`\`\`text
run 20 tests of useless changes
→ expect about 20 × 0.05 = 1 false "win"
\`\`\`

That's why a company running hundreds of experiments will see plenty of false wins, and why "it was significant once" isn't the end of the story. 🎲

Next: the flip side of beta, the chance of catching a real effect, which has its own famous name.`,words:["Type I error","Type II error","beta"],quiz:{q:"A team runs 40 tests of changes that truly do nothing, each at alpha = 0.05. About how many will look significant?",options:["0","2","20"],answer:1,why:"Each has a 5 percent false-alarm chance: 40 × 0.05 = 2 expected false wins, even though none of the changes works."}},{emoji:"🔋",title:"Power: the chance of catching a real effect",explain:{what:"Power (1 − beta) is the probability that a test detects an effect of a given size if that effect is real; 80 percent is the usual target.",how:"Power rises with bigger effects, bigger samples and looser alpha, and falls with noisier metrics. You fix the target power and solve for the sample size you need.",why:'An underpowered test misses real effects and, when it does "win", exaggerates the effect. Planning for power avoids wasting a test.'},body:`**Power** is **1 − beta**: the probability of detecting an effect of a given size, **if it really exists**. It's the smoke alarm's chance of catching a real fire of a certain size.

Teams usually design tests for **80 percent power**: if the change really has the effect you care about, you'll detect it 4 times out of 5.

Power depends on four things:

| Factor | More of it... | Why |
|---|---|---|
| effect size | raises power | big effects stand out from noise |
| sample size | raises power | more data shrinks the SE |
| the metric's variance | lowers power | noisy metrics hide effects |
| alpha | raises power | a looser bar is easier to clear (but more false alarms) |

**Underpowered tests** (too few users for the effect you're chasing) have two problems:
1. They often **miss** real effects. 😞
2. Sneakier: when they *do* find a significant result, the **estimated effect is usually exaggerated**. Only unusually large random swings cross the threshold, so the "winners" are the ones that got lucky upwards. 🎰 It's like judging a basketball player by the one game they scored 40 points: the highlight overstates their typical game.

The cure is to work out the sample size you need **before** running the test, which we'll do soon. In the worked example coming next, you'll see a real test with only about **41 percent** power: a coin toss whether it would detect the effect it was looking for.`,words:["power","underpowered"],quiz:{q:"A test has 80 percent power for a 1-point lift. If the true lift really is 1 point, what's the chance the test misses it?",options:["80 percent","5 percent","20 percent"],answer:2,why:"Power is the chance of detecting it (80 percent), so the chance of missing it, beta, is 1 − 0.8 = 20 percent."}},{emoji:"🧪",title:"Worked example, part 1: the setup",explain:{what:"Setting up a two-proportion test: state hypotheses, compute each rate and the difference, then the standard error of the difference assuming the null.",how:"Under H0 both groups share one rate, so pool them: 870 ÷ 20,000 = 0.0435. Multiply its variance, p × (1 − p), by (1/n_A + 1/n_B) and take the square root: SE ≈ 0.002885.",why:"The SE tells you how big a gap chance alone typically produces. Without it, a 0.5-point difference is impossible to judge."},body:`A real **A/B test**: the control checkout (A) converted **410 of 10,000** users; the new checkout (B) converted **460 of 10,000**.

**Step 1: hypotheses.** H0: the two true conversion rates are equal. H1: they differ (two-sided). Alpha = 0.05, decided in advance.

**Step 2: the observed effect.**

\`\`\`text
rate A = 410 ÷ 10,000 = 0.041
rate B = 460 ÷ 10,000 = 0.046
difference = 0.005  (0.5 percentage points)
relative lift = 0.005 ÷ 0.041 ≈ 12%
\`\`\`

**Step 3: the standard error under the null.** If H0 is true, both groups share **one** rate. Our best estimate of it combines both groups, called the **pooled rate**:

\`\`\`text
pooled rate = (410 + 460) ÷ 20,000 = 870 ÷ 20,000 = 0.0435
\`\`\`

One user's variance (yes/no outcome) is p × (1 − p):

\`\`\`text
0.0435 × 0.9565 ≈ 0.04161
\`\`\`

The SE of the **difference** between the two group rates adds the uncertainty from both groups (each 10,000 users):

\`\`\`text
SE = sqrt( 0.04161 × (1/10000 + 1/10000) )
   = sqrt( 0.04161 × 0.0002 )
   = sqrt( 0.000008322 )
   ≈ 0.002885
\`\`\`

(\`sqrt\` means square root.)

So if nothing were going on, the gap between two groups of 10,000 would typically wobble by about **0.29 percentage points**. Our observed gap is 0.5 points. Is that a lot, or a little? Next step: measure the gap in SE units. 📐`,words:["pooled rate","sqrt"],quiz:{q:"Control converts 300 of 10,000 and treatment 500 of 10,000. What's the pooled rate?",options:["0.04","0.05","0.03"],answer:0,why:"Pool all conversions over all users: (300 + 500) ÷ 20,000 = 800 ÷ 20,000 = 0.04. It's the shared rate the null hypothesis assumes."}},{emoji:"📐",title:"Worked example, part 2: z-score and p-value",explain:{what:"The test statistic (here a z-score) measures the observed difference in standard errors; the p-value is the chance of a z at least that far from 0 if the null were true.",how:"Divide the difference by its SE: 0.005 ÷ 0.002885 ≈ 1.73. Look up how much of the normal curve lies beyond ±1.73: about 0.083. Compare with alpha 0.05.",why:`Standardising the gap lets one bell curve judge any test. And "not significant" must be reported as "can't rule out zero", not "no effect".`},body:`**Step 4: the test statistic.** A **test statistic** is one number measuring how far the data is from what the null predicts, in standard-error units. For tests based on the normal curve, it's called a **z-score**:

\`\`\`text
z = difference ÷ SE = 0.005 ÷ 0.002885 ≈ 1.73
\`\`\`

The observed gap is **1.73 standard errors** from zero.

**Step 5: the p-value.** On a normal curve, how likely is landing more than 1.73 SEs from the centre, in either direction?

\`\`\`text
                    ▁▃▅▇█▇▅▃▁
              ▁▂▃▅▇█████████▇▅▃▂▁
   ▓▓▓▓|─────────────┼─────────────|▓▓▓▓
     −1.73           0           +1.73
   4.15%                          4.15%     → total p ≈ 0.083
\`\`\`

Each shaded tail holds about 4.15 percent, so **p ≈ 0.083**. A gap this big turns up about 8 percent of the time when the buttons are truly identical.

**Step 6: decide.** 0.083 is above 0.05, so we **do not reject** the null.

Careful with the wording! ⚠️ That is **not** the same as *"the change does nothing"*. It means *"the data can't yet rule out zero."* Absence of evidence isn't evidence of absence. Remember the courtroom: "not guilty" isn't "innocent".

Compare with the 1.96 rule of thumb: a z beyond ±1.96 means p < 0.05. Our 1.73 falls short of 1.96, matching p > 0.05.

| z | two-sided p | significant at 0.05? |
|---|---|---|
| 1.00 | 0.32 | no |
| 1.73 | 0.083 | no |
| 1.96 | 0.05 | right on the line |
| 2.58 | 0.01 | yes |

The test used here, a z-score for the difference between two rates, is called the **two-sample z-test for proportions**.`,words:["test statistic","z-score","two-sample z-test for proportions"],quiz:{q:"A test gives z = 2.2. Is it significant at alpha = 0.05 (two-sided)?",options:["No, z must be above 3","Only if one-sided","Yes, because 2.2 is beyond 1.96"],answer:2,why:"Beyond ±1.96 standard errors means p is below 0.05 for a two-sided test. 2.2 is past that line, so it's significant (p ≈ 0.028)."}},{emoji:"📦",title:"The confidence interval: a range of plausible lifts",explain:{what:"A 95 percent confidence interval for the difference is the estimate plus or minus 1.96 standard errors: a range of plausible true effects.",how:"Use the unpooled SE (each group's own rate), multiply by 1.96, and add and subtract from the observed difference. If the range excludes zero, the result is significant at 5 percent.",why:"Unlike a p-value, the interval shows both whether zero is plausible and how big the effect could be, which is what a business decision needs."},body:`**Step 7: the 95 percent confidence interval.** A **confidence interval** (**CI**) is a range of plausible values for the true effect, built by a recipe that captures the truth 95 percent of the time over repeated samples.

\`\`\`text
CI = estimate − 1.96 × SE   to   estimate + 1.96 × SE
\`\`\`

For the interval we use each group's **own** rate (called **unpooled**), because we're no longer assuming the rates are equal:

\`\`\`text
SE = sqrt( 0.041 × 0.959 ÷ 10000 + 0.046 × 0.954 ÷ 10000 ) ≈ 0.002884
CI = 0.005 − 1.96 × 0.002884   to   0.005 + 1.96 × 0.002884
   = 0.005 − 0.00565            to   0.005 + 0.00565
   ≈ −0.00065                   to   0.01065
\`\`\`

So the true lift is plausibly anywhere from **−0.07 to +1.07 percentage points**.

**Two things to read from it:**
1. **It includes zero.** That matches p > 0.05. In general, **if a 95 percent interval excludes zero, the result is significant at 5 percent**, and vice versa. They're two views of the same evidence.
2. **It also includes nearly +1 point**, which would be a big win for the business (about a 25 percent relative lift)! 💰

That's why you **lead with the interval**, not the p-value. The p-value says only "not proven". The interval says "not proven, *but possibly valuable*", and it shows the **effect size** and its uncertainty in one picture:

\`\`\`text
        −0.07                 +0.5                 +1.07
          |--------------------●--------------------|
          0 ↑ (zero is inside, just)
\`\`\`

A p-value answers "is it zero?". An interval answers "how big might it be?", which is what decision-makers actually need.`,words:["confidence interval","CI","unpooled"],quiz:{q:"A lift's 95 percent CI is +0.2 to +0.9 percentage points. What do you know?",options:["It's significant at 5 percent, and the plausible lift is between 0.2 and 0.9 points","It's not significant","The true lift is exactly 0.55"],answer:0,why:"The interval excludes zero, so the result is significant at 5 percent, and it tells you the range of plausible effect sizes. The midpoint is just the best single guess."}},{emoji:"🗣️",title:"Saying it, and spotting an underpowered test",explain:{what:"Turning test results into a plain-language readout, and recognising when a test had too little power to detect the effect in question.",how:"State the effect, explain the p-value in words, give the interval, and check power: here a true 0.5-point lift would be detected only about 41 percent of the time with 10,000 per group.",why:`A non-significant result from an underpowered test means "couldn't tell", not "doesn't work". Saying so prevents good ideas being wrongly abandoned.`},body:`**Step 8: how to say it** to a non-statistician:

> *"Conversion rose from 4.1 to 4.6 percent, but with 10,000 users per group, a gap that size turns up about 8 percent of the time by chance, so we can't rule out no effect. The plausible range is roughly zero to a 1-point lift. This test was underpowered for an effect this small; to detect it reliably we'd need about 25,000 users per group."*

Every sentence does a job:
- the effect, in plain units (4.1 → 4.6 percent),
- what the p-value means, without jargon,
- the interval, so nobody concludes "it does nothing",
- the diagnosis and the next step.

**Why "underpowered"?** If the true lift really were 0.5 points, how often would a test with 10,000 per group detect it? Its SE is about 0.0029, so a true lift of 0.005 sits only 1.73 SEs from zero. The result clears the 1.96 line only when chance pushes it *upwards*, which happens about **41 percent** of the time.

\`\`\`text
power ≈ 41%   → a coin toss whether this test catches a real 0.5-point lift 🪙
target 80%    → needs about 25,000 users per group
\`\`\`

So the honest conclusion isn't "the new checkout failed". It's "**this test couldn't have told us**". That's a very different message for the team: run a bigger test, don't abandon the idea. 🔁

This is why experienced analysts compute the needed sample size *before* the test starts, the topic of a later section.`,quiz:{q:"A test is not significant and had only 30 percent power for the effect the team cared about. What's the best summary?",options:["The change definitely doesn't work","The change definitely works","The test couldn't reliably tell; consider a larger test before deciding"],answer:2,why:'With 30 percent power, a real effect would usually be missed. "Not significant" here means "inconclusive", so a bigger test is the sensible next step.'}},{emoji:"🐍",title:"The same test in Python",explain:{what:"A short Python program that runs the two-proportion z-test and builds the 95 percent confidence interval.",how:"It computes both rates, the pooled rate and pooled SE, the z-score, the two-sided p-value from the normal curve's cumulative probability, then the unpooled SE and interval.",why:"Coding it confirms the hand arithmetic and shows you understand each piece, rather than trusting a black-box tool."},body:"Here's the whole calculation in **Python** (a programming language), using only tools that come built in:\n\n```python\nfrom math import sqrt\nfrom statistics import NormalDist\n\nconv_a, n_a, conv_b, n_b = 410, 10_000, 460, 10_000\np_a, p_b = conv_a / n_a, conv_b / n_b\np_pool = (conv_a + conv_b) / (n_a + n_b)\nse_pool = sqrt(p_pool * (1 - p_pool) * (1 / n_a + 1 / n_b))\nz = (p_b - p_a) / se_pool\np_value = 2 * (1 - NormalDist().cdf(abs(z)))\nse_diff = sqrt(p_a * (1 - p_a) / n_a + p_b * (1 - p_b) / n_b)\nlow, high = (p_b - p_a) - 1.96 * se_diff, (p_b - p_a) + 1.96 * se_diff\nprint(round(z, 2), round(p_value, 3), round(low, 5), round(high, 5))\n```\n\nLine by line:\n- `from math import sqrt` brings in the square-root tool; `from statistics import NormalDist` brings in the normal distribution.\n- Line 4 stores four numbers at once: conversions and users for each group (`10_000` is just 10000 with a separator for readability).\n- `p_a, p_b` are the two rates (`/` divides).\n- `p_pool` is the shared rate assumed under the null.\n- `se_pool` is the SE of the difference under the null (`*` multiplies).\n- `z` measures the gap in standard errors.\n- `NormalDist()` is the standard bell curve (mean 0, SD 1). Its `.cdf(x)` gives the share of the curve **below** x, called the **cumulative probability**. `abs(z)` drops any minus sign. So `1 - cdf(abs(z))` is the upper tail, and doubling it gives the two-sided p-value.\n- `se_diff` is the unpooled SE for the interval, and `low, high` are its two ends.\n- `print` shows the results, `round` trimming decimals.\n\nOutput:\n\n```text\n1.73 0.083 -0.00065 0.01065\n```\n\nExactly the hand calculation: z = 1.73, p = 0.083, CI from −0.00065 to 0.01065. ✅",words:["Python","cumulative probability"],quiz:{q:"Why does the code multiply by 2 in `2 * (1 - NormalDist().cdf(abs(z)))`?",options:["To make the test two-sided, counting both tails","To convert to percent","Because there are two groups"],answer:0,why:"1 − cdf(|z|) is the area in one tail beyond |z|. A two-sided test counts extreme results in both directions, so the tail is doubled."}},{emoji:"🧰",title:"Which test for conversion rates?",explain:{what:"For comparing two conversion rates, use the two-sample z-test for proportions or, equivalently, a chi-squared test on the 2x2 table of converted versus not by group.",how:"The z-test divides the rate difference by its SE. The chi-squared test compares the table's counts with those expected if group made no difference; for a 2x2 table its statistic is z squared and the p-value is identical.",why:"Conversion is the most common A/B metric, and naming the right test (and knowing the two options agree) is a standard interview check."},body:`Different metrics need different tests. For **two conversion rates** (each user converts or not), you have two equivalent choices:

**1. The two-sample z-test for proportions**, exactly as you just did.

**2. A chi-squared test** on the 2x2 table. **Chi-squared** (said "kai squared", χ²) measures how far a table of counts is from what you'd expect if group and outcome were unrelated. The table:

| | converted | not converted | total |
|---|---|---|---|
| A | 410 | 9,590 | 10,000 |
| B | 460 | 9,540 | 10,000 |

For a 2x2 table, the chi-squared statistic is simply **z squared**:

\`\`\`text
chi-squared = 1.733 × 1.733 ≈ 3.00
\`\`\`

and it gives **the same p-value**, 0.083. Two routes, one answer. 🛣️🛣️ Use whichever your tools offer, and say that they agree.

**Why does a z-test work here?** Each user's outcome is a yes/no, and the conversion rate is an average of many yes/nos (1 for yes, 0 for no). With thousands of users, that average follows a bell curve, so the normal-based z-test fits.

When might you hesitate? With **very few conversions** (say 3 versus 7), the bell-curve approximation gets shaky; there are "exact" tests for that, but with typical product traffic it's rarely an issue.

Quick rule of thumb for the interview:

| Metric type | Example | Test |
|---|---|---|
| yes/no rate | conversion, click-through | two-proportion z-test, or chi-squared on the 2x2 table |
| numeric average | revenue per user, time | Welch's t-test (next) |`,words:["chi-squared test"],quiz:{q:"A two-proportion z-test gives z = 2.0. What would a chi-squared test on the same 2x2 table give as its statistic?",options:["2.0","1.41","4.0, with the same p-value"],answer:2,why:"For a 2x2 table, chi-squared equals z squared: 2.0 × 2.0 = 4.0. The p-value is the same either way."}},{emoji:"⏱️",title:"Welch's t-test for averages",explain:{what:"Welch's t-test compares the means of two groups without assuming equal variances: t = difference in means ÷ sqrt(varA ÷ nA + varB ÷ nB).",how:"Compute each group's mean and sample variance, combine the variances into the SE of the difference, divide the difference by it, then convert t to a p-value with statistics software.",why:"Revenue and time metrics are averages, and groups often differ in spread. Welch's is the safe default, avoiding the misleading results Student's t-test gives when variances differ."},body:`For **two averages of a numeric metric** (revenue per user, minutes watched, delivery time), use a **t-test**, which compares means. The safe default is **Welch's t-test**:

\`\`\`text
t = (mean A − mean B) ÷ sqrt( varA ÷ nA + varB ÷ nB )
\`\`\`

Unlike the classic **Student's t-test**, Welch's **doesn't assume the two groups have equal variances**, which they often don't (a new feature can make behaviour more varied). Using Student's when variances differ can give misleading p-values. Welch's costs almost nothing when they're equal, so default to it. ✅

**A small worked example.** Delivery times on an old route and a new route (minutes):

\`\`\`text
old: 32, 35, 30, 38, 33, 36    mean = 204 ÷ 6 = 34.0    sample variance = 8.4
new: 29, 31, 27, 33, 30, 28    mean = 178 ÷ 6 ≈ 29.67   sample variance ≈ 4.67
\`\`\`

Check one variance: old deviations from 34 are −2, 1, −4, 4, −1, 2; squares 4, 1, 16, 16, 1, 4 sum to 42; and 42 ÷ (6 − 1) = 8.4.

\`\`\`text
SE = sqrt( 8.4 ÷ 6 + 4.67 ÷ 6 ) = sqrt( 1.4 + 0.778 ) ≈ 1.476
t  = (34.0 − 29.67) ÷ 1.476 = 4.33 ÷ 1.476 ≈ 2.94
\`\`\`

Statistics software (for example \`scipy.stats.ttest_ind(old, new, equal_var=False)\` in Python's SciPy toolkit) reports **p ≈ 0.016**, with a 95 percent interval of roughly **1.0 to 7.7 minutes saved**. So the new route looks genuinely faster. 🚚 (With only 6 per group, the t-test uses a slightly wider multiplier than 1.96, about 2.26 here, to allow for the small sample.)

**One more variant:** if the **same** users are measured twice (before and after), use a **paired t-test** on each user's difference, which removes person-to-person variation.`,words:["t-test","Welch's t-test","Student's t-test","paired t-test"],quiz:{q:"Why prefer Welch's t-test over Student's t-test by default?",options:["It doesn't assume the two groups have equal variances","It works only for yes/no data","It never gives a p-value"],answer:0,why:"Student's t-test assumes equal variances, which often isn't true. Welch's drops that assumption and loses almost nothing when variances happen to be equal."}},{emoji:"🐋",title:"t-tests on skewed revenue",explain:{what:"Using a t-test on skewed revenue is justified by the Central Limit Theorem, which makes the sample mean roughly normal with a few hundred users per group; heavy tails call for trimmed means or Mann-Whitney.",how:"The CLT says averages of many values follow a bell curve whatever the raw shape. If whales dominate, trim or cap the top values, or compare ranks with Mann-Whitney, and check the conclusion holds.",why:"Revenue is never normal, so you must know why the t-test still works and when it doesn't. Interviewers want the assumption (CLT, enough users) and the backup plan."},body:`**Revenue per user** is heavily **right-skewed**: most users spend little, a few spend a lot, giving a long tail of big values. It looks nothing like a bell curve. So why is a t-test (which needs a roughly normal sample mean) allowed?

Because of the **Central Limit Theorem** (**CLT**): the sample **mean** is approximately normally distributed once the sample is large enough, **whatever the shape of the raw data**. Averaging lets the rare big spenders and the many small ones balance out. And the t-test is a test *about the mean*, so the CLT is exactly what it needs.

**How large is large enough?** For typical product data, **a few hundred users per group**. The more skewed the data, the more you need. (The often-quoted "30" is not enough for revenue.)

**When to still hesitate: heavy tails and whales.** 🐋 A **whale** is a customer who spends enormously more than everyone else, say 1,000 times the **median** (the middle value when sorted). One whale landing in group B can swing B's mean single-handedly, and the CLT's convergence becomes very slow.

Then add a robustness check, and **say why**:
- a **trimmed mean**: drop (or cap) the top 1 percent before comparing, so no single user dominates;
- the **Mann-Whitney test**: compares the **ranks** (positions in sorted order) of values rather than the values themselves, so a whale just counts as "the largest".

> *"A few extreme spenders dominate the mean, so I also checked a test that isn't sensitive to them."*

Note: Mann-Whitney answers a slightly **different question** (*"does one group tend to have larger values?"*) than the t-test (*"are the means different?"*). If both agree, great; if not, the whales are driving the result.`,words:["right-skewed","Central Limit Theorem","CLT","whale","median","trimmed mean","Mann-Whitney test","rank"],quiz:{q:"A revenue test has 50 users per group and one user spent 200 times the median. The t-test says p = 0.04. Best response?",options:["Ship it, p is below 0.05","Be cautious: check without that user or with a trimmed mean, run Mann-Whitney, and get a bigger sample","Revenue can never be tested"],answer:1,why:"With 50 users and an extreme whale, the CLT hasn't kicked in and one user may be driving the result. Robustness checks and more data are needed before deciding."}},{emoji:"📊",title:"How many users do you need?",explain:{what:"The minimum detectable effect (MDE) is the smallest effect a test is built to reliably detect; sample size per group ≈ 15.7 × variance ÷ MDE² for alpha 0.05 and 80 percent power.",how:"Plug in the baseline rate's variance p × (1 − p) and the MDE d. Because d is squared in the denominator, halving it multiplies the required sample by four.",why:"It tells you before the test whether you can afford to detect the effect you care about, and explains why chasing tiny effects gets expensive fast."},body:`Four quantities are linked: **alpha**, **power**, the **minimum detectable effect** (**MDE**: the smallest effect the test is designed to reliably detect), and the **sample size** per group. **Fix three, and the fourth follows.**

For two proportions with **baseline** rate p (the control's current rate) and absolute MDE d, a standard approximation:

\`\`\`text
n per group = 2 × (z_alpha + z_power)^2 × p × (1 − p) ÷ d^2
\`\`\`

With alpha 0.05 (two-sided), z_alpha = 1.96; with 80 percent power, z_power = 0.84:

\`\`\`text
(1.96 + 0.84)^2 = 2.8 × 2.8 = 7.84,   and 2 × 7.84 ≈ 15.7
\`\`\`

**Baseline 4 percent, detect a lift to 4.4 percent** (d = 0.004):

\`\`\`text
n = 15.7 × 0.04 × 0.96 ÷ 0.004^2
  = 15.7 × 0.0384 ÷ 0.000016
  ≈ 37,680 per group
\`\`\`

**Now detect a lift to 4.2 percent** (d = 0.002, **half** the size):

\`\`\`text
n = 15.7 × 0.0384 ÷ 0.002^2
  = 15.7 × 0.0384 ÷ 0.000004
  ≈ 150,720 per group
\`\`\`

**Halving the MDE quadrupled the sample!** 🤯 Because d is **squared** in the denominator: half of d squared is a quarter, and dividing by a quarter multiplies by four.

| MDE (absolute) | users per group |
|---|---|
| 0.004 | 37,680 |
| 0.002 | 150,720 (×4) |
| 0.001 | about 602,880 (×16) |

The formula also shows **variance** at work: p × (1 − p) is the variance of one user's yes/no outcome. **Sample size scales with variance over the square of the effect.** Metrics with larger variance relative to their mean (like revenue) need far more users than conversion rates.`,words:["minimum detectable effect","MDE","sample size","baseline"],quiz:{q:"A test needs 20,000 users per group to detect a 1-point lift. Roughly how many to detect a 0.5-point lift (same baseline, alpha, power)?",options:["40,000","80,000","10,000"],answer:1,why:"Sample size scales with 1 ÷ effect². Halving the effect multiplies the sample by 2 × 2 = 4: 20,000 × 4 = 80,000 per group."}},{emoji:"💼",title:"The MDE is a business decision",explain:{what:"Setting the minimum detectable effect from what would be worth shipping, and trading it off against alpha, power and sample size.",how:"Agree with the business the smallest lift that justifies the cost, then compute the sample size. Asking for a smaller MDE, more power or a stricter alpha all demand more users and longer tests.",why:"Statistics can't say what effect matters; the business can. Picking the MDE well stops teams running very long tests to detect effects they'd never act on."},body:`So who picks the MDE? Not the statistics. **Choosing the MDE is a business decision.** 🧑‍💼

The question to ask: *"What is the **smallest improvement that would be worth shipping**, given the cost of building and maintaining it?"*

**Example.** The team says a feature needs a **2 percent relative lift** to be worth shipping, but they'd like to "detect 1 percent, to be safe". What happens?

- Halving the MDE (from 2 percent to 1 percent relative) **quadruples** the required sample.
- If the test would take 2 weeks for a 2 percent MDE, it now takes about **8 weeks**. ⏳
- And the extra 6 weeks buy the ability to detect effects **nobody would act on** (a 1 percent lift isn't worth shipping, by the team's own rule).

**The trade-off in one table.** Fix any three, the fourth follows:

| Want... | Costs... |
|---|---|
| a smaller MDE | many more users (×4 for half the MDE) |
| higher power (say 90%) | more users |
| a stricter alpha (say 0.01) | more users |
| fewer users | a bigger MDE, lower power, or looser alpha |

Sample size grows with the metric's **variance** too: a noisy metric (revenue) needs more users than a steady one (conversion) for the same MDE.

**What to say in an interview:**
> *"Sample size scales with variance over the square of the effect, so halving the MDE needs four times the users. There's a trade-off between alpha, power, MDE and sample size. I'd set the MDE from what's worth shipping, here 2 percent, rather than detect effects we wouldn't act on."*

Traffic is a budget. 💰 Spend it on effects that would change a decision.`,quiz:{q:"A test with a 2 percent relative MDE needs 3 weeks. The team wants a 1 percent MDE instead. About how long now?",options:["6 weeks","3 weeks","12 weeks"],answer:2,why:"Halving the MDE quadruples the sample, so with the same daily traffic the test takes about 4 × 3 = 12 weeks."}},{emoji:"🎯",title:"Significant is not the same as important",explain:{what:"Practical significance is whether an effect is big enough to matter for the business; statistical significance only says it's probably not zero.",how:"Look past the p-value to the effect size and its confidence interval, then translate them into users or money: a tiny significant lift may not be worth it; a wide non-significant interval may hide a big win.",why:"Huge samples make trivial effects significant, and small samples make big effects look insignificant. Decisions need both statements together."},body:`**Statistical significance** says the effect probably isn't zero. **Practical significance** says the effect is **big enough to matter**. They're completely different questions. 🔍

**Huge sample, tiny effect.** 5 million users per group; click-through rate (the share of people who click) moves from **10.0 to 10.1 percent**.

\`\`\`text
z ≈ 5.3,   p < 0.000001     → overwhelmingly significant
95% CI ≈ +0.06 to +0.14 percentage points
\`\`\`

Statistically rock-solid... but is a tenth of a point worth anything? That depends on what a click is worth and what the change cost. Maybe yes, maybe no. The p-value can't tell you.

**Small sample, possibly big effect.** 400 users per group; rates **10 percent and 13 percent**.

\`\`\`text
z ≈ 1.33,   p ≈ 0.18       → not significant
95% CI ≈ −1.4 to +7.4 percentage points
\`\`\`

Not significant, yet the interval stretches up to **+7.4 points**, which would be enormous. This isn't "no effect"; it's "**we don't know yet, and it could be big**". The right move is a bigger test, not a dismissal. 🔁

| | p-value | interval | sensible action |
|---|---|---|---|
| 5M users, 10.0 → 10.1 | tiny | narrow, tiny lift | ask if 0.1 points is worth it |
| 400 users, 10 → 13 | 0.18 | wide, includes big lifts | run a bigger test |

**Always pair** the statistical statement with the practical one: the **effect size**, the **interval**, and **what it means in users or money**. *"The lift is 0.1 points (CI 0.06 to 0.14), roughly 5,000 extra clicks a month."* Now a decision-maker can actually decide.`,words:["practical significance"],quiz:{q:"A test is highly significant (p < 0.0001) with a lift of 0.02 percentage points. What's the key next question?",options:["Is a 0.02-point lift worth the cost of the change?","Is p small enough?","Should we lower alpha?"],answer:0,why:"Significance is settled. Whether such a tiny effect matters for the business is a separate, practical question the p-value can't answer."}},{emoji:"🚧",title:"Traps beginners fall into",body:`The mistakes that trip up analysts again and again:

1. **"p = 0.03 means a 97 percent chance it works."** The p-value assumes the null is true; it's not the probability of the null. Say what it is, and report the interval.
2. **"Not significant means no effect."** It means not enough evidence. Look at the interval and the power: an underpowered test can't tell.
3. **Reporting only a p-value.** It hides the effect size. Lead with the effect and its 95 percent interval.
4. **Ignoring power.** Small tests miss real effects and exaggerate the ones they find. Compute the sample size first.
5. **Using Student's t-test with unequal variances.** Default to Welch's.
6. **Rejecting the t-test because revenue isn't normal.** The CLT covers the mean with a few hundred per group; worry about heavy tails and whales instead.
7. **Peeking and stopping early.** Checking results every day and stopping the moment p dips below 0.05 gives luck many chances to cross the line, which **inflates the false-positive rate** far above 5 percent. Fix the sample size in advance and analyse at the end.
8. **Choosing one-sided after seeing the data.** Decide two-sided versus one-sided before the test.
9. **Mixing up percentage points and relative lift.** "+0.5 points" and "+12 percent" can be the same result; say which.`,words:["peeking"],quiz:{q:"A team checks their test every morning and stops on the first day p < 0.05. What's the problem?",options:["Nothing, they found significance","Repeated checking gives chance many tries to cross 0.05, so the real false-positive rate is far above 5 percent","They should have used Welch's test"],answer:1,why:"Each look is another chance for random noise to dip below 0.05. Stopping at the first dip inflates false wins. Fix the sample size and analyse once at the end."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**"A PM sees p = 0.03 and says there's a 97 percent chance the feature works. Respond."**
> *"The p-value is the chance of seeing a difference this big if the feature did nothing. Three percent is rare enough that we think something is going on, but it isn't the probability the feature works and it doesn't tell us how big the effect is. Here's the estimated lift with a 95 percent interval, and here's whether that range is big enough to matter for the business."*

**"The team wants to detect a 1 percent lift instead of 2 percent. What happens?"**
> *"Sample size scales with variance over the square of the effect, so halving the MDE needs four times the users. It's a trade-off between alpha, power, MDE and sample size, and the MDE should be set by what's worth shipping."*

**"Which test for conversion, which for revenue?"**
> *"Two-proportion z-test, or chi-squared on the 2x2 table, for conversion. Welch's t-test for revenue, justified by the CLT once each group has a few hundred users. With heavy tails, a trimmed mean or Mann-Whitney as a robustness check, and I'd say why."*

**Follow-ups to expect:**
- *"The result isn't significant. Now what?"* Check the interval and the power; if underpowered, recommend a bigger test.
- *"How long should we run it?"* Compute the sample size from baseline, MDE, alpha and power, then divide by daily traffic. Don't stop early.
- *"Would you ship?"* **Make a decision** and say what evidence would change it: *"I'd ship if the interval's lower end is above our cost threshold; otherwise run longer."*

Interviewers reward precise wording, intervals over bare p-values, and a clear recommendation. 💪`,quiz:{q:`Asked "would you ship?" after an inconclusive test, what's the strongest answer?`,options:['"It depends." and stop there','"Yes, always ship new features."',"A clear recommendation (for example, run a larger test) plus what evidence would change your mind"],answer:2,why:'Interviewers want a decision with reasoning and conditions. "It depends" alone sounds evasive; shipping regardless ignores the evidence.'}},{emoji:"🏁",title:"Recap: tests, intervals and power",body:`Look at everything you can now explain:

- ⚖️ The **null hypothesis** says no difference; the **p-value** is how often data this extreme appears **if the null is true**.
- 🚫 A p-value is **not** the probability the null is true (or that the feature works), and it says **nothing about effect size**.
- 🚦 **Alpha** (usually 0.05) is the **Type I** (false alarm) rate; a **Type II** error is missing a real effect; **power** (target 80%) is the chance of catching an effect of a given size.
- 📦 Report the effect with a **95 percent confidence interval**: estimate ± 1.96 SE. If it excludes zero, it's significant at 5 percent; its width shows how big the effect might be.
- 🧪 Worked test: 4.1% vs 4.6%, z = 1.73, p = 0.083, CI −0.07 to +1.07 points: not proven, possibly valuable, underpowered (about 41%).
- 📊 **Sample size** grows with **variance** and with **1 ÷ effect²**: halving the MDE **quadruples** it. The **MDE is a business choice**.
- 🧰 **Conversion**: two-proportion z-test or chi-squared on the 2x2 table. **Revenue**: **Welch's t-test**, valid on skewed data with a few hundred per group thanks to the **CLT**; trimmed means or **Mann-Whitney** for heavy tails.
- 🎯 **Significant is not the same as important**: always state practical significance.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! Which sentence correctly describes p = 0.03?",options:["There's a 3 percent chance the null is true","If there were truly no difference, data at least this extreme would appear about 3 percent of the time","The feature works 97 percent of the time"],answer:1,why:"The p-value is computed assuming the null is true. It measures how surprising the data is under that assumption, not the chance the null (or the feature) is true."}}],glossary:[{term:"hypothesis test",meaning:"A recipe for deciding whether a difference in data is bigger than random noise would easily produce."},{term:"A/B test",meaning:"An experiment that randomly splits users into a control group (A) and a treatment group (B) and compares a metric."},{term:"control",meaning:"The group in an A/B test that sees the current, unchanged version."},{term:"treatment",meaning:"The group in an A/B test that sees the new version being tested."},{term:"population",meaning:"Everyone a decision is about, such as all future users."},{term:"sample",meaning:"The users actually included in a test."},{term:"conversion",meaning:"A user doing the thing you want, such as buying or signing up."},{term:"proportion",meaning:"The share of units with a yes, such as 460 conversions out of 10,000 users = 0.046; also called a rate."},{term:"metric",meaning:"A number you track to measure success, such as conversion rate or revenue per user."},{term:"percentage points",meaning:"The plain difference between two percentages: 4.1% to 4.6% is +0.5 points."},{term:"relative lift",meaning:"A change expressed as a share of the starting value: 0.5 points on 4.1% is about +12%."},{term:"effect size",meaning:"How big a difference is, such as +0.5 percentage points."},{term:"mean",meaning:"The average: add up the values and divide by how many there are."},{term:"variance",meaning:"A measure of spread: the average squared distance of values from the mean. For a yes/no outcome with rate p it is p × (1 − p)."},{term:"standard deviation",meaning:"The square root of the variance; spread in the original units."},{term:"SD",meaning:"Short for standard deviation."},{term:"standard error",meaning:"How much an estimate, such as a rate or a difference, would wobble from sample to sample; it shrinks as samples grow."},{term:"SE",meaning:"Short for standard error."},{term:"normal distribution",meaning:"The symmetric bell curve; about 95 percent of its values lie within 1.96 standard deviations of the centre."},{term:"probability",meaning:"A number from 0 to 1 for how often something happens in the long run."},{term:"hypothesis",meaning:"A precise claim about the population that data can support or contradict."},{term:"null hypothesis",meaning:'The "nothing is going on" claim, such as "the two buttons convert equally".'},{term:"H0",meaning:"Short for the null hypothesis."},{term:"alternative hypothesis",meaning:'What you suspect instead of the null, such as "the rates differ".'},{term:"H1",meaning:"Short for the alternative hypothesis."},{term:"reject the null",meaning:"Conclude the data is too surprising to be explained by the null hypothesis."},{term:"two-sided",meaning:"A test that counts surprising results in both directions (much better or much worse); the default."},{term:"one-sided",meaning:"A test that counts surprising results in only one direction, chosen before seeing the data."},{term:"10 choose k",meaning:"The number of ways to pick which k of 10 items (such as flips) are chosen; 10 choose 9 is 10."},{term:"p-value",meaning:"The probability, assuming the null hypothesis is true, of getting a result at least as extreme as the one observed."},{term:"significance level",meaning:"The cut-off chosen before a test, usually 0.05; a p-value below it means rejecting the null."},{term:"alpha",meaning:"Another name for the significance level; also the false-alarm rate you accept."},{term:"statistically significant",meaning:"Describes a result whose p-value fell below alpha, so the null is rejected."},{term:"PM",meaning:"Product manager: the person who decides what a product team builds and why."},{term:"Type I error",meaning:"Rejecting a null that is true: a false alarm. Its probability is alpha."},{term:"Type II error",meaning:"Failing to reject a null that is false: missing a real effect. Its probability is beta."},{term:"beta",meaning:"The probability of a Type II error, missing a real effect of a given size."},{term:"power",meaning:"1 − beta: the probability of detecting an effect of a given size if it really exists; 80 percent is the usual target."},{term:"underpowered",meaning:"Describes a test with too few users to reliably detect the effect it is looking for."},{term:"pooled rate",meaning:"The single shared rate from combining both groups, used when assuming the null is true."},{term:"sqrt",meaning:"Short for square root: the number that, multiplied by itself, gives the original."},{term:"test statistic",meaning:"One number measuring how far the data is from what the null predicts, in standard-error units."},{term:"z-score",meaning:"A test statistic for normal-based tests: the difference divided by its standard error."},{term:"two-sample z-test for proportions",meaning:"The test that compares two rates by dividing their difference by its standard error."},{term:"confidence interval",meaning:"A range of plausible values for the true effect, built by a method that captures the truth a stated share of the time, such as 95 percent."},{term:"CI",meaning:"Short for confidence interval."},{term:"unpooled",meaning:"Using each group's own rate, rather than a shared one, when computing the standard error for an interval."},{term:"Python",meaning:"A popular programming language for writing instructions a computer follows."},{term:"cumulative probability",meaning:"The share of a distribution lying below a given value; for the normal curve, cdf(0) is 0.5."},{term:"chi-squared test",meaning:"A test of whether a table of counts differs from what you'd expect if group and outcome were unrelated; for a 2x2 table it matches the z-test."},{term:"t-test",meaning:"A hypothesis test comparing means, relying on the sample mean being roughly normal."},{term:"Welch's t-test",meaning:"A t-test comparing two means that does not assume the groups have equal variances; the safe default."},{term:"Student's t-test",meaning:"The classic t-test, which assumes the two groups have equal variances."},{term:"paired t-test",meaning:"A t-test on each person's before-minus-after difference, used when the same users are measured twice."},{term:"right-skewed",meaning:"Having a long tail of large values, such as revenue where a few users spend a lot."},{term:"Central Limit Theorem",meaning:"The result that a sample mean is approximately normally distributed for large samples, whatever the data's shape."},{term:"CLT",meaning:"Short for Central Limit Theorem."},{term:"whale",meaning:"A customer who spends enormously more than everyone else."},{term:"median",meaning:"The middle value once values are sorted."},{term:"trimmed mean",meaning:"A mean computed after dropping or capping a small share of the most extreme values, such as the top 1 percent."},{term:"Mann-Whitney test",meaning:"A test that compares the ranks of values in two groups, so extreme values cannot dominate."},{term:"rank",meaning:"A value's position in sorted order: smallest is rank 1, next is rank 2, and so on."},{term:"minimum detectable effect",meaning:"The smallest effect a test is designed to reliably detect."},{term:"MDE",meaning:"Short for minimum detectable effect."},{term:"sample size",meaning:"How many users (or other units) are in each group of a test."},{term:"baseline",meaning:"The control group's current rate or value, before any change."},{term:"practical significance",meaning:"Whether an effect is big enough to matter for the business, as opposed to merely not being zero."},{term:"peeking",meaning:"Checking a test's results repeatedly and stopping as soon as it looks significant, which inflates false positives."}]};export{e as default};
