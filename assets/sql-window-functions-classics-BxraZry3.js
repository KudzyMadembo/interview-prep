const e={id:"sql-window-functions-classics",unitId:"sql",order:4,title:"Window functions and the classic interview queries",summary:'A window function computes a value from a group of related rows but, unlike GROUP BY, keeps every row and simply adds a column. That is what "top N per group", "compare with the previous month" and "running total" questions need. This lesson builds the OVER clause from scratch, shows how ROW_NUMBER, RANK and DENSE_RANK treat ties, uses LAG for month-over-month change, explains the hidden frame rule that makes running totals jump on ties, and finishes with the gaps-and-islands streak query.',keyPoints:["A window function adds a column computed over a window of related rows; the number of rows does not change. OVER (PARTITION BY ... ORDER BY ...) defines the window.","For 300, 200, 200, 100 sorted descending: ROW_NUMBER gives 1, 2, 3, 4; RANK gives 1, 2, 2, 4; DENSE_RANK gives 1, 2, 2, 3.",'For "top 3", ROW_NUMBER drops one of two tied rows arbitrarily unless you add a tiebreaker column. Ask the interviewer whether ties should be included.',"Window functions run in the SELECT step, after WHERE, so you cannot filter on them in the same query's WHERE. Compute them in a CTE and filter in the outer query.","LAG(col) reads the previous row's value in the window's order; revenue minus LAG(revenue) is the change, and dividing by LAG gives the percent change. The first row's LAG is NULL unless you give a default such as LAG(revenue, 1, 0).","LAG replaces a self-join: one pass over the data, no date arithmetic in a join condition, easier to read.","With ORDER BY and no frame, the default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, which includes all tied rows, so a running total shows the same value on tied rows. Write ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and add a tiebreaker."],body:"",resources:[{title:"Mode SQL Tutorial: Window functions",url:"https://mode.com/sql-tutorial/sql-window-functions/",type:"course",free:!0},{title:"SQLite documentation: Window functions",url:"https://www.sqlite.org/windowfunctions.html",type:"article",free:!0},{title:"StrataScratch: window function interview questions",url:"https://www.stratascratch.com/",type:"practice",free:!0},{title:"LeetCode database problems (free tier)",url:"https://leetcode.com/problemset/database/",type:"practice",free:!0}],video:{youtubeId:"7NBt0V8ebGk",title:"Window Functions in MySQL | Intermediate MySQL",channel:"Alex The Analyst"},check:[{q:"Amounts 300, 200, 200, 100 ordered descending. Say what ROW_NUMBER, RANK and DENSE_RANK return and when the difference matters for a 'top 3' question.",rubric:["ROW_NUMBER: 1,2,3,4; RANK: 1,2,2,4; DENSE_RANK: 1,2,2,3","Top 3 by ROW_NUMBER drops one of the tied rows arbitrarily unless you add a tiebreaker","Ask the interviewer whether ties should be included; the question itself earns credit","Filter on the window result in an outer query or CTE, not in WHERE"]},{q:"You compute a running total with SUM(amount) OVER (ORDER BY created_at) and two rows share a timestamp. What happens and how do you fix it?",rubric:["Default frame with ORDER BY is RANGE UNBOUNDED PRECEDING, which includes all peers with the same value","Both tied rows show the same total, so the running total looks double counted","Specify ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and add a tiebreaker column","Running totals need ORDER BY in the window"]},{q:"Explain how LAG replaces a self-join for month-over-month change, and what the first row shows unless you handle it.",rubric:["LAG(revenue) OVER (ORDER BY month) reads the previous row's value in the same result","Change is revenue minus LAG, percent change divides by LAG","The first row has no previous row so LAG is NULL; supply a default like LAG(revenue, 1, 0) or accept NULL","Reads more clearly and scans the data once compared with a self-join"]}],bites:[{emoji:"🏆",title:"Exam results on the wall",body:`Picture a school year group's exam papers pinned on a wall. Two teachers walk up.

**Teacher A** wants the year group's average for each subject. She pulls the papers down, sorts them into piles (maths, history, art), works out one average per pile, and writes three numbers on the board. The individual papers vanish from view. 📚

**Teacher B** wants every student to see how they did *compared with classmates*. She leaves every paper on the wall and writes a little note in the corner of each one: *"3rd in maths"*, *"your score was 4 points up on last test"*. Nothing disappears; each paper just gains a note. ✍️

In SQL (the language for asking questions of data tables), Teacher A is doing a **GROUP BY**, and Teacher B is doing a **window function**. You'll meet both properly in a moment.

Lots of analyst interview questions need Teacher B's style:
- *"The top three products in each category"*: every product, tagged with its rank inside its category.
- *"Month-over-month revenue change"*: each month next to the previous month's number.
- *"Running total of sales"*: each sale next to the total so far.
- *"Users who logged in three days in a row"*: a classic puzzle with a lovely trick.

**By the end you'll be able to:**
- read and write the \`OVER (...)\` part that makes a window function,
- pick between three ranking tools when there are ties (and know what to ask the interviewer),
- compare each month with the last one without gluing a table to itself,
- build running totals that don't misbehave on ties,
- and spot streaks with the "gaps and islands" trick.

Every query here was run in SQLite, and every result table is its real output. Let's pin up the papers! 📌`,words:["SQL","GROUP BY","window function"],quiz:{q:"Which teacher keeps every paper and just adds a note to each?",options:["Teacher A, who makes one number per pile","Teacher B, who writes a rank on every paper","Neither"],answer:1,why:"Teacher B leaves every paper (row) in place and adds a note (a new column). That is what a window function does; Teacher A's piles are GROUP BY."}},{emoji:"🗄️",title:"SQL crash course: tables and queries",explain:{what:"A database stores tables of rows and columns, and a SQL query asks a question of them and returns a new result table.",how:"You write clauses: SELECT picks columns, FROM picks the table, WHERE keeps rows passing a test, ORDER BY sorts. The database reads the rows and hands back the answer as a table.",why:"Window functions are an extra piece added to these clauses, so you need the basic sentence shape first. It's also the vocabulary every SQL interview assumes."},body:`Quick foundations, so nothing later is a mystery.

A **database** is an organised store of data on a computer. Inside it, data lives in **tables**: grids like a spreadsheet. Each **row** is one thing (one product, one order) and each **column** is one named field (name, revenue).

You ask questions with a **query**, a request written in SQL that returns a new result table. There are several database programs with slightly different versions of SQL; we use **SQLite**, a small free one.

A query is made of **clauses**, each starting with a keyword:

\`\`\`sql
SELECT name, revenue
FROM products
WHERE category = 'books';
\`\`\`

- \`SELECT name, revenue\`: which columns to show.
- \`FROM products\`: which table to read.
- \`WHERE category = 'books'\`: keep only rows where this test is true. Text goes in single quotes.

A **function** is a named tool that takes some input and gives back a value, like \`SUM\` (adds things up). \`AS\` gives a column a nickname, called an **alias**: \`SUM(revenue) AS total\` labels that column \`total\`. **ORDER BY** sorts the result (\`DESC\` means biggest first), and **NULL** is SQL's marker for a missing value, "nothing here", which is not the same as zero.

Here is the \`products\` table we'll use. **Revenue** means money taken in:

| id | name | category | revenue |
|---|---|---|---|
| 1 | Atlas | books | 300 |
| 2 | Bloom | books | 200 |
| 3 | Cedar | books | 200 |
| 4 | Drift | books | 100 |
| 5 | Echo | games | 250 |
| 6 | Flint | games | 150 |
| 7 | Gusto | games | 150 |`,words:["database","table","row","column","query","SQLite","clause","function","alias","ORDER BY","NULL","revenue"],quiz:{q:"`SELECT name FROM products WHERE revenue > 200;` returns which names?",options:["Atlas and Echo","Atlas, Bloom and Cedar","Atlas only"],answer:0,why:"Only 300 (Atlas) and 250 (Echo) are bigger than 200. Bloom and Cedar have exactly 200, which is not bigger than 200."}},{emoji:"🥞",title:"GROUP BY collapses rows",explain:{what:"GROUP BY puts rows sharing a value into piles and returns one row per pile, with aggregates like SUM computed per pile.",how:"The database sorts rows into groups by the GROUP BY column, runs each aggregate on each group, and outputs one summary row per group. The original rows are no longer visible.",why:`It's the right tool for one-line-per-group summaries, but it throws away the detail rows. Seeing that loss is what makes the window function's "keep every row" behaviour make sense.`},body:`To understand what's special about window functions, first look at the tool they're compared with.

An **aggregate function** squashes many values into one: \`SUM\` adds, \`COUNT(*)\` counts rows, \`AVG\` averages, \`MIN\` and \`MAX\` find the smallest and biggest.

**GROUP BY** sorts rows into piles that share a value, and the aggregate runs once per pile:

\`\`\`sql
SELECT category, SUM(revenue) AS cat_total
FROM products
GROUP BY category;
\`\`\`

Books: 300 + 200 + 200 + 100 = 800. Games: 250 + 150 + 150 = 550.

| category | cat_total |
|---|---|
| books | 800 |
| games | 550 |

**Seven rows in, two rows out.** The individual products are gone: you can no longer see that Atlas made 300. That's Teacher A's piles.

A useful word for this: **grain**, meaning *what one row stands for*. The products table has the grain "one product". After GROUP BY, the grain is "one category". GROUP BY **changes the grain**. Window functions, as you're about to see, **never do**.

So what if you want *both*: each product's own revenue *and* its category total on the same row (to work out, say, Atlas's share of book sales)? With GROUP BY alone you'd have to compute the totals separately and glue them back on. That's clumsy. Window functions do it in one line.`,words:["aggregate function","grain"],quiz:{q:"A table has 50 orders from 8 customers. `GROUP BY customer_id` returns how many rows?",options:["50","8","1"],answer:1,why:'GROUP BY makes one row per group, and there are 8 customers, so 8 rows. The grain changes from "one order" to "one customer".'}},{emoji:"🪟",title:"Window functions keep every row",explain:{what:"A window function computes a value from a set of related rows (its window) and adds it as a new column on every row, without removing any rows.",how:"Write a function followed by OVER (...). Inside, PARTITION BY splits rows into independent slices; the function is calculated within each slice and the answer is written onto every row of that slice.",why:"Many questions need a row's own detail next to a group figure (a rank, a total, the previous value). Windows give both at once, without collapsing rows or gluing tables together."},body:`A **window function** works out a value from a set of related rows, then writes it **onto each row**, keeping every row. You make one by adding \`OVER (...)\` after a function.

\`\`\`sql
SELECT name, category, revenue,
       SUM(revenue) OVER ()                      AS total,
       SUM(revenue) OVER (PARTITION BY category) AS cat_total
FROM products;
\`\`\`

Line by line:
- \`SUM(revenue) OVER ()\`: the empty brackets mean "look at all rows". It sums everything, 1350, and writes that on every row.
- \`SUM(revenue) OVER (PARTITION BY category)\`: **PARTITION BY** splits rows into separate slices, one per category, and sums within each slice: books 800, games 550.

| name | category | revenue | total | cat_total |
|---|---|---|---|---|
| Atlas | books | 300 | 1350 | 800 |
| Bloom | books | 200 | 1350 | 800 |
| Cedar | books | 200 | 1350 | 800 |
| Drift | books | 100 | 1350 | 800 |
| Echo | games | 250 | 1350 | 550 |
| Flint | games | 150 | 1350 | 550 |
| Gusto | games | 150 | 1350 | 550 |

**Seven rows in, seven rows out.** 🎉 The set of rows a window function looks at for the current row is called its **window**, and each slice made by PARTITION BY is a **partition**. With no PARTITION BY, the whole result is one partition.

Now each product's share of its category is easy: \`revenue * 1.0 / cat_total\`. Atlas: 300 ÷ 800 = 0.375. (The \`* 1.0\` stops SQLite doing whole-number division; more on that in the traps.)`,words:["PARTITION BY","window","partition"],quiz:{q:"Using the table above, what is Echo's share of games revenue?",options:["250 ÷ 1350, about 0.19","250 ÷ 800, about 0.31","250 ÷ 550, about 0.45"],answer:2,why:"Echo is in games, so its category total (cat_total) is 550. 250 ÷ 550 is about 0.455. 1350 is the total of everything, not just games."}},{emoji:"🔧",title:"Anatomy of the OVER clause",explain:{what:"The OVER clause is the part in brackets after a window function that defines its window: PARTITION BY, ORDER BY and an optional frame.",how:"PARTITION BY splits rows into slices that never see each other. ORDER BY lines up rows inside each slice. The frame narrows which of those lined-up rows count for the current row.",why:"Every window question is answered by setting these three dials correctly. Most window mistakes come from a missing PARTITION BY, a missing ORDER BY, or the default frame."},body:`Every window function has the same shape:

\`\`\`text
function_name(...) OVER (PARTITION BY some_columns ORDER BY some_columns frame)
\`\`\`

All three parts inside the brackets are optional. Think of them as three dials:

| Part | What it does | Everyday picture |
|---|---|---|
| PARTITION BY | splits rows into independent slices | separate leaderboards for each subject |
| ORDER BY | sorts rows *within* each slice | lining students up by score |
| frame | picks exactly which rows count for the current row | "everyone in front of me in the line" |

A few rules worth knowing now:
- The ORDER BY **inside** OVER only decides the order the window function sees. It doesn't sort the final result; for that you still need an ORDER BY at the end of the query.
- Anything to do with **position** (ranks, "the previous row", "the total so far") needs an ORDER BY inside OVER. "Previous" means nothing without an order.
- The **frame** is the fine-print dial, used by things like running totals. We'll come back to it, because it hides a sneaky trap. 🪤

A quick example of all three working together: *"for each category, each product's revenue rank"* uses \`PARTITION BY category ORDER BY revenue DESC\`. The ranks restart at 1 for games, because games is its own partition.`,words:["OVER","frame"],quiz:{q:"You want each product's rank within its own category. Which OVER clause fits?",options:["`OVER (ORDER BY revenue DESC)`","`OVER (PARTITION BY category)`","`OVER (PARTITION BY category ORDER BY revenue DESC)`"],answer:2,why:"You need separate rankings per category (PARTITION BY category) and an order to rank by (ORDER BY revenue DESC). Without PARTITION BY, all products would share one ranking."}},{emoji:"⏱️",title:"Where windows fit in the order of work",explain:{what:"Evaluation order is the real order the database carries out clauses; window functions are computed during the SELECT step, after WHERE.",how:"FROM, WHERE, GROUP BY and HAVING run first. Only then does SELECT compute window values. So WHERE can't see them, but an outer query reading a CTE can.",why:"This explains the most common window error in interviews (filtering a rank in WHERE) and its usual fix: compute in a CTE, filter outside."},body:`Here's something surprising 🤯: SQL doesn't run your clauses in the order you type them. The database's **evaluation order** is:

\`\`\`text
1. FROM, JOIN   which rows exist to start with
2. WHERE        keep rows where the condition is true
3. GROUP BY     sort surviving rows into groups
4. HAVING       keep groups where the condition is true
5. SELECT       compute output columns  <- window functions happen HERE
6. ORDER BY     sort the output
7. LIMIT        keep the first N rows
\`\`\`

(**HAVING** is a filter on groups after GROUP BY; **LIMIT** keeps only the first few rows.)

Window functions are computed in step 5. Two big consequences:

**1. Windows see only rows that survived WHERE, GROUP BY and HAVING.** So if you GROUP BY first, you can rank the *groups*: \`RANK() OVER (ORDER BY SUM(revenue) DESC)\` with \`GROUP BY category\` ranks books 1 (800) and games 2 (550).

**2. You can't filter on a window result in WHERE.** WHERE ran back at step 2, before the window value existed. SQLite refuses:

\`\`\`text
SELECT name, RANK() OVER (ORDER BY revenue DESC) AS rk
FROM products
WHERE rk <= 3;
-- error: misuse of aliased window function rk
\`\`\`

The fix: compute the window inside a **CTE** (common table expression: a named temporary result written \`WITH name AS (...)\` at the top), then filter in the outer query, where the rank is just an ordinary column:

\`\`\`sql
WITH ranked AS (
  SELECT name, RANK() OVER (ORDER BY revenue DESC) AS rk
  FROM products
)
SELECT name, rk FROM ranked WHERE rk <= 3;
\`\`\``,words:["evaluation order","HAVING","LIMIT","CTE","WITH"],quiz:{q:"Why does `WHERE rk <= 3` fail when rk is a window function in the same query?",options:["Window functions can't use numbers","WHERE runs before SELECT, so rk doesn't exist yet","rk must be written in capitals"],answer:1,why:"WHERE is step 2; window functions are computed in SELECT, step 5. Wrap the query in a CTE and filter in the outer query, where rk is an ordinary column."}},{emoji:"🥇",title:"Three ways to rank: ROW_NUMBER, RANK, DENSE_RANK",explain:{what:"ROW_NUMBER, RANK and DENSE_RANK number rows in order; they differ only on ties. For 300, 200, 200, 100: 1,2,3,4; 1,2,2,4; 1,2,2,3.",how:"ROW_NUMBER counts 1, 2, 3 regardless of ties. RANK gives ties the same number, then jumps by the number of tied rows. DENSE_RANK gives ties the same number and continues with the next whole number.",why:'"Top N" questions give different answers depending on the function, and interviewers test this exact example. ROW_NUMBER without a tiebreaker can also give different answers on different runs.'},body:`The books revenues sorted from biggest are 300, 200, 200, 100. Bloom and Cedar share 200: that's a **tie** (two rows with the same value in the column you sort by). Three ranking functions differ *only* in how they handle ties.

\`\`\`sql
SELECT name, revenue,
       ROW_NUMBER() OVER (ORDER BY revenue DESC) AS row_num,
       RANK()       OVER (ORDER BY revenue DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY revenue DESC) AS dense_rnk
FROM products
WHERE category = 'books';
\`\`\`

WHERE keeps the four books; then each window sorts them by revenue, biggest first.

| name | revenue | row_num | rnk | dense_rnk |
|---|---|---|---|---|
| Atlas | 300 | 1 | 1 | 1 |
| Bloom | 200 | 2 | 2 | 2 |
| Cedar | 200 | 3 | 2 | 2 |
| Drift | 100 | 4 | 4 | 3 |

- **ROW_NUMBER**: every row gets a different number, **1, 2, 3, 4**. Bloom and Cedar tie, so which gets 2 is up to the database and isn't guaranteed to stay the same between runs.
- **RANK**: tied rows share a number, then it **skips**: **1, 2, 2, 4**. Like a race where two runners share silver and nobody gets bronze. 🥈🥈
- **DENSE_RANK**: tied rows share a number and it **doesn't skip**: **1, 2, 2, 3**.

To make ROW_NUMBER repeatable, add a **tiebreaker**: an extra column in the ORDER BY that settles ties, ideally one that's different on every row. \`ORDER BY revenue DESC, name\` puts Bloom before Cedar alphabetically, every time. A result that's the same every run is called **deterministic**.`,words:["tie","ROW_NUMBER","RANK","DENSE_RANK","tiebreaker","deterministic"],quiz:{q:"Scores 90, 80, 80, 80, 70 sorted descending. What does RANK give the 70?",options:["3","5","4"],answer:1,why:"RANK gives the three 80s rank 2, then skips past the places they used up: 2, 3 and 4. So 70 gets 5. DENSE_RANK would give it 3."}},{emoji:"🎯",title:"Top 3 and the tie at the boundary",explain:{what:'The "top N with ties" problem: when rows tie at the cut-off, each ranking function returns a different set of rows.',how:"ROW_NUMBER cuts at exactly N, arbitrarily dropping tied rows unless there's a tiebreaker. RANK and DENSE_RANK give tied rows the same number, so all of them pass the filter.",why:'The "right" answer depends on a business decision, not on SQL. Asking whether ties should be included shows judgement, and interviewers award credit for the question itself.'},body:`Now rank **all seven** products by revenue:

| name | revenue | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|
| Atlas | 300 | 1 | 1 | 1 |
| Echo | 250 | 2 | 2 | 2 |
| Bloom | 200 | 3 | 3 | 3 |
| Cedar | 200 | 4 | 3 | 3 |
| Flint | 150 | 5 | 5 | 4 |
| Gusto | 150 | 6 | 5 | 4 |
| Drift | 100 | 7 | 7 | 5 |

The question: *"top 3 products"*. Bloom and Cedar tie **right at the boundary** (third place).

- **ROW_NUMBER <= 3** returns exactly three rows: Atlas, Echo, and *one* of Bloom or Cedar. The other is silently dropped, and which one could change between runs. 😬 Unless you add a tiebreaker, that's a coin toss in disguise.
- **RANK <= 3** returns four rows: Atlas, Echo, Bloom, Cedar. Ties are kept, so you can get *more than* three rows.
- **DENSE_RANK <= 3** also returns those four here. In general it returns the top three *distinct revenue values*, which could be many rows.

None of these is universally right. It depends on what the business wants. So in an interview, **ask**:

> *"If two products tie for third, should both appear?"*

That question earns credit all by itself, because it shows you know ties exist and change the answer. Then state your choice: ROW_NUMBER with a tiebreaker for *exactly N*; RANK or DENSE_RANK to *keep ties*.

And remember the previous lesson's rule: whichever you pick, compute it in a CTE and filter \`<= 3\` in the outer query, not in the same query's WHERE.`,quiz:{q:"You need EXACTLY two products per category, chosen the same way every run. Which is best?",options:["`DENSE_RANK() ... <= 2`","`ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, name) <= 2`","`RANK() ... <= 2`"],answer:1,why:"ROW_NUMBER guarantees one number per row, so exactly two pass. The `name` tiebreaker makes the choice repeatable. RANK and DENSE_RANK could let three or more through on ties."}},{emoji:"🧩",title:"Worked example: top two per category",explain:{what:"A full top-N-per-group query: rank inside each category in a CTE, then keep ranks 1 and 2 in the outer query.",how:"PARTITION BY category restarts the numbering per category; ORDER BY revenue DESC ranks biggest first; DENSE_RANK keeps ties; the outer WHERE filters the finished rank.",why:'"Top N per group" is one of the most common SQL interview questions. This pattern (window in a CTE, filter outside) solves every variant of it.'},body:`Task: **the top two products by revenue in each category, including ties.** One output row per qualifying product.

**Step 1: rank within each category.** \`PARTITION BY category\` so ranks restart per category, and DENSE_RANK because ties should be included.

\`\`\`sql
WITH ranked AS (
  SELECT category, name, revenue,
         DENSE_RANK() OVER (PARTITION BY category
                            ORDER BY revenue DESC) AS rk
  FROM products
)
SELECT category, name, revenue, rk
FROM ranked
WHERE rk <= 2
ORDER BY category, rk, name;
\`\`\`

Trace the CTE. FROM reads seven rows; no WHERE. In SELECT, the window splits the rows into two partitions and sorts each:

\`\`\`text
books: Atlas 300, Bloom 200, Cedar 200, Drift 100
games: Echo 250, Flint 150, Gusto 150
\`\`\`

DENSE_RANK numbers each partition separately (all seven rows kept):

| category | name | revenue | rk |
|---|---|---|---|
| books | Atlas | 300 | 1 |
| books | Bloom | 200 | 2 |
| books | Cedar | 200 | 2 |
| books | Drift | 100 | 3 |
| games | Echo | 250 | 1 |
| games | Flint | 150 | 2 |
| games | Gusto | 150 | 2 |

**Step 2: filter in the outer query.** \`rk\` is now an ordinary column of \`ranked\`, so WHERE can use it. It keeps rk 1 and 2, which drops only Drift:

| category | name | revenue | rk |
|---|---|---|---|
| books | Atlas | 300 | 1 |
| books | Bloom | 200 | 2 |
| books | Cedar | 200 | 2 |
| games | Echo | 250 | 1 |
| games | Flint | 150 | 2 |
| games | Gusto | 150 | 2 |

Three rows per category, because of ties. If the business wants exactly two, swap in \`ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, name)\`: the \`name\` tiebreaker returns Atlas, Bloom, Echo, Flint every time.`,quiz:{q:"In the same query, what changes if you use RANK instead of DENSE_RANK?",options:["Nothing for this data: both give 1, 2, 2 to the top three of each category","Drift would be included","Only one row per category would return"],answer:0,why:"Within each category the top values are 1, 2, 2 under both functions. They only differ after a tie (Drift is 4 with RANK, 3 with DENSE_RANK), and Drift is excluded either way."}},{emoji:"👀",title:"LAG and LEAD: peeking at neighbours",explain:{what:"LAG returns a column's value from the previous row in the window's order; LEAD returns it from the next row.",how:"The window lines rows up by its ORDER BY. For each row, LAG reaches back a given number of rows (1 by default) and LEAD reaches forward. If there's no row there, you get NULL or a default you supply.",why:`It puts a row's neighbour on the same row, which is exactly what "compared with last month" questions need.`},body:`New table, \`monthly\`, one row per month:

| month | revenue |
|---|---|
| 2026-01 | 100 |
| 2026-02 | 120 |
| 2026-03 | 90 |
| 2026-04 | 135 |

**LAG(col)** fetches the value of \`col\` from the **previous** row in the window's order. **LEAD(col)** fetches it from the **next** row. Like asking the person behind you in a line at a shop, or the person in front, what number is on their ticket. 🎟️

\`\`\`sql
SELECT month, revenue,
       LAG(revenue)  OVER (ORDER BY month) AS prev_revenue,
       LEAD(revenue) OVER (ORDER BY month) AS next_revenue
FROM monthly;
\`\`\`

\`OVER (ORDER BY month)\` lines the months up in date order (text dates in year-month form sort correctly). Then each row reaches one step back, or one step forward:

| month | revenue | prev_revenue | next_revenue |
|---|---|---|---|
| 2026-01 | 100 | NULL | 120 |
| 2026-02 | 120 | 100 | 90 |
| 2026-03 | 90 | 120 | 135 |
| 2026-04 | 135 | 90 | NULL |

January has **no previous row**, so its LAG is NULL. April has no next row, so its LEAD is NULL. Remember these two ends; they matter in a moment.

You can reach further: \`LAG(revenue, 2)\` looks two rows back. And you can give a **default** for when there's no such row: \`LAG(revenue, 1, 0)\` means "one row back, and 0 if there isn't one".

LAG needs an ORDER BY inside OVER. Without an order, "previous" has no meaning.`,words:["LAG","LEAD","default"],quiz:{q:"Using the monthly table, what is `LAG(revenue, 2) OVER (ORDER BY month)` for 2026-04?",options:["90","120","NULL"],answer:1,why:"Two rows back from April is February, whose revenue is 120. One row back (March) would be 90."}},{emoji:"📈",title:"Month-over-month change, by hand",explain:{what:"Month-over-month change is this month's value minus last month's; percent change divides that by last month's value.",how:"LAG(revenue) OVER (ORDER BY month) puts last month's revenue on each row. Subtract it for the change; divide the change by it (using 100.0 to avoid integer division) for the percent change.",why:"It's one of the most common analyst questions. The first row is NULL because there's no previous month, and choosing how to handle that (NULL or a default) is something interviewers ask about."},body:`**Month-over-month** change compares each month with the one before. Two flavours:
- **Change**: this month minus last month.
- **Percent change**: that change divided by last month, times 100.

\`\`\`sql
SELECT month, revenue,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS pct_change,
       LAG(revenue, 1, 0) OVER (ORDER BY month) AS prev_or_zero
FROM monthly;
\`\`\`

Line by line: \`revenue - LAG(...)\` subtracts last month's revenue. The percent line divides that change by last month's revenue and multiplies by \`100.0\`. Writing \`100.0\` (not \`100\`) matters: in SQLite, dividing one whole number by another throws away the decimals, called **integer division**, so a decimal in the sum keeps the fraction. \`ROUND(x, 1)\` rounds to one decimal place.

| month | revenue | change | pct_change | prev_or_zero |
|---|---|---|---|---|
| 2026-01 | 100 | NULL | NULL | 0 |
| 2026-02 | 120 | 20 | 20.0 | 100 |
| 2026-03 | 90 | -30 | -25.0 | 120 |
| 2026-04 | 135 | 45 | 50.0 | 90 |

Check March by hand: 90 − 120 = −30. Then −30 ÷ 120 = −0.25, so **−25%**. April: 135 − 90 = 45, and 45 ÷ 90 = 0.5, so **+50%**.

**The first row.** January has no previous month, so LAG is NULL, and any sum involving NULL is NULL too. You can accept NULL (honest: there *is* no prior month) or supply a default like \`LAG(revenue, 1, 0)\`. But careful ⚠️: with a 0 default, January's change looks like +100 (from nothing!) and its percent change divides by zero. For percentages, NULL is usually the better choice.`,words:["month-over-month","percent change","integer division","ROUND"],quiz:{q:"Revenue goes from 80 one month to 100 the next. What is the percent change?",options:["+20%","+25%","−20%"],answer:1,why:"Change = 100 − 80 = 20. Divide by the PREVIOUS month: 20 ÷ 80 = 0.25, so +25%. Dividing by the new month (20 ÷ 100) gives the tempting but wrong 20%."}},{emoji:"🪞",title:"Why LAG beats a self-join",explain:{what:"Using LAG instead of a self-join to put the previous period's value next to the current one.",how:"The self-join matches each row to another copy of the table using date arithmetic in the join condition. LAG simply reads the value one row back in the window's ORDER BY.",why:"LAG is clearer, reads the data once instead of twice, and has no fiddly date sums that can break, so it's easier to write, check and explain."},body:`Before window functions, people solved "previous month" with a **self-join**. A **join** pairs rows from two tables where a condition matches; a self-join joins a table to a copy of *itself*.

\`\`\`sql
SELECT cur.month, cur.revenue, prev.revenue AS prev_revenue
FROM monthly cur
LEFT JOIN monthly prev
  ON prev.month = strftime('%Y-%m', date(cur.month || '-01', '-1 month'));
\`\`\`

What it does: \`monthly cur\` and \`monthly prev\` are two copies of the table with nicknames. The ON line is the matching rule: prev's month must equal cur's month minus one month. To compute that, it glues \`-01\` on to make a full date (\`||\` joins text), \`date(..., '-1 month')\` steps back a month, and \`strftime('%Y-%m', ...)\` trims it back to year-month. A **LEFT JOIN** keeps every \`cur\` row even with no match (January gets NULL).

It gives the same \`prev_revenue\` column as LAG: NULL, 100, 120, 90. But compare:

| | Self-join | LAG |
|---|---|---|
| Reads the table | twice (two copies) | once |
| Date arithmetic in the matching rule | yes, fiddly | none |
| Breaks if months are stored awkwardly | easily | no, it just uses the order |
| Lines of logic | several | one |

LAG says what you mean, *"the previous row"*, in one readable line and goes through the data **once**. The self-join makes the database match every row against a copy of the table using a calculated date, which is slower and easier to get wrong.

In an interview, if you see "compared with the previous period", reach for LAG and say why. 🚀`,words:["join","self-join","LEFT JOIN"],quiz:{q:"Which is a real advantage of LAG over the self-join for month-over-month?",options:["LAG never returns NULL","LAG reads the data once and needs no date arithmetic in a join condition","LAG works without any ORDER BY"],answer:1,why:"LAG still returns NULL for the first row, and it does need ORDER BY. Its real advantages are one pass over the data and no date sums in the matching rule."}},{emoji:"➕",title:"Running totals and frames",explain:{what:'A running total is a sum of all rows so far; the frame ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW defines "so far".',how:"ORDER BY lines the rows up. For each row, the frame selects rows from the first one up to the current one, and SUM adds just those.",why:'Running totals and "cumulative" figures are classic analyst questions. Writing the frame explicitly makes the meaning exact and avoids the tie trap.'},body:`A **running total** (or cumulative total) is the total *so far*: each row shows the sum of itself and everything before it. Like a bank balance after each payment. 🏦

\`\`\`sql
SELECT month, revenue,
       SUM(revenue) OVER (ORDER BY month
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative
FROM monthly;
\`\`\`

The new part is the **frame**: within the lined-up rows, *which* ones count for the current row.
- **ROWS** means "count actual rows by position".
- **UNBOUNDED PRECEDING** means "from the very first row of the partition".
- **CURRENT ROW** means "up to and including this row".

So: "add up from the first row to this one".

| month | revenue | sum so far | cumulative |
|---|---|---|---|
| 2026-01 | 100 | 100 | 100 |
| 2026-02 | 120 | 100 + 120 | 220 |
| 2026-03 | 90 | 100 + 120 + 90 | 310 |
| 2026-04 | 135 | 310 + 135 | 445 |

Running totals **always need an ORDER BY** inside OVER. Without it there is no "so far", because the database doesn't know which rows came first.

Add \`PARTITION BY\` and the total restarts for each group. \`SUM(revenue) OVER (PARTITION BY category ORDER BY revenue DESC, name ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)\` on products gives books 300, 500, 700, 800 and then starts again for games: 250, 400, 550.

You might ask: why spell out the long ROWS phrase? If you leave the frame out, SQL quietly uses a *different* default frame. Usually you don't notice. But with ties, it catches you out. 🪤 Next.`,words:["running total","ROWS","UNBOUNDED PRECEDING","CURRENT ROW"],quiz:{q:"Using the monthly running total, what would April's value be if April's revenue were 200 instead of 135?",options:["510","445","335"],answer:0,why:"The total up to March is 310. Adding April's 200 gives 510. The earlier rows don't change, because each row only adds rows up to itself."}},{emoji:"👯",title:"The tie trap in running totals",explain:{what:"The default window frame with ORDER BY is RANGE, which treats tied rows (peers) as one block, so tied rows show the same running total.",how:"RANGE includes every row whose ORDER BY value is less than or equal to the current one, so both 09:30 orders include each other (10 + 20 + 30 = 60). ROWS counts by position instead, stopping exactly at the current row.",why:"The result looks plausible but is wrong, and there's no error. Writing ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW plus a tiebreaker is the safe habit interviewers look for."},body:`Four orders, two sharing a timestamp:

| id | created_at | amount |
|---|---|---|
| 1 | 2026-03-01 09:00 | 10 |
| 2 | 2026-03-01 09:30 | 20 |
| 3 | 2026-03-01 09:30 | 30 |
| 4 | 2026-03-01 10:00 | 40 |

\`\`\`sql
SELECT id, amount,
       SUM(amount) OVER (ORDER BY created_at) AS running_default,
       SUM(amount) OVER (ORDER BY created_at, id
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_rows
FROM orders;
\`\`\`

| id | amount | running_default | running_rows |
|---|---|---|---|
| 1 | 10 | 10 | 10 |
| 2 | 20 | **60** | 30 |
| 3 | 30 | 60 | 60 |
| 4 | 40 | 100 | 100 |

Order 2 shows **60**, not 30! 😱 Why?

When a window has ORDER BY but **no frame**, SQL uses the default \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`. **RANGE** works on *values*, not positions: *"every row whose created_at is less than or equal to mine"*. Orders 2 and 3 share 09:30, so they are **peers** (rows tied on the ORDER BY value), and each one's frame includes the other. Both get 10 + 20 + 30 = 60. The total jumps by 50 at once, and order 2's line counts order 3 before it "happened". It looks double counted.

**The fix has two parts:**
1. \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`: count physical rows up to *this exact row*.
2. \`ORDER BY created_at, id\`: a tiebreaker so the order of tied rows is fixed. (Without it, ROWS would still pick *some* order for 2 and 3, just not a guaranteed one.)

Now order 2 gets 10 + 20 = 30 and order 3 gets 60. ✅`,words:["RANGE","peers"],quiz:{q:"Three orders at 09:00 (5), 09:00 (5) and 10:00 (10). With `SUM(amount) OVER (ORDER BY time)` and no frame, what does the first row show?",options:["5","10","20"],answer:1,why:"The default RANGE frame includes both 09:00 peers, so the first row shows 5 + 5 = 10. With ROWS and a tiebreaker, it would show 5."}},{emoji:"〰️",title:"Moving averages: a sliding frame",explain:{what:"A moving average averages each row together with a fixed number of neighbouring rows, using a sliding frame such as ROWS BETWEEN 1 PRECEDING AND CURRENT ROW.",how:"For each row, the frame picks the current row plus the chosen number of rows before it; AVG averages just those. As you move down, the frame slides along.",why:"Moving averages smooth noisy daily or monthly numbers so trends are easier to see. It shows the frame is a general tool, not just for running totals."},body:`Frames don't have to start at the very first row. A **moving average** (or rolling average) averages each row with a few neighbours, smoothing out bumpy numbers. Weather reports do this: "the 7-day average temperature". 🌡️

\`\`\`sql
SELECT month, revenue,
       AVG(revenue) OVER (ORDER BY month
                          ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS avg_2_months
FROM monthly;
\`\`\`

\`ROWS BETWEEN 1 PRECEDING AND CURRENT ROW\` means "this row and the one just before it". The frame **slides** down the table like a two-row magnifying glass:

| month | revenue | rows in frame | avg_2_months |
|---|---|---|---|
| 2026-01 | 100 | 100 | 100.0 |
| 2026-02 | 120 | 100, 120 | 110.0 |
| 2026-03 | 90 | 120, 90 | 105.0 |
| 2026-04 | 135 | 90, 135 | 112.5 |

Check March: (120 + 90) ÷ 2 = 210 ÷ 2 = 105. Notice January: there's no row before it, so the frame holds just one row and the "average" is simply 100. That's worth mentioning if asked: the first rows of a moving average use fewer values.

For a 7-day moving average on daily data you'd write \`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\` (six before plus today makes seven).

So the frame dial gives you a whole family of tools from one idea:

| Frame | Gives |
|---|---|
| UNBOUNDED PRECEDING to CURRENT ROW | running total |
| 6 PRECEDING to CURRENT ROW | 7-row moving window |
| no ORDER BY, no frame | whole partition (like the category total) |`,words:["moving average"],quiz:{q:"With `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW`, what is the moving average for 2026-04 if its revenue were 110?",options:["100","112.5","110"],answer:0,why:"The frame is March (90) and April (110). (90 + 110) ÷ 2 = 200 ÷ 2 = 100."}},{emoji:"🏝️",title:"Gaps and islands: spotting streaks",explain:{what:"Gaps and islands is a trick for finding runs of consecutive values (islands) separated by missing ones (gaps), such as login streaks.",how:"Number each user's days in order with ROW_NUMBER and subtract that number of days from the date. Within a run of consecutive days the result (the anchor) stays constant; after a gap it changes.",why:"Streak questions look hard, but once every island has a shared anchor, an ordinary GROUP BY can count each streak. Naming the technique impresses interviewers."},body:`Classic question: *"Find users who logged in on three or more consecutive days."* A run of consecutive days is a **streak**. Table \`logins\`: user 1 on May 1, 2, 3 and 5; user 2 on May 1, 3 and 4.

Think of each user's login days as dots on a calendar. Runs of neighbouring dots are **islands**; missing days are **gaps**. The challenge: give every island its own label, so we can count its days.

**The trick** 🪄: number each user's login days 1, 2, 3... in date order (with ROW_NUMBER), then **subtract that many days from the date**. Inside a streak, the date and the row number both go up by exactly 1 each step, so the result stays the same. A gap makes the date jump by more than the number, so the result changes. Call the result the **anchor**.

| user_id | day | rn | day minus rn days |
|---|---|---|---|
| 1 | 2026-05-01 | 1 | 2026-04-30 |
| 1 | 2026-05-02 | 2 | 2026-04-30 |
| 1 | 2026-05-03 | 3 | 2026-04-30 |
| 1 | 2026-05-05 | 4 | 2026-05-01 |
| 2 | 2026-05-01 | 1 | 2026-04-30 |
| 2 | 2026-05-03 | 2 | 2026-05-01 |
| 2 | 2026-05-04 | 3 | 2026-05-01 |

Check the first row: May 1 minus 1 day is April 30. Row 2: May 2 minus 2 days is also April 30. Row 4: May 5 minus 4 days is May 1, a new anchor, because May 4 was missing.

So user 1 has an island of 3 days (anchor April 30) and an island of 1 day. User 2 has islands of 1 day and 2 days. Same user + same anchor = same streak. Now we just need to group and count, which is the next step.`,words:["streak","gaps and islands","anchor"],quiz:{q:"A user logged in on June 10, 11 and 13. Using day minus row number, what are the three anchors?",options:["June 9, June 9, June 10","June 9, June 10, June 11","June 10, June 10, June 10"],answer:0,why:"June 10 − 1 = June 9; June 11 − 2 = June 9; June 13 − 3 = June 10. The first two share an anchor (one island of 2 days); June 13 starts a new island."}},{emoji:"🧮",title:"Gaps and islands in SQL",explain:{what:"The SQL version of gaps and islands: compute the anchor in a CTE, then group by user and anchor to measure each streak.",how:"ROW_NUMBER per user ordered by day, subtract it from the date to get the anchor, GROUP BY user and anchor so each group is one streak, then HAVING COUNT(*) >= 3 keeps long streaks.",why:'It turns a scary "consecutive days" question into a window function plus a GROUP BY you already know. Interviewers often move on as soon as you name the technique correctly.'},body:`Now turn the anchor idea into a query.

\`\`\`sql
WITH numbered AS (
  SELECT user_id, day,
         date(day, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day) || ' days') AS anchor
  FROM logins
)
SELECT user_id, MIN(day) AS streak_start, COUNT(*) AS streak_len
FROM numbered
GROUP BY user_id, anchor
HAVING COUNT(*) >= 3;
\`\`\`

Piece by piece:
- \`ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day)\` numbers each user's days 1, 2, 3... restarting for every user.
- \`'-' || ... || ' days'\` glues text together (\`||\` joins text) to build something like \`'-2 days'\`.
- SQLite's \`date(day, '-2 days')\` moves a date back two days. That gives the anchor.
- The outer query does \`GROUP BY user_id, anchor\`: each group is **one island** for one user.
- \`MIN(day)\` is the first day of the streak; \`COUNT(*)\` is its length.
- \`HAVING COUNT(*) >= 3\` keeps only islands of three or more days. (HAVING, not WHERE, because it tests a group's count.)

Result:

| user_id | streak_start | streak_len |
|---|---|---|
| 1 | 2026-05-01 | 3 |

User 2's longest island is only two days, so they don't appear.

One catch: if a user can log in **twice on the same day**, the duplicate breaks the maths (two rows, same date, different numbers). First reduce to one row per user per day with \`SELECT DISTINCT user_id, day FROM logins\`. **DISTINCT** removes duplicate rows.`,words:["DISTINCT"],quiz:{q:"To find streaks of at least 5 days instead of 3, what do you change?",options:["The PARTITION BY","`HAVING COUNT(*) >= 5`","The ORDER BY inside OVER"],answer:1,why:"Each group is already one streak and COUNT(*) is its length. Only the length test changes: HAVING COUNT(*) >= 5."}},{emoji:"🚧",title:"Traps beginners fall into",body:"The classic slip-ups, and how to dodge each:\n\n1. **Filtering a window column in WHERE.** WHERE runs before SELECT, where windows are computed. Compute in a CTE, filter in the outer query.\n2. **ROW_NUMBER without a tiebreaker.** Tied rows get arbitrary numbers that can change between runs. End the ORDER BY with a column that's different on every row (like `id` or `name`).\n3. **Choosing a ranking function without asking about ties.** State your choice: ROW_NUMBER for exactly N; RANK or DENSE_RANK to keep ties. Ask the interviewer.\n4. **Running total with the default frame.** Tied rows show the same total. Write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` plus a tiebreaker.\n5. **Forgetting LAG's first row.** It's NULL. Decide whether that's fine, or give a default, and think about what a 0 default does to percentages (division by zero, fake +100).\n6. **Forgetting PARTITION BY.** Without it, ranks and LAG run across the whole table. Run `LAG(revenue) OVER (ORDER BY id)` on products and Echo, the first game, gets 100: Drift's revenue, the last *book*! With `PARTITION BY category`, Echo correctly gets NULL.\n7. **Using `100` instead of `100.0` in percentages.** Integer division chops the decimals off.\n8. **Duplicate days in streak questions.** Use DISTINCT first, or the anchors break.",quiz:{q:"`LAG(revenue) OVER (ORDER BY id)` on products gives Echo (first game) the value 100. What's missing?",options:["A frame","`PARTITION BY category`","A DISTINCT"],answer:1,why:"Without PARTITION BY, the window treats all products as one line, so Echo's previous row is Drift, a book. Partitioning by category restarts the line, giving Echo NULL."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Window questions test one big idea: do you know the difference between **collapsing** rows (GROUP BY) and **annotating** them (window functions)?

**Open with the model, out loud:**
> *"I need to keep every product but know its rank within its category, so this is a window function partitioned by category, not a GROUP BY."*

**Then say the details they're listening for:**
- Which ranking function and why: *"DENSE_RANK so ties at second place both appear; if you want exactly two, I'll use ROW_NUMBER with name as a tiebreaker."*
- *"I'll filter on the rank in an outer query, because WHERE runs before window functions."*
- Ask: *"If two tie at the cut-off, should both appear?"*

**Follow-ups to expect, with answers:**
- *"What do ROW_NUMBER, RANK and DENSE_RANK give for 300, 200, 200, 100?"* 1,2,3,4; 1,2,2,4; 1,2,2,3.
- *"Your running total repeats a value on two rows. Why?"* The default RANGE frame includes tied peers; use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and a tiebreaker.
- *"Month-over-month without a self-join?"* LAG(revenue) OVER (ORDER BY month). Change is revenue minus LAG; percent divides by LAG; the first row is NULL unless defaulted.
- *"Why LAG and not a self-join?"* One pass over the data, no date arithmetic in a join, easier to read.

For streak questions, name the technique before coding: *"gaps and islands: date minus row number is constant within a streak."* Interviewers often move on as soon as they hear it. 💪`,quiz:{q:"An interviewer asks for the top 3 products. What's the strongest first move?",options:["Write ROW_NUMBER <= 3 in WHERE straight away","Use GROUP BY product","Ask whether tied products at third place should all appear, then rank in a CTE and filter outside"],answer:2,why:"Asking about ties shows judgement, and filtering in an outer query avoids the WHERE error. ROW_NUMBER in the same WHERE fails, and GROUP BY would collapse rows."}},{emoji:"🏁",title:"Recap: windows, ranks and running totals",body:`Here's what you now know:

- 🪟 A **window function** adds a column computed over related rows and **keeps every row**; GROUP BY collapses rows.
- 🔧 **OVER (PARTITION BY ... ORDER BY ... frame)**: partition separates groups, ORDER BY lines rows up, the frame picks which rows count.
- 🥇 For 300, 200, 200, 100 descending: **ROW_NUMBER 1,2,3,4; RANK 1,2,2,4; DENSE_RANK 1,2,2,3.**
- 🎯 For **top N**, ask whether ties count. ROW_NUMBER without a tiebreaker drops tied rows arbitrarily.
- ⏱️ Windows are computed in the **SELECT** step, after WHERE, so **filter them in an outer query or CTE**.
- 👀 **LAG** reads the previous row: change = value − LAG; percent change = change ÷ LAG. The first row is **NULL** unless you give a default like LAG(revenue, 1, 0).
- 🪞 LAG replaces a **self-join**: one pass, no date arithmetic, clearer.
- ➕ Running totals need ORDER BY. The default frame is **RANGE**, which includes tied peers, so write **ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW** plus a tiebreaker.
- 🏝️ **Gaps and islands**: date minus row number is constant within a streak; group by it.

Next up: the **✅ Check** step. Explain these in your own words and the coach will tell you what you nailed. You've got this! 🎉`,quiz:{q:"Last one! Two orders share a timestamp. What makes a running total count them one at a time?",options:["Removing ORDER BY from the window","ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW plus a tiebreaker in ORDER BY","Using DENSE_RANK"],answer:1,why:"ROWS counts by position, so each row stops at itself, and the tiebreaker fixes the order. Removing ORDER BY would make every row show the grand total."}}],glossary:[{term:"SQL",meaning:"Structured Query Language: the standard language for asking questions of tables of data."},{term:"GROUP BY",meaning:"The SQL clause that puts rows sharing a value into groups and returns one row per group."},{term:"window function",meaning:"A function followed by OVER (...) that computes a value from related rows and adds it to each row, keeping every row."},{term:"database",meaning:"An organised store of data on a computer, kept in tables you can ask questions of."},{term:"table",meaning:"A grid of data in a database, like a spreadsheet: named columns across the top, one row per thing."},{term:"row",meaning:"One line of a table, describing one thing, such as one product."},{term:"column",meaning:"One named field of a table that every row has, such as revenue."},{term:"query",meaning:"A request written in SQL that reads tables and returns a result table."},{term:"SQLite",meaning:"A small, free database program. Its version of SQL is the one used in this lesson."},{term:"clause",meaning:"One chunk of a query starting with a keyword, such as the WHERE part."},{term:"function",meaning:"A named tool that takes some input and gives back a value, such as SUM or ROUND."},{term:"alias",meaning:"A nickname given with AS to a column or table, such as SUM(revenue) AS total."},{term:"ORDER BY",meaning:"Sorts rows. At the end of a query it sorts the result; inside OVER it sets the order a window function sees."},{term:"NULL",meaning:"SQL's marker for a missing value. It means unknown or empty, not zero."},{term:"revenue",meaning:"Money taken in from sales."},{term:"aggregate function",meaning:"A function that turns many values into one, such as SUM, COUNT, AVG, MIN or MAX."},{term:"grain",meaning:"What one row of a table stands for: one product, one category, one month."},{term:"PARTITION BY",meaning:"The part of OVER that splits rows into separate slices; the window function works within each slice."},{term:"window",meaning:"The set of rows a window function looks at when working out the value for the current row."},{term:"partition",meaning:"One slice of rows made by PARTITION BY. Without PARTITION BY, all rows form one partition."},{term:"OVER",meaning:"The keyword, followed by brackets, that turns a function into a window function and defines its window."},{term:"frame",meaning:"Within a partition, the exact rows used for the current row, such as from the first row up to this one."},{term:"evaluation order",meaning:"The order the database really carries out clauses: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT."},{term:"HAVING",meaning:"A filter on groups that runs after GROUP BY, so it can test counts and sums."},{term:"LIMIT",meaning:"Keeps only the first few rows of a result, such as LIMIT 3."},{term:"CTE",meaning:"Common table expression: a named temporary result written at the top of a query and read later like a table."},{term:"WITH",meaning:"The keyword that starts a CTE: WITH name AS (...)."},{term:"tie",meaning:"Two or more rows with the same value in the column you sort by."},{term:"ROW_NUMBER",meaning:"A window function giving every row a different number 1, 2, 3, even when values tie."},{term:"RANK",meaning:"A window function giving tied rows the same number, then skipping: 1, 2, 2, 4."},{term:"DENSE_RANK",meaning:"A window function giving tied rows the same number without skipping: 1, 2, 2, 3."},{term:"tiebreaker",meaning:"An extra sort column that settles ties, ideally one that is different on every row."},{term:"deterministic",meaning:"Giving the same result every time it runs on the same data."},{term:"LAG",meaning:"A window function that returns a column's value from the previous row in the window's order."},{term:"LEAD",meaning:"A window function that returns a column's value from the next row in the window's order."},{term:"default",meaning:"A fallback value used when there is nothing to fetch, such as the 0 in LAG(revenue, 1, 0)."},{term:"month-over-month",meaning:"Comparing each month's figure with the month just before it."},{term:"percent change",meaning:"The change divided by the earlier value, times 100: from 80 to 100 is +25%."},{term:"integer division",meaning:"Dividing one whole number by another; SQLite drops the decimals, so 1 / 3 gives 0."},{term:"ROUND",meaning:"A function that rounds a number to a chosen number of decimal places."},{term:"join",meaning:"Pairing rows from two tables wherever a matching condition is true, so their columns sit side by side."},{term:"self-join",meaning:"Joining a table to a copy of itself, using two different nicknames for the copies."},{term:"LEFT JOIN",meaning:"A join that keeps every row of the left table, filling in NULL where no match is found."},{term:"running total",meaning:"A total so far: each row shows the sum of itself and every row before it."},{term:"ROWS",meaning:"A frame type that counts actual rows by position."},{term:"UNBOUNDED PRECEDING",meaning:"Frame wording meaning from the very first row of the partition."},{term:"CURRENT ROW",meaning:"Frame wording meaning up to and including the row being worked on."},{term:"RANGE",meaning:"A frame type that works on values, so all rows tied on the ORDER BY value are included together. It is the default with ORDER BY."},{term:"peers",meaning:"Rows that tie on the window's ORDER BY value; a RANGE frame treats them as one block."},{term:"moving average",meaning:"An average of each row together with a fixed number of neighbouring rows, sliding along the data."},{term:"streak",meaning:"A run of consecutive days (or other values) with no gaps."},{term:"gaps and islands",meaning:"A technique for finding runs of consecutive values (islands) separated by missing ones (gaps)."},{term:"anchor",meaning:"Here: the date minus the row number. It stays the same for every day in one streak."},{term:"DISTINCT",meaning:"A keyword that removes duplicate rows from a result."}]};export{e as default};
