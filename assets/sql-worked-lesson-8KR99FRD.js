const e={id:"sql-worked-lesson",unitId:"sql",order:1,title:"Set the row grain before writing a query",summary:'Before you write any SQL, decide what one row of your answer stands for: one customer, one order, one day. That decision is called the grain, and most wrong SQL answers come from losing it, either by joining a one-row-per-customer table to a many-rows-per-customer table and double counting, or by grouping when you needed to keep whole rows. This lesson builds the vocabulary from zero and then solves the classic "latest order per customer" question step by step, including ties and customers with no orders.',keyPoints:["A table is a grid of rows and columns; the grain is what one row stands for. Say the grain of every input table and of the answer before writing the query.",`A primary key uniquely identifies a row; a foreign key points at another table's primary key. If a key is unique on one side of a join and repeated on the other, the join is one-to-many and the "one" side gets copied.`,"Summing a customer-level column (like lifetime value) after joining to orders multiplies it by the number of orders. Check uniqueness of the join key on each side, and aggregate orders to the customer grain first, then join.","GROUP BY collapses many rows into one per group and can only return the group key and aggregates such as MAX or COUNT, so it cannot carry the other columns of the latest order.","A window function keeps every row and adds a computed value. ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC) numbers each customer's orders newest first; keep rn = 1 in an outer query.","The second ORDER BY key (id DESC) is a tiebreaker: when two orders share a timestamp it makes exactly one of them number 1, every time.","Start from customers with a LEFT JOIN if customers with no orders must appear (with NULLs); an inner JOIN silently drops them. Decide which the task wants and say it.","SQL runs clauses in the order FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT (window functions here), ORDER BY, not the order you type them."],body:"",resources:[],video:{youtubeId:"D6XNlTfglW4",title:"Intermediate SQL Tutorial | Partition By",channel:"Alex The Analyst"},check:[{q:"The task asks for one row per customer with their latest order. Explain why a GROUP BY on customer_id with MAX(created_at) is not enough, and what you would write instead.",rubric:["GROUP BY collapses rows and cannot carry the other columns of the latest order without extra joins","A window function keeps every row and adds a rank within each customer partition","Use ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC) and filter to 1 in an outer query","The secondary ORDER BY key makes ties deterministic"]},{q:"You join customers to orders and sum a customer-level lifetime value column. Why can the result be wrong, and what do you check before trusting it?",rubric:["A one-to-many join repeats the customer row once per order, multiplying the customer-level value","Check whether the join key is unique on each side before joining","Aggregate orders to the customer grain first, then join","Define what one output row represents before writing the query"]},{q:"Hand-check your latest-order query for a customer with two orders at the same timestamp and a customer with no orders. What should each return and why?",rubric:["Same timestamp: the tiebreaker (id DESC) picks exactly one row rather than two","No orders: the customer only appears if you LEFT JOIN from customers; an INNER join drops them","Decide which behaviour the task wants and state it","Hand-checking edge cases is how you validate the grain"]}],bites:[{emoji:"📓",title:"The shop with two notebooks",body:`A shop keeps two notebooks. 📓📓

- **Notebook 1** has one line per customer: their name, and how much they've spent with the shop over their whole life (their *lifetime value*).
- **Notebook 2** has one line per order: which customer placed it, when, and for how much.

Your manager asks: *"What's the total lifetime value of customers who have ordered?"*

You lay the notebooks side by side and, for every order, copy the customer's line next to it. Ana has two orders, so her lifetime value now appears **twice**. Ben has three orders, so his appears **three times**. You add up the lifetime value column and report a number more than **double** the truth. 😱

The arithmetic was perfect. What went wrong is that you **forgot what one line stood for**.

Computers store business data in exactly these kinds of notebooks, and you ask them questions in a language called SQL. The most useful habit in SQL, and the one interviewers check first, is deciding **before you type anything** what one line of your answer represents. Analysts call this the **grain**. Mixing grains up gives double counting, missing customers, and answers that look fine but are wrong.

**By the end you'll be able to:**
- say the grain of every table and predict how many lines a question returns,
- avoid the double-counting trap,
- write the classic interview question *"latest order for each customer"*, including two orders at the same moment and customers with no orders at all.

Every result shown was really produced by a computer. No guessing. 🎯`,quiz:{q:"Ana (lifetime value 500) has 2 orders and Ben (300) has 3. If you copy each customer's line next to each of their orders and add up lifetime value, what do you get?",options:["800","1,300","1,900"],answer:2,why:"Ana's 500 appears twice (1,000) and Ben's 300 three times (900): 1,900. The true total is 500 + 300 = 800. The copying multiplied the customer numbers."}},{emoji:"🗄️",title:"Databases, tables, rows and columns",explain:{what:"A database stores data in tables of rows and columns, and you ask it questions with SQL queries.",how:"Each table has named columns; each row is one record. A query names a table (FROM) and the columns you want (SELECT), and the database returns a new little table of results.",why:"Almost all business data lives in databases, so reading and writing SQL is a core skill for analysts and developers, and a staple of interviews."},body:`A **database** is a program that stores lots of information in an organised way, so it can be searched later. It keeps data in **tables**: grids with a fixed set of named columns, like one sheet in a spreadsheet. 📊

- A **row** is one line of a table, describing one thing (one customer, one order).
- A **column** is one named field that every row has, such as \`name\`. Every value in a column means the same kind of thing.

Here's our \`customers\` table, the first notebook:

| id | name | lifetime_value |
|---|---|---|
| 1 | Ana | 500 |
| 2 | Ben | 300 |
| 3 | Chi | 200 |

Three rows (one per customer) and three columns.

You ask a database questions in **SQL** (Structured Query Language, often said "sequel"). One question is called a **query**, and the answer to a query is itself a little table of results. The queries in this lesson only *read* data; they never change what's stored.

Different database products speak slightly different versions of SQL, called **dialects**. We use **SQLite**: a small database that comes built into the Python programming language, perfect for practice.

The simplest query asks for everything:

\`\`\`sql
SELECT * FROM customers;
\`\`\`

Clause by clause:
- \`FROM customers\`: *"look in the customers table"*.
- \`SELECT *\`: *"give me every column"* (the \`*\` means "all").
- The \`;\` ends the query.

The result is the whole table above, all 3 rows. Not exciting yet, but every query you'll ever write is built from these pieces. 🧱`,words:["database","table","row","column","SQL","query","queries","dialect","SQLite"],quiz:{q:"How many rows does `SELECT * FROM customers;` return on our table?",options:["3","1","9"],answer:0,why:"`SELECT *` asks for every column and there's no filter, so you get every row: one per customer, 3 in total."}},{emoji:"🔑",title:"Primary keys and foreign keys",explain:{what:"A primary key uniquely identifies each row; a foreign key stores another table's primary key to link rows together.",how:"customers.id is different on every customer row. orders.customer_id holds one of those ids, so each order points at the customer who placed it. Several orders can hold the same customer id.",why:"Keys are how tables connect. Knowing which side's key is unique and which repeats tells you what happens when you combine them."},body:`Here's the second notebook, the \`orders\` table:

| id | customer_id | created_at | amount |
|---|---|---|---|
| 101 | 1 | 2026-01-05 10:00 | 40 |
| 102 | 1 | 2026-02-10 14:30 | 25 |
| 103 | 2 | 2026-01-20 09:15 | 60 |
| 104 | 2 | 2026-03-01 09:00 | 15 |
| 105 | 2 | 2026-03-01 09:00 | 35 |

Two kinds of special column connect the tables:

- A **primary key** is a column whose value is **different on every row**, so it picks out exactly one row. \`customers.id\` and \`orders.id\` are primary keys. (Writing \`orders.id\` means "the \`id\` column of the \`orders\` table".)
- A **foreign key** is a column that stores **another table's primary key**, saying "this row belongs to that row". \`orders.customer_id\` is a foreign key pointing at \`customers.id\`: order 101 belongs to customer 1, Ana.

Look closely: this data has three deliberate details, each a classic **edge case** (an unusual situation where mistakes hide):

| Customer | Orders | Why it's interesting |
|---|---|---|
| Ana (1) | 101, 102 | more than one order |
| Ben (2) | 103, 104, 105 | **104 and 105 have exactly the same time!** ⏰ |
| Chi (3) | none | a customer with **no orders** 👻 |

Interviewers love these three. You'll hand-check every query against them.

Also notice the \`created_at\` column (when the order was placed) is written as \`YYYY-MM-DD HH:MM\`, year first. That's on purpose: written this way, sorting the text alphabetically also sorts the times correctly, because the biggest unit comes first.`,words:["primary key","foreign key","edge case"],quiz:{q:"Order 103 has `customer_id = 2`. Who placed it?",options:["Ana","Chi","Ben"],answer:2,why:"customer_id is a foreign key pointing at customers.id. The customer with id 2 is Ben."}},{emoji:"🌾",title:"Grain: what does one row stand for?",explain:{what:"The grain is what one row of a table or result stands for, such as one customer or one order.",how:"For each input table, name what a row represents and which key is unique. Then decide the grain of the answer before writing the query, so you can check the result has the right number of rows.",why:"Most wrong SQL answers come from losing the grain: double counting after combining tables, or squashing rows you needed to keep."},body:`The **grain** of a table (or of a query's result) is **what one row stands for**. Say it out loud for every table before writing a query:

| Table | Grain | Unique column | Repeating column |
|---|---|---|---|
| \`customers\` | one row per customer | \`id\` | (none) |
| \`orders\` | one row per order | \`id\` | \`customer_id\`: a customer can have many orders |

That last column describes the **relationship** between the tables. One customer row matches many order rows, so it's called **one-to-many**. 👤→📦📦📦

| Customer | Matching order rows |
|---|---|
| Ana | 2 |
| Ben | 3 |
| Chi | 0 |

Grains you'll meet in real work: "one row per customer", "one row per order", "one row per customer per month", "one row per day".

**The golden habit:** before writing any query, decide and say the grain of the **answer**. For the manager's question ("total lifetime value") the answer is one single row. For "each customer's latest order" it's one row per customer, so the result must have exactly as many rows as there are customers you want to show.

Why is this the most important SQL habit? Because almost every wrong answer comes from losing track of the grain, either by:
1. **combining** a one-row-per-customer table with a many-rows-per-customer table and counting things twice, or
2. **squashing** rows together when you needed to keep whole rows.

We'll fall into both traps on purpose, then climb out. 🪤`,words:["grain","one-to-many"],quiz:{q:"What's the grain of the `orders` table?",options:["One row per customer","One row per day","One row per order"],answer:2,why:"Each row of `orders` describes one order, and `id` is unique. `customer_id` repeats, because one customer can place many orders."}},{emoji:"📝",title:"Reading a query clause by clause",explain:{what:"A query is made of clauses (SELECT, FROM, WHERE, ORDER BY) that each do one job.",how:"FROM picks the table, WHERE keeps rows matching a condition, SELECT picks the output columns, and ORDER BY sorts the result, with DESC for biggest first. AS renames things and an alias is a table nickname.",why:"Reading each clause separately turns any query into a series of small, checkable steps instead of a wall of keywords."},body:`A query is built from **clauses**: chunks that each start with a capitalised keyword. Here's one with four:

\`\`\`sql
SELECT name, lifetime_value
FROM customers
WHERE lifetime_value > 250
ORDER BY lifetime_value DESC;
\`\`\`

**Before** (the \`customers\` table):

| id | name | lifetime_value |
|---|---|---|
| 1 | Ana | 500 |
| 2 | Ben | 300 |
| 3 | Chi | 200 |

Clause by clause:
- \`FROM customers\`: start from the customers table.
- \`WHERE lifetime_value > 250\`: keep only rows where this is true. Chi (200) is thrown out.
- \`SELECT name, lifetime_value\`: output just these two columns.
- \`ORDER BY lifetime_value DESC\`: sort the rows; **DESC** means descending, biggest first (**ASC**, ascending, is the default).

**After:**

| name | lifetime_value |
|---|---|
| Ana | 500 |
| Ben | 300 |

Two more pieces you'll see everywhere:
- **\`AS\`** gives something a new name. \`SELECT lifetime_value AS ltv\` outputs the column under the name \`ltv\`.
- An **alias** is a short nickname for a table: \`FROM customers c\` lets you write \`c.name\` instead of \`customers.name\`. Handy when two tables are involved.

A **function** is a named calculation you can use inside a query, like \`SUM(...)\` to add up a column. We'll meet several soon.

Notice something odd: you *read* SELECT first, but the database couldn't possibly pick columns before it knew which table and which rows. That's a big clue about the order queries really run in. 🤔`,words:["clause","DESC","AS","alias","function"],quiz:{q:"Change the WHERE to `lifetime_value > 100`. How many rows come back?",options:["3","2","1"],answer:0,why:"Ana (500), Ben (300) and Chi (200) are all above 100, so all three rows pass the WHERE."}},{emoji:"🔗",title:"Joins: putting two tables side by side",explain:{what:"A join pairs rows from two tables whose key columns match; an inner join keeps only the pairs that match.",how:"For each customer, the database finds every order with that customer_id and outputs one combined row per match. A customer with 3 orders produces 3 rows; one with none produces none.",why:'Joins let you combine facts from different tables, but they change the grain: the "one" side is copied once per matching "many" row.'},body:`A **join** combines two tables by pairing rows whose key columns match, so you can see a customer's name next to their orders.

\`\`\`sql
SELECT c.name, c.lifetime_value, o.id AS order_id
FROM customers c
JOIN orders o ON o.customer_id = c.id;
\`\`\`

Clause by clause:
- \`FROM customers c\`: start from customers, nicknamed \`c\`.
- \`JOIN orders o\`: attach the orders table, nicknamed \`o\`.
- \`ON o.customer_id = c.id\`: the matching rule. Pair each order with the customer whose \`id\` equals the order's \`customer_id\`.
- \`SELECT ...\`: output the name, the lifetime value, and the order id (renamed \`order_id\`).

Plain \`JOIN\` is an **inner join**: only pairs that match are kept.

**Before:** customers (3 rows) and orders (5 rows). **After:**

| name | lifetime_value | order_id |
|---|---|---|
| Ana | 500 | 101 |
| Ana | 500 | 102 |
| Ben | 300 | 103 |
| Ben | 300 | 104 |
| Ben | 300 | 105 |

Count the rows: **5**. Look what happened:
- Ana's row was **copied** once per order (2 times), Ben's 3 times.
- Chi has no matching order, so an inner join **dropped** her entirely. 👻

The join **changed the grain** from one row per customer to one row per order. That's not a mistake in itself; it's exactly what joining a one-to-many relationship does: **the "one" side gets copied** for every match on the "many" side.

The danger comes when you forget that and treat the result as if it were still one row per customer. Next, the order SQL really runs things in, and then we'll walk straight into the trap. 🪤`,words:["join","inner join"],quiz:{q:"If Chi placed one order, how many rows would the join above return?",options:["5","6","4"],answer:1,why:"Every order produces one joined row. Five orders plus Chi's one makes six, and Chi would no longer be dropped."}},{emoji:"🔢",title:"The secret order SQL runs in",explain:{what:"SQL runs a query's clauses in a logical order: FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, not the order you type them.",how:"Each step works on the output of the steps before it. Rows are gathered and filtered first, then grouped, then the output columns are computed, then sorted.",why:"Knowing the order explains which clauses can see which values, such as why WHERE can't filter on something computed in SELECT."},body:`You **type** a query in this order: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY. The database **runs** it in a different, logical order:

\`\`\`text
1. FROM      pick the starting table
2. JOIN      attach rows from other tables by matching keys
3. WHERE     throw away rows that fail a condition
4. GROUP BY  collapse the surviving rows into groups
5. HAVING    throw away groups that fail a condition
6. SELECT    compute the output columns (window functions run here)
7. ORDER BY  sort the final rows
\`\`\`

(GROUP BY, HAVING and window functions are coming up soon. For now, just notice where they sit.)

It's like cooking: you get the ingredients (FROM, JOIN), throw away the bad ones (WHERE), sort them into bowls (GROUP BY), discard bowls you don't want (HAVING), plate up (SELECT), then arrange the plates (ORDER BY). 🍳

Why does this matter? Because **a step can only use what earlier steps produced**. Two consequences you'll hit:

| You try... | Works? | Why |
|---|---|---|
| \`WHERE\` on a column from the table | ✅ | the table exists from step 1 |
| \`WHERE\` on a name you invented in \`SELECT\` | ❌ | WHERE (step 3) runs before SELECT (step 6) creates it |
| \`ORDER BY\` a name from \`SELECT\` | ✅ | ORDER BY (step 7) runs after SELECT |

So if you calculate something in SELECT and then want to filter on it, you have to **wrap** the query and filter in an outer query. We'll need exactly that trick later. Keep this list handy: every query from now on is explained in this order. 📋`,words:["logical order"],quiz:{q:"Which runs first?",options:["WHERE","SELECT","ORDER BY"],answer:0,why:"WHERE is step 3, SELECT step 6, ORDER BY step 7. Rows are filtered before the output columns are computed."}},{emoji:"💥",title:"Trap one: the join that multiplies",explain:{what:"Adding up a customer-level column after joining to orders counts each customer once per order, inflating the total.",how:"The one-to-many join copies each customer row for every matching order. SUM then adds every copy: Ana's 500 twice and Ben's 300 three times, giving 1900 instead of 800.",why:"The query runs without errors and the result looks plausible, so the mistake can quietly reach a report or a decision."},body:`Back to the manager: *total lifetime value of customers who have ordered.* First attempt:

\`\`\`sql
SELECT SUM(c.lifetime_value) AS total_ltv
FROM customers c
JOIN orders o ON o.customer_id = c.id;
\`\`\`

**\`SUM\`** is an **aggregate**: a function that turns many values into one. The common ones are COUNT (how many), SUM (total), MAX (largest), MIN (smallest) and AVG (average).

In the logical order:
1. **FROM** customers (3 rows).
2. **JOIN** orders: the 5-row table from the join section, with Ana copied twice and Ben three times.
3. No WHERE, no GROUP BY, so all 5 rows form one big group.
4. **SELECT** adds up \`lifetime_value\` across those 5 rows.

**Before the SUM** (the joined rows):

| name | lifetime_value | order_id |
|---|---|---|
| Ana | 500 | 101 |
| Ana | 500 | 102 |
| Ben | 300 | 103 |
| Ben | 300 | 104 |
| Ben | 300 | 105 |

**After:**

| total_ltv |
|---|
| 1900 |

The true answer: Ana's 500 + Ben's 300 = **800**. The query said **1900** = 500 × 2 + 300 × 3. A customer-level number got **multiplied by each customer's order count**. 😬

Nothing errored. No warning. The number is simply wrong, and it looks perfectly believable. That's what makes this trap so dangerous: in a real company with thousands of customers, nobody can eyeball that 1900 should have been 800.

**Lesson:** after a one-to-many join, never add up a column from the "one" side. Its values have been copied.`,words:["aggregate","SUM"],quiz:{q:"If Ben had 4 orders instead of 3, what would this query return?",options:["800","2,200","1,900"],answer:1,why:"Ana's 500 × 2 = 1,000, plus Ben's 300 × 4 = 1,200, totals 2,200. The more orders, the bigger the error."}},{emoji:"🧮",title:"GROUP BY, HAVING and the uniqueness check",explain:{what:"GROUP BY collapses rows sharing a value into one row per group; HAVING filters groups. Together they make a quick uniqueness check for a join key.",how:"Group the table by the join key and keep groups with COUNT(*) > 1. Any result row means the key repeats, so a join will copy rows from the other side. No rows means the key is unique.",why:"Checking key uniqueness on both sides before joining tells you in advance whether totals will be multiplied, instead of discovering it in a wrong report."},body:`The defence: **before joining, check whether the join key is unique on each side.** Unique on both sides means one-to-one: nothing gets copied. Repeats on one side mean the other side will be copied.

The check uses **GROUP BY**, which sorts rows into groups that share the same value of some column, then **collapses each group into one output row**.

\`\`\`sql
SELECT customer_id, COUNT(*) AS n
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 1;
\`\`\`

In the logical order:
1. **FROM** orders (the 5 rows).
2. **GROUP BY** customer_id makes one group per distinct value:
\`\`\`text
group customer_id = 1:  orders 101, 102
group customer_id = 2:  orders 103, 104, 105
\`\`\`
3. **HAVING** keeps only groups where the condition is true. **\`COUNT(*)\`** counts the rows in a group. HAVING is like WHERE, but for whole groups, after grouping.
4. **SELECT** outputs the key and the count, named \`n\`.

**After:**

| customer_id | n |
|---|---|
| 1 | 2 |
| 2 | 3 |

**Any row in this result means \`customer_id\` repeats in orders**: the join is one-to-many. Run the same check on \`customers\`, grouping by \`id\`, and you get **zero rows**: each customer appears once.

| Side | Key | Repeats? |
|---|---|---|
| customers | id | no (0 rows from the check) |
| orders | customer_id | **yes** (2 rows from the check) |

Verdict: joining will copy customer rows, so **don't sum a customer column after this join**. A ten-second check that saves a wrong report. ⏱️`,words:["GROUP BY","HAVING","COUNT"],quiz:{q:"You run the uniqueness check on `orders` grouped by `id` (the order's own id). What do you expect?",options:["Zero rows, because id is the primary key and never repeats","Five rows","Two rows"],answer:0,why:"A primary key is different on every row, so no group has more than one row. The check returns nothing: the key is unique."}},{emoji:"🧰",title:"The fix: aggregate first, then join",explain:{what:"To combine customer facts with order facts safely, first aggregate orders to one row per customer, then join.",how:"A CTE groups orders by customer, producing a count and total per customer. Joining that to customers is one-to-one, so nothing is copied. LEFT JOIN keeps customers with no orders, and COALESCE turns their NULLs into 0.",why:"Matching grains before joining means every customer-level number appears exactly once, so totals and averages are correct."},body:`Need customer facts and order facts together? First **squash the orders down to one row per customer**, then join. Now the key is unique on both sides and nothing multiplies.

\`\`\`sql
WITH order_stats AS (
  SELECT customer_id,
         COUNT(*)    AS order_count,
         SUM(amount) AS order_total
  FROM orders
  GROUP BY customer_id
)
SELECT c.name,
       c.lifetime_value,
       COALESCE(s.order_count, 0) AS order_count,
       COALESCE(s.order_total, 0) AS order_total
FROM customers c
LEFT JOIN order_stats s ON s.customer_id = c.id
ORDER BY c.id;
\`\`\`

**\`WITH order_stats AS (...)\`** is a **CTE** (common table expression): a named mini-query whose result the rest of the query can read like a table. Inside it: FROM orders, GROUP BY customer, SELECT the count and total. Its result, one row per customer:

| customer_id | order_count | order_total |
|---|---|---|
| 1 | 2 | 65 |
| 2 | 3 | 110 |

(Ana: 40 + 25 = 65. Ben: 60 + 15 + 35 = 110.)

The main query: FROM customers, then **\`LEFT JOIN\`**: a join that keeps **every row of the left table** (customers), even with no match, filling the right-hand columns with **NULL**, SQL's marker for "no value here" (not zero, not empty text). **\`COALESCE(x, 0)\`** returns the first value that isn't NULL, turning Chi's NULLs into 0. ORDER BY sorts by id.

**After:**

| name | lifetime_value | order_count | order_total |
|---|---|---|---|
| Ana | 500 | 2 | 65 |
| Ben | 300 | 3 | 110 |
| Chi | 200 | 0 | 0 |

One row per customer; every lifetime value appears **once**. ✅

Another safe option for the manager's question: **\`WHERE EXISTS (...)\`** keeps a customer if at least one matching order exists, without copying anything. Average lifetime value of customers who ordered: (500 + 300) ÷ 2 = **400**, whereas AVG after a join gives (500 + 500 + 300 + 300 + 300) ÷ 5 = **380**, wrong. **Rule: aggregate to the grain you want first, then join.**`,words:["CTE","WITH","LEFT JOIN","NULL","COALESCE","EXISTS"],quiz:{q:"In the fixed query, why does Chi appear with 0 orders instead of disappearing?",options:["Because COUNT(*) always returns at least 1","Because LEFT JOIN keeps every customer, and COALESCE turns her NULLs into 0","Because Chi has a hidden order"],answer:1,why:"LEFT JOIN keeps all rows from customers even without a match, putting NULL in the order columns. COALESCE replaces those NULLs with 0."}},{emoji:"🎯",title:"The classic: latest order per customer",explain:{what:"GROUP BY with MAX finds each customer's latest order time, but not the rest of that order's row.",how:"Orders are grouped by customer and MAX(created_at) picks the largest time in each group. The output holds only the group key and that one aggregated value.",why:"The question needs the whole latest row (id, time, amount), so this attempt is incomplete, and it hides the tie between Ben's orders 104 and 105."},body:`The famous interview question: *"Return one row per customer with their latest order: the order id, the time and the amount."*

Say the grain first: **one row per customer**.

Natural first try, GROUP BY with **MAX** (the largest value):

\`\`\`sql
SELECT customer_id, MAX(created_at) AS latest_at
FROM orders
GROUP BY customer_id;
\`\`\`

**Before** (orders):

| id | customer_id | created_at | amount |
|---|---|---|---|
| 101 | 1 | 2026-01-05 10:00 | 40 |
| 102 | 1 | 2026-02-10 14:30 | 25 |
| 103 | 2 | 2026-01-20 09:15 | 60 |
| 104 | 2 | 2026-03-01 09:00 | 15 |
| 105 | 2 | 2026-03-01 09:00 | 35 |

In the logical order: FROM orders; GROUP BY makes one group per customer; SELECT outputs the key and the largest \`created_at\` in each group. (Remember: these year-first times sort correctly as text, so MAX gives the latest.)

**After:**

| customer_id | latest_at |
|---|---|
| 1 | 2026-02-10 14:30 |
| 2 | 2026-03-01 09:00 |

We have the **time** of the latest order. 🎉 But the question also wants the **order id** and **amount**. Which order was it? This result can't tell us.

For Ana it's clear by looking (only order 102 is at 14:30 on 10 Feb). For Ben, two orders, 104 **and** 105, share the latest time. Which one is "the" latest? The question promised one row per customer, so we need a rule.

And notice Chi is missing again: we started from orders, and she has none. 👻

GROUP BY gave us a value. We need a whole **row**. Next: why GROUP BY fundamentally can't give us that.`,words:["MAX"],quiz:{q:"What does `MAX(created_at)` return for customer 1?",options:["2026-01-05 10:00","2026-02-10 14:30","Order 102"],answer:1,why:"MAX returns the largest value in the group, here the latest time. It returns the value, not the order it came from."}},{emoji:"🚫",title:"Why GROUP BY can't carry the rest of the row",explain:{what:"GROUP BY outputs one row per group containing only the group key and aggregates, so it can't bring along the other columns of the latest order.",how:"An aggregate like MAX gives a value, not the row it came from. Adding other columns is rejected by most databases; joining the MAX back to the table returns every row that ties for the maximum.",why:"Both workarounds break the promised grain (or depend on luck), which is why the reliable answer needs a different tool."},body:`GROUP BY **collapses** a group of rows into one output row. The only things it can safely output are:
1. the grouping columns (\`customer_id\`), and
2. aggregates computed over the group (\`MAX(created_at)\`, \`COUNT(*)\`).

\`MAX(created_at)\` is a single value *about* the group. It doesn't remember which row it came from. 🧠❌

**What if you just add \`id\` and \`amount\` to the SELECT?**
- Most databases (**PostgreSQL**, **BigQuery**, **SQL Server**: popular database products) **reject the query** with an error.
- SQLite **accepts it** and borrows values from one of the rows. On our data it returned order **104** for Ben, one of the two tied rows, by a rule you don't control. Never rely on that in an interview.

**The usual workaround:** join the MAX result back to orders on customer and time:

\`\`\`sql
SELECT o.customer_id, o.id, o.created_at, o.amount
FROM orders o
JOIN (SELECT customer_id, MAX(created_at) AS latest_at
      FROM orders GROUP BY customer_id) m
  ON m.customer_id = o.customer_id AND m.latest_at = o.created_at
ORDER BY o.customer_id, o.id;
\`\`\`

The inner query (in brackets, named \`m\`) is the two-row MAX result from before. The join keeps orders whose customer and time match a latest time. **After:**

| customer_id | id | created_at | amount |
|---|---|---|---|
| 1 | 102 | 2026-02-10 14:30 | 25 |
| 2 | 104 | 2026-03-01 09:00 | 15 |
| 2 | 105 | 2026-03-01 09:00 | 35 |

**Ben comes back twice!** Orders 104 and 105 both match his latest time. We promised one row per customer and returned two for Ben: **the grain broke**. 💔 (And Chi's still missing.)

We need a tool that **keeps whole rows** and **numbers them** inside each customer. That tool is a window function.`,words:["PostgreSQL","BigQuery","SQL Server"],quiz:{q:"Why does the join-back workaround return two rows for Ben?",options:["Because orders 104 and 105 both have the latest time, so both match","Because Ben has two customer rows","Because of a typo in the query"],answer:0,why:"The join keeps every order whose time equals the customer's latest time. Two of Ben's orders share that time, so both survive and the grain breaks."}},{emoji:"🪟",title:"Window functions: keep every row, add a number",explain:{what:"A window function adds a computed column to every row using a group of related rows (a partition), without collapsing anything.",how:"ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC) splits orders by customer, sorts each customer's orders newest first with id as a tiebreaker, and numbers them 1, 2, 3.",why:"Every row survives with all its columns, and each customer's latest order is exactly the row numbered 1, which is precisely what GROUP BY couldn't give us."},body:`A **window function** computes a value from a set of related rows but, unlike GROUP BY, **keeps every row** and just adds a new column. 🪟

| Tool | 5 order rows go in... | ...and come out as |
|---|---|---|
| GROUP BY customer | collapsed | 2 rows (one per customer) |
| Window function | kept | 5 rows, each with an extra column |

The set of related rows a window function looks at is the **partition**. "Partition by customer" means each customer's rows are considered separately, as if each customer had their own little table.

The simplest window function is **\`ROW_NUMBER()\`**: it numbers the rows of each partition 1, 2, 3... in an order you choose.

\`\`\`sql
ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC)
\`\`\`

Read it in pieces:

| Piece | Meaning |
|---|---|
| \`ROW_NUMBER()\` | give each row a number |
| \`OVER (...)\` | "this is a window function, and here's the window" |
| \`PARTITION BY customer_id\` | number each customer's orders separately, restarting at 1 |
| \`ORDER BY created_at DESC\` | newest first |
| \`, id DESC\` | **tiebreaker**: if two orders share a time, the larger id comes first |

A **tiebreaker** is a second sorting rule that decides between rows that are equal on the first one. Like a sports league: equal points? Then goal difference decides. ⚽

So each customer's **latest** order gets number **1**. To answer the question, keep only rows numbered 1. And because the tiebreaker leaves no ties, there's **exactly one** row numbered 1 per customer.`,words:["window function","partition","ROW_NUMBER","OVER","PARTITION BY","tiebreaker"],quiz:{q:"How many rows does a window function return when run over the 5-row orders table (with no other filtering)?",options:["2","5","1"],answer:1,why:"Window functions keep every row and just add a column. Five rows in, five rows out, each with its row number."}},{emoji:"🧭",title:"Worked example: numbering each customer's orders",explain:{what:"A hand trace of ROW_NUMBER numbering each customer's orders newest first.",how:"FROM reads the orders; at the SELECT step the rows are split by customer, each group is sorted by time descending then id descending, and numbered from 1; finally ORDER BY sorts the output.",why:"Tracing a tiny example by hand proves the numbering does what you intend, including the tie, before you trust it on millions of rows."},body:`Let's trace the numbering query by hand:

\`\`\`sql
SELECT id, customer_id, created_at, amount,
       ROW_NUMBER() OVER (PARTITION BY customer_id
                          ORDER BY created_at DESC, id DESC) AS rn
FROM orders
ORDER BY customer_id, rn;
\`\`\`

**Step 1, FROM:** read all five orders (the table you've seen). No JOIN, WHERE, GROUP BY or HAVING.

**Step 6, SELECT**, where the window function runs. Split the rows into partitions by \`customer_id\`:

\`\`\`text
partition customer 1: 101 (2026-01-05 10:00), 102 (2026-02-10 14:30)
partition customer 2: 103 (2026-01-20 09:15), 104 (2026-03-01 09:00), 105 (2026-03-01 09:00)
\`\`\`

Within each partition, sort by \`created_at\` descending, then \`id\` descending:

\`\`\`text
customer 1: 102 (Feb 10) comes before 101 (Jan 5)
customer 2: 104 and 105 tie on 2026-03-01 09:00
            tiebreaker id DESC puts 105 before 104
            then 103 (Jan 20)
\`\`\`

Number each sorted partition from 1, calling the new column \`rn\`.

**Step 7, ORDER BY:** sort by customer, then number, for readability.

**After**, every original row kept, plus \`rn\`:

| id | customer_id | created_at | amount | rn |
|---|---|---|---|---|
| 102 | 1 | 2026-02-10 14:30 | 25 | 1 |
| 101 | 1 | 2026-01-05 10:00 | 40 | 2 |
| 105 | 2 | 2026-03-01 09:00 | 35 | 1 |
| 104 | 2 | 2026-03-01 09:00 | 15 | 2 |
| 103 | 2 | 2026-01-20 09:15 | 60 | 3 |

Each customer's latest order now carries **rn = 1**: Ana's 102 and Ben's 105. 🎯 Ben's tie was settled by the tiebreaker, so exactly one of his orders is number 1.`,quiz:{q:"Suppose order 106 for Ana is added at 2026-02-10 14:30, the same time as 102. Which of Ana's orders gets rn = 1?",options:["106, because the tiebreaker id DESC puts the larger id first","102, because it was there first","Both get 1"],answer:0,why:"102 and 106 tie on time, so id DESC decides: 106 is larger, so it comes first and gets number 1. ROW_NUMBER never gives two rows the same number."}},{emoji:"📦",title:"Filter outside: the final latest-order query",explain:{what:"The full answer: number each customer's orders in a CTE, then LEFT JOIN customers to the rows numbered 1.",how:"WHERE can't filter on rn in the same query because WHERE runs before SELECT creates it. So the numbering goes in a CTE, and the outer query starts from customers and joins only rows with rn = 1.",why:"Starting from customers fixes the grain at one row per customer; joining on rn = 1 guarantees at most one order each; LEFT JOIN keeps customers without orders."},body:`Now keep only \`rn = 1\`. Tempting: add \`WHERE rn = 1\` to the same query. SQLite replies:

\`\`\`text
misuse of aliased window function rn
\`\`\`

Why? Remember the logical order: **WHERE is step 3**, but \`rn\` isn't created until **SELECT, step 6**. WHERE can't see it yet. ⏳

So we wrap the numbering query in a CTE and filter **outside** it. We also start from **customers**, so the answer has one row per customer, Chi included:

\`\`\`sql
WITH ranked AS (
  SELECT id, customer_id, created_at, amount,
         ROW_NUMBER() OVER (PARTITION BY customer_id
                            ORDER BY created_at DESC, id DESC) AS rn
  FROM orders
)
SELECT c.id AS customer_id, c.name,
       r.id AS order_id, r.created_at, r.amount
FROM customers c
LEFT JOIN ranked r
  ON r.customer_id = c.id AND r.rn = 1
ORDER BY c.id;
\`\`\`

Clause by clause:
- The CTE \`ranked\` is built first: the five-row numbered table from the last section.
- **FROM** customers: 3 rows. The answer's grain.
- **LEFT JOIN** ranked, matching on customer **and** \`rn = 1\`, so each customer can match **at most one** row. Ana → 102. Ben → 105. Chi → nothing, but LEFT JOIN keeps her with NULLs.
- **SELECT** picks the columns, renaming as needed.
- **ORDER BY** customer id.

**After:**

| customer_id | name | order_id | created_at | amount |
|---|---|---|---|---|
| 1 | Ana | 102 | 2026-02-10 14:30 | 25 |
| 2 | Ben | 105 | 2026-03-01 09:00 | 35 |
| 3 | Chi | NULL | NULL | NULL |

**Three customers in, three rows out. The grain held.** 🏆`,quiz:{q:"Why can't you write `WHERE rn = 1` in the same query that creates `rn`?",options:["Because rn is a reserved word","Because window functions can't be filtered at all","Because WHERE runs before SELECT, so rn doesn't exist yet"],answer:2,why:"Logical order: WHERE is step 3, SELECT (where the window function runs) is step 6. Filter in an outer query instead."}},{emoji:"⚖️",title:"Edge case 1: two orders at the same moment",explain:{what:"A tiebreaker in the window's ORDER BY makes ties resolve to exactly one row, the same one every run.",how:"Sorting by created_at alone leaves 104 and 105 equal, so the database picks one arbitrarily. Adding id DESC (or a business rule like amount DESC, then id DESC) removes every tie, so row 1 is always the same order. RANK instead gives ties the same number.",why:"Reports must give the same answer on the same data. A deterministic tiebreaker prevents results that silently change from run to run."},body:`Hand-check Ben. His orders 104 and 105 were both placed at \`2026-03-01 09:00\`.

**Without the tiebreaker**, \`ORDER BY created_at DESC\` alone sees 104 and 105 as **equal**. ROW_NUMBER still has to give one of them 1 and the other 2, but which one is up to the database, and it can change between runs. 🎲

| Run | Ben's "latest order" without a tiebreaker |
|---|---|
| Monday | 104 |
| Tuesday (same data!) | could be 105 |

A report that shows order 104 today and 105 tomorrow, from unchanged data, destroys trust. 😬

**With \`id DESC\`**, the result is **deterministic**: the same input always gives the same output. It always picks **105** (the higher id), and always **exactly one** row.

What if the business has a better rule, like *"prefer the bigger order"*? Use that column as the tiebreaker, and keep \`id\` last as a final guarantee:

\`\`\`sql
ROW_NUMBER() OVER (PARTITION BY customer_id
                   ORDER BY created_at DESC, amount DESC, id DESC)
\`\`\`

For Ben: 104 (15) and 105 (35) tie on time; \`amount DESC\` puts 105 first. Ben still gets **105**. And if two orders ever shared a time *and* an amount, \`id DESC\` would still settle it, since ids never repeat.

**What if they want both tied orders?** Use **\`RANK()\`** instead of ROW_NUMBER. RANK gives tied rows the **same** number:

| order | ROW_NUMBER | RANK |
|---|---|---|
| 105 | 1 | 1 |
| 104 | 2 | **1** |
| 103 | 3 | 3 |

Then \`rank = 1\` returns both 104 and 105. Choose deliberately and say which you chose. 🗣️`,words:["deterministic","RANK"],quiz:{q:"With `ORDER BY created_at DESC, id DESC`, how many of Ben's orders get number 1?",options:["Exactly one: order 105","Two: 104 and 105","None"],answer:0,why:"The tiebreaker id DESC separates the tied orders, putting 105 first. ROW_NUMBER then gives exactly one row the number 1."}},{emoji:"👻",title:"Edge case 2: the customer with no orders",explain:{what:"A customer with no orders appears only if you start from customers and use a LEFT JOIN; an inner join drops them.",how:"LEFT JOIN keeps every row from the left table, filling unmatched columns with NULL. An inner JOIN keeps only rows that match on both sides, so a customer with no orders vanishes.",why:"Whether to show or drop such customers depends on the question. Noticing the choice and stating it avoids silently wrong reports."},body:`Hand-check Chi. She appears in the answer **only** because the outer query starts from \`customers\` and uses LEFT JOIN.

Change \`LEFT JOIN\` to plain \`JOIN\` (an inner join) and run it again. **After:**

| customer_id | name | order_id | created_at | amount |
|---|---|---|---|---|
| 1 | Ana | 102 | 2026-02-10 14:30 | 25 |
| 2 | Ben | 105 | 2026-03-01 09:00 | 35 |

Chi is **gone**. An inner join keeps only matched pairs, and she has no match. 👋

| Join | Chi in the result? | Her order columns |
|---|---|---|
| \`LEFT JOIN\` from customers | ✅ yes | NULL |
| \`JOIN\` (inner) | ❌ no | (row dropped) |

Which is right? **Neither, by default.** It depends on the task:

| The task says... | You want |
|---|---|
| "List **every customer** with their latest order, if any" | LEFT JOIN, with NULLs for Chi |
| "The latest order of each customer **who has ordered**" | inner JOIN, Chi dropped |

The skill is to **notice the choice, decide, and say it**:
> *"I'm keeping customers with no orders and showing NULLs; tell me if you'd rather drop them."*

This is the real reason to hand-check a tiny input with edge cases. On a million rows, a few missing customers or a few doubled ones are invisible. On three customers, you **see** it instantly. Hand-checking edge cases is how you prove the grain is right before you trust the query on real data. 🔍

Quick prediction practice: \`SELECT * FROM customers c LEFT JOIN orders o ON o.customer_id = c.id\` (no window function) returns how many rows? Ana 2 + Ben 3 + Chi kept once with NULLs = **6**.`,quiz:{q:"How many rows does `SELECT * FROM customers c JOIN orders o ON o.customer_id = c.id` (inner join, no window) return?",options:["6","3","5"],answer:2,why:"An inner join keeps only matches: Ana's 2 orders plus Ben's 3 make 5 rows. Chi has no match, so she's dropped. (A LEFT JOIN would add her back: 6.)"}},{emoji:"🐍",title:"Run it yourself in Python",explain:{what:"Python's built-in sqlite3 tool lets you build these tables and run any query from the lesson on your own computer.",how:'connect(":memory:") makes a temporary database; executescript runs CREATE TABLE and INSERT statements to build the data; execute runs a query; a for loop prints each result row.',why:"Running queries on a tiny dataset is the fastest way to check your understanding and to hand-check edge cases before trusting a query on real data."},body:`You can reproduce every table in this lesson with Python's built-in \`sqlite3\` tool.

\`\`\`python
import sqlite3

con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, lifetime_value INTEGER);
INSERT INTO customers VALUES (1,'Ana',500),(2,'Ben',300),(3,'Chi',200);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, created_at TEXT, amount INTEGER);
INSERT INTO orders VALUES (101,1,'2026-01-05 10:00',40),(102,1,'2026-02-10 14:30',25),
  (103,2,'2026-01-20 09:15',60),(104,2,'2026-03-01 09:00',15),(105,2,'2026-03-01 09:00',35);
""")
query = "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id"
for row in con.execute(query):
    print(row)
\`\`\`

Line by line:
- **\`import\`** brings in a ready-made tool; \`sqlite3\` comes with **Python** (the programming language).
- \`sqlite3.connect(":memory:")\` creates a brand-new, empty database that lives only in the computer's **memory** (its fast, short-term workspace) and vanishes when the program ends. Perfect for practice.
- \`executescript\` runs several SQL statements at once. \`CREATE TABLE\` defines each table's columns, and marks \`id\` as the primary key. \`INSERT INTO ... VALUES\` adds the rows. (\`INTEGER\` means whole number; \`TEXT\` means words.)
- \`query = "..."\` stores a query as text in a **variable** (a name that holds a value).
- \`con.execute(query)\` runs it. The **for loop** repeats once per result row, and **\`print\`** shows it on screen.

Output:

\`\`\`text
(1, 2)
(2, 3)
\`\`\`

Each result row prints as values in round brackets: customer 1 has 2 orders, customer 2 has 3. ✅ Swap in any query from this lesson to check it yourself. That's exactly how the results here were produced.`,words:["import","Python","memory","variable","for loop","print"],quiz:{q:'What does `sqlite3.connect(":memory:")` create?',options:["A permanent database file on disk","A temporary database in memory that disappears when the program ends","A copy of the shop's real database"],answer:1,why:'":memory:" means the database lives only in memory for this run. Great for practice: nothing to clean up afterwards.'}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Not saying the grain.** People start typing SELECT before deciding what one output row means, then patch the result. Write the grain first, as a comment: `-- one row per customer` (in SQL, `--` starts a note the database ignores).\n2. **Summing a "one"-side column after a one-to-many join.** The joined table looks normal, so it\'s easy to miss. Run the uniqueness check on the join key on each side, and aggregate the "many" side first.\n3. **Using GROUP BY plus MAX to fetch a whole row.** MAX gives you a value, not the row it came from. Use ROW_NUMBER in a CTE and filter `rn = 1`.\n4. **Forgetting the tiebreaker.** `ORDER BY created_at DESC` alone leaves ties to chance. Always end the window\'s ORDER BY with a unique column like `id`.\n5. **Filtering a window result in WHERE.** `WHERE rn = 1` in the same query fails, because WHERE runs before SELECT. Filter in an outer query.\n6. **Accidentally dropping customers.** An inner JOIN drops customers with no orders. Start from the table whose rows must all appear, and LEFT JOIN the rest.\n7. **Trusting a big result without a small check.** Hand-check three customers with a tie and a no-orders case before trusting a million rows.',quiz:{q:"A report's total looks too big after a join. What's the most likely cause?",options:["The database is broken",'A one-to-many join copied rows, so a "one"-side number was summed several times',"SUM always rounds up"],answer:1,why:"Joining one customer to many orders copies the customer row per order. Summing a customer column then multiplies it. Check key uniqueness and aggregate first."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Analyst SQL rounds often open with exactly this question, or a cousin: *"most recent login per user"*, *"highest-paid employee per department"*. The interviewer grades your **way of working** as much as your exact wording.

**1. Say the grain out loud first:**
> *"The output is one row per customer. Customers is one row per customer; orders is many per customer, so this is one-to-many."*

**2. Name the tool and why:**
> *"GROUP BY with MAX would give me the timestamp but not the rest of the row, so I'll use ROW_NUMBER partitioned by customer, ordered newest first with id as a tiebreaker, and filter to 1 in an outer query."*

**3. Offer to validate:**
> *"Let me trace a customer with a tie and one with no orders."*

That last line signals you check your own work. 💪

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| *"Two orders with the same timestamp?"* | The tiebreaker returns exactly one, deterministically. If they want both, use RANK, which gives tied rows the same number. |
| *"Customers with no orders?"* | LEFT JOIN from customers keeps them with NULLs; an inner join drops them. Ask which they want. |
| *"Why is this total too big?"* | Probably a one-to-many join duplicating rows. Check key uniqueness on each side, and aggregate first. |
| *"Why not GROUP BY?"* | It collapses rows and can only return the key and aggregates, not the other columns of the latest order. |`,quiz:{q:"The interviewer asks for the latest order per customer. What should you say FIRST?",options:["The output grain: one row per customer, and that orders is many per customer",'"SELECT * FROM orders"',`"I'll use GROUP BY with MAX"`],answer:0,why:"Stating the grain shows you know what the answer must look like, and it drives every later choice: ROW_NUMBER, the tiebreaker and the LEFT JOIN."}},{emoji:"🏁",title:"Recap: guard the grain",body:`- 🌾 **Grain** is what one row stands for. Decide the output grain before writing anything.
- 🔑 **Primary keys** are unique per row; a **foreign key** that repeats means a **one-to-many** join.
- 💥 A one-to-many join **copies the "one" side**, so summing its columns multiplies them (1,900 instead of 800). **Check key uniqueness**, **aggregate the many side first**, then join.
- 🔢 SQL runs **FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY**, in that order.
- 🚫 **GROUP BY** collapses rows and can only return keys and aggregates: it can't carry the rest of the latest row.
- 🪟 \`ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC)\` numbers each customer's orders; filter **\`rn = 1\` in an outer query**.
- ⚖️ The **tiebreaker** makes ties return exactly one row, the same one every time.
- 👻 **LEFT JOIN** from customers keeps customers with no orders (NULLs); an inner join drops them. **State which you chose.**

Next up: the **✅ Check** step, where you'll explain these in your own words. Guard that grain! 🛡️`,quiz:{q:"Last one! What does `id DESC` add to `ORDER BY created_at DESC, id DESC`?",options:["It sorts customers alphabetically","Nothing, it's decoration","A tiebreaker, so orders with the same time still get a fixed, unique order and exactly one row is number 1"],answer:2,why:"Without it, tied times leave the order up to chance. With a unique column last, there are no ties left, so the result is deterministic."}}],glossary:[{term:"database",meaning:"A program that stores lots of information in an organised way so it can be searched later."},{term:"table",meaning:"A grid of data with a fixed set of named columns, like one sheet in a spreadsheet."},{term:"row",meaning:"One line of a table, describing one thing, such as one customer or one order. Also called a record."},{term:"column",meaning:"One named field that every row of a table has, such as name or amount."},{term:"SQL",meaning:"Structured Query Language: the usual language for asking databases questions."},{term:"query",meaning:"A question written in SQL. Its answer is a new little table of results."},{term:"queries",meaning:"The plural of query: questions written in SQL."},{term:"dialect",meaning:"One database product's version of SQL. They share most words but differ in details."},{term:"SQLite",meaning:"A small database that comes built into Python, used for every example in this lesson."},{term:"primary key",meaning:"A column whose value is different on every row, so it picks out exactly one row, like customers.id."},{term:"foreign key",meaning:`A column that stores another table's primary key to say "this row belongs to that row", like orders.customer_id.`},{term:"edge case",meaning:"An unusual situation where mistakes tend to hide, such as a tie or a customer with no orders."},{term:"grain",meaning:"What one row of a table or result stands for: one customer, one order, one day."},{term:"one-to-many",meaning:"A relationship where one row in a table matches many rows in another, like one customer with many orders."},{term:"clause",meaning:"One chunk of a query starting with a keyword, such as FROM customers or WHERE amount > 20."},{term:"DESC",meaning:"Short for descending: sort biggest (or latest) first. ASC, ascending, is the default."},{term:"AS",meaning:"The SQL word that gives an output column a new name, as in SUM(amount) AS total."},{term:"alias",meaning:"A short nickname for a table inside a query, such as c in FROM customers c."},{term:"function",meaning:"A named calculation you use by writing its name with brackets, like SUM(amount) or COALESCE(x, 0)."},{term:"join",meaning:"Combining two tables by pairing rows whose key columns match."},{term:"inner join",meaning:"A join (written plain JOIN) that keeps only pairs that match on both sides. Unmatched rows are dropped."},{term:"logical order",meaning:"The order SQL really runs a query's clauses: FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY."},{term:"aggregate",meaning:"A function that turns many values into one, such as COUNT, SUM, MAX, MIN or AVG."},{term:"SUM",meaning:"An aggregate that adds up the values in a column."},{term:"GROUP BY",meaning:"A clause that sorts rows into groups sharing a value, then collapses each group into one output row."},{term:"HAVING",meaning:"A clause that keeps or throws away whole groups after GROUP BY, like WHERE for groups."},{term:"COUNT",meaning:"An aggregate that counts rows. COUNT(*) counts every row in the group."},{term:"CTE",meaning:"Common table expression: a named temporary result written with WITH name AS (...) that the rest of the query can read like a table."},{term:"WITH",meaning:"The SQL word that starts a CTE, as in WITH ranked AS (...)."},{term:"LEFT JOIN",meaning:"A join that keeps every row of the left table, filling the right-hand columns with NULL when nothing matches."},{term:"NULL",meaning:`SQL's marker for "no value here" or "unknown". It is not zero and not empty text.`},{term:"COALESCE",meaning:"A function that returns the first of its values that isn't NULL: COALESCE(NULL, 0) is 0."},{term:"EXISTS",meaning:"A condition that is true if a small inner query finds at least one row. It checks for a match without copying rows."},{term:"MAX",meaning:"An aggregate that returns the largest value in a column; for times, the latest."},{term:"PostgreSQL",meaning:"A popular, full-featured database product used by many companies."},{term:"BigQuery",meaning:"Google's database product for analysing very large amounts of data."},{term:"SQL Server",meaning:"Microsoft's database product, widely used by businesses."},{term:"window function",meaning:"A function that computes a value from a group of related rows but keeps every row, adding a new column."},{term:"partition",meaning:"The group of related rows a window function looks at, set with PARTITION BY, such as one customer's orders."},{term:"ROW_NUMBER",meaning:"A window function that numbers the rows of each partition 1, 2, 3 in a chosen order, never repeating a number."},{term:"OVER",meaning:"The SQL word that marks a window function and describes its window in brackets."},{term:"PARTITION BY",meaning:"Inside OVER, says which column splits the rows into separate groups for numbering."},{term:"tiebreaker",meaning:"A second sorting rule that decides between rows that are equal on the first, like id DESC after created_at DESC."},{term:"deterministic",meaning:"Giving the same output every time for the same input."},{term:"RANK",meaning:"A window function like ROW_NUMBER, except tied rows get the same number (1, 1, 3)."},{term:"import",meaning:"The Python word that brings in a ready-made tool, such as import sqlite3."},{term:"Python",meaning:"A popular programming language that reads almost like English. It comes with SQLite built in."},{term:"memory",meaning:"The computer's fast, short-term working storage. Data kept only there disappears when the program ends."},{term:"variable",meaning:"A name that holds a value in a program, such as query."},{term:"for loop",meaning:"Python code that repeats its indented lines once for each item, such as each result row."},{term:"print",meaning:"A Python instruction that shows a value on the screen."}]};export{e as default};
