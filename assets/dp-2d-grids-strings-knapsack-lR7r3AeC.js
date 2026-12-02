const e={id:"dp-2d-grids-strings-knapsack",unitId:"dynamic-programming",order:3,title:"Two-dimensional DP: grids, two strings and the knapsack idea",summary:"Some dynamic programming problems need two numbers to describe a subproblem, so the table becomes a grid: paths through a grid, comparing two strings (longest common subsequence and edit distance), and choosing items under a weight limit (0/1 knapsack). This lesson derives each from the plain recursion, shows where it repeats work, and fills every table cell by cell, then shows how to keep only one row. It pays special attention to the knapsack loop direction, the most common bug in this family.",keyPoints:["Quick refresher: DP means computing each repeated subproblem once and storing it. Procedure: recursion, find repeats, memoise, fill a table bottom-up, shrink.","Unique paths: dp[r][c] = dp[r - 1][c] + dp[r][c - 1], because you can only arrive from above or from the left; the first row and column are all 1. O(R * C) time; one rolling row of length C gives O(C) space without changing the time.","Two strings: dp[i][j] is the answer for the first i characters of a and the first j of b, a table of (m + 1) * (n + 1) with an extra row and column for empty prefixes. A character match extends the diagonal dp[i - 1][j - 1].","LCS on a mismatch takes max(dp[i - 1][j], dp[i][j - 1]). Edit distance on a mismatch takes 1 + min of replace (diagonal), delete (up) and insert (left); its first row and column are 0, 1, 2, ... because turning a prefix into the empty string costs its length.","Both string problems run in O(m * n) time; one row plus the saved previous diagonal value is enough space.","0/1 knapsack with one row dp[w]: each item's update must read dp[w - weight] from before this item was considered, so loop w downward. Looping upward lets the same item be used again and again, which is the unbounded knapsack.","Knapsack is O(n * W) time and O(W) space with one row (O(n * W) with the full grid). Always state the table size as the time."],body:"",resources:[{title:"GeeksforGeeks: 0/1 knapsack problem",url:"https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/",type:"article",free:!0},{title:"GeeksforGeeks: Longest common subsequence",url:"https://www.geeksforgeeks.org/longest-common-subsequence-dp-4/",type:"article",free:!0},{title:"MIT 6.006 Introduction to Algorithms (dynamic programming lectures)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0},{title:"NeetCode roadmap: 2-D Dynamic Programming",url:"https://neetcode.io/roadmap",type:"practice",free:!0}],video:{youtubeId:"Ua0GhsJSlWM",title:"Longest Common Subsequence - Dynamic Programming - Leetcode 1143",channel:"NeetCode"},check:[{q:"Explain why LCS and edit distance share the same table shape, and what the one extra option in edit distance is.",rubric:["Both define dp[i][j] over the first i characters of one string and the first j of the other, so the table is (m+1) x (n+1).","In both, a character match extends the diagonal dp[i-1][j-1].","LCS on mismatch takes max(dp[i-1][j], dp[i][j-1]); edit distance on mismatch takes 1 + min of three: replace (diagonal), delete (up), insert (left).","Both run in O(m x n) time; one row of space is enough if you keep the previous diagonal value."]},{q:"In 0/1 knapsack with a one-dimensional dp[w] array, why must you iterate capacity downward, and what bug appears if you go upward?",rubric:["dp[w] for the current item depends on dp[w - weight] from the previous item's row.","Iterating w downward means dp[w - weight] has not yet been updated for this item, so it still holds the previous row's value.","Iterating upward would let the same item be counted multiple times, which is the unbounded knapsack behaviour, not 0/1.","Time stays O(n x W); space drops from O(n x W) to O(W)."]},{q:"For unique paths in a grid, state the recurrence, the time complexity, and how you would answer the follow-up about reducing space.",rubric:["dp[r][c] = dp[r-1][c] + dp[r][c-1], since you can only arrive from above or from the left; the first row and column are all 1.","Time is O(R x C) because every cell is filled once; say the table size as the time.","Each row depends only on the previous row, so a single rolling row of length C gives O(C) space.","Space optimisation does not change the time; say that explicitly when offered as a follow-up."]}],bites:[{emoji:"🏙️",title:"Counting routes across a city",body:`You're in a city laid out as a grid of streets, and you must walk from the **top-left** corner to the **bottom-right**, only ever heading **right** or **down**. How many different routes are there?

Listing them works for a small 3 by 3 block. For 20 by 20 there are **tens of billions** of routes. 😵

Yet here's a lovely fact: the number of routes to any corner is simply *the number to the corner above it* **plus** *the number to the corner on its left* (because that's the only way you could have arrived). Write those counts on a map, one corner at a time, and you get the answer just by filling in a grid of numbers. 🗺️

That's **dynamic programming** (**DP**): solving each smaller problem once, storing the answer, and reusing it. This lesson is about **two-dimensional** DP: each smaller problem needs **two** numbers to describe it (a row and a column; a position in each of two words; an item number and a weight limit), so the stored answers form a **grid** instead of a list.

The same thinking powers:
- **spell-checkers:** *"how many edits turn 'kiten' into 'kitten'?"* (one: insert a t),
- **file-comparison tools:** *"what do these two versions have in common?"*,
- **packing problems:** *"which items fit in the bag for the most value?"* 🎒

**By the end you'll be able to** fill the tables for four classic problems by hand, explain each step in words, shrink each table to a single row of memory, and explain why one loop must run **backwards**, the most common bug in this whole family.`,words:["dynamic programming","DP","two-dimensional"],quiz:{q:'Why is this kind of DP called "two-dimensional"?',options:["It uses two computers","Each smaller problem is described by two numbers, so the answers form a grid","It only works on maps"],answer:1,why:"Two numbers per subproblem (like row and column) means a table with rows and columns: a grid. One number would give a single list."}},{emoji:"🧰",title:"The Python toolkit",explain:{what:"The Python pieces used here: functions, if, lists and lists of lists, for loops with range (including counting down), max/min, and strings.",how:"A grid is a list of rows; dp[i][j] picks row i then column j. range(a, b, -1) counts down. A string's characters are read by index like a list.",why:"Every solution in this lesson fills a grid with nested loops, reads characters from two strings, and the knapsack needs a counting-down loop."},body:'**Code** is instructions for a computer, written in a **programming language**; we use **Python**.\n\n- A **function** is a named recipe made with **`def`**; **`return`** hands back its answer.\n- **`if`** runs lines only when a test is true; **`==`** means "is equal to?"; **`or`** is true if either side is.\n- A **list** is a row of values in brackets; each position is an **index**, counted from 0. A **list of lists** is a grid: `dp[i][j]` means row i, then column j.\n- A **loop** repeats code. A **for loop** runs once per item; **`range(a, b)`** counts from a up to, but not including, b. Add a third number for the step: `range(4, 0, -1)` counts **down**: 4, 3, 2, 1.\n- **`max`** / **`min`** give the largest / smallest. **`len`** gives the length.\n- A **string** is text in quotes, like `"ABCD"`. Each letter or symbol is a **character**, and `a[0]` is the first character.\n- **`print`** shows output; `#` starts a **comment**.\n\n```python\ngrid = [[0] * 3 for _ in range(2)]   # 2 rows, 3 columns of zeros\ngrid[1][2] = 7\nprint(grid)                          # shows: [[0, 0, 0], [0, 0, 7]]\nprint(list(range(4, 0, -1)))         # shows: [4, 3, 2, 1]\nword = "ABCD"\nprint(word[0], word[3], len(word))   # shows: A D 4\n```\n\nLine 1 builds 2 rows of 3 zeros (the `_` means "I don\'t need the counter"). Line 2 sets row 1, column 2. Line 4 shows a counting-down range. The last lines read characters by index.\n\n⚠️ Build grids with `[[0] * 3 for _ in range(2)]`, not `[[0] * 3] * 2`: the second makes both rows the **same** list, so changing one changes both!',words:["code","programming language","Python","function","def","return","if","==","or","list","index","list of lists","loop","for loop","range","max","min","len","string","character","print","comment"],quiz:{q:"What does `range(5, 1, -1)` produce?",options:["5, 4, 3, 2","5, 4, 3, 2, 1","1, 2, 3, 4, 5"],answer:0,why:"It counts down from 5 and stops just BEFORE 1, so 5, 4, 3, 2."}},{emoji:"📖",title:"DP refresher: the vocabulary",explain:{what:"The DP vocabulary and procedure, applied to states made of two numbers.",how:"Write the recursion, spot repeated inputs (the state), cache them or fill a grid bottom-up in dependency order, then shrink. Cost = number of states × work per state.",why:"With two-number states the table is a grid, so 'time = table size' gives you the complexity of every problem in this lesson instantly."},body:`Quick refresher on the words we'll use:

- **Recursion:** a function calling itself on smaller inputs. **Base cases** are the smallest inputs, answered directly.
- **Brute force:** the straightforward solution that attempts or recomputes everything.
- **State:** the values identifying one subproblem (one smaller version of the question). Here, **two** numbers, so answers live in \`dp[i][j]\`.
- **State sentence:** a plain-English definition of one stored value: *"dp[r][c] is the number of routes to cell (r, c)."*
- **Transition:** the formula for one cell in terms of earlier cells.
- **Cache:** a store of answers already computed. **Memoisation** is recursion plus a cache (top-down).
- **Tabulation:** filling the table with loops from the base cases upward (bottom-up). The table is traditionally named \`dp\`.

**The procedure** (same as one-dimensional DP): write the brute force recursion → notice the same inputs coming up again and again → add a cache → fill a table in an order where every cell's inputs are ready → shrink the table.

**The cost** is always: **number of states × work per state**. We describe growth with **Big-O**: a label for how work grows as the input grows, ignoring small fixed extras. How running time grows is the **time complexity**; how memory grows is the **space complexity**.

In two dimensions the only change is that the states are **pairs**, so the table is a grid. Number of states = rows × columns. That's why the golden rule of this lesson is: ***"time = table size"*** (when each cell takes a fixed amount of work). 🏆`,words:["recursion","base case","brute force","state","subproblem","state sentence","transition","cache","memoisation","tabulation","Big-O","time complexity","space complexity"],quiz:{q:"A 2-D DP table has 300 rows and 400 columns, and each cell takes a fixed amount of work. Roughly how much work in total?",options:["700 steps","120,000 steps","300 steps"],answer:1,why:"Time = number of cells × work per cell = 300 × 400 = 120,000. Adding the sides (700) is the tempting slip: a grid's size multiplies."}},{emoji:"🚶",title:"Unique paths: the recursion",explain:{what:"The recursion for unique paths: the routes to a cell are the routes to the cell above plus the routes to the cell on its left.",how:"paths(r, c) returns 1 if the cell is in the top row or left column; otherwise it returns paths(r − 1, c) + paths(r, c − 1).",why:"Splitting on the last move gives a short, obviously correct brute force, the first step of the DP procedure."},body:`**Problem:** a grid with **R** rows and **C** columns. Start at the top-left \`(0, 0)\`, finish at the bottom-right \`(R − 1, C − 1)\`, moving only right or down. Count the routes.

**Think about the last move** into cell \`(r, c)\`. You came either:
- from **above**, cell \`(r − 1, c)\`, or
- from the **left**, cell \`(r, c − 1)\`.

Those are the only two ways in, and no route uses both. So:

\`\`\`text
routes to (r, c) = routes to (r − 1, c) + routes to (r, c − 1)
\`\`\`

**Base cases:** any cell in the **top row** or **left column** can only be reached one way: straight along the border. So their count is 1.

\`\`\`python
def paths(r, c):
    if r == 0 or c == 0:
        return 1
    return paths(r - 1, c) + paths(r, c - 1)

print(paths(2, 3))   # shows: 10  (a 3-row, 4-column grid)
\`\`\`

Line by line:
- \`paths(r, c)\` counts the routes from the start to cell (r, c).
- If the cell is in row 0 **or** column 0, there's exactly one route: return 1.
- Otherwise add the routes to the cell above and the cell to the left.
- \`paths(2, 3)\` is the bottom-right of a grid with rows 0-2 and columns 0-3. The answer: **10** routes.

It's correct and reads exactly like the reasoning. 👍 But ask it for a 15 by 15 grid and you'll wait a long time. Let's see why.`,words:["R","C"],quiz:{q:"How many routes reach cell (1, 1) (second row, second column)?",options:["1","2","3"],answer:1,why:"paths(1, 1) = paths(0, 1) + paths(1, 0) = 1 + 1 = 2: right-then-down or down-then-right."}},{emoji:"🌳",title:"Unique paths: where the work repeats",explain:{what:"The plain recursion for unique paths recomputes the same cells over and over.",how:"Two different routes of calls (up first, or left first) reach the same cell, so its whole subtree is recomputed. A cache (lru_cache) stores each cell's count the first time.",why:"There are only R × C distinct cells, but exponentially many calls. Adding a cache makes each cell one computation, turning 80 million calls into 225."},body:`Here are the first few calls of \`paths(2, 3)\`:

\`\`\`text
paths(2,3)
├── paths(1,3)
│   ├── paths(0,3) = 1
│   └── paths(1,2)              <- computed here
│       ├── paths(0,2) = 1
│       └── paths(1,1) ...
└── paths(2,2)
    ├── paths(1,2)              <- and again here
    └── paths(2,1) ...
\`\`\`

This drawing of who-calls-whom is a **call tree**.

- \`paths(1, 2)\` is computed **twice** (once via going up first, once via going left first).
- \`paths(1, 1)\` is computed **three** times.
- In total, the 3 by 4 grid takes **19** calls, for only 12 cells.

It gets much worse with size:

| grid | cells (distinct states) | calls made by the plain recursion |
|---|---|---|
| 3 × 4 | 12 | 19 |
| 15 × 15 | 225 | about 80 million 😱 |

Growth where the work **multiplies** as the input grows is called **exponential**.

**The fix:** add a cache so each of the R × C cells is computed **once**. Python makes it one line:

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=None)
def paths(r, c):
    if r == 0 or c == 0:
        return 1
    return paths(r - 1, c) + paths(r, c - 1)
\`\`\`

**\`import\`** brings in ready-made code; **\`functools\`** is a built-in toolbox of function helpers; **\`lru_cache\`** stores each result by its inputs. The \`@\` line is a **decorator**: it wraps the function in that extra behaviour. Now 80 million calls become 225 computations. 🚀`,words:["call tree","exponential","import","functools","lru_cache","decorator"],quiz:{q:"Why is paths(1, 2) computed twice in the plain recursion?",options:["Because it's reached both from paths(1, 3) and from paths(2, 2)","Because of a typo","Because the grid is square"],answer:0,why:"Going 'up then left' and 'left then up' both land on (1, 2). Without a cache, each arrival recomputes it from scratch."}},{emoji:"📊",title:"Unique paths: the table",explain:{what:"The bottom-up table for unique paths: dp[r][c] = dp[r − 1][c] + dp[r][c − 1], with the first row and column all 1.",how:"Fill row by row, left to right; each cell adds the value above to the value on its left. The answer is the bottom-right cell.",why:"Every cell is computed once, so time is O(R × C), the size of the table. The same grid handles obstacles (0) and minimum path sum (min plus cost)."},body:`Now bottom-up. **State sentence:**

> **dp[r][c] is the number of routes from the start to cell (r, c).**

- **Base cases:** every cell in row 0 and column 0 is 1.
- **Transition:** \`dp[r][c] = dp[r - 1][c] + dp[r][c - 1]\`.
- **Order:** row by row, left to right, so the cell above and the cell to the left are always already filled.
- **Answer:** the bottom-right cell.

Fill it for 3 rows and 4 columns:

| | c=0 | c=1 | c=2 | c=3 |
|---|---|---|---|---|
| r=0 | 1 | 1 | 1 | 1 |
| r=1 | 1 | 1+1 = 2 | 1+2 = 3 | 1+3 = 4 |
| r=2 | 1 | 2+1 = 3 | 3+3 = 6 | 4+6 = **10** |

Each cell adds **the number above it** to **the number on its left**. Answer: **10**. ✅

**Cost:** R × C cells, a fixed amount of work each, so **O(R × C)** time. A 1,000 by 1,000 grid is a million additions: instant. (Compare: the plain recursion couldn't manage 15 by 15.)

**Variants that use the same table:**
- **Obstacles:** a blocked cell gets 0 (no route can pass through it).
- **Minimum path sum:** each cell has a cost, and you want the cheapest route. Use \`min\` instead of \`+\`, and add the cell's own cost: \`dp[r][c] = cost[r][c] + min(dp[r - 1][c], dp[r][c - 1])\`.

Try the obstacle one: a 3 by 3 grid with the centre blocked.

| | c=0 | c=1 | c=2 |
|---|---|---|---|
| r=0 | 1 | 1 | 1 |
| r=1 | 1 | 0 (blocked) | 0 + 1 = 1 |
| r=2 | 1 | 1 + 0 = 1 | 1 + 1 = 2 |

Two routes: along the top then down, or down the left then along the bottom. 🚧`,words:[],quiz:{q:"In a 2-row, 5-column grid, how many routes are there?",options:["10","2","5"],answer:2,why:"Row 0 is all 1s; row 1 is 1, 2, 3, 4, 5. The bottom-right is 5: you choose which of the 5 columns to step down in."}},{emoji:"🗜️",title:"One rolling row",explain:{what:"A rolling row keeps only one row of the grid, overwriting it as you move down.",how:"Before row[c] is updated it holds the value from the row above; row[c − 1] has already been updated, so it's the value on the left. row[c] = row[c] + row[c − 1] is 'above + left'.",why:"Space drops from O(R × C) to O(C) because each row needs only the previous one. Time stays O(R × C), and you should say so."},body:`Row r only reads row r − 1. So why keep the whole grid? Keep **one** list, \`row\`, of length C, and overwrite it row by row. Keeping only the previous row, updated in place, is called a **rolling row**.

\`\`\`python
def unique_paths(R, C):
    row = [1] * C                       # row 0: all ones
    for _ in range(1, R):
        for c in range(1, C):
            row[c] = row[c] + row[c - 1]   # above + left
    return row[-1]

print(unique_paths(3, 4))   # shows: 10
\`\`\`

The clever part is what each value means at the moment it's read:
- **Before** we update \`row[c]\`, it still holds the value from the row **above**.
- \`row[c - 1]\` has **already** been updated for the current row, so it's the value on the **left**.

So \`row[c] + row[c - 1]\` is exactly "above + left". 🎯 \`row[-1]\` means "the last item".

| after row | row |
|---|---|
| 0 | [1, 1, 1, 1] |
| 1 | [1, 2, 3, 4] |
| 2 | [1, 3, 6, 10] |

Space drops from **O(R × C)** to **O(C)**. But **time is still O(R × C)**: every cell is still computed once; we just forget old rows.

**Say that explicitly** when you offer the saving in an interview: *"One rolling row gives O(C) space; time stays O(R × C)."* Interviewers specifically listen for whether you know that saving memory doesn't save time. 🎤`,words:["rolling row"],quiz:{q:"What does the rolling row change about unique paths?",options:["Time drops to O(C)","Space drops to O(C); time stays O(R × C)","Both time and space stay the same"],answer:1,why:"Every cell is still computed once, so the time is unchanged. Only the memory shrinks, because old rows are thrown away."}},{emoji:"🔤",title:"Two strings: the longest common subsequence",explain:{what:"The longest common subsequence (LCS) is the longest set of characters appearing in the same order in both strings.",how:"Use dp[i][j] = LCS of the first i characters of a and the first j of b. If the last characters match, it's 1 + dp[i − 1][j − 1]; otherwise it's the larger of dropping a's last character or b's.",why:"Comparing two strings needs a position in each, so the state is a pair and the table is a grid. This same shape also gives edit distance."},body:`New family: comparing **two strings**. Some words first:

- A **prefix** is the first i characters of a string. The prefix of length 2 of \`"ABCD"\` is \`"AB"\`, written \`a[:2]\` in Python. The **empty prefix** (length 0) is the empty string \`""\`.
- A **subsequence** is characters taken **in order**, but not necessarily next to each other. \`"ACE"\` is a subsequence of \`"ABCDE"\` (pick A, C, E). \`"EA"\` is not (wrong order).
- The **longest common subsequence**, or **LCS**, is the longest subsequence that appears in **both** strings.

For \`a = "ABCD"\` and \`b = "AEBD"\`, the LCS is **"ABD"**, length **3**. 🔍

This is roughly what file-comparison tools do: the common subsequence is what stayed the same; everything else was added or removed.

**The state:** we need a position in **each** string. So:

> **dp[i][j] is the LCS length of the first i characters of a and the first j characters of b.**

Two numbers, so a grid. 📐

**The idea, in words.** Look at the **last characters** of the two prefixes:
- If they **match**, that character can end a common subsequence: the answer is **1 + the LCS of both prefixes without it** (step diagonally back).
- If they **differ**, at least one of them is not in the answer. So **drop one or the other**, and take whichever gives the longer result.

Analogy: two friends comparing their playlists 🎵 to find the longest run of songs they both have in the same order. Look at each friend's last song: same song? Count it, and compare what came before. Different? One of those songs isn't part of the shared run, so try ignoring each in turn.`,words:["prefix","subsequence","longest common subsequence","LCS"],quiz:{q:'What is the LCS of "ABC" and "ACB"?',options:['"ABC" (length 3)','"AB" or "AC" (length 2)','"A" (length 1)'],answer:1,why:'"AB" appears in order in both (A...B), and so does "AC". No length-3 subsequence is shared, because B and C swap order.'}},{emoji:"🔁",title:"LCS: the recursion",explain:{what:"The memoised recursion for LCS: go(i, j) is the LCS of the first i characters of a and the first j of b.",how:"If either prefix is empty, return 0. If a[i − 1] equals b[j − 1], return go(i − 1, j − 1) + 1; otherwise return the larger of go(i − 1, j) and go(i, j − 1). lru_cache stores each answer.",why:"Without the cache, the same (i, j) pairs are reached by different routes and recomputed; with it there are just (m + 1) × (n + 1) states."},body:`\`\`\`python
from functools import lru_cache

def lcs_memo(a, b):
    @lru_cache(maxsize=None)
    def go(i, j):                        # LCS of a[:i] and b[:j]
        if i == 0 or j == 0:
            return 0                     # an empty string shares nothing
        if a[i - 1] == b[j - 1]:
            return go(i - 1, j - 1) + 1
        return max(go(i - 1, j), go(i, j - 1))
    return go(len(a), len(b))

print(lcs_memo("ABCD", "AEBD"))   # shows: 3
\`\`\`

Line by line:
- \`def go(i, j):\` is an **inner function** (a function defined inside another), so it can read \`a\` and \`b\` directly. It answers: *"LCS of the first i characters of a and the first j of b"*.
- **Base case:** if either prefix is empty, they share nothing: 0.
- \`a[i - 1] == b[j - 1]\`: the **i-th** character of a is at index **i − 1** (lists and strings count from 0). If the last characters match, step back in both and add 1.
- Otherwise, try dropping a's last character (\`go(i - 1, j)\`) and b's (\`go(i, j - 1)\`), and keep the bigger.
- The \`@lru_cache\` line stores every answer.

**Why the cache matters:** without it, a mismatch makes two calls, and \`go(i - 1, j - 1)\` is reached from **both** of them (drop from a then from b, or from b then from a). That's the same repeated-corner pattern as the grid of streets! 🔁 With the cache, there are exactly **(m + 1) × (n + 1)** states, where m and n are the two strings' lengths (the "+ 1" is for the empty prefix).

That count tells us the table size for the bottom-up version, next. 👇`,words:["inner function","m","n"],quiz:{q:"Why does the code compare `a[i - 1]` rather than `a[i]`?",options:["Because i counts characters in the prefix, and the i-th character sits at index i − 1","To go backwards through the string","It's a typo that happens to work"],answer:0,why:"go(i, j) is about the first i characters, which occupy indexes 0 to i − 1. The last of them is a[i − 1]. Using a[i] would look one character too far."}},{emoji:"📊",title:"LCS: the table",explain:{what:"The bottom-up LCS table: an (m + 1) by (n + 1) grid over prefixes, with row 0 and column 0 all 0.",how:"For each cell, if a[i − 1] == b[j − 1] take the diagonal dp[i − 1][j − 1] + 1; otherwise take the max of up and left. The answer is dp[m][n].",why:"Row by row, every cell it reads is already filled, and the extra row and column for empty prefixes give the base cases for free."},body:`Bottom-up, with the state sentence:

> **dp[i][j] is the LCS length of the first i characters of a and the first j characters of b.**

The extra **row 0** and **column 0** stand for empty prefixes and are all 0. That's why the table is (m + 1) by (n + 1), not m by n.

\`\`\`python
def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1          # match: extend diagonal
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])   # drop one character
    return dp[m][n]

print(lcs("ABCD", "AEBD"))   # shows: 3
\`\`\`

Line by line:
- \`m, n = len(a), len(b)\` stores both lengths.
- \`dp = [[0] * (n + 1) for _ in range(m + 1)]\` builds m + 1 rows of n + 1 zeros. Row 0 and column 0 stay 0: the base cases come free.
- The two loops visit every cell from (1, 1) to (m, n), row by row. The cells it reads (**up**, **left**, and **diagonal** up-left) are always filled already.
- **Match:** the **diagonal** cell \`dp[i - 1][j - 1]\` plus 1. (The **diagonal** is the cell one up and one left.)
- **Mismatch:** the bigger of **up** (\`dp[i - 1][j]\`, drop a's character) and **left** (\`dp[i][j - 1]\`, drop b's).
- The answer is the bottom-right cell.

**The off-by-one to watch:** \`dp[i][j]\` describes the first i characters, so the character is \`a[i - 1]\`. An **off-by-one** error (being one position too far or too short) here gives wrong answers with no warning. Say the sentence first and the extra empty row and column follow naturally. ✍️`,words:["diagonal","off-by-one"],quiz:{q:"In the LCS table, on a MISMATCH, which cells does dp[i][j] read?",options:["Only the diagonal","Up (dp[i − 1][j]) and left (dp[i][j − 1])","The whole row"],answer:1,why:"A mismatch means one of the two characters isn't in the answer, so drop a's (up) or b's (left) and keep the larger. The diagonal is used on a match."}},{emoji:"🔍",title:'Worked example: the LCS table for "ABCD" and "AEBD"',explain:{what:"A cell-by-cell fill of the LCS table for 'ABCD' and 'AEBD'.",how:"Each match cell takes its diagonal neighbour plus 1; each mismatch cell copies the larger of up and left. The bottom-right holds the answer, 3.",why:"It shows the transition on real letters, why the cost is O(m × n), and how walking back from the corner recovers the actual subsequence 'ABD'."},body:`Rows are prefixes of a = "ABCD"; columns are prefixes of b = "AEBD".

| | "" | A | E | B | D |
|---|---|---|---|---|---|
| **""** | 0 | 0 | 0 | 0 | 0 |
| **A** | 0 | 1 (match, 0+1) | 1 | 1 | 1 |
| **B** | 0 | 1 | 1 | 2 (match, 1+1) | 2 |
| **C** | 0 | 1 | 1 | 2 | 2 |
| **D** | 0 | 1 | 1 | 2 | 3 (match, 2+1) |

Read a few cells slowly:
- **Row A, column A:** the characters match, so take the diagonal (0) + 1 = **1**.
- **Row A, column E:** mismatch. Up is 0, left is 1. Max = **1**.
- **Row B, column B:** match! The diagonal (row A, column E) is 1, so **2**. That's "AB".
- **Row C:** C appears nowhere in b, so every cell just copies the larger of up and left.
- **Row D, column D:** match. The diagonal (row C, column B) is 2, so **3**. That's "ABD". 🎉

Answer: bottom-right, **3**.

**Cost:** (m + 1) × (n + 1) cells, a fixed amount of work each: **O(m × n)** time and space.

| string lengths | cells |
|---|---|
| 1,000 and 1,000 | about a million ⚡ |
| 1 million and 1 million | about a trillion 💥 |

A trillion cells isn't feasible, which is why real file-comparison tools use smarter approaches for huge files.

**Recovering the actual LCS string** (a common follow-up): start at the bottom-right and walk back. On a match, go diagonally and record the character; otherwise move towards the larger of up and left. Here: D (match) → B (match) → A (match), giving "ABD" backwards. 🔙`,words:[],quiz:{q:'If b were "AEBDC" instead, what would the new bottom-right cell (row D, column C) be?',options:["3","4","2"],answer:0,why:"D and C don't match, so it's the max of up (row C, column C) and left (row D, column D = 3). Row C, column C is a match with diagonal 2, giving 3. Max(3, 3) = 3."}},{emoji:"🧵",title:"LCS in one row (saving the diagonal)",explain:{what:"LCS needs only one row of memory if you save the old value of each cell before overwriting it.",how:"Overwrite the row left to right. Before updating row[j], store its old value; after updating, that stored value becomes the diagonal for column j + 1.",why:"Up and left are available in a single row, but the diagonal gets overwritten; saving it in one variable keeps the transition correct with O(n) space."},body:`Each LCS cell reads **up**, **left** and the **diagonal**. With a single rolling row overwritten left to right:
- "up" is the **old** value still in \`row[j]\` ✅,
- "left" is the **new** value in \`row[j - 1]\` ✅,
- but the diagonal (the **old** \`row[j - 1]\`) has just been **overwritten**! ❌

The fix: before overwriting each cell, **save its old value** in a **variable** (a named box holding one value). That saved value is the next cell's diagonal.

\`\`\`python
def lcs_one_row(a, b):
    n = len(b)
    row = [0] * (n + 1)
    for i in range(1, len(a) + 1):
        diag = 0                         # dp[i-1][0], always 0
        for j in range(1, n + 1):
            above = row[j]               # dp[i-1][j], about to be overwritten
            if a[i - 1] == b[j - 1]:
                row[j] = diag + 1
            else:
                row[j] = max(row[j], row[j - 1])
            diag = above                 # becomes the diagonal for column j + 1
    return row[n]

print(lcs_one_row("ABCD", "AEBD"))   # shows: 3
\`\`\`

Line by line:
- \`row\` holds one row of the table, starting as row 0 (all zeros).
- At the start of each new row, \`diag = 0\`: the diagonal for column 1 is in column 0, which is always 0.
- \`above = row[j]\` saves the old value **before** it's overwritten.
- Match: \`diag + 1\`. Mismatch: max of up (\`row[j]\`, still old) and left (\`row[j - 1]\`, already new).
- \`diag = above\`: the old value of this column is exactly the diagonal for the next column. 🎯

**Space: O(n)** (it grows in step with the length of b). **Time: still O(m × n).** The same trick works for edit distance, coming up next.`,words:["variable","O(n)"],quiz:{q:"Why do we need the extra variable `diag` in one-row LCS?",options:["Because the diagonal value (old row[j − 1]) has already been overwritten when we need it","To make it faster","Because Python lists can't be read twice"],answer:0,why:"Overwriting left to right destroys row[j − 1]'s old value just before column j needs it. Saving it first preserves the diagonal."}},{emoji:"✏️",title:"Edit distance: the spell-checker's question",explain:{what:"Edit distance is the fewest single-character inserts, deletes or replaces that turn one string into another.",how:"dp[i][j] is the edit distance between the first i characters of a and the first j of b. Row 0 and column 0 are 0, 1, 2, ...; a match copies the diagonal; a mismatch is 1 + the min of replace (diagonal), delete (up) and insert (left).",why:"It's the same (m + 1) by (n + 1) grid over prefixes as LCS, with a different base row and three options instead of two on a mismatch."},body:`**Problem:** the fewest single-character operations that turn string a into string b. The allowed operations:
- **insert** a character,
- **delete** a character,
- **replace** one character with another.

The answer is called the **edit distance**. ✏️ "kiten" → "kitten" is 1 (insert a t). "abc" → "yabd" is **2**: insert y at the front, replace c with d.

Spell-checkers use it to suggest words: the real words with the smallest edit distance from your typo are probably what you meant.

**Same table shape, same state idea:**

> **dp[i][j] is the edit distance from the first i characters of a to the first j characters of b.**

**Difference 1: the base row and column aren't zero.**
- Turning \`a[:i]\` into the empty string takes **i deletions**, so \`dp[i][0] = i\`.
- Turning the empty string into \`b[:j]\` takes **j insertions**, so \`dp[0][j] = j\`.

So row 0 is 0, 1, 2, 3, ... and column 0 is 0, 1, 2, 3, ...

**Difference 2: a mismatch has three options**, each costing 1:

| Option | What it means | Reads |
|---|---|---|
| **Replace** | turn a's last character into b's, then match the rest | diagonal \`dp[i - 1][j - 1]\` |
| **Delete** | remove a's last character | up \`dp[i - 1][j]\` |
| **Insert** | add b's last character to the end of a | left \`dp[i][j - 1]\` |

On a **match**, no operation is needed: \`dp[i][j] = dp[i - 1][j - 1]\` (just copy the diagonal).

So LCS and edit distance share the table shape; edit distance's extra option is that **three** neighbours compete on a mismatch, instead of two. 🥊`,words:["insert","delete","replace","edit distance"],quiz:{q:"What is dp[3][0] in an edit distance table?",options:["0","1","3"],answer:2,why:"Turning the first 3 characters of a into an empty string takes 3 deletions. Base row and column count up 0, 1, 2, 3, not zeros."}},{emoji:"🧮",title:"Edit distance: the code",explain:{what:"The bottom-up edit distance code: base row and column count up, matches copy the diagonal, mismatches pay 1 plus the cheapest of three neighbours.",how:"Fill column 0 with 0..m and row 0 with 0..n, then fill every other cell row by row: dp[i − 1][j − 1] on a match, else 1 + min(diagonal, up, left).",why:"It's LCS's table with different base values and one extra option. Labelling the three moves in comments prevents the most common mix-up."},body:`\`\`\`python
def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i                       # delete everything
    for j in range(n + 1):
        dp[0][j] = j                       # insert everything
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j - 1],   # replace
                                   dp[i - 1][j],       # delete
                                   dp[i][j - 1])       # insert
    return dp[m][n]

print(edit_distance("abc", "yabd"), edit_distance("horse", "ros"))   # shows: 2 3
\`\`\`

Line by line:
- Build the (m + 1) by (n + 1) grid of zeros.
- First loop: column 0 becomes 0, 1, 2, ..., m (delete everything).
- Second loop: row 0 becomes 0, 1, 2, ..., n (insert everything).
- Main loops: for every other cell, if the characters match, copy the diagonal (no cost). Otherwise pay 1 and take the cheapest of the three moves.
- **Name the moves in comments.** Diagonal = replace, up = delete, left = insert. Mixing them up is a classic mistake, and the comments make your thinking visible.

"horse" → "ros" is **3**: replace h with r ("rorse"), delete r ("rose"), delete e ("ros").

**Cost:** same as LCS, **O(m × n)** time, and the same one-row trick (save the diagonal) gives O(n) space. 🗜️`,words:[],quiz:{q:'What is the edit distance from "cat" to "cut"?',options:["1","2","3"],answer:0,why:"Only the middle character differs, so one replace (a → u) does it. The table would copy the diagonal for c and t and pay 1 for a/u."}},{emoji:"🔍",title:'Worked example: "abc" into "yabd"',explain:{what:"A cell-by-cell fill of the edit distance table turning 'abc' into 'yabd'.",how:"Base row and column count up. Matching cells copy the diagonal; mismatching cells pay 1 plus the smallest of diagonal, up and left.",why:"The table confirms the answer 2 (insert y, replace c with d) and shows each cell needs only three neighbours, like LCS."},body:`| | "" | y | a | b | d |
|---|---|---|---|---|---|
| **""** | 0 | 1 | 2 | 3 | 4 |
| **a** | 1 | 1 (replace: 1+0) | 1 (match: copy 1) | 2 | 3 |
| **b** | 2 | 2 | 2 | 1 (match: copy 1) | 2 |
| **c** | 3 | 3 | 3 | 2 | 2 (replace: 1+1) |

Read the key cells:
- **Row a, column y:** mismatch. \`1 + min(diagonal 0, up 1, left 1)\` = **1**. (Replace a with y.)
- **Row a, column a:** match! Copy the diagonal (row "", column y) = **1**. Meaning: "insert y, then a matches a".
- **Row b, column b:** match. Copy the diagonal (row a, column a) = **1**. So far: "insert y, a matches, b matches".
- **Row c, column d:** mismatch. \`1 + min(diagonal 1, up 2, left 2)\` = **2**. (Replace c with d.)

Answer: **2**, exactly the insert-y and replace-c-with-d we guessed. 🎉

**A tiny one to try:** "ab" into "b".

| | "" | b |
|---|---|---|
| **""** | 0 | 1 |
| **a** | 1 | 1 (mismatch: 1 + min(0, 1, 1)) |
| **b** | 2 | 1 (match: copy diagonal 1) |

Answer **1**: delete the "a". ✅

Notice how every cell needs only its three neighbours (up, left, diagonal), just like LCS. Same shape, same cost, same one-row trick. Two problems for the price of one. 🎁`,words:[],quiz:{q:"In the table above, why is row a, column a equal to 1 and not 0?",options:["Because a and a don't match","Because it copies the diagonal, which counts the insert of y needed before 'a' can match","Because every cell is at least 1"],answer:1,why:"'a' → 'ya' needs one insertion (y) and then a matches a. The diagonal cell ('' → 'y') holds that 1, and a match copies it."}},{emoji:"🎒",title:"0/1 knapsack: the packing problem",explain:{what:"0/1 knapsack: choose items (each at most once) to maximise total value without exceeding a weight capacity W.",how:"For each item, either skip it (best(i − 1, w)) or, if it fits, take it (best(i − 1, w − weight) + value), keeping the larger. The state is (items considered, capacity left).",why:"Different choices with the same total weight lead to the same state, so the plain recursion repeats work; a (n + 1) × (W + 1) table computes each state once."},body:`**Problem:** you have a bag that holds at most **W** kilograms (its **capacity**). There are items, each with a **weight** and a **value**. Pick items to **maximise the total value** without going over the capacity. This is the **knapsack** problem (a knapsack is an old word for a backpack 🎒).

**0/1** means each item can be taken **at most once** (0 or 1 copies). **Unbounded** means unlimited copies.

Example: weights \`[1, 3, 4]\`, values \`[15, 20, 30]\`, capacity W = 4. Taking the weight-1 and weight-3 items gives 15 + 20 = **35**, which beats the weight-4 item alone (30).

**The recursion.** For item i, either skip it, or (if it fits) take it and lose its weight from the capacity:

\`\`\`text
best(i, w) = max( best(i - 1, w),                         skip item i
                  best(i - 1, w - weight_i) + value_i )   take it, if weight_i <= w
\`\`\`

The **state** is a pair: *(how many items considered, capacity left)*. Two numbers → a grid.

**Where do repeats come from?** Different choices that use the **same total weight** land on the same state. With weights 1, 2 and 3: taking {1, 2} or taking {3} both arrive at *"items 1 to 3 decided, capacity W − 3 left"*, and everything after is recomputed. There are **(n + 1) × (W + 1)** states (n items).

**State sentence for the table:**

> **dp[i][w] is the best value using the first i items with capacity w.**

Row 0 (no items) is all 0: nothing to take, nothing gained. 🎒`,words:["capacity","weight","knapsack","0/1","unbounded"],quiz:{q:"Items (weight, value): (2, 10), (3, 14), (4, 16). Capacity 5. Best total for 0/1 knapsack?",options:["24 (the first two items)","16 (the heaviest item)","30 (all three)"],answer:0,why:"Weights 2 + 3 = 5 fit exactly, for 10 + 14 = 24. All three weigh 9, too much. The 4-kg item alone gives only 16."}},{emoji:"📊",title:"Worked example: the full knapsack table",explain:{what:"A row-by-row fill of the full 0/1 knapsack table for weights [1, 3, 4], values [15, 20, 30] and capacity 4.",how:"Each cell takes the max of skip (the cell above) and take (the item's value plus the previous row's cell at capacity w − weight).",why:"It shows the answer 35 and the key pattern: every cell reads only the previous row, which makes a one-row version possible."},body:`Weights \`[1, 3, 4]\`, values \`[15, 20, 30]\`, W = 4. Each row adds one more item.

| items considered \\ capacity | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| none | 0 | 0 | 0 | 0 | 0 |
| + item (1, 15) | 0 | 15 | 15 | 15 | 15 |
| + item (3, 20) | 0 | 15 | 15 | max(15, 0+20) = 20 | max(15, 15+20) = 35 |
| + item (4, 30) | 0 | 15 | 15 | 20 | max(35, 0+30) = 35 |

Read the key cells:
- **Row "+ item (1, 15)":** the 1-kg item fits in any capacity ≥ 1, so those cells become 15.
- **Row "+ item (3, 20)", capacity 3:** skip gives the cell above (15). Take gives 20 + the previous row at capacity 3 − 3 = 0 (that's 0), so 20. Max = **20**.
- **Same row, capacity 4:** skip gives 15. Take gives 20 + the previous row at capacity 4 − 3 = 1 (that's 15), so **35**. 🎉
- **Row "+ item (4, 30)", capacity 4:** skip gives 35. Take gives 30 + previous row at capacity 0 (0) = 30. Max = **35**.

Answer: bottom-right, **35**.

**The crucial pattern:** every cell reads **only the previous row**:
- **straight above** (skip), and
- **above and to the left by the item's weight** (take).

Nothing in the current row is ever read. That's what lets us shrink to one row... *if* we're careful about the direction. ⚠️

**Cost:** (n + 1) × (W + 1) cells, a fixed amount of work each: **O(n × W)** time, and O(n × W) space for the full grid.`,words:[],quiz:{q:`In the row "+ item (3, 20)", what's the cell at capacity 2?`,options:["20","15","35"],answer:1,why:"The 3-kg item doesn't fit in capacity 2, so we can only skip it: copy the cell above, 15."}},{emoji:"⬇️",title:"One row: why the loop must go DOWNWARD",explain:{what:"With one row dp[w], 0/1 knapsack must loop capacity from high to low.",how:"Going downward, dp[w − weight] (to the left) hasn't been touched yet for this item, so it still holds the previous row's value. Going upward, it has already been updated, so the item could be used again.",why:"Downward keeps each item to at most one use, matching the 0/1 rule, while cutting space from O(n × W) to O(W). Time stays O(n × W)."},body:`Each row reads only the previous row, so one list \`dp[w]\` can be updated **in place** for each item. The catch: the "take" option must read \`dp[w - weight]\` **as it was before this item was considered**.

\`\`\`python
def knapsack(weights, values, W):
    dp = [0] * (W + 1)
    for wt, val in zip(weights, values):
        for w in range(W, wt - 1, -1):              # downward
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[W]

print(knapsack([1, 3, 4], [15, 20, 30], 4))         # shows: 35
\`\`\`

Line by line:
- \`dp = [0] * (W + 1)\`: one slot per capacity 0 to W, all 0 (the "no items" row).
- **\`zip\`** pairs up two lists item by item: \`zip([1, 3], [15, 20])\` gives (1, 15), then (3, 20). So \`wt, val\` are one item's weight and value.
- \`range(W, wt - 1, -1)\` counts **down** from W to the item's weight. Smaller capacities can't hold the item, so they keep their value.
- \`dp[w] = max(dp[w], dp[w - wt] + val)\`: skip (keep) versus take.

**Why downward?** 🤔 We're overwriting the row from right to left. When we update \`dp[w]\`, the cell it reads, \`dp[w - wt]\`, is to its **left**, and we haven't reached it yet for this item. So it still holds the **previous row's** value. Exactly what the 0/1 rule needs.

**What if we went upward?** Then \`dp[w - wt]\` (to the left) would **already have been updated for this same item**. Reading it would mean "take this item, on top of a bag that already contains this item". The item gets counted **twice**, then three times... 😱

That's not a crash, it's a **bug** (a mistake that makes code behave wrongly) that silently gives a too-big answer. Next: watching it happen.`,words:["zip"],quiz:{q:"In the downward loop, when we update dp[4] for item (weight 3), what value does dp[1] hold?",options:["The value from before this item was considered (the previous row)","A value already including this item","Always 0"],answer:0,why:"We go 4, 3, then stop at 3 (the item's weight), so dp[1] is never touched for this item. It still holds the previous row's value, which is what 'take' needs."}},{emoji:"🐛",title:"Worked example: upward vs downward, side by side",explain:{what:"A side-by-side trace of the one-row knapsack looping downward (correct for 0/1) and upward (reuses items).",how:"Upward, each dp[w] reads dp[w − weight] that was already updated for the same item, so the item piles up: 15, 30, 45, 60. Downward, each read sees the previous row: 15 everywhere.",why:"It proves why direction matters: upward silently turns 0/1 knapsack into unbounded knapsack, a wrong answer with no crash."},body:`Here's the buggy upward version, for comparison:

\`\`\`python
def knapsack_wrong(weights, values, W):
    dp = [0] * (W + 1)
    for wt, val in zip(weights, values):
        for w in range(wt, W + 1):                  # upward: BUG for 0/1
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[W]

print(knapsack_wrong([1, 3, 4], [15, 20, 30], 4))   # shows: 60
\`\`\`

60?! The real answer is 35. Trace just the **first item** (weight 1, value 15), starting from \`dp = [0, 0, 0, 0, 0]\`:

| | Downward (w = 4, 3, 2, 1) | Upward (w = 1, 2, 3, 4) |
|---|---|---|
| step 1 | dp[4] = max(0, dp[3] + 15) = 15 | dp[1] = max(0, dp[0] + 15) = 15 |
| step 2 | dp[3] = max(0, dp[2] + 15) = 15 | dp[2] = max(0, dp[1] + 15) = **30** |
| step 3 | dp[2] = max(0, dp[1] + 15) = 15 | dp[3] = max(0, dp[2] + 15) = **45** |
| step 4 | dp[1] = max(0, dp[0] + 15) = 15 | dp[4] = max(0, dp[3] + 15) = **60** |
| result | [0, 15, 15, 15, 15] | [0, 15, 30, 45, 60] |

**Upward**, step 2 reads \`dp[1]\`, which was **already updated for this same item** at step 1. So dp[2] means "two copies of the 1-kg item". Then three, then four: 4 × 15 = 60. 🐛

**Downward**, every read sees a cell not yet touched for this item, i.e. the previous row. Each item is used at most once. ✅

**But upward isn't always wrong!** It's exactly right for the **unbounded** knapsack, where unlimited copies are allowed, and it's how coin change allows unlimited coins. The rule:

> **0/1 → loop capacity downward. Unbounded → loop upward.**

Say this **before** the interviewer asks. It's the most common bug in this family, and naming it unprompted is impressive. 🎤`,words:["bug"],quiz:{q:"You need the UNBOUNDED knapsack (unlimited copies of each item). Which loop direction?",options:["Downward","Upward","It doesn't matter"],answer:1,why:"Upward lets dp[w − weight] already include this item, which is exactly 'take another copy'. That's correct when reuse is allowed."}},{emoji:"📏",title:"Knapsack's cost (and a hidden catch)",explain:{what:"0/1 knapsack costs O(n × W) time and O(W) space with one row, where W is the capacity's numeric value.",how:"There are n × (W + 1) cells, each a fixed amount of work. But W is a number, not a count of things, so a huge capacity means a huge table.",why:"Stating the table size as the time is the rule, and knowing that W can make the table impossibly large shows real understanding. Equal subset sum is the same loop with True/False."},body:`**Cost of the one-row version:** n items × (W + 1) capacities, a fixed amount of work each:
- **O(n × W) time**,
- **O(W) space** with one row (O(n × W) with the full grid).

As always: shrinking space doesn't change time.

**The hidden catch: W is a value, not a count.** 🧐 In the string problems, the table size came from the string **lengths**: how many characters you actually have. Here, W is just a **number** someone typed: the capacity.

| items | capacity W | cells (n × W) |
|---|---|---|
| 100 | 1,000 | 100,000 ⚡ |
| 100 | 1 million | 100 million (slow but OK) |
| 100 | 1 billion | 100 billion, and a billion-entry list 💥 |

A capacity of 1 billion means a billion-slot list, which doesn't fit in memory, even with only 3 items. If an interviewer gives huge capacities, **say so**: this approach doesn't work there.

**A popular disguise: "split into two equal-sum groups"** (often called *equal subset sum*). *"Can these numbers be split into two groups with equal totals?"* That's asking: *can some of the numbers add up to exactly half the total?* It's this exact loop (downward, each number used once), but storing **True/False** ("can I make exactly w?") instead of a best value, with the target \`sum // 2\` (half the total, dropping any remainder). If the total is odd, the answer is immediately no.

Example: \`[1, 5, 11, 5]\` totals 22, target 11: 1 + 5 + 5 = 11. ✅ Yes!

Recognising a knapsack in disguise is half the battle in interviews. 🎭`,words:["O(n × W)"],quiz:{q:"Why can knapsack be impractical even with only 3 items?",options:["Three items is too few for DP","If the capacity W is enormous (say a billion), the table needs W + 1 slots","Knapsack always needs n × n cells"],answer:1,why:"The table is sized by the capacity's value. A billion capacity means a billion-entry list, regardless of how few items there are."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Off-by-one between table and string.** *Why:* \`dp[i][j]\` describes the first i characters, but the character itself is \`a[i - 1]\`. *Fix:* say the sentence; the extra empty row and column follow.
2. **Zero base row in edit distance.** *Why:* LCS's base row **is** zeros, so it's copied by habit. *Fix:* it must be 0, 1, 2, ...: deleting or inserting a whole prefix costs its length.
3. **Mixing up the three edit moves.** *Why:* they all cost 1 and look alike. *Fix:* diagonal = replace, up = delete, left = insert. Write them as comments.
4. **Looping knapsack capacity upward.** *Why:* upward is how most loops are written. *Result:* items silently reused. *Fix:* downward for 0/1, upward for unbounded.
5. **Overwriting the diagonal in one-row LCS.** *Why:* up and left work fine, so you forget the third neighbour. *Fix:* save the old value before overwriting each cell.
6. **Claiming the rolling row improves time.** *Why:* less memory feels faster. *Fix:* it only saves memory.
7. **Forgetting the first row and column in unique paths.** *Why:* tables usually start at 0. *Fix:* they're all 1 (one way along each border).
8. **Building a grid with \`[[0] * n] * m\`.** *Why:* it looks right. *Result:* every row is the same list, so writing one row writes them all. *Fix:* \`[[0] * n for _ in range(m)]\`.

Common pattern: **check two cells by hand** before trusting your loops. A 3 by 3 table catches almost all of these. 🖊️`,words:[],quiz:{q:`Your edit distance code returns 0 for "abc" → "" (the empty string). What's the likely bug?`,options:["The base column was left as zeros instead of 0, 1, 2, 3","The loop goes downward","The strings are too short"],answer:0,why:"Turning 'abc' into '' takes 3 deletions, which is dp[3][0]. If column 0 wasn't set to 0, 1, 2, 3, it stays 0."}},{emoji:"🎤",title:"How this shows up in interviews",explain:{what:"How to present 2-D DP in an interview: sentence, small hand-filled table, named options, table-size complexity, then follow-ups.",how:"Say the state with both index letters, fill two cells on paper, name each option in the transition, give time as the table size, and volunteer the rolling row and knapsack loop direction.",why:"It shows you understand the structure rather than reciting code, and it pre-empts the follow-ups interviewers most often ask."},body:`**State the sentence with both index letters:** *"dp[i][j] is the edit distance between the first i characters of a and the first j of b."*

**Then draw a small table** (3 by 3 is enough) and fill two cells by hand **before** writing loops. Interviewers love seeing you check a transition on paper; it catches off-by-ones early.

**Name each option in the transition:** *"A match extends the diagonal; otherwise replace, delete or insert."*

**Give the time as the table size:** *"O(m × n), one fixed-cost step per cell."* Offer the rolling row as a follow-up, adding that **time stays the same**.

**For knapsack, explain the loop direction before you're asked:** *"Downward, so each item's update sees the previous row; upward would reuse items."*

**Follow-ups to expect:**
- *"Recover the actual LCS string."* → walk back from dp[m][n]: on a match go diagonal and record the character, otherwise move towards the larger neighbour.
- *"Longest common **substring**?"* A substring is characters that are **next to each other** (contiguous), unlike a subsequence. → reset to 0 on a mismatch; the answer is the largest cell anywhere, not the corner.
- *"Grid with obstacles?"* → obstacle cells are 0.
- *"Unbounded knapsack?"* → loop upward.

**Test cases to mention:** empty strings, identical strings (edit distance 0, LCS = full length), a 1-row grid (one route), and an item heavier than the capacity (it's never taken). 💪`,words:["substring"],quiz:{q:"How does longest common SUBSTRING differ from LCS in the table?",options:["It uses three options like edit distance","On a mismatch the cell resets to 0, and the answer is the largest cell anywhere","It needs a 3-D table"],answer:1,why:"A substring must be contiguous, so a mismatch breaks the run (0). The best run can end anywhere, so take the largest cell, not dp[m][n]."}},{emoji:"🏁",title:"Recap: two-dimensional DP",body:`- 📐 **Two-number states give a grid.** Time = number of cells × work per cell.
- 🚶 **Unique paths:** above + left; first row and column all 1. **O(R × C)** time; **O(C)** space with one rolling row. Time doesn't change.
- 🔤 **LCS and edit distance** share an **(m + 1) × (n + 1)** table over prefixes (the extra row and column are the empty prefixes). A **match uses the diagonal**.
- 🔍 **LCS mismatch:** max of up and left. Base row and column 0.
- ✏️ **Edit distance mismatch:** 1 + min of **replace** (diagonal), **delete** (up), **insert** (left). Base row and column **0, 1, 2, ...**
- 🧵 Both string tables need only **one row** if you save the previous diagonal value. O(m × n) time either way.
- 🎒 **0/1 knapsack in one row:** loop capacity **downward**, so dp[w − weight] still holds the previous row. **Upward makes it unbounded.** O(n × W) time, O(W) space.
- 📏 W is a value, not a count: huge capacities mean impossible tables.

Next up: the **✅ Check**. Explain these in your own words, and draw a tiny table if it helps. You've got this! 🎉`,words:[],quiz:{q:"Which statement is TRUE?",options:["Edit distance's base row is all zeros","0/1 knapsack in one row loops capacity downward","A rolling row reduces time"],answer:1,why:"Downward keeps each item's 'take' reading the previous row. Edit distance's base row is 0, 1, 2, ..., and a rolling row only saves memory."}}],glossary:[{term:"dynamic programming",meaning:"Solving each smaller version of a problem once, storing the answer and reusing it."},{term:"DP",meaning:"Short for dynamic programming."},{term:"two-dimensional",meaning:"Describes a DP whose smaller problems each need two numbers to identify them, so the answers form a grid."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"==",meaning:`Python's "is equal to?" test.`},{term:"or",meaning:"Combines two tests; the result is true if at least one of them is true."},{term:"list",meaning:"A row of values kept in order, written with square brackets, like [1, 1, 1]."},{term:"index",meaning:"A position number in a list or string, counting from 0."},{term:"list of lists",meaning:"A list whose items are themselves lists: a grid. dp[i][j] is row i, column j."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for j in range(1, n + 1):"},{term:"range",meaning:"A Python tool that gives whole numbers from a start up to, but not including, an end. A third number sets the step: range(4, 0, -1) gives 4, 3, 2, 1."},{term:"max",meaning:`Python's "give me the largest": max(3, 7) is 7.`},{term:"min",meaning:`Python's "give me the smallest": min(3, 7) is 3.`},{term:"len",meaning:'A Python tool that gives the length of a list or string: len("ABCD") is 4.'},{term:"string",meaning:'How code stores text, written in quotes, like "ABCD".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"recursion",meaning:"When a function solves a problem by calling itself on smaller inputs."},{term:"base case",meaning:"A smallest input answered directly, so recursion stops and tables have somewhere to start."},{term:"brute force",meaning:"The straightforward solution that tries or recomputes everything, with no shortcuts."},{term:"state",meaning:"The values that identify one subproblem; in this lesson, a pair of numbers."},{term:"subproblem",meaning:"A smaller version of the original question."},{term:"state sentence",meaning:'A plain-English definition of what one stored value means, such as "dp[r][c] is the number of routes to cell (r, c)".'},{term:"transition",meaning:"The formula that computes one cell from earlier cells."},{term:"cache",meaning:"A store of answers already computed, so they can be reused instead of recomputed."},{term:"memoisation",meaning:"Recursion plus a cache, so each state is computed once (top-down)."},{term:"tabulation",meaning:"Filling the table with loops from the base cases upward (bottom-up)."},{term:"Big-O",meaning:"A way of describing how work or memory grows as the input grows, ignoring small fixed extras."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"space complexity",meaning:"How the memory a program needs grows as the input grows, described with Big-O."},{term:"R",meaning:"In unique paths, the number of rows in the grid."},{term:"C",meaning:"In unique paths, the number of columns in the grid."},{term:"call tree",meaning:"A drawing of every call a recursive function makes, where each call's children are the calls it makes."},{term:"exponential",meaning:"Growth where the work multiplies as the input grows, so it explodes very quickly."},{term:"import",meaning:"The Python word that brings in ready-made code from a toolbox."},{term:"functools",meaning:"A built-in Python toolbox of helpers for working with functions."},{term:"lru_cache",meaning:"A helper from functools that stores a function's results by their inputs and returns them instantly on repeat calls."},{term:"decorator",meaning:"A line starting with @ just above a function, which wraps the function in extra behaviour."},{term:"rolling row",meaning:"Keeping only one row of a DP grid and overwriting it as you move down, instead of storing the whole grid."},{term:"prefix",meaning:'The first i characters of a string. The prefix of length 2 of "ABCD" is "AB"; the empty prefix is "".'},{term:"subsequence",meaning:'Characters taken in order, but not necessarily next to each other. "ACE" is a subsequence of "ABCDE".'},{term:"longest common subsequence",meaning:"The longest subsequence that appears in both of two strings."},{term:"LCS",meaning:"Short for longest common subsequence."},{term:"inner function",meaning:"A function defined inside another function, which can use the outer function's values directly."},{term:"m",meaning:"In the string problems, the length of the first string a."},{term:"n",meaning:"In the string problems, the length of the second string b; in knapsack, the number of items."},{term:"diagonal",meaning:"In a DP grid, the cell one row up and one column left: dp[i − 1][j − 1]."},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few."},{term:"variable",meaning:"A named box that holds one value, like diag."},{term:"O(n)",meaning:"An amount that grows in step with n: double n, double the amount."},{term:"insert",meaning:"Add one character into a string."},{term:"delete",meaning:"Remove one character from a string."},{term:"replace",meaning:"Change one character of a string into a different character."},{term:"edit distance",meaning:"The fewest single-character inserts, deletes or replaces that turn one string into another."},{term:"capacity",meaning:"In knapsack, the most total weight the bag can hold, written W."},{term:"weight",meaning:"In knapsack, how heavy an item is: how much of the capacity it uses up."},{term:"knapsack",meaning:"Choosing items, each with a weight and a value, to get the most total value without exceeding a weight capacity."},{term:"0/1",meaning:"In knapsack, the rule that each item can be taken at most once (0 or 1 copies)."},{term:"unbounded",meaning:"In knapsack, the rule that unlimited copies of each item may be taken."},{term:"zip",meaning:"A Python tool that pairs up items from two lists in order: zip([1, 3], [15, 20]) gives (1, 15) then (3, 20)."},{term:"bug",meaning:"A mistake in code that makes a program behave wrongly."},{term:"O(n × W)",meaning:"The cost of knapsack: work that grows with the number of items times the capacity's value."},{term:"substring",meaning:'Characters that sit next to each other in a string, with no gaps. "BCD" is a substring of "ABCDE"; "ACE" is not.'}]};export{e as default};
