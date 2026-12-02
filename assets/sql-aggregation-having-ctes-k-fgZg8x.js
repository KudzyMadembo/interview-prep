const e={id:"sql-aggregation-having-ctes",unitId:"sql",order:3,title:"Aggregation, HAVING, subqueries and CTEs",summary:'GROUP BY collapses many rows into one row per group so you can compute totals, counts and averages; WHERE filters rows before grouping and HAVING filters groups after. Conditional aggregation (an IF inside a SUM) computes several filtered metrics in one pass, and CTEs let you build a hard question as a chain of small steps, each at its own grain. This lesson explains the order SQL evaluates clauses, uses it to explain aliases and HAVING, and decomposes a "same month last year" question into CTEs.',keyPoints:["SQL evaluates FROM and JOIN, then WHERE, then GROUP BY, then HAVING, then SELECT, then ORDER BY and LIMIT, regardless of the order you type them.","WHERE filters rows before grouping, so it cannot use aggregates or (in standard SQL) SELECT aliases, which do not exist yet. HAVING filters groups after GROUP BY, so it can use aggregates.","Every column in SELECT that is not inside an aggregate must appear in GROUP BY. SQLite tolerates breaking this; other databases and interviewers do not.","Conditional aggregation, such as SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END), builds pivots and funnel counts in a single scan without extra joins.","Integer division truncates in SQLite: 3 / 4 is 0. Multiply by 1.0 or CAST to REAL before dividing.","A scalar subquery returns one value; a subquery in FROM is a temporary table; a CTE (WITH name AS (...)) is a named, readable version of the same idea.","Decompose word problems by grain: one CTE per change of grain (orders, then months, then month paired with the same month a year earlier), then a final filter."],body:"",resources:[{title:"Mode SQL Tutorial: Aggregate functions",url:"https://mode.com/sql-tutorial/sql-aggregate-functions/",type:"course",free:!0},{title:"Mode SQL Tutorial: Subqueries",url:"https://mode.com/sql-tutorial/sql-sub-queries/",type:"course",free:!0},{title:"SQLBolt: queries with aggregates",url:"https://sqlbolt.com/lesson/select_queries_with_aggregates",type:"course",free:!0},{title:"SQLite documentation: WITH clause (CTEs)",url:"https://www.sqlite.org/lang_with.html",type:"article",free:!0}],video:{youtubeId:"UC7uvOqcUTs",title:"CTEs in MySQL | Advanced MySQL Series",channel:"Alex The Analyst"},check:[{q:"Explain the evaluation order of a SQL query and use it to say why you cannot use a SELECT alias in WHERE but can filter aggregates in HAVING.",rubric:["FROM and JOIN, then WHERE, then GROUP BY, then HAVING, then SELECT, then ORDER BY and LIMIT","WHERE runs before SELECT so aliases do not exist yet","HAVING runs after GROUP BY so it can see aggregates","WHERE filters rows; HAVING filters groups"]},{q:"You need paid revenue, refund count and refund rate per month in one pass. Show the idea with conditional aggregation and name the division trap.",rubric:["SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) and SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END)","Conditional aggregation builds pivots and funnels without multiple scans or joins","Integer division truncates (3/4 = 0 in SQLite), so multiply by 1.0 or cast first","Group by the month expression"]},{q:"'Months where the average order value beat the same month last year.' Decompose this into CTEs and say what grain each one has.",rubric:["CTE 1: one row per month with AVG(amount)","CTE 2 or self-join: pair each month with the month twelve periods earlier","Final query compares the two values and filters","One CTE per grain change keeps the query readable and checkable"]}],bites:[{emoji:"🧾",title:"A shoebox full of receipts",body:`Imagine you work at a small online shop. Every time someone buys something, the till prints a slip: who bought it, how much they paid, whether it was later refunded, and the date. After a year you have a shoebox stuffed with slips.

Your manager walks in: *"How much did each customer spend? Which months had lots of refunds? And did this January beat last January?"* 😅

You would not hand over the shoebox. You would:
1. **sort** the slips into piles (one pile per customer, or per month),
2. **add up** each pile and write one summary line per pile,
3. **cross out** piles too small to matter,
4. and finally **compare** one summary line with another (this January against last January).

Computers do exactly this, millions of times faster, using a language called SQL. Each of those four moves has a name you'll learn here: grouping, aggregating, filtering groups, and building a summary you can then question again.

This is the bread and butter of a **data analyst** interview (a data analyst is someone whose job is answering business questions from data). Most medium-difficulty questions are two or three of these moves stacked on top of each other.

**By the end you'll be able to:**
- explain the secret order in which SQL actually reads your request (and why that explains half the rules),
- count, add and average per group, and keep only the groups you want,
- compute several numbers per month in a single sweep,
- dodge a sneaky division trap that produces zeros with no warning,
- and break a scary word problem into small, checkable steps.

No computing background needed. Every word gets explained. Let's open the shoebox! 📦`,words:["data analyst"],quiz:{q:'In the shoebox story, what does "sort the slips into piles, then add up each pile" produce?',options:["One summary line per pile","One line per slip, unchanged","A single number for the whole box"],answer:0,why:"Each pile (say, one customer) gets added up into one summary line. That collapse from many slips to one line per pile is exactly what grouping does in SQL."}},{emoji:"🗄️",title:"Tables, rows, columns and SQL",explain:{what:"A database stores data in tables (grids of rows and columns), and SQL is the language you use to ask those tables questions.",how:"Each row is one thing, each column is one named field. You write a query in SQL; the database reads the tables and hands back a brand-new result table with the answer.",why:"Almost every company keeps its data this way, so SQL is the most-tested skill in analyst interviews. Knowing the vocabulary means every later idea has something solid to stand on."},body:`Before we can ask questions, we need to know where the data lives.

A **database** is an organised store of data kept on a computer, like a super-powered filing cabinet. Inside it, data sits in **tables**. A table is a grid, exactly like a spreadsheet:

- each **row** describes one thing (one sale, one customer),
- each **column** is one named field that every row has (amount, date, status).

Two special kinds of column:
- A **primary key** is a column whose value is different on every row, so it identifies the row. Like a receipt number: no two slips share one.
- A **foreign key** is a column holding *another* table's primary key, so it points at a row over there. A sale's \`customer_id\` would point at a row in a customers table.

To get answers out, you write a **query**: a request, written in **SQL** (said "sequel" or "S-Q-L", short for Structured Query Language), that reads tables and hands back a new **result table**. SQL reads a lot like English: *select these columns from that table where this is true*.

There are several database programs, and each speaks a slightly different version of SQL, called a **dialect** (like British and American English). We use **SQLite**, a small, free database. Every query in this lesson was run in SQLite and every result table shown is its real output.

\`\`\`text
             column  column  column
              ↓       ↓       ↓
row  →  | id | amount | status |
row  →  |  1 |     40 | paid   |
row  →  |  2 |     60 | paid   |
\`\`\``,words:["database","table","row","column","primary key","foreign key","query","SQL","result table","dialect","SQLite"],quiz:{q:"In a table of sales, which column would make a good primary key?",options:["status (paid or refunded)","id (the receipt number)","amount"],answer:1,why:'A primary key must be different on every row. Lots of sales share the status "paid" or the same amount, but each receipt number is unique.'}},{emoji:"🛒",title:"Meet our orders table (and its grain)",explain:{what:"Grain means what one row of a table stands for: one order, one customer, one month.",how:'Look at a table and finish the sentence "each row is one ___". The orders table is one row per order; after we summarise by customer it becomes one row per customer.',why:"Most wrong answers in SQL interviews come from computing at the wrong grain (averaging orders when the question asked about customers). Naming the grain at each step keeps you honest."},body:`Here is the one table we'll use all lesson. It's called \`orders\`, and it has one row per order:

| id | customer_id | amount | status | created_at |
|---|---|---|---|---|
| 1 | 1 | 40 | paid | 2025-01-10 |
| 2 | 2 | 60 | paid | 2025-01-22 |
| 3 | 1 | 30 | refunded | 2025-02-03 |
| 4 | 3 | 50 | paid | 2025-02-14 |
| 5 | 2 | 70 | paid | 2025-02-20 |
| 6 | 1 | 55 | paid | 2026-01-08 |
| 7 | 3 | 45 | paid | 2026-01-19 |
| 8 | 2 | 90 | refunded | 2026-01-25 |
| 9 | 1 | 35 | paid | 2026-02-11 |
| 10 | 3 | 40 | paid | 2026-02-27 |

Three customers, ten orders, two of them refunded (money given back).

**Grain** is the most useful word in this lesson. It means *what one row stands for*. Here the grain is "one order". A monthly summary would have the grain "one month". Whenever you're confused by a query, ask: *what does one row mean right now?*

Dates are stored as text like \`2025-01-10\` (year, month, day). To get just the year and month, SQLite has a **function**: a named tool that takes some input and gives back a value. \`strftime('%Y-%m', created_at)\` takes a date and gives back only its year-month: \`'2025-01-10'\` becomes \`'2025-01'\`. (\`%Y\` means "the year" and \`%m\` means "the month".) We'll use this to group orders by month.`,words:["grain","function","strftime"],quiz:{q:"We turn the orders table into a summary with one row for each month. What is the grain of the summary?",options:["One order","One customer","One month"],answer:2,why:"Grain is what one row stands for. The summary has one row per month, so its grain is the month, even though it was built from order rows."}},{emoji:"🔍",title:"Your first query: SELECT, FROM, WHERE",explain:{what:"SELECT picks the columns to show, FROM names the table to read, and WHERE keeps only the rows that pass a true-or-false test.",how:"The database reads every row of the table named in FROM, checks the WHERE condition on each row on its own, throws away rows where it's false, and shows the SELECT columns of the survivors.",why:"Every query in this lesson is built on these three clauses. And knowing that WHERE judges one row at a time is the key to why it can't do some jobs that HAVING can."},body:"A query is built from **clauses**: chunks that each start with a capitalised SQL word (a **keyword**). The three you need first:\n\n```sql\nSELECT id, amount\nFROM orders\nWHERE status = 'refunded';\n```\n\nClause by clause:\n- `SELECT id, amount` says *which columns to show* in the result. The comma separates them.\n- `FROM orders` says *which table to read*.\n- `WHERE status = 'refunded'` keeps only rows where the **condition** (a true-or-false test) is true. Text values go inside single quotes. The `;` marks the end of the query.\n\nBefore (the 10 rows of `orders`), after:\n\n| id | amount |\n|---|---|\n| 3 | 30 |\n| 8 | 90 |\n\nTen rows went in; WHERE checked each one; only orders 3 and 8 passed the test, and SELECT showed just two of their columns. Notice WHERE works **row by row**: it looks at one row, decides keep or drop, and moves on. It never looks at several rows together. Hold onto that thought; it explains a big rule later.\n\nYou can also give a column a nickname, called an **alias**, with `AS`: `SELECT amount * 2 AS doubled` names the new column `doubled` in the result.",words:["clause","keyword","condition","alias"],quiz:{q:"`SELECT id FROM orders WHERE amount > 60;` How many rows come back?",options:["2","3","4"],answer:0,why:"Check each amount: only 70 (order 5) and 90 (order 8) are bigger than 60. 60 itself is not bigger than 60, so order 2 is out. Two rows."}},{emoji:"🧮",title:"Aggregate functions: many values in, one value out",explain:{what:"An aggregate function turns many values into one: COUNT counts, SUM adds, AVG averages, MIN and MAX find the smallest and biggest.",how:"It walks through all the rows it is given, keeps a running result (a running total, a running count, the smallest so far), and outputs one value at the end. Missing values (NULL) are skipped.",why:'Business questions are almost always about totals, counts and averages, not single rows. Aggregates are how SQL answers "how much" and "how many".'},body:'An **aggregate function** squashes many values into a single value. The five you\'ll use constantly:\n\n| Function | What it does | On all 10 amounts |\n|---|---|---|\n| `COUNT(*)` | counts rows | 10 |\n| `SUM(amount)` | adds them up | 515 |\n| `AVG(amount)` | the average: sum ÷ count | 515 ÷ 10 = 51.5 |\n| `MIN(amount)` | smallest | 30 |\n| `MAX(amount)` | biggest | 90 |\n\nCheck the sum yourself: 40 + 60 + 30 + 50 + 70 + 55 + 45 + 90 + 35 + 40 = 515. \n\n```sql\nSELECT COUNT(*) AS orders, SUM(amount) AS revenue, AVG(amount) AS avg_amount\nFROM orders;\n```\n\nResult: one single row, `10 | 515 | 51.5`. Ten rows went in, one row came out. That\'s what "aggregate" means: gathered together.\n\n**Revenue** just means money taken in, here the sum of amounts. `ROUND(x, 2)` is another function that rounds x to 2 decimal places, so `ROUND(43.3333, 2)` is 43.33.\n\nOne quiet rule: SQL marks a missing value with **NULL** ("nothing here", not zero). Aggregates *skip* NULLs. If one amount were NULL, `SUM` and `AVG` would just ignore that row, and `COUNT(amount)` would not count it (while `COUNT(*)` counts every row, NULL or not).',words:["aggregate function","revenue","ROUND","NULL"],quiz:{q:"Three rows have amounts 10, NULL and 20. What does `AVG(amount)` return?",options:["10","15","NULL"],answer:1,why:"Aggregates skip NULL, so AVG sees only 10 and 20: (10 + 20) ÷ 2 = 15. It would be 10 only if NULL counted as a zero, which it doesn't."}},{emoji:"🗂️",title:"GROUP BY: one pile per customer",explain:{what:"GROUP BY puts rows that share a value (like the same customer_id) into one group, and produces one output row per group.",how:"After WHERE has filtered the rows, the database sorts the survivors into piles by the GROUP BY column. Each aggregate in SELECT is then calculated separately for each pile.",why:'It changes the grain from "one row per order" to "one row per customer" (or month, or product), which is the shape almost every business summary needs.'},body:`Aggregates over the whole table give one row. But the manager asked *per customer*. That's **GROUP BY**: it sorts rows into piles that share a value, and the aggregates then run **once per pile**.

\`\`\`sql
SELECT customer_id,
       COUNT(*)              AS orders,
       SUM(amount)           AS revenue,
       ROUND(AVG(amount), 2) AS avg_order
FROM orders
WHERE status = 'paid'
GROUP BY customer_id;
\`\`\`

Step by step:
1. \`FROM orders\` reads all 10 rows.
2. \`WHERE status = 'paid'\` drops the refunded orders 3 and 8. Eight rows left.
3. \`GROUP BY customer_id\` sorts those eight into piles:

\`\`\`text
customer 1: orders 1 (40), 6 (55), 9 (35)
customer 2: orders 2 (60), 5 (70)
customer 3: orders 4 (50), 7 (45), 10 (40)
\`\`\`

4. \`SELECT\` makes one output row per pile. Customer 1: COUNT is 3, SUM is 40 + 55 + 35 = 130, AVG is 130 ÷ 3 = 43.33.

| customer_id | orders | revenue | avg_order |
|---|---|---|---|
| 1 | 3 | 130 | 43.33 |
| 2 | 2 | 130 | 65.0 |
| 3 | 3 | 135 | 45.0 |

The grain changed: **eight order rows in, three customer rows out.** That collapse is the whole point of GROUP BY. Think of it as sorting receipts into one envelope per customer, then writing a summary on the front of each envelope. 💌`,words:["GROUP BY"],quiz:{q:"Using the same query but with `WHERE status = 'paid'` removed, what is customer 2's revenue?",options:["130","220","160"],answer:1,why:"Without the filter, customer 2 has orders 2 (60), 5 (70) and 8 (90, refunded). 60 + 70 + 90 = 220. The 130 in the table only counted paid orders."}},{emoji:"🚫",title:"The GROUP BY rule: no stray columns",explain:{what:"The rule that each SELECT column must be either a GROUP BY column or wrapped in an aggregate.",how:"After grouping, each group becomes one output row. A grouped column has one value per group, and an aggregate turns many values into one. Any other column has many values and one slot, so the database has nothing sensible to show.",why:"Strict databases refuse such a query, and SQLite silently picks a random-looking value. Interviewers check for this rule because breaking it produces wrong numbers without any warning."},body:`Here's a rule that trips people up: **every column in SELECT must either be listed in GROUP BY or be inside an aggregate.**

Why? Imagine adding \`created_at\` (the order date) to the customer summary:

\`\`\`sql
SELECT customer_id, created_at, SUM(amount) AS revenue
FROM orders
GROUP BY customer_id;
\`\`\`

Customer 1's pile holds four orders with four different dates. The output has room for **one** date. Which one? There's no right answer. The question is meaningless. A column like this, not grouped and not aggregated, is called a **bare column**.

Different databases react differently:
- **PostgreSQL** (a very popular, strict database) refuses with an error.
- **BigQuery** (Google's data warehouse) refuses too.
- **SQLite** shrugs and returns the date from *one* of the rows. In our run it printed \`2025-01-10\` for customer 1, but nothing promises which row you get.

SQLite's leniency is a trap: you get an answer that *looks* fine but means nothing. Treat it as a **bug** (a mistake in code that makes it give wrong results).

How to fix it depends on what you meant:
- If you wanted the first order date, say so with an aggregate: \`MIN(created_at)\`.
- If you wanted one row per customer *per date*, add the column to GROUP BY: \`GROUP BY customer_id, created_at\`.`,words:["bare column","PostgreSQL","bug"],quiz:{q:"Which query follows the GROUP BY rule?",options:["`SELECT customer_id, status, SUM(amount) FROM orders GROUP BY customer_id`","`SELECT customer_id, MAX(created_at) FROM orders GROUP BY customer_id`","`SELECT id, SUM(amount) FROM orders GROUP BY customer_id`"],answer:1,why:"customer_id is grouped and created_at is inside MAX, an aggregate. The other two have a bare column (status or id) that holds several values per customer."}},{emoji:"🧑‍🍳",title:"The secret order SQL really follows",explain:{what:"The logical evaluation order: the order in which the database actually carries out the clauses of a query, which differs from the order you type them.",how:"FROM and JOIN gather rows, WHERE filters rows, GROUP BY makes groups, HAVING filters groups, SELECT computes the output columns and aliases, ORDER BY sorts, LIMIT trims.",why:"Each step can only use what earlier steps produced. That single fact explains why WHERE can't use aggregates or aliases, why HAVING can use aggregates, and why ORDER BY can use aliases."},body:`Here's the twist 🤯: you *type* the clauses in one order, but the database *runs* them in another.

You write: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.

The database evaluates:

\`\`\`text
1. FROM, JOIN   which rows exist to start with
2. WHERE        keep rows where the condition is true
3. GROUP BY     sort surviving rows into groups
4. HAVING       keep groups where the condition is true
5. SELECT       compute output columns and their aliases
6. ORDER BY     sort the output
7. LIMIT        keep the first N rows
\`\`\`

Two new clauses here: **ORDER BY** sorts the result (\`ORDER BY revenue DESC\` puts the biggest first; DESC means descending, high to low), and **LIMIT** keeps only the first few rows (\`LIMIT 3\` keeps three). HAVING and JOIN each get a section of their own soon.

Think of a kitchen. The menu card lists the dish name first, but the cook starts by fetching ingredients (FROM), throws out the bad ones (WHERE), sorts them into bowls (GROUP BY), bins any bowl that's too small (HAVING), and only then plates up and writes the label (SELECT). Finally the waiter lines up the plates (ORDER BY) and carries out the first few (LIMIT).

Why does this matter so much? Because **a clause can only use things that already exist when it runs.** Almost every confusing SQL rule falls out of this one list. Learn it by heart; you'll use it in the next bite straight away.`,words:["evaluation order","ORDER BY","LIMIT"],quiz:{q:"In evaluation order, which comes right after GROUP BY?",options:["SELECT","WHERE","HAVING"],answer:2,why:"The order is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. SELECT is typed first but runs fifth, after HAVING."}},{emoji:"⚖️",title:"WHERE filters rows, HAVING filters groups",explain:{what:"HAVING is a filter on groups; WHERE is a filter on single rows.",how:"WHERE runs at step 2, judging each row alone before any groups exist. HAVING runs at step 4, after GROUP BY, judging each whole group, so it can test COUNT, SUM or AVG of that group.",why:"Putting a condition in the wrong one either errors (an aggregate in WHERE) or changes the meaning. Explaining the difference through evaluation order is a classic interview question."},body:`Now use the evaluation order to explain three rules.

**1. WHERE cannot use aggregates.** WHERE is step 2. Groups don't exist until step 3, so "the sum of this group" has no meaning yet. SQLite rejects \`WHERE SUM(amount) > 100\` with the **error** (a message saying it refuses) \`misuse of aggregate: SUM()\`.

**2. WHERE cannot use a SELECT alias.** Aliases are born in step 5, after WHERE has finished. In **standard SQL** (the official rulebook most databases follow), \`WHERE doubled > 150\` fails when \`doubled\` is defined in SELECT; PostgreSQL rejects it. SQLite is lenient and quietly accepts it, but don't rely on that in an interview. Repeat the expression (\`WHERE amount * 2 > 150\`) or wrap the query in another one.

**3. HAVING can use aggregates.** **HAVING** is a filter that runs at step 4, after groups exist, so it can test each group's totals. (ORDER BY, at step 6, can use aliases for the same reason.)

Example: customers with at least three paid orders.

\`\`\`sql
SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS revenue
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING COUNT(*) >= 3;
\`\`\`

WHERE drops refunded rows (a row-level test). GROUP BY makes three piles. HAVING checks each pile: customer 1 has 3 (kept), customer 2 has 2 (dropped), customer 3 has 3 (kept).

| customer_id | orders | revenue |
|---|---|---|
| 1 | 3 | 130 |
| 3 | 3 | 135 |

The one-sentence version to say out loud: **WHERE filters rows before grouping; HAVING filters groups after.**`,words:["error","standard SQL","HAVING"],quiz:{q:"You want months whose total paid revenue is over 100. Where does `SUM(amount) > 100` go?",options:["In WHERE, because it is a filter","In HAVING, because it tests a group's total","In SELECT"],answer:1,why:"SUM is an aggregate, which only exists after GROUP BY. WHERE runs before grouping, so it can't see sums. HAVING runs after grouping, so it can."}},{emoji:"🔀",title:"CASE: SQL's if-then-else",explain:{what:"CASE is an if-then-else for a single row: it checks conditions in order and produces the value for the first one that is true.",how:"For each row, CASE tests WHEN conditions from top to bottom. The first true one supplies its THEN value; if none is true, the ELSE value is used. END closes it.",why:"It lets a query treat rows differently depending on their contents, which is the building block for computing several filtered totals in one go."},body:`Next tool: **CASE**, SQL's way of saying *if this, then that, otherwise something else*. It looks at one row and produces a value.

\`\`\`sql
SELECT id, status,
       CASE WHEN status = 'paid' THEN amount ELSE 0 END AS paid_amount
FROM orders
WHERE created_at < '2025-03-01';
\`\`\`

Read the CASE out loud: *when the status is paid, give the amount; otherwise give 0; end.* Every CASE finishes with the word \`END\`. (The WHERE keeps only 2025's January and February orders, because text dates in this form compare in calendar order.)

| id | status | paid_amount |
|---|---|---|
| 1 | paid | 40 |
| 2 | paid | 60 |
| 3 | refunded | 0 |
| 4 | paid | 50 |
| 5 | paid | 70 |

Order 3 was refunded, so the CASE gave it 0 instead of its 30.

You can chain several tests: \`CASE WHEN amount >= 60 THEN 'big' WHEN amount >= 40 THEN 'medium' ELSE 'small' END\`. The database checks them top to bottom and uses the first one that's true.

On its own, CASE is a handy labelling tool. But put it *inside* an aggregate and something magical happens. That's the next bite. ✨`,words:["CASE"],quiz:{q:"For an order with amount 45, what does `CASE WHEN amount >= 60 THEN 'big' WHEN amount >= 40 THEN 'medium' ELSE 'small' END` give?",options:["'big'","'small'","'medium'"],answer:2,why:"45 is not >= 60, so the first test fails. 45 is >= 40, so the second test is the first true one and gives 'medium'. The ELSE is never reached."}},{emoji:"🎛️",title:"Conditional aggregation: many numbers, one sweep",explain:{what:"Conditional aggregation means putting a CASE inside an aggregate like SUM, so each row counts towards a total only if it meets a condition.",how:"For every row, the CASE outputs the amount (or 1) when the condition is true and 0 otherwise. SUM adds those up per group: summing amounts gives a filtered total, summing ones gives a count.",why:"You get several filtered metrics per group from a single pass over the table, instead of one query per metric joined together: faster, shorter and easier to check."},body:`Finance wants, **per month**: paid revenue, number of refunds, and total orders. You could write one query per number and stitch the three results together. Or you can use **conditional aggregation**: a CASE inside an aggregate, so each row only contributes if it meets a condition.

\`\`\`sql
SELECT strftime('%Y-%m', created_at) AS month,
       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END)  AS paid_revenue,
       SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END)   AS refunds,
       COUNT(*)                                               AS orders
FROM orders
GROUP BY strftime('%Y-%m', created_at)
ORDER BY month;
\`\`\`

Line by line: the first column turns each date into a month. The first SUM: a paid row gives its amount, any other row gives 0, then SUM adds them, so you get paid revenue. The second SUM gives 1 per refunded row and 0 otherwise, so adding the ones **counts** refunds. \`COUNT(*)\` counts all orders. GROUP BY uses the same month expression, so there's one group per month.

Trace February 2025 (orders 3, 4, 5):

| id | status | paid CASE | refund CASE |
|---|---|---|---|
| 3 | refunded | 0 | 1 |
| 4 | paid | 50 | 0 |
| 5 | paid | 70 | 0 |
| **sum** | | **120** | **1** |

Full result:

| month | paid_revenue | refunds | orders |
|---|---|---|---|
| 2025-01 | 100 | 0 | 2 |
| 2025-02 | 120 | 1 | 3 |
| 2026-01 | 100 | 1 | 3 |
| 2026-02 | 75 | 0 | 2 |

Each **metric** (a number that measures something, like refunds) gets its own column, and the table is read just **once**. The same trick builds a **pivot** (one column per category, like a spreadsheet pivot table) and a **funnel** (counts of people reaching each step, such as \`SUM(CASE WHEN step = 'checkout' THEN 1 ELSE 0 END)\`), with no extra joins.

Shortcut: \`GROUP BY 1\` means "group by the first SELECT column". SQLite accepts it, but name the column out loud so your interviewer follows.`,words:["conditional aggregation","metric","pivot","funnel"],quiz:{q:"Which expression counts paid orders per group?",options:["`SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)`","`SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END)`","`CASE WHEN SUM(status) = 'paid' THEN 1 END`"],answer:0,why:"Giving 1 to each paid row and 0 to others, then summing, counts the paid rows. Summing the amount instead gives paid revenue, not a count."}},{emoji:"🪤",title:"The integer division trap",explain:{what:"Integer division is dividing one whole number by another; SQLite throws away the fractional part, so 1 / 3 gives 0.",how:"When both sides of / are integers, SQLite returns an integer, truncating the result. Multiplying the top by 1.0 (or CAST to REAL) makes it a decimal, so the division keeps the fraction.",why:"Rates and percentages are everywhere in analytics, and this bug silently turns them into zeros. Spotting it, and naming the fix, is a standard interview check."},body:`Now add the **refund rate**: refunds divided by orders. February 2025 had 1 refund out of 3 orders, so it should be one third, about 0.333.

\`\`\`sql
SELECT strftime('%Y-%m', created_at) AS month,
       SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) / COUNT(*) AS rate_wrong,
       ROUND(1.0 * SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) / COUNT(*), 3) AS refund_rate
FROM orders
GROUP BY strftime('%Y-%m', created_at);
\`\`\`

| month | rate_wrong | refund_rate |
|---|---|---|
| 2025-01 | 0 | 0.0 |
| 2025-02 | 0 | 0.333 |
| 2026-01 | 0 | 0.333 |
| 2026-02 | 0 | 0.0 |

\`rate_wrong\` is **0** everywhere! 😱 Why? Both 1 and 3 are **integers** (whole numbers). In SQLite, dividing an integer by an integer **truncates**: it chops off everything after the decimal point. So \`1 / 3\` is 0 and \`3 / 4\` is 0 (and \`7 / 2\` is 3, not 3.5).

The fix: make one side a decimal before dividing. \`1.0 * ...\` multiplies by 1.0, which turns the top into a decimal number (SQLite calls decimal numbers **REAL**), so the division keeps the fraction: \`1.0 * 1 / 3\` is 0.333. \`CAST(x AS REAL)\` does the same job; **CAST** converts a value to another type.

Why do interviewers love this? The broken version gives **no error**, just a column of zeros that looks believable.

A cousin trap: dividing by a count that might be **zero**. PostgreSQL stops with an error; SQLite quietly returns NULL. Writing the bottom as \`NULLIF(COUNT(*), 0)\` makes it NULL everywhere. **NULLIF(a, b)** gives NULL when a equals b, and a otherwise.`,words:["integer","integer division","truncate","REAL","CAST","NULLIF"],quiz:{q:"In SQLite, what does `SELECT 3 / 4, 1.0 * 3 / 4;` return?",options:["0.75 and 0.75","0 and 0.75","0 and 0"],answer:1,why:"3 / 4 is integer ÷ integer, so the 0.75 is truncated to 0. Multiplying by 1.0 first makes the top a decimal, so the second gives 0.75."}},{emoji:"🪆",title:"Subqueries: a query inside a query",explain:{what:"A subquery is a query in brackets inside another query. A scalar subquery returns one value; a correlated subquery refers to the outer row.",how:"The database runs the inner query and uses its result in the outer one. A scalar subquery runs once and acts like a number. A correlated subquery uses the outer row's values, so it is worked out again for each row.",why:"It lets you use an aggregate (like the overall average) inside a row filter, which WHERE alone can't do."},body:`Question: *which orders were above the average order?* You can't write \`WHERE amount > AVG(amount)\`, because WHERE can't use aggregates (remember step 2). The fix is a **subquery**: a whole query in brackets, inside another query.

\`\`\`sql
SELECT id, amount
FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);
\`\`\`

The inner query runs first and returns one number, 51.5 (515 ÷ 10). Then the outer query is effectively \`WHERE amount > 51.5\`:

| id | amount |
|---|---|
| 2 | 60 |
| 5 | 70 |
| 6 | 55 |
| 8 | 90 |

A subquery that returns exactly **one value** like this is a **scalar subquery** ("scalar" just means a single value). You can drop it anywhere a single number fits.

A second kind, the **correlated subquery**, refers to the *outer* row, so conceptually it reruns once for every row:

\`\`\`sql
SELECT id, amount,
       (SELECT MAX(amount) FROM orders o2
        WHERE o2.customer_id = o.customer_id) AS customer_max
FROM orders o;
\`\`\`

Here \`orders o\` gives the outer table the short alias \`o\`, and the inner copy is \`o2\`. For each outer row, the inner query finds the biggest order *of that row's customer*: 55 for customer 1, 90 for customer 2, 50 for customer 3. It's correct, but rerunning per row is often slower and harder to read than the alternatives you'll meet next.`,words:["subquery","scalar subquery","correlated subquery"],quiz:{q:"Using the scalar-subquery idea, how many orders are BELOW the overall average of 51.5?",options:["6","4","5"],answer:0,why:"Ten orders, four are above 51.5 (60, 70, 55, 90), and none equals 51.5, so 10 − 4 = 6 are below: 40, 30, 50, 45, 35 and 40."}},{emoji:"📐",title:"Derived tables: changing the grain",explain:{what:"A derived table is a subquery written in FROM; its result is used as a temporary table by the outer query.",how:"The inner query runs first and produces rows at a new grain (say, one per customer). The outer query then reads those rows like any table, and can aggregate them again.",why:"Many questions need two levels of summarising (total per customer, then average across customers). A derived table lets you aggregate at one grain and use the result at another."},body:`A subquery can also sit in FROM, where it acts as a temporary table. That's called a **derived table**, and it's the workhorse for **changing grain**.

Two questions that sound alike but aren't:
- **"Average order amount"**: the grain is the *order*. \`SELECT AVG(amount) FROM orders\` gives **51.5**.
- **"Average revenue per customer"**: the grain is the *customer*. First total each customer, then average those totals.

\`\`\`sql
SELECT ROUND(AVG(revenue), 2) AS avg_revenue_per_customer
FROM (
  SELECT customer_id, SUM(amount) AS revenue
  FROM orders
  GROUP BY customer_id
) AS per_customer;
\`\`\`

The inner query runs first and builds a little table, one row per customer:

| customer_id | revenue |
|---|---|
| 1 | 160 |
| 2 | 220 |
| 3 | 135 |

(Customer 1: 40 + 30 + 55 + 35 = 160. All statuses count here.) The outer query treats it like any table and averages the column: (160 + 220 + 135) ÷ 3 = 515 ÷ 3 = **171.67**.

Same data, very different answers: 51.5 versus 171.67. Interviewers often ask for the per-customer number and watch whether you accidentally compute the per-order one. 🕵️ Always say the grain of the answer before you write anything.

The \`AS per_customer\` names the derived table. Most databases require a name there, so always give one.`,words:["derived table"],quiz:{q:"Average order amount is 51.5. Why is average revenue per customer (171.67) so much bigger?",options:["Because refunds were removed","Because it averages customer totals, and each customer has several orders","Because AVG rounds up"],answer:1,why:"Each customer total adds up three or four orders, so customer totals are much bigger than single orders. Averaging those totals gives a bigger number. Nothing was removed."}},{emoji:"🏷️",title:"CTEs: give each step a name",explain:{what:"A CTE (common table expression) is a named, temporary result defined at the top of a query with WITH name AS (...), readable later like a table.",how:"Each CTE is a small query. Later CTEs and the final query can read it by name. Several CTEs are separated by commas and run as a chain, each building on earlier ones.",why:"It breaks a hard question into readable steps, each at one grain and each checkable on its own, and it turns aggregates into plain columns a later WHERE can use."},body:`Nested brackets get hard to read fast. A **CTE** (common table expression) is the same idea as a derived table, but **named and written at the top**, using the keyword **WITH**:

\`\`\`sql
WITH per_customer AS (
  SELECT customer_id, SUM(amount) AS revenue
  FROM orders
  GROUP BY customer_id
)
SELECT AVG(revenue) FROM per_customer;
\`\`\`

Clause by clause:
- \`WITH per_customer AS ( ... )\` defines a temporary result called \`per_customer\`. It exists only while this query runs.
- The main query below reads it exactly like a table: \`FROM per_customer\`. The answer is the same 171.67 (before rounding).

You can chain several CTEs, separated by commas, and **each can read the ones before it**:

\`\`\`text
WITH step1 AS ( ... read orders ... ),
     step2 AS ( ... read step1 ... ),
     step3 AS ( ... read step2 ... )
SELECT ... FROM step3;
\`\`\`

Why bother? It's like writing a recipe as numbered steps instead of one enormous sentence. 📝 Each CTE answers **one** small sub-question at **one** grain, has a meaningful name, and can be run on its own to check it. When the final answer looks wrong, you test step 1, then step 2, and find the broken step quickly.

There's a deeper bonus too: once an aggregate is computed inside a CTE, it's an **ordinary column** in that CTE's result, so a later WHERE can filter or compare it freely. You'll see that pay off in the worked example.`,words:["CTE","WITH"],quiz:{q:"In `WITH a AS (...), b AS (...) SELECT ... FROM b`, which statement is true?",options:["b can read a, because a is defined before it","a can read b","Neither can read the other"],answer:0,why:"CTEs form a chain: each can read the ones defined before it. b comes after a, so b may use a. a comes first, so it can't see b."}},{emoji:"🧩",title:"Worked example, part 1: plan by grain",explain:{what:"Decomposing by grain: splitting a word problem into steps, one for each change in what a row means, before writing SQL.",how:"Ask what grain the final answer needs, list the intermediate tables needed to get there (orders, then months, then month-paired-with-last-year), and make each one a CTE.",why:"It turns a scary question into small steps you can check by hand, and saying the plan aloud shows the interviewer clear structure before any syntax."},body:`The question: **"Which months had a higher average order value than the same month last year?"**

**Average order value**, or **AOV**, means the average \`amount\` of the orders placed in a month.

**Step 1: decompose by grain, before writing any SQL.** To **decompose** means to break a big problem into smaller pieces. Say it out loud:

\`\`\`text
CTE 1 monthly : one row per month, with AVG(amount)
CTE 2 paired  : one row per month, next to the same month one year earlier
final         : keep rows where this year's AOV beats last year's
\`\`\`

The grain changes once (orders become months), then we pair rows up. So: two CTEs and a final filter. **One CTE per grain change** is the rule of thumb.

**Step 2: CTE 1, monthly AOV.**

\`\`\`sql
SELECT strftime('%Y-%m', created_at) AS month, AVG(amount) AS aov
FROM orders
GROUP BY strftime('%Y-%m', created_at);
\`\`\`

FROM reads ten orders; GROUP BY makes four month groups; SELECT averages each. Check 2026-01 by hand: orders 6, 7 and 8 are 55, 45 and 90. Total 190, divided by 3 is 63.33.

| month | aov |
|---|---|
| 2025-01 | 50.0 |
| 2025-02 | 50.0 |
| 2026-01 | 63.33 |
| 2026-02 | 37.5 |

(Averages are shown rounded to 2 decimals. 2025-01: (40 + 60) ÷ 2 = 50. 2025-02: (30 + 50 + 70) ÷ 3 = 50. 2026-02: (35 + 40) ÷ 2 = 37.5.)

Ten order rows became four month rows. Now we need each 2026 month to sit next to its 2025 twin, which needs a join.`,words:["AOV","decompose"],quiz:{q:"What should CTE 1 (`monthly`) contain?",options:["One row per order with its month","One row per month with the average amount","One row per customer"],answer:1,why:"The comparison is month against month, so first collapse orders into one row per month, holding AVG(amount). That's the grain change from orders to months."}},{emoji:"🪞",title:"Worked example, part 2: the self-join",explain:{what:"A self-join pairs a table with a copy of itself; here it puts each month beside the same month one year earlier.",how:"Give the two copies different aliases (cur and prev). The ON condition matches prev.month to cur.month moved back one year. An inner join keeps only rows with a match; a LEFT JOIN keeps all left rows and fills gaps with NULL.",why:"Comparing a summary with another summary (this year versus last year) needs both values on the same row. Because the averages were made in an earlier CTE, the final WHERE can compare them as plain columns."},body:`A **join** pairs rows from two tables wherever a condition matches. A **self-join** joins a table to *itself*: here, \`monthly\` joined to \`monthly\`, with one copy called \`cur\` (current) and the other \`prev\`.

\`\`\`sql
WITH monthly AS (
  SELECT strftime('%Y-%m', created_at) AS month, AVG(amount) AS aov
  FROM orders
  GROUP BY strftime('%Y-%m', created_at)
),
paired AS (
  SELECT cur.month, cur.aov, prev.aov AS prev_aov
  FROM monthly cur
  JOIN monthly prev
    ON prev.month = strftime('%Y-%m', date(cur.month || '-01', '-1 year'))
)
SELECT month, ROUND(aov, 2) AS aov, ROUND(prev_aov, 2) AS prev_aov
FROM paired
WHERE aov > prev_aov
ORDER BY month;
\`\`\`

The \`ON\` line is the matching condition. \`||\` glues text together, so \`'2026-01' || '-01'\` is \`'2026-01-01'\`. \`date(..., '-1 year')\` moves that date back a year to \`'2025-01-01'\`, and strftime trims it back to \`'2025-01'\`. So each month finds the same month a year earlier: twelve months back.

If we used a **LEFT JOIN** (keep every row from the left table, even with no match, filling the gaps with NULL), \`paired\` would look like this:

| month | aov | prev_month | prev_aov |
|---|---|---|---|
| 2025-01 | 50.0 | NULL | NULL |
| 2025-02 | 50.0 | NULL | NULL |
| 2026-01 | 63.33 | 2025-01 | 50.0 |
| 2026-02 | 37.5 | 2025-02 | 50.0 |

We used a plain JOIN, an **inner join**, which keeps only rows that *found* a match. The 2025 months have no previous year to compare against, so dropping them is right.

**Final filter:** 63.33 > 50 is true; 37.5 > 50 is false.

| month | aov | prev_aov |
|---|---|---|
| 2026-01 | 63.33 | 50.0 |

Notice the final WHERE compares averages, which WHERE normally can't touch! It's allowed because inside \`paired\`, \`aov\` is just an ordinary column: the aggregating happened in an earlier step. 🎉`,words:["join","self-join","LEFT JOIN","inner join"],quiz:{q:"Suppose 2026-02's AOV had been 52 instead of 37.5. What would the final result show?",options:["Only 2026-01","Only 2026-02","Both 2026-01 and 2026-02"],answer:2,why:"2026-02 would now compare 52 against 50 (February 2025) and pass, joining 2026-01 (63.33 > 50). The 2025 months still have no partner, so they never appear."}},{emoji:"🚧",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **An aggregate in WHERE.** It happens because WHERE is the filter people know first. But WHERE runs before groups exist. Put group conditions in **HAVING**, or in an outer query.
2. **A SELECT alias in WHERE.** SQLite lets it slide; PostgreSQL and other standard engines don't. Repeat the expression, or filter in an outer query or CTE.
3. **Bare columns.** A SELECT column that is neither grouped nor aggregated. SQLite returns some row's value without complaint. Fix: add it to GROUP BY or wrap it in MIN, MAX and so on.
4. **Integer division.** \`refunds / orders\` gives 0. Write \`1.0 * refunds / orders\` or CAST to REAL.
5. **Answering at the wrong grain.** "Average per customer" computed as an average per order (51.5 instead of 171.67). Say the grain of the answer before you start.
6. **One giant query.** Impossible to read or check. Use one CTE per grain change, each runnable on its own.
7. **Dividing by a count that might be zero.** Use \`NULLIF(count, 0)\` on the bottom so you get NULL rather than an error.
8. **Forgetting missing months.** A month with no orders has no rows, so it simply doesn't appear in a GROUP BY result. To show it with a zero, you need a list of all months to LEFT JOIN from.`,quiz:{q:"A colleague's query says `WHERE COUNT(*) > 5 GROUP BY customer_id`. What's the fix?",options:["Change WHERE to ORDER BY","Move the condition to `HAVING COUNT(*) > 5` after GROUP BY","Put COUNT(*) in quotes"],answer:1,why:"COUNT(*) is an aggregate, which only exists after grouping. WHERE runs before GROUP BY, so the condition belongs in HAVING."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Questions arrive in words, not SQL: *"Which products had a higher return rate this quarter than last?"*

**Translate out loud before typing.** For example:
> *"Return rate is returns over orders, so I need one row per product per quarter. I'll build that in a CTE with conditional aggregation, pair each quarter with the previous one in a second CTE, then filter."*

Writing the CTE names and their grains first shows **structure before syntax**, which is exactly what the interviewers are grading.

**Follow-up questions to expect, with answers:**
- *"Why HAVING here and not WHERE?"* The condition is on an aggregate, and HAVING runs after GROUP BY, when groups exist. WHERE filters rows; HAVING filters groups.
- *"Why can't I use this alias in WHERE?"* WHERE runs before SELECT, so the alias doesn't exist yet.
- *"Your rate column is all zeros."* Integer division truncates; multiply by 1.0 first.
- *"What if a month has no orders?"* It won't appear at all; LEFT JOIN from a full list of months to show it as zero.
- *"Can you do it in one pass?"* Yes: conditional aggregation, with a SUM of CASE per metric.

If you use \`GROUP BY 1\`, name the column you mean. And before running anything, check one number by hand (like 190 ÷ 3 = 63.33). That habit impresses people. 💪`,quiz:{q:"Which opening line is strongest in an interview?",options:['"Let me just start typing and see."',`"SQL is easy, it'll be one query."`,'"I need one row per month first, so CTE 1 is monthly averages; CTE 2 pairs each month with last year; then I filter."'],answer:2,why:"It names the steps and the grain of each one before any syntax. That shows you can structure a problem, which is what the interviewer is listening for."}},{emoji:"🏁",title:"Recap: from shoebox to summary",body:`Look at what you can now do:

- 🗄️ **Tables** hold rows and columns; a **query** in SQL returns a new result table. **Grain** = what one row means.
- 🧑‍🍳 **Evaluation order**: FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT, whatever order you type them in.
- ⚖️ **WHERE filters rows** before grouping, so it can't use aggregates or (in standard SQL) SELECT aliases. **HAVING filters groups** after GROUP BY, so it can.
- 🗂️ **GROUP BY** makes one row per group; every non-aggregated SELECT column must be in GROUP BY.
- 🎛️ **Conditional aggregation**, \`SUM(CASE WHEN ... THEN 1 ELSE 0 END)\`, gives several filtered metrics per group in one pass: pivots and funnels without joins.
- 🪤 **Integer division** truncates in SQLite (\`3 / 4\` is 0): multiply by 1.0 or CAST to REAL first.
- 🪆 A **scalar subquery** returns one value; a **derived table** is a subquery in FROM; a **CTE** is a named version written at the top.
- 🧩 Decompose word problems into **one CTE per grain change** (orders, then months, then month paired with last year), then a final filter.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,quiz:{q:"Last one! Which pairing is right?",options:["WHERE filters groups; HAVING filters rows","WHERE filters rows before grouping; HAVING filters groups after","Both run after SELECT"],answer:1,why:"Evaluation order puts WHERE (step 2) before GROUP BY (step 3) and HAVING (step 4) after it. So WHERE sees single rows and HAVING sees whole groups."}}],glossary:[{term:"data analyst",meaning:"Someone whose job is answering business questions using data, often with SQL and spreadsheets."},{term:"database",meaning:"An organised store of data on a computer, kept in tables, that you can ask questions of."},{term:"table",meaning:"A grid of data inside a database, like a spreadsheet: named columns across the top, one row per thing."},{term:"row",meaning:"One line of a table, describing one thing, such as one order."},{term:"column",meaning:"One named field of a table that every row has, such as amount or status."},{term:"primary key",meaning:"A column whose value is different on every row, so it identifies that row, like a receipt number."},{term:"foreign key",meaning:"A column that holds another table's primary key, so it points at a row in that other table."},{term:"query",meaning:"A request written in SQL that reads tables and returns a result table."},{term:"SQL",meaning:"Structured Query Language: the standard language for asking questions of tables in a database."},{term:"result table",meaning:"The new table a query hands back as its answer."},{term:"dialect",meaning:"One database program's version of SQL. They share most words but differ in small details."},{term:"SQLite",meaning:"A small, free database program. Its version of SQL is the one used in this lesson."},{term:"grain",meaning:"What one row of a table stands for: one order, one customer, one month."},{term:"function",meaning:"A named tool that takes some input and gives back a value, like ROUND or strftime."},{term:"strftime",meaning:"An SQLite function that formats a date; strftime('%Y-%m', date) keeps just the year and month."},{term:"clause",meaning:"One chunk of a query that starts with a keyword, such as the WHERE part."},{term:"keyword",meaning:"A word with a fixed meaning in SQL, such as SELECT, FROM or WHERE."},{term:"condition",meaning:"A true-or-false test, such as status = 'paid', used to decide which rows or groups to keep."},{term:"alias",meaning:"A nickname given with AS, for a column (SUM(amount) AS revenue) or a table (orders o)."},{term:"aggregate function",meaning:"A function that turns many values into one, such as COUNT, SUM, AVG, MIN or MAX."},{term:"revenue",meaning:"Money taken in from sales; here, the sum of order amounts."},{term:"ROUND",meaning:"A function that rounds a number to a chosen number of decimal places: ROUND(43.333, 2) is 43.33."},{term:"NULL",meaning:"SQL's marker for a missing value. It means unknown or empty, not zero, and aggregates skip it."},{term:"GROUP BY",meaning:"The clause that puts rows sharing a value into groups and outputs one row per group."},{term:"bare column",meaning:"A SELECT column that is neither listed in GROUP BY nor inside an aggregate, so it has no single sensible value."},{term:"PostgreSQL",meaning:"A popular, strict database program. It refuses many sloppy requests that SQLite quietly accepts."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly or give wrong answers."},{term:"evaluation order",meaning:"The order in which the database actually carries out a query's clauses: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT."},{term:"ORDER BY",meaning:"The clause that sorts the result rows; add DESC for biggest first."},{term:"LIMIT",meaning:"The clause that keeps only the first few result rows, such as LIMIT 3."},{term:"error",meaning:"A message the database gives when it refuses to run something, instead of an answer."},{term:"standard SQL",meaning:"The official rulebook for SQL that most database programs follow, with their own small differences."},{term:"HAVING",meaning:"A filter on groups that runs after GROUP BY, so it can test aggregates like COUNT(*) >= 3."},{term:"CASE",meaning:"SQL's if-then-else: CASE WHEN condition THEN value ELSE other END, worked out for each row."},{term:"conditional aggregation",meaning:"Putting a CASE inside an aggregate so each row only counts if it meets a condition, giving several filtered totals at once."},{term:"metric",meaning:"A number that measures something about the business, such as revenue or refund rate."},{term:"pivot",meaning:"A summary with one column per category, like a spreadsheet pivot table."},{term:"funnel",meaning:"Counts of how many people reach each step of a journey, such as visit, basket, checkout."},{term:"integer",meaning:"A whole number with no decimal part, such as 3 or 40."},{term:"integer division",meaning:"Dividing one integer by another. SQLite drops the fractional part, so 1 / 3 gives 0."},{term:"truncate",meaning:"To chop off the part after the decimal point without rounding: 0.75 becomes 0."},{term:"REAL",meaning:"SQLite's name for a decimal number, one that can have a fractional part like 0.333."},{term:"CAST",meaning:"Converts a value to another type, such as CAST(refunds AS REAL) to make a decimal."},{term:"NULLIF",meaning:"NULLIF(a, b) gives NULL when a equals b and gives a otherwise; used to avoid dividing by zero."},{term:"subquery",meaning:"A whole query written in brackets inside another query."},{term:"scalar subquery",meaning:"A subquery that returns exactly one value, so it can be used anywhere a single number fits."},{term:"correlated subquery",meaning:"A subquery that refers to the outer query's current row, so it is worked out again for each row."},{term:"derived table",meaning:"A subquery written in FROM; its result is used as a temporary table."},{term:"CTE",meaning:"Common table expression: a named temporary result written at the top of a query with WITH name AS (...)."},{term:"WITH",meaning:"The keyword that starts one or more CTEs at the top of a query."},{term:"AOV",meaning:"Average order value: the average amount of the orders placed in a period."},{term:"decompose",meaning:"To break a big problem into smaller steps that are each easy to solve and check."},{term:"join",meaning:"Pairing rows from two tables wherever a matching condition is true, so their columns sit side by side."},{term:"self-join",meaning:"Joining a table to a copy of itself, using two different aliases for the two copies."},{term:"LEFT JOIN",meaning:"A join that keeps every row from the left table, filling the right side with NULL when no match is found."},{term:"inner join",meaning:"The plain JOIN: it keeps only the row pairs where a match was found."}]};export{e as default};
