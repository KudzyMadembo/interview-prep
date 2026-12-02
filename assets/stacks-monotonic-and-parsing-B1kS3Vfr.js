const e={id:"stacks-monotonic-and-parsing",unitId:"stacks-queues",order:2,title:"Monotonic stacks and expression parsing",summary:"Beyond bracket matching, stacks solve two big families of interview questions: 'next greater or smaller element' questions with a monotonic stack, and evaluating or simplifying expressions where the top of the stack is the thing the next step acts on. Both run in O(n) because every element is pushed once and popped at most once. This lesson traces both by hand and names the details that break solutions: storing values instead of indices, operand order, and Python's floor division.",keyPoints:["Monotonic stack: keep indices whose values never increase from bottom to top; when a larger value arrives, pop and resolve each smaller index.","An index still on the stack is waiting for its answer; the first larger value to arrive is its answer, because anything larger earlier would already have popped it.","O(n) despite the nested while: each index is pushed once and popped at most once, so total pops are at most n (an amortised argument).","Store indices, not values: indices give distances and let you look values up; values alone cannot tell you positions.","Cue words: next greater, previous smaller, days until warmer, stock span, largest rectangle in a histogram.","Reverse Polish evaluation: push numbers; on an operator, the first pop is the right operand and the second pop the left.","Truncate division toward zero with int(left / right); Python's // rounds down, which differs for negative results.","Min stack: store (value, minimum so far) pairs so push, pop, top and get_min are all O(1)."],body:"",resources:[{title:"NeetCode: Daily Temperatures",url:"https://neetcode.io/problems/daily-temperatures",type:"practice",free:!0},{title:"Real Python: How to implement a Python stack",url:"https://realpython.com/how-to-implement-python-stack/",type:"article",free:!0},{title:"GeeksforGeeks: Introduction to monotonic stack",url:"https://www.geeksforgeeks.org/introduction-to-monotonic-stack-2/",type:"article",free:!0},{title:"Tech Interview Handbook: Stack cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/stack/",type:"article",free:!0}],video:{youtubeId:"cTBiBSnjO3c",title:"Daily Temperatures - Monotonic Stack - Leetcode 739 - Python",channel:"NeetCode"},check:[{q:"Walk through the monotonic stack on temperatures [73, 74, 71, 76] aloud, saying what is on the stack after each step and what gets resolved.",rubric:["Push index 0 (73). 74 arrives: pop 0 and resolve it to distance 1, then push 1","71 arrives: smaller than 74 so just push 2; stack is [1, 2] with decreasing values","76 arrives: pop 2 (distance 1) and pop 1 (distance 2), then push 3","Index 3 is never resolved so its answer is 0; result [1, 2, 1, 0]"]},{q:"Explain why the monotonic stack algorithm is O(n) despite the while loop, and why you store indices rather than values.",rubric:["Each index is pushed exactly once and popped at most once, so total pops across the run are at most n","Nested loops are not automatically quadratic; the amortised argument is what the interviewer wants to hear","Indices let you compute distances and look up values; values alone cannot recover positions","Most problems in the family ask about distances or positions"]},{q:"Evaluating Reverse Polish notation with a stack, what two details commonly break solutions and why?",rubric:["Operand order: when you pop for a binary operator, the first pop is the right operand and the second is the left","Subtraction and division are not commutative so swapping operands gives wrong answers","Integer division must truncate toward zero, which Python's // does not do for negatives","The stack holds partial results and the top is what the next operator consumes"]}],bites:[{emoji:"🌡️",title:"The weather diary puzzle",body:`You keep a weather diary. For each day, you want to know: **how many days did I have to wait until a warmer one?** ☀️

The obvious method: take each day, then read forward through the diary until you find a warmer day. Simple! But imagine a cold snap where it gets colder every day for weeks. Day 1 reads almost to the end of the diary. Day 2 reads almost to the end. Day 3... The total work explodes. 🥶

There's a far cleverer way. Keep a short **waiting list** of days that haven't seen a warmer day yet. Each time a new day arrives, let it **settle** all the waiting days that it beats. Those days are done; cross them off. The new day joins the waiting list.

That waiting list is a **stack**, and because it's kept in a particular order, it's called a **monotonic stack**. It answers a whole family of **interview** questions (problems an engineer asks you to solve out loud when you apply for a programming job): *next greater element*, *days until warmer*, *stock span*, *largest rectangle in a histogram*.

A second family uses a stack to **work out or tidy up expressions**: calculating \`5 1 2 + 4 * + 3 -\`, simplifying a folder path like \`/a/./b/../c\`, or deleting neighbouring duplicate letters.

In both families, the stack holds **unfinished work**, and the top is what the next step acts on.

**By the end you'll be able to:**
- trace a monotonic stack by hand,
- explain why it's fast even with a loop inside a loop,
- say why it stores positions rather than values,
- calculate "Reverse Polish" expressions without the two classic mistakes,
- and build a stack that knows its minimum instantly. 🚀`,words:["interview"],quiz:{q:"In the waiting-list idea, what happens to a waiting day when a warmer day arrives?",options:["Nothing, it keeps waiting","It's settled: the new day is its answer, and it leaves the waiting list","It moves to the end of the diary"],answer:1,why:"The warmer day ends that day's wait. It's crossed off (popped), and its waiting time is recorded. Days the new one doesn't beat stay on the list."}},{emoji:"🥞",title:"Stack refresher in Python",explain:{what:"A stack adds (push) and removes (pop) only at the top, so the last item in is the first out. A Python list works as one with its end as the top.",how:"append pushes, [-1] peeks, pop() pops, and if stack: checks it isn't empty. Each touches only the last slot.",why:"Both families in this lesson keep unfinished work on a stack and act on the top, so these four moves are the building blocks of everything that follows."},body:`**Code** is instructions written in a **programming language**; we use **Python**, which reads almost like English.

A **list** is an ordered row of items in square brackets. Each item has an **index**, its position number, counting from 0: in \`[73, 74, 71]\`, index 2 holds 71.

A **stack** is a collection where you add and remove only at one end, the **top**. The last item added is the first removed: **LIFO**, *last in, first out*. Like a pile of plates. 🥞

A Python list is a stack if you treat its **end** as the top:

\`\`\`python
stack = []
stack.append(3)      # push 3
stack.append(8)      # push 8
print(stack[-1])     # peek: shows 8
print(stack.pop())   # pop: shows 8
if stack:
    print("not empty", stack)   # shows: not empty [3]
\`\`\`

- \`stack = []\` stores an empty list in a **variable**: a name that holds a value.
- **push**: \`stack.append(x)\` puts x on top.
- **peek**: \`stack[-1]\` looks at the top without removing it (index -1 means "the last item").
- **pop**: \`stack.pop()\` removes and returns the top.
- \`if stack:\` runs the indented line only if the stack has something in it (\`if\` means "only when this is true").
- \`print\` shows something on screen; text after \`#\` is a **comment**, a note for humans.

All of these are fast because they only touch the last slot. But popping or peeking an **empty** stack is impossible: Python stops with an **error**. So always check emptiness first. 🛡️`,words:["code","programming language","Python","list","index","stack","top","LIFO","variable","push","peek","pop","if","print","comment","error"],quiz:{q:"Push 4, push 9, pop, push 1. What does peek show?",options:["1","9","4"],answer:0,why:"After popping 9 the stack is [4]; pushing 1 makes it [4, 1]. The top is the most recent item, 1."}},{emoji:"📈",title:"Big-O and the slow way",explain:{what:"Big-O labels how work grows with n. Reading forward from every day to find a warmer one is O(n²) in the worst case.",how:"With steadily falling temperatures, day 0 reads n − 1 days, day 1 reads n − 2, and so on: n × (n − 1) ÷ 2 comparisons in total.",why:"At a million days the slow way takes hours. Seeing where the waste comes from (rereading the same days) motivates the stack trick."},body:`Programmers measure speed by asking: **when the input grows, how does the work grow?** That's written in **Big-O**, with **n** meaning *"how many items in the input"*:
- **O(1)**: a fixed number of steps, whatever n is.
- **O(n)**: about n steps. Double the input, double the work.
- **O(n²)**: about n × n steps. Double the input, four times the work.

**The problem: daily temperatures.** Given a list of temperatures, return a list saying, for each day, how many days you wait for a warmer one (0 if none comes).

**The slow way:** for each day, read forward until a warmer day appears. Worst case: steadily falling temperatures, where no warmer day ever comes, so every day reads to the very end. Count it for 5 falling days:

| day | days it reads forward |
|---|---|
| 0 | 4 |
| 1 | 3 |
| 2 | 2 |
| 3 | 1 |
| 4 | 0 |
| **total** | **10** |

That's 4 + 3 + 2 + 1 + 0 = 10, which is n × (n − 1) ÷ 2 = 5 × 4 ÷ 2. ✅ It grows like n × n, so it's **O(n²)**.

| days n | slow way, about n × n ÷ 2 | stack way, at most 2 × n |
|---|---|---|
| 1,000 | about 500,000 | 2,000 |
| 1 million | about 500 billion (many hours) | 2 million (instant) |
| 1 billion | effectively forever | 2 billion (a few minutes) |

That right-hand column is what the monotonic stack achieves. Let's see how. 🔍`,words:["Big-O","n","O(1)","O(n)","O(n²)"],quiz:{q:"With 6 steadily falling temperatures, how many comparisons does the slow way make?",options:["6","36","15"],answer:2,why:"5 + 4 + 3 + 2 + 1 + 0 = 15, which is 6 × 5 ÷ 2. Each day reads every later day because none is warmer."}},{emoji:"💡",title:"The idea: a waiting list of days",explain:{what:"The monotonic stack idea: keep indexes of days still waiting for a warmer day; each new day pops and resolves every cooler waiting day, then waits itself.",how:"While the top day is cooler than today, pop it and record today's index minus its index. Then push today. The remaining stack never increases from bottom to top.",why:"A day still on the stack has seen nothing warmer since, so the first warmer arrival really is its answer, and each day is handled once instead of rereading the diary."},body:`Walk through the days **once**. Keep a stack of the **indexes of days still waiting** for a warmer day. When a new day arrives:

1. **While** the stack isn't empty and the new day is **warmer than the day on top**: pop that day. Today is its answer, and its wait is *today's index − its index*. We say we **resolve** it: fill in its final answer.
2. **Push** today, since it's now waiting too.

**Why is today the *first* warmer day for the day on top?** Because that day was pushed earlier and is **still on the stack**. If any day since then had been warmer, it would have popped it already. Nobody did, so today is the first. 🎯

**What does the stack look like?** Every time a warmer day arrives, it pops everything cooler. So the days left on the stack get cooler (or stay equal) from bottom to top:

\`\`\`text
bottom → top
  [ 76°, 74°, 71°, 70° ]     never increasing ⬇
a 75° day arrives: pops 70, 71, 74 (all cooler), stops at 76
  [ 76°, 75° ]               still never increasing ⬇
\`\`\`

The values **never increase from bottom to top**. **Monotonic** means *only ever moving in one direction*; this is a **monotonic decreasing stack**. Here's the beautiful part: you don't have to enforce that order separately. It **falls out** of the popping rule automatically. ✨

Analogy: a line of people waiting for someone taller to arrive. When a tall person walks in, everyone shorter gets their answer and leaves. Whoever's left is always taller than the people behind them.`,words:["resolve","monotonic","monotonic decreasing stack"],quiz:{q:"The stack (bottom to top) holds days at 80°, 77°, 72°. A 78° day arrives. Which days get resolved?",options:["Only 72°","All three","72° and 77°"],answer:2,why:"78 beats 72 (pop) and 77 (pop), but not 80, so the popping stops there. Then 78 is pushed: [80, 78], still never increasing."}},{emoji:"🐍",title:"Daily temperatures: the code",explain:{what:"Python code for daily temperatures using a monotonic stack of indexes.",how:"For each day, a while loop pops every waiting index whose temperature is lower and records the distance; then today's index is pushed. Unresolved days keep their starting 0.",why:"Starting answers at 0 handles days with no warmer day for free, and checking 'stack and ...' prevents peeking at an empty stack."},body:"```python\ndef daily_temperatures(temps):\n    answer = [0] * len(temps)\n    stack = []\n    for i, t in enumerate(temps):\n        while stack and temps[stack[-1]] < t:\n            j = stack.pop()\n            answer[j] = i - j\n        stack.append(i)\n    return answer\n\nprint(daily_temperatures([73, 74, 71, 76]))   # shows: [1, 2, 1, 0]\n```\n\nLine by line:\n\n- `def daily_temperatures(temps):` creates a **function**: a named, reusable recipe that takes the list `temps`.\n- `answer = [0] * len(temps)` makes a list of zeros, one per day (`len` counts the items). Days that never find a warmer day are simply never updated, so they keep **0**. No special handling needed! 🎁\n- `stack = []` will hold **indexes** of waiting days.\n- `for i, t in enumerate(temps):` is a **for loop** (a **loop** is code that repeats instructions): it repeats the indented lines once per day. `enumerate` hands over each day's index `i` **and** temperature `t` together.\n- `while stack and temps[stack[-1]] < t:` is a **while loop**: it repeats as long as its condition is true. `and` means both parts must be true: there **is** a waiting day, **and** it's cooler (`<` means \"is less than\") than today. `stack[-1]` is the index on top; `temps[stack[-1]]` is that day's temperature. Checking `stack` first means we never peek at an empty stack.\n- `j = stack.pop()` removes the waiting day. `answer[j] = i - j` records how many days it waited.\n- `stack.append(i)` puts today on the waiting list.\n- `return answer` hands back the finished list.\n\nNotice the stack stores `i`, an index, never `t`, the temperature. That's deliberate, and we'll see why shortly. 📍",words:["def","function","len","loop","for loop","enumerate","while loop","and","<","return"],quiz:{q:"Why does `answer` start as a list of zeros?",options:["To make the code faster","Days that never find a warmer day are never updated, so they correctly keep 0","Because Python lists must start with zeros"],answer:1,why:"0 is the required answer for 'no warmer day'. Those days just stay on the stack until the end and are never written, so the default does the job."}},{emoji:"🧭",title:"Trace: [73, 74, 71, 76] out loud",explain:{what:"A full hand trace of daily_temperatures on [73, 74, 71, 76], with what's on the stack and what gets resolved at each step.",how:"For each new day, pop and resolve every cooler index on top (recording today's index minus its index), then push today. Whatever is left at the end keeps 0.",why:"This is exactly the walkthrough interviewers ask for, and it shows the stack staying decreasing and the work staying under 2 × n operations."},body:`\`\`\`text
index: 0   1   2   3
temp:  73  74  71  76
\`\`\`

| i (temp) | while loop | stack after (index: temp) | answer after |
|---|---|---|---|
| 0 (73) | stack empty, nothing to pop | [0:73] | [0, 0, 0, 0] |
| 1 (74) | top is 0 (73), 73 < 74: **pop 0**, answer[0] = 1 − 0 = **1**; stack empty, stop | [1:74] | [1, 0, 0, 0] |
| 2 (71) | top is 1 (74), 74 is not < 71: stop | [1:74, 2:71] (decreasing ⬇) | [1, 0, 0, 0] |
| 3 (76) | top is 2 (71), 71 < 76: **pop 2**, answer[2] = 3 − 2 = **1**; top is 1 (74), 74 < 76: **pop 1**, answer[1] = 3 − 1 = **2**; empty, stop | [3:76] | [1, 2, 1, 0] |
| end | index 3 is never popped, so it keeps 0 | | **[1, 2, 1, 0]** |

Saying it aloud, the way an interviewer wants to hear it:

> *"Push index 0, which is 73. 74 arrives: it's warmer, so pop 0 and resolve it to distance 1, then push 1. 71 arrives: it's smaller than 74, so just push 2; the stack is [1, 2] with decreasing values. 76 arrives: pop 2, distance 1, and pop 1, distance 2, then push 3. Index 3 is never resolved, so its answer stays 0. Result: [1, 2, 1, 0]."* 🎤

Count the operations: **4 pushes and 3 pops**. Never more than 2 × n = 8. ✅

Notice that day 1 (74°) had to wait through day 2 (71°) before 76° came along. The stack remembered it patiently underneath day 2, which is exactly what a waiting list should do.`,words:[],quiz:{q:"Trace `daily_temperatures([70, 60, 80])`. What's the result?",options:["[2, 1, 0]","[1, 1, 0]","[2, 2, 0]"],answer:0,why:"Push 0 (70). 60 is cooler: push 1. 80 arrives: pop 1 (3rd day − 2nd day: 2 − 1 = 1), pop 0 (2 − 0 = 2). Index 2 keeps 0. Result [2, 1, 0]."}},{emoji:"⏱️",title:"Why a loop inside a loop is still O(n)",explain:{what:"The proof that the monotonic stack is O(n) despite its nested while loop: each index is pushed once and popped at most once.",how:"Count pushes and pops over the whole run instead of counting the loop lines: n pushes plus at most n pops, so at most 2 × n operations.",why:"A nested loop is only O(n²) if the inner part can restart. Saying this amortised argument out loud is exactly what interviewers listen for."},body:`A while loop inside a for loop *looks* like O(n²). But don't count how many loops there are; **count the pushes and pops**:

- **Each index is pushed exactly once**: at the bottom of the for loop, once per day.
- **Each index is popped at most once**: once popped, it's gone forever. It can never be popped again.

So over the **whole run**, the while loop's body runs **at most n times in total**, not n times per day. Total work: at most n pushes + n pops = **2 × n operations: O(n)**.

This is an **amortised** argument: *averaged over the whole run*. A single day might pop many indexes (like 76° popping two), but then those indexes can never be popped again. Think of a till receipt for a month: one day you buy a lot, another nothing, but the month's total is what matters. 🧾

\`\`\`text
O(n²) nested loop: inner part RESTARTS every round
   day 0: ■ ■ ■ ■ ■
   day 1: ■ ■ ■ ■
   ...    (n rounds, up to n each)

monotonic stack: each index popped AT MOST ONCE, ever
   pops over the whole run: ■ ■ ■ (at most n in total)
\`\`\`

**This is the sentence interviewers want to hear:**

> *"A loop inside a loop isn't automatically O(n²). What matters is how many times the inner body can run across the entire run, and here each index is popped at most once."*

Scale it: at 1,000 days, at most 2,000 operations instead of about 500,000. At a million, 2 million instead of 500 billion. 🤯 (Extra memory is O(n) in the worst case: steadily falling temperatures never pop, so all n indexes sit on the stack.)`,words:["nested loop","amortised"],quiz:{q:"On a list of 10,000 temperatures, what's the most pops the monotonic stack can ever do in total?",options:["10,000","100,000,000","50,000,000"],answer:0,why:"Each index can be popped at most once, so at most n = 10,000 pops over the whole run. The huge numbers would require restarting, which never happens."}},{emoji:"📍",title:"Why store indexes, not values?",explain:{what:"The rule that a monotonic stack stores indexes (positions) rather than values.",how:"Push i, not t. When you need the value, read temps[j]; when you need a distance, compute i − j.",why:"Distances need positions, and values can repeat, so a stack of values can't tell you how far apart days are. Indexes give you both the position and the value."},body:`The stack stores **positions** (\`i\`), not temperatures (\`t\`). Two reasons:

**1. Distances need positions.** The answer is \`i - j\`: a number of **days**. Suppose the stack held the temperature 74 instead. When 76° arrives and pops 74, how many days did it wait? You can't tell! You don't know *which day* the 74 came from. And temperatures repeat, so you can't even search for it reliably:

\`\`\`text
temps:  [74, 71, 74, 76]
stack of VALUES:  [74, 74]   which 74 is which? 🤷 distances lost
stack of INDEXES: [0, 2]     temps[0] = 74, temps[2] = 74 → distances 3 and 1 ✅
\`\`\`

**2. Indexes can always become values, but not the other way round.** Given index \`j\`, the value is just \`temps[j]\`. Given only a value, you can't recover its position.

| store | can get the value? | can get the position? |
|---|---|---|
| index | ✅ \`temps[j]\` | ✅ it *is* the position |
| value | ✅ | ❌ |

Most problems in this family ask about **distances or positions**: *"how many days"*, *"where is the next greater"*, *"how wide is the rectangle"*. So **storing indexes is the default**. Even if a problem only wants the next greater **value**, store indexes anyway and read the value with \`nums[j]\`. You lose nothing and keep every option open. 🔑`,words:[],quiz:{q:"Why can't a stack of temperature values answer 'how many days until warmer?'",options:["Because values are too large","Because values can't be compared","Because a value doesn't tell you which day it came from, so the distance can't be computed"],answer:2,why:"The answer is a distance (i − j), which needs positions. Values, especially repeated ones, lose that information; indexes keep it and can still give the value."}},{emoji:"🔎",title:"The family and its cue words",explain:{what:"The monotonic stack family (next or previous greater or smaller, days until warmer, stock span, largest rectangle) and how to adapt the template for each.",how:"For next smaller, flip the comparison so you pop larger items. For previous greater, pop items not greater than the newcomer, then read the top that remains.",why:"Recognising cue words lets you reach for the right O(n) tool immediately, and small changes to one template cover the whole family."},body:`Learn to spot these in a problem statement. They all shout *"monotonic stack!"*:

- **next greater** element (the first bigger value to the right),
- **next smaller**, **previous greater**, **previous smaller**,
- **days until warmer** (what we just did),
- **stock span**: for each day, how many **consecutive** (back-to-back) previous days had a price at most today's,
- **largest rectangle in a histogram**: a **histogram** is a bar chart of side-by-side bars; find the biggest rectangle that fits under them.

**How to adapt the template:**

| Want | Change |
|---|---|
| next **greater** | pop while the top is **smaller** than the newcomer (what we did); stack decreases bottom→top |
| next **smaller** | **flip the comparison**: pop while the top is **larger**; stack increases bottom→top |
| **previous** greater | the answer for the new index is whatever is left **on top after popping** |

Why does "previous greater" read the top *after* popping? Because popping removes everything not greater than the newcomer. Whatever survives on top is the nearest earlier item that's greater: exactly the previous greater. 🎯

\`\`\`text
previous greater for [5, 3, 4]:
  5: stack empty → no previous greater; push 0
  3: top 5 > 3, nothing popped → previous greater is 5; push 1
  4: top 3 ≤ 4 → pop; top 5 > 4 → previous greater is 5; push 2
\`\`\`

**Ties** need a deliberate choice: with \`<\`, equal values don't resolve each other (right for *strictly* warmer). Use \`<=\` if equal should count. Decide on purpose.`,words:["consecutive","stock span","histogram"],quiz:{q:"You want the next SMALLER element for each item. What changes?",options:["Nothing","Pop while the top is LARGER than the newcomer, so the stack increases from bottom to top","Store values instead of indexes"],answer:1,why:"Flipping the comparison makes each newcomer resolve the larger items waiting before it. Indexes are still stored."}},{emoji:"🧮",title:"Reverse Polish notation",explain:{what:"Reverse Polish notation (RPN) writes each operator after its two operands, like 3 4 +. A stack evaluates it in one pass.",how:"Push each number. On an operator, pop two numbers, apply the operator and push the result. At the end, the single number left is the answer.",why:"The stack holds partial results and the top is exactly what the next operator needs, so no brackets or precedence rules are required."},body:`Now the second family: stacks for **expressions** (calculations written out, like \`3 + 4\`).

Some words first. In \`7 - 2\`, the numbers 7 and 2 are **operands**, and \`-\` is the **operator**. The **left operand** is 7; the **right operand** is 2.

**Reverse Polish notation (RPN)** writes the operator **after** its two operands:
- \`3 4 +\` means \`3 + 4\`.
- \`2 1 + 3 *\` means \`(2 + 1) * 3 = 9\`.

It needs **no brackets** at all, which is why calculators and computers like it. In code, the expression is a list of **tokens**: single pieces, each either a number or an operator, like \`["2", "1", "+", "3", "*"]\`.

**The stack recipe:**
1. **Number?** Push it.
2. **Operator?** Pop two numbers, apply the operator, push the result.

The stack holds **partial results** (answers to the parts worked out so far), and the top is always what the next operator will consume. Let's see \`["2", "1", "+", "3", "*"]\`:

| token | action | stack after |
|---|---|---|
| 2 | push | [2] |
| 1 | push | [2, 1] |
| + | pop 1 and 2, push 2 + 1 | [3] |
| 3 | push | [3, 3] |
| * | pop 3 and 3, push 3 × 3 | [9] |

Answer: **9** ✅. Each operator grabs the two most recent results: last in, first out. That's why a stack is the perfect fit. 🧩

But there are **two details** that break most people's solutions. Let's take them one at a time.`,words:["operand","operator","Reverse Polish notation","token","partial result"],quiz:{q:'What does the RPN `["4", "5", "*", "2", "+"]` equal?',options:["14","22","18"],answer:1,why:"4 × 5 = 20 (push 20), then push 2, then 20 + 2 = 22. The other answers come from applying the operators in the wrong order; follow the stack one token at a time."}},{emoji:"↔️",title:"Detail 1: which pop is which?",explain:{what:"Operand order in RPN: the first pop gives the right operand and the second pop gives the left, because a stack returns items in reverse.",how:"Pop into a variable called right first, then into left, and compute left op right. For 7 2 −, that's 7 − 2 = 5.",why:"Subtraction and division aren't commutative, so swapping operands gives wrong answers, and tests with only + and × won't catch it."},body:`A stack gives things back in **reverse** order. That matters enormously for some operators.

Take \`["7", "2", "-"]\`. 7 is pushed first, 2 second, so **2 is on top**.

\`\`\`text
push 7 → [7]
push 2 → [7, 2]      top is 2
"-": first pop → 2   (this is the RIGHT operand)
     second pop → 7  (this is the LEFT operand)
answer: left - right = 7 - 2 = 5 ✅
\`\`\`

> **The first pop is the right operand. The second pop is the left operand.**

If you write \`stack.pop() - stack.pop()\`, Python does the first pop first, so you compute **2 − 7 = −5**. ❌

Why don't people notice? Because for \`+\` and \`×\` it **doesn't matter**: 3 + 4 = 4 + 3, and 3 × 4 = 4 × 3. Operations where order doesn't matter are called **commutative**. Tests full of additions and multiplications all pass.

But **subtraction and division are not commutative**: 7 − 2 ≠ 2 − 7, and 8 ÷ 2 ≠ 2 ÷ 8. **Swapping operands gives wrong answers** the moment a \`-\` or \`/\` appears. 😱

| operator | commutative? | swapping operands... |
|---|---|---|
| + | yes | harmless |
| × | yes | harmless |
| − | **no** | wrong answer |
| ÷ | **no** | wrong answer |

**The fix that makes the mistake impossible:** pop into named variables, in order:

\`\`\`python
stack = [7, 2]
right = stack.pop()
left = stack.pop()
print(left - right)   # shows: 5
\`\`\``,words:["commutative"],quiz:{q:'RPN `["20", "4", "/"]` with the mistake `stack.pop() / stack.pop()`. What\'s computed?',options:["4 / 20 = 0.2","20 / 4 = 5","An error"],answer:0,why:"The first pop is 4 (the top), the second is 20, so the buggy line computes 4 / 20. The right answer, left / right, is 20 / 4 = 5."}},{emoji:"➗",title:"Detail 2: dividing towards zero",explain:{what:"Integer division in these problems must truncate toward zero (−3.5 → −3), but Python's // floors (−3.5 → −4).",how:"Use int(left / right): / gives the exact decimal and int() chops off the decimal part, moving towards zero.",why:"// and truncation agree for positive results, so tests pass, then disagree by one on negative results, giving wrong answers."},body:`Most RPN problems use whole numbers: an **integer** is a whole number like 7 or −2. And the usual rule is that integer division **truncates toward zero**: drop the decimal part, so the result moves towards 0.

- 3.5 truncated → **3**
- −3.5 truncated → **−3**

Python's \`//\` operator does something different: it **floors**, meaning it rounds **down**, towards the more negative side.

- 3.5 floored → **3**
- −3.5 floored → **−4** ❗

\`\`\`text
  -4      -3.5     -3      0      3      3.5      4
 ──┼───────●───────┼───────┼──────┼───────●───────┼──
   ↑ floor          ↑ truncate              ↑ both give 3
\`\`\`

For **positive** results they agree, so happy tests pass. For **negative** results they disagree by one:

| expression | truncate toward zero (wanted) | \`//\` (floor) |
|---|---|---|
| 7 ÷ 2 = 3.5 | 3 | 3 |
| 7 ÷ −2 = −3.5 | **−3** | **−4** ❌ |
| 6 ÷ −4 = −1.5 | **−1** | **−2** ❌ |

**The fix:** \`int(left / right)\`. The \`/\` divides to a decimal (−3.5), and \`int(...)\` turns a decimal into a whole number by **truncating** (−3).

\`\`\`python
print(int(7 / -2), 7 // -2)   # shows: -3 -4
\`\`\`

(One footnote: for extremely large integers, decimal division can lose precision. Then compute \`abs(left) // abs(right)\`, where \`abs\` drops the minus sign, and put the sign back yourself.)`,words:["integer","truncate","floor","//","/","int()","abs"],quiz:{q:"What does `int(-9 / 2)` give, and what does `-9 // 2` give?",options:["-5 and -4","-4 and -4","-4 and -5"],answer:2,why:"−9 / 2 = −4.5. int() truncates toward zero: −4. // floors (rounds down): −5. They differ because the result is negative."}},{emoji:"🐍",title:"Evaluating RPN: the code",explain:{what:"Python code that evaluates RPN with a stack, handling operand order and truncating division.",how:"Numbers are converted with int() and pushed. For an operator, pop right then left, compute left op right (division via int(left / right)), and push the result. Return the one value left.",why:"Popping into named variables makes operand order foolproof, and int(left / right) gives the required truncation, avoiding both classic mistakes in O(n)."},body:'```python\ndef eval_rpn(tokens):\n    stack = []\n    for tok in tokens:\n        if tok in ("+", "-", "*", "/"):\n            right = stack.pop()\n            left = stack.pop()\n            if tok == "+":\n                stack.append(left + right)\n            elif tok == "-":\n                stack.append(left - right)\n            elif tok == "*":\n                stack.append(left * right)\n            else:\n                stack.append(int(left / right))\n        else:\n            stack.append(int(tok))\n    return stack[0]\n\nprint(eval_rpn(["5", "1", "2", "+", "4", "*", "+", "3", "-"]))   # shows: 14\nprint(eval_rpn(["7", "-2", "/"]), 7 // -2)                       # shows: -3 -4\n```\n\nLine by line:\n\n- `for tok in tokens:` handles one token at a time.\n- `if tok in ("+", "-", "*", "/"):` asks whether the token is one of the four operator symbols (`in` means "is it one of these?"). Note that `"-2"` is **not** in that group, so it\'s correctly treated as a number, not a minus sign. ✅\n- `right = stack.pop()` comes **first**, then `left = stack.pop()`. Naming them this way makes the order impossible to get wrong.\n- `==` means "is equal to". `elif` means *"else, if"*: checked only if the earlier tests failed. `else` means *"otherwise"*: here, division.\n- Each case computes `left op right` and **pushes the result back**, so it can be an operand for a later operator. `*` is Python\'s multiply sign.\n- `int(left / right)` truncates toward zero.\n- `stack.append(int(tok))` pushes numbers, converting the text `"5"` into the number 5.\n- `return stack[0]`: for valid input, exactly one number remains: the final answer.\n\n**Cost:** each token is pushed once and popped at most once: **O(n) time**, and the stack holds at most n numbers: **O(n) extra memory**.',words:["in","==","elif","else","*"],quiz:{q:'Why is the token "-2" pushed as a number rather than treated as subtraction?',options:["Because it's in quotes","Because negative numbers are ignored",`Because the operator check looks for exactly "-", and "-2" isn't one of the four symbols`],answer:2,why:`The test is tok in ("+", "-", "*", "/"). "-2" isn't equal to any of those single symbols, so it goes to the else part and becomes the number −2.`}},{emoji:"🧭",title:"Trace: 5 1 2 + 4 * + 3 -",explain:{what:"A full trace of eval_rpn on 5 1 2 + 4 * + 3 −, giving 14, plus two shorter examples.",how:"For each token, write the action (push, or pop right and left and push the result) and the stack afterwards.",why:"It shows the stack holding partial results, and why swapped operands only surface at the subtraction, which is exactly why the mistake is easy to miss."},body:'`eval_rpn(["5", "1", "2", "+", "4", "*", "+", "3", "-"])`, every step:\n\n| token | action | stack after |\n|---|---|---|\n| 5 | push | [5] |\n| 1 | push | [5, 1] |\n| 2 | push | [5, 1, 2] |\n| + | right = 2, left = 1, push 1 + 2 | [5, 3] |\n| 4 | push | [5, 3, 4] |\n| * | right = 4, left = 3, push 3 × 4 | [5, 12] |\n| + | right = 12, left = 5, push 5 + 12 | [17] |\n| 3 | push | [17, 3] |\n| − | right = 3, left = 17, push 17 − 3 | **[14]** |\n\nAnswer: **14**. 🎉 In ordinary maths that\'s `5 + ((1 + 2) × 4) − 3`.\n\nWatch the stack\'s job: it holds **partial results**. After `+` it holds 3, the value of `(1 + 2)`. After `*`, 12. Each operator consumes the top two and leaves its result on top for the next operator.\n\n**With the operands swapped**, the last step would compute 3 − 17 = **−14**. Every step before it involved only `+` and `×`, which are commutative, so everything would look fine right up to the end. 🪤\n\nOne more for practice: `["4", "13", "5", "/", "+"]`.\n- Push 4, 13, 5.\n- `/`: right = 5, left = 13, `int(13 / 5)` = `int(2.6)` = **2**. Stack [4, 2].\n- `+`: 4 + 2 = **6**.\n\nAnd `["6", "-4", "/"]`: right = −4, left = 6, `int(6 / -4)` = `int(-1.5)` = **−1**. With `6 // -4`, Python floors to **−2**, which is wrong under the truncate-toward-zero rule.',words:[],quiz:{q:'Evaluate `["3", "10", "2", "-", "*"]`.',options:["-24","24","28"],answer:1,why:"10 − 2 = 8 (right is 2, left is 10), then 3 × 8 = 24. Swapping operands would give 2 − 10 = −8 and then −24."}},{emoji:"✂️",title:"More 'top of the stack' problems",explain:{what:"Other problems where the stack holds a partial result and each new item is compared with the top: removing adjacent duplicates, simplifying a path, decoding a string.",how:"Remove duplicates: pop if the new character equals the top, else push, then join. Simplify path: push folder names, pop on '..', skip '.' and empty parts.",why:"Popping can expose an older item that then interacts with the next one (like 'abba' collapsing), which is exactly the most-recent-first behaviour a stack provides."},body:'The same idea, *"the stack holds the partial result, and each new item compares against the top"*, solves several more classics.\n\n**Remove adjacent duplicates:** `"abbaca"` becomes `"ca"`. Whenever two neighbouring letters match, they cancel, and the cancelling can cascade.\n\n```python\ndef remove_adjacent(s):\n    stack = []\n    for ch in s:\n        if stack and stack[-1] == ch:\n            stack.pop()\n        else:\n            stack.append(ch)\n    return "".join(stack)\n\nprint(remove_adjacent("abbaca"))   # shows: ca\n```\n\n- A **string** is text in quotes; each letter is a **character**. `for ch in s:` visits each character.\n- If it matches the top, the pair **cancels**: pop. Otherwise push.\n- `"".join(stack)` glues the remaining characters into one string, with nothing (`""`) between them.\n\n```text\na: push            [a]\nb: push            [a, b]\nb: equals top, pop [a]\na: equals top, pop []          ← popping exposed the a, which then matched!\nc: push            [c]\na: push            [c, a]\nresult "ca"\n```\n\nPopping can expose a new top that matches the next character. That\'s how `"abba"` collapses completely to `""`. 💥\n\n**Simplify path:** a **file path** like `"/a/./b/../../c/"` names a folder by listing the folders to walk through. Split it on `/`; skip empty parts and `.` (meaning *"this folder"*); on `..` (*"go up one folder"*) pop, if possible; otherwise push the folder name. Join what\'s left: `"/c"`.\n\n**Decode string:** `"3[ab]"` becomes `"ababab"`. On `[`, push the current text and the repeat count; on `]`, pop them and repeat the inner text.\n\nEach is one pass with each item pushed and popped at most once: **O(n)**.',words:["string","character","join","file path"],quiz:{q:'What does `remove_adjacent("aabccb")` return?',options:['"" (empty)','"aabccb"','"b"'],answer:0,why:'aa cancels → "". b pushed, cc cancels → [b], then b matches the top and cancels → []. Everything collapses, leaving an empty string.'}},{emoji:"📉",title:"The min stack puzzle",explain:{what:"A min stack supports push, pop, top and get_min in O(1) by storing each value paired with the minimum of everything at or below it.",how:"On push, store (x, min(x, minimum stored on the current top)), or (x, x) if empty. get_min reads the top pair's minimum; pop just removes the top pair.",why:"A single minimum variable can't be restored after popping without an O(n) scan. Pairs carry the right minimum for every height of the stack."},body:`A favourite design question: build a stack that supports **push**, **pop**, **top** and **get_min** (the smallest item currently in the stack), **all in O(1)**.

**Naive idea 1: scan for the minimum.** Every get_min looks through the whole stack: O(n). Too slow. 🐌

**Naive idea 2: keep one variable, \`current_min\`.** Push 5 → min 5. Push 2 → min 2. Now **pop the 2**. What's the minimum now? The variable still says 2, but 2 is gone! To find the new minimum you'd have to scan the stack: O(n) again. ❌ A single variable **can't be restored after a pop**.

**The trick:** store each value **together with the minimum of everything at or below it**. Each entry becomes a **pair**: (value, minimum so far).

\`\`\`text
push 5 → [(5, 5)]                       min so far: 5
push 2 → [(5, 5), (2, 2)]               min(2, 5) = 2
push 7 → [(5, 5), (2, 2), (7, 2)]       min(7, 2) = 2
get_min → read the top pair's minimum: 2
pop     → [(5, 5), (2, 2)]              get_min → 2
pop     → [(5, 5)]                      get_min → 5 ✅
\`\`\`

When you pop, the pair below **already knows its own minimum**. Nothing needs recomputing. 🧠 It's like each plate in the pile having a sticky note saying *"the lightest plate from here down is..."*. Take plates off the top, and the new top's sticky note is still correct.

The cost: every operation is **O(1)**, but you store an extra number per item: **O(n) extra memory**. A classic trade: spend memory to save time.`,words:["get_min","pair"],quiz:{q:"Push 4, push 6, push 1, pop. What does get_min return?",options:["4","1","6"],answer:0,why:"Pairs: (4, 4), (6, 4), (1, 1). After popping (1, 1), the top is (6, 4), whose stored minimum is 4."}},{emoji:"🏗️",title:"Min stack: the code",explain:{what:"A MinStack class whose methods push, pop, top and get_min each work in O(1) using (value, minimum so far) pairs.",how:"push stores (x, min(x, top's minimum)); pop and top use the pair's [0] part; get_min uses the [1] part. All touch only the top of the list.",why:"Bundling the list and its methods in a class gives a clean, reusable stack, and every operation stays O(1) because each pair already carries its minimum."},body:'```python\nclass MinStack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x):\n        current_min = x if not self.items else min(x, self.items[-1][1])\n        self.items.append((x, current_min))\n\n    def pop(self):\n        return self.items.pop()[0]\n\n    def top(self):\n        return self.items[-1][0]\n\n    def get_min(self):\n        return self.items[-1][1]\n\ns = MinStack()\nfor x in [5, 2, 7]:\n    s.push(x)\nprint(s.get_min())   # shows: 2\ns.pop()\ns.pop()\nprint(s.get_min())   # shows: 5\n```\n\nNew words:\n- A **class** is a blueprint that bundles data together with the functions that act on it. `MinStack()` builds one stack from the blueprint.\n- A **method** is a function that belongs to a class, like `push` or `get_min`. You use it with a dot: `s.push(5)`.\n- `__init__` is the special method that runs when a new stack is built; here it creates an empty list.\n- `self` means *"this particular stack"*. `self.items` is the list belonging to this stack.\n\nLine by line:\n- `push`: the minimum so far is `x` if the stack is empty (`not self.items` is true for an empty list); otherwise the smaller of `x` and the minimum stored with the current top, `self.items[-1][1]`. (`min` gives the smaller.) Then the pair `(x, current_min)` is appended.\n- `pop` removes the top pair and returns its value part, `[0]`.\n- `top` peeks at the value part, `[0]`.\n- `get_min` peeks at the minimum part, `[1]`.\n\nEvery method touches only the top: **O(1)**. 🎉',words:["class","method","__init__","self","not","min"],quiz:{q:"In `push`, why use `self.items[-1][1]`?",options:["It's the value on top","It's the bottom item","It's the minimum stored with the current top: the smallest of everything already in the stack"],answer:2,why:"[-1] is the top pair and [1] is its minimum part. Comparing x with it gives the new minimum for everything at or below x."}},{emoji:"🧭",title:"Practice trace: a longer week",explain:{what:"A longer practice trace of daily_temperatures on eight days, including multiple pops in one step and leftovers at the end.",how:"Pop and resolve every cooler waiting index for each new day, push the new index, and leave unresolved indexes with their default answer.",why:"Longer traces show again that the stack stays decreasing, that work stays under 2 × n, and that leftovers are handled by the default value."},body:`Let's run \`daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73])\` by hand:

| i (temp) | pops (resolved: wait) | stack after |
|---|---|---|
| 0 (73) | none | [0] |
| 1 (74) | pop 0 (wait 1) | [1] |
| 2 (75) | pop 1 (wait 1) | [2] |
| 3 (71) | none | [2, 3] |
| 4 (69) | none | [2, 3, 4] |
| 5 (72) | pop 4 (wait 1), pop 3 (wait 2); 75 is not below 72, stop | [2, 5] |
| 6 (76) | pop 5 (wait 1), pop 2 (wait 4) | [6] |
| 7 (73) | none | [6, 7] |

Answer: **[1, 1, 4, 2, 1, 1, 0, 0]**. Indexes 6 and 7 are **left on the stack** at the end, so they keep 0: no warmer day ever came. 🌡️

Check the trickiest one, day 2 (75°). It sat on the stack from day 2 until day 6, patiently underneath 71°, 69° and later 72°, none of which beat it. 76° finally did: 6 − 2 = **4** days. ✅

Count the work: **8 pushes and 6 pops**, 14 operations, under 2 × 8 = 16. ✅

And the stack was **never increasing** from bottom to top at any moment: [2, 3, 4] held 75, 71, 69; [2, 5] held 75, 72; [6, 7] held 76, 73.

**Leftovers matter:** whatever is still on the stack at the end has **no answer**. Because \`answer\` started as all zeros, they're handled automatically. If a problem wanted −1 for "none", you'd start with \`[-1] * len(temps)\` instead.`,words:[],quiz:{q:"In this trace, why does day 2 (75°) wait 4 days?",options:["Because it was popped by day 5 (72°)","Because no day was warmer than 75° until day 6 (76°), and 6 − 2 = 4","Because there are 4 items on the stack"],answer:1,why:"72° isn't warmer than 75°, so the pops stop at 75. Only 76° on day 6 beats it, giving a wait of 6 − 2 = 4."}},{emoji:"🪤",title:"Traps beginners fall into",body:"1. **Storing values instead of indexes.** You lose the ability to compute distances. **Fix:** store indexes and look values up with `temps[j]`.\n2. **Using `<=` when you mean `<` (or the reverse).** With `<`, equal temperatures don't resolve each other, which is right for \"strictly warmer\". **Fix:** decide whether ties count, and pick the comparison on purpose.\n3. **Calling it O(n²) because of the nested loop.** **Fix:** give the push-once, pop-at-most-once argument instead.\n4. **Forgetting the leftovers.** Indexes still on the stack at the end have no answer. **Fix:** start the answer list with the default (0 or −1), so they're handled automatically.\n5. **Swapping operands in RPN.** **Why it happens:** `+` and `×` hide it. **Fix:** the first pop is the right operand; name your variables `right` and `left` in that order.\n6. **Using `//` for truncating division.** It floors, so negative results come out one too low. **Fix:** `int(left / right)`.\n7. **Popping an empty stack.** **Fix:** always guard with `while stack and ...` or `if stack and ...`.\n8. **Using one variable for a min stack's minimum.** It can't be restored after a pop. **Fix:** store (value, minimum so far) pairs. 🧩",words:[],quiz:{q:"A teammate's RPN code passes tests like `2 3 +` and `4 5 *` but fails on `9 4 -`. Most likely cause?",options:["They used int() for division","They swapped the operands (first pop used as the left one)","They pushed numbers as text"],answer:1,why:"+ and × are commutative, so swapping is invisible there. With −, the swap computes 4 − 9 instead of 9 − 4."}},{emoji:"🎤",title:"How this shows up in interviews",body:`You'll see: **Daily Temperatures**, **Next Greater Element**, **Online Stock Span**, **Largest Rectangle in Histogram**, **Evaluate Reverse Polish Notation**, **Simplify Path**, **Decode String**, **Remove All Adjacent Duplicates** and **Min Stack**.

**What to say out loud:**
- *"The question asks for the next greater element, so I'll use a monotonic stack of indexes. Anything still on the stack is waiting for a larger value."*
- *"It looks nested, but each index is pushed once and popped at most once, so it's O(n) time and O(n) space."*
- *"I store indexes because I need distances, and I can always get the value back from the index."*
- For RPN: *"The first pop is the right operand, because the stack reverses order. Division truncates toward zero, so I use int(a / b) rather than //."*

**Follow-ups to expect:**

| They ask | You say |
|---|---|
| "What if the array is circular?" (the end wraps round to the start) | Loop over it twice, using \`i % n\` for the index; \`%\` gives the remainder after dividing, so it wraps back to 0. |
| "Can you do previous smaller?" | Flip the comparison, and read the top after popping. |
| "What's the space cost?" | O(n): a strictly decreasing input never pops, so every index stays on the stack. |
| "Could the min stack use less space?" | Keep a second stack of minimums, pushing to it only when the new value is less than or equal to the current minimum. |

(An **array** is just another name for a list.) The pattern in every answer: **name the tool, say what the stack holds, justify the cost.** 🎯`,words:["circular","%","array"],quiz:{q:"Asked about space for daily temperatures, which input is the worst case?",options:["Steadily falling temperatures, which never pop, so all n indexes stay on the stack","Steadily rising temperatures","All temperatures equal 0"],answer:0,why:"If temperatures keep falling, no day is ever warmer than the waiting ones, so nothing is popped and the stack grows to n. Rising temperatures pop immediately."}},{emoji:"🏁",title:"Recap: the stack holds what's unfinished",body:`- 📉 A **monotonic stack** holds **indexes** whose values **never increase from bottom to top**; a larger arrival **pops and resolves** each smaller index.
- ⏳ An index on the stack is **waiting**; the **first larger value** to arrive is its answer (anything larger earlier would already have popped it).
- 🌡️ On **[73, 74, 71, 76]**: push 0; 74 pops 0 (wait 1), push 1; 71 is pushed; 76 pops 2 (wait 1) and 1 (wait 2), push 3; index 3 keeps 0. **Result [1, 2, 1, 0].**
- ⏱️ Each index is **pushed once and popped at most once**: at most 2 × n operations, **O(n) despite the nested loop** (an amortised argument).
- 📍 **Store indexes**: they give distances and look up values; values can't recover positions.
- 🧮 In **RPN** the stack holds **partial results**; the **first pop is the right operand**, the second is the left; **− and ÷ aren't commutative**.
- ➗ Truncate toward zero with **\`int(left / right)\`**; Python's **\`//\` floors** negative results.
- 🏗️ **Min stack**: push **(value, minimum so far)** pairs so every operation is O(1).

Next up: the **✅ Check** step. Stack up those wins! 🥞`,words:[],quiz:{q:"Which statement is correct?",options:["The monotonic stack is O(n²) because of its nested loop","Python's // truncates toward zero","In RPN, the first pop is the right operand and the second is the left"],answer:2,why:"Stacks return items in reverse, so the top (first pop) is the right operand. The monotonic stack is O(n), and // floors rather than truncating."}}],glossary:[{term:"interview",meaning:"Here: a technical job interview, where an engineer gives you problems to solve out loud."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"An ordered row of items, written in Python with square brackets, like [73, 74, 71]."},{term:"index",meaning:"An item's position number in a list, counting from 0. Index -1 means the last item."},{term:"stack",meaning:"A collection where you add and remove only at the top, so the last item in is the first out."},{term:"top",meaning:"The end of a stack where items are added and removed."},{term:"LIFO",meaning:"Last in, first out: the most recently added item is removed first, like a pile of plates."},{term:"variable",meaning:"A name that holds a value, like a labelled box."},{term:"push",meaning:"To add an item to the top of a stack. With a Python list: stack.append(x)."},{term:"peek",meaning:"To look at the top item without removing it. With a Python list: stack[-1]."},{term:"pop",meaning:"To remove and return the top item of a stack. With a Python list: stack.pop()."},{term:"if",meaning:"Python's word for 'only do the indented lines below when this is true'."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"error",meaning:"A message Python gives when it can't do what you asked; the program stops unless it's handled."},{term:"Big-O",meaning:"A short way of writing how work grows with input size, such as O(1), O(n) or O(n²)."},{term:"n",meaning:"Shorthand for 'how many items are in the input'."},{term:"O(1)",meaning:"'Constant': a fixed number of steps, however many items there are."},{term:"O(n)",meaning:"'Linear': the work grows in step with the number of items."},{term:"O(n²)",meaning:"'Quadratic': the work grows like n × n. Twice the items, four times the work."},{term:"resolve",meaning:"In this lesson, to fill in the final answer for an index, such as 'index 0 waits 1 day'."},{term:"monotonic",meaning:"Only ever moving in one direction, never going back."},{term:"monotonic decreasing stack",meaning:"A stack whose values never increase from bottom to top."},{term:"def",meaning:"The Python word that starts creating a function, as in def daily_temperatures(temps):"},{term:"function",meaning:"A named, reusable recipe of instructions. It takes inputs and hands back a result."},{term:"len",meaning:"A Python tool that counts the items in a list: len([73, 74]) is 2."},{term:"loop",meaning:"Code that repeats the same instructions several times."},{term:"for loop",meaning:"A loop written for x in something: that runs the indented lines once for each item."},{term:"enumerate",meaning:"A Python tool that gives each item's index along with the item: for i, t in enumerate(temps):"},{term:"while loop",meaning:"A loop that keeps repeating as long as a condition is true."},{term:"and",meaning:"Python's word meaning both checks must be true. It stops early if the first check is false."},{term:"<",meaning:"Python's 'is less than' check: 73 < 74 is true."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"nested loop",meaning:"A loop inside another loop."},{term:"amortised",meaning:"Averaged over the whole run: one step may do a lot of work, but the total over all steps stays small."},{term:"consecutive",meaning:"Following one after another with no gaps, like days in a row."},{term:"stock span",meaning:"For each day, how many consecutive previous days had a price at most today's price."},{term:"histogram",meaning:"A bar chart of side-by-side bars of different heights."},{term:"operand",meaning:"A number an operator works on. In 7 - 2, 7 is the left operand and 2 is the right operand."},{term:"operator",meaning:"A symbol for a calculation, such as +, -, * or /."},{term:"Reverse Polish notation",meaning:"A way of writing maths with the operator after its two operands: 3 4 + means 3 + 4. It needs no brackets."},{term:"token",meaning:"One piece of an expression: either a number or an operator symbol."},{term:"partial result",meaning:"The answer to part of a calculation, kept until the next step needs it."},{term:"commutative",meaning:"Said of an operation where order doesn't matter: 3 + 4 equals 4 + 3, but 7 - 2 doesn't equal 2 - 7."},{term:"integer",meaning:"A whole number with no decimal part, such as 7 or -2."},{term:"truncate",meaning:"To drop the decimal part of a number, moving towards zero: 3.5 becomes 3 and -3.5 becomes -3."},{term:"floor",meaning:"To round down, towards the more negative side: 3.5 becomes 3 and -3.5 becomes -4."},{term:"//",meaning:"Python's floor division: divide, then round down. 7 // -2 is -4."},{term:"/",meaning:"Python's normal division sign. It gives a decimal result: 7 / 2 is 3.5."},{term:"int()",meaning:"A Python tool that turns text or a decimal into a whole number; with a decimal it truncates toward zero: int(-3.5) is -3."},{term:"abs",meaning:"A Python tool that drops the minus sign of a number: abs(-4) is 4."},{term:"in",meaning:"Python's word for asking 'is this item one of these?'."},{term:"==",meaning:"Python's 'is equal to' check. A single = stores a value instead."},{term:"elif",meaning:"Short for 'else if': a check that runs only when the previous checks were false."},{term:"else",meaning:"Python's word for 'otherwise': its lines run when all earlier checks were false."},{term:"*",meaning:"Python's multiplication sign: 3 * 4 is 12."},{term:"string",meaning:'Text in a program, written in quote marks, like "abbaca".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"join",meaning:'A Python tool that glues a list of strings into one: "".join(["c", "a"]) gives "ca".'},{term:"file path",meaning:"Text naming a folder or file by listing the folders to walk through, like /a/b/c."},{term:"get_min",meaning:"In a min stack, the operation that returns the smallest item currently in the stack."},{term:"pair",meaning:"Two values kept together, such as (value, minimum so far)."},{term:"class",meaning:"A blueprint in Python that bundles data together with the functions that act on it."},{term:"method",meaning:"A function that belongs to a class, used with a dot, like s.push(5)."},{term:"__init__",meaning:"The special method that runs when a new item is built from a class, setting up its starting data."},{term:"self",meaning:"Inside a class's methods, the name for 'this particular one', such as this particular stack."},{term:"not",meaning:"Python's word that flips true and false. not self.items is true when the list is empty."},{term:"min",meaning:"A Python tool that gives back the smallest of its inputs: min(5, 2) is 2."},{term:"circular",meaning:"Said of a list whose end wraps round to its start, like the numbers on a clock."},{term:"%",meaning:"Python's remainder operator: 7 % 3 is 1. i % n wraps an index back round to 0."},{term:"array",meaning:"Another name for a list: items stored in order, each at a numbered position."}]};export{e as default};
