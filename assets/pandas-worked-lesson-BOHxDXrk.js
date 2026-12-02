const e={id:"pandas-worked-lesson",unitId:"pandas",order:1,title:"Make joins and missing values explicit",summary:"Joins and blanks are where pandas analyses most often go silently wrong: a duplicated key multiplies rows, an inner merge drops unmatched rows, and a blank gets treated as zero. This lesson shows, table by table, how to merge orders to a product lookup safely with validate, row counts and an indicator column. It then shows how to compute revenue by category without losing an order and how to decide what a missing refund really means.",keyPoints:["Decide which key identifies each row on each side, and each table's grain, before you merge.",'merge(validate="many_to_one") raises an error when the lookup has duplicate keys instead of silently multiplying rows and inflating totals.',"Compare row counts before and after the merge and find unmatched keys with indicator=True or an anti-join.",'Use a left merge from the facts table and label unmatched rows "unknown", because groupby drops NaN keys by default.',"Use named aggregation so the output grain is readable, and reconcile the grouped total with the original.","A blank can mean unknown, unrecorded or not applicable; inspect missingness by group and fill with zero only when the data contract says so, then document the decision."],body:"",resources:[],video:{youtubeId:"iYWKfUOtGaw",title:"How do I merge DataFrames in pandas?",channel:"Data School"},check:[{q:"You merge purchases to a product lookup and revenue totals jump. Explain how validate='many_to_one' would have caught it and what you check around the merge.",rubric:["validate raises if the lookup side has duplicate keys instead of silently multiplying rows","Compare row counts before and after the merge","Check unmatched keys with an indicator or an anti-join","Decide which keys identify each observation before merging"]},{q:"Refund amounts are missing for 30 percent of rows. Why is fillna(0) not automatically correct, and how do you decide?",rubric:["Missing can mean unknown, unrecorded or not applicable, and each needs different handling","Inspect missingness by group to see if it is concentrated","Treat missing as zero only when the data contract says a missing refund means no refund","Document the decision so totals can be reconciled"]},{q:"Some purchases reference products not in the lookup. Walk through computing revenue by category without silently dropping them.",rubric:["Use a left merge from purchases so unmatched rows survive","Label unmatched category as unknown rather than letting them vanish","Use groupby with named aggregations so the output grain is readable","Report how many unmatched rows there are and why"]}],bites:[{emoji:"💸",title:"The revenue that came from nowhere",body:`You run a small online shop. 🛍️ You have two lists:
- **orders**: who bought which product, for how much;
- **products**: which category each product belongs to.

Your manager asks something simple: *"How much revenue did each category make?"* You stitch the two lists together, add up the money, and report a total that is **27 percent higher** than what the bank says came in. 🏦

Nobody stole anything. Nothing was charged twice. The extra money was **created by the way the lists were joined**. 😱

This is the most common way analysts produce wrong numbers with **pandas**, Python's toolkit for tables. Three silent mistakes:
1. A join **copies** rows when a matching label appears twice.
2. A join **drops** rows that have no match.
3. A blank cell gets treated as **zero** when it really means *"we don't know"*.

None of these raises an error by default. The numbers just come out wrong, and they **look perfectly believable**.

Think of a wedding seating plan. 💒 You have a guest list and a table plan.
- If one guest's name appears on **two** tables in the plan, a careless matcher seats them twice and orders two meals. 🍽️🍽️
- If a guest is **missing** from the plan, they might be quietly left off the catering count.

The fix isn't cleverness; it's being **explicit**: decide what identifies each guest, check each name appears exactly once, and **count heads before and after matching**.

By the end you'll be able to:
- join an orders table to a product list safely,
- catch duplicate labels automatically,
- find orders with no match,
- decide what a blank means before filling it,
- compute revenue by category **without losing a single order**. ✅`,quiz:{q:"In the seating-plan analogy, what does a guest appearing on two tables correspond to?",options:["A blank refund","An order with no matching product","A product listed twice in the lookup, so its orders get copied"],answer:2,why:"A key that appears twice on the lookup side makes every matching order get copied, inflating totals."}},{emoji:"🐼",title:"pandas in one minute",explain:{what:"pandas is a Python library for tables: a DataFrame is a table, a Series is one column, and the index is the row labels.",how:'Import it as pd, build or read in a DataFrame, pick a column with df["name"], and run commands on it such as .sum(), or functions such as len(df).',why:"Every step is written down, rerunnable and checkable, which lets you build safety checks into joins and calculations instead of trusting your eyes."},body:'**Python** is a programming language, and a **library** is a ready-made bundle of code you can borrow. **pandas** is the Python library for working with tables, like a spreadsheet you control by typing instructions. You bring it in with:\n\n```python\nimport pandas as pd\n```\n\n`import` brings the library in; `as pd` gives it a short nickname, so you write `pd.` instead of `pandas.` every time.\n\nThe words you\'ll see constantly:\n- A **DataFrame** is a pandas table, with named columns and numbered rows. Like one sheet in a spreadsheet. 📄\n- A **row** is one record (one order); a **column** is one field (the amount of every order).\n- A **Series** is a single column of a DataFrame. If `df` is a table, `df["amount"]` is the `amount` column, a Series.\n- The **index** is the row labels shown on the left: 0, 1, 2 and so on by default. Like row numbers in a spreadsheet, except they can be any labels.\n\n```text\n        order_id  amount     ← column names\nindex → 0       1      20     ← one row (one order)\n        1       2      35\n        2       3      20\n                 ↑\n          df["amount"] is this whole column: a Series\n```\n\nA **function** is a named, reusable recipe you run by writing its name and brackets, like `len(df)` (count the rows). pandas tables also come with built-in commands you attach with a dot, like `df["amount"].sum()` (add up the column).\n\nWhy use pandas instead of a spreadsheet? Because every step is **written down** and can be rerun on next month\'s data in one click, and checked by someone else. 🔁 That\'s exactly what makes it possible to put **safety checks** right into the steps, as you\'ll see.',words:["Python","library","pandas","DataFrame","row","column","Series","index","function"],quiz:{q:'If `df` is a DataFrame, what is `df["amount"]`?',options:["A Series: the amount column","The whole table sorted by amount","The row labels"],answer:0,why:"Square brackets with a column name pick that one column, which pandas calls a Series."}},{emoji:"🔑",title:"Keys, lookups and grain",explain:{what:"A key is the column used to match rows between tables; a lookup table maps each key to extra information; the grain is what one row represents.",how:"Before joining, state each table's grain and the key that identifies a row: purchases are one row per order (product_id may repeat); products are one row per product (product_id must be unique).",why:"Knowing the grain and key tells you what counts and sums mean, and what to check. A lookup key that isn't unique is exactly what multiplies rows."},body:`Three ideas decide whether a join is safe.

A **key** is a column (or set of columns) used to **match rows between two tables**, like a product id. 🔑 In our shop, \`product_id\` connects an order to its product.

A **lookup table** is a small table that maps a key to extra information, like product id → category. **Each key should appear exactly once**, like each word appearing once in a dictionary. 📖

| product_id | category |
|---|---|
| P1 | Books |
| P2 | Games |

The **grain** is **what one row represents**:
- the orders table: *one row per order*;
- the products table: *one row per product*.

Knowing the grain tells you what a count or sum means. Count rows in the orders table: number of orders. Count rows in the products table: number of products. Mix the grains up carelessly and you get nonsense. 🌾

**The habit:** before any join, say out loud for **each** table:
1. what one row is (its grain), and
2. which key identifies a row.

\`\`\`text
purchases: grain = one row per order;   identified by order_id;
           product_id may repeat (many orders of one product)
products:  grain = one row per product; identified by product_id;
           product_id must appear ONCE
\`\`\`

This 10-second habit is what interviewers listen for, and it's what would have caught the 27 percent mystery. If you *expect* \`product_id\` to appear once in the lookup, you can **check** that it does, instead of hoping. 🕵️`,words:["key","lookup table","grain"],quiz:{q:"What is the grain of a table with one row for each customer each day?",options:["One row per customer per day","One row per customer","One row per day"],answer:0,why:"The grain is what one row represents: a customer on a particular day. Keys would be customer and date together."}},{emoji:"🧵",title:"Merges: inner versus left",explain:{what:"A merge (join) combines two tables by matching a key; an inner merge keeps only matched rows, while a left merge keeps every left row and fills gaps with NaN.",how:'Put your main table (orders) on the left and choose how="left" so no order is lost. Unmatched rows get NaN in the new columns.',why:"pandas defaults to inner, which silently drops unmatched rows and their revenue. Choosing left keeps every order so you can see and report the gaps."},body:`A **merge** (also called a **join**) combines two DataFrames by matching rows on a key, like VLOOKUP in a spreadsheet. 🧵 For each order, pandas finds the product row with the same \`product_id\` and glues its columns on.

The big choice: **what happens to rows with no match?**

Small example: orders for P1 and P9, and a lookup that only knows P1.

\`\`\`text
orders              lookup
order  product      product  category
1      P1           P1       Books
5      P9
\`\`\`

An **inner merge** keeps **only rows whose key appears in both tables**. Unmatched rows **vanish**:

\`\`\`text
inner result
order  product  category
1      P1       Books          ← order 5 is gone! 👻
\`\`\`

A **left merge** keeps **every row of the left table**. Where there's no match, the new columns are filled with **NaN**:

\`\`\`text
left result
order  product  category
1      P1       Books
5      P9       NaN            ← order 5 survives ✅
\`\`\`

**NaN** stands for "not a number": pandas' marker for a **missing value**. It's a blank cell, **not zero**. 🕳️

| Merge type | Unmatched left rows | Use it when |
|---|---|---|
| inner | dropped | you only want rows present in both |
| left | kept, with NaN | you're **adding information** to your main table |

**pandas' default is inner.** So the obvious one-line merge silently drops orders with unknown products. When you're adding categories to orders (the usual job), you nearly always want **left**, with the orders on the left.`,words:["merge","join","inner merge","left merge","NaN"],quiz:{q:"You left-merge 100 orders to a lookup; 4 orders have no matching product. How many rows result (assuming the lookup keys are unique)?",options:["96","104","100"],answer:2,why:"A left merge keeps every left row. The 4 unmatched orders stay, with NaN in the lookup's columns."}},{emoji:"🔢",title:"Cardinality: how keys pair up",explain:{what:"Cardinality is how many rows on each side share a key: one-to-one, many-to-one (the normal lookup shape), or many on both sides.",how:"A merge pairs every matching left row with every matching right row, so the output rows for a key equal left count times right count. A duplicate on the lookup side doubles those rows.",why:"Knowing the expected cardinality (many-to-one for lookups) tells you exactly what to check, and explains why duplicated lookup keys inflate totals."},body:`**Cardinality** describes **how many rows on each side can share a key**:

- **One-to-one**: each key appears once on both sides. Like people and passport numbers. 🛂
- **Many-to-one**: a key can repeat on the left but appears **once** on the right. Many orders for one product, one row per product in the lookup. This is the normal shape for *"add info from a lookup"*.
- **One-to-many** and **many-to-many**: the right side repeats keys too.

Why does it matter so much? Because a merge pairs **every** matching left row with **every** matching right row:

\`\`\`text
left: order 2 (P2)        right: P2 → Games
                                 P2 → Toys
result: order 2, Games
        order 2, Toys      ← one order became two rows! 👯
\`\`\`

The count of output rows for one key is:

\`\`\`text
rows on the left with that key × rows on the right with that key
\`\`\`

| Left rows for P2 | Right rows for P2 | Output rows |
|---|---|---|
| 3 | 1 | 3 ✅ |
| 3 | 2 | **6** 🚨 |

So if the lookup *should* be one row per product but secretly has a duplicate, every order of that product gets copied, and every copy carries the order's amount into your revenue total. That's how money appears from nowhere. 💸

**Many-to-one is what you expect** when joining orders to a product lookup. The next sections show how to make pandas **enforce** that expectation.`,words:["cardinality","one-to-one","many-to-one"],quiz:{q:"A product has 4 orders and appears 3 times in the lookup. How many rows does it produce after a merge?",options:["4","12","7"],answer:1,why:"Each of the 4 orders pairs with each of the 3 lookup rows: 4 × 3 = 12 rows."}},{emoji:"📒",title:"The data for this lesson",explain:{what:"The lesson's two tables: ten purchases totalling 330, and a product lookup with a duplicate for P2 and no row for P9.",how:"Add the amounts product by product (60 + 105 + 150 + 15 = 330) and scan the lookup for keys appearing twice or missing.",why:"The known total of 330 is your reconciliation target: any later step that doesn't add up to 330 has gained or lost money."},body:`Here are our two tables. \`purchases\` has one row per order (that's its grain):

| order_id | product_id | channel | amount | refund |
|---|---|---|---|---|
| 1 | P1 | web | 20 | 0.0 |
| 2 | P2 | web | 35 | 5.0 |
| 3 | P1 | store | 20 | NaN |
| 4 | P3 | web | 50 | 0.0 |
| 5 | P9 | web | 15 | 0.0 |
| 6 | P3 | store | 50 | NaN |
| 7 | P2 | web | 35 | 0.0 |
| 8 | P1 | web | 20 | 20.0 |
| 9 | P3 | store | 50 | NaN |
| 10 | P2 | web | 35 | 0.0 |

Add up the amounts:

\`\`\`text
P1 orders (1, 3, 8):      20 + 20 + 20 = 60
P2 orders (2, 7, 10):     35 + 35 + 35 = 105
P3 orders (4, 6, 9):      50 + 50 + 50 = 150
P9 order  (5):                           15
total:               60 + 105 + 150 + 15 = 330
\`\`\`

**Total revenue is 330.** 📌 Hold on to that number: **every later step must still add up to 330.**

\`products\` is the lookup. It's *supposed* to have one row per product, but someone added a second row for P2:

| product_id | category |
|---|---|
| P1 | Books |
| P2 | Games |
| P3 | Games |
| P2 | Toys |

Spot the two problems before reading on: 🔍
1. **P2 appears twice** (Games *and* Toys).
2. **P9** (order 5) **isn't in the lookup at all**.

And one more thing to notice for later: three \`refund\` cells are **NaN**, and they're all \`store\` orders. 🏬 We'll come back to that.`,quiz:{q:"Which problems does the products lookup have?",options:["P2 appears twice and P9 is missing","P1 is missing","No problems"],answer:0,why:"P2 has two rows (Games and Toys), and order 5's product P9 has no row at all."}},{emoji:"🏗️",title:"Building the tables in code",explain:{what:"Code that builds the purchases and products tables from dictionaries of lists, then prints the starting row count (10) and total (330).",how:"pd.DataFrame turns each dictionary entry into a column; np.nan marks missing refunds; len counts rows and .sum() totals a column.",why:"Recording the starting count and total first gives you the baseline every later step must match."},body:'Here\'s how to create these tables in pandas:\n\n```python\nimport numpy as np\nimport pandas as pd\n\npurchases = pd.DataFrame({\n    "order_id":   [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],\n    "product_id": ["P1", "P2", "P1", "P3", "P9", "P3", "P2", "P1", "P3", "P2"],\n    "channel":    ["web", "web", "store", "web", "web", "store", "web", "web", "store", "web"],\n    "amount":     [20, 35, 20, 50, 15, 50, 35, 20, 50, 35],\n    "refund":     [0.0, 5.0, np.nan, 0.0, 0.0, np.nan, 0.0, 20.0, np.nan, 0.0],\n})\nproducts = pd.DataFrame({\n    "product_id": ["P1", "P2", "P3", "P2"],\n    "category":   ["Books", "Games", "Games", "Toys"],\n})\nprint(len(purchases), purchases["amount"].sum())   # 10 330\n```\n\nLine by line:\n- `import numpy as np` brings in **NumPy**, the number-crunching library pandas is built on. We only need it for `np.nan`, the missing-value marker.\n- `pd.DataFrame({...})` builds a table from a **dictionary**: Python\'s way of storing pairs, written `{name: value, ...}`. Each name (like `"order_id"`) becomes a column name, and each **list** (values in square brackets) becomes that column\'s values, in order.\n- Text in quotes, like `"P1"`, is a **string**: Python\'s word for a piece of text.\n- `np.nan` in the `refund` list creates a NaN cell. Because NaN counts as a decimal-number value, pandas stores the whole `refund` column as decimals, which is why it shows `0.0` and `5.0`.\n- `len(purchases)` counts rows: **10**.\n- `purchases["amount"].sum()` picks the `amount` column and adds it up: **330**.\n- The `#` starts a **comment**, a note for humans that Python ignores. Here it records the expected output.\n\nNotice the very first thing we print is the **row count and the total**. 🧮 That\'s not decoration; it\'s the "count heads before matching" step from the wedding analogy. Every check later compares against these two numbers.',words:["NumPy","dictionary","list","string","comment"],quiz:{q:"Why does the refund column show 0.0 instead of 0?",options:["Refunds are always decimals in shops","Because the column contains NaN, which is a decimal value, pandas stores the whole column as decimals","It's a display mistake"],answer:1,why:"NaN is a decimal-number value, so a column containing it is stored as decimals throughout."}},{emoji:"💥",title:"What a careless merge does",explain:{what:"A default (inner) merge against a lookup with a duplicate key copies the P2 orders and drops the unmatched order, giving 12 rows and 420 instead of 10 and 330.",how:"Three P2 orders each match two lookup rows (+3 rows, +105), and the P9 order has no match (−1 row, −15), so revenue rises 27 percent.",why:'It shows how a join can create and destroy money silently. Seeing the exact arithmetic is what lets you explain a "revenue jumped" mystery in an interview.'},body:`The obvious one-liner:

\`\`\`python
naive = purchases.merge(products, on="product_id")
print(len(naive), naive["amount"].sum())   # 12 420
\`\`\`

- \`purchases.merge(products, on="product_id")\` matches each purchase to **every** product row with the same \`product_id\`.
- No \`how=\` is given, so it's the default: **inner**.

Two things happen at once:

**1. Copying.** Every P2 order (2, 7, 10) matches **two** lookup rows (Games and Toys), so each is copied. 👯

\`\`\`text
extra rows:    3
fake revenue:  3 × 35 = +105
\`\`\`

**2. Dropping.** Order 5 (P9) has **no** match, and an inner merge drops it. 👻

\`\`\`text
lost revenue:  −15
\`\`\`

The result:

\`\`\`text
rows:     10 + 3 − 1 = 12
revenue:  330 + 105 − 15 = 420
\`\`\`

The rows that changed:

| order_id | product_id | amount | category | note |
|---|---|---|---|---|
| 2 | P2 | 35 | Games | |
| 2 | P2 | 35 | Toys | copy |
| 7 | P2 | 35 | Games | |
| 7 | P2 | 35 | Toys | copy |
| 10 | P2 | 35 | Games | |
| 10 | P2 | 35 | Toys | copy |
| 5 | P9 | 15 | (gone) | dropped |

Revenue "jumped" from 330 to 420:

\`\`\`text
(420 − 330) ÷ 330 = 90 ÷ 330 ≈ 0.27 = 27 percent
\`\`\`

That's the mystery from the start. **No error, no warning.** 😶 And notice the two mistakes partly **cancel out** (+105 and −15), which makes the result look even more believable.

Two habits would have caught it. Let's build them.`,quiz:{q:"If the lookup had P2 three times (and P9 still missing), what would the naive revenue be?",options:["525","420","330"],answer:0,why:"Each P2 order would appear 3 times: 2 extra copies × 3 orders × 35 = +210. 330 + 210 − 15 = 525."}},{emoji:"🛑",title:"Habit 1: validate the key",explain:{what:`validate="many_to_one" makes pandas check that the lookup side has unique keys and stop with a MergeError if it doesn't.`,how:"Pass validate to merge; wrap it in try/except if you want to print the problem. Then find the culprit rows with duplicated(keep=False).",why:"It turns a silent row-multiplying mistake into a loud error at the moment it happens, before any inflated total reaches a report."},body:'Before merging, ask: **which column identifies each row on each side?** In `products`, `product_id` should identify a product, so it must appear **once**. That\'s **many-to-one**, and pandas can **enforce** it:\n\n```python\ntry:\n    purchases.merge(products, on="product_id", validate="many_to_one")\nexcept pd.errors.MergeError as err:\n    print("Merge refused:", err)\n\nprint(products[products["product_id"].duplicated(keep=False)])\n```\n\nLine by line:\n- `validate="many_to_one"` is an **argument** (an extra setting you pass to a command) telling pandas: *"the left side may repeat keys, the right side must not."* Because P2 appears twice in `products`, pandas **stops with an error** called `MergeError`, saying the merge keys are not unique in the right table, **instead of silently multiplying rows**. 🛑\n- `try:` / `except ... as err:` catches that error so we can print a friendly message instead of the program stopping. In real work, you\'d often *want* it to stop.\n- `products["product_id"].duplicated(keep=False)` gives a True/False column marking every row whose key appears more than once. `keep=False` marks **all** copies, not just the second.\n- Putting that inside `products[...]` keeps only the True rows, so you see the culprits:\n\n|   | product_id | category |\n|---|---|---|\n| 1 | P2 | Games |\n| 3 | P2 | Toys |\n\n(The 1 and 3 on the left are the index: these were rows 1 and 3 of `products`.)\n\nThis is the whole point: **a loud error is far better than a quiet wrong number.** 📢 A smoke alarm that goes off beats a fire nobody notices.\n\nThe other `validate` options follow the same pattern: `"one_to_one"` (neither side may repeat) and `"one_to_many"` (only the left must be unique).',words:["argument"],quiz:{q:'What does `validate="many_to_one"` do when the lookup has duplicate keys?',options:["Silently removes the duplicates","Keeps the first match only","Stops with a MergeError instead of multiplying rows"],answer:2,why:"It checks the cardinality you expect and raises an error if the right side's keys aren't unique. It never fixes anything for you."}},{emoji:"🧹",title:"Fixing the lookup deliberately",explain:{what:"Remove the confirmed-wrong duplicate with drop_duplicates, then guard the fix with an assert that the key is unique.",how:'Ask the data owner which row is correct, drop the others with drop_duplicates(subset=..., keep=...), and add assert products_clean["product_id"].is_unique.',why:"Blindly dropping duplicates can keep the wrong row. Asking first gets the right answer, and the assert catches the problem if it returns."},body:`Now you have a **real question for the data owner**: is P2 a game or a toy? 🎮🧸 This is a **business question**, not a coding one. Suppose they confirm "Games", and that the Toys row is an old mistake. Fix the lookup deliberately:

\`\`\`python
products_clean = products.drop_duplicates(subset="product_id", keep="first")
assert products_clean["product_id"].is_unique
\`\`\`

Line by line:
- \`drop_duplicates(subset="product_id", keep="first")\` keeps the **first** row for each \`product_id\` and drops later ones. Here that removes \`P2 | Toys\`.
- **Only do this after deciding which row is correct.** \`keep="first"\` is not a law of nature: if the owner had said "Toys", keeping the first row would have quietly picked the wrong one. ⚠️
- \`assert ...\` is an **assert**: a check that stops the program if the statement after it is False. \`.is_unique\` is True when no key repeats. So this line says *"make sure every product_id now appears once, or stop"*. It stays in your code, so next month's data gets checked too. 🔒

\`products_clean\`:

| product_id | category |
|---|---|
| P1 | Books |
| P2 | Games |
| P3 | Games |

Why not just run \`drop_duplicates\` on every lookup automatically? Because it **hides** the problem instead of solving it. Somebody created that Toys row, and if it's actually right, you've just mislabelled every P2 sale. Picture a wedding planner who, finding a guest on two tables, simply crosses out whichever table they saw second, without asking. 💒

The order is: **detect** (validate), **investigate** (find the duplicates), **ask** (the owner), **fix** (drop the confirmed wrong row), **guard** (assert).`,words:["assert"],quiz:{q:"Why not run drop_duplicates on every lookup automatically?",options:["It's too slow","Which row is correct is a business question; dropping blindly might keep the wrong one and hide the problem","pandas doesn't allow it"],answer:1,why:"drop_duplicates keeps whichever row comes first, which may be the wrong one. Ask the data owner, then drop deliberately."}},{emoji:"🔍",title:"Habit 2: count rows and flag unmatched keys",explain:{what:"A safe merge: left join, validate the cardinality, add an indicator column, and compare row counts before and after.",how:'Count rows before, merge with how="left", validate="many_to_one" and indicator=True, count rows after, and run value_counts on _merge to see how many matched.',why:"Equal row counts prove nothing was copied; the indicator shows exactly which rows failed to match, so nothing vanishes unseen."},body:`Use a **left** merge so every purchase survives, **count rows** either side, and ask for an indicator column:

\`\`\`python
before = len(purchases)
merged = purchases.merge(
    products_clean, on="product_id", how="left",
    validate="many_to_one", indicator=True,
)
after = len(merged)
print(before, after)                       # 10 10
print(merged["_merge"].value_counts())
\`\`\`

Line by line:
- \`before\` and \`after\` are the row counts either side of the merge. **For a many-to-one left merge they must be equal.** If \`after\` is bigger, something got copied. 🚨 One line catches most join mistakes.
- \`how="left"\` keeps all 10 purchases. Where there's no match, \`category\` becomes NaN.
- \`validate="many_to_one"\` is still there: the check costs nothing, so always keep it.
- \`indicator=True\` adds an **indicator column** called \`_merge\`, saying for each row whether it matched (\`both\`) or came from only one side (\`left_only\` or \`right_only\`).
- \`value_counts()\` counts how often each value appears:

\`\`\`text
both          9
left_only     1
right_only    0
\`\`\`

\`merged\`:

| order_id | product_id | amount | category | _merge |
|---|---|---|---|---|
| 1 | P1 | 20 | Books | both |
| 2 | P2 | 35 | Games | both |
| 3 | P1 | 20 | Books | both |
| 4 | P3 | 50 | Games | both |
| 5 | P9 | 15 | NaN | left_only |
| 6 | P3 | 50 | Games | both |
| 7 | P2 | 35 | Games | both |
| 8 | P1 | 20 | Books | both |
| 9 | P3 | 50 | Games | both |
| 10 | P2 | 35 | Games | both |

10 rows in, 10 rows out. ✅ One order, number 5, is flagged \`left_only\`: it's in purchases but its product isn't in the lookup.`,words:["indicator column"],quiz:{q:"A many-to-one left merge goes from 500 rows to 512. What does that tell you?",options:["Twelve rows had no match","It's normal","Some lookup keys are duplicated, so rows were copied"],answer:2,why:"A many-to-one left merge must keep the row count the same. Extra rows mean the right side repeated some keys."}},{emoji:"👻",title:"The anti-join: who didn't match?",explain:{what:"An anti-join finds rows with no match in the other table, here the orders whose product is missing from the lookup.",how:'Filter the merged table where _merge equals "left_only" using .loc, or skip the merge and use ~isin to keep purchases whose product_id is not in the lookup.',why:"It turns silent gaps into a specific, reportable fact: how many rows, how much money, and the likely cause."},body:`An **anti-join** finds rows in one table that have **no match** in the other. Here: orders whose product isn't in the lookup. With the indicator column, it's one line:

\`\`\`python
unmatched = merged.loc[merged["_merge"] == "left_only", ["order_id", "product_id", "amount"]]
print(unmatched)
\`\`\`

- \`merged["_merge"] == "left_only"\` gives a True/False column: True for rows that came only from the left table.
- \`merged.loc[rows, columns]\` selects **rows** where the condition is True, and only the listed **columns**.

\`unmatched\`:

| order_id | product_id | amount |
|---|---|---|
| 5 | P9 | 15 |

**Another way, without merging at all**, uses \`isin\` ("is in"):

\`\`\`python
missing = purchases[~purchases["product_id"].isin(products_clean["product_id"])]
\`\`\`

- \`isin(...)\` gives True where a purchase's \`product_id\` appears in the lookup's list of ids.
- \`~\` flips True and False, so we keep the ones **not** in the lookup. Same answer: order 5.

**Now report it**, in plain words, with counts and money:

> *"1 of 10 orders (15 of 330 revenue) references product P9, which is not in the lookup; probably a product added after the lookup was last refreshed."*

Why report it instead of just quietly fixing it? 🗣️
- The reader learns how much of the total rests on unknown data (here, about 5 percent: 15 ÷ 330).
- The lookup's owner learns their table is out of date.
- Nobody is surprised later when the numbers are checked.

A good report says **how many** rows were unmatched, **how much** they're worth, and **why** (your best guess at the cause).`,words:["anti-join"],quiz:{q:'What does the `~` do in `purchases[~purchases["product_id"].isin(ids)]`?',options:["Flips True and False, keeping purchases whose product is NOT in the list","Makes the match approximate","Sorts the result"],answer:0,why:"isin marks products found in the list; ~ flips that, so the filter keeps only the unmatched purchases."}},{emoji:"🫥",title:"The groupby trap",explain:{what:"groupby splits rows into groups and calculates per group, but by default it drops rows whose group value is NaN.",how:'Label missing categories with fillna("unknown") before grouping, or pass dropna=False, so unmatched rows form their own visible group.',why:"Without it, unmatched orders vanish from the totals (315 instead of 330) with no warning, undoing all the care taken in the merge."},body:`Now compute revenue by category. **groupby** splits rows into groups that share a value (such as category), runs a calculation on each group, and combines the results. Like sorting receipts into piles by category and totalling each pile. 🧾🧾🧾

Here's the quiet trap: **groupby drops NaN keys by default.** Order 5 has category NaN. Watch:

\`\`\`python
print(merged.groupby("category")["amount"].sum())
\`\`\`

\`\`\`text
category
Books     60
Games    255
\`\`\`

\`\`\`text
60 + 255 = 315    (not 330!)
\`\`\`

Order 5's 15 just **disappeared**, with no warning. 😶 It's like a receipt with no category being dropped on the floor instead of going into a "don't know" pile.

**The fix: label the unmatched rows first.**

\`\`\`python
merged["category"] = merged["category"].fillna("unknown")
\`\`\`

- **fillna** replaces NaN with a value you choose. Here, the text \`"unknown"\`.
- Is that honest? **Yes, here**: we genuinely don't know P9's category, and "unknown" says exactly that. (Later you'll see a case where filling a blank is *not* honest.)

Alternatively, you can ask groupby to keep the NaN group:

\`\`\`python
merged.groupby("category", dropna=False)["amount"].sum()
\`\`\`

\`dropna=False\` means "don't drop NaN keys". Either way works; labelling with \`"unknown"\` makes the output easier to read. 🏷️

| Approach | Order 5 in the output? | Total |
|---|---|---|
| plain groupby | ❌ dropped | 315 |
| fillna("unknown") first | ✅ as "unknown" | 330 |
| groupby(..., dropna=False) | ✅ as NaN | 330 |`,words:["groupby","fillna"],quiz:{q:"You group by category without filling NaN. What happens to rows with a NaN category?",options:["They form a NaN group","They're dropped from the result by default","pandas raises an error"],answer:1,why:"By default groupby drops NaN keys, silently losing those rows. Fill them or use dropna=False."}},{emoji:"📊",title:"Named aggregation and reconciling",explain:{what:"Named aggregation gives each grouped output column a clear name, such as orders and revenue; reconciling checks the grouped total matches the original.",how:'Use .agg(new_name=("column", "calculation")) after groupby, reset_index to make the group a column, and assert the summed revenue equals 330.',why:"Readable outputs make the grain and meaning obvious, and the reconcile check guarantees no order was lost or copied along the way."},body:'Now the grouped summary, written so anyone can read it:\n\n```python\nby_category = (\n    merged.groupby("category")\n          .agg(orders=("order_id", "count"), revenue=("amount", "sum"))\n          .reset_index()\n)\nprint(by_category)\nassert by_category["revenue"].sum() == purchases["amount"].sum()\n```\n\nLine by line:\n- `groupby("category")` forms the piles: Books (orders 1, 3, 8), Games (2, 4, 6, 7, 9, 10), unknown (5).\n- `.agg(...)` runs calculations per pile. This style is **named aggregation**: each piece is written `new_name=("source_column", "calculation")`.\n  - `orders=("order_id", "count")` counts the orders in each pile and calls the result `orders`.\n  - `revenue=("amount", "sum")` adds up the amounts and calls it `revenue`.\n- `.reset_index()` turns `category`, which groupby put into the index, back into an ordinary column.\n- The `assert` **reconciles**: it checks the grouped total equals the original 330. **Reconcile** means confirming two totals that should agree really do. If any order had silently vanished, the program would stop. 🛑\n\n`by_category`:\n\n| category | orders | revenue |\n|---|---|---|\n| Books | 3 | 60 |\n| Games | 6 | 255 |\n| unknown | 1 | 15 |\n\n```text\ncheck: 60 + 255 + 15 = 330 ✅\nGames: 35+35+35 (P2) + 50+50+50 (P3) = 105 + 150 = 255\n```\n\nEvery order is accounted for. (Groups come out sorted alphabetically, and capital letters sort before lowercase, which is why `unknown` comes last.)\n\n**Why name the outputs?** `groupby("category")["amount"].sum()` works, but gives one unnamed column. Named aggregation makes the **output grain** (one row per category) and the meaning of each number obvious: `orders` is a count, `revenue` is a sum. 📛 Your future self, and your reviewer, will thank you.',words:["named aggregation","reconcile"],quiz:{q:'In `.agg(revenue=("amount", "sum"))`, what is `revenue`?',options:["The name of the new output column","The column being added up","A filter"],answer:0,why:"Named aggregation is new_name=(source_column, calculation). revenue names the output; amount is what gets summed."}},{emoji:"❓",title:"What does a blank really mean?",explain:{what:"A blank can mean unknown, unrecorded, or not applicable; only not applicable is safely zero.",how:"Look for evidence of where the blanks fall, and check the data contract (the producing team's documented meaning of each column, including blanks) before filling.",why:`Filling with zero by habit turns "we don't know" into "none", silently changing totals and averages and hiding a data gap.`},body:`Now the \`refund\` column. Three of ten rows (**30 percent**) are NaN. The tempting fix: \`fillna(0)\`. 🙅 Not so fast.

**A blank can mean at least three different things:**

| Meaning | What it says | Example |
|---|---|---|
| **Unknown** | a refund may have happened, but we don't know the amount | the refund field was never filled in |
| **Unrecorded** | refunds happened, but they're stored somewhere else, so this table never got them | store refunds live in the till system 🏬 |
| **Not applicable** | a refund is impossible, so "zero" and "blank" say the same thing | a gift card that can't be refunded 🎁 |

**Only the last one is safely zero.** In the other two, writing 0 would be **claiming something you don't know**: that no refund happened.

Think of a school register. 📋 A blank next to a pupil's name could mean they were absent, the teacher forgot to mark it, or the pupil had left the school. Writing "absent" in every blank would be wrong two times out of three, and nobody reading the register later could tell.

So **what decides** which meaning applies? Two things:

1. **Evidence in the data**: where are the blanks? Spread evenly, or **concentrated** in one group? (Next section.)
2. **The data contract**: the documented agreement, from the team that produces a dataset, about what each column means, **including what a blank means**. 📜 If it says *"refund is blank when no refund was issued"*, then filling with 0 is correct. If it says nothing, you ask.

The principle: **a blank is a question, not an answer.** Decide what it means *before* you fill it.`,words:["data contract"],quiz:{q:"When is `fillna(0)` on refund correct?",options:["Always, refunds are usually zero","When the data contract says a blank refund means no refund was issued","When more than half the rows are blank"],answer:1,why:"Zero is only right when a blank really means none. The data contract (or the data's owner) has to confirm that."}},{emoji:"🔬",title:"Inspect missingness by group",explain:{what:"Inspecting missingness by group means measuring what share of values is missing in each group, to see whether blanks are concentrated.",how:"Make a True/False column with isna, group by something like channel, and take the mean: True counts as 1, so the mean is the share missing.",why:'Concentrated blanks (here 100 percent of store orders) point to a recording gap rather than "no refund", which tells you not to fill with zero.'},body:`First, find out **where** the blanks are:

\`\`\`python
missing_by_channel = (
    purchases.assign(refund_missing=purchases["refund"].isna())
             .groupby("channel")
             .agg(rows=("order_id", "count"), missing_share=("refund_missing", "mean"))
)
print(missing_by_channel)
\`\`\`

Line by line:
- \`purchases["refund"].isna()\` gives True where refund is NaN, False otherwise.
- \`.assign(refund_missing=...)\` adds that as a new column on a **copy** of the table (the original is untouched).
- \`.groupby("channel")\` makes two piles: \`store\` and \`web\`.
- \`.agg(rows=..., missing_share=("refund_missing", "mean"))\` counts rows and takes the **mean** (average) of the True/False column.

Why does the average of True/False give a share? Because **True counts as 1 and False as 0**:

\`\`\`text
store: True, True, True              → (1+1+1) ÷ 3 = 1.0  (100% missing)
web:   False × 7                     → 0 ÷ 7      = 0.0  (0% missing)
\`\`\`

| channel | rows | missing_share |
|---|---|---|
| store | 3 | 1.0 |
| web | 7 | 0.0 |

**Every missing refund is an in-store order, and every in-store order is missing.** 🎯 That's not random. That pattern shouts **"unrecorded"**: store refunds are probably handled by a different system, the till, and never reach this table.

Filling with 0 would claim that **store customers never get refunds**, a confident statement with zero evidence behind it.

**Missingness** (the pattern of which values are missing) concentrated in one group is a clue about the cause. Spread evenly at random, blanks are more likely "unknown". Concentrated in one channel, country or date, they usually mean a **recording gap** there. 🕳️`,words:["mean","missingness"],quiz:{q:"A True/False column has 2 Trues and 6 Falses. What is its mean?",options:["0.33","2","0.25"],answer:2,why:"True counts as 1 and False as 0: (1 + 1) ÷ 8 = 0.25, meaning 25 percent are True."}},{emoji:"🧾",title:"Why fillna(0) changes answers",explain:{what:"Filling blanks with zero can leave totals unchanged but changes averages (3.57 vs 2.50 here), and neither is right when data is unrecorded.",how:"Fill with zero only if the data contract says blank means none. Otherwise keep NaN, report the complete part (web) separately, request the missing data, and document the decision.",why:"Documenting the choice lets others reconcile your totals and prevents a habit (fillna(0)) from quietly turning missing data into false facts."},body:`Does the choice really matter? Let's calculate.

The known refunds: 0, 5, 0, 0, 20, 0, 0 (seven web orders).

**Total refunds:**

\`\`\`text
skip NaN:       0 + 5 + 0 + 0 + 20 + 0 + 0 = 25
fill with 0:    25 + 0 + 0 + 0               = 25
\`\`\`

The same! pandas' \`sum()\` skips NaN when adding, so the total is 25 either way. 🤔 But that hides the real problem: the true total includes store refunds we **don't have**.

**Average refund per order:**

\`\`\`text
skip NaN (pandas' default for mean):  25 ÷ 7  = 3.57
fill with 0 first:                    25 ÷ 10 = 2.50
\`\`\`

Two different answers from the same data, and **neither is right for store orders**. The first ignores store orders entirely; the second pretends they had no refunds. 🎭

**The decision rule:**
> Treat missing as zero **only when the data contract says a missing refund means no refund.**

Otherwise:
- **keep NaN** (don't invent numbers),
- **report web refunds separately**, where the data is complete,
- **ask for the store refund data** from the team that owns the till system.

**Then document the decision**: a comment in the code or a note next to the result. 📝 For example:

\`\`\`python
# refund is NaN for all store orders (store refunds are kept in the till system).
# Not filled with 0; net revenue is reported for web orders only.
\`\`\`

Why bother? When finance reconciles your totals against theirs, they'll see exactly why yours differ, instead of spending a day hunting for the gap. 🕵️ A documented decision turns *"your number is wrong"* into *"ah, that's the store refunds"*.`,quiz:{q:"Refunds are 25 over 7 known rows, and 3 are NaN. What's the mean refund if you fill NaN with 0?",options:["2.50","3.57","8.33"],answer:0,why:"Filling with 0 makes 10 rows: 25 ÷ 10 = 2.50. Skipping NaN gives 25 ÷ 7 = 3.57."}},{emoji:"🎬",title:"Worked example: the full flow",explain:{what:"The complete flow for revenue by category: grain, count, validate, left merge with indicator, label unknowns, group and reconcile, decide on blanks, report caveats.",how:"Follow eight steps, checking the count (10 → 10) and total (330) throughout, fixing the lookup with its owner, and stating the unmatched order and missing store refunds in the report.",why:"It shows interviewers a disciplined, explicit routine in which every risk (copies, drops, NaN keys, blanks) has a matching check."},body:`Question: *"Compute revenue by category for last month, net of refunds where known."* Here's the full flow, with what you'd say at each step:

\`\`\`text
Step 1  Grain:     purchases = one row per order (key order_id);
                   products  = one row per product (key product_id).
Step 2  Count:     10 orders, revenue 330.
Step 3  Validate:  merge with validate="many_to_one" -> MergeError: P2 twice.
                   Owner confirms P2 = Games. Drop the Toys row. 3 products left.
Step 4  Merge:     left merge with indicator. Rows before 10, after 10.
                   _merge: both 9, left_only 1 (order 5, P9, 15).
Step 5  Label:     category NaN -> "unknown" so groupby keeps it.
Step 6  Group:     Books 3 / 60, Games 6 / 255, unknown 1 / 15. Sum 330. OK.
Step 7  Refunds:   30% missing, all in store, all store rows missing.
                   Not safe to fill with 0. Net revenue reported for web only;
                   store refunds requested from the store system.
Step 8  Report:    "Games 255, Books 60, unknown 15 (1 order, product P9 not in
                   lookup). Lookup had a duplicate for P2, fixed with owner.
                   Store refunds are not in this table, so net figures are web-only."
\`\`\`

**Why each step is there:**

| Steps | Job | Protects against |
|---|---|---|
| 1–4 | make the join explicit | copied rows and dropped orders; count stays 10 → 10 |
| 5 | label unknowns | groupby silently dropping order 5 |
| 6 | group and reconcile | any money gained or lost (must equal 330) |
| 7 | decide what blanks mean | "unknown" becoming "zero" by habit |
| 8 | state the caveats | confusion when someone checks your totals |

Notice that almost none of this is clever code. 🧠 It's a **sequence of explicit decisions**, each backed by a check: a count, a validate, an indicator, an assert. The total of 330 runs through the whole flow from start to finish, and at the end, every penny is accounted for. 🧵💰`,quiz:{q:"In the flow, which step stops groupby from silently dropping order 5?",options:["Step 3: validate",'Step 5: fill the missing category with "unknown"',"Step 7: refunds"],answer:1,why:'groupby drops NaN keys by default. Labelling the category as "unknown" keeps order 5 in its own group.'}},{emoji:"🚧",title:"Common mistakes",body:'The traps that produce believable wrong numbers:\n\n1. **Merging without thinking about keys.** It feels like a formality, but it\'s where duplicated revenue comes from. Name the key and grain of each table first.\n2. **Leaving `how` at the default.** The default is inner, which silently drops unmatched rows. For *"add information to my main table"* you usually want `how="left"`.\n3. **Not counting rows before and after.** A many-to-one left merge must keep the row count identical. One line catches most join mistakes.\n4. **Fixing duplicates with `drop_duplicates` blindly.** Which row is correct is a business question. Ask, then drop.\n5. **`fillna(0)` by reflex.** It turns "unknown" into "none". Inspect missingness by group, check the data contract, then decide.\n6. **Forgetting that groupby drops NaN keys.** Fill the key with `"unknown"` (or use `dropna=False`) and reconcile totals.\n7. **Unnamed outputs.** `groupby("category")["amount"].sum()` works, but named aggregation makes the output grain and meaning obvious.\n\nEvery one of these produces **no error**. That\'s what makes them dangerous, and why the checks (validate, row counts, indicator, assert) matter: they turn silent mistakes into loud ones. 📢',quiz:{q:"Which single habit catches most join mistakes?",options:["Sorting the table first","Comparing row counts before and after the merge","Using inner merges"],answer:1,why:"A many-to-one left merge must keep the row count identical, so a change immediately signals copied or lost rows."}},{emoji:"🎤",title:"How this shows up in interviews",body:`A pandas screen at Meta, Amazon or a big company's analytics team often hides **exactly these traps**: a duplicated key in a lookup table, orders with no matching product, and a column full of NaN. 🪤

**The interviewer wants to hear you be explicit before you type.** Say:
> *"Purchases are one row per order; products should be one row per product, so this is many-to-one. I'll merge left with \`validate='many_to_one'\` and \`indicator=True\`, and compare row counts before and after."*

**Likely questions, with answers:**

- *"Your revenue went up after the merge. Why?"*
  > "The lookup side probably has duplicate keys, so rows were multiplied. \`validate\` would raise an error instead of multiplying."
- *"What about the missing values?"*
  > "A blank could mean unknown, unrecorded or not applicable. I'd look at missingness by group first, and only fill with zero if the data contract says blank means none. I'd document the choice."
- *"How do you find the unmatched rows?"*
  > "The indicator column, filtering for \`left_only\`, or an anti-join with \`isin\`."
- *"What if two columns form the key?"*
  > "Pass a list: \`on=['store_id', 'product_id']\`."
- *"What would you report?"*
  > "Counts and revenue of unmatched rows, and why they're unmatched."

**Try it:** a colleague merges 1,000 orders to a customer lookup with a left merge and gets 1,040 rows. What happened? 🤔

\`\`\`text
left merge, many-to-one expected: rows should stay 1,000
got 1,040 → 40 extra rows → some customers appear more than once in the lookup
\`\`\`

The fix: add \`validate="many_to_one"\` (it would have raised a MergeError), find the duplicates with \`duplicated(keep=False)\`, and ask the data owner which row is correct. 🎯`,quiz:{q:"A left merge of 1,000 orders to a customer lookup gives 1,040 rows. What one argument would have caught it?",options:['how="inner"',"indicator=True",'validate="many_to_one"'],answer:2,why:'The extra 40 rows mean duplicate customer keys. validate="many_to_one" raises a MergeError instead of multiplying rows.'}},{emoji:"🏁",title:"Recap: make it explicit",body:`Your checklist for any join or blank:

- 🔑 **Decide the key and grain** of each table **before** merging: purchases are one row per order; the lookup must be one row per product.
- 🛑 \`validate="many_to_one"\` **raises an error** when the lookup has duplicate keys, instead of silently multiplying rows (the naive merge turned 330 into 420).
- 🔢 **Compare row counts** before and after a merge (10 → 10), and use \`indicator=True\` or an **anti-join** to find unmatched keys.
- 🧵 Use a **left merge** from the main table so unmatched rows survive, and label them \`"unknown"\` so **groupby keeps them** (otherwise 315, not 330).
- 📊 Use **named aggregation** so the output grain and meaning are readable, then **reconcile** the total with an assert.
- ❓ A blank can mean **unknown, unrecorded or not applicable**. Inspect **missingness by group** (all store refunds missing!) and treat blank as zero **only when the data contract says so**.
- 📝 **Report** how many rows were unmatched or missing, why, and what you decided.

Next up: the **✅ Check** step. Explain these in your own words, and the coach will tell you what you nailed. Every penny accounted for! 🎉`,quiz:{q:"Last one! What's the right first step before any merge?",options:["Decide each table's grain and which key identifies a row","Fill all NaN with 0","Drop all duplicates"],answer:0,why:"Knowing the grain and key tells you what cardinality to expect, which tells you what to validate and count."}}],glossary:[{term:"Python",meaning:"A popular programming language."},{term:"library",meaning:"A ready-made bundle of code you can borrow in your own program."},{term:"pandas",meaning:"The Python library for working with tables of data, like a spreadsheet you control by typing instructions."},{term:"DataFrame",meaning:"A pandas table, with named columns and numbered rows."},{term:"row",meaning:"One record in a table, such as one order."},{term:"column",meaning:"One field in a table, such as the amount of every order."},{term:"Series",meaning:"A single column of a DataFrame."},{term:"index",meaning:"The row labels of a DataFrame, shown on the left; 0, 1, 2 and so on by default."},{term:"function",meaning:"A named, reusable recipe you run by writing its name and brackets, such as len(df)."},{term:"key",meaning:"A column (or set of columns) used to match rows between two tables, such as product_id."},{term:"lookup table",meaning:"A small table mapping each key to extra information, such as product to category; each key should appear once."},{term:"grain",meaning:"What one row of a table represents, such as one order or one product."},{term:"merge",meaning:"Combining two DataFrames by matching rows on a key, like VLOOKUP in a spreadsheet."},{term:"join",meaning:"Another word for merge."},{term:"inner merge",meaning:"A merge that keeps only rows whose key appears in both tables; unmatched rows vanish."},{term:"left merge",meaning:"A merge that keeps every row of the left table, filling NaN where there is no match."},{term:"NaN",meaning:`"Not a number": pandas' marker for a missing value. A blank cell, not zero.`},{term:"cardinality",meaning:"How many rows on each side of a merge can share a key."},{term:"one-to-one",meaning:"Each key appears once on both sides of a merge."},{term:"many-to-one",meaning:"A key can repeat on the left but appears once on the right, the normal shape for a lookup."},{term:"NumPy",meaning:"The number-crunching Python library pandas is built on; it provides np.nan."},{term:"dictionary",meaning:"Python's way of storing pairs of names and values, written {name: value}."},{term:"list",meaning:"Python's way of storing values in order, written in square brackets."},{term:"string",meaning:"Python's word for a piece of text, written in quotes."},{term:"comment",meaning:"A note for humans in code, starting with #, which Python ignores."},{term:"argument",meaning:'An extra setting you pass to a command, such as validate="many_to_one".'},{term:"assert",meaning:"A line of code that stops the program if the statement after it is False."},{term:"indicator column",meaning:"The _merge column a merge can add, saying whether each row matched (both) or came from one side only."},{term:"anti-join",meaning:"Finding rows in one table that have no match in the other."},{term:"groupby",meaning:"Splitting rows into groups that share a value, calculating on each group, and combining the results."},{term:"fillna",meaning:"A pandas command that replaces NaN with a value you choose."},{term:"named aggregation",meaning:"Writing a groupby so each output column gets a clear name you choose, such as revenue."},{term:"reconcile",meaning:"Confirming that two totals which should agree really do, such as grouped revenue and the original 330."},{term:"data contract",meaning:"The documented agreement from the team producing a dataset about what each column means, including what a blank means."},{term:"mean",meaning:"The average: add up the values and divide by how many there are."},{term:"missingness",meaning:"The pattern of which values are missing, such as whether blanks are concentrated in one group."}]};export{e as default};
