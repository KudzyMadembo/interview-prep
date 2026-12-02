const e={id:"algo-dp",unitId:"dynamic-programming",order:1,title:"Dynamic programming basics",summary:"Dynamic programming (DP) is a way to make a slow recursive solution fast when it keeps solving the same smaller problems again and again: solve each smaller problem once, store the answer, and reuse it. This lesson starts from the plain recursive solution to climbing stairs, draws the call tree to show the repeated work, adds a cache (memoisation), then fills a table bottom-up (tabulation) cell by cell and shrinks it to two variables. It also explains why you should write down what each table entry means before coding.",keyPoints:["Overlapping subproblems: the plain recursion for climbing stairs, ways(n) = ways(n - 1) + ways(n - 2), computes ways(n - 2) inside both branches, and the repetition compounds until the call count grows exponentially (15 calls for n = 5, about 331 million for n = 40).","There are only n + 1 distinct subproblems (ways(0) to ways(n)). Storing each answer the first time means each is computed once, with O(1) work each: O(n) time.","Memoisation is top-down: the recursive code plus a cache (a dict or functools.lru_cache). It is the smallest change from the brute force and only computes states that are actually needed.","Tabulation is bottom-up: fill an array from the base cases upwards in an order where every dependency is already filled. It avoids Python's recursion limit and makes space savings obvious.","Both have the same time complexity because each state is computed once. Climbing stairs needs O(n) space for the table, or O(1) with two variables because each entry depends only on the previous two.",'Write the state sentence before coding ("dp[i] is the number of ways to reach step i"). It fixes the base cases, the transition and where the answer lives (dp[n], the max over dp, dp[target]), and prevents off-by-one errors.',"Climbing stairs has the same structure as Fibonacci. Recognising that a new problem has the same shape as one you know is the core DP skill."],body:"",resources:[{title:"NeetCode roadmap: 1-D Dynamic Programming",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Tech Interview Handbook: Dynamic programming",url:"https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",type:"article",free:!0}],video:{youtubeId:"vYquumk4nWw",title:"What Is Dynamic Programming and How To Use It",channel:"CS Dojo"},check:[{q:"Explain what 'overlapping subproblems' means using climbing stairs, and why caching turns an exponential solution into a linear one.",rubric:["ways(n) = ways(n-1) + ways(n-2), and the naive recursion recomputes ways(n-2) inside both branches, repeating work exponentially.","There are only n distinct subproblems, so storing each result once means each is computed a single time.","After caching, each state costs O(1) work, giving O(n) time and O(n) space, or O(1) space with two variables.","The structure is identical to Fibonacci; recognising that is the DP insight."]},{q:"Compare memoisation and tabulation. When would you choose one over the other in an interview?",rubric:["Memoisation is top-down recursion with a cache; it is the smallest change from the brute force and only computes states actually needed.","Tabulation is bottom-up, filling an array in a chosen order; it avoids recursion depth limits and often makes space optimisation obvious.","Both have the same time complexity because each state is computed once.","Start with memoisation to get correctness fast, then convert to tabulation if the interviewer asks for space savings or recursion is a concern."]},{q:"Why does the lesson insist you write the state definition as a sentence ('dp[i] is ...') before coding? What goes wrong without it?",rubric:["The sentence fixes what each table entry means, which determines the transition and the base cases.","Without it, off-by-one errors appear (is dp[i] about the first i items or the item at index i?) and the transition drifts.","Saying it aloud lets the interviewer follow and correct your reasoning early.","The answer's location (dp[n], max over dp, or dp[target]) follows directly from the definition."]}],bites:[{emoji:"🧠",title:"Don't count it twice",body:`A friend asks you to add up 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1. You count: **eight**. Then they stick another "+ 1" on the end and ask again.

You don't recount from the start. You remember "eight" and say **nine**. Easy. 😎

Remembering an answer you already worked out, instead of working it out again, is the whole idea of **dynamic programming**, usually shortened to **DP**. (The name is old and rather grand; it really just means "solve smaller pieces once, write the answers down, and reuse them".)

Here's the catch: **computers don't remember unless you tell them to.** A program asked the same question twice will happily work it out twice. And if each of those also asks the same smaller questions twice, the waste **multiplies**. A program that looks completely innocent can take millions of steps for an input of 30, and hours for an input of 50. 🐌

DP fixes that by storing each small answer the first time it's computed.

**By the end of this lesson you'll be able to:**
- spot when a program keeps re-solving the same smaller problems,
- add a "memory" to it so each one is solved once,
- rebuild it as a table filled from the bottom up,
- shrink that table down to just two numbers,
- choose between those styles in an interview,
- and say in one sentence what each entry in your table means. 🚀`,words:["dynamic programming","DP"],quiz:{q:"What is the core idea of dynamic programming?",options:["Use a faster computer","Store answers to smaller problems the first time, and reuse them instead of recomputing","Always try every possibility"],answer:1,why:"DP is about not repeating work: compute each smaller answer once, remember it, reuse it. Trying every possibility is the slow approach DP rescues you from."}},{emoji:"🧰",title:"The Python you'll need",explain:{what:"The Python pieces this lesson uses: functions, if, print, lists with indexes, and for loops with range.",how:"A function takes inputs and returns an answer; a list holds values in numbered slots starting at 0; a for loop with range(a, b) visits a, a + 1, ..., b − 1.",why:"Every DP solution here is a function that either calls itself or fills a list slot by slot in a loop, so these pieces are the whole toolkit."},body:'**Code** is a set of instructions for a computer, written in a **programming language**. We use **Python**, which reads almost like English.\n\n- A **function** is a named, reusable recipe, created with **`def`**. It hands back an answer with **`return`**, which also stops it.\n- **`if`** runs the indented lines below only when its test is true. `n <= 1` means "is n less than or equal to 1?".\n- **`print`** shows something on the screen. Anything after `#` is a **comment**: a note for humans that the computer ignores.\n- A **list** is a row of items in order, in square brackets: `[1, 1, 2]`. Each item\'s position is its **index**, counted from 0, and `dp[2]` means "the item at index 2 of the list called dp". `[0] * 6` makes a list of six zeros.\n- A **loop** is code that repeats. A **for loop** runs its indented lines once per item: `for i in range(2, 6):` runs with i = 2, 3, 4, 5. **`range(a, b)`** counts from a up to, but **not including**, b.\n\n```python\ndef double(x):\n    return x * 2\n\ndp = [0] * 4          # dp is [0, 0, 0, 0]\nfor i in range(1, 4):\n    dp[i] = double(i)\nprint(dp)             # shows: [0, 2, 4, 6]\n```\n\nLine by line: `double` is a recipe that returns twice its input. `dp` starts as four zeros. The loop runs with i = 1, 2, 3, and puts `double(i)` into slot i. Slot 0 is never touched, so it stays 0. That "fill a list slot by slot" pattern is exactly what we\'ll do later with DP. 🧱',words:["code","programming language","Python","function","def","return","if","print","comment","list","index","loop","for loop","range"],quiz:{q:"After `dp = [0] * 3` and `dp[2] = 7`, what is dp?",options:["[7, 0, 0]","[0, 0, 7]","[0, 7, 0]"],answer:1,why:"Indexes start at 0, so dp[2] is the third slot. [0, 7, 0] would be dp[1] = 7."}},{emoji:"🪜",title:"The problem: climbing stairs",explain:{what:"Climbing stairs asks how many sequences of 1-steps and 2-steps reach step n.",how:"Look at the last move: it came from step n − 1 (a 1-step) or step n − 2 (a 2-step). Every way is exactly one of these, so ways(n) = ways(n − 1) + ways(n − 2).",why:"Splitting on the last move turns one big counting question into two smaller copies of itself, which is the shape DP feeds on."},body:`You're at the bottom of a staircase with **n** steps. Each move, you climb either **1 step** or **2 steps**. How many different sequences of moves get you to the top?

Let's count small cases by hand:

| n | All the ways | Count |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 1+1, 2 | 2 |
| 3 | 1+1+1, 1+2, 2+1 | 3 |
| 4 | 1+1+1+1, 1+1+2, 1+2+1, 2+1+1, 2+2 | 5 |

Note that 1+2 and 2+1 count as **different**: the order of your moves matters.

Listing every way works for 4 steps. For 40 steps there are **165,580,141** ways. You're not writing those out. 😅 We need a smarter way to **count** without listing.

**The key observation.** Forget the beginning. Think about your **last move** onto step n. It was either:
- a **1-step** from step n − 1, or
- a **2-step** from step n − 2.

Every way to reach the top ends in exactly one of those two kinds, and no way is both. So the ways to reach n are the ways to reach n − 1 **plus** the ways to reach n − 2.

Check it on the table: ways for 4 = ways for 3 + ways for 2 = 3 + 2 = **5**. ✅ And for 3: ways for 2 + ways for 1 = 2 + 1 = **3**. ✅

Thinking about the **last step** is a superpower: it turns a big question into two smaller copies of the same question. 🦸`,words:[],quiz:{q:"Using the last-move idea, how many ways are there to climb 5 steps?",options:["8","7","10"],answer:0,why:"ways(5) = ways(4) + ways(3) = 5 + 3 = 8. Each way ends with a 1-step from step 4 or a 2-step from step 3."}},{emoji:"🐚",title:"The formula, base cases and Fibonacci",explain:{what:"The transition ways(n) = ways(n − 1) + ways(n − 2) plus the base cases ways(0) = 1 and ways(1) = 1 fully define climbing stairs.",how:"The transition builds each answer from the two before it; the base cases give the first two values directly. Together they produce 1, 1, 2, 3, 5, 8, ...",why:"That's the Fibonacci sequence. Recognising that a new problem has the same shape as one you know is the central DP skill."},body:`Written as a formula:

\`\`\`text
ways(n) = ways(n - 1) + ways(n - 2)
\`\`\`

A formula that computes one answer from smaller answers is called a **transition** (or a recurrence). But it can't go on shrinking forever; we need a floor. A **base case** is the smallest version of the problem, answered directly:

- \`ways(0) = 1\`: standing at the bottom, there's exactly **one** way to climb zero steps: do nothing. (It feels odd, but any other value breaks the formula.)
- \`ways(1) = 1\`: one single step.

**Check:** ways(2) = ways(1) + ways(0) = 1 + 1 = **2**, matching 1+1 and 2. ✅ If we'd said ways(0) = 0, we'd get ways(2) = 1, which is wrong. That's why the base case matters.

Now list the answers: 1, 1, 2, 3, 5, 8, 13, 21... Each is the sum of the two before it. 🌻

That's the famous **Fibonacci sequence**, which shows up in sunflower seeds and pine cones. Climbing stairs **is** Fibonacci in disguise.

Why point this out? Because many DP problems are a familiar shape wearing a costume. Recognising *"oh, this is Fibonacci again"* (or another shape you know) is the **core DP skill**. In an interview, saying *"this has the same recurrence as Fibonacci"* instantly tells the interviewer you see the structure. 🎭`,words:["transition","base case","Fibonacci sequence"],quiz:{q:"Why must ways(0) be 1, not 0?",options:["Because 0 is not allowed in Python","So that ways(2) = ways(1) + ways(0) comes out as 2, which matches the real count","It doesn't matter"],answer:1,why:"With ways(0) = 0, ways(2) would be 1, but there are really two ways (1+1 and 2). The base case must make the formula match reality."}},{emoji:"🔁",title:"Step 1: the plain recursion",explain:{what:"The plain recursive solution: ways(n) returns 1 for n ≤ 1, otherwise ways(n − 1) + ways(n − 2).",how:"Each call checks the base case, then calls itself twice on smaller step counts and adds the results.",why:"It's correct and mirrors the reasoning exactly, which makes it the ideal starting point. Its weakness is speed, which DP will fix."},body:`**Recursion** is when a function calls itself on a smaller version of the problem. Our formula is already recursive, so the code writes itself:

\`\`\`python
def ways(n):
    if n <= 1:                 # base cases: ways(0) = ways(1) = 1
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(5))   # shows: 8
\`\`\`

Line by line:
- \`def ways(n):\` creates the function.
- \`if n <= 1: return 1\` is the base case, written **first**: for 0 or 1 steps, there's one way.
- \`return ways(n - 1) + ways(n - 2)\`: otherwise, add the ways ending with a 1-step to the ways ending with a 2-step. These two **recursive calls** each pause this call until they return their answers.

It's correct, and it reads exactly like our reasoning. Lovely. 😍

The problem is **speed**. Try it yourself with ways(35) and you'll be waiting several seconds. Try ways(50) and go make a cup of tea. And another. And another. ☕☕☕

Why? To find out, we need to look at every call this little function makes. A pattern this short and innocent-looking is hiding an enormous amount of repeated work, and seeing it is the first step of every DP solution.

**This first, slow version has a name: brute force.** It means solving a problem the straightforward way, by trying or recomputing everything, with no clever shortcuts. Brute force is a great **starting point** in an interview: it's correct, and it shows you understand the problem. Then you improve it.`,words:["recursion","recursive call","brute force"],quiz:{q:"What does `ways(2)` do?",options:["Returns 1 immediately","Calls ways(1) and ways(0), each returning 1, and returns 2","Calls ways(2) again forever"],answer:1,why:"2 is not ≤ 1, so it calls ways(1) + ways(0) = 1 + 1 = 2. Both of those hit the base case straight away."}},{emoji:"🌳",title:"Where it repeats work",explain:{what:"Overlapping subproblems means the same smaller problem is needed in several places, so a plain recursion solves it again and again.",how:"In ways(n), the call ways(n − 2) is made directly and also inside ways(n − 1); this repeats at every level. Drawing the call tree for ways(5) shows ways(3) twice and ways(2) three times.",why:"Repeated subtrees are pure wasted work, and because they repeat at every level, the waste multiplies. That's exactly what DP removes."},body:`A **call tree** is a drawing of every call a function makes, where each call's children are the calls it makes. Here's every call made by \`ways(5)\`:

\`\`\`text
ways(5)
├── ways(4)
│   ├── ways(3)
│   │   ├── ways(2)
│   │   │   ├── ways(1)
│   │   │   └── ways(0)
│   │   └── ways(1)
│   └── ways(2)          <- repeat
│       ├── ways(1)
│       └── ways(0)
└── ways(3)              <- repeat of the whole ways(3) subtree
    ├── ways(2)          <- repeat
    │   ├── ways(1)
    │   └── ways(0)
    └── ways(1)
\`\`\`

Count them:

| Call | Times made |
|---|---|
| ways(5) | 1 |
| ways(4) | 1 |
| ways(3) | **2** |
| ways(2) | **3** |
| ways(1) | 5 |
| ways(0) | 3 |
| **total** | **15** |

Fifteen calls to compute the number 8! 😩 Look at the right-hand **branch** (one part of the tree, hanging below a call): \`ways(3)\` is a **complete copy** of work already done on the left.

Each smaller question like *"how many ways to reach step 3?"* is a **subproblem**: a smaller version of the original problem. When the **same** subproblem is needed in several places, we have **overlapping subproblems**. Here \`ways(n − 2)\` is needed directly by \`ways(n)\` **and** again inside \`ways(n − 1)\`. And that duplication happens again at **every level**, so the waste compounds.

It's like a classroom where every student independently works out 7 × 8 from scratch, instead of one person writing "56" on the board. 🏫`,words:["call tree","branch","subproblem","overlapping subproblems"],quiz:{q:"In the plain recursion for ways(5), how many times is ways(2) computed?",options:["1","2","3"],answer:2,why:"Once under ways(4) → ways(3), once directly under ways(4), and once under the right-hand ways(3). Three separate times for the same answer."}},{emoji:"📈",title:"How bad does it get?",explain:{what:"The plain recursion's call count grows exponentially (about × 1.6 per extra step), even though only n + 1 distinct questions exist.",how:"Count the calls: 15 for n = 5, about 2.7 million for n = 30, 331 million for n = 40. Meanwhile the distinct questions are just ways(0) to ways(n).",why:"The gap between hundreds of millions of calls and 41 real questions is the waste DP eliminates. DP applies when subproblems overlap and answers build from smaller answers (optimal substructure)."},body:`Count the calls for bigger staircases:

| n | calls made by the plain recursion |
|---|---|
| 5 | 15 |
| 10 | 177 |
| 20 | 21,891 |
| 30 | 2,692,537 |
| 40 | 331,160,281 |

Each extra step multiplies the call count by about **1.6**. Growth where each extra unit **multiplies** the work is called **exponential**. 🤯

At n = 40, Python spends **tens of seconds** answering a question whose answer has nine digits. At n = 100 the call count has **22 digits**; it would never finish in your lifetime.

To describe growth like this without timing anything, programmers use **Big-O**: a label for how work grows as the input n grows, ignoring small fixed extras.

**Now the twist.** How many **different** questions are being asked? Only:

\`\`\`text
ways(0), ways(1), ways(2), ..., ways(n)
\`\`\`

That's just **n + 1** distinct questions. For n = 40, that's 41 questions, asked 331 million times. Everything else is asking the same question again. 🙃

**When does DP apply?** Two conditions:
1. **Overlapping subproblems:** the same subproblems come up repeatedly (we just saw this).
2. **Optimal substructure:** the answer to a problem can be **built** from the answers to its subproblems (ways(n) is built from ways(n − 1) and ways(n − 2)).

When both hold, solve each distinct subproblem once and reuse it. Next step: exactly how.`,words:["exponential","Big-O","optimal substructure"],quiz:{q:"For n = 30, how many DIFFERENT subproblems does climbing stairs have?",options:["2,692,537","31","30 × 30 = 900"],answer:1,why:"Only ways(0) to ways(30): 31 questions. The 2.7 million is how many calls the plain recursion makes by re-asking them."}},{emoji:"📝",title:"Step 2: memoisation (top-down)",explain:{what:"Memoisation (top-down DP) is the recursive solution plus a cache that stores each answer the first time it's computed.",how:"Before computing ways(n), check the memo dictionary; if n is there, return the stored answer. Otherwise compute it recursively, store it in memo[n], and return it.",why:"Each distinct subproblem is now computed only once, so the repeated subtrees vanish. It's the smallest possible change to the brute force."},body:`**The fix:** keep the recursion, but give it a memory. Before computing a subproblem, check whether it's been computed already. After computing it, store it.

We store answers in a **dictionary**: a lookup table of pairs, written with curly brackets. Each **key** (here a step number) is linked to a **value** (its answer). \`memo[3] = 3\` stores "3 → 3"; \`3 in memo\` asks "do we have an answer for 3?".

\`\`\`python
def ways_memo(n, memo=None):
    if memo is None:
        memo = {}
    if n <= 1:
        return 1
    if n in memo:                       # already solved: reuse
        return memo[n]
    memo[n] = ways_memo(n - 1, memo) + ways_memo(n - 2, memo)
    return memo[n]

print(ways_memo(5), ways_memo(40))   # shows: 8 165580141
\`\`\`

Line by line:
- \`memo\` is the dictionary from step number to answer. A store of already-computed answers is called a **cache** (or a **memo**).
- \`memo=None\`: **\`None\`** is Python's word for "nothing". \`if memo is None: memo = {}\` creates a **fresh**, empty dictionary on the first call. (Why not just write \`memo={}\`? Because that default dictionary would be created **once** and secretly shared between separate uses of the function: a classic Python surprise.)
- The base case is unchanged.
- \`if n in memo: return memo[n]\`: **this one line removes every repeated subtree.** 🪄
- Otherwise compute exactly as before, store the result in \`memo[n]\`, and return it.

This style is called **memoisation**: the recursive solution plus a cache. It's also called **top-down** DP, because it starts from the big question (n) and works down to smaller ones as needed.`,words:["dictionary","key","value","cache","memo","None","memoisation","top-down"],quiz:{q:"Which line in `ways_memo` removes the repeated work?",options:["`if n <= 1: return 1`","`if n in memo: return memo[n]`","`print(ways_memo(5))`"],answer:1,why:"Returning a stored answer skips the whole subtree below it. The base-case line was already in the slow version, so it can't be the fix."}},{emoji:"⚡",title:"Why memoisation is fast: O(n)",explain:{what:"Memoisation makes climbing stairs O(n) time: each of the n + 1 states is computed once with a fixed amount of work.",how:"The first time a state is needed it's computed and stored; every later request is a dictionary lookup. Time = states × work per state = (n + 1) × O(1).",why:"This is the general DP cost formula, and it explains the jump from hundreds of millions of calls to about n additions."},body:`With the memo, the call tree for ways(5) **collapses**:

\`\`\`text
ways(5)
├── ways(4)
│   ├── ways(3)
│   │   ├── ways(2)
│   │   │   ├── ways(1)      base case
│   │   │   └── ways(0)      base case
│   │   └── ways(1)          base case
│   └── ways(2)              found in memo: instant
└── ways(3)                  found in memo: instant
\`\`\`

Going down the left side, each step is computed for the first time and stored. Coming back up, each "second" request (ways(2) from ways(4), ways(3) from ways(5)) is a quick dictionary lookup. No repeated subtrees. 🎉

**Count the work.** The thing identifying one subproblem (here, just the step number i) is called its **state**. There are n + 1 states. Each is computed **once**, with **O(1)** work: one addition and one store. ("O(1)" means a fixed amount, however big n is.)

> **Time = number of states × work per state = (n + 1) × O(1) = O(n).**

**O(n)** means the work grows in step with n: double n, double the work. How a program's running time grows is its **time complexity**; how its memory grows is its **space complexity**. Here the memo holds about n answers and the recursion goes about n calls deep, so **space is O(n)** too.

| n | plain recursion calls | memoised work (about) |
|---|---|---|
| 10 | 177 | 10 |
| 30 | 2,692,537 | 30 |
| 40 | 331,160,281 | 40 |

From 331 million to 40. 🤯 That's an exponential solution turned into a **linear** one (work that grows in a straight line with n), by adding three lines.`,words:["state","O(1)","O(n)","time complexity","space complexity","linear"],quiz:{q:"A DP has 1,000 states and each state takes O(1) work. What's the time?",options:["About 1,000 steps: O(n)","About 1,000 × 1,000 steps","Exponential"],answer:0,why:"Time = number of states × work per state = 1,000 × a fixed amount. Each state is computed once, so there's no multiplying blow-up."}},{emoji:"🎁",title:"The shortcut: lru_cache",explain:{what:"lru_cache is Python's built-in memoisation: put @lru_cache(maxsize=None) above a recursive function and it caches every result automatically.",how:"The decorator wraps the function: on each call it checks whether these inputs were seen before; if so it returns the stored answer, otherwise it runs the function and stores the result.",why:"It turns the brute force into O(n) without changing a line of the body, which is ideal under interview time pressure, provided you explain what it does."},body:`Python can add the memo for you:

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=None)
def ways_cached(n):
    if n <= 1:
        return 1
    return ways_cached(n - 1) + ways_cached(n - 2)

print(ways_cached(40))   # shows: 165580141
\`\`\`

Line by line:
- \`from functools import lru_cache\`: **\`import\`** brings in ready-made code from a toolbox. **\`functools\`** is a built-in toolbox of helpers for functions, and **\`lru_cache\`** is one of them.
- \`@lru_cache(maxsize=None)\` is a **decorator**: a line starting with \`@\` placed just above a function, which wraps the function in extra behaviour. Here, the extra behaviour is: *store every result by its inputs, and return it instantly on a repeat call*. \`maxsize=None\` means "no limit on how many answers to keep".
- The function body is **exactly** the brute force. Not a single change. 😮

It's the quickest way to add memoisation in an interview. But don't just slap it on silently: **say what it does**: *"lru_cache stores each result by its argument, so each step count is computed once. That makes it O(n)."*

("LRU" stands for "least recently used": with a size limit, it throws away the answer used longest ago when full. With \`maxsize=None\` nothing is ever thrown away.)

**Hand-made memo or lru_cache?** Same speed, same idea. The hand-made version shows you understand the mechanism; lru_cache is faster to write. Many interviewers are happy with either, as long as you can explain it. 🎤`,words:["import","functools","lru_cache","decorator"],quiz:{q:"What does `@lru_cache(maxsize=None)` add to `ways_cached`?",options:["It makes the recursion go deeper","It stores each result by its input and returns it instantly on repeat calls","It changes the formula"],answer:1,why:"It's automatic memoisation. The formula and base case are untouched; only repeat calls change, becoming instant lookups."}},{emoji:"🧱",title:"The wall: recursion depth",explain:{what:"Memoised recursion still goes about n calls deep, and Python stops at about 1,000 waiting calls (its recursion limit).",how:"The first descent from ways(n) to ways(0) leaves every call paused on the call stack. Past the limit, Python raises RecursionError; lru_cache hits it sooner because its wrapper adds extra entries.",why:"A cache fixes time but not depth, so for large n you need a version without recursion: bottom-up tabulation."},body:`Memoisation fixes **time**. It doesn't fix **depth**.

Every call that's started but not finished waits on the **call stack**: Python's pile of paused calls, like a stack of plates. For ways_memo(n), the first trip down the left side goes n calls deep before anything returns: ways(n) waiting on ways(n − 1) waiting on ways(n − 2)...

Python only allows about **1,000** paused calls at once. That's its **recursion limit**. Go past it and the program stops with an **error** (the computer's way of saying "I can't do that") called **\`RecursionError\`**.

What we saw when we tried it:

| Call | Result |
|---|---|
| ways_memo(900) | fine ✅ |
| ways_memo(1000) | RecursionError 💥 |
| ways_cached(400) | fine ✅ |
| ways_cached(500) | RecursionError 💥 |

The lru_cache version failed even **sooner**, at around n = 500 in our test, because the wrapper adds its own entries to the call stack.

At n = 1,000 the actual work is only about 1,000 additions, which is instant. The problem isn't time at all; it's the pile of plates. 🍽️ And at n = 1 million, recursion is hopeless.

You *can* raise the limit, but that's a patch with its own risks. The proper fix is to get rid of the recursion altogether: build the answers **from the bottom up** in a simple loop, so nothing is ever left waiting. That's the main reason to learn the next style. 👇`,words:["call stack","recursion limit","error","RecursionError"],quiz:{q:"ways_memo(5000) crashes with RecursionError. Why?",options:["It does too many additions","The cache is full","The recursion goes about 5,000 calls deep, past Python's limit of about 1,000"],answer:2,why:"The work is only about 5,000 additions, which is instant. The crash is about how many calls are paused at once, not how much work is done."}},{emoji:"📊",title:"Step 3: tabulation (bottom-up)",explain:{what:"Tabulation (bottom-up DP) fills a list from the base cases upward with a loop, in an order where every needed value is already filled.",how:"Write the state sentence (dp[i] is the ways to reach step i), set dp[0] = dp[1] = 1, then loop i from 2 to n computing dp[i] = dp[i − 1] + dp[i − 2]. Return dp[n].",why:"There's no recursion, so no depth limit, and the order of computation is explicit, which makes space savings easy to spot."},body:`Turn it around. Instead of starting at n and asking for smaller answers, **start at the base cases and build upwards**, so every value you need is already sitting in the list when you need it. Like building a tower: ground floor first, then each floor on top of the ones below. 🏗️

This is **tabulation**, or **bottom-up** DP: a loop that fills a list (called the **table**) from the base cases upward. By tradition the table is named **dp**.

**Before any code, write the state sentence**: a plain-English definition of what one stored value means.

> **dp[i] is the number of ways to reach step i.**

From that sentence, everything follows:
- **Base cases:** dp[0] = 1, dp[1] = 1.
- **Transition:** dp[i] = dp[i − 1] + dp[i − 2].
- **Order:** i from 2 up to n, because each entry needs the two before it.
- **Answer:** dp[n].

\`\`\`python
def ways_table(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    if n >= 1:
        dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

print(ways_table(5))   # shows: 8
\`\`\`

Line by line:
- \`dp = [0] * (n + 1)\` makes one slot per step, 0 to n. (That's n + 1 slots: count them!)
- The two base cases are filled in directly. The \`if n >= 1\` guard avoids asking for a slot that doesn't exist when n is 0 (the list then has only one slot).
- The loop fills each slot from the two before it, in increasing order, so both are always ready.
- The answer is the last slot, exactly as the sentence says.

No recursion, no call stack, no limit. ✅`,words:["tabulation","bottom-up","table","state sentence"],quiz:{q:"Why does the tabulation loop go upward from i = 2?",options:["Because Python loops can't go down","Because each dp[i] needs dp[i − 1] and dp[i − 2], which must already be filled","To save memory"],answer:1,why:"Filling in increasing order guarantees both earlier slots are ready. Going downward would read slots that are still 0."}},{emoji:"🔍",title:"Worked example: filling the table for n = 5",explain:{what:"A cell-by-cell fill of the climbing-stairs table for n = 5.",how:"Start with dp[0] = dp[1] = 1, then each step adds the two cells before it: 2, 3, 5, 8.",why:"It shows each state computed exactly once (4 additions instead of 15 calls) and reveals that each cell only reads the previous two, which leads to the space saving."},body:`Watch the table fill up, cell by cell. Bold marks the cell just filled.

| After step | dp[0] | dp[1] | dp[2] | dp[3] | dp[4] | dp[5] | Computation |
|---|---|---|---|---|---|---|---|
| start | 1 | 1 | 0 | 0 | 0 | 0 | base cases |
| i = 2 | 1 | 1 | **2** | 0 | 0 | 0 | dp[1] + dp[0] = 1 + 1 |
| i = 3 | 1 | 1 | 2 | **3** | 0 | 0 | dp[2] + dp[1] = 2 + 1 |
| i = 4 | 1 | 1 | 2 | 3 | **5** | 0 | dp[3] + dp[2] = 3 + 2 |
| i = 5 | 1 | 1 | 2 | 3 | 5 | **8** | dp[4] + dp[3] = 5 + 3 |

Answer: dp[5] = **8**. ✅

**Four additions**, instead of the fifteen calls of the plain recursion. Each cell is computed exactly once.

| n | plain recursion calls | tabulation additions |
|---|---|---|
| 5 | 15 | 4 |
| 40 | 331,160,281 | 39 |
| 1,000,000 | (never finishes) | 999,999 (well under a second) |

Time **O(n)**, space **O(n)** (the list has n + 1 slots), and no recursion at all, so n = 1 million works fine. 🏎️

Notice something about the computation column: each row only ever looks at the **two cells just to its left**. Everything further back is never read again. That's a hint. 👀`,words:[],quiz:{q:"Extend the table: what is dp[6]?",options:["11","13","14"],answer:1,why:"dp[6] = dp[5] + dp[4] = 8 + 5 = 13. The next Fibonacci number."}},{emoji:"🗜️",title:"Shrinking the table to two numbers",explain:{what:"Because each entry needs only the previous two, two variables can replace the whole table.",how:"Keep prev2 (dp[i − 2]) and prev1 (dp[i − 1]). Each round, the new prev2 is the old prev1 and the new prev1 is their sum; tuple assignment computes both from the old values.",why:"It cuts memory from O(n) to O(1) while time stays O(n). Spotting which cells the transition reads is how you find such savings."},body:`The transition \`dp[i] = dp[i − 1] + dp[i − 2]\` only ever reads the **previous two** values. Once dp[i] is filled, dp[i − 2] is never read again. So why keep the whole list? Keep just the last two values.

\`\`\`python
def ways_two_vars(n):
    prev2, prev1 = 1, 1                 # dp[i-2], dp[i-1], starting at dp[0], dp[1]
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1

print([ways_two_vars(n) for n in range(6)])   # shows: [1, 1, 2, 3, 5, 8]
\`\`\`

Line by line:
- A **variable** is a named box that holds a value. \`prev1\` plays the role of dp[i − 1], \`prev2\` plays dp[i − 2]. Both start at 1 (dp[1] and dp[0]).
- \`for _ in range(2, n + 1):\` repeats for i = 2 to n. The \`_\` means "I don't need the counter's name".
- \`prev2, prev1 = prev1, prev1 + prev2\` moves both forward one step: the old \`prev1\` becomes the new \`prev2\`, and the new \`prev1\` is their sum. This is **tuple assignment**: Python works out **everything on the right first**, then assigns, so both use the **old** values.
- For n = 0 or 1 the loop doesn't run, and \`prev1\` is 1. Correct!
- The last line uses a short way to build a list: compute \`ways_two_vars(n)\` for each n from 0 to 5.

Trace for n = 5:

| i | prev2 | prev1 |
|---|---|---|
| start | 1 | 1 |
| 2 | 1 | 2 |
| 3 | 2 | 3 |
| 4 | 3 | 5 |
| 5 | 5 | 8 |

Time is still **O(n)**; space is now **O(1)**. Shrinking space **never** changes the time; say so explicitly in interviews. 🎯`,words:["variable","tuple assignment"],quiz:{q:"What would go wrong with `prev2 = prev1` then `prev1 = prev1 + prev2` on two separate lines?",options:["Nothing","prev1 would add the NEW prev2 (already overwritten), giving 2 × prev1 instead of the sum","It would crash"],answer:1,why:"After the first line, prev2 already equals prev1, so the second line doubles prev1. Tuple assignment avoids this by computing the right side from the old values first."}},{emoji:"⚖️",title:"Memoisation or tabulation?",explain:{what:"A comparison of the two DP styles: memoisation (recursion plus cache) and tabulation (loop filling a table).",how:"Both compute each state once, so time is equal. Memoisation is the smallest change and skips unreachable states; tabulation avoids the recursion limit and makes space savings visible.",why:"Knowing the trade-off lets you start fast with memoisation and switch to tabulation when the interviewer asks about space or depth."},body:`Both compute each state once, so their time is the **same**. The differences are practical:

| | Memoisation (top-down) | Tabulation (bottom-up) |
|---|---|---|
| How it looks | the brute force recursion plus a cache | a loop filling a list |
| Effort from brute force | tiny: add two lines or a decorator | rethink the order of computation |
| Which states it computes | only those actually reached | every state in the table |
| Recursion limit | yes, deep inputs crash | no recursion |
| Space savings | hard to see | obvious: look at which cells the transition reads |
| Time | each state once | each state once, same Big-O |

**A great interview flow:** 🎤
1. Write the brute force recursion (it shows you understand the problem).
2. Point at the repeated calls: *"ways(n − 2) is computed in both branches."*
3. Add memoisation: correct and fast, in seconds.
4. If the interviewer asks about **space** or **recursion depth**, convert to tabulation, then shrink it.

**When does memoisation actually win?** When many states are **never needed**. Some problems have a huge space of possible states but only a few are reachable from the starting question. Memoisation computes only those; tabulation dutifully fills every slot. 🎯

**When does tabulation win?** Deep inputs (no recursion limit), and when you want to save space (the order of computation is explicit, so you can see what can be thrown away).

Think of it like a recipe book: memoisation is cooking a dish and noting down any sauce you had to make, in case you need it again. Tabulation is prepping every base sauce in order before you start. Same meal, same total effort per sauce. 🍝`,words:[],quiz:{q:'An interviewer says: "Your memoised solution is right, but n can be a million." What should you do?',options:["Switch to tabulation (and shrink it), since memoised recursion would hit the recursion limit","Nothing, memoisation is O(n)","Use plain recursion instead"],answer:0,why:"Memoisation's time is fine, but a million-deep recursion crashes. Tabulation has the same time and no recursion."}},{emoji:"✍️",title:"Why write the state sentence first",explain:{what:"The state sentence is a plain-English definition of one table entry, like 'dp[i] is the number of ways to reach step i'.",how:"Write it before coding; then derive the base cases, the transition and where the answer lives (dp[n], the max over dp, or dp[target]) directly from it.",why:"It prevents the transition from drifting and off-by-one errors (first i items versus the item at index i), and lets the interviewer follow and correct you early."},body:`Every DP solution rests on one definition: **what does one stored value mean?** Write it as a sentence and **say it out loud** before writing any code. It decides three things:

1. **The base cases.** *"dp[i] is the ways to reach step i"* makes dp[0] = 1 (one way to stand still at the bottom) the natural start.
2. **The transition.** The sentence tells you what to combine: the ways to reach i come from i − 1 and i − 2.
3. **Where the answer is.** Here, dp[n]. But in other problems:

| If dp[i] means... | The answer is... |
|---|---|
| "the ways to reach step i" | dp[n] |
| "the best answer that **ends exactly at** i" | the **maximum over all of dp** (the best could end anywhere) |
| "the fewest coins to make amount i" | dp[target], where the target is the amount asked for |

**What goes wrong without it?** The transition "drifts": you write a line that seemed right, then another that assumes a slightly different meaning, and the two quietly disagree. The commonest result is an **off-by-one** error: being one position too far or too short. *Is dp[i] about the first i items, or about the item at index i?* Those differ by exactly one, and mixing them up gives wrong answers with no crash to warn you. 🐛

**The bonus:** saying the sentence aloud lets the **interviewer follow your reasoning**, and correct you early if your definition is off, instead of watching you hunt for a mistake for ten minutes. It's a gift to both of you. 🎁

Next step: a real example of two sentences that differ by one.`,words:["off-by-one"],quiz:{q:'dp[i] means "the best total for a run that ends exactly at position i". Where is the final answer?',options:["dp[0]","Always dp[n]","The maximum over all entries of dp"],answer:2,why:"The best run could end at any position, so you take the maximum over dp. dp[n] is tempting, but it only covers runs ending at the last position."}},{emoji:"🏠",title:"Worked example: house robber and the off-by-one trap",explain:{what:"House robber shows how two valid state sentences lead to different base cases, indexes and answer locations.",how:"With 'dp[i] is the most money from the first i houses': dp[0] = 0, dp[i] = max(dp[i − 1], dp[i − 2] + nums[i − 1]), answer dp[n]. With 'houses 0 to i' everything shifts by one.",why:"Mixing the two silently skips a house or reads past the end of the list. Fixing the sentence first prevents exactly this off-by-one error."},body:`**House robber:** houses in a row hold amounts \`[2, 7, 9, 3, 1]\`. You can't rob two **neighbouring** houses (the alarms are linked 🚨). What's the most you can take?

Two perfectly reasonable state sentences:

| | Sentence A | Sentence B |
|---|---|---|
| dp[i] means | most money from the **first i houses** (houses 0 to i − 1) | most money from **houses 0 to i** |
| base case | dp[0] = 0 (no houses) | dp[0] = nums[0] |
| transition reads | \`nums[i - 1]\` (the i-th house) | \`nums[i]\` |
| answer | dp[n] | dp[n − 1] |

Both are correct. Let's fill **Sentence A**. For each new house, either **skip** it (keep dp[i − 1]) or **rob** it (its money + dp[i − 2], since the neighbour is off-limits). Take the bigger, using **\`max\`**, Python's "give me the largest of these":

\`\`\`text
dp[i] = max(dp[i - 1], dp[i - 2] + nums[i - 1])
\`\`\`

| i | house robbed? | dp[i − 1] | dp[i − 2] + nums[i − 1] | dp[i] |
|---|---|---|---|---|
| 0 | (no houses) | | | 0 |
| 1 | house 0 (2) | 0 | 0 + 2 | 2 |
| 2 | house 1 (7) | 2 | 0 + 7 | 7 |
| 3 | house 2 (9) | 7 | 2 + 9 | 11 |
| 4 | house 3 (3) | 11 | 7 + 3 | 11 |
| 5 | house 4 (1) | 11 | 11 + 1 | 12 |

Answer: dp[5] = **12** (houses 0, 2 and 4: 2 + 9 + 1). 💰

**Now mix the sentences**: use dp[0] = 0 from A, but \`nums[i]\` from B. Row 1 would read \`nums[1]\` = 7, silently **skipping house 0**, and the last row would read \`nums[5]\`, **past the end of the list**, which crashes. One sentence, written down, and every line can be checked against it. ✅`,words:["max"],quiz:{q:"Using Sentence A, what would dp[2] be for houses [5, 1]?",options:["5","6","1"],answer:0,why:"dp[1] = 5 (rob house 0). dp[2] = max(dp[1], dp[0] + nums[1]) = max(5, 0 + 1) = 5. You can't rob both neighbours."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Not spotting the repeat.** *Why it happens:* the recursion works on n = 5, so it looks finished. *Fix:* draw two levels of the call tree. If any call appears twice, it needs a cache.
2. **Using \`memo={}\` as a default.** *Why:* it looks natural. *Result:* the dictionary is created once and **shared** by every later use of the function. *Fix:* \`memo=None\` and create it inside, or use lru_cache.
3. **Memoising and still hitting the recursion limit.** *Why:* "it's fast now" feels like "it's fixed". *Fix:* a cache fixes time, not depth. For large n, tabulate.
4. **Wrong base cases.** *Why:* ways(0) = 0 "feels" right. *Result:* every answer is off. *Fix:* check the sentence against the smallest inputs by hand: ways(2) must be 2.
5. **Filling the table in the wrong order.** *Why:* order seems unimportant. *Fix:* each cell must only read cells that are already filled. Here, increasing i.
6. **Indexing past the list.** *Why:* making \`dp = [0] * n\` and then looping to n. *Result:* a crash on the last slot. *Fix:* size the table from the sentence: steps 0 to n need **n + 1** slots.
7. **Thinking space reduction changes time.** *Why:* "less stuff" sounds faster. *Fix:* say *"still O(n) time, now O(1) space."*
8. **Silently using lru_cache.** *Why:* it's one line. *Fix:* always explain what it does and what it does to the complexity. 🎤`,words:[],quiz:{q:"Your table is `dp = [0] * n` and your loop goes up to dp[n]. What happens?",options:["It works fine","It crashes: the list has slots 0 to n − 1, so dp[n] doesn't exist","dp[n] is automatically 0"],answer:1,why:"A list of n slots has indexes 0 to n − 1. Steps 0 to n need n + 1 slots, as the state sentence tells you."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**When to think DP:** the question asks for *"the number of ways"*, *"the minimum cost"*, *"the maximum total"* or *"is it possible?"*, and choices at each step lead to **smaller versions of the same question**.

**What to say, in order:**
1. *"Let me start with the recursion. The last move is either 1 or 2 steps, so ways(n) = ways(n − 1) + ways(n − 2)."*
2. *"This recomputes ways(n − 2) in both branches, so it's exponential. There are only n + 1 distinct states, so adding a cache makes it O(n)."* ← **this is the sentence the interviewer is waiting for.** 🎯
3. State the sentence (*"dp[i] is the number of ways to reach step i"*), the transition, the base cases and where the answer is.
4. Give the complexity as **number of states × work per state**: n states × O(1) = O(n) time, O(n) space. Offer the two-variable version for O(1) space.

**Follow-ups to expect:**
- *"Memo or table?"* → memo first because it's quickest to write; table to avoid recursion depth and save space.
- *"What if you can climb 1, 2 or 3 steps?"* → add dp[i − 3]; still O(n). Base cases dp[0] = 1, dp[1] = 1, dp[2] = 2, giving 1, 1, 2, 4, 7, 13.
- *"What's the space now?"* → O(1) with three variables.
- *"How is this like Fibonacci?"* → same recurrence.

**Test cases to say out loud:** n = 0 (1 way), n = 1 (1), n = 2 (2), and a large n (to show you've thought about the recursion limit). 💪`,words:[],quiz:{q:"Steps can be 1, 2 or 3 at a time, with dp[0] = 1, dp[1] = 1, dp[2] = 2. What is dp[4]?",options:["7","6","5"],answer:0,why:"dp[3] = dp[2] + dp[1] + dp[0] = 2 + 1 + 1 = 4, then dp[4] = dp[3] + dp[2] + dp[1] = 4 + 2 + 1 = 7."}},{emoji:"🏁",title:"Recap: dynamic programming basics",body:`- 🧠 **DP** applies when a recursion solves the **same subproblems repeatedly** (overlapping subproblems) and answers **build from smaller answers** (optimal substructure).
- 🪜 **Climbing stairs:** ways(n) = ways(n − 1) + ways(n − 2), with ways(0) = ways(1) = 1. The **Fibonacci** shape.
- 🌳 The plain recursion recomputes ways(n − 2) in both branches: **15 calls for n = 5, 331 million for n = 40**. Exponential.
- 🔢 Only **n + 1 distinct states** exist. Computing each once with O(1) work gives **O(n) time**.
- 📝 **Memoisation (top-down):** the recursion plus a cache (a dictionary or lru_cache). Smallest change, only computes states actually needed, but limited by **recursion depth** (about 1,000).
- 📊 **Tabulation (bottom-up):** fill dp from the base cases upward. No recursion, and space savings become visible.
- 🗜️ Each entry reads only the previous two → **two variables**: O(1) space, same O(n) time.
- ✍️ **Write the state sentence first**: it fixes the base cases, the transition and where the answer is (dp[n], the max over dp, dp[target]), and prevents off-by-one errors.

Next up: the **✅ Check**. Explain these in your own words, and remember the sentence the interviewer is waiting for. 🎉`,words:[],quiz:{q:"Which statement is TRUE?",options:["Memoisation is faster than tabulation in Big-O terms","Both compute each state once, so they have the same time complexity","Tabulation can't be shrunk to O(1) space"],answer:1,why:"Each style computes every needed state exactly once, so the Big-O time matches. They differ in recursion depth and how easy space savings are."}}],glossary:[{term:"dynamic programming",meaning:"Solving a problem by breaking it into smaller subproblems, solving each once, storing the answers and reusing them."},{term:"DP",meaning:"Short for dynamic programming."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets, like ways(5)."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"list",meaning:"A row of values kept in order, written with square brackets, like [1, 1, 2]."},{term:"index",meaning:"A position number in a list, counting from 0. dp[2] is the value at index 2."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for i in range(2, 6):"},{term:"range",meaning:"A Python tool that gives whole numbers from a start up to, but not including, an end: range(2, 5) gives 2, 3, 4."},{term:"transition",meaning:"The formula that computes one answer from smaller answers, such as dp[i] = dp[i − 1] + dp[i − 2]. Also called a recurrence."},{term:"base case",meaning:"The smallest version of a problem, answered directly, so the calculation has somewhere to start (or a recursion has somewhere to stop)."},{term:"Fibonacci sequence",meaning:"The numbers 1, 1, 2, 3, 5, 8, 13, ..., where each is the sum of the two before it."},{term:"recursion",meaning:"When a function solves a problem by calling itself on a smaller version of it."},{term:"recursive call",meaning:"A function calling itself. The caller pauses until that call returns."},{term:"brute force",meaning:"Solving a problem the straightforward way, by trying or recomputing everything, with no clever shortcuts."},{term:"call tree",meaning:"A drawing of every call a recursive function makes, where each call's children are the calls it makes."},{term:"branch",meaning:"One part of a tree drawing: a call together with everything hanging below it."},{term:"subproblem",meaning:'A smaller version of the original problem, such as "how many ways to reach step 3?" inside "how many ways to reach step 5?".'},{term:"overlapping subproblems",meaning:"When the same subproblem is needed in several places, so a plain recursion solves it several times."},{term:"exponential",meaning:"Growth where each extra unit of input multiplies the work, so it explodes quickly."},{term:"Big-O",meaning:"A way of describing how work or memory grows as the input grows, ignoring small fixed extras, written like O(n)."},{term:"optimal substructure",meaning:"When the answer to a problem can be built from the answers to its subproblems. Together with overlap, it makes DP work."},{term:"dictionary",meaning:"A Python lookup table of pairs, written with curly brackets: each key is linked to a value."},{term:"key",meaning:"The label you look things up by in a dictionary, such as a step number."},{term:"value",meaning:"The information a dictionary stores next to a key, such as the answer for that step."},{term:"cache",meaning:"A store of answers already computed, so they can be reused instead of recomputed."},{term:"memo",meaning:"Another name for the cache used in memoisation: here, a dictionary from step number to answer."},{term:"None",meaning:`Python's word for "nothing" or "no value yet".`},{term:"memoisation",meaning:"Top-down DP: the recursive solution plus a cache that stores each answer the first time it is computed."},{term:"top-down",meaning:"Starting from the big question and working down to smaller ones as they are needed, as memoisation does."},{term:"state",meaning:"The information that identifies one subproblem; for climbing stairs, just the step number i."},{term:"O(1)",meaning:"A fixed amount of work or memory that does not grow with the input."},{term:"O(n)",meaning:"Work or memory that grows in step with n: double n, double the amount."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"space complexity",meaning:"How the memory a program needs grows as the input grows, described with Big-O."},{term:"linear",meaning:"Growing in a straight line with the input: another way of saying O(n)."},{term:"import",meaning:"The Python word that brings in ready-made code from a toolbox."},{term:"functools",meaning:"A built-in Python toolbox of helpers for working with functions."},{term:"lru_cache",meaning:"A helper from functools that automatically stores a function's results by their inputs and returns them instantly on repeat calls."},{term:"decorator",meaning:"A line starting with @ placed just above a function, which wraps the function in extra behaviour."},{term:"call stack",meaning:"Python's pile of function calls that have started but not finished, like a stack of plates."},{term:"recursion limit",meaning:"The most calls Python lets wait on the call stack at once: about 1,000 by default."},{term:"error",meaning:"A message the computer gives when an instruction cannot be carried out. The program stops unless the error is handled."},{term:"RecursionError",meaning:"The error Python raises when the recursion limit is exceeded."},{term:"tabulation",meaning:"Bottom-up DP: a loop fills a table from the base cases upward, in an order where every needed value is already there."},{term:"bottom-up",meaning:"Starting from the smallest cases and building upwards to the answer, as tabulation does."},{term:"table",meaning:"In DP, the list that stores one answer per state, traditionally called dp."},{term:"state sentence",meaning:'A plain-English definition of what one stored value means, such as "dp[i] is the number of ways to reach step i".'},{term:"variable",meaning:"A named box that holds a value, like prev1."},{term:"tuple assignment",meaning:"Setting several variables at once, as in a, b = b, a + b. Python works out the whole right side first, using the old values."},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few."},{term:"max",meaning:`Python's "give me the largest": max(3, 7) is 7.`}]};export{e as default};
