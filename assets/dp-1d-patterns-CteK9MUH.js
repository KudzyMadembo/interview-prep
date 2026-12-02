const e={id:"dp-1d-patterns",unitId:"dynamic-programming",order:2,title:"One-dimensional DP: define the state, write the transition, shrink the space",summary:"One-dimensional dynamic programming problems all yield to the same five-step procedure: write the plain recursion, spot the repeated subproblems, add a cache, fill a table bottom-up, then shrink the table. This lesson runs that procedure on the three problems that cover most interview 1-D DP: house robber, coin change (fewest coins) and longest increasing subsequence, drawing the repeated calls and filling every table cell by cell. It also covers why greedy fails for coin change and how the faster O(n log n) LIS works.",keyPoints:["The procedure: (1) brute-force recursion, (2) find the repeated states, (3) memoise, (4) build the table bottom-up in dependency order, (5) cut the table down to the few values the transition reads.",'Say the state sentence before coding: "dp[i] is the most money from the first i houses", "dp[a] is the fewest coins that make amount a", "dp[i] is the length of the longest increasing subsequence ending at index i".',"House robber: dp[i] = max(dp[i - 1], dp[i - 2] + value of house i), choosing between skipping and robbing. Only the last two values matter, so two variables give O(n) time and O(1) space.","Coin change: the question is about amounts, so the state is the amount and coins are the choices. dp[a] = 1 + min(dp[a - c]) over coins c that fit, dp[0] = 0, unreachable amounts stay infinity. O(amount * number of coins) time, O(amount) space.","Greedy (always take the biggest coin) fails for coins [1, 3, 4] and amount 6: it gives 4 + 1 + 1 (three coins) instead of 3 + 3 (two).","LIS in O(n * n): dp[i] = 1 + max dp[j] over earlier j with a smaller value; the answer is the maximum over all dp[i].","LIS in O(n log n): tails[k] is the smallest possible last value of an increasing subsequence of length k + 1; for each number, binary search (bisect_left) for its spot and replace or append. len(tails) is the answer, but tails itself is not the subsequence.","Shrinking space never changes the time complexity; say both numbers."],body:"",resources:[{title:"NeetCode: House Robber",url:"https://neetcode.io/problems/house-robber",type:"practice",free:!0},{title:"NeetCode: Coin Change",url:"https://neetcode.io/problems/coin-change",type:"practice",free:!0},{title:"Python docs: functools.lru_cache",url:"https://docs.python.org/3/library/functools.html#functools.lru_cache",type:"article",free:!0},{title:"Tech Interview Handbook: Dynamic programming",url:"https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",type:"article",free:!0}],video:{youtubeId:"73r3KWiEvyk",title:"House Robber -  Leetcode 198 - Python Dynamic Programming",channel:"NeetCode"},check:[{q:"Walk through the five-step DP procedure on house robber and say what the state sentence and transition are.",rubric:["Brute force: at each house either rob it and skip the next, or skip it; this recursion has repeated states on the same index.","State: dp[i] is the maximum loot using the first i houses.","Transition: choose between skipping the house and robbing it. With dp[i] = best loot from the first i houses, dp[i] = max(dp[i-1], dp[i-2] + nums[i-1]); with dp[i] = best loot from houses 0..i it is max(dp[i-1], dp[i-2] + nums[i]). Either is right if the definition and indexing match.","Only the previous two values are needed, so the table reduces to two variables: O(n) time, O(1) space."]},{q:"For coin change (fewest coins), explain why the table is indexed by amount rather than by coin, and what the complexity is.",rubric:["The question asked is 'fewest coins to make amount a', so the natural state is dp[a]; coins are the choices, not the state.","dp[a] = 1 + min(dp[a - c]) over coins c that fit, with dp[0] = 0 and unreachable amounts as infinity.","Each of the amount entries tries every coin, so O(amount x coins) time and O(amount) space.","Greedy by largest coin fails for coin sets like [1, 3, 4] with amount 6, which is why DP is needed."]},{q:"Explain why longest increasing subsequence has both an O(n^2) and an O(n log n) solution, and what the tails array represents.",rubric:["The O(n^2) DP defines dp[i] as the LIS ending at i and checks every earlier j with nums[j] < nums[i].","The O(n log n) version keeps a tails array where tails[k] is the smallest possible last value of an increasing subsequence of length k + 1.","For each element, binary search (bisect) for its position and replace or append; the length of tails is the answer.","Tails is not itself the subsequence, which is a common misconception worth stating."]}],bites:[{emoji:"🏠",title:"A street full of cash (and alarms)",body:`Picture a street of houses, each with some cash inside. You want to collect as much as possible, but **neighbouring houses share an alarm** 🚨, so you can never take from two next-door houses.

Should you take the big one in the middle and give up both its neighbours? Or the two smaller ones either side? Trying every allowed selection works for five houses. For a hundred it's hopeless: the number of selections multiplies by about **1.6** with every extra house.

This is a classic **dynamic programming** problem, usually shortened to **DP**: solving a big problem by solving smaller versions of it **once each**, writing the answers down, and reusing them.

It's **one-dimensional** DP, meaning each smaller version is identified by a **single number**: how many houses so far, how much money is left to make, which position in a list. Interviewers ask these constantly, and candidates often fail in the first two minutes because they can't say what their table holds. You won't be one of them. 💪

**In this lesson you'll learn:**
- a **five-step procedure** you can run on any of these problems,
- **house robber** (the street above),
- **coin change**: the fewest coins that make an amount,
- **longest increasing subsequence**: the longest rising run you can pick out of a list,
- and why the obvious "grab the biggest" approach sometimes fails.

By the end you'll derive each solution from scratch instead of memorising it, explain each step in words, and state how fast it runs. 🚀`,words:["dynamic programming","DP","one-dimensional"],quiz:{q:'What makes a DP problem "one-dimensional"?',options:["It only uses one line of code","Each smaller version of the problem is identified by a single number","It can only be solved once"],answer:1,why:"One-dimensional means the state is one number, like how many houses so far or how much money is left. Two numbers would make it two-dimensional."}},{emoji:"🧰",title:"The Python you'll need",explain:{what:"The Python building blocks used in this lesson: functions, if, lists with indexes, for loops with range, max, min and print.",how:"A list stores values at positions 0, 1, 2...; a for loop visits items one by one; max and min pick the largest or smallest; range(a, b) counts from a up to b − 1.",why:"Every DP solution here is a loop filling a list, choosing with max or min, so these few pieces are the entire toolkit."},body:'**Code** is a set of instructions for a computer, written in a **programming language**; we use **Python**, which reads almost like English.\n\n- A **function** is a named, reusable recipe made with **`def`**; it hands back an answer with **`return`**.\n- **`if`** runs the indented lines below it only when its test is true.\n- A **list** is a row of values in order, in square brackets: `nums = [2, 7, 9]`. Each value\'s position is its **index**, counted from 0: `nums[0]` is 2. **`len(nums)`** is how many values (3).\n- A **loop** is code that repeats. A **for loop** runs its lines once per item: `for x in nums:` gives x = 2, then 7, then 9. **`range(a, b)`** gives the whole numbers from a up to, but **not including**, b.\n- **`max`** and **`min`** give the largest and smallest of their inputs.\n- **`print`** shows something on the screen; text after `#` is a **comment**, a note for humans.\n\n```python\nnums = [2, 7, 9]\ntotal = 0\nfor x in nums:\n    total = max(total, x)\nprint(total, len(nums), min(4, 1))   # shows: 9 3 1\n```\n\nLine by line: `total` starts at 0; the loop visits 2, 7, 9 and keeps the biggest seen so far (2, then 7, then 9). Then we print 9, the length 3, and the smaller of 4 and 1, which is 1.\n\nThat "keep the best so far" move, `max(old, new)`, appears in almost every DP solution in this lesson. 🔁',words:["code","programming language","Python","function","def","return","if","list","index","len","loop","for loop","range","max","min","print","comment"],quiz:{q:"What does `range(1, 4)` produce?",options:["1, 2, 3","1, 2, 3, 4","0, 1, 2, 3"],answer:0,why:"range stops just BEFORE its end, so 1, 2, 3. Including 4 is the classic off-by-one slip."}},{emoji:"📖",title:"DP vocabulary in one place",explain:{what:"The core words of dynamic programming: state, state sentence, transition, memoisation and tabulation.",how:"A state identifies a subproblem; the state sentence says what its stored value means; the transition computes it from smaller states. Memoisation adds a cache to the recursion (top-down); tabulation fills a table with a loop (bottom-up).",why:"Every DP explanation in an interview uses these words, and saying them precisely is how you show you understand the solution."},body:`These words come up constantly, so let's nail them once:

- **Recursion:** a function that calls itself on a smaller input. A **base case** is a smallest input answered directly, so the calls stop.
- **Subproblem:** a smaller version of the question, like *"the best loot from the first 3 houses"*.
- **Overlapping subproblems:** the **same** subproblem is reached by several routes, so a plain recursion solves it many times. This is the waste DP removes.
- **State:** the value(s) that identify a subproblem. In this lesson, always one number.
- **State sentence:** a plain-English definition of what the stored value for one state means. *"dp[i] is the most money from the first i houses."* 🗣️
- **Transition:** the formula that computes one state from smaller states.
- **Cache:** a store of answers already computed.
- **Memoisation:** recursion plus a cache, so each state is computed once. Called **top-down**, because it starts at the big question and works down.
- **Tabulation:** filling a list (the **table**, traditionally called \`dp\`) from the base cases upward with a loop. Called **bottom-up**.

Analogy: a family recipe book. 📒 Memoisation is cooking the dinner you need and, whenever a recipe calls for a sauce, checking the fridge for a jar you made earlier before making it. Tabulation is making every sauce in order, from the simplest up, before cooking anything. Either way, **each sauce is made once**.

If any of this feels shaky, don't worry: you're about to see every one of these words in action on a real problem.`,words:["recursion","base case","subproblem","overlapping subproblems","state","state sentence","transition","cache","memoisation","top-down","tabulation","table","bottom-up"],quiz:{q:"Which is a STATE SENTENCE?",options:["dp[i] = max(dp[i − 1], dp[i − 2] + x)",'"dp[i] is the most money from the first i houses"',"for i in range(n)"],answer:1,why:"A state sentence says in words what one stored value means. The formula is the transition; the loop is just code."}},{emoji:"🪜",title:"The five-step procedure",explain:{what:"A five-step recipe for 1-D DP: brute force, find the repeats, add memoisation, tabulate, shrink.",how:"Write the recursion, notice repeated inputs (they're the state), cache their answers, rewrite as a loop filling a table in dependency order, then keep only the cells the transition reads. Cost = states × work per state.",why:"It lets you derive a solution to an unfamiliar problem on the spot, instead of relying on memory, and gives the complexity for free."},body:`Here's the recipe you'll run on every problem in this lesson:

1. **Brute force.** Write the recursion that attempts every choice. **Brute force** means solving it the straightforward way, by trying everything. It's usually short and obviously correct.
2. **Find the repeats.** Draw two or three levels of calls. If the same inputs appear more than once, those inputs are your **state**.
3. **Add memoisation.** Store each state's answer the first time. Now each state is computed once.
4. **Tabulate.** Write the state sentence, then fill a table in an order where everything a cell needs is **already filled**. No recursion, so no crash from too-deep recursion.
5. **Shrink.** If each cell only reads a fixed number of earlier cells, keep just those.

**How fast is the result?** Programmers describe growth with **Big-O**: a label for how work grows as the input grows, ignoring small fixed extras. **O(n)** means "grows in step with n"; **O(1)** means "stays fixed". How running time grows is the **time complexity**; how memory grows is the **space complexity**.

For DP, it's **always the same count**:

> **time = number of states × work per state**

and space = the size of the table (or what's left after step 5).

Example: 1,000 states with a fixed amount of work each = about 1,000 steps = **O(n)**.

Why a procedure instead of memorising answers? Because in an interview you'll meet a problem you've never seen. A procedure works on anything; a memorised answer only works on one question. 🧭`,words:["brute force","Big-O","O(n)","O(1)","time complexity","space complexity"],quiz:{q:"A DP has 500 states and each state checks 3 options. Roughly how many steps?",options:["500","About 1,500","500 × 500"],answer:1,why:"Time = states × work per state = 500 × 3 = 1,500. Each state is computed once, so nothing multiplies beyond that."}},{emoji:"🔨",title:"House robber, step 1: brute force",explain:{what:"The brute force for house robber: the best from the first i houses is the larger of skipping house i or robbing it.",how:"best(i) returns 0 for no houses and nums[0] for one. Otherwise it compares best(i − 1) (skip) with best(i − 2) + nums[i − 1] (rob, which rules out the neighbour).",why:"Splitting on the last house gives a short, obviously correct recursion, which is step 1 of the procedure and the source of the state."},body:`**Problem:** \`nums[k]\` is the cash in house k. You can't rob two adjacent houses. Maximise the total.

**The trick: think about the last house** among the first i. Two options:
- **Skip it:** then the best is whatever the first i − 1 houses give.
- **Rob it:** that forbids its neighbour, so you get its cash **plus** the best of the first i − 2 houses.

Take whichever is bigger.

\`\`\`python
def best(nums, i):                       # most money from the first i houses
    if i == 0:
        return 0                         # no houses: nothing to take
    if i == 1:
        return nums[0]                   # one house: take it
    skip = best(nums, i - 1)
    rob = best(nums, i - 2) + nums[i - 1]   # house i is nums[i - 1] (0-based)
    return max(skip, rob)

nums = [2, 7, 9, 3, 1]
print(best(nums, len(nums)))   # shows: 12
\`\`\`

Line by line:
- \`best(nums, i)\` answers *"the most money from the first i houses"*.
- Two base cases: with **0** houses you get 0; with **1** house you take it, \`nums[0]\`.
- \`skip\` asks the same question for one fewer house.
- \`rob\` takes house i's cash and the best from two fewer houses.
- \`return max(skip, rob)\` keeps the better choice.

**Watch the index:** "the first i houses" are at indexes 0 to i − 1, so the **i-th house sits at index i − 1**. Lists counting from 0 (being **0-based**) is why. Get this wrong and you skip a house or fall off the end of the list. 🙈

The answer for \`[2, 7, 9, 3, 1]\` is 12: rob the houses with 2, 9 and 1.`,words:["0-based"],quiz:{q:"In `best(nums, i)`, why is the i-th house's cash `nums[i - 1]` and not `nums[i]`?",options:["Because the first i houses are at indexes 0 to i − 1","Because Python counts backwards","It's a mistake"],answer:0,why:"Lists are 0-based, so house number i (counting from 1) lives at index i − 1. Using nums[i] would read the wrong house, and past the end at i = n."}},{emoji:"🌳",title:"House robber, step 2: the repeats",explain:{what:"Step 2: draw the calls and look for repeated inputs; those inputs are the state.",how:"best(5) calls best(4) and best(3), but best(4) also calls best(3), so whole subtrees are recomputed. best(2) appears three times.",why:"There are only n + 1 distinct questions but exponentially many calls. Spotting the repeat shows the state (i) and the size of the saving."},body:`Here are the calls made by \`best(5)\` (writing \`best(i)\` for \`best(nums, i)\`):

\`\`\`text
best(5)
├── best(4)
│   ├── best(3)
│   │   ├── best(2) ...
│   │   └── best(1)
│   └── best(2)          <- repeat
└── best(3)              <- repeat of the whole best(3) subtree
    ├── best(2)          <- repeat
    └── best(1)
\`\`\`

This drawing of who-calls-whom is a **call tree**.

- \`best(3)\` is needed by \`best(5)\` directly **and** again inside \`best(4)\`.
- \`best(2)\` is computed **three** times.

Same shape as Fibonacci (1, 1, 2, 3, 5, 8, ..., each number the sum of the two before). The call count grows by about 1.6 times per house:

| houses | calls by the brute force |
|---|---|
| 5 | 15 |
| 40 | 331,160,281 😱 |

Growth where each extra unit **multiplies** the work is called **exponential**. At 50 houses the brute force would never finish.

**But how many distinct questions are there?** Only \`best(0)\`, \`best(1)\`, ..., \`best(n)\`: **n + 1** of them. 💡

So the state is **i, the number of houses considered**. That's exactly what step 2 is for: the repeated inputs tell you what the state is.`,words:["call tree","exponential"],quiz:{q:"How many DISTINCT subproblems does house robber have for 40 houses?",options:["331,160,281","41","40 × 40"],answer:1,why:"Only best(0) to best(40): 41 questions. The 331 million is how many calls the brute force makes by re-asking them."}},{emoji:"📝",title:"House robber, step 3: memoisation",explain:{what:"Step 3: add a cache to the brute force so each state is computed once; here with Python's lru_cache.",how:"The @lru_cache decorator remembers best(i) the first time it's computed and returns the stored answer on every later call with the same i.",why:"Time drops from exponential to O(n) with one added line, but the recursion still goes about n deep, so very long inputs hit Python's recursion limit."},body:"```python\nfrom functools import lru_cache\n\ndef rob_memo(nums):\n    @lru_cache(maxsize=None)\n    def best(i):\n        if i == 0:\n            return 0\n        if i == 1:\n            return nums[0]\n        return max(best(i - 1), best(i - 2) + nums[i - 1])\n    return best(len(nums))\n\nprint(rob_memo([2, 7, 9, 3, 1]))   # shows: 12\n```\n\nLine by line:\n- `from functools import lru_cache`: **`import`** brings in ready-made code. **`functools`** is a built-in toolbox of helpers for functions, and **`lru_cache`** is one: it stores a function's results by their inputs and returns them instantly when the same input comes again.\n- `@lru_cache(maxsize=None)` is a **decorator**: a line starting with `@` just above a function that wraps it in extra behaviour (here, the storing of answers). `maxsize=None` means \"keep every answer\".\n- `def best(i):` is an **inner function**: defined inside `rob_memo`, so it can read `nums` directly without passing it around.\n- The body is **identical** to the brute force. Only the decorator is new.\n\n**Cost:** n + 1 states × O(1) work each (one `max`, one addition) = **O(n) time**. The cache holds n + 1 answers: **O(n) space**.\n\n**One catch:** the recursion still goes about n calls deep before anything returns. Python only allows about **1,000** calls waiting at once (its **recursion limit**), so a street of 5,000 houses crashes. The cache fixed the **time**, not the **depth**. That's why step 4 exists. 🧱",words:["import","functools","lru_cache","decorator","inner function","recursion limit"],quiz:{q:"After adding lru_cache, `rob_memo` on 5,000 houses crashes. Why?",options:["It's too slow","The recursion is about 5,000 calls deep, past Python's limit of about 1,000","lru_cache can't store 5,000 answers"],answer:1,why:"The work is only about 5,000 steps, which is instant. The problem is depth: too many calls waiting at once. Tabulation removes the recursion."}},{emoji:"📊",title:"House robber, step 4: tabulate",explain:{what:"Step 4: write the state sentence and fill a table from the base cases upward.",how:"With 'dp[i] is the most money from the first i houses': dp[0] = 0, dp[1] = nums[0], then for i = 2..n, dp[i] = max(dp[i − 1], dp[i − 2] + nums[i − 1]). Return dp[n].",why:"No recursion means no depth limit, and the sentence pins down base cases, indexes and answer location, which prevents off-by-one bugs."},body:`**State sentence first:**

> **dp[i] is the most money from the first i houses.**

Everything follows from it:
- **Base cases:** dp[0] = 0 (no houses), dp[1] = nums[0] (one house).
- **Transition:** \`dp[i] = max(dp[i - 1], dp[i - 2] + nums[i - 1])\`, i.e. skip versus rob.
- **Order:** increasing i, because each cell needs the two before it.
- **Answer:** dp[n].

\`\`\`python
def rob_table(nums):
    n = len(nums)
    dp = [0] * (n + 1)
    if n >= 1:
        dp[1] = nums[0]
    for i in range(2, n + 1):
        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i - 1])
    return dp[n]

print(rob_table([2, 7, 9, 3, 1]))   # shows: 12
\`\`\`

\`dp = [0] * (n + 1)\` makes n + 1 slots (houses 0 to n considered), all 0, which already sets dp[0] = 0. The \`if\` guard avoids reading \`nums[0]\` when there are no houses.

**A warning you'll thank me for.** You'll also see this written as \`dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])\`. That's a **different sentence**: *"dp[i] is the most money from houses 0 to i"*, with dp[0] = nums[0] and the answer at dp[n − 1]. Both are right!

**Mixing them is the classic off-by-one bug**: an **off-by-one** error is being one position too far or too short, and a **bug** is a mistake in code that makes it behave wrongly. Use dp[0] = 0 with \`nums[i]\`, and you silently skip house 0 and read past the end of the list. 💥 That's why you **say your sentence first**: every line can then be checked against it.`,words:["off-by-one","bug"],quiz:{q:"Someone writes dp[0] = 0 (first-i-houses style) but uses `nums[i]` in the transition. What happens?",options:["It works perfectly","It silently skips a house and eventually reads past the end of the list","It becomes faster"],answer:1,why:"They've mixed two sentences. With dp[i] meaning 'first i houses', the i-th house is nums[i − 1]; nums[i] is the next one, so house 0 is never counted and nums[n] doesn't exist."}},{emoji:"🔍",title:"Worked example: the robber's table",explain:{what:"A row-by-row fill of the house robber table for [2, 7, 9, 3, 1].",how:"Each row compares skipping (the row above) with robbing (two rows above plus this house's cash) and keeps the larger.",why:"It shows the transition working on real numbers, confirms the answer 12, and reveals that each row reads only the previous two."},body:`Fill the table for \`[2, 7, 9, 3, 1]\`, row by row:

| i | house i's cash (nums[i − 1]) | skip: dp[i − 1] | rob: dp[i − 2] + cash | dp[i] |
|---|---|---|---|---|
| 0 | | | | 0 |
| 1 | 2 | | | 2 |
| 2 | 7 | 2 | 0 + 7 = 7 | 7 |
| 3 | 9 | 7 | 2 + 9 = 11 | 11 |
| 4 | 3 | 11 | 7 + 3 = 10 | 11 |
| 5 | 1 | 11 | 11 + 1 = 12 | 12 |

Answer: **12**, from the houses with 2, 9 and 1. 💰

Read a couple of rows slowly:
- **Row 3:** skipping house 3 keeps 7 (the best of the first two). Robbing it gives 9 + the best of the first one (2) = 11. Rob wins.
- **Row 4:** robbing house 4 (cash 3) gives 7 + 3 = 10, but skipping keeps 11. Skip wins: it's better to keep the 9 than swap it for the 7 and 3.

**Notice:** each row only reads **the two rows above it**. Rows further up are never looked at again. Hold that thought for step 5. 👀

**Try another:** \`[5, 1, 1, 5]\`.

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| dp[i] | 0 | 5 | max(5, 0+1) = 5 | max(5, 5+1) = 6 | max(6, 5+5) = 10 |

Answer **10**: rob the first and last houses. A "take every other house" rule would give 5 + 1 = 6 or 1 + 5 = 6, so DP genuinely beats the obvious pattern here. 🤯`,words:[],quiz:{q:"For houses [3, 10, 3], what is dp[3]?",options:["6","10","16"],answer:1,why:"dp[1] = 3, dp[2] = max(3, 0 + 10) = 10, dp[3] = max(10, 3 + 3) = 10. Robbing just the middle house beats the two outer ones."}},{emoji:"🗜️",title:"House robber, step 5: shrink",explain:{what:"Step 5: since each dp value needs only the previous two, two variables replace the table.",how:"Keep prev2 and prev1; for each house x, set them to prev1 and max(prev1, prev2 + x) at the same time with tuple assignment. Return prev1.",why:"Memory drops to O(1) while time stays O(n). The same pattern solves the circular version by running it on two slices."},body:`Each row reads only the two rows before it, so keep just two numbers:

\`\`\`python
def rob(nums):
    prev2, prev1 = 0, 0                    # dp[i - 2], dp[i - 1]
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1

print(rob([2, 7, 9, 3, 1]))   # shows: 12
\`\`\`

Line by line:
- A **variable** is a named box holding a value. \`prev1\` holds dp[i − 1] and \`prev2\` holds dp[i − 2].
- \`for x in nums:\` visits each house's cash in turn.
- \`prev2, prev1 = prev1, max(prev1, prev2 + x)\` is **tuple assignment**: Python works out **both** right-hand values first (using the old ones), then stores them. So the new dp is \`max(skip, rob)\`, and both numbers move forward one house.
- Starting both at 0 makes the first house come out as \`max(0, 0 + 2) = 2\`, matching dp[1].

| x | prev2 | prev1 |
|---|---|---|
| start | 0 | 0 |
| 2 | 0 | 2 |
| 7 | 2 | 7 |
| 9 | 7 | 11 |
| 3 | 11 | 11 |
| 1 | 11 | 12 |

**O(n) time, O(1) space.** At a million houses, that's a million cheap steps, well under a second. The brute force wouldn't finish at 50. 🏎️ (Shrinking space never changes the time; say both numbers.)

**Follow-up to expect: houses in a circle**, so the first and last are neighbours. Any answer either leaves out the first house or leaves out the last. So run \`rob\` twice and take the better:

\`\`\`python
def rob_circle(nums):
    if len(nums) == 1:
        return nums[0]
    return max(rob(nums[1:]), rob(nums[:-1]))
\`\`\`

\`nums[1:]\` is a **slice**: a copy of part of a list. \`nums[1:]\` is everything except the first; \`nums[:-1]\` is everything except the last.`,words:["variable","tuple assignment","slice"],quiz:{q:"For houses in a circle, why is `max(rob(nums[1:]), rob(nums[:-1]))` correct?",options:["Any valid choice excludes the first house or the last (or both), so one of the two runs covers it","Because circles have no first house","It counts the middle twice"],answer:0,why:"The first and last are neighbours, so they can't both be robbed. Every valid plan fits inside one of the two shortened streets."}},{emoji:"🪙",title:"Coin change: why greedy fails",explain:{what:"Greedy (always take the biggest coin that fits) does not always give the fewest coins.",how:"With coins [1, 3, 4] and amount 6, greedy takes 4, then 1, then 1 (three coins), but 3 + 3 uses two. Greedy locks in a choice and cannot undo it.",why:"Because local best choices can lead to a worse total, we must consider every coin at every step, which is exactly what DP does efficiently."},body:`**Problem:** you have coins of given values (as many of each as you like) and a target **amount**. Return the **fewest coins** that make the amount exactly, or −1 if it's impossible.

**The tempting shortcut: greedy.** A **greedy** approach always takes the choice that looks best **right now**, without looking ahead. Here: *"take the biggest coin that fits, repeat."*

For everyday money that works. Making 60p from 50p, 20p, 10p? Take 50, then 10. Two coins. 👍

But try coins **[1, 3, 4]** and amount **6**:

| | Greedy | Best |
|---|---|---|
| Step 1 | take 4 (biggest that fits), 2 left | take 3, 3 left |
| Step 2 | take 1 (3 and 4 don't fit), 1 left | take 3, 0 left ✅ |
| Step 3 | take 1, 0 left | |
| Coins | **3** (4 + 1 + 1) | **2** (3 + 3) |

Greedy loses! 😮 Grabbing the 4 felt great, but it left 2, which only 1s can make. Greedy **locks in its choice early and can never undo it**.

So we must consider **every** choice of coin at every step. Done naively, that's exponential. DP does it efficiently, by remembering the best way to make each smaller amount.

**Interview gold:** when someone suggests greedy, say *"greedy fails for coins [1, 3, 4] and amount 6: it gives 4 + 1 + 1 instead of 3 + 3."* One concrete counter-example beats a paragraph of arguing. 🎤`,words:["amount","greedy"],quiz:{q:"Coins [1, 5, 6], amount 10. What does greedy give, and what's the best?",options:["Greedy 2 coins, best 2 coins","Greedy 5 coins (6 + 1 + 1 + 1 + 1), best 2 coins (5 + 5)","Greedy 3 coins, best 3 coins"],answer:1,why:"Greedy grabs 6 and is left with 4, which only 1s can make: 5 coins. Two 5s make 10 with just 2 coins."}},{emoji:"🎯",title:"Coin change: the state is the amount",explain:{what:"For coin change the state is the amount, and the coins are the choices at each state.",how:"Choosing one coin c turns 'make a' into 'make a − c', so dp[a] = 1 + the smallest dp[a − c] over coins that fit, with dp[0] = 0 and impossible amounts left at infinity.",why:"The amount is what shrinks, so indexing by amount makes each subproblem a smaller copy of the question. Indexing by coin doesn't describe 'where you are'."},body:`What should a table entry stand for? It's tempting to think "one entry per coin". But look at the question being asked:

> *"What's the fewest coins to make amount a?"*

And notice how it shrinks: once you choose **one** coin c, you're left with a **smaller version of the same question**: *"fewest coins to make amount a − c?"*

The thing that shrinks is the **amount**. So **the amount is the state**. The coins are the **choices** you consider at each state, not the state.

Think of a vending machine that owes you change. 🥤 At every moment, the only thing that matters is **how much it still owes**. Which coins exist is fixed; what changes, and what defines "where you are", is the remaining amount.

**State sentence:**

> **dp[a] is the fewest coins that make amount a, or infinity if it's impossible.**

From that sentence:
- **Base case:** dp[0] = 0 (zero coins make zero).
- **Transition:** the last coin used is some c, leaving a − c. So \`dp[a] = 1 + min(dp[a - c])\` over all coins c with c ≤ a.
- **Order:** a from 1 upward (every a − c is smaller, so already filled).
- **Answer:** dp[amount], or −1 if it's still infinity.

**Infinity**, written \`float("inf")\` in Python, is a value larger than any number. We use it to mean **"impossible"**: if no coin combination makes amount a, dp[a] stays infinity. A handy property: infinity + 1 is still infinity, so impossibility spreads correctly. ♾️`,words:["infinity"],quiz:{q:"Coins [2, 5]. Using the transition, what is dp[7]?",options:["1","2","3"],answer:1,why:"dp[7] = 1 + min(dp[5], dp[2]) = 1 + min(1, 1) = 2: one 5 and one 2."}},{emoji:"🔁",title:"Coin change: brute force and its repeats",explain:{what:"The brute force for coin change attempts every coin as the last one and recurses on the remainder.",how:"fewest(a) returns 0 for a = 0; otherwise it takes the minimum of 1 + fewest(a − c) over coins c that fit, starting from infinity.",why:"It's correct but makes 24 calls for amount 6 and over 2.5 million for amount 30, with only 31 distinct amounts: the repeats DP removes."},body:'Step 1, the brute force: try every coin as the last one, and recurse on what\'s left.\n\n```python\ndef fewest(coins, a):\n    if a == 0:\n        return 0\n    best = float("inf")\n    for c in coins:\n        if c <= a:\n            best = min(best, 1 + fewest(coins, a - c))\n    return best\n\nprint(fewest([1, 3, 4], 6))   # shows: 2\n```\n\nLine by line:\n- Base case: making 0 needs 0 coins.\n- `best = float("inf")` starts at infinity: "no way found yet".\n- For each coin that fits (`c <= a`), one coin plus the fewest for what remains is a candidate. `min` keeps the smallest.\n- If no coin fits, `best` stays infinity: impossible.\n\n**Step 2, the repeats.** `fewest(6)` calls `fewest(5)`, `fewest(3)` and `fewest(2)`. Then `fewest(5)` calls `fewest(4)`, `fewest(2)` and `fewest(1)`. Already `fewest(2)` appears **twice**. Counting everything:\n\n| amount | total calls | distinct amounts |\n|---|---|---|\n| 6 | 24 (with fewest(2) computed 4 times, fewest(0) 9 times) | 7 |\n| 30 | over 2.5 million 😱 | 31 |\n\nMillions of calls for 31 different questions. Classic overlapping subproblems.\n\n**Step 3** (memoisation) works exactly as for house robber: add `@lru_cache` and it\'s O(amount × coins). So let\'s skip ahead to the table, which avoids the recursion limit too. ⏩',words:[],quiz:{q:"What does `fewest([2], 3)` return?",options:["1","infinity (impossible)","0"],answer:1,why:"fewest(3) tries coin 2 → fewest(1), where no coin fits, so it stays infinity; 1 + infinity is still infinity. Amount 3 can't be made from 2s."}},{emoji:"📊",title:"Coin change: the table",explain:{what:"The bottom-up coin change table: dp[0] = 0, every other amount starts at infinity, and each amount checks every coin.",how:"For a = 1..amount and each coin c ≤ a, set dp[a] to dp[a − c] + 1 if that's smaller. At the end, return dp[amount], or −1 if it's still infinity.",why:"Infinity marks impossible amounts and stays infinite when you add 1, so impossibility is handled with no special cases."},body:`\`\`\`python
def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] != INF else -1

print(coin_change([1, 3, 4], 6))   # shows: 2
print(coin_change([2], 3))         # shows: -1
\`\`\`

Line by line:
- \`INF = float("inf")\` gives infinity a short name.
- \`dp = [0] + [INF] * amount\` builds the table: 0 for amount 0, infinity for amounts 1 to amount. (\`+\` joins two lists.)
- Outer loop: each amount from 1 upward.
- Inner loop: each coin. If it fits **and** using it (one coin + the best for what remains) **beats** the current value, keep it. \`<\` means "less than".
- The last line: if dp[amount] is not (\`!=\`) infinity, return it; otherwise return −1, the problem's way of saying "impossible".

**Why does impossibility work automatically?** Unreachable amounts stay infinity, and \`INF + 1\` is still infinity, which is never \`<\` anything finite. So an impossible amount can never "help" a bigger one. With coins \`[2]\`, amount 3 needs amount 1, which is impossible, so the answer is **−1**. ✅

**A trap:** starting the table with 0s instead of infinity. Then every amount looks "makeable with 0 coins", and \`min\` happily picks those fake zeros. Always start unknowns at infinity when you're minimising. 🪤`,words:["!="],quiz:{q:"Why must the table start with infinity (not 0) for amounts 1 and up?",options:["Because 0 is not a number","Because we're taking the minimum, and fake 0s would look like 'zero coins needed'","To use less memory"],answer:1,why:"With min, any starting 0 would always win, giving nonsense answers. Infinity means 'no way found yet', so real values replace it."}},{emoji:"🔍",title:"Worked example: the coin table, cell by cell",explain:{what:"A full fill of the coin change table for coins [1, 3, 4] and amount 6, plus its complexity.",how:"For each amount, compute dp[a − c] + 1 for every coin that fits and keep the smallest. Row 6 picks coin 3 (2 coins) over coin 4 (3 coins).",why:"It proves DP considers greedy's choice and rejects it, and shows where O(amount × coins) comes from: one row per amount, one cell per coin."},body:`Coins \`[1, 3, 4]\`, amount 6. Each column shows "using this coin last": dp[a − c] + 1.

| a | coin 1: dp[a−1] + 1 | coin 3: dp[a−3] + 1 | coin 4: dp[a−4] + 1 | dp[a] |
|---|---|---|---|---|
| 0 | | | | 0 |
| 1 | 0 + 1 = 1 | | | 1 |
| 2 | 1 + 1 = 2 | | | 2 |
| 3 | 2 + 1 = 3 | 0 + 1 = 1 | | 1 |
| 4 | 1 + 1 = 2 | 1 + 1 = 2 | 0 + 1 = 1 | 1 |
| 5 | 1 + 1 = 2 | 2 + 1 = 3 | 1 + 1 = 2 | 2 |
| 6 | 2 + 1 = 3 | 1 + 1 = 2 | 2 + 1 = 3 | 2 |

dp[6] = **2**, via coin 3 from dp[3] (3 + 3). Greedy's 4-first route is the coin-4 column of row 6: 3 coins. The table considered it and rejected it. 🎯

**Complexity:** there are amount + 1 states, and each checks every coin: **O(amount × number of coins)** time, **O(amount)** space for the table.

| amount | coins | steps (about) |
|---|---|---|
| 1,000 | 10 | 10,000 ⚡ |
| 1 million | 10 | 10 million (a few seconds in Python) |
| 1 billion | 10 | the table alone needs a billion entries: won't fit in memory 💥 |

If an interviewer asks about **huge** amounts, say exactly that: the table doesn't fit.

**Variant: "how many ways to make the amount?"** Replace \`min\` with a **sum**, and put the **coin loop outside** the amount loop. Then each combination is counted once, regardless of order (1 + 3 and 3 + 1 count as one way, not two).`,words:[],quiz:{q:"Coins [1, 3, 4]: what is dp[7]?",options:["2","3","1"],answer:0,why:"dp[7] = 1 + min(dp[6], dp[4], dp[3]) = 1 + min(2, 1, 1) = 2, for example 4 + 3."}},{emoji:"📈",title:"Longest increasing subsequence: the idea",explain:{what:"The longest increasing subsequence (LIS) is the longest run of values, picked in their original order, where each is larger than the last.",how:"Use the state 'dp[i] is the LIS length ending exactly at index i'. Then dp[i] = 1 + the largest dp[j] over earlier j with a smaller value (or 1 if none). The answer is the maximum over all dp.",why:"Fixing where the subsequence ends makes extending it easy. Because the best one can end anywhere, the answer is max(dp), not the last entry."},body:`**Problem:** find the length of the **longest increasing subsequence**, or **LIS**.

Two words to unpack:
- A **subsequence** is elements taken from a list **in their original order**, but not necessarily next to each other. \`[2, 5, 7]\` is a subsequence of \`[10, 2, 5, 3, 7]\`: pick the 2, the 5 and the 7, skipping the rest. \`[5, 2]\` is **not** (wrong order).
- **Strictly increasing** means each element is **larger** than the one before (equal doesn't count).

For \`[10, 9, 2, 5, 3, 7, 101, 18]\`, the answer is **4**, for example \`2, 3, 7, 18\` or \`2, 5, 7, 101\`. 📈

Analogy: you're watching a sequence of people walk past and want to pick out the longest group who'd stand in height order, keeping the order they walked by.

**Choosing the state is the clever part.** "The LIS of the first i numbers" is awkward: to extend it, you'd need to know what it **ends** with. So choose a state that makes extending easy:

> **dp[i] is the length of the longest increasing subsequence that ends exactly at index i.**

Now the transition writes itself: a subsequence ending at i is either just \`nums[i]\` on its own (length 1), or it **extends** a subsequence ending at some earlier j whose value is smaller:

\`\`\`text
dp[i] = 1 + max(dp[j])   over all j < i with nums[j] < nums[i]
        (or 1 if there is no such j)
\`\`\`

**And the answer?** The best subsequence could end **anywhere**, so it's the **maximum over all of dp**, not dp[n − 1]. The state sentence told you that. ✍️`,words:["longest increasing subsequence","LIS","subsequence","strictly increasing"],quiz:{q:"Which is a subsequence of [4, 1, 6, 2, 8]?",options:["[1, 2, 8]","[6, 4, 8]","[1, 3, 8]"],answer:0,why:"1, 2 and 8 appear in that order in the list. [6, 4, 8] breaks the original order, and 3 isn't in the list at all."}},{emoji:"🐢",title:"LIS in O(n × n): the table",explain:{what:"The O(n × n) LIS solution: fill dp[i] (the LIS ending at i) by checking every earlier index.",how:"Start every dp[i] at 1; for each earlier j with a smaller value, try dp[j] + 1 and keep the largest. Return the maximum entry.",why:"Each of the n states does up to n checks, so it's O(n²): fine for thousands of numbers, too slow for millions."},body:`\`\`\`python
def lis_quadratic(nums):
    dp = [1] * len(nums)                 # dp[i]: longest increasing subsequence ending at i
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp, default=0)

print(lis_quadratic([10, 9, 2, 5, 3, 7, 101, 18]))   # shows: 4
\`\`\`

Line by line: every dp[i] starts at 1 (the number alone). For each i, check every earlier j; if \`nums[j]\` is smaller, extending its subsequence gives \`dp[j] + 1\`, and we keep the biggest. \`max(dp, default=0)\` returns the largest entry, or 0 for an empty list.

| i | nums[i] | earlier j with nums[j] < nums[i] (dp[j]) | dp[i] |
|---|---|---|---|
| 0 | 10 | none | 1 |
| 1 | 9 | none | 1 |
| 2 | 2 | none | 1 |
| 3 | 5 | j=2 (1) | 2 |
| 4 | 3 | j=2 (1) | 2 |
| 5 | 7 | j=2 (1), j=3 (2), j=4 (2) | 3 |
| 6 | 101 | j=0..5, best is j=5 (3) | 4 |
| 7 | 18 | j=0..5, best is j=5 (3) | 4 |

Max = **4**. ✅

**Why bother with a table?** The plain recursion asks for the same "ending at j" answers again and again: computing it for every index of a sorted list of just 20 numbers makes **1,048,575** calls, for only 20 states.

**Complexity:** n states, each checking up to n earlier entries: **O(n × n)**, also written **O(n²)** ("n squared"). Space O(n).

| n | about n × n ÷ 2 comparisons |
|---|---|
| 1,000 | half a million ⚡ |
| 1 million | 500 billion 🐌 |

Fine for a thousand, hopeless for a million. Next: a cleverer way. 🧠`,words:["O(n²)"],quiz:{q:"For [3, 1, 2], what are dp[0], dp[1], dp[2]?",options:["1, 1, 2","1, 2, 3","1, 1, 1"],answer:0,why:"3 and 1 have no smaller earlier value, so both are 1. For 2, the earlier 1 is smaller, giving dp[1] + 1 = 2. (3 isn't smaller than 2.)"}},{emoji:"🚀",title:"LIS in O(n log n): the tails trick",explain:{what:"The fast LIS keeps tails, where tails[k] is the smallest possible ending of an increasing subsequence of length k + 1.",how:"For each number x, binary-search tails (bisect_left) for the first value ≥ x. If there is none, append x (a longer run); otherwise replace that value with x (a smaller ending). The answer is len(tails).",why:"tails stays sorted, so each step is an O(log n) binary search, giving O(n log n) overall instead of O(n²)."},body:`Keep a list called \`tails\` where:

> **tails[k] is the smallest possible last value of an increasing subsequence of length k + 1 seen so far.**

Why the **smallest** last value? Because a smaller ending leaves **more room** for future numbers to extend it. A run ending in 3 can be extended by 4; a run ending in 5 can't. 📏

A neat fact: \`tails\` is always **sorted** (in order, smallest to biggest). So we can use **binary search** to find where each new number belongs: look at the middle of the remaining range, then throw away the half it can't be in, again and again. That takes about **log n** steps, where **log n** is how many times you can halve n before reaching 1 (about 20 for a million). So one search is **O(log n)**.

\`\`\`python
import bisect

def lis(nums):
    tails = []
    for x in nums:
        i = bisect.bisect_left(tails, x)   # first position with value >= x
        if i == len(tails):
            tails.append(x)                # x extends the longest subsequence
        else:
            tails[i] = x                   # x is a smaller ending for length i + 1
    return len(tails)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]))   # shows: 4
\`\`\`

Line by line:
- **\`bisect\`** is Python's built-in binary-search toolbox. **\`bisect_left(tails, x)\`** returns the first position whose value is greater than or equal to x.
- If that position is past the end, x is bigger than every ending, so it **extends** the longest run: **\`append\`** it (add to the end).
- Otherwise x becomes a better (smaller) ending for that length: **replace**.
- The answer is \`len(tails)\`.

Each number costs one binary search, so the total is **O(n log n)**. For a million numbers: about 20 million steps instead of 500 billion. 🤯`,words:["sorted","binary search","log n","O(log n)","bisect","bisect_left","append","O(n log n)"],quiz:{q:"tails is [2, 5, 9] and the next number is 6. What happens?",options:["6 is appended: [2, 5, 9, 6]","6 replaces 9: [2, 5, 6]","6 replaces 2: [6, 5, 9]"],answer:1,why:"bisect_left finds the first value ≥ 6, which is 9 at position 2. So 6 becomes a smaller ending for length-3 runs."}},{emoji:"⚠️",title:"Worked example: tracing tails (and what it isn't)",explain:{what:"A trace of the tails approach, plus the warning that tails is not itself the subsequence.",how:"Each number either extends tails (append) or improves the ending for some length (replace). On [3, 4, 5, 1], tails ends as [1, 4, 5], which isn't a real subsequence.",why:"Only len(tails) is meaningful. Stating this misconception unprompted shows you understand what each entry represents."},body:`Trace \`[10, 9, 2, 5, 3, 7, 101, 18]\`:

| x | bisect_left position | action | tails after |
|---|---|---|---|
| 10 | 0 (empty) | append | [10] |
| 9 | 0 | replace 10 | [9] |
| 2 | 0 | replace 9 | [2] |
| 5 | 1 | append | [2, 5] |
| 3 | 1 | replace 5 | [2, 3] |
| 7 | 2 | append | [2, 3, 7] |
| 101 | 3 | append | [2, 3, 7, 101] |
| 18 | 3 | replace 101 | [2, 3, 7, 18] |

Length **4**. ✅

Read row "3": we already had a run of length 2 ending in 5 (\`2, 5\`). Now we know a run of length 2 can end in **3** (\`2, 3\`), which is better, because more numbers can follow a 3. So 3 replaces 5.

**Big warning: tails is NOT the subsequence.** 🚨 Run it on \`[3, 4, 5, 1]\`:

| x | tails after |
|---|---|
| 3 | [3] |
| 4 | [3, 4] |
| 5 | [3, 4, 5] |
| 1 | [1, 4, 5] |

\`[1, 4, 5]\` isn't a subsequence at all: in the input, 1 comes **after** 5. Only its **length** (3) means anything. Each entry is the best ending for its own length, and they can come from different runs.

Say this **before** the interviewer asks; it's a well-known misconception, and catching it yourself shows real understanding. 🎤

**Why both versions exist:** the O(n²) one defines dp[i] as the LIS ending at i and checks every earlier j. The O(n log n) one throws away everything except the smallest ending per length, which is all you need to know whether a new number can extend a run.`,words:[],quiz:{q:"Trace tails for [0, 8, 4, 12, 2]. What's the final tails, and the LIS length?",options:["[0, 2, 12], length 3","[0, 4, 12], length 3","[0, 8, 12], length 3"],answer:0,why:"0 → [0]; 8 → [0, 8]; 4 replaces 8 → [0, 4]; 12 → [0, 4, 12]; 2 replaces 4 → [0, 2, 12]. Length 3, and [0, 2, 12] is not a real subsequence (2 comes after 12)."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Coding before the state sentence.** *Why it happens:* the formula feels obvious. *Result:* the transition drifts and off-by-one errors appear (\`nums[i]\` versus \`nums[i - 1]\`). *Fix:* say the sentence first.
2. **Using greedy for coin change.** *Why:* it works for everyday money. *Fix:* test coins \`[1, 3, 4]\` with amount 6.
3. **Indexing coin change by coin.** *Why:* coins are the most visible thing. *Fix:* the **amount** is what shrinks, so it's the state.
4. **Forgetting the impossible case.** *Why:* the examples you tried were all possible. *Result:* starting the table at 0 instead of infinity gives wrong answers. *Fix:* start at infinity, convert to −1 at the end.
5. **Returning dp[n − 1] for LIS.** *Why:* "the last entry" is usually the answer. *Fix:* the best subsequence may end earlier; return \`max(dp)\`.
6. **Presenting tails as the actual LIS.** *Why:* it looks like one. *Fix:* it only gives the length.
7. **Claiming space reduction improves time.** *Why:* "less memory" sounds faster. *Fix:* house robber is O(n) time either way; say both numbers.

The common pattern: **most DP bugs are definition bugs.** Write the sentence, then check every line against it. ✍️`,words:[],quiz:{q:"Your LIS code returns dp[n − 1]. On [1, 2, 3, 0], what goes wrong?",options:["Nothing, it returns 3","It returns 1 (the run ending at 0) instead of 3","It crashes"],answer:1,why:"dp = [1, 2, 3, 1]. The best run (1, 2, 3) ends before the last element, so you need max(dp) = 3, not dp[3] = 1."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Run the procedure out loud.** For house robber, almost word for word:

> *"Brute force: at each house I either rob it or skip it. That recomputes the same answers for the same number of houses, so I'll cache on the number of houses. State: dp[i] is the most money from the first i houses. Transition: max of skipping, dp[i − 1], and robbing, dp[i − 2] plus this house. Base cases dp[0] = 0, dp[1] = the first house. Answer dp[n]."*

Then code it, then: *"Only two previous values are needed, so O(1) space, O(n) time."*

**For coin change:** say why the state is the amount and why greedy fails (\`[1, 3, 4]\`, 6), then *"O(amount × coins) time, O(amount) space."*

**For LIS:** offer the O(n²) version first, then: *"There's an O(n log n) version keeping the smallest tail for each length, with binary search."* And mention that tails isn't the subsequence.

**Follow-ups to expect:**
- *"Houses in a circle?"* → run it twice, without the first and without the last.
- *"Number of ways to make the amount?"* → sum instead of min, coin loop outside.
- *"Recover the actual subsequence?"* → in the O(n²) version, store for each element the index it extended (its "parent"), then follow those back from the best ending.
- *"What if the amount is a billion?"* → the table doesn't fit in memory.

**Test cases to mention:** empty input, a single element, an unreachable amount (−1), and sorted or reverse-sorted input for LIS (answers n and 1). 💪`,words:[],quiz:{q:"For LIS on a list sorted in DEcreasing order, like [9, 7, 4, 1], what's the answer?",options:["4","0","1"],answer:2,why:"No number is larger than an earlier one, so every increasing subsequence has length 1. It's a good edge test to say aloud."}},{emoji:"🏁",title:"Recap: one-dimensional DP",body:`- 🪜 **The procedure:** brute force → find the repeats → add memoisation → tabulate → shrink.
- 🧮 **Complexity** = number of states × work per state. Shrinking space never changes time.
- ✍️ **Say the state sentence first.** It fixes base cases, the transition and where the answer is.
- 🏠 **House robber:** dp[i] = max(dp[i − 1], dp[i − 2] + cash of house i). Two variables → **O(n) time, O(1) space**. Circle: best of two runs.
- 🪙 **Coin change:** the state is the **amount**; dp[a] = 1 + min(dp[a − c]); dp[0] = 0; impossible = infinity → −1. **O(amount × coins)** time, O(amount) space. Greedy fails on \`[1, 3, 4]\`, 6.
- 📈 **LIS, O(n²):** dp[i] = longest increasing subsequence ending at i; answer is **max(dp)**.
- 🚀 **LIS, O(n log n):** tails holds the smallest ending for each length; binary search to replace or append; only **len(tails)** is meaningful.

Next up: the **✅ Check**. You'll explain these ideas in your own words. Go get it! 🎉`,words:[],quiz:{q:"Which pairing is correct?",options:["Coin change state: the coin. LIS answer: dp[n − 1]","Coin change state: the amount. LIS answer: max over dp","House robber space after shrinking: O(n)"],answer:1,why:"The amount is what shrinks in coin change, and the best increasing run can end anywhere, so LIS needs max(dp). House robber shrinks to O(1) space."}}],glossary:[{term:"dynamic programming",meaning:"Solving a problem by solving smaller versions of it once each, storing the answers and reusing them."},{term:"DP",meaning:"Short for dynamic programming."},{term:"one-dimensional",meaning:"Describes a DP whose smaller problems are each identified by a single number, such as how many houses so far."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"list",meaning:"A row of values kept in order, written with square brackets, like [2, 7, 9]."},{term:"index",meaning:"A position number in a list, counting from 0."},{term:"len",meaning:"A Python tool that gives how many items are in a list: len([2, 7, 9]) is 3."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for x in nums:"},{term:"range",meaning:"A Python tool that gives whole numbers from a start up to, but not including, an end: range(1, 4) gives 1, 2, 3."},{term:"max",meaning:`Python's "give me the largest": max(3, 7) is 7.`},{term:"min",meaning:`Python's "give me the smallest": min(3, 7) is 3.`},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"recursion",meaning:"When a function solves a problem by calling itself on a smaller input."},{term:"base case",meaning:"A smallest input answered directly, so recursion stops and tables have somewhere to start."},{term:"subproblem",meaning:'A smaller version of the question, like "the best loot from the first 3 houses".'},{term:"overlapping subproblems",meaning:"When the same subproblem is reached by several routes, so a plain recursion solves it many times."},{term:"state",meaning:"The value that identifies one subproblem, such as the number of houses i or the amount a."},{term:"state sentence",meaning:'A plain-English definition of what one stored value means, such as "dp[a] is the fewest coins that make amount a".'},{term:"transition",meaning:"The formula that computes one state's answer from smaller states' answers."},{term:"cache",meaning:"A store of answers already computed, so they can be reused instead of recomputed."},{term:"memoisation",meaning:"Recursion plus a cache, so each state is computed only once."},{term:"top-down",meaning:"Starting from the big question and working down to smaller ones as needed, as memoisation does."},{term:"tabulation",meaning:"Filling a table from the base cases upward with a loop, in an order where every needed value is ready."},{term:"table",meaning:"In DP, the list holding one answer per state, traditionally called dp."},{term:"bottom-up",meaning:"Starting from the smallest cases and building up to the answer, as tabulation does."},{term:"brute force",meaning:"Solving a problem the straightforward way by trying every possibility, with no shortcuts."},{term:"Big-O",meaning:"A way of describing how work or memory grows as the input grows, ignoring small fixed extras."},{term:"O(n)",meaning:"Work or memory that grows in step with n: double n, double the amount."},{term:"O(1)",meaning:"A fixed amount of work or memory that does not grow with the input."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"space complexity",meaning:"How the memory a program needs grows as the input grows, described with Big-O."},{term:"0-based",meaning:"Counting positions from 0 instead of 1, as Python lists do: the first item is at index 0."},{term:"call tree",meaning:"A drawing of every call a recursive function makes, where each call's children are the calls it makes."},{term:"exponential",meaning:"Growth where each extra unit of input multiplies the work, so it explodes very quickly."},{term:"import",meaning:"The Python word that brings in ready-made code from a toolbox."},{term:"functools",meaning:"A built-in Python toolbox of helpers for working with functions."},{term:"lru_cache",meaning:"A helper from functools that stores a function's results by their inputs and returns them instantly on repeat calls."},{term:"decorator",meaning:"A line starting with @ just above a function, which wraps the function in extra behaviour."},{term:"inner function",meaning:"A function defined inside another function, which can use the outer function's values directly."},{term:"recursion limit",meaning:"The most calls Python lets wait at once, about 1,000 by default. Going past it stops the program with an error."},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few."},{term:"bug",meaning:"A mistake in code that makes a program behave wrongly."},{term:"variable",meaning:"A named box that holds a value, like prev1."},{term:"tuple assignment",meaning:"Setting several variables at once, as in a, b = b, a + b. Python works out the whole right side first, using the old values."},{term:"slice",meaning:"A copy of part of a list: nums[1:] is everything except the first item, nums[:-1] everything except the last."},{term:"amount",meaning:"In coin change, the total value you must make exactly from the coins."},{term:"greedy",meaning:"An approach that always takes the choice that looks best right now, without looking ahead, and never undoes it."},{term:"infinity",meaning:'A value larger than any number, written float("inf") in Python. Used in DP to mean "impossible".'},{term:"!=",meaning:`Python's "is not equal to?" test.`},{term:"longest increasing subsequence",meaning:"The longest set of values you can pick from a list, keeping their original order, where each is larger than the one before."},{term:"LIS",meaning:"Short for longest increasing subsequence."},{term:"subsequence",meaning:"Elements taken from a list in their original order, not necessarily next to each other. [2, 5, 7] is a subsequence of [10, 2, 5, 3, 7]."},{term:"strictly increasing",meaning:"Each value is larger than the one before; equal values do not count."},{term:"O(n²)",meaning:'Said "O of n squared": work that grows like n × n. Double the input and the work goes up four times.'},{term:"sorted",meaning:"Arranged in order, smallest to biggest."},{term:"binary search",meaning:"Finding a position in a sorted list by checking the middle and throwing away the half it can't be in, again and again."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 20 for a million, about 30 for a billion."},{term:"O(log n)",meaning:"Work that grows very slowly, because each step halves what's left. One binary search is O(log n)."},{term:"bisect",meaning:"Python's built-in toolbox for binary search in sorted lists."},{term:"bisect_left",meaning:"A bisect tool: bisect_left(lst, x) returns the first position whose value is greater than or equal to x."},{term:"append",meaning:"Add an item to the end of a list."},{term:"O(n log n)",meaning:"Work of about n × log n steps: a little more than O(n), far less than O(n²)."}]};export{e as default};
