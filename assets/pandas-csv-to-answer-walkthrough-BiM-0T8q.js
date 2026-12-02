const e={id:"pandas-csv-to-answer-walkthrough",unitId:"pandas",order:3,title:"A worked analysis: from CSV to answer",summary:"A pandas take-home or live exercise is graded on process as much as code: inspect, clean, define the metric, reproduce the headline, decompose it, sanity check and present. This lesson walks a question (why did weekly active sellers fall 8 percent?) through all seven steps on a small listings table shown before and after each operation, then shows what the same steps reveal at full size. It finishes with the four-part closing paragraph you would give a stakeholder.",keyPoints:["Inspect before you compute: shape, dtypes, head, null counts, duplicate keys, date range and rows per day.",'Parse dates with errors="coerce" and count the failures, and check for a partial last day or week, which looks exactly like a drop.',"Write the metric definition in words and code and confirm it matches the dashboard; reproducing the headline proves you are explaining the right number.","Decompose by country, category and seller tenure: a concentrated drop points to a specific cause, a uniform drop to a global or data issue.","Sanity check that segment changes reconcile to the total, that other segments are stable, and that one entity looks right by hand.","Close with the actionable finding, the evidence with numbers and a baseline, the caveats, and a proposed next step."],body:"",resources:[{title:"pandas: 10 minutes to pandas",url:"https://pandas.pydata.org/docs/user_guide/10min.html",type:"article",free:!0},{title:"pandas user guide: Time series and date functionality",url:"https://pandas.pydata.org/docs/user_guide/timeseries.html",type:"article",free:!0},{title:"Kaggle Learn: Pandas (free micro-course with exercises)",url:"https://www.kaggle.com/learn/pandas",type:"course",free:!0},{title:"StrataScratch: data analysis projects and questions",url:"https://www.stratascratch.com/",type:"practice",free:!0}],video:{youtubeId:"Liv6eeb1VfE",title:"Exploratory Data Analysis in Pandas | Python Pandas Tutorials",channel:"Alex The Analyst"},check:[{q:"Weekly active sellers fell 8 percent. Before computing anything, what do you inspect in the CSV and what could make the drop an artefact?",rubric:["Shape, dtypes, head, null counts, duplicate keys and date range","Check whether the last day or week is partial, which looks like a drop","Parse dates with errors='coerce' and count failures","Confirm the metric definition matches the dashboard before reproducing it"]},{q:"You reproduce the headline number. Explain why you decompose it by segment next and what pattern tells you where the change lives.",rubric:["Reproducing the headline proves your definition matches before you explain anything","Cut by country, category and seller tenure to see whether the drop is concentrated or uniform","A concentrated drop points to a specific cause; a uniform drop points to a global or data issue","Sanity check that segment totals reconcile to the headline"]},{q:"Write the closing paragraph you would give a stakeholder, and explain what each sentence must contain.",rubric:["First sentence: the actionable finding","Then the evidence with numbers and the comparison baseline","Then the caveats such as partial data or definition assumptions","A proposed next step or check"]}],bites:[{emoji:"🕵️",title:"The case of the vanishing sellers",body:`Here's a classic **take-home exercise** (a task you do on your own and hand in) or live interview task:

> *"Weekly active sellers dropped 8 percent last week. Here is \`listings.csv\`. What happened?"*

**Weekly active sellers**, roughly, means "how many sellers were busy on the site that week". You have thirty minutes. Many candidates immediately start drawing charts and slicing the data, spot something dramatic, and tell a story. Then the interviewer asks: *"Did you check whether last week's data was complete?"* ...and the story collapses. 💥

Think of a **mechanic** with a car that "lost power". A good one doesn't start by replacing the engine. They check the obvious things first (is there fuel? is the gauge itself broken?), then **confirm the symptom** by driving it, then narrow down **where** the problem lives, and only then explain the cause and suggest a repair.

Data analysis works the same way, and interviewers grade **the order of your steps** as much as your code. The seven steps:

1. Read the file and **inspect** it.
2. **Clean** it on purpose, counting every change.
3. **Define** the number precisely.
4. **Reproduce** the **headline number** (the number everyone is worried about): recompute it yourself from the raw data and get the same answer.
5. **Decompose** it: split the change into pieces to find where it lives.
6. **Sanity check** your work: quick common-sense tests that catch silly mistakes.
7. **Present** a conclusion someone can act on.

We'll walk all seven on a tiny 14-row file you can check by hand, then see the same steps on the real million-row file, and finish with the exact paragraph you'd say to your manager. 🔧`,words:["take-home exercise","weekly active sellers","headline number","reproduce","decompose","sanity check"],quiz:{q:"In the mechanic story, what does a good mechanic do BEFORE explaining the cause?",options:["Replaces the engine to be safe","Checks the obvious things, confirms the symptom, and narrows down where it lives","Asks the owner what they think is wrong and agrees"],answer:1,why:"Check the cheap, obvious causes, confirm the problem yourself, then locate it. Data analysis follows the same order: inspect, reproduce, decompose, then explain."}},{emoji:"🐍",title:"Your tools: Python, pandas, DataFrames",explain:{what:"pandas is a Python library for tables. Its table is called a DataFrame: named columns, rows, and an index of row labels.",how:"You bring it in with `import pandas as pd`, store a table in a variable such as `df`, and call its methods with a dot, like `df.head()`.",why:"Every one of the seven steps is a few pandas methods on a DataFrame, so these words are the alphabet for reading the rest of the lesson."},body:'**Code** is a set of instructions for a computer, written in a **programming language**. We\'ll use **Python**, which reads almost like English. The computer runs the lines top to bottom.\n\nPython borrows extra powers from **libraries**: bundles of ready-made code someone else wrote and shared. The one for tables is **pandas**:\n\n```python\nimport pandas as pd\n```\n\n`import` means *"bring in this library"*, and `as pd` gives pandas the short nickname `pd`. From now on, `pd.read_csv` means *"the read_csv tool inside pandas"*.\n\npandas\' table is called a **DataFrame**. Like one sheet of a spreadsheet, it has:\n- **columns**: vertical strips with a name, like `country`;\n- **rows**: horizontal lines, one per record (here, one per listing);\n- an **index**: labels down the left side, 0, 1, 2... by default. Python counts from 0, so the first row is label 0. Index labels stick to their rows even after you remove other rows.\n\nOne column on its own is a **Series**. If our table is stored under the name `df`, then `df["country"]` is the country Series.\n\nThree more words you\'ll see on every line:\n- A **variable** is a name holding a value, like a labelled jar: `df = ...` puts the table in a jar called `df` (short for "data frame", the usual nickname).\n- A **method** is a tool that belongs to a thing and is used after a dot, with round brackets: `df.head()` means *"df\'s head tool"*.\n- `print(...)` shows a result on the screen. Anything after `#` is a **comment**: a note for humans that the computer ignores.\n\nThat\'s the whole toolkit. Each of the seven steps is just a few of these tools in a sensible order.',words:["code","programming language","Python","library","import","pandas","DataFrame","column","row","index","Series","variable","method","print","comment"],quiz:{q:"A DataFrame has rows labelled 0, 1, 2, 3. You remove row 1. What labels are left?",options:["0, 1, 2","0, 2, 3","1, 2, 3"],answer:1,why:"Index labels stick to their rows, so removing label 1 leaves 0, 2 and 3. They don't renumber themselves; that's why the cleaned table later has a gap in its labels."}},{emoji:"📄",title:"Meet the file: a CSV of 14 listings",explain:{what:"A CSV (comma-separated values) is a plain text file holding a table: one line per row, commas between columns, column names on the first line.",how:"pandas reads it line by line into a DataFrame. Empty cells become NaN, and every value starts life as text, dates included.",why:"CSV is how most take-home data arrives. Knowing it's just text explains the first cleaning jobs: missing cells and dates that must be converted before you can group by week."},body:`A **CSV** ("comma-separated values") is a plain text file holding a table. Each line is a row, and commas separate the columns. The first line holds the column names. Open one in a text editor and it looks like this:

\`\`\`text
listing_id,seller_id,country,created_at
L1,s1,DE,2024-03-04 09:10
L6,s6,,2024-03-09 12:00
\`\`\`

Notice L6: two commas in a row means an empty cell. pandas will turn it into **NaN** ("not a number"), its marker for a missing value. Also notice: *everything* in a CSV is text, even the dates. Keep that in mind.

Each row is one **listing**: an item a **seller** has put up for sale, like an ad on a marketplace. \`DE\` is Germany and \`FR\` is France. Here's our miniature file (the real one has a million rows, but the steps are identical):

| index | listing_id | seller_id | country | created_at |
|---|---|---|---|---|
| 0 | L1 | s1 | DE | 2024-03-04 09:10 |
| 1 | L2 | s2 | DE | 2024-03-05 11:00 |
| 2 | L3 | s3 | DE | 2024-03-07 14:30 |
| 3 | L4 | s4 | FR | 2024-03-06 10:00 |
| 4 | L5 | s5 | FR | 2024-03-08 16:45 |
| 5 | L6 | s6 | NaN | 2024-03-09 12:00 |
| 6 | L7 | s1 | DE | 2024-03-11 08:30 |
| 7 | L8 | s2 | DE | 2024-03-12 13:15 |
| 8 | L9 | s4 | FR | 2024-03-13 09:00 |
| 9 | L10 | s5 | FR | 2024-03-15 18:20 |
| 10 | L11 | s6 | NaN | 2024-03-16 10:05 |
| 11 | L11 | s6 | NaN | 2024-03-16 10:05 |
| 12 | L12 | s7 | FR | 2024-02-30 10:00 |
| 13 | L13 | s4 | FR | 2024-03-17 11:00 |

**Week 1** runs Monday 4 March to Sunday 10 March 2024; **week 2** is Monday 11 to Sunday 17 March.

Three traps are hidden in here. Can you spot them before the next card? 🔎 (Hint: a blank, a twin, and a date that never happened.)`,words:["CSV","NaN","listing","seller"],quiz:{q:"Look at rows 10 and 11. What's odd about them?",options:["They are identical in every column: the same listing appears twice","They have different sellers","Their dates are in the future"],answer:0,why:"Both are L11, seller s6, no country, 16 March 10:05. Same listing twice usually means it was recorded twice by mistake, and it could double-count if you summed listings."}},{emoji:"🔍",title:"Step 1a: shape, dtypes and head",explain:{what:"The first inspection: how big the table is (shape), what type each column holds (dtypes), and what the first rows look like (head).",how:"`df.shape` gives (rows, columns), `df.dtypes` lists each column's type such as `int64` or `object`, and `df.head()` prints the first five rows.",why:"A wrong size, a date stored as text, or a column holding the wrong thing will poison every number you compute later. Thirty seconds of looking prevents that."},body:'Rule one: **look before you calculate.** 👀\n\n```python\ndf = pd.read_csv("listings.csv")\nprint(df.shape)\nprint(df.dtypes)\nprint(df.head())\n```\n\nLine by line:\n- `pd.read_csv("listings.csv")` reads the file into a DataFrame and stores it in `df`. Empty cells become NaN.\n- `df.shape` gives (rows, columns): here `(14, 4)`. Is that roughly the size you expected? A file that\'s half the size you were promised is a finding.\n- `df.dtypes` lists each column\'s **dtype** (data type): what kind of value it holds. The common ones:\n\n| dtype | means | example |\n|---|---|---|\n| `int64` | whole numbers | 3 |\n| `float64` | decimals | 2.5 |\n| `object` | text | "DE" |\n| `datetime64` | real dates and times | 2024-03-04 09:10 |\n\n  Here **all four columns are `object`** (text), including `created_at`. That matters: you can\'t ask text "which week are you in?". It must be **parsed**, meaning converted from text into a proper type, first.\n- `df.head()` shows the first five rows: a quick eyeball check that each column holds what its name promises (are the "dates" really dates? are the countries two-letter codes?).\n\nSay what you see out loud, as you go: *"14 rows, 4 columns, `created_at` is text so I\'ll parse it."* Interviewers love hearing you notice things before you compute.',words:["read_csv","shape","dtype","parse","head"],quiz:{q:"`df.dtypes` shows `created_at` as `object`. What does that tell you?",options:["The column is broken and must be deleted","The dates are full of errors","The dates are stored as text and need parsing before you can group by week"],answer:2,why:"`object` means text. Nothing is necessarily wrong yet; you just can't do date maths (like assigning weeks) until you convert it with `pd.to_datetime`."}},{emoji:"🕳️",title:"Step 1b: missing cells and duplicate keys",explain:{what:"Null counts tell you how many cells are missing per column; a duplicate key is an id that should appear once but appears on several rows.",how:"`df.isna().sum()` counts missing cells per column. `is_unique` checks a key column for repeats, and `duplicated(keep=False)` shows every copy so you can compare them.",why:"Missing values and duplicates silently change counts and sums. Finding them now, before computing, means you choose how to handle them instead of discovering them after presenting a wrong number."},body:`Two more inspections before any maths:

\`\`\`python
print(df.isna().sum())
print(df["listing_id"].is_unique)
print(df[df["listing_id"].duplicated(keep=False)])
\`\`\`

- \`df.isna()\` builds a True/False table: True wherever a cell is missing. \`.sum()\` adds them up per column (True counts as 1, False as 0). This gives your **null** counts ("null" is another word for missing): \`country\` has **3** (rows 5, 10, 11); everything else 0.
- \`df["listing_id"].is_unique\` asks: *does every listing id appear exactly once?* It should, because a listing id is a **key**: a value meant to identify exactly one row, like a passport number. Here the answer is \`False\`. 🚩
- \`duplicated(keep=False)\` marks **every** copy of a repeated value as True. Putting that inside \`df[ ... ]\` keeps just those rows, so the last line prints:

| index | listing_id | seller_id | country | created_at |
|---|---|---|---|---|
| 10 | L11 | s6 | NaN | 2024-03-16 10:05 |
| 11 | L11 | s6 | NaN | 2024-03-16 10:05 |

A **duplicate key**: L11 appears twice. Look closely: the two rows match in *every* column. That's an **exact duplicate**, most likely recorded twice by mistake. (If they differed, say two different sellers, you'd have a deeper puzzle about which one is true.)

And while you're looking, check the **date range**: the earliest and latest dates. You'll do that properly once the dates are parsed in Step 2.

Narrate it: *"Country is missing on 3 rows: I'll keep them and label them unknown. L11 is duplicated exactly: I'll drop the copy."*`,words:["null","isna","key","duplicate key","exact duplicate","date range"],quiz:{q:'`df["listing_id"].is_unique` returns `False`. What does that mean?',options:["Some listing id appears on more than one row","Some listing ids are missing","The listing ids are not in order"],answer:0,why:"is_unique checks for repeats. False means at least one id is on two or more rows: a duplicate key. Missing ids would show up in `isna().sum()` instead."}},{emoji:"🧹",title:"Step 2a: drop the twin, parse the dates, count failures",explain:{what:"Cleaning on purpose: remove exact duplicates, convert text dates into real dates, and count every value that failed to convert.",how:'`drop_duplicates()` keeps the first of identical rows. `pd.to_datetime(..., errors="coerce")` turns unparseable text into NaT, and `isna().sum()` counts those failures so you can inspect them.',why:"coerce hides failures by design. Uncounted, they vanish from weekly numbers and can create a fake drop; counted, they become a caveat you can report."},body:`Now clean, **deliberately**, counting every change:

\`\`\`python
df = df.drop_duplicates()
df["created_at"] = pd.to_datetime(df["created_at"], errors="coerce")
print(df["created_at"].isna().sum())
print(df[df["created_at"].isna()])
\`\`\`

- \`drop_duplicates()\` removes rows identical in every column, keeping the first. **14 rows become 13** (label 11 is gone).
- \`pd.to_datetime(...)\` parses text into real dates. \`errors="coerce"\` means: *if a value can't be parsed, turn it into **NaT** ("not a time", pandas' missing-date marker) instead of crashing.*

That's helpful, but it's a trap if you stop there. ⚠️ Rows with NaT silently drop out of every week-based count later, because they belong to no week. So the next two lines **count and show the failures**: 1 row.

| index | listing_id | seller_id | country | created_at |
|---|---|---|---|---|
| 12 | L12 | s7 | FR | NaT |

The original text was \`2024-02-30 10:00\`. February has no 30th! This is a data-entry slip or a **bug** (a mistake in some system's code). You can't guess the real date, so seller s7 will count in neither week.

Write it down as a **caveat**: a warning attached to your answer about what might make it less certain. *"1 listing (seller s7) had an impossible date and is excluded."* One row out of 13 here; at full scale you'd quote the count and percentage.

Why count, rather than just trust \`coerce\`? Imagine 4,000 dates failed, all on the last day, because a system update started writing dates in a new format. Those listings would vanish from last week, and **you'd have created a drop yourself**. Counting failures is how you catch it.`,words:["drop_duplicates","to_datetime",'errors="coerce"',"NaT","bug","caveat"],quiz:{q:'Why must you count the rows that `errors="coerce"` turned into NaT?',options:["Because NaT rows crash the program later","Because NaT rows silently drop out of weekly counts, which can fake or exaggerate a drop","Because pandas requires it"],answer:1,why:"coerce never crashes; that's the point and the danger. NaT rows fall out of every date-based group without a word, so an uncounted batch of failures can manufacture the very drop you're investigating."}},{emoji:"📆",title:"Step 2b: is the last day complete?",explain:{what:"Checking the date range and the number of rows per day, so an incomplete last day or week isn't mistaken for a real drop.",how:"`min()` and `max()` show the first and last dates; `.dt.date.value_counts().sort_index()` counts rows per day in order. A last day far below normal signals a partial extract.",why:"A partial last day looks exactly like a drop: missing 15 hours of one day removes about 9 percent of a week. It's the cheapest artefact to rule out, so rule it out first."},body:`\`\`\`python
print(df["created_at"].min(), df["created_at"].max())
print(df["created_at"].dt.date.value_counts().sort_index())
df["country"] = df["country"].fillna("unknown")
\`\`\`

- \`min()\` and \`max()\` give the **date range**: 4 March 09:10 to 17 March 11:00. Both full weeks are covered. ✓
- \`.dt.date\` takes just the day part of each date. \`value_counts()\` counts how many rows fall on each day, and \`sort_index()\` lists the days in order. This is your **rows per day** check.
- \`fillna("unknown")\` fills the 3 missing countries with the label "unknown", so those rows stay in every total instead of vanishing.

**Why rows per day?** To catch a **partial week**: a last week (or last day) that's missing data because of how the file was produced, not because anything happened.

Files like this are usually an **extract**: a copy pulled out of the company's systems at one moment. Suppose it was pulled at **9 a.m.** on the last day. Let's count what that does at full scale, where a normal day has about 85,000 listings:

\`\`\`text
normal last day:     85,000 rows
pulled at 9 a.m.:    85,000 x 9/24 = about 31,900 rows
missing:             about 53,100 rows
share of a week:     53,100 / (7 x 85,000) = about 9 percent
\`\`\`

Nine percent fewer listings that week, created purely by the clock. 🤯 That's bigger than the 8 percent "drop" we were asked about! A change caused by how data was collected or handled, rather than by real behaviour, is called an **artefact**: like a smudge on a camera lens that looks like a bird in the photo.

Here, 17 March has a normal-looking count, so week 2 is complete. Log your cleaning: *"removed 1 exact duplicate; 1 impossible date (s7); 3 missing countries labelled unknown."*`,words:["value_counts","fillna","partial week","extract","artefact"],quiz:{q:"Normally each day has 1,000 rows. The extract was pulled at noon on the last day. Roughly what share of the week's rows is missing?",options:["About 50 percent","About 1 percent","About 7 percent"],answer:2,why:"Half of one day is missing: 500 rows out of a 7,000-row week, 500 / 7,000 = about 7 percent. Fifty percent is the share of that one day, not of the week."}},{emoji:"📏",title:"Step 3: define the metric in words first",explain:{what:"A metric is a precisely defined number. Here: distinct sellers with at least one listing created in a Monday-to-Sunday week.",how:"Write the definition in one sentence, check every word (who counts, what counts as activity, which week boundaries), then confirm it matches the dashboard before computing.",why:"'Active' can mean listed, logged in or sold, and each gives a different number. Explaining the wrong definition wastes the whole analysis."},body:`A **metric** is a number that measures something, defined precisely enough that two people would compute the same value. Before writing any code, write the definition in a sentence:

> **A weekly active seller is a distinct seller with at least one listing created in that Monday-to-Sunday week.**

Every word is doing work:
- **Active seller**: a seller who *did something* in the period. Here, "did something" means created at least one listing.
- **Distinct**: each seller counts once, however many listings they made. Seller s4 lists twice in week 2 but counts as **one**.
- **Monday-to-Sunday**: the week boundaries. Sunday-to-Saturday weeks would put some listings in a different week.

Then **confirm with the interviewer** that this matches the **dashboard**: the screen of charts and numbers the business watches, where the "minus 8 percent" came from. Why? Because "active" can mean very different things:

| definition of active | seller who only logged in, posted nothing |
|---|---|
| created at least one listing (ours) | not counted |
| logged in at least once | counted |
| sold at least one item | not counted |

Three definitions, three different numbers. If the dashboard counts sellers who *sold* something and you count sellers who *listed* something, you could do a brilliant analysis... of the wrong number. 🙈

Saying *"I'm defining active as at least one listing created in a Monday-to-Sunday week; does that match the dashboard?"* takes ten seconds and shows the interviewer you think like an analyst.`,words:["metric","active seller","distinct","dashboard"],quiz:{q:"Seller s4 created 2 listings in week 2. How many times does s4 count toward week 2's weekly active sellers?",options:["Twice, once per listing","Once","Zero, because duplicates are removed"],answer:1,why:"The metric counts distinct sellers, so s4 counts once however many listings they made. Two would be counting listings, a different metric. Zero mixes this up with duplicate removal, which only drops identical rows."}},{emoji:"🧮",title:"Counting weekly active sellers in code",explain:{what:"The metric in code: assign each listing to a Monday-to-Sunday week, then count distinct sellers per week.",how:'`.dt.to_period("W-SUN").dt.start_time` labels each row with its week\'s Monday. `groupby("week")["seller_id"].nunique()` counts distinct sellers per week, and `pct_change()` computes (new − old) ÷ old.',why:"Writing the definition in code makes it exact and checkable, and the hand trace shows why distinct matters (s4) and why failed dates matter (s7 silently left out)."},body:`\`\`\`python
df["week"] = df["created_at"].dt.to_period("W-SUN").dt.start_time
was = df.groupby("week")["seller_id"].nunique().rename("active_sellers")
print(was)
print(was.pct_change())
\`\`\`

- Line 1: \`.dt.to_period("W-SUN")\` puts each date into the week that **ends on Sunday** (so weeks run Monday to Sunday), and \`.dt.start_time\` labels that week by its Monday. The NaT row gets NaT.
- Line 2: **groupby** splits the rows into piles that share a value (here, the same week), then computes something per pile. \`["seller_id"].nunique()\` counts the **number of unique** (distinct) sellers in each pile. \`.rename(...)\` names the result. pandas quietly **leaves out** the NaT pile, which is exactly why we counted failures in Step 2.
- \`pct_change()\` computes each value's change relative to the one before it.

The piles, by hand:

| week | listings in it | sellers | distinct sellers |
|---|---|---|---|
| 2024-03-04 | L1 to L6 | s1, s2, s3, s4, s5, s6 | 6 |
| 2024-03-11 | L7, L8, L9, L10, L11, L13 | s1, s2, s4, s5, s6, s4 | 5 |
| NaT | L12 | s7 | left out |

Week 2 has six listings but only five distinct sellers, because s4 appears twice.

\`pct_change\` is just (new − old) ÷ old:

\`\`\`text
(5 - 6) / 6 = -1 / 6 = -0.167, a drop of 16.7 percent
\`\`\`

| week | active_sellers | pct_change |
|---|---|---|
| 2024-03-04 | 6 | NaN |
| 2024-03-11 | 5 | -0.167 |

The first week's change is NaN because there's no earlier week to compare with. Who went missing? s3. Remember that name. 🕵️`,words:["to_period","groupby","nunique","pct_change"],quiz:{q:"A metric goes from 40 to 50. What does `pct_change()` report?",options:["0.25","0.20","10"],answer:0,why:"(new − old) ÷ old = (50 − 40) ÷ 40 = 10 ÷ 40 = 0.25, a 25 percent rise. 0.20 divides by the new value instead of the old one; 10 is the absolute change."}},{emoji:"🎯",title:"Step 4: reproduce the headline",explain:{what:"Reproducing the headline means recomputing the stakeholder's number (minus 8 percent) yourself from the raw data and getting the same answer.",how:"Compute the metric for the two weeks, then the change: (21,850 − 23,750) ÷ 23,750 = −8.0 percent. If it doesn't match, compare week boundaries, filters, time zones and cleaning choices.",why:"It proves your definition matches the dashboard's before you explain anything. If you can't reproduce it, the mismatch is your first finding."},body:`In our mini file, active sellers fell from 6 to 5: minus 16.7 percent. On the real file, you'd expect the stakeholder's **minus 8 percent**. Say the real numbers come out as:

\`\`\`text
previous week:  23,750 active sellers
last week:      21,850 active sellers
change:         21,850 - 23,750 = -1,900
percent:        -1,900 / 23,750 = -0.080 = -8.0 percent
\`\`\`

✅ Match. **Reproducing the headline proves your definition matches theirs before you explain anything.** It's the trust step: everything after it explains *their* number, not a lookalike.

What if you got **minus 2 percent** instead? Don't shrug and carry on. The gap means you and the dashboard are counting different things. Usual suspects:
- **Week boundaries**: Monday-to-Sunday versus Sunday-to-Saturday.
- **A filter**: maybe the dashboard only counts listings with status "live", not drafts.
- **Time zone**: the clock setting used for timestamps. A listing at 11 p.m. Sunday in Berlin is already Monday in Tokyo, so it can land in a different week.
- **Cleaning choices**: duplicates, or failed dates, handled differently.

That mismatch *is* your first finding, and you should say so: *"I can't reproduce minus 8; I get minus 2 with listings-based activity. Can we confirm the dashboard's definition?"* Explaining a number you can't reproduce is like a doctor treating the wrong patient. 🩺

Interviewers are often testing exactly this: will you notice that your number doesn't match before building a story on it?`,words:["stakeholder","time zone"],quiz:{q:"You compute minus 3 percent; the dashboard says minus 8 percent. What's the best next move?",options:["Explain the minus 3 percent: your data is the raw truth","Explain the minus 8 percent anyway, since that's what was asked","Treat the mismatch as a finding: check week boundaries, filters and time zones until your definition matches"],answer:2,why:"A mismatch means you're counting something different. Until the numbers match, any explanation is about the wrong metric. Raw data isn't automatically right; your definition might be the one that differs."}},{emoji:"🍰",title:"Step 5: decompose to find where it lives",explain:{what:"Decomposing means splitting the total change into segments (by country, category, seller tenure) to see which piece moved.",how:"Compute the metric per segment for both weeks, take each segment's change, and rank by absolute change. Then read the pattern: concentrated in one segment, or uniform across all.",why:"A concentrated drop points to a specific cause in that segment; a uniform one points to something global or a data issue. Either way, it turns a vague number into a place to look."},body:`A total change is the **sum of the changes in its pieces**. If the house is flooded, you check each room to find the wet one. 🚿

So cut the metric into **segments** (subgroups, like all sellers in Germany) along each **dimension** you have (a column you can split by):
- **country**: Germany, France...
- **category**: what's being sold, like furniture or phones;
- **seller tenure**: how long a seller has been on the platform. Simplest version: **new** (first listing this week) versus **existing**.

Then look at the **pattern**:

| pattern | looks like | points to |
|---|---|---|
| **concentrated** | one segment carries the drop; the others are flat | a **specific cause** in that segment: an **outage** (a system being broken or down), a policy change, a broken connection to a partner |
| **uniform** | every segment down by about the same percentage | something **global**: a holiday, a site-wide change, a change in how the metric is computed, or a data problem affecting everything |

**Rank by absolute change, not just percentage.** Small segments swing wildly. Say the total fell by 1,900:

| segment | sellers before | change | percent |
|---|---|---|---|
| Malta | 50 | −20 | −40 percent |
| Germany | 5,400 | −1,900 | −35 percent |

Malta's drop *looks* scarier (−40 percent!) but is 20 sellers out of 1,900. Germany *is* the story. 📏

Why decompose at all? Because "sellers fell 8 percent" can't be acted on, but "German sellers stopped listing on Wednesday" sends a specific team to look at a specific thing.`,words:["segment","dimension","category","seller tenure","concentrated","uniform","outage"],quiz:{q:"Every country fell between 7 and 9 percent. What does this pattern suggest?",options:["A global cause or a data issue, since no single segment stands out","A problem in whichever country fell 9 percent","Nothing: decomposition only works when one segment dropped"],answer:0,why:"A uniform drop points away from any one segment, toward a holiday, a site-wide change, a definition change or a data problem. Blaming the country at 9 percent reads too much into normal wobble."}},{emoji:"🧩",title:"Decomposing in code: the country table",explain:{what:"The decomposition in pandas: distinct sellers per country per week, laid out as one row per country with the change beside it.",how:"Filter to the two weeks with `isin`, group by country and week, count distinct sellers, `unstack` the weeks into columns, subtract, and `assert` that the changes sum to the total change.",why:"The table shows where the drop lives (Germany, −1), and the assert proves the pieces reconcile with the headline, so you're not explaining a split that doesn't add up."},body:`\`\`\`python
weeks = was.index[-2:]
seg = (
    df[df["week"].isin(weeks)]
      .groupby(["country", "week"])["seller_id"].nunique()
      .unstack("week", fill_value=0)
)
seg.columns = ["prev", "last"]
seg["change"] = seg["last"] - seg["prev"]
seg["pct"] = (seg["change"] / seg["prev"]).round(3)
print(seg.sort_values("change"))
assert seg["change"].sum() == was.iloc[-1] - was.iloc[-2]
\`\`\`

- \`was.index[-2:]\` takes the last two week labels (\`-2:\` means "from the second-to-last to the end").
- \`isin(weeks)\` keeps rows whose week is one of those two.
- \`groupby(["country", "week"])\` makes a pile per country-week pair; \`nunique()\` counts distinct sellers in each. The result is **long**: one row per pair.
- \`.unstack("week", fill_value=0)\` spreads the weeks out into columns: one row per country, one column per week, 0 where a country had nobody.
- Rename the columns \`prev\` and \`last\`, then compute \`change\` (last − prev) and \`pct\` (change ÷ prev, rounded to 3 places).
- \`assert\` means *"this must be true, or stop with an error"*.

Long, before unstacking:

| country | week | sellers |
|---|---|---|
| DE | 03-04 | 3 |
| DE | 03-11 | 2 |
| FR | 03-04 | 2 |
| FR | 03-11 | 2 |
| unknown | 03-04 | 1 |
| unknown | 03-11 | 1 |

After (\`seg\`):

| country | prev | last | change | pct |
|---|---|---|---|---|
| DE | 3 | 2 | −1 | −0.333 |
| FR | 2 | 2 | 0 | 0.0 |
| unknown | 1 | 1 | 0 | 0.0 |

The \`assert\` **reconciles**: it checks the pieces add back up to the total. −1 + 0 + 0 = −1, and the total change is 5 − 6 = −1. ✓ The whole drop is in **Germany**.

Reconciling works here because each seller belongs to one country. If sellers could list in several countries, they'd be counted in each piece and the pieces would add up to more than the total. That's worth knowing too.`,words:["isin","unstack","assert","reconcile"],quiz:{q:"Country changes come out as DE −3, FR +1, unknown 0, but the total changed by −1. What does that tell you?",options:["Nothing; small differences are normal","The pieces don't reconcile: some sellers are probably counted in more than one country","Germany must be wrong"],answer:1,why:"−3 + 1 + 0 = −2, not −1, so the pieces don't add up to the total. That usually means sellers appear in several segments, so segment counts overlap. Investigate before presenting the split."}},{emoji:"📅",title:"Zoom in by day (and the hidden-zero trap)",explain:{what:"Zooming into the segment that carries the drop, day by day, with every day shown, including days with zero activity.",how:"Filter to the segment and week, count distinct sellers per day with groupby, then `reindex` against all seven days from `pd.date_range` with `fill_value=0`.",why:"groupby hides empty days, and an empty run of days is often the biggest clue (an outage looks like a cliff to zero). reindex makes the silence visible."},body:`Found the segment? Zoom in on it, day by day:

\`\`\`python
de = df[(df["country"] == "DE") & (df["week"] == weeks[-1])]
daily = de.groupby(de["created_at"].dt.date)["seller_id"].nunique()
all_days = pd.date_range(weeks[-1], periods=7).date
daily = daily.reindex(all_days, fill_value=0)
print(daily)
\`\`\`

- Line 1 keeps German rows in the last week. \`&\` means "and"; each condition sits in its own brackets so Python works them out first.
- Line 2 counts distinct German sellers per day.
- **The trap:** days with *no* rows simply don't appear in a groupby result. Before the fix, \`daily\` has just two entries, 11 and 12 March, and Wednesday to Sunday are silently missing. A chart of it would draw a line between two points and you'd never see the silence. 🙊
- \`pd.date_range(weeks[-1], periods=7)\` lists all seven days of the week; \`.date\` keeps just the day part.
- \`reindex(all_days, fill_value=0)\` lines the result up against that full list of days, adding the missing ones with 0.

After the fix:

| date | DE active sellers |
|---|---|
| Mon 11 March | 1 |
| Tue 12 March | 1 |
| Wed 13 March | 0 |
| Thu 14 March | 0 |
| Fri 15 March | 0 |
| Sat 16 March | 0 |
| Sun 17 March | 0 |

German activity stops after Tuesday. With only three German sellers that could be chance. But hold that shape in mind: at full scale, the same table becomes the decisive clue. 🔑`,words:["reindex","date_range"],quiz:{q:"A groupby counts sales per day for a week, but the shop sold nothing on Thursday. What does the raw result show for Thursday?",options:["0","NaN","Nothing: Thursday is missing from the result entirely"],answer:2,why:"groupby only makes piles for values that exist, so a day with no rows has no pile and simply isn't listed. You need `reindex` over the full list of days to make it appear as 0."}},{emoji:"✅",title:"Step 6: sanity checks",explain:{what:"Sanity checks are quick tests that try to prove your own answer wrong before anyone else does.",how:"Check the segment changes reconcile to the total, that other segments' rows per day are stable, that one entity looks right when read by hand, and whether cleaning moved the headline.",why:"Each check catches a different classic mistake: overlapping segments, a global data problem, a mislabelled row, or a number your cleaning changed without you noticing."},body:`Before you present, try to prove yourself wrong. Four checks:

**1. The pieces reconcile.** Segment changes add up to the total change. Ours: −1 + 0 + 0 = −1 = 5 − 6. ✓ (The \`assert\` did this.)

**2. Everything else is stable.** Rows per day should look normal everywhere *except* where you found the drop. If rows fell in *every* country, your "German problem" might really be a data problem hitting everything.

**3. Check one **entity** by hand** (one individual thing, here one seller). Pick a German seller who was active in week 1 but not week 2: **s3**. Read all of s3's rows yourself:

\`\`\`python
print(df[df["seller_id"] == "s3"])
\`\`\`

| listing_id | seller_id | country | created_at |
|---|---|---|---|
| L3 | s3 | DE | 2024-03-07 14:30 |

Just one listing, in week 1. Is there a week-2 row hiding under a bad date (NaT) or a different country code (like "de" or "GER")? No. s3 really did go quiet. ✓

**4. Recompute the headline before and after cleaning.** Did dropping the duplicate or losing the bad date move the number? Here, no: s6's duplicate listing doesn't change distinct sellers, and s7's date was unusable either way. If cleaning *does* move the headline, say so: *"cleaning changes the drop from 8 to 6 percent"* is a crucial sentence.

Think of it as checking your change at the shop before you walk away. 🧾 It takes a minute and saves an embarrassing conversation later.`,words:["entity"],quiz:{q:"Your German drop looks solid, but rows per day fell in EVERY country last week. What should you suspect?",options:["A data problem affecting everything, such as an incomplete extract","That Germany's drop is even worse than you thought","Nothing; other countries aren't part of the question"],answer:0,why:"If every country's row counts fell, the cause is probably global, often the data itself (a partial extract or a broken feed). Your German story might be riding on top of it, so check before presenting."}},{emoji:"🏭",title:"Worked example: the real 1.2-million-row file",explain:{what:"The seven steps on the full 1.2-million-row file, with what each step finds and why it matters.",how:"Inspect and clean (312 bad dates, 0.03 percent), confirm the definition, reproduce −8.0 percent, decompose to find Germany carries all −1,900, see a cliff on Wednesday, then confirm with sanity checks.",why:"The pattern (one country, all seller types, overnight cliff) separates 'something broke' from 'people changed their behaviour', which decides who needs to act."},body:`Same seven steps, full-size file. Here's what they'd show:

\`\`\`text
1. Inspect:   1,204,310 rows, 7 columns. created_at is text. country missing
              on 3%, price missing on 0.5%. listing_id unique.
              312 rows fail date parsing (0.03%). Rows per day: ~85,000.
2. Clean:     parse dates (312 NaT, logged), country blank -> "unknown".
              Date range covers both weeks; last day has a normal row count.
3. Metric:    distinct sellers with >= 1 listing created in a Mon-Sun week.
              Confirmed with interviewer: matches the dashboard.
4. Reproduce: 23,750 -> 21,850 = -1,900 = -8.0%. Matches.
5. Decompose: DE 5,400 -> 3,500, change -1,900, -35%.
              Every other country within +/- 1%.
              Tenure: new AND existing German sellers both down ~35%.
              Germany by day: Mon 2,050, Tue 2,010, Wed 140, Thu-Sun 0.
6. Checks:    country changes sum to -1,900. Non-German rows/day stable.
              One German seller read by hand: listed every week for
              6 months, nothing since Tuesday.
\`\`\`

Why each step earns its place:
- **Step 1** rules out the cheap artefacts first: partial day, parse failures, duplicate keys. 312 bad dates is 0.03 percent, far too small to explain 8 percent.
- **Step 4** is the trust step. Germany's −1,900 equals the *whole* drop, so nothing else needs explaining.
- **Step 5** finds a **concentrated** drop: one country, hitting new *and* existing sellers alike, and the daily numbers fall off a **cliff** (2,010 on Tuesday, 140 on Wednesday, then 0). Do the maths: 140 ÷ 2,010 is about 7 percent of Tuesday's level overnight.
- Thousands of people don't all change their minds on the same night. 🤔 A cliff to zero looks like an **outage** or a **logging** break (logging: the system's automatic record of events, like a diary the app keeps). A smooth, gradual decline would instead point to a product or policy change that people react to over time.
- **Step 6** confirms the pieces add up and the rest of the data is healthy.

Now all that's left is saying it well.`,words:["cliff","logging"],quiz:{q:"German sellers fell from 2,010 on Tuesday to 140 on Wednesday and 0 after. Which explanation fits this shape best?",options:["A gradual loss of interest among German sellers","A competitor's slow marketing campaign","An outage or a logging break starting Tuesday night"],answer:2,why:"A near-instant cliff to zero across new and existing sellers means something stopped working, either listing itself or the recording of listings. People losing interest, or reacting to a competitor, produces a gradual slide, not a cliff."}},{emoji:"✍️",title:"Step 7: the four-sentence closing paragraph",explain:{what:"The closing paragraph is four sentences: the finding, the evidence with a baseline, the caveats, and a next step.",how:"Sentence 1 says where the change lives; sentence 2 gives the numbers against a comparison; sentence 3 states what's inferred and which data issues do or don't matter; sentence 4 proposes a specific check with an owner.",why:"A stakeholder acts on a clear answer, not a tour of your notebook. Numbers with a baseline make it believable, caveats make it honest, and a next step makes it useful."},body:`Your **stakeholder** is busy. They want a paragraph, not a pile of charts. Here's the one you'd give:

> **(1)** "The 8 percent drop in weekly active sellers comes entirely from Germany, where sellers stopped creating listings from Wednesday onward. **(2)** Germany fell from 5,400 to 3,500 active sellers week over week, a loss of 1,900 that equals the whole drop, while every other country was within 1 percent of the previous week. **(3)** Because German activity went to near zero overnight for both new and existing sellers, this looks like an outage or a logging failure rather than a change in seller behaviour; 312 rows with unparseable dates and the 3 percent of listings with no country do not change the picture. **(4)** I recommend checking the German listing service's deploy log for Tuesday night and comparing against the raw events today; if listings really failed, about 1,900 sellers could not list for five days."

What each sentence must contain:

| # | job | in our paragraph |
|---|---|---|
| 1 | the **actionable** finding, first | where the drop lives: Germany, from Wednesday |
| 2 | the **evidence with numbers** and a **baseline** | 5,400 to 3,500, week over week; other countries flat |
| 3 | the **caveats** | "looks like" (an inference), plus the data issues and whether they matter |
| 4 | a **next step** or check, with an owner | check the **deploy** log for Tuesday night |

Some words: **actionable** means someone can do something with it. A **baseline** is what you compare against (last week, other countries); a number with no baseline means nothing. To **deploy** is to release a new version of software to the live site; a **deploy log** records every release and when it happened. A release on Tuesday night would be suspect number one. 🔦

Notice the order: finding first, never "first I loaded the data, then...". Your steps were the journey; the stakeholder only needs the destination, the proof, the doubts and the next move.`,words:["actionable","baseline","deploy","deploy log"],quiz:{q:"Which opening sentence is best for the stakeholder?",options:['"First I read the CSV and found 14 columns, then I parsed the dates..."','"The 8 percent drop comes entirely from Germany, where listings stopped from Wednesday."','"There are many possible reasons sellers might leave a platform."'],answer:1,why:"Lead with the actionable finding: where the drop lives. A walkthrough of your steps buries the answer, and a list of possible reasons gives the stakeholder nothing to act on."}},{emoji:"🌍",title:"What if every country fell 8 percent?",explain:{what:"A uniform drop is one where every segment falls by about the same percentage, which points away from any single segment.",how:"Check global suspects one by one: partial data, holidays, site-wide releases, definition changes and the data pipeline, comparing against another source. Then cut by other dimensions in case the drop is concentrated somewhere the first cut can't see.",why:"Interviewers ask this to see if you know that 'everywhere' usually means data, calendar or a global change, and that one flat-looking cut doesn't rule out a concentrated cause."},body:`A favourite follow-up: *"What if the drop had been **uniform**, with every country down 7 to 9 percent?"*

Then no single segment explains it, so look for something **global**:

| suspect | how you'd check |
|---|---|
| incomplete data (partial last day) | rows per day; compare the last day with a normal one |
| a public holiday that week | a calendar; compare the same week last year |
| a site-wide release or policy change | the deploy log; announcements |
| the metric definition changed | ask the dashboard owner; recompute with the old definition |
| a **data pipeline** problem | compare with another source of the same numbers |

A **data pipeline** is the chain of automatic jobs that collects raw events, cleans them, and delivers tables like \`listings.csv\`. If one link breaks, *every* segment loses data at once, which looks exactly like a uniform drop. 🔗

**Compare with another source**: if the payments system says sales were normal but listings fell 8 percent everywhere, suspect the listings data rather than the sellers.

And **cut by other dimensions** before concluding "it's global". The country cut might hide a concentration somewhere else: maybe every country fell 8 percent because everyone on the Android app version 8.2 (released Thursday) stopped listing, and Android users happen to be spread evenly across countries. Cutting by app version would reveal that at once. 📱

So: uniform across one dimension isn't the end. It's a hint to check the data, check the calendar, and try another cut.`,words:["data pipeline","app version"],quiz:{q:"Every country fell about 8 percent. Cutting by app version shows Android 8.2 users down 60 percent, everyone else flat. Where does the drop live?",options:["Everywhere: it was uniform by country","In a holiday affecting all countries","In Android 8.2, which is spread evenly across countries"],answer:2,why:"A drop can look uniform on one cut and concentrated on another. Here it lives in one app version that happens to be spread across countries, so it points to a specific cause (that release), not a global one."}},{emoji:"🪤",title:"Traps that sink take-homes",body:`Every one of these has sunk a real candidate. Here's why each happens and how to dodge it:

1. **Computing before inspecting.** *Why:* the question feels urgent. *Result:* you miss text dates, duplicates and partial days. *Fix:* shape, dtypes, head, null counts, duplicate keys and date range, every time.
2. **\`errors="coerce"\` without counting failures.** *Why:* it stops the crash, so it feels solved. *Result:* failed dates vanish from every weekly count. *Fix:* count the NaT rows and look at them.
3. **Not checking for a partial last day or week.** *Why:* the file "looks" complete. *Result:* missing hours look exactly like a drop (15 missing hours ≈ 9 percent of a week). *Fix:* rows per day.
4. **Explaining a number you haven't reproduced.** *Why:* you assume your definition is the dashboard's. *Fix:* reproduce first; a mismatch is the first finding.
5. **Looking only at percentages.** *Why:* big percentages grab attention. *Result:* tiny segments (Malta, −40 percent, 20 sellers) steal the story. *Fix:* rank by absolute change.
6. **Forgetting that groupby hides empty groups.** *Result:* silent days disappear from tables and charts. *Fix:* reindex over the full date range.
7. **Jumping to a product story before ruling out data problems.** *Why:* stories are more fun than plumbing. *Fix:* a cliff to zero is a pipeline or outage until proven otherwise.
8. **Ending with charts instead of a sentence.** *Fix:* finding, evidence with a baseline, caveats, next step.`,quiz:{q:'Your `to_datetime(..., errors="coerce")` turns 4,000 of 900,000 dates into NaT, all on the last day. What\'s the most likely story?',options:["Sellers entered 4,000 typos on the same day","A system change started writing dates in a new format, and those rows will silently vanish from last week","Nothing to worry about: 4,000 is under 1 percent of the file"],answer:1,why:"Failures bunched on one day point to a format change, not random typos. Because NaT rows drop out of weekly counts, they create or exaggerate a last-week drop. 4,000 is small for the file but large for one day, so inspect, fix the parsing, and recompute."}},{emoji:"🎤",title:"How this sounds in the interview",body:`The grader is watching for five habits: **inspect** before computing, **write the metric down**, **reproduce** before explaining, **decompose** systematically, and **check your own work**.

**Narrate each step in one sentence as you go:**
> *"First I'll look at shape, types, nulls, duplicate keys and the date range."*
> *"created_at is text; I'll parse with coerce and count failures: 312, that's 0.03 percent, logged as a caveat."*
> *"I'm defining weekly active sellers as distinct sellers with at least one listing in a Monday-to-Sunday week. Does that match the dashboard?"*
> *"I get minus 8.0 percent, so my definition matches. Now I'll split by country, category and tenure."*

When you find the concentrated segment, say: *"This is where the drop lives."* Then immediately ask out loud: ***"Is it real or an artefact?"*** That one question impresses more than any chart. ✨

**Tailor the ending:**
- **Amazon** likes a decision and an owner: *"the German listings team should check Tuesday's deploy today."*
- **Google** and **Meta** like precision about the metric, and honesty about what the file can't tell you: *"I can't tell from this data whether listings failed or only their logging did."*

**Follow-ups to expect:**
- *"What if every country dropped 8 percent?"* Global causes: holiday, site-wide release, definition change, pipeline problem; and try other cuts.
- *"How would you check the data is complete?"* Rows per day; compare with another source.
- *"What would you do with the 312 bad dates?"* Count them, inspect them, report them; fix and include them if the format can be recovered.`,quiz:{q:"You've found the drop is all in Germany. What should you say next?",options:['"Is this real or an artefact?", then check for logging breaks, partial data and deploys','"So German sellers are unhappy with us."',`"I'll make a few more charts to be sure."`],answer:0,why:"Finding where the drop lives isn't the end: you still need to separate a real behaviour change from a data or system problem. Jumping to 'unhappy sellers' is a story without evidence, and more charts without a question waste the clock."}},{emoji:"🏁",title:"Recap: CSV to answer in seven steps",body:`You can now walk any "why did this number move?" question from raw file to recommendation:

- 🔍 **Inspect first**: shape, dtypes, head, null counts, duplicate keys, date range and rows per day.
- 🧹 **Clean deliberately**: drop exact duplicates, parse dates with \`errors="coerce"\` and **count the failures**, label missing values, and keep a log.
- 📆 **Check for a partial last day or week**: it looks exactly like a drop (a 9 a.m. extract hides about 9 percent of a week).
- 📏 **Define the metric** in words and code (distinct sellers, at least one listing, Monday-to-Sunday) and confirm it matches the dashboard.
- 🎯 **Reproduce the headline** before explaining it (23,750 to 21,850 = −8.0 percent). If you can't, the mismatch is the finding.
- 🍰 **Decompose** by country, category and seller tenure. **Concentrated** drop: specific cause. **Uniform** drop: global cause or data issue. Rank by absolute change.
- ✅ **Sanity check**: segment changes reconcile to the total, other segments are stable, one entity checked by hand, cleaning didn't silently move the headline.
- ✍️ **Close in four sentences**: actionable finding, evidence with numbers and a baseline, caveats, next step.

Next up: the **✅ Check**. You'll explain what to inspect first, why you decompose after reproducing, and how to write that closing paragraph. Go get 'em! 🎉`,quiz:{q:"Last one! Put these in the right order: decompose, reproduce the headline, inspect the file.",options:["Decompose, inspect, reproduce","Reproduce, decompose, inspect","Inspect, reproduce, decompose"],answer:2,why:"Inspect first (catch artefacts), then reproduce (prove your definition matches), then decompose (find where it lives). Decomposing before reproducing risks explaining a different number."}}],glossary:[{term:"take-home exercise",meaning:"A data task you complete on your own time and hand in, as part of a job application."},{term:"weekly active sellers",meaning:"The number of distinct sellers who did something (here, created at least one listing) in a given week."},{term:"headline number",meaning:"The number the person asking is worried about, such as 'weekly active sellers fell 8 percent'."},{term:"reproduce",meaning:"Recompute a number yourself from the raw data and get the same answer as the report or dashboard."},{term:"decompose",meaning:"Split a total change into pieces (by country, category and so on) to see which piece moved."},{term:"sanity check",meaning:"A quick common-sense test that your result isn't obviously wrong, like checking the pieces add up to the total."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out, one line at a time."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow, such as Python."},{term:"Python",meaning:"A popular programming language that reads almost like English; the usual choice for data work."},{term:"library",meaning:"A bundle of ready-made code written by someone else that you can bring in and use."},{term:"import",meaning:"The Python word that brings in a library. import pandas as pd brings in pandas under the nickname pd."},{term:"pandas",meaning:"A Python library for working with tables of data, like a spreadsheet you control by typing instructions."},{term:"DataFrame",meaning:"pandas' table: named columns, rows, and a label (the index) on every row."},{term:"column",meaning:"One vertical strip of a table, holding the same kind of value for every row, such as country."},{term:"row",meaning:"One horizontal line of a table; here, one listing."},{term:"index",meaning:"The row labels down the left of a DataFrame (0, 1, 2... by default). They stay attached to their rows."},{term:"Series",meaning:"One column of a DataFrame on its own: a list of values, each tagged with its row label."},{term:"variable",meaning:"A name that holds a value, like a labelled jar. df = ... puts a table in a jar called df."},{term:"method",meaning:"A tool that belongs to a thing and is used after a dot, such as df.head()."},{term:"print",meaning:"A Python instruction that shows a result on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"CSV",meaning:"Short for comma-separated values: a plain text file holding a table, one line per row, commas between columns."},{term:"NaN",meaning:"Short for 'not a number': pandas' marker for a missing value."},{term:"listing",meaning:"An item a seller has put up for sale on a marketplace, like an advert."},{term:"seller",meaning:"A person or business that puts items up for sale on the marketplace."},{term:"read_csv",meaning:'The pandas tool that reads a CSV file into a DataFrame: pd.read_csv("file.csv").'},{term:"shape",meaning:"A DataFrame's size as (rows, columns), such as (14, 4)."},{term:"dtype",meaning:"Short for data type: what kind of value a column holds, such as whole numbers (int64), decimals (float64), text (object) or dates (datetime64)."},{term:"parse",meaning:'To convert text into a proper type, such as turning the text "2024-03-04 09:10" into a real date.'},{term:"head",meaning:"A DataFrame method that shows the first five rows, for a quick look."},{term:"null",meaning:"Another word for a missing value. A null count is how many cells in a column are empty."},{term:"isna",meaning:"A pandas method that marks each missing cell True and every filled cell False."},{term:"key",meaning:"A value meant to identify exactly one row, like a passport number. listing_id is a key."},{term:"duplicate key",meaning:"A key value, such as a listing id, that appears on more than one row when it should appear once."},{term:"exact duplicate",meaning:"Two rows that match in every single column, usually one record saved twice by mistake."},{term:"date range",meaning:"The earliest and latest dates in the data, which show what period the file covers."},{term:"drop_duplicates",meaning:"A pandas method that removes rows identical in every column, keeping the first."},{term:"to_datetime",meaning:"The pandas tool that parses text into real dates and times."},{term:'errors="coerce"',meaning:"A setting for pd.to_datetime: values that can't be parsed become NaT instead of stopping the program."},{term:"NaT",meaning:"Short for 'not a time': pandas' marker for a missing or unparseable date."},{term:"bug",meaning:"A mistake in a system's code that makes it do the wrong thing."},{term:"caveat",meaning:"A warning attached to your answer about what might make it less certain, such as data you had to exclude."},{term:"value_counts",meaning:"A pandas method that counts how many times each value appears in a column."},{term:"fillna",meaning:'A pandas method that replaces missing values with a value you choose, such as "unknown".'},{term:"partial week",meaning:"A week whose data is incomplete because of when or how the file was produced, so its numbers look falsely low."},{term:"extract",meaning:"A copy of data pulled out of a company's systems at one moment in time, such as listings.csv."},{term:"artefact",meaning:"A change in the numbers caused by how data was collected or handled, not by real behaviour. Like a smudge on a lens that looks like a bird."},{term:"metric",meaning:"A number that measures something, defined precisely enough that two people would compute the same value."},{term:"active seller",meaning:"A seller who did something in the period; here, created at least one listing."},{term:"distinct",meaning:"Counted once each, however many times they appear. Seller s4 with two listings is one distinct seller."},{term:"dashboard",meaning:"A screen of charts and headline numbers that a business checks regularly."},{term:"to_period",meaning:"A pandas date tool that assigns each date to a period, such as the Monday-to-Sunday week it falls in."},{term:"groupby",meaning:"pandas' tool that splits rows into piles sharing a value, computes something per pile, and combines the results."},{term:"nunique",meaning:"A pandas method that counts the number of distinct values, such as distinct sellers per week."},{term:"pct_change",meaning:"A pandas method giving each value's change relative to the previous one: (new − old) ÷ old."},{term:"stakeholder",meaning:"The person who asked the question and will act on the answer, such as a product manager."},{term:"time zone",meaning:"The clock setting used to record times. 11 p.m. Sunday in Berlin is already Monday in Tokyo."},{term:"segment",meaning:"A subgroup of the data, such as all sellers in Germany."},{term:"dimension",meaning:"A column you can split the data by, such as country, category or seller tenure."},{term:"category",meaning:"The kind of item being sold, such as furniture or phones."},{term:"seller tenure",meaning:"How long a seller has been on the platform; simplest version: new this week versus existing."},{term:"concentrated",meaning:"A drop is concentrated when one segment carries most of it while the others stay flat."},{term:"uniform",meaning:"A drop is uniform when every segment falls by about the same percentage."},{term:"outage",meaning:"A period when a system is broken or down, so people can't use it."},{term:"isin",meaning:"A pandas method that checks whether each value is one of a given list, giving True or False per row."},{term:"unstack",meaning:"A pandas method that spreads one level of row labels (such as week) out into columns, turning long data wide."},{term:"assert",meaning:"A Python check: assert condition stops the program with an error if the condition is False."},{term:"reconcile",meaning:"To check that the pieces add back up to the total, such as segment changes summing to the headline change."},{term:"reindex",meaning:"A pandas method that lines a result up against a full list of labels, adding any missing ones with a fill value."},{term:"date_range",meaning:"A pandas tool that lists consecutive dates, such as all seven days of a week."},{term:"entity",meaning:"One individual thing in the data, such as one seller or one listing."},{term:"cliff",meaning:"A sudden, near-vertical fall in a number from one day to the next, rather than a gradual slide."},{term:"logging",meaning:"A system's automatic record of events as they happen, like a diary the app keeps."},{term:"actionable",meaning:"Clear and specific enough that someone can do something with it."},{term:"baseline",meaning:"What you compare a number against, such as last week or other countries."},{term:"deploy",meaning:"To release a new version of software to the live site."},{term:"deploy log",meaning:"A record of every software release and when it happened."},{term:"data pipeline",meaning:"The chain of automatic jobs that collects raw events, cleans them, and delivers tables for analysis."},{term:"app version",meaning:"Which release of a phone app someone has installed, such as Android 8.2."}]};export{e as default};
