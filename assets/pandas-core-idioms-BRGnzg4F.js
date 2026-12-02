const e={id:"pandas-core-idioms",unitId:"pandas",order:2,title:"Pandas core idioms: groupby, merge, pivot, vectorisation, missing data",summary:"Pandas interviews test whether you can turn a question into a handful of standard operations instead of loops. This lesson builds one small orders table and shows it before and after each move: selecting with loc and iloc, groupby with agg and transform, merge with validation, pivot_table and melt, vectorised arithmetic instead of apply, and deliberate handling of missing data. It also explains the traps interviewers probe, such as chained indexing that silently changes nothing.",keyPoints:["Select with .loc[rows, columns] for labels and boolean masks and .iloc for positions; wrap each condition in parentheses when combining with &, | and ~.",'Chained indexing such as df[df.a > 0]["b"] = 1 writes to a temporary copy and is lost; write df.loc[df.a > 0, "b"] = 1.',"groupby().agg() collapses to one row per group (revenue per customer); named aggregation keeps output column names flat.","groupby().transform() returns a same-length result aligned to the original rows (each order's share of its customer's total); it is the window-function equivalent.","merge with explicit how, validate and indicator=True catches duplicate keys and unmatched rows before they corrupt a sum.","pivot_table reshapes long to wide with an aggregator and melt goes back.","apply with axis=1 calls a Python function once per row; vectorised arithmetic and np.where run in compiled code over whole columns, so reserve apply for logic that cannot be expressed on columns.","Decide per column whether NaN means zero, unknown or not applicable before filling or dropping it."],body:"",resources:[{title:"pandas user guide: Group by: split-apply-combine",url:"https://pandas.pydata.org/docs/user_guide/groupby.html",type:"article",free:!0},{title:"pandas user guide: Merge, join, concatenate and compare",url:"https://pandas.pydata.org/docs/user_guide/merging.html",type:"article",free:!0},{title:"pandas user guide: Working with missing data",url:"https://pandas.pydata.org/docs/user_guide/missing_data.html",type:"article",free:!0},{title:"StrataScratch: Python and pandas interview questions",url:"https://www.stratascratch.com/",type:"practice",free:!0}],video:{youtubeId:"txMdrV1Ut64",title:"Python Pandas Tutorial (Part 8): Grouping and Aggregating - Analyzing and Exploring Your Data",channel:"Corey Schafer"},check:[{q:"Explain when you use groupby().agg versus groupby().transform, with a one-line example of each on an orders table.",rubric:["agg collapses to one row per group, e.g. revenue per customer","transform returns a same-length result aligned to the original rows, e.g. each order's share of its customer's total","transform is the window-function equivalent","Named aggregation keeps column names flat"]},{q:"A colleague writes df[df.a > 0]['b'] = 1 and nothing changes. Explain what happened and the correct idiom.",rubric:["Chained indexing may operate on a copy, so the assignment is lost and a SettingWithCopy warning appears","Use df.loc[df.a > 0, 'b'] = 1 to select rows and columns in one operation","Use .loc for labels and .iloc for positions","Wrap each boolean condition in parentheses when combining with & and |"]},{q:"Why is df.apply with a Python lambda a loop in disguise, and how would you rewrite a row-wise discount calculation to be vectorised?",rubric:["apply calls the Python function once per row, which is slow","Vectorised column arithmetic runs in C across the whole column","Use np.where or boolean masks for conditional logic, e.g. np.where(df.amount > 100, df.amount * 0.9, df.amount)","Reserve apply for logic that truly cannot be expressed on columns"]}],bites:[{emoji:"🐼",title:"A million orders, one question",body:`Picture your first week as a **data analyst** (someone whose job is answering business questions with data). Your manager forwards a spreadsheet of **a few million online orders** and asks: *"What is each customer's total spend, and how much of it came from their single biggest order?"*

You could do it the patient way: go down every row, keep a running total per customer on a notepad, then go down again to work out the shares. With a few million rows, that notepad would need a forklift. 🏋️

Computers face the same problem. Writing step-by-step instructions that walk through every row is long, easy to get wrong, and slow. So analysts use **pandas**: a free toolkit for the **Python** programming language that lets you say *what* you want ("group the orders by customer and add up the amounts") instead of spelling out *how* to visit every row.

Data jobs test this directly. In a pandas **interview** you get a small table and a question, and the interviewer watches whether you reach for the right classic move, and whether you know the traps around it.

**In this lesson you'll learn to:**
- pick out rows and columns (and avoid an edit that silently does nothing),
- summarise per group in two different "shapes" of answer,
- join two tables without accidentally doubling your numbers,
- flip tables between long and wide,
- do maths on a whole column at once instead of row by row,
- handle blank cells on purpose.

Every term gets explained the first time it shows up. Let's cook. 👩‍🍳`,words:["data analyst","pandas","Python","interview"],quiz:{q:"What is pandas' big promise?",options:['You describe what you want ("total per customer") and pandas does the row-by-row work',"It makes spreadsheets look prettier","It stores data on cheaper computers"],answer:0,why:"pandas lets you state the result you want in a line or two; it handles visiting every row for you. It is about saying *what*, not *how*, which is exactly what interviewers test."}},{emoji:"🧰",title:"Code, libraries and two magic imports",explain:{what:"A library is a bundle of ready-made code. pandas handles tables; NumPy does fast maths on long lists of numbers.",how:"`import pandas as pd` brings in pandas and gives it the nickname pd. After that, `pd.something` means 'the tool called something inside pandas'.",why:"Nobody writes table-handling code from scratch. Libraries hand you tested tools in one line, and the nicknames pd and np are so universal that every interviewer expects them."},body:'**Code** is a set of instructions for a computer, written in a **programming language**. Python is one. The computer runs your instructions top to bottom, one line at a time.\n\nOn its own, Python only knows basic moves. To work through a table you\'d write a **loop**: instructions that repeat once for every row (*"for each order: look at its customer, add its amount to that customer\'s running total"*). Loops work, but for millions of rows they are long-winded and slow in Python.\n\nSo we borrow a **library**: a bundle of ready-made code that someone else wrote, tested and shared. Think of a kitchen drawer of gadgets 🍳: you *could* chop everything with a small knife, but a grater, a sieve and a food processor make each job quick and tidy.\n\n```python\nimport numpy as np\nimport pandas as pd\n```\n\n- `import numpy as np` brings in **NumPy** (said "num-pie"), a library for fast maths on long lists of numbers, and gives it the nickname `np`.\n- `import pandas as pd` brings in pandas (which is built on top of NumPy) under the nickname `pd`.\n- `import` means *"bring in this library"*; `as` means *"and let me call it this"*.\n\nFrom now on, `pd.DataFrame` means *"the DataFrame tool inside pandas"* and `np.where` means *"the where tool inside NumPy"*. The dot works like an apostrophe-s: read `pd.DataFrame` as "pandas\'s DataFrame".\n\nWhy nicknames? Typing `pandas.` hundreds of times is tedious, and `pd` and `np` are a universal habit: every tutorial, colleague and interviewer uses exactly these two.',words:["code","programming language","loop","library","import","NumPy"],quiz:{q:"After `import numpy as np`, what does `np.where` mean?",options:["A tool called where that you must write yourself first","A folder called where on your computer","The where tool that lives inside the NumPy library"],answer:2,why:"The nickname `np` stands for NumPy, and the dot means \"inside\". So `np.where` is NumPy's ready-made where tool. Nothing to write yourself: that's the whole point of a library."}},{emoji:"📋",title:"Meet the DataFrame",explain:{what:"A DataFrame is pandas' table: named columns going across, rows going down, and a label on every row called the index.",how:"You can build one from a dictionary: each key becomes a column name and each list becomes that column's values, top to bottom. pandas labels the rows 0, 1, 2... automatically.",why:"Every move in this lesson takes a DataFrame and gives back a DataFrame (or one column of it), so knowing its parts is what lets you read every result."},body:`pandas' main tool is the **DataFrame**: a table, like one sheet of a spreadsheet. Here is the small table of orders we'll use all lesson:

\`\`\`python
orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4, 5, 6],
    "customer": ["A", "A", "B", "B", "C", "A"],
    "month":    ["Jan", "Feb", "Jan", "Feb", "Jan", "Feb"],
    "amount":   [120, 40, 80, 200, 60, 30],
    "status":   ["paid", "paid", "refunded", "paid", "paid", "paid"],
})
\`\`\`

Line by line:
- \`orders = ...\` stores the result under the name \`orders\`. A name that holds a value is a **variable**: a labelled jar you can refer to later.
- \`pd.DataFrame(...)\` is pandas' table-maker.
- The curly brackets \`{ }\` hold a **dictionary**: a set of *key: value* pairs, like words and their definitions. Each key (\`"order_id"\`, \`"customer"\`...) becomes a **column** name.
- Each value in square brackets, like \`[1, 2, 3, 4, 5, 6]\`, is a **list**: items kept in order. Each list fills its column, top to bottom.
- Text in quotes, like \`"paid"\`, is a **string**: Python's word for a piece of text.

The result:

| index | order_id | customer | month | amount | status |
|---|---|---|---|---|---|
| 0 | 1 | A | Jan | 120 | paid |
| 1 | 2 | A | Feb | 40 | paid |
| 2 | 3 | B | Jan | 80 | refunded |
| 3 | 4 | B | Feb | 200 | paid |
| 4 | 5 | C | Jan | 60 | paid |
| 5 | 6 | A | Feb | 30 | paid |

Each horizontal line is a **row** (one order). The numbers down the left are the **index**: the row labels. Python counts from 0, so the first row is label 0. Unlike spreadsheet row numbers, index labels *travel with their row* when you filter, which matters very soon.

One column on its own is a **Series**: \`orders["amount"]\` is the Series 120, 40, 80, 200, 60, 30, each value still tagged with its index label.`,words:["DataFrame","variable","dictionary","column","list","string","row","index","Series"],quiz:{q:"In `orders`, what is the index label of order 4 (customer B, amount 200)?",options:["4","3","0"],answer:1,why:"Labels start at 0: order 1 is label 0, order 2 is label 1, order 3 is label 2, so order 4 is label **3**. Picking 4 is the classic count-from-1 slip."}},{emoji:"🎭",title:"Boolean masks: a stencil over the table",explain:{what:"A boolean mask is a column of True/False values, one per row, saying which rows to keep.",how:'Comparing a whole column to a value, like `orders["status"] == "paid"`, checks every row at once and returns True where it holds and False where it doesn\'t.',why:"Masks are how pandas filters without a loop: you state the rule once and the mask decides for every row. Almost every filter you'll ever write is a mask."},body:'**Boolean** (named after the mathematician George Boole) means *"either True or False"*. A **boolean mask** is a Series of True/False values, one per row.\n\nPicture a stencil held over the table: rows under a hole (True) show through, rows under cardboard (False) are hidden. 🎭\n\nYou make one by comparing a whole column to something:\n\n```python\nis_paid = orders["status"] == "paid"\n```\n\n- `orders["status"]` picks the status column.\n- `==` asks *"is it equal to?"*. (One `=` stores a value in a variable; two `==` compare.)\n- pandas asks the question of **every** row at once, with no loop:\n\n| index | status | is_paid |\n|---|---|---|\n| 0 | paid | True |\n| 1 | paid | True |\n| 2 | refunded | False |\n| 3 | paid | True |\n| 4 | paid | True |\n| 5 | paid | True |\n\nOther comparisons work the same way: `>` (greater than), `<` (less than), `!=` (not equal to). So `orders["amount"] > 100` gives True, False, False, True, False, False.\n\nA shorthand you\'ll meet in interview questions: `orders.amount` means the same as `orders["amount"]` (you can reach a column with a dot if its name has no spaces). And people often call a DataFrame just `df`, short for "data frame". So `df.a > 0` simply means *"for each row, is column a bigger than 0?"*',words:["boolean","boolean mask","==","!=","df"],quiz:{q:'Amounts are 120, 40, 80, 200, 60, 30. What mask does `orders["amount"] < 50` give?',options:["True, False, False, True, False, False","False, True, False, False, False, True","False, True, False, False, True, True"],answer:1,why:"Only 40 and 30 are below 50, so rows 2 and 6 are True. The third option wrongly counts 60; the first option is the mask for `> 100`, not `< 50`."}},{emoji:"🏷️",title:".loc and .iloc: labels versus positions",explain:{what:"`.loc` picks rows and columns by their labels (or by a mask); `.iloc` picks them by position, counting from 0.",how:'Both take `[rows, columns]`. `orders.loc[mask, ["customer", "amount"]]` keeps rows where the mask is True and only those columns; `orders.iloc[0:2]` takes the first two rows whatever their labels.',why:"After filtering, labels and positions stop matching (label 3 can sit in position 2), so you must say which you mean. The wrong one quietly returns the wrong row."},body:'```python\npaid = orders.loc[orders["status"] == "paid", ["order_id", "customer", "month", "amount"]].copy()\nfirst_two = orders.iloc[0:2]\n```\n\nLine 1, piece by piece:\n- `.loc[ rows , columns ]`: the comma separates *which rows* from *which columns*.\n- Rows: the mask from the last bite, so only paid orders.\n- Columns: a list of the column names to keep (we drop `status`).\n- `.copy()` is a **method** (a tool that belongs to a DataFrame, used after a dot). It makes `paid` a separate **copy**: changing `paid` later can never touch `orders`. Hold that thought for the trap bite.\n\nLine 2: `.iloc[0:2]` uses a **slice**: "from position 0 up to, but not including, position 2", so the first two rows.\n\nHere\'s `paid`. Label 2 has vanished, and the others **kept their original labels**:\n\n| index | order_id | customer | month | amount |\n|---|---|---|---|---|\n| 0 | 1 | A | Jan | 120 |\n| 1 | 2 | A | Feb | 40 |\n| 3 | 4 | B | Feb | 200 |\n| 4 | 5 | C | Jan | 60 |\n| 5 | 6 | A | Feb | 30 |\n\nNow the twist 🌀:\n\n```text\nposition:  0   1   2   3   4\nlabel:     0   1   3   4   5\norder:     1   2   4   5   6\n```\n\n- `paid.loc[3]` means *"the row labelled 3"*: order 4.\n- `paid.iloc[3]` means *"the row in position 3"* (the fourth row): order 5.\n\nThink of theatre seats: `.loc` finds the seat by the label printed on it; `.iloc` finds "the fourth seat from the aisle", whatever is printed on it.\n\n**Rule:** use `.loc` for labels and masks, `.iloc` for positions.',words:[".loc",".iloc","method","copy","slice"],quiz:{q:"In `paid` (labels 0, 1, 3, 4, 5), which order does `paid.iloc[2]` give you?",options:["Order 4","Order 3","Order 2"],answer:0,why:"Position 2 is the third row, which carries label 3, which is order 4. Order 3 was the refund we filtered out; reaching for it means you mixed up positions with labels."}},{emoji:"🔗",title:"Combining conditions: & | ~ and the bracket rule",explain:{what:"`&` means and, `|` means or, `~` means not when combining masks. Each condition must sit in its own round brackets.",how:"pandas lines the masks up row by row and combines each pair: True & True is True, anything & False is False. The brackets make each comparison finish before the combining starts.",why:"Python works out `&` before `>`, so without brackets it attempts nonsense like `100 & status` and errors or misleads. And plain `and` can't handle a whole column of True/False values."},body:'Want orders over 100 that were *not* refunded? Combine two masks:\n\n```python\nbig = orders[(orders["amount"] > 100) & (orders["status"] != "refunded")]\n```\n\n- `&` means **and** (both True), `|` means **or** (at least one True), `~` means **not** (flips True and False).\n- `orders[mask]` with plain square brackets also keeps the rows where the mask is True.\n\nRow by row:\n\n| order | amount > 100 | status != refunded | both (&) |\n|---|---|---|---|\n| 1 | True | True | **True** |\n| 2 | False | True | False |\n| 3 | False | False | False |\n| 4 | True | True | **True** |\n| 5 | False | True | False |\n| 6 | False | True | False |\n\nSo `big` holds orders 1 and 4.\n\n**Why the brackets?** Python follows an **operator precedence** order: a fixed rule for which symbol is worked out first, like "multiply before add" in school maths (2 + 3 × 4 is 14, not 20). Python works out `&` *before* `>`. Without brackets it reads the line as `amount > (100 & status) ...`, a nonsense sum, and you get an **error** (the computer\'s message for "I can\'t do that") or a wrong answer. Brackets force each comparison to finish first, just like (2 + 3) × 4.\n\n**Why not the English word `and`?** Python\'s `and` wants a single True or False on each side. A whole column of them is ambiguous (some True, some False: which is it?), so pandas raises an error. With masks, always use `&`, `|` and `~`.',words:["&","|","~","operator precedence","error"],quiz:{q:"Which line correctly keeps January orders with amount over 50?",options:['orders[orders["month"] == "Jan" & orders["amount"] > 50]','orders[(orders["month"] == "Jan") and (orders["amount"] > 50)]','orders[(orders["month"] == "Jan") & (orders["amount"] > 50)]'],answer:2,why:"Each condition is bracketed and joined with `&`. The first has no brackets, so `&` is worked out too early; the second uses the word `and`, which can't combine whole columns and raises an error."}},{emoji:"🪤",title:"The edit that silently does nothing",explain:{what:'Chained indexing is selecting twice in a row, like `orders[mask]["priority"]`. Fine for reading; broken for writing.',how:"The first selection builds a temporary copy of the matching rows; the second part sets a column on that copy, which is then discarded. pandas shows a SettingWithCopyWarning (or a chained-assignment warning under copy-on-write).",why:"Nothing crashes, so your numbers are quietly wrong. Selecting rows and column together with `.loc[rows, column]` makes pandas write into the real table."},body:`Your colleague wants a \`priority\` flag of 1 on orders over 100:

\`\`\`python
orders["priority"] = 0
orders[orders["amount"] > 100]["priority"] = 1    # looks right, does nothing
\`\`\`

Line 1 creates a new column, all 0 (assigning to a column name that doesn't exist yet makes it). Line 2 is **chained indexing**: two selections in a row, first \`[mask]\`, then \`["priority"]\`. Here's what happens:

\`\`\`text
step 1: orders[orders["amount"] > 100]  -> builds a TEMPORARY table (orders 1 and 4)
step 2: ...["priority"] = 1             -> sets priority on that temporary table
step 3: the line ends                   -> the temporary table is thrown away
result: orders["priority"] is still 0, 0, 0, 0, 0, 0
\`\`\`

It's like correcting a photocopy of a contract and then shredding it: the original never hears about it. 📄✂️ Nothing crashes, so this **bug** (a mistake that makes code do the wrong thing) is easy to miss.

pandas does try to tell you. Older versions print a **warning** (a message that something looks wrong, while the program carries on) called \`SettingWithCopyWarning\`. Newer versions use a rule called **copy-on-write**: any table you get from a selection behaves as its own copy, so chained assignment *never* reaches the original, and pandas warns about that instead. Either way, the change is lost.

(Behind the scenes a selection is either a copy, separate data, or a **view**, a window onto the original's data. Chained indexing leaves you guessing which. Don't guess.)

**The fix:** select rows *and* column in **one** step with \`.loc\`, so pandas writes into the original:

\`\`\`python
orders.loc[orders["amount"] > 100, "priority"] = 1
\`\`\`

Now priority reads 1, 0, 0, 1, 0, 0. That's also why we wrote \`.copy()\` when making \`paid\`: it tells pandas *"yes, I want a separate table"*, so adding columns to it later raises no warning.

In interviews it often appears as \`df[df.a > 0]['b'] = 1\`. The fix: \`df.loc[df.a > 0, 'b'] = 1\`.`,words:["chained indexing","bug","warning","SettingWithCopyWarning","copy-on-write","view"],quiz:{q:'A colleague runs `orders[orders["month"] == "Jan"]["amount"] = 0`. What happens to `orders`?',options:["Every amount becomes 0","Only the January amounts become 0","Nothing changes: the edit lands on a temporary copy that is thrown away"],answer:2,why:'The first selection builds a temporary table of January rows; setting amount on it doesn\'t touch `orders`. The fix is `orders.loc[orders["month"] == "Jan", "amount"] = 0`, one selection that writes into the original.'}},{emoji:"🗂️",title:"groupby: sort into piles, then summarise",explain:{what:"groupby splits rows into groups that share a value (such as the same customer), computes something per group, and combines the results.",how:'`paid.groupby("customer")` sorts rows into piles A, B and C. You then name a column and a calculation, like sum of amount, and pandas does it pile by pile: split, apply, combine.',why:"Most business questions are 'per something': per customer, per region, per month. groupby answers them in one line with no loop, in either of two shapes."},body:`Imagine sorting a shoebox of paper receipts into piles on a desk, one pile per customer 🧾, then adding up each pile. That's **groupby**.

pandas calls it **split, apply, combine**:
1. **Split** the rows into groups that share a value.
2. **Apply** a calculation to each group (add up, count, take the biggest...).
3. **Combine** the per-group results into a new table.

Here's the split of \`paid\` (the 5 paid orders) by customer:

\`\`\`text
pile A:  order 1 (120)   order 2 (40)   order 6 (30)
pile B:  order 4 (200)
pile C:  order 5 (60)
\`\`\`

Apply "sum of amount" to each pile:

| pile | sum of amount |
|---|---|
| A | 120 + 40 + 30 = 190 |
| B | 200 |
| C | 60 |

Squashing many values into one number like this is an **aggregate** (the act is called aggregation). Sum, count, max (biggest), min (smallest) and **mean** (the average: add up, divide by how many) are all aggregates.

\`\`\`python
paid.groupby("customer")["amount"].sum()
\`\`\`

Read it left to right: *"take \`paid\`, group by customer, look at amount, sum each group."*

Now the key idea for interviews. Once you have per-customer numbers, there are **two shapes** of answer you might want:
- **one row per customer** (a summary table), or
- **the customer's number written next to every original order** (so each order can be compared with its customer's total).

The first is \`agg\`; the second is \`transform\`. The next two cards take one each.`,words:["groupby","aggregate","mean"],quiz:{q:"Group the ORIGINAL `orders` (all 6, refund included) by customer and sum amount. What is B's total?",options:["200","280","80"],answer:1,why:"B has two rows in the original table: 80 (refunded) and 200 (paid), so 80 + 200 = 280. 200 would be right only for `paid`, where the refund has been filtered out."}},{emoji:"📉",title:"agg: one row per group",explain:{what:"`groupby(...).agg(...)` collapses each group to a single row: one row per customer, with columns such as order count, revenue and biggest order.",how:'Inside `.agg`, named aggregation `revenue=("amount", "sum")` means \'make a column called revenue by summing amount in each group\'. `.reset_index()` turns the group labels back into an ordinary column.',why:"Use agg whenever the answer has one row per group. Naming each output keeps column names flat and readable instead of awkward stacked headers."},body:`Question: *"For each customer: how many paid orders, how much revenue, and what was their biggest order?"* (**Revenue** is money coming in from sales.) Many rows in, one row per customer out: that's \`agg\`.

\`\`\`python
per_customer = (
    paid.groupby("customer")
        .agg(orders=("order_id", "count"),
             revenue=("amount", "sum"),
             biggest=("amount", "max"))
        .reset_index()
)
\`\`\`

Line by line:
- The outer round brackets let one long instruction spread over several lines, one step per line, so it reads top to bottom.
- \`paid.groupby("customer")\` makes the piles A, B, C.
- \`.agg(...)\` runs several aggregates at once. Each is written \`new_name=("column", "calculation")\`. This style is **named aggregation**:
  - \`orders=("order_id", "count")\`: count the order ids in each pile, call it \`orders\`.
  - \`revenue=("amount", "sum")\`: add up the amounts, call it \`revenue\`.
  - \`biggest=("amount", "max")\`: the largest amount, call it \`biggest\`.
- After grouping, the customer letters become the index. \`.reset_index()\` moves them back into an ordinary column, which you need before joining tables later.

| customer | orders | revenue | biggest |
|---|---|---|---|
| A | 3 | 190 | 120 |
| B | 1 | 200 | 200 |
| C | 1 | 60 | 60 |

Check A by hand ✍️: three orders (1, 2, 6), 120 + 40 + 30 = 190, biggest 120. ✓

**Why name things?** Without names, like \`.agg({"amount": ["sum", "max"]})\`, pandas builds two-level column headers, (amount, sum) and (amount, max): stacked labels that are fiddly to use later. Named aggregation keeps the column names **flat** and readable.

**Rule:** agg **collapses** each group to one row. Five rows went in; three came out.`,words:["revenue","agg","named aggregation","reset_index"],quiz:{q:'You group the 5 paid orders by MONTH (Jan: 120, 60; Feb: 40, 200, 30) and run `.agg(revenue=("amount", "sum"))`. What comes out?',options:["5 rows; Feb revenue 270","2 rows; Feb revenue 270","2 rows; Feb revenue 200"],answer:1,why:"agg collapses to one row per group, and there are two months, so 2 rows. Feb is 40 + 200 + 30 = 270. Five rows would be the transform shape, not agg."}},{emoji:"🪞",title:"transform: keep every row",explain:{what:"`groupby(...).transform(...)` computes a per-group number and writes it back on every original row, so the result has the same length as the input.",how:"pandas computes the group's value (say, A's sum of 190), then copies it onto each of A's rows, lined up by index label, ready to become a new column.",why:"Questions like 'each order's share of its customer's total' need the group number beside each row. It's the pandas equivalent of a SQL window function, a favourite interview question."},body:`New question: *"What share of its customer's revenue is each order?"* To get order 1's share you need A's total, 190, **sitting next to order 1**. So the answer must keep all 5 rows. That's \`transform\`.

\`\`\`python
paid["customer_total"] = paid.groupby("customer")["amount"].transform("sum")
paid["share"] = (paid["amount"] / paid["customer_total"]).round(3)
\`\`\`

- Line 1: group by customer, take amount, compute each pile's sum, then **write that sum back onto every row of the pile**, in the original order. Five rows in, five values out, lined up by index label, so it slots in as a new column.
- Line 2: divide one column by another, row by row, and \`.round(3)\` rounds to 3 decimal places.

| order_id | customer | amount | customer_total | share |
|---|---|---|---|---|
| 1 | A | 120 | 190 | 0.632 |
| 2 | A | 40 | 190 | 0.211 |
| 4 | B | 200 | 200 | 1.0 |
| 5 | C | 60 | 60 | 1.0 |
| 6 | A | 30 | 190 | 0.158 |

Check: 120 ÷ 190 = 0.6315..., which rounds to 0.632. ✓

**The sentence to say in interviews:**
> agg **collapses** to one row per group; transform returns a **same-length** result, aligned to the original rows.

If you meet **SQL** (the language for asking questions of a **database**, a large organised store of tables), transform is pandas' version of a SQL **window function**: a per-group calculation that keeps every row instead of squashing them.

Two cousins worth knowing:
- \`paid.groupby("customer").cumcount() + 1\` numbers each customer's orders 1, 2, 3 (counting up within each pile).
- \`paid.sort_values("amount", ascending=False).groupby("customer").head(1)\` puts the biggest amounts first (\`sort_values\` sorts rows by a column), then keeps the first row of each pile: every customer's biggest order. That's the "top N per group" pattern.`,words:["transform","SQL","database","window function","sort_values"],quiz:{q:"You want a column showing, on EVERY order, how many orders that order's customer has. Which do you use?",options:["A loop over every row","agg, because counting is an aggregate","transform, because the answer must sit on every original row"],answer:2,why:"The count is per customer, but it has to appear on each order row, so the result must be the same length as the table: transform. agg would give one row per customer, which can't be placed beside six orders."}},{emoji:"🤝",title:"merge: matching rows across tables",explain:{what:"merge joins two tables by matching values in a shared key column, like VLOOKUP in a spreadsheet.",how:'`on="customer"` names the key; `how` picks which rows survive: inner (only keys in both), left (every left row), right, or outer (everything). Matching rows are glued side by side.',why:"Real data is split across tables. The default inner join silently drops unmatched rows, so stating `how` out loud protects your totals."},body:'Customer details live in a separate table:\n\n```python\ncustomers = pd.DataFrame({"customer": ["A", "B", "C"], "region": ["North", "South", "North"]})\njoined = per_customer.merge(customers, on="customer", how="left")\n```\n\n**merge** joins two tables by matching values in a shared column, the **join key** (here `customer`). If you\'ve used VLOOKUP in a spreadsheet, it\'s the same idea: "find this customer\'s row in the other table and bring its region over".\n\n- `on="customer"` names the key.\n- `how` says **which rows to keep**:\n\n| how | keeps |\n|---|---|\n| inner | only keys found in **both** tables (an **inner join**, the default) |\n| left | every row of the left table (a **left join**) (the one before `.merge`), matched where possible |\n| right | every row of the right table |\n| outer | everything from both |\n\nA tiny trace. Suppose `per_customer` also had a customer **D** who isn\'t in `customers`:\n\n```text\nleft table:  A, B, C, D        right table: A, B, C\ninner  -> A, B, C              (D silently vanishes!)\nleft   -> A, B, C, D           (D kept, region left blank)\n```\n\nThat\'s why you should **always write `how` yourself**: the default, inner, drops unmatched rows without a word, and your total revenue shrinks with no error. 😶\n\nHandy extras:\n- `left_on=` and `right_on=` when the key has different names in each table (say `customer` and `cust_id`).\n- `suffixes=` to rename clashing columns when both tables have one with the same name.\n- `pd.concat([a, b])` *piles* tables with the same columns on top of each other. That\'s not a merge: nothing is matched.',words:["merge","join key","inner join","left join","concat"],quiz:{q:"`per_customer` has customers A, B, C, D; `customers` has A, B, C. How many rows does an INNER merge return?",options:["3","4","7"],answer:0,why:'Inner keeps only keys present in both tables: A, B and C. D is dropped silently, which is exactly why you state `how="left"` when you want to keep every left row.'}},{emoji:"🛡️",title:"merge safety: validate and indicator",explain:{what:"`validate` states the matching you expect (one_to_one, many_to_one) and raises an error if the data breaks it; `indicator=True` adds a `_merge` column showing where each row came from.",how:"Before joining, pandas checks the key for repeats on the side that should be unique. After joining, it labels each row both, left_only or right_only.",why:"A repeated key silently copies rows and inflates sums (450 became 640 above). These two arguments turn silent corruption into a visible error or label."},body:`The scariest merge bug doesn't drop rows. It **adds** them. 😱

Suppose someone accidentally typed customer A twice in the customers table. Watch the merge:

\`\`\`text
per_customer:  A 190 | B 200 | C 60          customers:  A North | A North | B South | C North

merged:        A 190 North
               A 190 North    <- A matched twice, so A's row is copied
               B 200 South
               C  60 North

sum of revenue: 190 + 190 + 200 + 60 = 640   (the true total is 450)
\`\`\`

No error, no warning, and revenue is inflated by 190. Repeated keys **multiply rows**.

The safety catches:

\`\`\`python
joined = per_customer.merge(customers, on="customer", how="left",
                            validate="one_to_one", indicator=True)
\`\`\`

- \`validate="one_to_one"\` tells pandas *"each customer should appear at most once on each side"*. If not, pandas stops with an error instead of quietly copying rows. When joining many orders to one customer row each, you'd write \`validate="many_to_one"\` (many on the left, one on the right).
- \`indicator=True\` adds a column called \`_merge\` saying, for each row, \`both\`, \`left_only\` or \`right_only\`, so unmatched rows are visible at a glance.

With the correct customers table:

| customer | orders | revenue | biggest | region | _merge |
|---|---|---|---|---|---|
| A | 3 | 190 | 120 | North | both |
| B | 1 | 200 | 200 | South | both |
| C | 1 | 60 | 60 | North | both |

All \`both\`, revenue still adds to 450. ✓ Think of \`validate\` as a smoke alarm and \`indicator\` as a label on every box.`,words:["validate","indicator"],quiz:{q:"Orders (many rows per customer) are being joined to a customers table (one row per customer). Which validate setting fits?",options:["one_to_one","many_to_one","one_to_many"],answer:1,why:"The left side (orders) has many rows per customer and the right side should have exactly one. `many_to_one` allows the first and catches any duplicate on the second; `one_to_one` would wrongly complain about the repeated customers in orders."}},{emoji:"🔄",title:"pivot_table: long to wide",explain:{what:"pivot_table reshapes a long table (one row per customer per month) into a wide grid (one row per customer, one column per month).",how:"You name what becomes rows (`index`), what becomes columns (`columns`), which numbers fill the cells (`values`) and how to combine repeats (`aggfunc`, such as sum). `fill_value` fills empty cells.",why:"Reports and spreadsheets want grids; interview questions like 'revenue per customer per month' want one. The aggregator handles the common case where a cell gets several rows."},body:`Data comes in two shapes:
- **Long format**: one row per *thing per time*, like one row per customer per month. Great for computers.
- **Wide format**: one row per thing, one column per time. Great for human eyes, like a grid in a report.

**pivot_table** turns long into wide, adding things up on the way:

\`\`\`python
wide = paid.pivot_table(index="customer", columns="month",
                        values="amount", aggfunc="sum", fill_value=0)
\`\`\`

- \`index="customer"\`: one row per customer.
- \`columns="month"\`: one column per month.
- \`values="amount", aggfunc="sum"\`: each cell is the **sum** of amounts for that customer and month (\`aggfunc\` means "aggregate function", the calculation used).
- \`fill_value=0\`: write 0 where a customer had no orders that month (otherwise the cell would be blank).

Fill one cell by hand: A in Feb has orders of 40 and 30, so 40 + 30 = **70**.

| customer | Feb | Jan |
|---|---|---|
| A | 70 | 120 |
| B | 200 | 0 |
| C | 0 | 60 |

B's Jan is 0 because B's only January order was the refund, which isn't in \`paid\`.

Notice **Feb comes before Jan**. Column labels get sorted alphabetically, and F comes before J. With real dates the order would be right; with text, reorder yourself: \`wide[["Jan", "Feb"]]\`.

Plain \`pivot\` (without \`_table\`) has no \`aggfunc\`, so if any customer-month pair appears twice it raises an error rather than adding them up. Sometimes that error is exactly the check you want: "there should be one row per customer per month".`,words:["long format","wide format","pivot_table","aggfunc","fill_value"],quiz:{q:"In `wide`, what is the value for customer A, Jan?",options:["70","160","120"],answer:2,why:"A's only paid January order is order 1, amount 120. 70 is A's February total (40 + 30), and 160 wrongly adds a February order into January."}},{emoji:"🫠",title:"melt: wide back to long",explain:{what:"melt turns a wide table back into a long one: month columns become rows with a month column and a value column.",how:"`id_vars` names the column(s) to keep on every row; each remaining column is unrolled into (old column name, cell value) pairs, one column at a time.",why:"Most pandas tools (groupby, merge, charts) work best on long data, so you often melt a wide spreadsheet before analysing it."},body:'**melt** is pivot in reverse: it turns month *columns* back into *rows*. Like melting an ice tray back into one long stream of water. 🧊➡️💧\n\n```python\nlong = wide.reset_index().melt(id_vars="customer", var_name="month", value_name="revenue")\n```\n\n- `wide.reset_index()` makes `customer` an ordinary column again (in `wide` it was the index).\n- `id_vars="customer"` means *"keep customer as the identifier on every row"*.\n- Every *other* column (Feb, Jan) gets melted into two columns: `month`, holding the **old column name**, and `revenue`, holding the **value** that was in the cell. `var_name` and `value_name` set those two names.\n\nMelt works through the old columns one at a time, left to right. Trace it:\n\n```text\ncolumn Feb:  A -> 70    B -> 200   C -> 0\ncolumn Jan:  A -> 120   B -> 0     C -> 60\n```\n\n| customer | month | revenue |\n|---|---|---|\n| A | Feb | 70 |\n| B | Feb | 200 |\n| C | Feb | 0 |\n| A | Jan | 120 |\n| B | Jan | 0 |\n| C | Jan | 60 |\n\nSo all the Feb rows come first, then all the Jan rows. 3 customers × 2 months = 6 rows.\n\nWhy would you want long data back? Because groupby, merge and charts all prefer long format: one row per customer per month means you can group by month, filter a month, or join on month with the tools you already know.',words:["melt","id_vars"],quiz:{q:'A wide table has 4 customers and 3 month columns. After melting with `id_vars="customer"`, how many rows are there?',options:["7","4","12"],answer:2,why:"Every customer gets one row per melted column: 4 × 3 = 12. Four would be the wide shape you started with; seven adds instead of multiplies."}},{emoji:"🐢",title:"apply: a loop in disguise",explain:{what:"`df.apply(function, axis=1)` calls an ordinary Python function once for every row of the table.",how:"For each row pandas builds a small Series holding that row's values and passes it to your function (often a one-line lambda), then collects the answers into a column.",why:"One Python call per row is slow: about 10 seconds per million rows at a typical cost per call. It's a loop wearing a pandas costume, which is exactly what interviewers probe."},body:`Rule: orders over 100 get a 10 percent discount. Here's a tempting way to write it:

\`\`\`python
orders["discounted"] = orders.apply(
    lambda r: r["amount"] * 0.9 if r["amount"] > 100 else r["amount"], axis=1)
\`\`\`

First, some words:
- A **function** is a named, reusable recipe: give it inputs, it hands back a result.
- **lambda** makes a tiny function without a name, in one line. \`lambda r: ...\` means *"given r, give back ..."*.
- \`X if condition else Y\` gives X when the condition is True and Y otherwise. So: amount × 0.9 if amount > 100, else the amount unchanged.
- \`.apply(..., axis=1)\` means *"call this function once for each row"* (\`axis=1\` is pandas' way of saying "row by row"). Each time, \`r\` is that row.

It works, and gives the right column. So what's wrong?

Count the work. For each row pandas must build a little Series holding that row, then call your Python function on it. That's a full Python function call **per row**:

| rows | Python function calls |
|---|---|
| 6 | 6 |
| 1,000 | 1,000 (instant) |
| 1 million | 1 million |
| 1 billion | 1 billion |

If each call takes around 10 millionths of a second (a rough, typical figure), 1 million rows take about **10 seconds**, and 1 billion would take over a day. 🐌 (At a billion rows you wouldn't use one laptop at all, but the point stands.)

So \`apply\` with \`axis=1\` is **a loop in disguise**: it looks like one tidy pandas line, but underneath Python is visiting every row one by one, the very thing pandas was supposed to save you from.`,words:["function","lambda","apply","axis=1"],quiz:{q:"A table has 2 million rows. How many times does `df.apply(my_function, axis=1)` call `my_function`?",options:["Once","2 million times","Twice"],answer:1,why:'With `axis=1`, apply calls your function once per row: 2 million calls, each with the cost of building a row. That per-row overhead is why apply is slow. "Once" is what vectorised code feels like, but apply isn\'t vectorised.'}},{emoji:"🚀",title:"Vectorise: one stamp for the whole column",explain:{what:"Vectorised code applies an operation to a whole column at once, using fast compiled code instead of a Python call per row.",how:"`np.where(condition, if_true, if_false)` builds the mask and both candidate columns in one go, then picks per row inside NumPy's compiled C loop.",why:"Same result as apply, but no per-row Python overhead, so it's commonly tens to hundreds of times faster. Keep apply for logic that can't be expressed on whole columns."},body:'The fast way to write the same discount:\n\n```python\norders["discounted"] = np.where(orders["amount"] > 100, orders["amount"] * 0.9, orders["amount"])\n```\n\n`np.where(condition, value_if_true, value_if_false)` is an "if/else for a whole column":\n- `orders["amount"] > 100` is a mask: True, False, False, True, False, False.\n- `orders["amount"] * 0.9` multiplies the **whole column** at once: 108, 36, 72, 180, 54, 27.\n- For each row, np.where picks from the second column where the mask is True, and from the third where it\'s False.\n\n| order_id | amount | discounted |\n|---|---|---|\n| 1 | 120 | 108.0 |\n| 2 | 40 | 40.0 |\n| 3 | 80 | 80.0 |\n| 4 | 200 | 180.0 |\n| 5 | 60 | 60.0 |\n| 6 | 30 | 30.0 |\n\nSame answer as `apply`. Written with the dot shorthand, as in many interview questions: `np.where(df.amount > 100, df.amount * 0.9, df.amount)`.\n\n**Why is it faster?** This is **vectorised** code: it works on a whole column in one go. NumPy hands the raw numbers to a tight loop written in **C**, an older, very fast programming language, as **compiled code**: instructions translated in advance into the computer\'s own native language, so no Python step happens per row. Both versions do work proportional to the number of rows, but the vectorised one does *far* less per row, commonly tens to hundreds of times faster on big tables. Like stamping a whole sheet in one press 🖨️ versus hand-writing on each line.\n\nOther vectorised tools: column arithmetic (`df["a"] * df["b"]`), comparisons, `np.select` for several conditions, `pd.cut` to sort numbers into bands, `.str` for text (`df["name"].str.lower()`), `.dt` for dates (`df["created_at"].dt.month`), and `.map(dictionary)` for simple lookups.\n\n**Rule:** reserve `apply` for logic that truly can\'t be written on whole columns, such as calling some outside service once per row.',words:["np.where","vectorised","C","compiled code"],quiz:{q:'Rewrite `df.apply(lambda r: 2 if r["amount"] < 50 else 0, axis=1)` vectorised.',options:['np.where(df["amount"] < 50, 2, 0)','df["amount"] < 50','np.where(df["amount"] < 50, 0, 2)'],answer:0,why:"np.where takes (condition, value if True, value if False): amounts under 50 get 2, the rest 0. The third option swaps the two values; the second only gives the True/False mask, not the fee."}},{emoji:"🕳️",title:"NaN: the blank that isn't zero",explain:{what:"NaN ('not a number') is pandas' marker for a missing value: a blank meaning unknown, not zero.",how:"`isna()` marks missing cells True and `.sum()` counts them. Aggregations like mean skip NaN; comparisons with NaN are False except `!=`.",why:"Blanks change averages, counts and filters in quiet ways. Knowing the rules lets you spot when a number is wrong because of holes in the data."},body:'Real data has holes. pandas marks a missing value as **NaN** ("not a number"). You\'ll also see Python\'s **None**, which means "nothing here"; pandas treats both as missing.\n\n```python\ndf = pd.DataFrame({"region": ["N", None, "S"], "discount": [5.0, np.nan, np.nan]})\nprint(df.isna().sum())     # region 1, discount 2\n```\n\n- `np.nan` is how you type a NaN yourself.\n- `df.isna()` gives a True/False table: True wherever a cell is missing.\n- `.sum()` on True/False values counts the Trues (True counts as 1, False as 0), per column.\n- `print(...)` shows the result on screen. Anything after `#` is a **comment**: a note for humans that the computer ignores.\n\n| region | discount |\n|---|---|\n| N | 5.0 |\n| None | NaN |\n| S | NaN |\n\n**NaN is not zero.** It means "unknown". Watch the **mean** of discount:\n\n```text\nskip the blanks (pandas default):  5 / 1           = 5.0\nfill blanks with 0 first:          (5 + 0 + 0) / 3 = 1.67\n```\n\nAggregations skip NaN by default, so `mean()` divides by the number of *non-missing* values. Filling with 0 first changes the answer.\n\n**Comparisons with NaN are False**: `NaN > 5` is False and `NaN == 5` is False, except `!=`, where `NaN != 5` is True. So `df[df["discount"] > 1]` drops blank rows, but `df[df["discount"] != 5]` *keeps* them. Always check what your filter does to blanks. 🔍\n\nTwo counts that look alike: `groupby(...).size()` counts **rows**, blanks included; `.count()` counts **non-missing values** in each column.',words:["NaN","None","isna","comment","size"],quiz:{q:"Column `score` holds 10, NaN, 20, NaN. What does `score.mean()` return?",options:["15","7.5","NaN"],answer:0,why:"Aggregations skip NaN: (10 + 20) / 2 = 15. 7.5 is what you'd get if blanks had been filled with 0 first, (10 + 0 + 20 + 0) / 4, which changes the meaning."}},{emoji:"🧽",title:"Filling or dropping blanks, on purpose",explain:{what:"`fillna` replaces missing values; `dropna` removes rows with missing values. Which to use depends on what a blank means in that column.",how:"Count blanks with `isna().sum()`, decide per column whether blank means zero, unknown or not applicable, then fill with 0, fill with a flag like 'unknown', leave as NaN, or drop the row if it's unusable.",why:"The same blank can mean different things in different columns. Filling by reflex quietly changes averages and hides data problems; interviewers want to hear the decision."},body:`Two tools fix holes:

\`\`\`python
df["discount"] = df["discount"].fillna(0)      # only if blank truly means no discount
df["region"] = df["region"].fillna("unknown")  # keep the row, flag the gap
\`\`\`

- \`fillna(value)\` replaces every missing cell in that column with \`value\`.
- \`dropna(subset=["col"])\` removes rows that are missing \`col\`. Do that only when a row is useless without it, for example an order with no customer id.

Before and after:

| region before | discount before | region after | discount after |
|---|---|---|---|
| N | 5.0 | N | 5.0 |
| None | NaN | unknown | 0.0 |
| S | NaN | S | 0.0 |

The tool is easy. The **decision** is what interviewers care about. For each column ask: does a blank mean...

| blank means... | example | sensible move |
|---|---|---|
| **zero** | no discount code entered, so no discount | \`fillna(0)\` |
| **unknown** | region not recorded | \`fillna("unknown")\` or leave NaN and say so |
| **not applicable** | "cancellation date" for an order that wasn't cancelled | leave NaN; filling it would be a lie |

Filling \`discount\` with 0 is right *only if* a blank truly means no discount. If it means "the system failed to record it", filling with 0 drags the average down (5.0 became 1.67 in the last bite) and hides the problem.

So the habit: count blanks with \`isna().sum()\`, decide **per column** what they mean, act, and **say your decision out loud**. 🗣️ Reaching for \`fillna(0)\` by reflex is one of the most common beginner mistakes.`,words:["fillna","dropna"],quiz:{q:"An `end_date` column is blank for customers who haven't left yet. What should you do with the blanks?",options:["Fill them with 0","Drop those rows","Leave them as missing: the field simply doesn't apply yet"],answer:2,why:'Blank here means "not applicable": these customers are still active. Filling with 0 invents a fake date, and dropping them throws away your current customers, which would wreck most analyses.'}},{emoji:"🧪",title:"Worked example: filter, group, join",explain:{what:"A full answer built from the classic moves: filter, aggregate, derive a column, join, then check the totals.",how:"Plan the steps in words first, then write them as a method chain, one step per line, and finish with an assert that reconciles the total against the raw data.",why:"Interviewers grade the plan as much as the code. A chain that mirrors the plan is easy to read, and the reconciling check catches merge duplicates and lost rows."},body:`Interview question: *"For paid orders, give each customer's revenue, the share of it from their biggest order, and their region."*

First, plan out loud ✍️:

\`\`\`text
Step 1 filter:    status == "paid"                  -> 5 rows (order 3 removed)
Step 2 aggregate: per customer, revenue and biggest -> A 190/120, B 200/200, C 60/60
Step 3 derive:    biggest_share = biggest / revenue -> A 0.632, B 1.0, C 1.0
Step 4 join:      left merge to customers, one_to_one -> 3 rows
Step 5 check:     revenue sums to 450 = 120 + 40 + 200 + 60 + 30
\`\`\`

Then write it, one step per line:

\`\`\`python
answer = (
    orders.loc[orders["status"] == "paid"]
          .groupby("customer")
          .agg(revenue=("amount", "sum"), biggest=("amount", "max"))
          .reset_index()
          .assign(biggest_share=lambda d: (d["biggest"] / d["revenue"]).round(3))
          .merge(customers, on="customer", how="left", validate="one_to_one")
)
assert answer["revenue"].sum() == orders.loc[orders["status"] == "paid", "amount"].sum()
\`\`\`

- Each line hands its result to the next. This style is **method chaining**, and it mirrors the plan exactly.
- \`.assign(biggest_share=...)\` adds a column. Its lambda receives the *whole table at that point* (\`d\`) and divides two whole columns, so it runs **once**, not per row: still vectorised.
- \`.merge(..., how="left", validate="one_to_one")\` brings in region, with the safety catch on.
- \`assert\` means *"this must be true, or stop with an error"*. Here it **reconciles** totals (checks two routes give the same number): 450 both ways.

| customer | revenue | biggest | biggest_share | region |
|---|---|---|---|---|
| A | 190 | 120 | 0.632 | North |
| B | 200 | 200 | 1.0 | South |
| C | 60 | 60 | 1.0 | North |`,words:["method chaining","assign","assert","reconcile"],quiz:{q:"Why does the lambda inside `.assign(...)` NOT make this slow, unlike `apply(axis=1)`?",options:["It is called once on the whole table and divides whole columns","Lambdas are always fast","assign skips rows with big numbers"],answer:0,why:"assign calls the lambda a single time with the entire table, and the division inside works on whole columns (vectorised). apply with axis=1 calls its lambda once per row; lambdas themselves aren't fast or slow."}},{emoji:"🪤",title:"Traps interviewers love",body:'Everyone falls into at least one of these. Now you\'ll see them coming:\n\n1. **Chained assignment**, `df[mask]["col"] = x`. *Why it happens:* reading that way works, so writing feels the same. *Fix:* `df.loc[mask, "col"] = x`, one selection.\n2. **Missing brackets** around conditions joined with `&` or `|`. *Why:* Python works out `&` before `>`. *Fix:* wrap every condition: `(a > 1) & (b < 2)`.\n3. **Writing `and`/`or` instead of `&`/`|`.** *Why:* it\'s how you\'d say it in English. But `and` can\'t combine whole columns, so you get an error. *Fix:* `&`, `|`, `~`.\n4. **agg when you needed transform** (or the reverse). *Fix:* ask "one row per group, or a value beside every original row?" One per group: agg. Every row: transform.\n5. **Merging without `how` or `validate`.** *Why:* the defaults look fine on clean test data. The default inner join drops unmatched rows; duplicate keys multiply rows (450 became 640). *Fix:* state both, and add `indicator=True` while checking.\n6. **`apply(axis=1)` for simple maths or if/else.** *Why:* it reads like plain Python. *Fix:* column arithmetic, `np.where` or `np.select`.\n7. **`fillna(0)` by reflex.** *Why:* blanks feel untidy. *Fix:* decide per column whether blank means zero, unknown or not applicable.\n8. **Mixing up `.loc` and `.iloc` after a filter.** *Why:* labels and positions match until the first filter. *Fix:* `.loc` for labels and masks, `.iloc` for positions.',quiz:{q:"Which of these is a silent bug (no crash, wrong result)?",options:['`orders[orders["amount"] > 100 and orders["month"] == "Jan"]`','`orders[orders["amount"] > 100]["priority"] = 1`','`orders.loc[orders["amount"] > 100, "priority"] = 1`'],answer:1,why:"The chained assignment runs without crashing but changes only a temporary copy. The `and` version crashes loudly (an error is annoying but safe), and the `.loc` version is the correct fix."}},{emoji:"🎤",title:"How this sounds in an interview",body:`Typical questions: *"top three products by revenue in each region"*, *"each customer's month-over-month growth"*, *"what share of revenue comes from each customer's biggest order?"*

**1. Narrate the plan first,** in plain database words: *"I'll filter to paid orders, group by customer, aggregate revenue and the max, join to customers, and check the total."*

**2. Write it as a method chain,** one step per line, matching the plan.

**3. Say *why* at each choice:**
> *"I'm using agg here because the answer is one row per customer. For each order's share I'd use transform, because that has to sit on every original row: it's the window-function version."*

> *"I'll set \`how='left'\` and \`validate='many_to_one'\` so a duplicate customer can't inflate the sum."*

> *"I'm using \`np.where\` rather than \`apply\` because apply calls Python once per row; this runs in compiled code over the whole column."*

> *"Blank discounts: I'm assuming blank means no discount code, so 0. If it means not recorded, I'd keep them as missing."*

**Follow-ups to expect:**
- *"Why didn't your assignment work?"* Chained indexing hit a copy; use \`.loc[rows, col]\`.
- *"Why is apply slow?"* One Python function call per row; vectorised code runs in C over whole columns.
- *"How do you get each order's share of its customer's total?"* \`groupby(...).transform("sum")\`, then divide.
- *"What if the data doesn't fit in **memory**?"* (memory: the computer's short-term workspace where pandas holds tables while working). Vectorise first, store repeated text as the compact \`category\` type, read the file in chunks, or move to a tool built for bigger data.

Interviewers aren't just checking that the output is right; they're listening for **why** you chose each tool. 💪`,words:["memory"],quiz:{q:"The interviewer asks for each order's share of its customer's total. Which answer sounds strongest?",options:[`"I'd loop over the rows and keep a dictionary of totals."`,`"I'd groupby customer and use agg to sum."`,`"groupby customer, transform('sum') so the total sits on every order, then divide: transform is the window-function equivalent."`],answer:2,why:"Share-of-total needs the group total beside each row, so transform, and naming the window-function link shows understanding. agg alone gives one row per customer, which can't be divided row by row against the orders."}},{emoji:"🏁",title:"Recap: your pandas toolkit",body:'Look how much you can do now:\n\n- 📋 A **DataFrame** is a table: named columns, rows, and an **index** of row labels that travel with rows when you filter.\n- 🏷️ **`.loc[rows, columns]`** selects by labels and masks; **`.iloc`** by position. Wrap each condition in brackets when combining with `&`, `|`, `~`.\n- 🪤 **Chained assignment** (`df[mask]["b"] = 1`) writes to a temporary copy and is lost (SettingWithCopyWarning). Use **`df.loc[mask, "b"] = 1`**.\n- 📉 **`groupby().agg()`** collapses to **one row per group**; named aggregation keeps column names flat.\n- 🪞 **`groupby().transform()`** returns a **same-length** result aligned to the original rows: the window-function equivalent.\n- 🛡️ **`merge(how=..., validate=..., indicator=True)`**: say which rows to keep, and catch duplicate keys (450 vs 640) and unmatched rows.\n- 🔄 **`pivot_table`** turns long into wide with an aggregator; **`melt`** turns wide back into long.\n- 🐢 **`apply(axis=1)`** calls Python once per row; 🚀 **vectorised** arithmetic and **`np.where`** run in compiled C over whole columns. Keep apply for logic that can\'t be written on columns.\n- 🕳️ **NaN** is unknown, not zero. Decide **per column** whether blank means zero, unknown or not applicable before `fillna` or `dropna`.\n\nNext up: the **✅ Check**. You\'ll explain agg versus transform, the chained-indexing trap, and why apply is slow, in your own words. You\'ve got this! 🎉',quiz:{q:"Last one! Which pairing is right?",options:["agg: same length as the input. transform: one row per group","agg: one row per group. transform: same length as the input","Both always return one row per group"],answer:1,why:"agg collapses each group to a single row (revenue per customer); transform writes the group's value back onto every original row (each order's share). Swapping them is the classic slip."}}],glossary:[{term:"data analyst",meaning:"Someone whose job is to answer business questions by collecting, cleaning and summarising data."},{term:"pandas",meaning:"A free add-on for Python for working with tables of data: like a spreadsheet you control by typing instructions. Usually loaded under the nickname pd."},{term:"Python",meaning:"A popular programming language that reads almost like English. It is the standard language for data work and data interviews."},{term:"interview",meaning:"Here: a technical job interview for a data role, where you solve problems out loud while someone watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out, one line at a time."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one; others include SQL and JavaScript."},{term:"loop",meaning:"Instructions that repeat, usually once for every item in a list or every row in a table."},{term:"library",meaning:"A bundle of ready-made code written by someone else that you can bring in and use, like a drawer of kitchen gadgets."},{term:"import",meaning:"The Python word that brings in a library so you can use it. import pandas as pd brings in pandas under the nickname pd."},{term:"NumPy",meaning:"A Python library for fast maths on long lists of numbers, usually loaded as np. pandas is built on top of it."},{term:"DataFrame",meaning:"pandas' table: named columns going across, rows going down, and a label (the index) on every row."},{term:"variable",meaning:"A name that holds a value so you can use it later, like a labelled jar. orders = ... stores a table under the name orders."},{term:"dictionary",meaning:'A set of key: value pairs written in curly brackets, like {"a": 1}. Like a word list where each word has a definition.'},{term:"column",meaning:"One vertical strip of a table holding the same kind of value for every row, such as amount."},{term:"list",meaning:"Items kept in order inside square brackets, like [1, 2, 3]."},{term:"string",meaning:`Python's word for a piece of text, written in quotes, like "paid".`},{term:"row",meaning:"One horizontal line of a table: here, one order."},{term:"index",meaning:"The labels down the left side of a DataFrame (0, 1, 2... by default). They stay attached to their rows when you filter."},{term:"Series",meaning:"A single column of a DataFrame: a list of values, each tagged with its index label."},{term:"boolean",meaning:"Either True or False, nothing else. Named after the mathematician George Boole."},{term:"boolean mask",meaning:"A column of True/False values, one per row, used to choose which rows to keep, like a stencil over the table."},{term:"==",meaning:"Python's 'is equal to?' test. It gives True or False. A single = stores a value instead."},{term:"!=",meaning:"Python's 'is not equal to?' test. It gives True when the two sides differ."},{term:"df",meaning:"The usual short name people give to 'some DataFrame' in examples and interview questions."},{term:".loc",meaning:"pandas' way to select rows and columns by their labels or by a True/False mask: df.loc[rows, columns]."},{term:".iloc",meaning:"pandas' way to select rows and columns by position, counting from 0, whatever their labels are."},{term:"method",meaning:"A tool that belongs to a thing and is used after a dot, like orders.copy() or paid.groupby(...)."},{term:"copy",meaning:"A separate duplicate of a table. Changing the copy never changes the original."},{term:"slice",meaning:"A range of positions written start:stop, meaning from start up to but not including stop. 0:2 means positions 0 and 1."},{term:"&",meaning:"Combines two True/False columns with 'and': a row is True only if both are True."},{term:"|",meaning:"Combines two True/False columns with 'or': a row is True if at least one is True."},{term:"~",meaning:"Flips a True/False column: True becomes False and False becomes True ('not')."},{term:"operator precedence",meaning:"The fixed order in which Python works out symbols, like 'multiply before add'. In Python, & is worked out before >."},{term:"error",meaning:"A message the computer gives when it can't carry out an instruction. The program stops at that point."},{term:"chained indexing",meaning:'Selecting twice in a row, like df[mask]["b"]. Fine for reading, but writing through it changes a temporary copy and is lost.'},{term:"bug",meaning:"A mistake in code that makes it do the wrong thing, sometimes without any visible sign."},{term:"warning",meaning:"A message saying something looks wrong while the program keeps running. Easy to ignore, so read them."},{term:"SettingWithCopyWarning",meaning:"pandas' warning that you may be changing a temporary copy rather than the original table, usually because of chained indexing."},{term:"copy-on-write",meaning:"A newer pandas rule: any table you get from a selection acts as its own copy, so chained assignment never changes the original."},{term:"view",meaning:"A selection that looks straight at the original table's data rather than holding its own separate copy."},{term:"groupby",meaning:"pandas' split, apply, combine tool: sort rows into groups sharing a value, compute something per group, gather the results."},{term:"aggregate",meaning:"To squash many values into one number, such as a sum, count, maximum or average."},{term:"mean",meaning:"The average: add the values up and divide by how many there are."},{term:"revenue",meaning:"Money a business takes in from sales, before any costs are taken off."},{term:"agg",meaning:"The pandas method that collapses each group to one row of summary numbers, used after groupby."},{term:"named aggregation",meaning:'Writing new_name=("column", "calculation") inside .agg so each output column gets a clear, flat name.'},{term:"reset_index",meaning:"A pandas method that moves the row labels back into an ordinary column and labels the rows 0, 1, 2 again."},{term:"transform",meaning:"A groupby tool that computes a per-group value and writes it back on every original row, so the result keeps the input's length."},{term:"SQL",meaning:"Short for Structured Query Language: the usual language for asking questions of databases."},{term:"database",meaning:"A large, organised store of tables that many people and programs can search and update."},{term:"window function",meaning:"A SQL calculation over a group of related rows that keeps every row, like each order's share of its customer's total."},{term:"sort_values",meaning:"A pandas method that reorders rows by the values in a column, smallest first unless told otherwise."},{term:"merge",meaning:"pandas' way to join two tables by matching values in a shared column, like VLOOKUP in a spreadsheet."},{term:"join key",meaning:"The column whose values are matched between two tables when joining, such as customer."},{term:"inner join",meaning:"A join that keeps only the rows whose key appears in both tables. It is merge's default."},{term:"left join",meaning:"A join that keeps every row of the left table and fills in matches from the right where they exist."},{term:"concat",meaning:"pd.concat piles tables with the same columns on top of each other. Nothing is matched."},{term:"validate",meaning:"A merge setting that states the expected matching (such as one_to_one) and stops with an error if the data breaks it."},{term:"indicator",meaning:"A merge setting that adds a _merge column saying whether each row matched both tables or only one."},{term:"long format",meaning:"A table shape with one row per thing per time, such as one row per customer per month."},{term:"wide format",meaning:"A table shape with one row per thing and one column per time, like a grid in a report."},{term:"pivot_table",meaning:"A pandas method that turns a long table into a wide grid, combining repeated cells with a calculation such as sum."},{term:"aggfunc",meaning:"Short for aggregate function: the calculation (such as sum) pivot_table uses to fill each cell."},{term:"fill_value",meaning:"The value pivot_table writes into empty cells, such as 0."},{term:"melt",meaning:"A pandas method that turns a wide table back into a long one: column names become values in a new column."},{term:"id_vars",meaning:"The column(s) melt keeps unchanged on every row, such as customer."},{term:"function",meaning:"A named, reusable recipe of instructions: you give it inputs and it hands back a result."},{term:"lambda",meaning:"A tiny one-line function with no name: lambda r: r * 2 means 'given r, give back r times 2'."},{term:"apply",meaning:"A pandas method that calls an ordinary Python function on each row or column, one at a time. Slow on big tables."},{term:"axis=1",meaning:"pandas' way of saying 'row by row' when calling apply."},{term:"np.where",meaning:"NumPy's if/else for a whole column: np.where(condition, value_if_true, value_if_false)."},{term:"vectorised",meaning:"Working on a whole column at once in fast compiled code, instead of a Python step per row."},{term:"C",meaning:"An older, very fast programming language. NumPy and pandas do their heavy lifting in it."},{term:"compiled code",meaning:"Instructions translated in advance into the computer's own native language, so they run far faster than Python reading line by line."},{term:"NaN",meaning:"Short for 'not a number': pandas' marker for a missing value. It means unknown, not zero."},{term:"None",meaning:"Python's word for 'nothing here'. pandas treats it as missing, like NaN."},{term:"isna",meaning:"A pandas method that marks each missing cell True and every filled cell False."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"size",meaning:"groupby(...).size() counts the rows in each group, blanks included, while count() counts only filled-in values."},{term:"fillna",meaning:'A pandas method that replaces missing values with a value you choose, such as 0 or "unknown".'},{term:"dropna",meaning:"A pandas method that removes rows with missing values, optionally only in chosen columns."},{term:"method chaining",meaning:"Writing several methods one after another, each working on the previous result, usually one per line."},{term:"assign",meaning:"A pandas method that adds a new column inside a method chain and returns the updated table."},{term:"assert",meaning:"A Python check: assert condition stops the program with an error if the condition is False."},{term:"reconcile",meaning:"To check that two different routes to the same total give the same number, such as summed revenue against raw order amounts."},{term:"memory",meaning:"The computer's short-term workspace, where pandas holds tables while it works on them."}]};export{e as default};
