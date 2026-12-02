const e={id:"sql-joins-null-semantics",unitId:"sql",order:2,title:"Joins and NULL semantics",summary:'A join pairs rows from two tables by matching keys, and the join type decides which unmatched rows survive. NULL means "no value", and because any comparison with NULL is unknown rather than true or false, it quietly removes rows from WHERE filters and NOT IN lists. This lesson teaches inner and left joins, how to predict the number of rows a join returns, why a filter in the wrong place turns a left join into an inner join, and how to avoid double counting when one order has several payments.',keyPoints:["An inner JOIN keeps only rows that match on both sides. A LEFT JOIN keeps every row of the left table and fills the right side with NULL where nothing matches.","Predict the row count before running a join. If the key is unique on one side, each row on the other side matches at most once; if it repeats, rows are copied.","SQL uses three-valued logic: true, false and unknown. Any comparison with NULL (including NULL = NULL) is unknown, and WHERE keeps only rows where the condition is true.","A WHERE condition on the right table after a LEFT JOIN drops the NULL rows and silently turns it into an inner join. Put the condition in the ON clause instead.",'NOT IN against a list that contains a NULL returns no rows. For "rows with no match" (an anti-join) use NOT EXISTS or LEFT JOIN ... WHERE right.id IS NULL.',"COUNT(*) counts rows; COUNT(col) skips NULLs. SUM of no rows is NULL, so wrap it in COALESCE(..., 0).","If an order can have several payments, joining orders to payments and summing order amounts counts each order once per payment. Check with GROUP BY order_id HAVING COUNT(*) > 1, then aggregate payments to one row per order in a CTE before joining."],body:"",resources:[{title:"Mode SQL Tutorial: SQL Joins",url:"https://mode.com/sql-tutorial/sql-joins/",type:"course",free:!0},{title:"SQLBolt: lessons 6-8 on multi-table queries and NULL",url:"https://sqlbolt.com/lesson/select_queries_with_joins",type:"course",free:!0},{title:"SQLite documentation: SELECT and join semantics",url:"https://www.sqlite.org/lang_select.html",type:"article",free:!0},{title:"StrataScratch: free SQL interview questions",url:"https://www.stratascratch.com/",type:"practice",free:!0}],video:{youtubeId:"lXQzD09BOH0",title:"Joins in MySQL | Intermediate MySQL",channel:"Alex The Analyst"},check:[{q:"You write LEFT JOIN orders then WHERE o.amount > 100 and the customers with no orders vanish. Explain why and how to fix it.",rubric:["NULL amount compared to 100 is unknown, so WHERE drops those rows","The LEFT JOIN has silently become an INNER JOIN","Move the condition into the ON clause so matching is filtered but every left row survives","Alternatively filter in WHERE with OR o.id IS NULL"]},{q:"Explain why `WHERE id NOT IN (SELECT customer_id FROM orders)` can return nothing, and the pattern you would use for an anti-join instead.",rubric:["If the subquery contains a NULL, NOT IN compares against NULL and every row becomes unknown","NULL is not a value, so equality with it is never true","Use NOT EXISTS or LEFT JOIN ... WHERE right.id IS NULL","Three-valued logic (true, false, unknown) is the underlying cause"]},{q:"Orders can have two payments. You join orders to payments and SUM(orders.amount). Predict the error and describe the correct query shape.",rubric:["Each order amount is counted once per payment, so revenue is inflated","Verify uniqueness: GROUP BY order_id HAVING COUNT(*) > 1 on payments","Aggregate payments to one row per order in a CTE, then join to orders","Say the expected row count before running the join"]}],bites:[{emoji:"🚌",title:"The school trip and the permission slips",body:`Picture a school trip. 🚌 The teacher has two lists:

- a list of **students**, and
- a pile of signed **permission slips**, each one naming a student.

To see who can go, the teacher matches slips to students. Simple? Watch what can go wrong:

- A student with **no slip** quietly vanishes from the "going" list. 😶
- A slip with the **name left blank** matches nobody, so it vanishes too.
- A parent who signed **two slips** by accident makes that student appear twice, and when the teacher adds up the trip fees, that student is charged twice. 💸

Every one of these has an exact twin in **SQL**, the language used to ask questions of business data. Matching rows from two lists is called a **join**, and joins are where most wrong numbers in reports come from. They can silently **drop** rows (the student with no slip) or silently **copy** rows (the student with two slips). On top of that, a blank value is stored as a special marker with its own strange logic rules, which surprise nearly everyone the first time.

Interviews for **analyst** jobs (people who turn data into answers for a business) test exactly these traps, on purpose.

**By the end you'll be able to:**
- predict how many rows a join returns *before* you run it,
- explain why a filter in the wrong place makes customers vanish,
- explain why one blank value can make a query return nothing at all,
- avoid inflated revenue when one order has several payments.

Every result shown was really produced by SQLite, a small database. No guessing. 🎯`,words:["join","analyst"],quiz:{q:"A parent signs two slips for the same student. The teacher matches slips to students and adds up a fee for every match. What happens?",options:["The student is skipped","The student is charged twice","The fee is halved"],answer:1,why:"Two slips match the same student, so the student appears twice and the fee is added twice. In SQL this is the copied-rows problem."}},{emoji:"🗄️",title:"Tables, rows, columns and queries",explain:{what:"A database stores data in tables made of rows and columns, and you ask it questions with SQL queries.",how:"Each row is one record and each column is one named field. A query names a table with FROM and picks columns with SELECT; the answer comes back as a new small table.",why:"Almost all business data lives in databases, so reading SQL is the first skill an analyst interview checks."},body:`A **database** is a program that stores information in an organised way so it can be searched later. It keeps data in **tables**: grids with a fixed set of named columns, like one sheet of a spreadsheet. 📊

- A **row** is one line of a table, describing one thing (one customer, one order).
- A **column** is one named field that every row has, such as \`name\`.

Here's our \`customers\` table:

| id | name |
|---|---|
| 1 | Ana |
| 2 | Ben |
| 3 | Chi |
| 4 | Dee |

Four rows, one per customer, and two columns.

You ask a database questions in **SQL** (Structured Query Language, often said "sequel"). One question is called a **query**, and the answer is itself a small table of results. Our queries only *read* data; they never change it.

Different database products speak slightly different versions of SQL, called **dialects**. We use **SQLite**, a small database built into the Python programming language, so it's perfect for practice.

The simplest query:

\`\`\`sql
SELECT name FROM customers;
\`\`\`

- \`FROM customers\` means *"look in the customers table"*.
- \`SELECT name\` means *"give me the name column"*.
- \`;\` ends the query.

Result: Ana, Ben, Chi, Dee, one per row. Every query in this lesson is built from pieces like these. 🧱`,words:["database","table","row","column","SQL","query","queries","dialect","SQLite"],quiz:{q:"How many rows does `SELECT name FROM customers;` return on our table?",options:["1","2","4"],answer:2,why:"There's no filter, so every row comes back: one per customer, 4 in total. The 2 is the number of columns in the table, not rows."}},{emoji:"🔑",title:"Keys, and the blank called NULL",explain:{what:"A primary key uniquely names a row, a foreign key points at another table's primary key, and NULL marks a missing value.",how:"orders.customer_id holds a customers.id, linking each order to its customer. Where the link is unknown, the column holds NULL instead of a number.",why:"Joins match rows through these keys, and NULL blanks in key columns are the main reason joins and filters lose rows."},body:`Here's the second table, \`orders\`, one row per order:

| id | customer_id | amount |
|---|---|---|
| 101 | 1 | 150 |
| 102 | 1 | 80 |
| 103 | 2 | 200 |
| 104 | NULL | 50 |
| 105 | 4 | 30 |

Two kinds of special column link tables together:

- A **primary key** is a column whose value is **different on every row**, so it picks out exactly one row. \`customers.id\` and \`orders.id\` are primary keys. (\`orders.id\` means "the id column of the orders table".)
- A **foreign key** is a column that holds *another* table's primary key, like a name written on a permission slip. \`orders.customer_id\` points at \`customers.id\`: order 101 has customer_id 1, so it belongs to Ana.

Now look at order 104. Its customer_id says **NULL**. 🤔

**NULL** is SQL's marker for *"no value here"* or *"we don't know"*. Perhaps a guest checked out without an account. Three things to burn into memory:

- NULL is **not 0**. Zero is a known number.
- NULL is **not empty text** like \`''\`. Empty text is a known (empty) value.
- NULL is a **blank**: the value is missing.

That blank is the slip with no name on it. It will cause almost every surprise in this lesson, because SQL refuses to guess what a blank might be. 🙈

Spot the other things in the table too: Ana (1) has **two** orders, Ben (2) has one, Dee (4) has one, and **Chi (3) has none**.`,words:["primary key","foreign key","NULL"],quiz:{q:"Order 104 has customer_id NULL. What does that mean?",options:["It belongs to customer 0","Its customer is missing or unknown","It belongs to every customer"],answer:1,why:"NULL means no value: we don't know whose order it is. It is not the number 0, and it matches no customer."}},{emoji:"💳",title:"Payments, and the idea of grain",explain:{what:"Grain is what one row of a table or result stands for, such as one order or one payment.",how:"You name the grain of each table, then note one-to-many links, like one order having several payments, where rows on the one side will be copied.",why:"Knowing the grain lets you predict row counts and spot double counting before it reaches a report."},body:`The third table, \`payments\`, has one row per payment:

| id | order_id | amount |
|---|---|---|
| 1 | 101 | 100 |
| 2 | 101 | 50 |
| 3 | 102 | 80 |
| 4 | 103 | 200 |

\`payments.order_id\` is a foreign key pointing at \`orders.id\`. Notice order 101 (amount 150) was paid in **two parts**: 100 and then 50. Orders 104 and 105 have no payments yet.

Before writing any query, ask the most important question in SQL: **what does one row stand for?** This is called the **grain** of a table.

| table | grain (one row is...) |
|---|---|
| customers | one customer |
| orders | one order |
| payments | one payment |

The relationships between them:

- One customer can have **many** orders. That's a **one-to-many** relationship: Ana has 2.
- One order can have **many** payments. Also one-to-many: order 101 has 2.

Why care? 🧐 When you combine a "one" table with a "many" table, the "one" side's rows get **copied**, once per match. Ana's row will appear twice next to her two orders. That's harmless if you meant it, and a disaster if you then add up a column from the "one" side, as we'll see with revenue later.

Saying the grain out loud ("orders is one row per order") is the habit that stops most wrong numbers before they happen. 🛑`,words:["grain","one-to-many"],quiz:{q:"Order 101 has two payments. What kind of relationship is orders to payments?",options:["One-to-many","One-to-one","None at all"],answer:0,why:"One order can have many payments, so it's one-to-many. Order 101 shows the many side in action."}},{emoji:"🧭",title:"The order SQL really runs a query",explain:{what:"SQL runs a query's clauses in a fixed logical order that differs from the order you type them.",how:"FROM and JOIN ON build the paired rows first, then WHERE filters rows, GROUP BY and HAVING handle groups, and SELECT and ORDER BY shape the output.",why:"Knowing that ON acts during the join and WHERE acts after it explains why the same condition gives different answers in the two places."},body:`You type \`SELECT\` first, but SQL works through the parts of a query, called **clauses**, in a different order. Think of it as the steps it follows behind the scenes:

\`\`\`text
1. FROM      start with a table
2. JOIN/ON   pair rows with another table using the ON condition
3. WHERE     keep only rows where the condition is TRUE
4. GROUP BY  collapse rows into groups
5. HAVING    keep only groups where the condition is TRUE
6. SELECT    compute the output columns
7. ORDER BY  sort
\`\`\`

In plain words:

- **FROM** names the starting table.
- **JOIN ... ON** brings in a second table; **ON** is the rule saying which rows pair up.
- **WHERE** is a row filter applied *after* the pairing is finished.
- **GROUP BY** squashes rows that share a value into one row per group (one per customer, say).
- **HAVING** is a filter on those groups.
- **SELECT** chooses or calculates the columns you see.
- **ORDER BY** sorts the final answer.

Two facts from this list drive the whole lesson, so star them: ⭐

1. The **ON** condition is used in step 2, *while* deciding which rows pair up.
2. The **WHERE** condition runs in step 3, *after* the join is done, and it keeps a row **only if the condition is true**. Not false, and, as you'll see soon, not "unknown" either.

Same words, different moment. That timing difference is the secret behind the first big trap. 🕵️`,words:["clause","FROM","ON","WHERE","GROUP BY","HAVING","SELECT","ORDER BY"],quiz:{q:"Which runs first: the ON condition of a join, or the WHERE condition?",options:["WHERE","They run together","ON"],answer:2,why:"ON is part of step 2, deciding which rows pair up. WHERE is step 3, filtering the finished joined rows."}},{emoji:"🤝",title:"Inner join: only the matches survive",explain:{what:"An inner join keeps only pairs of rows that match on the ON condition.",how:"For each customer, SQL finds every order with an equal customer_id and outputs one row per pair; rows with no partner are dropped.",why:"It's the default JOIN, so you must notice when it silently drops customers with no orders or orders with no known customer."},body:`Let's pair customers with their orders:

\`\`\`sql
SELECT c.name, o.id AS order_id, o.amount
FROM customers c
JOIN orders o ON o.customer_id = c.id
ORDER BY c.id, o.id;
\`\`\`

Clause by clause:

- \`FROM customers c\`: start with customers and give the table a short nickname, \`c\`. A nickname like this is called an **alias**.
- \`JOIN orders o ON o.customer_id = c.id\`: bring in orders (alias \`o\`) and pair each customer with every order whose customer_id equals that customer's id.
- \`SELECT c.name, o.id AS order_id, o.amount\`: output three columns. **AS** renames \`o.id\` to \`order_id\` in the result.
- \`ORDER BY c.id, o.id\`: sort by customer, then by order.

Plain \`JOIN\` means **inner join**: keep only pairs that match on both sides.

Before (customers): Ana, Ben, Chi, Dee. Orders: 101 to 105. After:

| name | order_id | amount |
|---|---|---|
| Ana | 101 | 150 |
| Ana | 102 | 80 |
| Ben | 103 | 200 |
| Dee | 105 | 30 |

Two things vanished: 👻

- **Chi**, because she has no orders, so nothing pairs with her.
- **Order 104**, because its NULL customer_id equals no customer id.

That's the student with no slip and the slip with no name, both gone without a word of warning. Sometimes that's exactly what you want ("show me orders with their customer"). Sometimes it silently hides people you needed. 😬`,words:["alias","AS","inner join"],quiz:{q:"Why is Chi missing from the inner join result?",options:["She has no orders, so nothing pairs with her","Her name sorts last","Her id is NULL"],answer:0,why:"An inner join only outputs matched pairs. Chi (id 3) has no order with customer_id 3, so she produces no rows."}},{emoji:"🫶",title:"Left join: keep everyone on the left",explain:{what:"A left join keeps every row of the left table, adding matching right rows or NULLs when there is no match.",how:"SQL pairs rows using ON as usual, then adds back each unmatched left row once, with every right-hand column set to NULL.",why:"Questions like 'every customer and their orders' must keep customers with no orders, and only a left join does that."},body:`Change one word, \`JOIN\` to \`LEFT JOIN\`:

\`\`\`sql
SELECT c.name, o.id AS order_id, o.amount
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.id, o.id;
\`\`\`

A **left join** keeps **every row of the left table** (the one written first, after FROM). Where no right-hand row matches, the right-hand columns are filled with NULL. Result:

| name | order_id | amount |
|---|---|---|
| Ana | 101 | 150 |
| Ana | 102 | 80 |
| Ben | 103 | 200 |
| Chi | NULL | NULL |
| Dee | 105 | 30 |

Chi is back, once, with NULLs where her order would be. 🙌

But order 104 is **still missing**. A left join only protects rows of the *left* table, and orders is on the right. If you wanted every order kept, you'd put orders first.

SQLite also supports a **RIGHT JOIN** (keep every row of the right table) and a **FULL OUTER JOIN** (keep every row of both, NULLs on whichever side is missing), since version 3.39. I checked: with orders on the right, a RIGHT JOIN keeps order 104 with a NULL name; a FULL OUTER JOIN returns 6 rows, Chi and order 104 included. In practice, though, most people write LEFT JOIN and simply put the table whose rows must all survive first. It's easier to read when every query keeps "the important table on the left". ⬅️

So the rule of thumb:

- inner join answers *"show matched pairs"*,
- left join answers *"show **every** left row, with matches if any"*.`,words:["left join","RIGHT JOIN","FULL OUTER JOIN"],quiz:{q:"In the left join of customers to orders, why is order 104 still missing?",options:["Left joins drop NULL amounts","Only left-table rows are protected, and orders is on the right","Order 104 is a duplicate"],answer:1,why:"A left join keeps every row of the left table (customers). Unmatched right-table rows like order 104 are still dropped."}},{emoji:"🔮",title:"Predict the row count before you run it",explain:{what:"You can predict a join's row count from whether the join key is unique or repeated on each side.",how:"Unique on one side means at most one match per row; repeated keys copy rows; repeated on both sides multiplies counts, such as 2 times 3 giving 6.",why:"Stating the expected count first catches dropped and copied rows immediately, and interviewers ask for it."},body:`A great habit: **say how many rows a join will return before running it**, then check. If the number surprises you, you've found a mistake for free. 🎁

The rule: look at the **join key**, the column(s) used in ON.

- If the key is **unique** on one side (no value repeats), each row on the other side matches **at most once**.
- If the key **repeats**, the row on the other side is **copied** once per match.

Our left join: \`customers.id\` is unique, so each order matches at most one customer. But \`orders.customer_id\` repeats (1 appears twice), so customer rows get copied:

| customer | matching orders | rows out |
|---|---|---|
| Ana | 2 | 2 |
| Ben | 1 | 1 |
| Chi | 0 | 1 (kept by LEFT JOIN) |
| Dee | 1 | 1 |
| **total** | | **5** |

Five, exactly the result we saw. ✅

What if the key repeats on **both** sides? Then rows **multiply**. If a key value appears 2 times on the left and 3 times on the right, every left copy pairs with every right copy: 2 × 3 = **6** rows for that one value. I ran exactly that in SQLite and got 6. This is called a **many-to-many** join, and it's how a 1,000-row table can explode into a million-row result. 💥

Interviewers love asking *"how many rows will this return?"* Answer with a number and the reasoning, before touching the keyboard.`,words:["join key","unique","many-to-many"],quiz:{q:"A key value appears 3 times in the left table and 4 times in the right. How many joined rows does that value produce?",options:["7","4","12"],answer:2,why:"Each of the 3 left rows pairs with each of the 4 right rows: 3 × 4 = 12. Repeated keys on both sides multiply."}},{emoji:"❓",title:"Three-valued logic: true, false, unknown",explain:{what:"SQL logic has three outcomes, true, false and unknown, and any comparison involving NULL gives unknown.",how:"Comparing with = , <> or > against NULL yields unknown; only IS NULL and IS NOT NULL give a plain yes or no. WHERE then keeps only true rows.",why:"Unknown rows are silently discarded by filters, which is the root cause of vanishing rows and empty answers."},body:`Most logic has two answers: **true** or **false**. SQL has three: **true, false, and unknown**. This is called **three-valued logic**, and NULL is the reason it exists. 🤯

Think of NULL as a blank on a form. *Is the blank bigger than 100?* You can't say. *Is this blank the same as that blank?* You can't say either. So SQL answers **unknown**, which it writes as NULL.

Here's what SQLite actually returns (1 means true, 0 means false, NULL means unknown):

| expression | result |
|---|---|
| \`NULL = NULL\` | NULL (unknown) |
| \`NULL IS NULL\` | 1 (true) |
| \`5 <> NULL\` | NULL (unknown) |
| \`NULL > 100\` | NULL (unknown) |

(\`<>\` means "is not equal to".)

Even \`NULL = NULL\` is unknown! Two unknown values aren't *known* to be equal: two blank slips might be for different students.

That's why SQL has a special test, **IS NULL**, which asks *"is this a blank?"* and always answers plainly true or false, never unknown. Its partner **IS NOT NULL** asks the opposite.

Now the crucial link back to the evaluation order: **WHERE and HAVING keep a row only when the condition is true.** Unknown is treated like "not good enough", so the row is thrown away. 🗑️ No error, no warning. Rows simply disappear.

Hold on to that sentence: *any comparison with NULL is unknown, and WHERE keeps only true.* It explains both of the big traps coming up.`,words:["three-valued logic","true","false","unknown","IS NULL","IS NOT NULL"],quiz:{q:"What does SQLite return for `NULL = NULL`?",options:["1 (true)","0 (false)","NULL (unknown)"],answer:2,why:"Two unknown values aren't known to be equal, so the comparison itself is unknown. Use IS NULL to test for a blank."}},{emoji:"🪤",title:"Everyday NULL slips: = NULL and <>",explain:{what:"Comparing a column to NULL with = never matches, and a not-equal filter also drops NULL rows.",how:"Both comparisons produce unknown for NULL rows, and WHERE discards unknown; IS NULL, or adding OR col IS NULL, handles the blanks explicitly.",why:"These quiet slips change counts in reports without any error message, so you must handle blanks deliberately."},body:`Three-valued logic catches people out in ordinary filters too. Two classic slips:

**Slip 1: writing \`= NULL\`.** You want orders with no customer:

\`\`\`sql
SELECT id FROM orders WHERE customer_id = NULL;
\`\`\`

\`WHERE\` checks each row. For order 104, \`NULL = NULL\` is unknown. For the rest, \`1 = NULL\` and friends are unknown too. Nothing is true, so **0 rows** come back. 😵 The fix:

\`\`\`sql
SELECT id FROM orders WHERE customer_id IS NULL;
\`\`\`

Result:

| id |
|---|
| 104 |

**Slip 2: "not equal" also drops blanks.** You want every order *not* placed by customer 1:

\`\`\`sql
SELECT id FROM orders WHERE customer_id <> 1;
\`\`\`

Before: orders 101 to 105, with customer ids 1, 1, 2, NULL, 4. After:

| id |
|---|
| 103 |
| 105 |

Order 104 is missing! Its test is \`NULL <> 1\`, which is unknown, so WHERE drops it. If "not customer 1" should include unknown customers, say so: \`WHERE customer_id <> 1 OR customer_id IS NULL\`. The \`OR\` part is true for order 104, and true OR unknown is true, so it survives. ✅

Rule of thumb: whenever you **filter** a column that can be NULL, ask *"what should happen to the blanks?"* and write it explicitly. 🧠`,words:["filter","OR"],quiz:{q:"`SELECT id FROM orders WHERE customer_id = NULL;` returns how many rows on our data?",options:["1","5","0"],answer:2,why:"Every comparison with NULL is unknown, including NULL = NULL, so no row passes WHERE. Use IS NULL to get order 104."}},{emoji:"🔢",title:"Counting, summing and averaging with blanks",explain:{what:"Aggregates like COUNT, SUM and AVG combine many values into one and mostly skip NULLs.",how:"COUNT(*) counts rows while COUNT(col) skips NULLs, AVG divides by the non-NULL count, and SUM over no rows is NULL; COALESCE and NULLIF patch these cases.",why:"Totals of NULL instead of 0, and averages over the wrong count, are classic silent errors in analyst work."},body:"An **aggregate** is a **function** (a named calculation) that turns many values into one, such as COUNT, SUM or AVG. Aggregates have their own NULL rules: ✍️\n\n**COUNT(*) vs COUNT(col).** `COUNT(*)` counts **rows**. `COUNT(column)` counts **non-NULL values** in that column. `COUNT(DISTINCT column)` counts different non-NULL values. On orders:\n\n| expression | result | why |\n|---|---|---|\n| `COUNT(*)` | 5 | five rows |\n| `COUNT(customer_id)` | 4 | order 104's NULL is skipped |\n| `COUNT(DISTINCT customer_id)` | 3 | values 1, 2, 4 |\n\n**AVG skips blanks.** `AVG` divides by the number of non-NULL values. On scores 10, NULL, 20, `AVG(score)` is 15.0 (30 ÷ 2). If a blank should count as zero, write `AVG(COALESCE(score, 0))`, giving 10.0 (30 ÷ 3).\n\n**COALESCE** returns the first of its values that isn't NULL: `COALESCE(NULL, 0)` is 0, and `COALESCE(5, 0)` is 5. It's the \"fill in the blank\" tool. 🖊️\n\n**SUM of nothing is NULL, not 0.**\n\n```sql\nSELECT SUM(amount) FROM orders WHERE amount > 1000;\n```\n\nNo order is over 1,000, so SUM sees no rows and returns **NULL**. Wrap it: `COALESCE(SUM(amount), 0)` gives **0**.\n\n**NULLIF** guards against dividing by zero. `NULLIF(a, b)` returns NULL when a equals b, otherwise a. So `total / NULLIF(n, 0)` gives NULL instead of a crash-worthy division when n is 0. I checked: `100 / NULLIF(0, 0)` is NULL and `100 / NULLIF(4, 0)` is 25.",words:["aggregate","function","COUNT","DISTINCT","AVG","SUM","COALESCE","NULLIF"],quiz:{q:"On orders, what do `COUNT(*)` and `COUNT(customer_id)` return?",options:["5 and 4","5 and 5","4 and 4"],answer:0,why:"COUNT(*) counts all 5 rows. COUNT(customer_id) skips order 104's NULL, giving 4."}},{emoji:"🕳️",title:"Trap one: a WHERE filter undoes the LEFT JOIN",explain:{what:"A WHERE condition on the right table after a LEFT JOIN removes the NULL-filled rows the join kept.",how:"The join adds unmatched left rows with NULL right-hand columns; WHERE then compares NULL with 100, gets unknown, and drops them.",why:"It silently turns a LEFT JOIN into an inner join, so customers you promised to keep disappear from the report."},body:`Task: *list every customer with their orders over 100, keeping customers who have none.* A natural attempt:

\`\`\`sql
SELECT c.name, o.id AS order_id, o.amount
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.amount > 100;
\`\`\`

Follow the evaluation order. FROM and LEFT JOIN build the five-row **intermediate table** (a result that exists only partway through the query), including Chi's NULL row. Then WHERE tests the **condition** \`o.amount > 100\` on each row:

| name | order_id | amount | o.amount > 100 | kept? |
|---|---|---|---|---|
| Ana | 101 | 150 | true | yes |
| Ana | 102 | 80 | false | no |
| Ben | 103 | 200 | true | yes |
| Chi | NULL | NULL | unknown | no |
| Dee | 105 | 30 | false | no |

Result:

| name | order_id | amount |
|---|---|---|
| Ana | 101 | 150 |
| Ben | 103 | 200 |

**Chi has vanished.** 😱 Is NULL bigger than 100? SQL doesn't know, so the answer is unknown, and WHERE keeps only true.

Here's the deep point. Every row the LEFT JOIN *rescued* has NULL in all its right-hand columns. So **any** WHERE condition on those columns turns unknown for exactly those rows and throws them away. The left join has **silently become an inner join**. You typed LEFT JOIN, but you got inner-join behaviour, and nothing warned you.

It feels like "just one more filter". That's what makes it a trap. 🪤`,words:["intermediate table","condition"],quiz:{q:"After `LEFT JOIN orders o ... WHERE o.amount > 100`, Chi disappears. Why?",options:["LEFT JOIN never keeps unmatched rows","Her NULL amount compared with 100 is unknown, and WHERE drops unknown","Chi's id is too small"],answer:1,why:"Chi's row has NULL amount. NULL > 100 is unknown, and WHERE keeps only true, so the LEFT JOIN effectively became an inner join."}},{emoji:"🛠️",title:"Fix: move the condition into ON",explain:{what:"Putting the right-table condition in ON filters which rows match while still keeping every left row.",how:"The extra test runs during the join in step 2, so failing orders simply don't pair, and the LEFT JOIN adds back unmatched customers with NULLs.",why:"It answers 'every customer, with their big orders' correctly, including zero counts for customers with none."},body:`Move the amount test from WHERE into the ON clause, and count each customer's big orders:

\`\`\`sql
SELECT c.name, COUNT(o.id) AS big_orders
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id AND o.amount > 100
GROUP BY c.id, c.name
ORDER BY c.id;
\`\`\`

Clause by clause:

- \`LEFT JOIN orders o ON o.customer_id = c.id AND o.amount > 100\`: an order pairs with a customer only if it **belongs to them and is over 100**. But it's still a LEFT JOIN, so every customer is guaranteed a row.
- \`GROUP BY c.id, c.name\`: one group per customer.
- \`COUNT(o.id)\`: count the non-NULL order ids in each group.

Intermediate table after the join:

| name | order_id | amount |
|---|---|---|
| Ana | 101 | 150 |
| Ben | 103 | 200 |
| Chi | NULL | NULL |
| Dee | NULL | NULL |

Look at **Dee**. She does have an order (30), but it failed the ON test, so as far as the join is concerned she has no match, and the LEFT JOIN keeps her with NULLs. 👍

Final result:

| name | big_orders |
|---|---|
| Ana | 1 |
| Ben | 1 |
| Chi | 0 |
| Dee | 0 |

Every customer present, with honest zeros. 🎉

Why it works: the condition now runs in **step 2**, as part of *matching*. A failed match on the right side can't delete a left row, because keeping left rows is the LEFT JOIN's promise. WHERE runs in step 3, *after* that promise is kept, so it can break it.`,words:["matching"],quiz:{q:"With the amount test in ON, why does Dee appear with NULLs even though she has an order?",options:["Her only order (30) failed the ON condition, so she had no match and the LEFT JOIN kept her","Dee's order is NULL","GROUP BY added her"],answer:0,why:"ON decides which rows pair. Order 105 isn't over 100, so it doesn't pair with Dee, and the LEFT JOIN keeps her once with NULL order columns."}},{emoji:"⭐",title:"COUNT(*) after a left join, and the OR IS NULL option",explain:{what:"After a left join, COUNT(*) counts NULL-filled rows as 1, and OR o.id IS NULL is a different fix with different results.",how:"COUNT(o.id) skips NULLs to give zero; adding OR o.id IS NULL keeps customers with no orders at all but still drops customers whose orders all failed.",why:"Choosing the wrong count or the wrong fix gives believable but wrong numbers, so match the query to the question."},body:`Two details that interviewers poke at. 👀

**Detail 1: why \`COUNT(o.id)\`, not \`COUNT(*)\`?** In the fixed query, Chi and Dee each still have **one row**, filled with NULLs. \`COUNT(*)\` counts rows, so it would say 1 for everybody:

| name | COUNT(*) | COUNT(o.id) |
|---|---|---|
| Ana | 1 | 1 |
| Ben | 1 | 1 |
| Chi | 1 | 0 |
| Dee | 1 | 0 |

Chi has no big orders, yet \`COUNT(*)\` gives her 1. 🙃 Counting a right-table column that is never NULL on a real order, like the primary key \`o.id\`, skips the NULL rows and gives true zeros.

**Detail 2: the alternative fix.** You'll also see the filter kept in WHERE, with the NULL rows explicitly let through:

\`\`\`sql
SELECT c.name, o.id AS order_id, o.amount
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.amount > 100 OR o.id IS NULL;
\`\`\`

\`IS NULL\` gives a plain true for Chi's rescued row, and true OR unknown is true, so she survives. Result:

| name | order_id | amount |
|---|---|---|
| Ana | 101 | 150 |
| Ben | 103 | 200 |
| Chi | NULL | NULL |

But **Dee is gone**. She *did* match an order (30), so her row isn't NULL, and 30 isn't over 100. This version answers *"customers with big orders, plus customers with no orders at all"*. That's a valid question, just not *"every customer"*. The ON version is usually what people mean. Pick the one matching the question's **intent** (what the person actually wants to know). 🎯`,words:["intent"],quiz:{q:"Using `WHERE o.amount > 100 OR o.id IS NULL`, which customer from our data is missing?",options:["Chi","Ana","Dee"],answer:2,why:"Dee matched order 105 (30), so her row isn't NULL and 30 fails the amount test. Chi has no orders, so o.id IS NULL keeps her."}},{emoji:"🚫",title:"Trap two: NOT IN with a NULL in the list",explain:{what:"NOT IN returns no rows when its list contains a NULL, because every test against that NULL is unknown.",how:"NOT IN becomes a chain of not-equal tests joined by AND; the test against NULL is unknown, so the chain is never true, and WHERE drops every row.",why:"Guest orders or missing links commonly put a NULL in such lists, giving an empty answer with no error."},body:`Task: *customers who never ordered.* The answer should be Chi. A natural attempt:

\`\`\`sql
SELECT id, name
FROM customers
WHERE id NOT IN (SELECT customer_id FROM orders);
\`\`\`

The query in brackets is a **subquery**: a query inside another query. It runs first and returns the list **1, 1, 2, NULL, 4**. Then **NOT IN** tests each customer: *"is this id different from every item in the list?"*

For Chi, SQL expands that into a chain of "not equal" tests joined by **AND** (meaning "all of these must be true"):

\`\`\`text
3 <> 1      true
3 <> 1      true
3 <> 2      true
3 <> NULL   unknown
3 <> 4      true
true AND true AND true AND unknown AND true  =  unknown
\`\`\`

An AND chain with one unknown and no false is **unknown**: SQL can't promise every link holds. WHERE drops unknown, so Chi is gone. Every other customer *is* in the list, so for them one link is false, and false AND anything is false. Result:

| id | name |
|---|---|

**Empty.** 😱 One NULL anywhere in the subquery wipes out the whole answer, with no error.

Two ideas sit underneath this:

- NULL isn't a value, so "equal to NULL" or "different from NULL" can never be true.
- Three-valued logic: true, false and unknown, with WHERE keeping only true.

Remember order 104, the guest checkout? That one blank poisons the entire list. ☠️`,words:["subquery","NOT IN","AND"],quiz:{q:"The subquery returns 1, 1, 2, NULL, 4. What is `3 NOT IN (that list)`?",options:["true","false","unknown"],answer:2,why:"3 <> NULL is unknown, and an AND chain with an unknown and no false is unknown. WHERE drops it, so Chi doesn't appear."}},{emoji:"✅",title:"The NULL-safe fix: NOT EXISTS",explain:{what:"NOT EXISTS keeps a row when an inner query finds no matching row, and it never returns unknown.",how:"For each customer, the inner query searches for an order with that customer's id; a NULL customer_id simply fails to match rather than spoiling the test.",why:"It gives the right answer even when the other table has NULLs, so it's the safe default for 'never did X' questions."},body:`Rewrite the question as *"customers for whom **no** matching order exists"*:

\`\`\`sql
SELECT c.id, c.name
FROM customers c
WHERE NOT EXISTS (
  SELECT 1 FROM orders o WHERE o.customer_id = c.id
);
\`\`\`

Clause by clause:

- \`FROM customers c\`: go through each customer.
- The inner query \`SELECT 1 FROM orders o WHERE o.customer_id = c.id\` looks for **at least one** order belonging to *this* customer. It uses \`c.id\` from the outer query, so it is re-asked for every customer.
- \`SELECT 1\` just means *"return something if a row exists"*. The value 1 is irrelevant; only the existence of a row matters.
- **NOT EXISTS** is true when the inner query finds **no rows**.

Before: customers 1 to 4, orders as usual. For Chi (id 3), the inner query looks for orders with customer_id 3. Order 104's NULL is compared, \`NULL = 3\` is unknown, so it **isn't a match**, and that's all. No order matches, so NOT EXISTS is true. For Ana, Ben and Dee, matching orders exist, so it's false. After:

| id | name |
|---|---|
| 3 | Chi |

Why is this safe? EXISTS only ever answers *"did I find a row, yes or no?"* That's always a plain true or false, never unknown. The NULL simply fails to match instead of poisoning the result. 🛡️ That's why it's called **NULL-safe**.

Make NOT EXISTS your default for "rows with no match". It also reads almost like English. 📖`,words:["NOT EXISTS","SELECT 1","NULL-safe"],quiz:{q:"Why doesn't order 104's NULL break NOT EXISTS?",options:["SQLite deletes NULLs first","The NULL just fails to match; EXISTS only answers yes or no","NOT EXISTS ignores the WHERE clause"],answer:1,why:"NULL = 3 is unknown, so order 104 isn't counted as a match. EXISTS asks only whether a row was found, which is always true or false."}},{emoji:"🔍",title:"Anti-joins: the two safe patterns",explain:{what:"An anti-join finds rows with no match, written safely as NOT EXISTS or LEFT JOIN with WHERE right.id IS NULL.",how:"The LEFT JOIN keeps unmatched left rows with NULLs, and testing the right table's primary key for NULL keeps only those unmatched rows.",why:"Questions like 'never ordered' or 'never logged in' are interview favourites, and NOT IN gets them wrong when NULLs appear."},body:`A query for rows in one table that have **no match** in another is called an **anti-join**. *"Customers who never ordered"* is the classic one. There are two safe ways to write it. NOT EXISTS was the first; here's the second, a LEFT JOIN that keeps only the unmatched rows:

\`\`\`sql
SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
\`\`\`

Clause by clause:

- \`LEFT JOIN orders o ON ...\`: the five-row table from earlier, with Chi's NULL-filled row.
- \`WHERE o.id IS NULL\`: keep rows where the order id is blank.

Why \`o.id\`? It's the orders table's primary key, so on any **real** order it's never NULL. A NULL there can only mean *"no order matched"*. (Testing \`o.amount IS NULL\` would be risky: a real order could have a missing amount.)

Before: the five joined rows (Ana, Ana, Ben, Chi, Dee). After:

| id | name |
|---|---|
| 3 | Chi |

Chi again. ✅ Note this WHERE is fine, unlike trap one, because \`IS NULL\` deliberately *selects* the NULL rows instead of accidentally losing them.

**What about patching NOT IN?** A colleague writes \`WHERE id NOT IN (SELECT customer_id FROM orders WHERE customer_id IS NOT NULL)\`. I ran it: it returns Chi, correctly, because the blank is filtered out of the list. But it relies on remembering that extra filter every time, and a later edit could drop it. NOT EXISTS is NULL-safe by design, so it's still the safer default. 🔒`,words:["anti-join"],quiz:{q:"In the LEFT JOIN anti-join, why test `o.id IS NULL` rather than `o.amount IS NULL`?",options:["o.id is shorter to type","o.amount can't be NULL","o.id is a primary key, so it's only NULL when no order matched"],answer:2,why:"A real order always has an id, so a NULL id means no match. A real order might have a missing amount, which would wrongly look unmatched."}},{emoji:"💸",title:"Worked example: revenue that's too big",explain:{what:"Joining orders to payments and summing order amounts counts each order once per payment.",how:"The join returns one row per payment, so order 101's amount of 150 appears twice and the total becomes 580 instead of 430.",why:"Inflated revenue looks believable and goes straight into reports, so predicting rows is your early warning."},body:`Finance asks: *"What is the total amount of orders that have been paid?"* Paid orders are 101 (150), 102 (80) and 103 (200), so the true answer is **430**. Let's see how it goes wrong.

**Step 1: state the grain and predict the rows.** Orders: one row per order, \`id\` unique. Payments: one row per payment, \`order_id\` may repeat. Each payment matches exactly one order, so the join returns **one row per payment: 4 rows**. That's more than the 3 paid orders, so some order amounts will repeat. 🚩

**Step 2: the naive query.**

\`\`\`sql
SELECT SUM(o.amount) AS revenue
FROM orders o
JOIN payments p ON p.order_id = o.id;
\`\`\`

FROM orders, inner JOIN payments (so orders 104 and 105, with no payments, drop out), then SELECT adds up the order amounts. Intermediate table:

| order_id | order_amount | payment_id | paid |
|---|---|---|---|
| 101 | 150 | 1 | 100 |
| 101 | 150 | 2 | 50 |
| 102 | 80 | 3 | 80 |
| 103 | 200 | 4 | 200 |

Four rows, as predicted. Summing \`order_amount\` adds 150 + 150 + 80 + 200:

| revenue |
|---|
| 580 |

**Inflated by 150**, because order 101's amount was counted once per payment. 😬 This is **double counting**: the student with two slips charged twice.

The scary part: 580 looks perfectly reasonable. No error, no odd symbol, just a number that's too big. Only the row prediction (4 rows for 3 orders) gave it away.`,words:["revenue","double counting"],quiz:{q:"Why does the naive query return 580 instead of 430?",options:["Order 104 was included","Order 101 has two payments, so its 150 is added twice","SUM adds the payment ids"],answer:1,why:"The join makes one row per payment. Order 101 has two payments, so its order amount 150 appears twice: 580 = 430 + 150."}},{emoji:"🧮",title:"Prove the key repeats: the uniqueness check",explain:{what:"A uniqueness check finds join key values that appear more than once in a table.",how:"GROUP BY the key, then HAVING COUNT(*) > 1 keeps only repeated values; any row returned proves the join will copy rows.",why:"It confirms or rules out double counting before you trust a total, and interviewers expect you to run it."},body:`**Step 3: verify uniqueness.** Before trusting a join, check whether the join key repeats on the "many" side. This query is the go-to detective tool, and it's quick to type: 🕵️

\`\`\`sql
SELECT order_id, COUNT(*) AS n
FROM payments
GROUP BY order_id
HAVING COUNT(*) > 1;
\`\`\`

Clause by clause, in running order:

- \`FROM payments\`: start with the four payments.
- \`GROUP BY order_id\`: make one group per order id. Order 101's group has 2 rows; 102 and 103 have 1 each.
- \`HAVING COUNT(*) > 1\`: keep only groups with more than one row.
- \`SELECT order_id, COUNT(*) AS n\`: show each surviving order id and its row count.

Before (groups):

| order_id | rows in group |
|---|---|
| 101 | 2 |
| 102 | 1 |
| 103 | 1 |

After:

| order_id | n |
|---|---|
| 101 | 2 |

**Any row here proves the key repeats** on the payments side, so joining will copy order rows. An empty result means the key is unique and the join can't copy anything. 🔑

This **uniqueness check** takes ten seconds and saves hours. Run it on the join key of any table you're unsure about, and mention it in interviews: it shows you verify instead of hoping.`,words:["uniqueness check"],quiz:{q:"The uniqueness check on payments returns order 101 with n = 2. What does that tell you?",options:["order_id repeats, so joining orders to payments will copy order 101's row","Payments has a missing value","Order 101 was refunded"],answer:0,why:"A returned row means that order id appears more than once in payments, so the join will copy the matching order row."}},{emoji:"🧱",title:"Fix: aggregate first with a CTE, then join",explain:{what:"A CTE lets you aggregate payments to one row per order before joining, so nothing is copied.",how:"WITH paid AS (...) sums payments per order id; joining that one-row-per-order result to orders is one-to-one, so each order amount is counted once.",why:"Aggregating the many side first is the usual cure for double counting and gives the correct 430."},body:`**Step 4: bring payments down to one row per order, then join.** We'll use a **CTE** (Common Table Expression): a named temporary result, written with **WITH**, that the rest of the query can read like a table.

\`\`\`sql
WITH paid AS (
  SELECT order_id, SUM(amount) AS paid_amount
  FROM payments
  GROUP BY order_id
)
SELECT SUM(o.amount) AS revenue,
       SUM(p.paid_amount) AS collected
FROM orders o
JOIN paid p ON p.order_id = o.id;
\`\`\`

Clause by clause:

- \`WITH paid AS (...)\`: build a temporary table called \`paid\`. Inside: FROM payments, GROUP BY order id, SELECT the total paid per order.
- \`FROM orders o JOIN paid p ON p.order_id = o.id\`: join orders to the *summarised* payments.
- \`SELECT SUM(o.amount) ..., SUM(p.paid_amount) ...\`: add up both columns.

The CTE's result, one row per order:

| order_id | paid_amount |
|---|---|
| 101 | 150 |
| 102 | 80 |
| 103 | 200 |

Now \`order_id\` is unique in \`paid\`, so the join is one-to-one: **3 rows**, matching the 3 paid orders. Final answer:

| revenue | collected |
|---|---|
| 430 | 430 |

Correct! 🎉 Bonus: you also get how much money was collected, which matches here.

The principle, worth memorising word for word: **bring the "many" side down to the grain of the "one" side first, then join.** Aggregate, *then* combine. Never combine, then add up a column from the copied side. 🧠`,words:["CTE","WITH","one-to-one"],quiz:{q:"After the CTE, how many rows does the join of orders to `paid` produce?",options:["4","5","3"],answer:2,why:"The CTE leaves one row per paid order (101, 102, 103), so the join is one-to-one and returns 3 rows."}},{emoji:"🎤",title:"The interview angle",explain:{what:"Interviewers test joins with NULL twists and want to hear your reasoning about grain and unmatched rows.",how:"Narrate the grain, choose the join type, predict the row count, then diagnose vanishing rows, empty NOT IN results or inflated totals with the matching fix.",why:"Clear reasoning out loud shows you'd catch silent data errors at work, which is exactly what the role needs."},body:`Most analyst SQL interviews include one join question with a NULL twist. The interviewer is listening for whether you think about **grain** and **unmatched rows** *before* writing code. So talk out loud, or **narrate**: 🗣️

> "Customers is one row per customer; orders is many per customer, so this is one-to-many. I'll LEFT JOIN so customers with no orders stay, and count \`o.id\`, not star, so they show zero."

Three questions you're likely to hear, and what to say:

**"Customers vanished after I added a filter."**
Either the join is inner, or a WHERE condition on the right table is discarding the NULL rows: NULL compared with 100 is unknown, WHERE keeps only true, and the LEFT JOIN has become an inner join. Move the condition into ON, or add \`OR o.id IS NULL\` if that matches the intent.

**"Why does this NOT IN return nothing?"**
The subquery contains a NULL. NULL isn't a value, so \`x <> NULL\` is unknown, every row ends up unknown or false, and WHERE drops them all. That's three-valued logic. Use NOT EXISTS, or LEFT JOIN with \`WHERE right.id IS NULL\`.

**"Revenue looks too high."**
Probably a repeated join key. Check with \`GROUP BY order_id HAVING COUNT(*) > 1\` on payments, then aggregate payments to one row per order in a CTE before joining.

And expect the follow-up *"how many rows will this return?"* Give a number with reasons **before** running anything. That single habit impresses more than fancy syntax. 🌟`,words:["narrate"],quiz:{q:"An interviewer says revenue looks too high after a join. What's your first check?",options:["Whether the join key repeats, using GROUP BY ... HAVING COUNT(*) > 1","Rewrite it with NOT IN","Switch to a RIGHT JOIN"],answer:0,why:"Inflated totals usually mean a repeated key copied rows. The uniqueness check proves it, and aggregating in a CTE fixes it."}},{emoji:"🏋️",title:"Try it yourself",explain:{what:"Two practice queries combine a LEFT JOIN with COALESCE, and NOT EXISTS for finding orphan orders.",how:"The first keeps every customer and turns a NULL sum into 0; the second counts orders for which no matching customer exists, including NULL ids.",why:"Practising on known data, with predicted answers, builds the habits interviews check."},body:`Two practice problems on the same data. Predict, then peek. 👀

**Problem 1: each customer's total order amount, showing 0 for customers with no orders.** Predict the rows first: one per customer, so 4.

\`\`\`sql
SELECT c.name, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
\`\`\`

| name | total |
|---|---|
| Ana | 230 |
| Ben | 200 |
| Chi | 0 |
| Dee | 30 |

Why it works: the LEFT JOIN keeps Chi with a NULL amount; SUM of only NULL is NULL; COALESCE turns it into 0. Without COALESCE, Chi's total shows NULL (I checked). Order 104 isn't counted, because it belongs to no customer.

**Problem 2: how many orders have no valid customer?** We'll call these **orphan orders**. Make sure a NULL customer_id counts.

\`\`\`sql
SELECT COUNT(*) AS orphan_orders
FROM orders o
WHERE NOT EXISTS (SELECT 1 FROM customers c WHERE c.id = o.customer_id);
\`\`\`

| orphan_orders |
|---|
| 1 |

That's order 104. For it, \`c.id = NULL\` is never true, so no customer is found and NOT EXISTS is true. Bonus: this would also catch an order pointing at a customer id that doesn't exist, like 99. 🧹

Notice how both answers reuse the same tools: LEFT JOIN to keep everyone, COALESCE to fill blanks, NOT EXISTS for "no match". A small kit covers a lot. 🧰`,words:["orphan order"],quiz:{q:"In Problem 1, what would Chi's total be without COALESCE?",options:["0","NULL","50"],answer:1,why:"Chi's only row has a NULL amount, and SUM of only NULLs is NULL. COALESCE(..., 0) is what turns it into 0."}},{emoji:"🧾",title:"Recap: joins and NULL",body:`The whole lesson on one card: 🃏

- **Inner JOIN** keeps only matches. **LEFT JOIN** keeps every left row and fills unmatched right columns with NULL.
- **Predict the row count** first: a unique key on one side means at most one match per row; repeated keys copy rows; repeated on both sides multiplies.
- **Three-valued logic**: true, false, unknown. Any comparison with NULL, even NULL = NULL, is unknown, and WHERE keeps only true.
- A **WHERE condition on the right table** after a LEFT JOIN drops the NULL rows and silently makes it an inner join. Put it in **ON** (or add \`OR o.id IS NULL\` if that's the question).
- **NOT IN** with a NULL in the list returns nothing. Use **NOT EXISTS** or **LEFT JOIN ... WHERE right.id IS NULL**.
- **COUNT(*)** counts rows, **COUNT(col)** skips NULLs. **SUM of nothing is NULL**, so use COALESCE.
- **One order, several payments?** Check with \`GROUP BY order_id HAVING COUNT(*) > 1\`, then aggregate payments per order in a CTE before joining.

Common mistakes to watch for:

- filtering the right table in WHERE after a LEFT JOIN,
- writing \`= NULL\` instead of \`IS NULL\`,
- using NOT IN with a subquery,
- \`COUNT(*)\` after a LEFT JOIN when you want zeros,
- summing across a one-to-many join,
- assuming SUM returns 0 for no rows.

You now know why customers vanish, why lists come back empty, and why revenue balloons. Go spot them! 🚀`,quiz:{q:"Which pattern is the safe default for 'customers who never ordered'?",options:["WHERE id NOT IN (subquery)","WHERE o.amount > 0","NOT EXISTS"],answer:2,why:"NOT EXISTS only answers true or false, so a NULL in orders can't wipe out the result the way it does with NOT IN."}}],glossary:[{term:"join",meaning:"Combining two tables by pairing rows whose key columns match, written JOIN other ON condition."},{term:"analyst",meaning:"A person whose job is turning data into answers and reports for a business."},{term:"database",meaning:"A program that stores information in organised tables so it can be searched later."},{term:"table",meaning:"A grid of data with named columns and one row per thing, like one spreadsheet sheet."},{term:"row",meaning:"One line of a table, describing one thing such as one customer or one order."},{term:"column",meaning:"One named field that every row of a table has, such as name or amount."},{term:"SQL",meaning:"Structured Query Language, the language used to ask databases questions."},{term:"query",meaning:"One SQL request that reads tables and returns a result table."},{term:"queries",meaning:"More than one query; SQL requests that each return a result table."},{term:"dialect",meaning:"One database product's slightly different version of SQL."},{term:"SQLite",meaning:"A small database built into Python, used for every query in this lesson."},{term:"primary key",meaning:"A column whose value is different on every row, so it identifies exactly one row."},{term:"foreign key",meaning:"A column holding another table's primary key, linking rows, like orders.customer_id pointing at customers.id."},{term:"NULL",meaning:"SQL's marker for a missing or unknown value. It is not 0 and not empty text."},{term:"grain",meaning:"What one row of a table or result stands for, such as one order or one payment."},{term:"one-to-many",meaning:"A link where one row on one side can match many rows on the other, like one customer with many orders."},{term:"one-to-one",meaning:"A link where each row matches at most one row on the other side, so a join copies nothing."},{term:"clause",meaning:"One part of a SQL query that starts with a keyword, such as FROM, WHERE or GROUP BY."},{term:"FROM",meaning:"The clause naming the table a query starts from."},{term:"ON",meaning:"The part of a join giving the rule that decides which rows pair up; it is checked during the join."},{term:"WHERE",meaning:"The clause that filters rows after the join, keeping only rows where its condition is true."},{term:"GROUP BY",meaning:"The clause that collapses rows sharing a value into one row per group, usually with aggregates."},{term:"HAVING",meaning:"The clause that filters groups after GROUP BY, keeping groups where its condition is true."},{term:"SELECT",meaning:"The clause that chooses or calculates the columns shown in the result."},{term:"ORDER BY",meaning:"The clause that sorts the final result rows."},{term:"alias",meaning:"A short nickname for a table or column in a query, such as c for customers."},{term:"AS",meaning:"The SQL word that gives a column or table a new name, as in o.id AS order_id."},{term:"inner join",meaning:"Written JOIN or INNER JOIN; keeps only pairs of rows that match on both sides."},{term:"left join",meaning:"Written LEFT JOIN; keeps every row of the left table and fills unmatched right columns with NULL."},{term:"RIGHT JOIN",meaning:"A join that keeps every row of the right table; SQLite supports it from version 3.39."},{term:"FULL OUTER JOIN",meaning:"A join that keeps every row of both tables, with NULLs on whichever side has no match."},{term:"join key",meaning:"The column or columns compared in a join's ON condition, such as customer_id."},{term:"unique",meaning:"Never repeated: each value appears on at most one row."},{term:"many-to-many",meaning:"A join where the key repeats on both sides, so matching rows multiply, such as 2 times 3 giving 6."},{term:"three-valued logic",meaning:"SQL's logic where a condition can be true, false or unknown; unknown appears whenever NULL is compared."},{term:"true",meaning:"The answer that makes WHERE and HAVING keep a row; SQLite shows it as 1."},{term:"false",meaning:"The answer that makes WHERE drop a row; SQLite shows it as 0."},{term:"unknown",meaning:"SQL's third logic answer, given when NULL is compared; WHERE drops rows that are unknown."},{term:"IS NULL",meaning:"The correct test for a blank value; it always answers plainly true or false."},{term:"IS NOT NULL",meaning:"The test for a value that is present; it always answers plainly true or false."},{term:"filter",meaning:"A condition that keeps some rows and removes the rest, as WHERE does."},{term:"OR",meaning:"Combines two conditions; true if either is true, so true OR unknown is true."},{term:"aggregate",meaning:"A function that turns many values into one, such as COUNT, SUM or AVG."},{term:"function",meaning:"A named calculation that takes values and gives back a result, such as SUM(amount)."},{term:"COUNT",meaning:"An aggregate: COUNT(*) counts rows, while COUNT(column) counts only non-NULL values."},{term:"DISTINCT",meaning:"Inside COUNT, means count each different value only once."},{term:"AVG",meaning:"An aggregate giving the average, dividing by the number of non-NULL values only."},{term:"SUM",meaning:"An aggregate that adds values up; over no rows or only NULLs it returns NULL."},{term:"COALESCE",meaning:"A function returning the first of its values that is not NULL, such as COALESCE(NULL, 0) giving 0."},{term:"NULLIF",meaning:"A function returning NULL when its two values are equal, used to avoid dividing by zero."},{term:"intermediate table",meaning:"A result that exists only partway through running a query, such as the rows after a join."},{term:"condition",meaning:"A test that can be true, false or unknown, such as o.amount > 100."},{term:"matching",meaning:"Deciding which rows pair up in a join, using the ON condition."},{term:"intent",meaning:"What the person asking a question actually wants to know."},{term:"subquery",meaning:"A query written inside another query, in brackets, whose result the outer query uses."},{term:"NOT IN",meaning:"Tests whether a value differs from every item in a list; a NULL in the list makes it never true."},{term:"AND",meaning:"Combines conditions that must all be true; with an unknown and no false, the result is unknown."},{term:"NOT EXISTS",meaning:"True when an inner query finds no rows; it only answers true or false, so it is NULL-safe."},{term:"SELECT 1",meaning:"An inner query's way of saying 'return something if a row exists'; the value itself doesn't matter."},{term:"NULL-safe",meaning:"Gives the right answer even when NULL values are present in the data."},{term:"anti-join",meaning:"A query for rows in one table that have no match in another, like customers who never ordered."},{term:"revenue",meaning:"The total money a business takes in from sales."},{term:"double counting",meaning:"Adding the same amount more than once, often because a join copied rows."},{term:"uniqueness check",meaning:"A GROUP BY ... HAVING COUNT(*) > 1 query that shows key values appearing more than once."},{term:"CTE",meaning:"Common Table Expression: a named temporary result written WITH name AS (...) that later parts of the query can read."},{term:"WITH",meaning:"The SQL word that starts a CTE, as in WITH paid AS (...)."},{term:"narrate",meaning:"To explain your reasoning out loud while you work, as interviewers like to hear."},{term:"orphan order",meaning:"An order whose customer is missing or doesn't exist in the customers table."}]};export{e as default};
