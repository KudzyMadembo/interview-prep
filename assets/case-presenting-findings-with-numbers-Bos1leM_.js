const e={id:"case-presenting-findings-with-numbers",unitId:"case-studies-storytelling",order:3,title:"Presenting findings and telling the story with numbers",summary:"Analysis nobody acts on is wasted, and whether people act depends on how you tell it. This lesson covers the inverted pyramid (answer first, then evidence, then caveats), action-title headlines that state findings with numbers, choosing and decluttering the one chart per point, and saying numbers with a baseline, a comparison and a translation into users or dollars. A full five-minute presentation is worked slide by slide, including how to handle hard questions.",keyPoints:["Open with the one-sentence answer; people remember the conclusion and whether they trust you, and if you cannot write that sentence you are not done analysing.","Use the inverted pyramid: answer, two or three supporting findings, then detail and caveats, so headline-only readers can leave early and challengers know where the evidence is.","Slide headlines are action titles that state findings with numbers, such as basic-plan month-two churn doubled from 6 to 12 percent; the headlines alone should tell the story and each chart proves its headline.","Use a line chart for change over time and bars for categories, colour the one story series and grey the rest, and remove gridlines, extra legend entries, meaningless decimals and dual axes.","Say each number with its baseline, a comparison that shows it is unusual, and its meaning in users or dollars, with absolutes beside percentages.","Keep what the data shows, what you infer and what you recommend separate, and put specific caveats before the recommendation."],body:"",resources:[{title:"Storytelling with Data: blog and free resources",url:"https://www.storytellingwithdata.com/blog",type:"article",free:!0},{title:"Lenny's Newsletter: communicating with data and stakeholders",url:"https://www.lennysnewsletter.com/",type:"article",free:!0},{title:"From Data to Viz: choosing the right chart",url:"https://www.data-to-viz.com/",type:"tool",free:!0},{title:"matplotlib: annotations and styling guide",url:"https://matplotlib.org/stable/users/explain/text/annotations.html",type:"article",free:!0}],video:{youtubeId:"8EMW7io4rSI",title:"Storytelling with Data | Cole Nussbaumer Knaflic | Talks at Google",channel:"Talks at Google"},check:[{q:"Rewrite 'Churn analysis' as a slide headline and explain what makes the new version an action title.",rubric:["State the finding with a number, e.g. basic-plan month-two churn doubled from 6 to 12 percent","A reader of headlines alone should get the whole story","The chart beneath exists to prove the claim","Headlines state findings, not topics"]},{q:"Why do you open with the answer instead of narrating your process, and what structure follows the opening sentence?",rubric:["People remember the conclusion and whether they trust you","Inverted pyramid: answer, two or three supporting findings, then detail and caveats","Those who need only the headline can leave early; challengers know where the evidence is","If you cannot write the one-sentence answer you are not done analysing"]},{q:"You need to show that churn is concentrated in one segment over time. Which chart do you choose, what do you remove, and how do you say the number aloud?",rubric:["Line chart for change over time with the one segment coloured and others muted, or a bar chart for categories","Remove gridlines, extra legend entries, meaningless decimals and dual axes","Say the change, the baseline, the comparison and what it means in users or dollars","Separate what the data shows from inference and recommendation"]}],bites:[{emoji:"🎤",title:"You found the answer. Now make them hear it",body:`You've cracked the analysis. Now you have fifteen minutes in front of a hiring panel, or a product director, and they'll walk away remembering just **two things**:

1. **What you concluded.**
2. **Whether they trusted you.** 🤝

Both depend less on the analysis than on **how you tell it**.

Lots of strong analysts lose final rounds because they present like a **diary**: 📔
> *"First I opened the data, then I cleaned it, then I made a chart of..."*

By the time they reach the conclusion, the audience has stopped listening, or the meeting has run out of time. ⌛

Now think of a **news article**. 📰 The headline tells you what happened. The first paragraph gives the key facts. The details come later, for whoever keeps reading. Journalists call this the **inverted pyramid**: the most important thing first, supporting detail after. A busy reader can stop at *any* point and still know the main story.

Presenting analysis works best the same way. In this lesson you'll learn to:
- open with the **answer**, then the evidence, then the limits;
- write slide titles that state a **finding** (a specific, evidence-backed statement) with a number;
- choose and clean up **one chart per point**;
- say numbers so they actually land;
- keep what the data **shows** apart from what you **believe**;
- handle the hard questions calmly.

The audience is usually a **stakeholder**: the person who'll act on your findings. Everything here is about making their decision easy. 🎯 It works for take-home debriefs, final-round presentations, and your first weeks in the job.`,words:["stakeholder","finding","inverted pyramid"],quiz:{q:"According to this lesson, what two things will your audience remember?",options:["Your chart colours and your slide count","What you concluded and whether they trusted you","Every step you took and how long it took"],answer:1,why:"People walk away with the conclusion and a judgement of whether to trust you. That's why the structure of the talk matters as much as the analysis itself."}},{emoji:"🥇",title:"Answer first, and why it works",explain:{what:"Answer first means opening with the one-sentence conclusion, before any evidence or description of your steps.",how:"Say the answer, its size and a comparison, plus your recommendation, in the first fifteen seconds; then show the supporting evidence; keep your steps for later.",why:"People remember the conclusion and whether they trust you; headline-only listeners can leave early; challengers know exactly where the evidence is."},body:`**Open with the conclusion in one sentence.** Then give the two or three findings that support it. Then the detail, the limits, and what you propose next.

Why this order beats the diary:

| reason | what happens |
|---|---|
| **People remember the conclusion and whether they trust you** | if the conclusion comes last, it fights tiredness and a ticking clock, and often loses ⏰ |
| **Headline-only listeners can leave early** | a busy director gets what they need in thirty seconds, then can go |
| **Challengers know where the evidence is** | you've said what you claim *before* showing why, so anyone who wants to push back knows exactly which slide to attack |

That last one sounds scary, but it's good for you. A clear claim invites a focused question, and a focused question is easy to answer. A vague talk invites vague doubt, which is impossible to answer. 🛡️

Compare the openings:

**Bad (diary):**
> *"I started by opening the data and found some missing values, then I looked at retention by cohort..."*

**Good (answer first):**
> *"Churn rose because basic-plan customers in their second month are now leaving at twice January's rate; every other segment is unchanged. I recommend testing an onboarding nudge for that group. Here's the evidence."*

(**Churn** is the share of customers who cancel in a period: 6 percent monthly churn means 6 of every 100 customers cancel that month. A **segment** is a subgroup, like "basic-plan customers in their second month".)

In two sentences the good opening gives the answer, the size of the change, a comparison, and a recommendation. The panel now knows what to test you on. 🎯

And your steps? They aren't wasted, they just move to the back, ready if someone asks.`,words:["churn","segment","conclusion"],quiz:{q:"Why does putting the answer first help someone who wants to challenge you?",options:["It doesn't; it gives them less to challenge","It hides the evidence so they can't argue","They know what you're claiming before the evidence, so they know exactly where to look and push"],answer:2,why:"Stating the claim first tells a challenger which evidence matters. That turns vague doubt into a focused question, which is much easier to answer well."}},{emoji:"✍️",title:"The one-sentence test",explain:{what:"The one-sentence test: write your answer in a single sentence before building any slide.",how:"Include what happened with a number, where or why (a segment or cause), and a comparison showing it's unusual; if you can't, return to the data.",why:"It checks both the talk and the analysis: if you cannot write the sentence, you're still exploring and the presentation will wander."},body:`Here's a practical test, and it's surprisingly powerful:

**Write the one-sentence answer before you build any slide.**

If you *can't* write it, you're not done analysing. You're still **exploring** (looking around the data to see what's there), and the presentation will wander, because you don't yet know where it's going. 🧭

Try it on a few drafts:

| draft sentence | verdict |
|---|---|
| "I looked at churn across lots of segments." | ❌ that's what you *did*, not what you *found* |
| "Churn is complicated and has many drivers." | ❌ no claim, no number |
| "Churn rose 2 points." | 🟡 a fact, but *why*? and so what? |
| "Churn rose because basic month-two customers now leave at 12 percent, double January's 6 percent; everyone else is flat." | ✅ a cause, a number, a comparison |

The winning sentence has three ingredients:
1. **What happened**, with a number.
2. **Where or why**, narrowed to a segment or a cause.
3. **A comparison** that shows it's unusual.

Notice the test does double duty. 🔁 It checks your *presentation* (do I have an opening?) and your *analysis* (do I actually know the answer?). If writing the sentence feels impossible, that's a signal to go back to the data, not to start making slides and hope a story appears.

A good habit: put the sentence on a sticky note above your screen while you build the deck. Every slide must support that sentence, or it goes in the back. 📝`,words:["exploring"],quiz:{q:"You try to write your one-sentence answer and can't. What does that tell you?",options:["You should make more slides to find the story","You're not done analysing; go back to the data before building the presentation","You should open with your steps instead"],answer:1,why:"If you can't state the conclusion, you're still exploring. More slides won't fix that; finishing the analysis will."}},{emoji:"🔻",title:"The inverted pyramid, layer by layer",explain:{what:"The inverted pyramid: answer first, then two or three supporting findings, then detail and caveats, then an appendix.",how:"Build a short deck: an opening sentence, three evidence slides each stating a finding, caveats and recommendation, and backup slides at the end.",why:"Anyone can stop at any layer and still have the most important information, and a short, ordered deck signals you know what matters."},body:`After the opening sentence, the rest of the talk follows the **inverted pyramid**: widest, most important part on top, narrowing to detail at the bottom.

\`\`\`text
  _____________________________________________
  \\  1. THE ANSWER (one sentence)             /
   \\  2. Two or three supporting findings   /
    \\  3. Detail, limits, next steps       /
     \\  4. Appendix (backup slides)       /
      \\__________________________________/
\`\`\`

Layer by layer:

1. **The answer.** One sentence: what happened, where or why, compared with what.
2. **Two or three supporting findings.** Each is a slide whose title states a finding: *"the rise is only in basic month two"*, *"it didn't happen last year"*, *"it began right after the pricing page change"*. Not seven findings: two or three. More than that and the audience loses track. 🧵
3. **Detail, caveats and next steps.** A **caveat** is a specific limit on what the data can tell you, such as *"June data only runs to the 25th"*. Then your recommendation.
4. **Appendix.** **Backup slides** after the main deck: extra tables you show only if someone asks. Your step-by-step description of the analysis lives here too.

Why it works: anyone can stop listening at any layer and still have the most important information. 🛑 The director who leaves after layer 1 has the answer. The analyst who stays for layer 4 can check your working.

A short deck for a final round looks like this:
- opening sentence,
- three evidence slides,
- caveats and recommendation,
- then the appendix.

That's it. Short decks feel confident. Long decks feel like you couldn't decide what mattered. 💪`,words:["caveat","appendix","backup slide","supporting finding"],quiz:{q:"Where should the description of your analysis steps go?",options:["In the opening, so people see the work","In the appendix, ready if someone asks","Spread across every slide"],answer:1,why:"Your steps support trust but aren't the story. Put them in the appendix with backup tables, so the main talk stays answer, findings, caveats, recommendation."}},{emoji:"📰",title:"Action titles: headlines that state findings",explain:{what:"An action title is a slide title that states a finding with a number, rather than naming a topic.",how:"Replace 'Churn analysis' with the claim, such as 'basic-plan month-two churn doubled from 6 to 12 percent', and make sure the chart below proves it.",why:"Readers of headlines alone then get the whole story, the chart has a clear job, and slides with no claim are exposed and cut."},body:`Every slide gets an **action title**: a title that states a **finding with a number**, instead of naming a **topic**.

| topic title (weak) | action title (strong) |
|---|---|
| Churn analysis | Basic-plan month-two churn doubled from 6 to 12 percent since January |
| Churn by segment | All other segments are within half a point of January |
| Seasonality check | Last year, basic month-two churn stayed near 6 percent all spring |

Read only the right-hand column. 👀 You get the *whole story*: something doubled, only in one place, and it isn't the usual pattern. Now read only the left column: you learn nothing except that slides exist.

That's **the headline test**: *a reader who sees only the headlines should get the entire argument.* Many people will only skim your titles, especially when the deck is emailed round afterwards. 📧

The rules:
- **Headlines state findings, not topics.** "Churn by segment" is a filing label. "All other segments are within half a point" is a claim.
- **Put a number in it.** "Doubled from 6 to 12 percent" beats "rose a lot".
- **The chart beneath exists to prove the claim.** The title says *what*; the chart is the *evidence*. If the chart doesn't prove the title, change one of them.

Bonus: action titles keep *you* honest. 🧐 If you can't write a claim for a slide, that slide probably has no point, so cut it or move it to the appendix.

Teams shaped by **consulting** (firms that advise other companies) expect this style. Everyone else is quietly relieved by it.`,words:["action title","topic title","headline test","consulting"],quiz:{q:"Which is an action title?",options:["Basic-plan month-two churn doubled from 6 to 12 percent since January","Churn analysis","Churn by segment"],answer:0,why:"It states a finding with numbers and a comparison. The other two are topic titles: they name what the slide is about but claim nothing, so headline-only readers learn nothing."}},{emoji:"📊",title:"Pick the chart that fits the comparison",explain:{what:"Matching the chart to the comparison: line for time, bar for categories, scatter for two measures, table for exact values.",how:"Name the comparison first ('churn over time, one segment'), pick the matching chart, and avoid pies with more than three slices and dual-axis charts.",why:"The right chart makes the comparison instant; pies hide differences, and dual axes can make any two lines look related, which damages trust."},body:`One chart per point, and the chart type should match the **comparison** you're making:

| comparison | chart | example |
|---|---|---|
| change **over time** | **line chart** 📈 | monthly churn, January to June |
| comparing **categories** | **bar chart** 📊 | sign-ups by plan, or sales by region |
| relationship between **two measures** | **scatter plot** (one dot per item, placed by its two values) | price against number sold |
| when **exact values** matter | **table** | a backup slide of churn by segment |

So, to show that churn is **concentrated in one segment over time**, pick a **line chart**, with the one segment that tells the story in colour and the others muted. (If instead you were comparing segments at a single moment, a **bar chart** with the story segment highlighted would do the job.)

Two charts to avoid:

🥧 **Pie charts with more than three slices.** People are bad at comparing angles. Is that slice 22 percent or 27? Nobody can tell. Bars make the same comparison instantly.

🎭 **Dual-axis charts.** A **dual axis** chart has two different vertical scales, one on the left and one on the right, for two lines. An **axis** is the ruler along the side or bottom of a chart. Because you can stretch each scale however you like, you can make almost *any* two lines look related. Audiences know this, so dual axes damage trust even when you're being honest.

A handy rule: if you can't say in one sentence what comparison the chart makes, you've probably picked the wrong chart, or put too much on it. 🎯`,words:["line chart","bar chart","scatter plot","pie chart","dual axis","axis"],quiz:{q:"You want to show that churn rose over six months in one segment only. Which chart?",options:["A pie chart of churn by segment","A dual-axis chart with churn and revenue","A line chart with that segment coloured and the others in grey"],answer:2,why:"Change over time calls for a line chart, and colouring only the story segment directs the eye. Pies can't show time, and dual axes can make anything look related."}},{emoji:"🧹",title:"Declutter: subtract until it's an argument",explain:{what:"Decluttering: removing gridlines, extra legend entries, meaningless decimals and dual axes, then colouring only the story series.",how:"Delete what carries no information, colour one series and grey the rest, label lines directly, and add axis units, the source and the date range.",why:"Clutter hides the point; a single coloured series and direct labels make the chart readable in three seconds, even when forwarded without you."},body:`Once you've picked the chart, **subtract**. Most default charts carry extra ink that hides the point.

Remove:
- **Gridlines** you don't need (the faint lines across the background).
- **Legend** entries that aren't the point. A **legend** is the key explaining which colour is which. Often you can just label the line directly instead.
- **Decimals that add nothing.** 12.1437 percent is 12 percent. Extra decimals pretend to a precision you can't defend.
- **Dual axes.** Always.

Then direct attention:
- 🎨 **Colour the one series that is the story, and make everything else grey.** A **series** is one set of values plotted together, like one segment's churn line. Rainbow charts make every line shout equally, so nothing is heard.
- 🏷️ **Label the axes with units** ("Monthly churn (%)").
- 📝 **Add the source and date range**, so the chart still makes sense when someone forwards it by email without you there to explain.

Before and after:

| before | after |
|---|---|
| 4 lines in 4 bright colours | 1 red line, 3 light grey |
| legend box in the corner | "12%" written at the end of the red line; "Other segments" by the grey ones |
| gridlines every 0.5 | none |
| y-axis 2.0000 to 12.0000 | 0 to 14, labelled "Monthly churn (%)" |
| title "Churn by segment" | the action title, with the numbers |

The test: glance at it for three seconds. 👁️ Do you know what it's saying? If yes, it's an argument. If no, keep subtracting.`,words:["gridline","legend","series","decimal"],quiz:{q:"Which change makes a churn chart clearer?",options:["Giving each of the four segments its own bright colour","Showing churn to four decimal places","Colouring only the story segment and making the others grey"],answer:2,why:"One coloured series tells the eye exactly where to look. Rainbow colours make every line compete, and extra decimals add clutter without information."}},{emoji:"🐍",title:"The chart in code, part 1: data and lines",explain:{what:"The first half of a matplotlib script that draws the churn line chart with one red story line and three grey lines.",how:"Store months in a list and each segment's values in a dictionary, create a figure, then loop over segments, drawing the story one red and thick and the rest light grey.",why:"It turns the 'colour one series, grey the rest' rule into two lines of code, so the chart directs the eye automatically."},body:`Here's that decluttered chart in **matplotlib**, the most common **library** (a ready-made toolkit of code) for drawing charts in **Python**, a programming language that reads almost like English.

\`\`\`python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
churn = {
    "Basic, month 2":  [6.0, 6.4, 7.6, 9.1, 10.8, 12.1],
    "Basic, month 3+": [3.0, 3.1, 2.9, 3.0, 3.1, 3.0],
    "Plus, month 2":   [4.0, 4.1, 3.9, 4.0, 4.2, 4.1],
    "Plus, month 3+":  [2.0, 2.1, 2.0, 1.9, 2.0, 2.1],
}

fig, ax = plt.subplots(figsize=(8, 4.5))
for name, values in churn.items():
    if name == "Basic, month 2":
        ax.plot(months, values, color="tab:red", linewidth=2.5)
        ax.annotate(f"{values[-1]:.0f}%", xy=(len(months) - 1, values[-1]),
                    xytext=(6, 0), textcoords="offset points", color="tab:red")
    else:
        ax.plot(months, values, color="lightgrey", linewidth=1.5)

ax.annotate("Other segments", xy=(len(months) - 1, 4.1),
            xytext=(6, 0), textcoords="offset points", color="grey")
ax.set_title("Basic-plan month-two churn doubled from 6% to 12% since January; other segments flat")
ax.set_ylabel("Monthly churn (%)")
ax.set_xlabel("2024. Source: billing system; excludes enterprise accounts")
ax.set_ylim(0, 14)
ax.spines[["top", "right"]].set_visible(False)
fig.savefig("churn.png", dpi=150, bbox_inches="tight")
\`\`\`

First half, block by block:

- \`import matplotlib.pyplot as plt\` brings in the drawing toolkit under the short name \`plt\`.
- \`months\` is a **list**: values in order, inside square brackets.
- \`churn\` is a **dictionary**: *name: value* pairs in curly brackets. Each segment's name is paired with its six monthly churn percentages, in month order.
- \`plt.subplots(figsize=(8, 4.5))\` creates a **figure** (\`fig\`, the whole image) and one plotting area (\`ax\`), 8 by 4.5 inches.
- The **for loop** repeats its indented lines once per segment, with \`name\` set to the segment's name and \`values\` to its six numbers.
- \`if name == "Basic, month 2":\` checks whether this is the story segment. If yes, \`ax.plot(...)\` draws it in strong red (\`"tab:red"\`), thicker (\`linewidth=2.5\`). If not (\`else:\`), it's drawn in \`"lightgrey"\`, thinner.

That one \`if\`/\`else\` choice is the whole design idea in code: **one colour for the story, grey for everything else.** 🎨 The eye goes straight to the red line.

Running the script saves the chart as an image file called \`churn.png\`.

Next card: the labels, title and finishing touches.`,words:["matplotlib","library","Python","list","dictionary","figure","for loop"],quiz:{q:"In the code, what decides whether a segment's line is red or grey?",options:['The `if name == "Basic, month 2":` check inside the loop',"The order of the months","The `figsize` setting"],answer:0,why:"Inside the loop, the `if` sends the story segment to a thick red line and the `else` sends every other segment to a thin light grey one."}},{emoji:"🏷️",title:"The chart in code, part 2: labels and finishing",explain:{what:"The finishing touches: direct labels instead of a legend, an action title, axis units, source, a zero-based axis and no extra borders.",how:"Use annotate to write '12%' and 'Other segments' at the line ends, set the title to the finding, label units and source, set the y-limits from 0, and hide the top and right spines.",why:"Direct labels and a claim-stating title make the chart readable alone, and a zero-based axis shows the size of the change honestly."},body:'Second half of the same script:\n\n```python\nax.annotate(f"{values[-1]:.0f}%", xy=(len(months) - 1, values[-1]),\n            xytext=(6, 0), textcoords="offset points", color="tab:red")\n...\nax.annotate("Other segments", xy=(len(months) - 1, 4.1),\n            xytext=(6, 0), textcoords="offset points", color="grey")\nax.set_title("Basic-plan month-two churn doubled from 6% to 12% since January; other segments flat")\nax.set_ylabel("Monthly churn (%)")\nax.set_xlabel("2024. Source: billing system; excludes enterprise accounts")\nax.set_ylim(0, 14)\nax.spines[["top", "right"]].set_visible(False)\nfig.savefig("churn.png", dpi=150, bbox_inches="tight")\n```\n\n- `ax.annotate(...)` writes an **annotation** (a text label placed on the chart). The text is an **f-string**: `values[-1]` is the last value (12.1), and `:.0f` rounds it to no decimals, giving `12%`. `xy` is the point being labelled: `len(months) - 1` is 5, the last month\'s position (matplotlib places text categories at 0, 1, 2...). `xytext=(6, 0)` with `"offset points"` nudges the label 6 points right so it doesn\'t sit on the line.\n- The second annotation labels the grey lines "Other segments". That **replaces the legend**. ✂️\n- `set_title` is the **action title**: the finding, with numbers.\n- `set_ylabel` gives the unit; `set_xlabel` carries the year, the source and an important exclusion, so the chart **stands alone**.\n- `set_ylim(0, 14)` starts the axis at **zero**, so the doubling looks as big as it really is: honest. Starting at 5 would exaggerate it.\n- `ax.spines[...]` hides the top and right border lines (**spines**), which carry no information.\n- `fig.savefig(...)` saves the image; `bbox_inches="tight"` trims empty margins.\n\nNo legend, no gridlines, no decimals on the label. ✨ Thirty seconds of annotation turns a chart into an argument.',words:["annotation","f-string","spine"],quiz:{q:"Why does the code set the y-axis to start at 0?",options:["To show the doubling honestly; starting higher would exaggerate it","Because matplotlib requires it","To make room for the legend"],answer:0,why:"With the axis at zero, 6 to 12 looks like a doubling, which it is. Starting at, say, 5 would make the rise look several times bigger than it really is."}},{emoji:"🔢",title:"Say numbers so they land",explain:{what:"Saying a number with four companions: the change, its baseline, a comparison that shows it's unusual, and its meaning in users or dollars.",how:"Build the sentence: '12 percent, up from 6 in January, while every other segment is flat; that's about 600 extra customers a month.'",why:"A bare number can't be judged; the baseline shows direction, the comparison shows it's special, and the translation connects it to decisions."},body:`A number on its own is noise. 🔇 *"Twelve percent."* Is that good? Bad? Normal?

Give every important number **four companions**:

| # | companion | example |
|---|---|---|
| 1 | **the change** | "month-two churn on basic is 12 percent" |
| 2 | **the baseline** | "up from 6 percent in January" |
| 3 | **a comparison that shows it's unusual** | "while every other segment is flat, and last spring it stayed near 6" |
| 4 | **the translation** into what the audience cares about: **users or dollars** | "about 600 extra customers lost every month" |

A **baseline** is the value you compare against, such as January's churn or the same month last year.

Why each one matters:
- Without the **baseline**, nobody knows if 12 percent is up or down.
- Without the **comparison**, it might just be normal: maybe everything rose, or it happens every spring. The comparison proves it's *special*. 🔍
- Without the **translation**, it's abstract. Directors decide in customers and money, not percentage points. 💵

Put together, out loud:

> *"Month-two churn on basic is 12 percent, up from 6 percent in January, while every other segment is flat. That's about 600 extra customers lost every month, which adds up to roughly 72,000 dollars a month in recurring revenue within a year."*

One sentence, all four companions. Next card: where the 600 and the 72,000 come from. 🧮`,words:["baseline","translation"],quiz:{q:'"Cart abandonment is 70 percent." Which companion is missing if you add only "up from 62 percent last quarter"?',options:["The baseline","A comparison showing it's unusual, and the translation into users or dollars","Nothing, that's complete"],answer:1,why:"'Up from 62 percent' gives the baseline. You still need a comparison (say, the industry's typical 68 percent) and a translation (extra carts lost and their value) for the number to land."}},{emoji:"🧮",title:"The translation, worked out",explain:{what:"Translating a churn rise into customers and dollars, plus rules for rounding, units and absolutes.",how:"Multiply the extra churn (6 percentage points) by customers reaching month two (10,000) to get 600 a month, times 12 months, times 10 dollars, giving 72,000 dollars a month within a year.",why:"Customers and dollars are what decision-makers act on, and absolutes beside percentages keep small segments from looking bigger than they are."},body:`Let's earn those numbers. Suppose about **10,000 basic customers reach their second month each month**, paying **10 dollars a month**:

\`\`\`text
extra churn            = 12% - 6% = 6 percentage points
extra lost per month   = 10,000 x 0.06 = 600 customers
after a year           = 600 x 12 = 7,200 fewer customers
recurring revenue lost = 7,200 x 10 dollars = 72,000 dollars a month, about 860,000 a year
\`\`\`

A few words:
- **Percentage points**: the plain difference between two percentages. 12 percent minus 6 percent is **6 percentage points**. (As a *percent change*, it's a 100 percent rise, a doubling. Say which you mean!)
- **Recurring revenue**: money that arrives regularly, like monthly subscription payments.
- The losses **compound** (build on each other): each month's 600 lost customers stop paying *every* month after, so after a year 7,200 people are missing, each worth 10 dollars a month. (72,000 × 12 = 864,000, so "about 860,000 a year".)

I checked it in Python:

\`\`\`python
extra = 10_000 * (0.12 - 0.06)
print(round(extra), round(extra) * 12, round(extra) * 12 * 10)
\`\`\`
\`\`\`text
600 7200 72000
\`\`\`

Three more rules for numbers:
1. **Round to the precision you can defend.** "About 600" not "600.0". 🎯
2. **Keep one unit throughout.** Don't switch between monthly and yearly mid-sentence without saying so.
3. **Put absolute numbers beside percentages.** An **absolute number** is a raw count, like 600 customers. A "50 percent jump" in a segment of 40 people is 20 people, probably *not* the story. Absolutes stop a tiny segment from being mistaken for a big deal.`,words:["percentage point","recurring revenue","compound","absolute number"],quiz:{q:"A segment's churn jumped 50 percent, from 4 to 6 customers out of 100. Why add the absolute number?",options:["Because percentages are always wrong","It's only 2 extra customers, so the absolute shows a big-sounding percentage is a tiny effect","To make the slide longer"],answer:1,why:"Absolutes beside percentages stop a small segment's dramatic percentage from being mistaken for the main story. Two customers rarely justify a decision."}},{emoji:"🧩",title:"Shows, infer, recommend: keep them apart",explain:{what:"Separating what the data shows (facts), what you infer (explanations, with a confidence level) and what you recommend (actions).",how:"Say the labels aloud: 'the data shows...', 'I infer, with moderate confidence...', 'I recommend...'; move a believed cause from fact to inference.",why:"Stating an inference as fact, once caught, makes stakeholders discount everything else; labels keep your facts standing when a guess is challenged."},body:`Three kinds of statement, kept **separate** and **labelled out loud**:

| label | what it is | example |
|---|---|---|
| 📋 **"The data shows..."** | facts you can point to in a table | "The churn rise is confined to basic month-two customers, starting in February." |
| 💭 **"I infer..."** | the explanation you believe, with a **confidence level** | "With moderate confidence, the January pricing page redesign pushed price-sensitive customers onto basic who were never a good fit." |
| 👉 **"I recommend..."** | the action | "An onboarding experiment for new basic customers, and a review of the pricing page." |

An **inference** is an explanation you believe based on evidence but haven't proven. A **confidence level** is how sure you are: low, moderate or high, said out loud.

Why separate them? **Credibility** (how much people believe you). Picture this: you state an inference as fact, *"The redesign caused this."* A stakeholder knows of another change that week and catches you. Now they wonder what *else* you overstated, and they start discounting everything. 📉 One speculative claim stated as fact can sink a whole presentation.

Labelling protects you. If someone challenges "I infer", you calmly agree it's an inference and say what would test it. Your "data shows" facts stay standing. 🏛️

Practise on this muddled claim: *"Users who watched the tutorial convert 3x better, so the tutorial works and we should make it mandatory."*
- **Data shows:** tutorial watchers convert at three times the rate of non-watchers.
- **I infer (low confidence):** the tutorial *may* help, but motivated users are also likelier to watch it, so much of the gap could be motivation.
- **I recommend:** an **experiment**, showing the tutorial invitation to a random half of new users and comparing conversion, before making it mandatory.

(**Conversion** is the share of users who take the desired step, like buying.)`,words:["inference","confidence level","credibility","experiment","conversion"],quiz:{q:"Which sentence is an inference, not something the data shows?",options:['"The churn rise is confined to basic month-two customers."','"The rise started in February."',`"The pricing page redesign pulled in customers who weren't a good fit."`],answer:2,why:"The first two can be pointed to in a table. The redesign explanation is believed from timing and plan mix but not proven, so label it 'I infer' with a confidence level."}},{emoji:"⚠️",title:"Caveats without undermining yourself",explain:{what:"Caveats are one or two specific sentences about the data's limits, placed after the evidence and before the recommendation.",how:"Name exactly what's missing (enterprise accounts; June to the 25th), skip generic doubts, optionally add a confidence-builder, then finish with the recommendation.",why:"Specific limits build trust while a long list sounds like hedging, and the recommendation should be what the room remembers."},body:`Every analysis has limits. Say them, but **briefly** and **specifically**.

**Good caveat** (one or two specific sentences):
> *"This excludes enterprise accounts, which are billed separately, and June data runs to the 25th."*

**Bad caveat** (the nervous list):
> *"Of course the data might have errors, and there could be other factors, and I didn't have much time, and things moving together doesn't prove one caused the other, and..."* 😬

Listing every possible flaw sounds like **hedging**: protecting yourself with vague doubts instead of committing to a view. It makes the audience trust the whole analysis *less*, even though you meant to sound careful.

What makes a caveat good:
- **Specific**: it names *what* is missing (enterprise accounts, the last five days of June).
- **Relevant**: it could plausibly change the conclusion, or someone would ask about it.
- **Short**: one or two sentences.

You can even pair a caveat with a **confidence-builder**: *"Cancellations in the payment processor match ours within 1 percent, so I'm confident it isn't a recording problem."* That turns a limit into a reason to trust you. 💪

**Where do caveats go?** After the evidence and **before the recommendation**:

\`\`\`text
answer -> evidence -> caveats -> RECOMMENDATION   (last thing heard)
\`\`\`

Why that spot? The last thing people hear is what sticks. 🧠 End on caveats and the room leaves thinking "lots of problems". End on the recommendation and they leave thinking "here's what we do".`,words:["hedging","confidence-builder"],quiz:{q:"Where should caveats go in your presentation?",options:["At the very end, after the recommendation","After the evidence and before the recommendation, so the recommendation is the last thing heard","Nowhere; caveats weaken the talk"],answer:1,why:"Specific caveats build trust, but the last thing heard sticks. Placing them before the recommendation lets the talk end on the action."}},{emoji:"🙋",title:"Handling the hard questions",explain:{what:"Preparing backup answers for 'is it seasonal?', 'is it a data issue?' and 'why not just do X?', and responding well when you don't know or someone disagrees.",how:"Keep last year's numbers, a second data source and the alternative's arithmetic in the appendix; if you can't answer, say what you'd check and when; if challenged, separate fact from inference and ask what evidence would change their view.",why:"Prepared answers turn hard questions into strong moments, and calm separation of fact from inference keeps your credibility under pressure."},body:`Prepare for the **three hardest questions**, each with a backup table in your appendix:

| question | what you show |
|---|---|
| **"Is it seasonal?"** | the same months last year. **Seasonality** means regular patterns tied to the time of year, like more cancellations after holidays. If last spring stayed near 6 percent, it isn't seasonal. 📅 |
| **"Is it a data issue?"** | the same number from a second source, such as cancellations recorded by the **payment processor** (the company that handles card payments). If both agree, it's real. |
| **"Why not just lower the price?"** | the arithmetic 👇 |

The price question, worked out. Suppose there are **50,000 basic subscribers**, and someone suggests a 2-dollar price cut:

\`\`\`text
cost of the price cut = 50,000 x 2 dollars = 100,000 dollars a month, starting immediately
cost of the churn     = about 72,000 dollars a month, and only after a full year
\`\`\`

The "easy fix" costs *more* than the problem, from day one. 💸 Having that sum ready turns a tricky question into a strong moment.

**When you can't answer:** don't bluff. Say what you'd check and how long it would take:
> *"I haven't split it by device. That's about an hour's work; I can send it tomorrow."*

**When someone disagrees with your inference:** separate fact from inference again, calmly:
> *"What the data shows is that only basic month-two moved. The redesign is my inference. What evidence would change your view?"*

That last question is gold. 🥇 It turns a standoff into a joint search for evidence, and shows you care more about being right than about winning.`,words:["seasonality","payment processor","subscriber"],quiz:{q:"With 50,000 basic subscribers, what does a 2-dollar monthly price cut cost?",options:["20,000 dollars a month","72,000 dollars a month","100,000 dollars a month"],answer:2,why:"50,000 × 2 = 100,000 dollars a month, starting immediately. That's more than the roughly 72,000 a month the churn costs after a full year, so the cut is the more expensive option."}},{emoji:"🎬",title:"Worked presentation, part 1: the opening and slide 1",explain:{what:"The opening of a worked five-minute churn presentation and its first evidence slide.",how:"Say the one-sentence answer with numbers, comparison and recommendation before any slide, then show slide 1: an action title over a line chart with one red story line.",why:"It shows answer-first and action titles working together: the panel knows the claim in 15 seconds, and slide 1 alone proves the main finding."},body:`A **take-home** (an analysis task you complete at home and then present) asked: *"Our subscription churn rose this year. What's happening and what should we do?"* Here's a five-minute presentation, with commentary. 🎬

**Opening (said before any slide):**
> *"Churn rose because basic-plan customers in their second month are leaving at twice January's rate, 12 percent versus 6; every other segment is flat. I recommend an onboarding experiment for new basic customers. Three slides of evidence, then caveats."*

(**Onboarding** is the first steps a new customer goes through, like a welcome tour.)

👉 *Commentary:* answer ✅, size ✅ (12 versus 6), comparison ✅ (every other segment flat), recommendation ✅, and a map of what's coming ✅, in about **15 seconds**. The **panel** (the group of interviewers) now knows exactly what to test you on.

**Slide 1 headline:**
> *"Basic-plan month-two churn doubled from 6% to 12% since January; other segments flat."*

**Chart:** the line chart from the code: one red line climbing from 6 to 12, three grey lines lying flat, "12%" labelled at the end of the red line.

👉 *Commentary:*
- A **line chart**, because it's change over time.
- **One red line, three grey**, because only one series is the story.
- The **title is the claim**; the chart proves it.

Notice the headline alone already delivers the first supporting finding. If the director stepped out after this slide, they'd have the answer *and* the key evidence. 🚪`,words:["take-home","onboarding","panel"],quiz:{q:"What does the 15-second opening include?",options:["Only the topic: 'Today I'll talk about churn'","The answer, its size, a comparison, the recommendation, and a map of what's coming","A description of how the data was cleaned"],answer:1,why:"In about 15 seconds the opening gives the conclusion (12 versus 6 in one segment), shows it's unusual, recommends an action, and says three evidence slides follow."}},{emoji:"📑",title:"Part 2: slides 2 and 3, and an inference",explain:{what:"Slides 2 and 3 of the worked presentation: ruling out seasonality, then the evidence behind the inference.",how:"Slide 2 compares this year with last year in a two-line chart; slide 3 uses a bar chart of sign-ups by plan, and the speaker labels timing and plan mix as data and the redesign cause as an inference with moderate confidence.",why:"Pre-empting the seasonal question and labelling the inference build trust, and the three headlines alone tell the whole story."},body:`**Slide 2 headline:**
> *"Last year, basic month-two churn stayed between 5.8% and 6.2% from January to June."*

**Chart:** two lines, this year in red, last year in grey.

👉 *Commentary:* this **pre-empts** (answers before it's asked) the question *"is it seasonal?"*. The headline answers it; the chart proves it. One of your three hardest questions is dealt with before anyone raises a hand. ✋

**Slide 3 headline:**
> *"The rise began the month after the January pricing page redesign, which moved 30% more sign-ups onto basic."*

**Chart:** a **bar chart** of new sign-ups by plan, December versus February.

👉 *Commentary:* a bar chart, because it compares categories (plans) at two moments. This slide is the evidence for the **inference**, and the speaker labels it carefully:

> *"The data shows the timing and the shift in **plan mix**; I infer, with moderate confidence, that the redesign pulled in customers who weren't a fit for basic."*

(**Plan mix** is how new customers split across the plans: what share chose basic versus plus.)

Look at what the speaker did *not* say: *"The redesign caused the churn."* 🙅 That would be stating an inference as fact. Instead:
- **Shows:** timing (rise began the month after) and plan mix (30 percent more sign-ups on basic).
- **Infers:** a cause, with a stated **confidence level** (moderate).

Now read the three headlines in a row:
1. Basic month-two churn doubled; others flat.
2. It didn't happen last year.
3. It began right after a redesign that shifted sign-ups to basic.

That's the whole argument, from titles alone. ✅ The headline test passes.`,words:["pre-empt","plan mix"],quiz:{q:"Why is slide 2 (last year's churn) in the main deck?",options:["It pre-empts 'is it seasonal?' by showing last year stayed near 6 percent","To fill time","It shows the price cut's cost"],answer:0,why:"Seasonality is one of the hardest questions. Showing last spring stayed between 5.8 and 6.2 percent answers it before it's asked."}},{emoji:"🏁",title:"Part 3: caveats, the close, and a tough question",explain:{what:"The close of the worked presentation: specific caveats, a money-backed recommendation, and an answer to a tough panel question.",how:"Give two specific caveats plus a confidence-builder, then the translation (600 customers, 72,000 dollars) followed by a four-week experiment; answer challenges with data, honest doubt and the test.",why:"Ending on a test-based recommendation with the stakes fresh is persuasive, and answering challenges by separating data from doubt keeps trust."},body:`**Caveats:**
> *"Enterprise accounts are excluded because they're billed separately, and June runs to the 25th. Cancellations in the payment processor match ours within 1 percent, so I'm confident it isn't a recording problem."*

👉 *Commentary:* two **specific** caveats and one confidence-builder, in under 20 seconds. No nervous list.

**Recommendation (last thing heard):**
> *"About 600 extra customers a month are leaving, roughly 72,000 dollars a month in recurring revenue within a year. I recommend a four-week experiment: half of new basic customers get a second-week onboarding sequence showing the features they use most, and we measure month-two churn. In parallel, the growth team should review whether the pricing page is steering people to the wrong plan."*

👉 *Commentary:* the **translation into money comes right before the ask**, so the stakes are fresh when the decision is requested. 💵 And the recommendation is a **test**, not an all-in bet.

**A question from the panel:** *"Couldn't this just be a bad month for the economy?"*

**Answer:**
> *"If it were economy-wide, I'd expect all segments to rise, and they're flat; only basic month-two moved, starting right after the redesign. I can't rule out that basic customers are more sensitive to economic conditions, so the experiment is the cleaner test."*

👉 *Commentary:* a model answer. It:
1. uses **what the data shows** (only one segment moved) to answer,
2. **admits the remaining doubt** honestly,
3. **points to the test** that would settle it. 🧪

Calm, honest, and still standing behind the recommendation. That's what panels are looking for.`,quiz:{q:"Why does the money translation (72,000 dollars a month) come right before the recommendation?",options:["So the stakes are fresh in the audience's mind when you ask for a decision","Because money must always come last","To hide it from people who left early"],answer:0,why:"Placing the cost immediately before the ask connects the problem's size to the action, so the recommendation feels worth doing."}},{emoji:"🏋️",title:"Practice: rewrite and translate",explain:{what:"Two practice drills: turning a topic title into an action title, and saying a number with all four companions.",how:"State the finding with its number and comparison in the headline; for the number, give the change, baseline, industry comparison and the extra carts and dollars.",why:"Practising on fresh examples makes the patterns automatic, so you'll produce them under interview pressure."},body:`Two quick drills. Try each before reading the answer. 💪

**Drill 1.** Rewrite *"Regional sales overview"* as an action title. You know: the North region's sales fell 18 percent **quarter over quarter** (compared with the previous three months), while other regions grew 2 to 4 percent.

**Answer:**
> *"North region sales fell 18% quarter over quarter while every other region grew 2-4%."*

It states the finding, the number and the comparison, so a headline-only reader gets the point. The chart beneath, a bar chart of change by region with North highlighted, proves it. 📊

**Drill 2.** Say this so it lands: *"Cart abandonment is 70 percent."* **Cart abandonment** is the share of online shopping carts left without buying. You know: last quarter it was 62 percent; similar sites average about 68 percent; there are 100,000 carts a month; the average cart is worth 40 dollars.

**Answer:**
> *"Cart abandonment is 70 percent, up from 62 percent last quarter and now above the industry's typical 68 percent. On 100,000 carts a month, that's 8,000 more abandoned carts than last quarter, roughly 320,000 dollars of cart value a month."*

The arithmetic:

\`\`\`text
extra abandonment = 70% - 62% = 8 percentage points
extra carts       = 100,000 x 0.08 = 8,000 carts a month
cart value        = 8,000 x 40 dollars = 320,000 dollars a month
\`\`\`

Check the companions: change (70) ✅, baseline (62) ✅, comparison (industry 68) ✅, translation (8,000 carts, 320,000 dollars) ✅.

One honest note worth adding if asked: not all that cart value would have become revenue, since some shoppers would never have bought anyway. 🛒`,words:["quarter over quarter","cart abandonment"],quiz:{q:"Cart abandonment rose from 62 to 70 percent on 100,000 carts a month, worth 40 dollars each. How much extra cart value is abandoned monthly?",options:["32,000 dollars","320,000 dollars","2,800,000 dollars"],answer:1,why:"8 percentage points × 100,000 carts = 8,000 extra carts; 8,000 × 40 dollars = 320,000 dollars a month. 2.8 million would be all abandoned carts, not the extra ones."}},{emoji:"🪤",title:"Common mistakes, and their fixes",body:`Each of these is common. Here's why it happens and how to avoid it:

1. **Narrating your steps.** 📔 *Why:* you lived the analysis in order, so you tell it in order. *Fix:* lead with the answer; put the step-by-step in the appendix.
2. **Topic titles.** *"Churn by segment"* says nothing. *Fix:* state the finding with a number.
3. **Too many charts.** *Why:* every chart felt like hard work. *Fix:* one chart per point, each proving its headline. The rest go to backup slides.
4. **Rainbow charts.** 🌈 Every line shouts, so none is heard. *Fix:* colour only the story series; grey the rest.
5. **Clutter.** Gridlines, unneeded legends, four decimal places, dual axes. *Fix:* subtract until the point is visible in three seconds.
6. **Percentages without absolutes.** A "50 percent jump" that's 2 customers. *Fix:* always add users or dollars.
7. **Stating inference as fact.** *Why:* it sounds more confident. *Problem:* once caught, everything else is discounted. *Fix:* label "the data shows", "I infer", "I recommend".
8. **Ending on caveats.** 😬 The room leaves remembering problems. *Fix:* caveats go before the recommendation, so the action is the last thing heard.
9. **No one-sentence answer.** *Why:* you started making slides before finishing the analysis. *Fix:* write the sentence first; if you can't, keep analysing.`,quiz:{q:"A presenter ends their talk with a list of six data limitations. What's the fix?",options:["Add more limitations to be thorough","Cut to one or two specific caveats and place them before the recommendation","Remove all caveats"],answer:1,why:"A long list sounds like hedging and leaves the room remembering problems. Keep caveats specific, place them before the recommendation, and end on the action."}},{emoji:"🎙️",title:"How this plays out in the interview",body:`**The format.** In the **final round** (the last interview stage), Amazon, Google and large analytics teams (including Fortune 500 companies) often give you a dataset and a day or two, then about **20 minutes to present** and **20 for questions**. ⏱️

**Preparation:**
- **Rehearse the first sentence until it's automatic.** Nerves peak in the first minute; a memorised opening carries you through. 🎯
- **Keep the deck short:** answer, three evidence slides, caveats and recommendation, then an appendix with backup tables for the hard questions.
- **Pre-build the hard answers:** last year's numbers (seasonal?), a second source (data issue?), and the arithmetic for the obvious alternative (why not just do X?).

**What the panel is really testing:**
1. Do you know the difference between **what you showed and what you believe**?
2. Can you take a challenge **without collapsing or digging in**? Neither *"oh, you're right, ignore my analysis"* nor *"no, I'm definitely right"*. The middle path: separate fact from inference, admit doubt, point to a test. 🧘

**Expected questions:** *"Is it seasonal?"*, *"Is it a data problem?"*, *"Why not just do X?"*, *"How confident are you?"* For the last one, give your confidence level and the evidence behind it: *"Moderate: the timing and plan mix fit, but I haven't ruled out economic sensitivity, which is why I suggest an experiment."*

**In behavioural rounds** (questions about your past experience), use the same shape for past analyses:
1. the **decision at stake**,
2. the **one finding that mattered**,
3. the **number that made it land**,
4. **what happened** as a result. 🏆`,words:["final round","behavioural round"],quiz:{q:"A panellist strongly disagrees with your inferred cause. What's the best response?",options:["Drop your conclusion immediately","Insist you're right and repeat the claim","Separate what the data shows from your inference, admit the doubt, and point to the test that would settle it"],answer:2,why:"Panels test whether you can take a challenge without collapsing or digging in. Separating fact from inference and proposing a test shows exactly that balance."}},{emoji:"🏁",title:"Recap: tell it so they act",body:`You've got the full toolkit:

- 🥇 **Open with the answer.** People remember the conclusion and whether they trust you. **If you can't write the one-sentence answer, you're not done analysing.**
- 🔻 **Inverted pyramid:** answer → two or three supporting findings → detail and caveats → appendix. Headline-only listeners can leave early; challengers know where the evidence is.
- 📰 **Action titles:** findings with numbers (*"basic-plan month-two churn doubled from 6 to 12 percent"*), not topics. The headlines alone tell the story; **each chart proves its headline**.
- 📊 **Right chart:** line for change over time, bars for categories. **Colour one series, grey the rest.** Remove gridlines, extra legend entries, meaningless decimals and dual axes.
- 🔢 **Say numbers with companions:** the change, the **baseline**, a **comparison** showing it's unusual, and the **translation into users or dollars** (600 customers a month, about 72,000 dollars a month within a year). Absolutes beside percentages.
- 🧩 **Separate** what the data **shows**, what you **infer** (with a confidence level) and what you **recommend**.
- ⚠️ **Caveats:** specific, short, and **before the recommendation**, so the action is the last thing heard.

Next up: the **✅ Check**. You'll rewrite a topic title, explain the answer-first structure, and choose and narrate a chart. Make it land! 🎉`,quiz:{q:'Last one! "Churn analysis" becomes which action title?',options:["Churn analysis: overview","Basic-plan month-two churn doubled from 6 to 12 percent","Some thoughts on churn"],answer:1,why:"An action title states the finding with a number, so headline-only readers get the story and the chart beneath has a claim to prove."}}],glossary:[{term:"stakeholder",meaning:"The person who will act on your findings, such as a product director."},{term:"finding",meaning:"A specific, evidence-backed statement, such as 'month-two churn on the basic plan doubled'."},{term:"inverted pyramid",meaning:"A structure that puts the conclusion first, then supporting findings, then detail and caveats."},{term:"churn",meaning:"The share of customers who cancel in a period; 6 percent monthly churn means 6 in every 100 cancel that month."},{term:"segment",meaning:"A subgroup of customers, such as basic-plan customers in their second month."},{term:"conclusion",meaning:"The answer your analysis reached, stated in one sentence."},{term:"exploring",meaning:"Looking around the data to see what's there, before you know the answer."},{term:"caveat",meaning:"A specific limit on what the data can tell you, such as 'June data runs to the 25th'."},{term:"appendix",meaning:"The section after the main deck holding extra tables and detail, shown only if asked."},{term:"backup slide",meaning:"An extra slide in the appendix with a table you can show if someone asks."},{term:"supporting finding",meaning:"One of the two or three findings that back up your main answer, each with its own slide."},{term:"action title",meaning:"A slide title that states a finding with a number, rather than naming a topic."},{term:"topic title",meaning:"A slide title that only names a subject, like 'Churn analysis', and claims nothing."},{term:"headline test",meaning:"Check that someone reading only the slide titles gets the entire argument."},{term:"consulting",meaning:"Firms that advise other companies on business problems, known for answer-first slides."},{term:"line chart",meaning:"A chart of points joined by lines, best for showing change over time."},{term:"bar chart",meaning:"A chart of bars whose lengths compare categories, such as regions or plans."},{term:"scatter plot",meaning:"A chart with one dot per item, placed by two measures, to show how they relate."},{term:"pie chart",meaning:"A circle cut into slices showing shares of a whole; hard to read beyond three slices."},{term:"dual axis",meaning:"A chart with two different vertical scales, left and right; it can make any two lines look related."},{term:"axis",meaning:"The ruler along the side or bottom of a chart showing the scale of values."},{term:"gridline",meaning:"A faint line across a chart's background marking values on the axis."},{term:"legend",meaning:"The key on a chart explaining which colour or line is which."},{term:"series",meaning:"One set of values plotted together, such as one segment's monthly churn."},{term:"decimal",meaning:"Digits after the decimal point; 12.1437 has four."},{term:"matplotlib",meaning:"The most common Python library for drawing charts."},{term:"library",meaning:"A ready-made toolkit of code you can bring into your own program."},{term:"Python",meaning:"A popular programming language that reads almost like English."},{term:"list",meaning:'An ordered collection of values in square brackets, like ["Jan", "Feb"].'},{term:"dictionary",meaning:"A set of name: value pairs in curly brackets, pairing each segment with its numbers."},{term:"figure",meaning:"In matplotlib, the whole image that one or more charts are drawn on."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item in a collection."},{term:"annotation",meaning:"A text label placed directly on a chart, such as '12%' at the end of a line."},{term:"f-string",meaning:"Python text with an f before the quotes, where {} holes are filled with formatted values."},{term:"spine",meaning:"In matplotlib, one of the border lines around the plotting area."},{term:"baseline",meaning:"The value you compare against, such as January's churn or the same month last year."},{term:"translation",meaning:"Restating a percentage in what the audience cares about: users or dollars."},{term:"percentage point",meaning:"The plain difference between two percentages: 12 percent minus 6 percent is 6 percentage points."},{term:"recurring revenue",meaning:"Money that arrives regularly, such as monthly subscription payments."},{term:"compound",meaning:"To build on itself over time, as each month's lost customers keep adding to the total."},{term:"absolute number",meaning:"A raw count, such as 600 customers, as opposed to a percentage."},{term:"inference",meaning:"An explanation you believe based on evidence but have not proven."},{term:"confidence level",meaning:"How sure you are of an inference, said out loud as low, moderate or high."},{term:"credibility",meaning:"How much people believe what you tell them."},{term:"experiment",meaning:"A test where a random group gets a change and another doesn't, so you can measure its real effect."},{term:"conversion",meaning:"The share of users who take a desired step, such as buying or signing up."},{term:"hedging",meaning:"Protecting yourself with vague doubts instead of committing to a view."},{term:"confidence-builder",meaning:"A quick check that rules out a worry, such as a second source matching within 1 percent."},{term:"seasonality",meaning:"Regular patterns tied to the time of year, such as more cancellations after holidays."},{term:"payment processor",meaning:"The company that handles card payments for a business, and keeps its own records."},{term:"subscriber",meaning:"A customer who pays regularly, such as monthly, to keep using a product."},{term:"take-home",meaning:"An interview task you complete at home over a day or two, then present."},{term:"onboarding",meaning:"The first steps a new customer goes through, such as a welcome tour or emails."},{term:"panel",meaning:"The group of interviewers in a final-round presentation."},{term:"pre-empt",meaning:"To answer a question before anyone asks it."},{term:"plan mix",meaning:"How new customers split across plans, such as the share choosing basic versus plus."},{term:"quarter over quarter",meaning:"Compared with the previous three-month period."},{term:"cart abandonment",meaning:"The share of online shopping carts left without a purchase."},{term:"final round",meaning:"The last interview stage, often a presentation of your analysis to a panel."},{term:"behavioural round",meaning:"An interview stage with questions about your past experience and how you acted."}]};export{e as default};
