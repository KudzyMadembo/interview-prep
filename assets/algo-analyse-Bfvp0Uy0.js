const e={id:"algo-analyse",unitId:"big-o-analysis",order:2,title:"Analysing your own solution",summary:"Interviewers expect you to finish every solution by stating its time and space complexity and saying what happens when the input gets huge. This lesson gives you a repeatable routine: count the work for time, count only the extra memory you allocate (including recursion depth) for space, run a scale check at a thousand, a million and a billion, and say the trade-off out loud. It also covers what to do when a fast in-memory answer stops fitting in memory.",keyPoints:["Time: count how many elements you touch and how much work you do per element, then turn the total into Big-O.","Space: count only the extra memory your code allocates, not the input you were given; structures you build (sets, maps, output lists) count by how they grow with n.","Recursion uses the call stack, so the maximum recursion depth counts as space even if you allocate nothing else.","Scale check for O(n^2): a thousand items is about a million steps (instant), a million is about 10^12 (minutes to hours), a billion is about 10^18 (never finishes).","Say the trade-off explicitly: 'I used O(n) extra memory to bring time from O(n^2) to O(n).'","The trade-off stops working when the data does not fit in memory; then you stream, process in chunks, sort on disk or use a database."],body:"",resources:[{title:"Real Python: Time and space complexity cheat sheet",url:"https://realpython.com/cheatsheets/time-complexity/",type:"article",free:!0,note:"Includes a 'New to Big O?' section."},{title:"Python wiki: Time complexity of built-in operations",url:"https://wiki.python.org/moin/TimeComplexity",type:"article",free:!0,note:"What list, dict and set operations actually cost."}],video:{youtubeId:"BgLTDT03QtU",title:"Big-O Notation - For Coding Interviews",channel:"NeetCode"},check:[{q:"After solving a problem, how do you work out its space complexity? Say what counts, what does not, and why recursion matters.",rubric:["Count only extra memory your solution allocates, not the input you were handed","Data structures you build, such as a map or an output list, count by how they scale with n","Recursion uses the call stack, so maximum recursion depth counts as space","State the result in Big-O and name what dominates it"]},{q:"Your solution is O(n^2). Explain to the interviewer what happens to it at n equals one thousand, one million and one billion, and what you would do about it.",rubric:["At a thousand it is about a million operations, instantly fine","At a million it is about 10^12 operations, minutes to hours; at a billion about 10^18, which will never finish","The scale check shows whether the brute force is acceptable for the stated input size","If the inputs are large, propose the O(n) or O(n log n) alternative and state its trade-off"]},{q:"You replaced a nested loop with a hash map and got O(n) time. What trade-off should you state aloud, and when does that trade-off stop being acceptable?",rubric:["You spent O(n) extra memory to bring time from O(n^2) to O(n)","Say the trade-off explicitly rather than just the new time complexity","It stops working when the data does not fit in memory, such as billions of rows","Then you would process in chunks, stream, sort on disk or use a database instead of an in-memory map"]}],bites:[{emoji:"💒",title:"The wedding planner who never checked",body:`You're planning a wedding for 50 guests. Your plan: *"I'll phone each guest and ask how they feel about sitting next to every other guest."* That's 50 × 50 = **2,500 calls**. Exhausting, but doable over a few weekends. 📞

Then a friend asks: *"Would your plan work for a festival of 50,000 people?"* That's 50,000 × 50,000 = **2.5 billion calls**. You'd need several lifetimes. 😵

The plan didn't get worse. You just never checked how it behaves when the numbers grow.

In a programming job **interview** (where you solve problems out loud while an engineer watches), interviewers want to see that **you** check. Writing working code is only half the answer. The other half is a short, confident analysis at the end:

- how long does it take?
- how much extra memory does it use?
- what happens when the input is enormous?
- and what did you trade to get there?

Lots of candidates write correct code and then mumble *"um... O(n), I think?"* 😬 This lesson gives you a **routine**, so your analysis comes out the same clear way every time.

**By the end you'll be able to:**
- work out how much time your own **solution** (the code you wrote to solve the problem) needs, step by step,
- work out how much extra memory it needs, including the sneaky memory used by functions that call themselves,
- put real numbers on a slow solution at a thousand, a million and a billion items,
- and state the memory-for-speed trade-off, plus when it breaks.

Every term gets explained as we go. Let's go! 🚀`,words:["interview","solution"],quiz:{q:"The phone-everyone plan needs 2,500 calls for 50 guests. Roughly how many for 500 guests?",options:["5,000","25,000","250,000"],answer:2,why:"Each guest is asked about every other guest: 500 × 500 = 250,000. Ten times the guests means a hundred times the calls. That's the kind of growth you must check for."}},{emoji:"📏",title:"Big-O in one minute",explain:{what:"Big-O is a label for how work or memory grows as the input size n grows, keeping only the fastest-growing part.",how:"Count the steps for n items, drop fixed multipliers and smaller parts, and keep the shape: O(1) flat, O(n) in step, O(n log n) like sorting, O(n²) like n × n.",why:"The shape predicts what happens at a million or a billion items, on any computer. Every part of the routine in this lesson is stated in Big-O."},body:`To describe how work grows, programmers use **Big-O** (said "big oh"). It's a label for *how the amount of work (or memory) grows as the input grows*, keeping only the fastest-growing part.

The size of the input is called **n**: usually how many items are in a list.

The labels you'll need today, from fastest to slowest:

| Label | Said | Meaning | n = 1,000 | n = 1 million |
|---|---|---|---|---|
| **O(1)** | "O of one" | stays the same, whatever n is | 1 | 1 |
| **O(n)** | "O of n" | grows in step with n | 1,000 | 1 million |
| **O(n log n)** | "n log n" | n times log n | 10,000 | 20 million |
| **O(n²)** | "n squared" | grows like n × n | 1 million | 1 trillion |

What's **log n**? It's *how many times you can halve n before reaching 1*. Halve 1,000 about 10 times and you're at 1; a million takes about 20 halvings; a billion about 30. So log n grows incredibly slowly.

O(n log n) is the typical cost of **sorting**: putting a list in order.

The wedding plan was O(n²): for each of n guests, ask about all n guests. Ten times the guests, a hundred times the calls.

Big-O throws away fixed multipliers and smaller parts: something that takes 3 × n + 5 steps is just O(n). It only cares about the **shape** of the growth, because the shape is what decides whether your code survives a billion items. 📐`,words:["Big-O","n","O(1)","O(n)","O(n log n)","O(n²)","log n","sorting"],quiz:{q:"A solution takes about n × n steps. Going from 1,000 to 10,000 items multiplies the work by about...",options:["10","100","1,000"],answer:1,why:"n × n means ten times the items gives 10 × 10 = **100** times the work. 10 would be the answer for O(n)."}},{emoji:"🎯",title:"The four-part routine",explain:{what:"A four-part routine for analysing any solution: time, space, scale check, trade-off.",how:"Work out time complexity (steps), then space complexity (extra memory), then plug in a thousand, a million and a billion, then state what you traded.",why:"Interviewers grade the analysis as well as the code. A fixed routine means you never forget a part, even when nervous."},body:`At the end of every interview problem you'll hear two questions: *"What's the time complexity?"* and *"What's the space complexity?"*

- **Time complexity** is the Big-O of the number of basic steps your code takes. A **step** is one small action, like an addition or a comparison.
- **Space complexity** is the Big-O of the **extra memory** your code needs beyond its input. **Memory** is the computer's fast working storage, where it keeps information while a program runs (also called **RAM**: a laptop typically has 8 to 64 gigabytes of it).

Here's the routine you'll practise in this lesson. Four parts, always in this order:

| Part | Question you answer | Sounds like |
|---|---|---|
| 1. Time | How many steps? | *"Time is O(n) because..."* |
| 2. Space | How much extra memory? | *"Space is O(n) because..."* |
| 3. Scale check | What happens at a thousand, a million, a billion? | *"At a million items this takes..."* |
| 4. Trade-off | What did I give up to get this speed? | *"I spent O(n) memory to save..."* |

Think of it like a doctor's checkup: pulse, blood pressure, temperature, then a summary. Same order every time, so nothing gets forgotten and you sound calm even under pressure. 🩺

Each part gets its own section below, then we run the whole routine on one real problem from start to finish.`,words:["time complexity","step","space complexity","memory","RAM"],quiz:{q:"Which question does the 'scale check' answer?",options:["What happens to my solution at a thousand, a million and a billion items?","How many lines of code did I write?","Which programming language is fastest?"],answer:0,why:"The scale check turns the Big-O shape into real numbers for small, large and enormous inputs, so you can tell whether the solution is good enough."}},{emoji:"⏱️",title:"Part 1: time = elements × work each",explain:{what:"Time complexity worked out by two questions: how many elements are touched, and how much work happens per element.",how:"Count the elements the code visits (often n), count the steps done for each (often a fixed few), multiply, and keep the fastest-growing part.",why:"Breaking it into two questions makes the answer mechanical instead of a guess, and the second question is exactly where hidden slow parts are caught."},body:`The routine for time is just two questions:

1. **How many elements does my code touch?** An **element** is one item in the list. Usually you touch n of them; sometimes n for each of n (all pairs); sometimes only log n.
2. **How much work per element?** Is it a fixed handful of steps, or does it hide another loop?

**Multiply** the answers, then keep the fastest-growing part.

Let's try it on some **code** (instructions for a computer) written in **Python**, a language that reads almost like English:

\`\`\`python
def total(nums):
    s = 0
    for x in nums:
        s += x
    return s

print(total([4, 2, 7]))   # shows: 13
\`\`\`

The words:
- A **function** is a named, reusable recipe. **\`def\`** starts one; \`total\` takes a **list** (an ordered collection, like \`[4, 2, 7]\`) called \`nums\`.
- \`s = 0\` makes a **variable**: a named box holding a value.
- A **loop** repeats lines. **\`for x in nums:\`** is a **for loop**: it runs the indented line once per element, calling it \`x\`.
- **\`+=\`** adds to what's already there. **\`return\`** hands the answer back. \`print\` shows it on screen, and \`#\` starts a **comment**, a note the computer ignores.

Now the two questions:

| Question | Answer |
|---|---|
| Elements touched? | n (every element, once) |
| Work per element? | 1 addition: constant |
| Multiply | n × 1 = **O(n) time** |

Easy here. The danger is in question 2, when the "work per element" quietly contains a whole extra loop. 👀`,words:["element","code","Python","function","def","list","variable","loop","for loop","+=","return","print","comment"],quiz:{q:"A loop touches each of n elements and does 5 fixed steps for each. What's the time complexity?",options:["O(5n)","O(n²)","O(n)"],answer:2,why:"n elements × 5 steps = 5n, and Big-O drops fixed multipliers: O(n). O(5n) means the same thing but isn't simplified."}},{emoji:"🕵️",title:"Hidden loops in innocent-looking code",explain:{what:"Hidden loops are built-in tools like `in` on a list, `min`, `sum`, `.index` and slicing, which look like one step but walk the list.",how:"Each one costs O(n) (or the slice length). Put one inside your own loop over n items and the work per element becomes n, so the total becomes n × n.",why:"This is the most common way a solution that looks O(n) is secretly O(n²). Spotting it before the interviewer does is a strong signal."},body:'Some Python tools look like one step but secretly walk the whole list. Tools that come ready-made with Python are called **built-ins**, and these are the sneaky ones:\n\n| Looks like one step | What it really does | Cost |\n|---|---|---|\n| `x in some_list` | checks elements one by one | O(n) |\n| `min(nums)` / `sum(nums)` | looks at every element | O(n) |\n| `nums.index(x)` | searches from the start | O(n) |\n| `nums[a:b]` | copies those elements into a new list | O(b − a) |\n\n**`in`** asks *"is this somewhere in that list?"*. **`min`** finds the smallest, **`sum`** adds everything up. `.index(x)` is a **method** (a tool attached to a value with a dot) that finds where x first appears. `nums[a:b]` is a **slice**: a copy of positions a up to (not including) b.\n\nInside a loop over n items, any of these turns one loop into a loop-inside-a-loop:\n\n```python\ndef common(a, b):\n    out = []\n    for x in a:          # n elements...\n        if x in b:       # ...each one scans b: n more steps\n            out.append(x)\n    return out\n\nprint(common([1, 2, 3], [3, 1, 9]))   # [1, 3]\n```\n\n`if` runs the next line only when its condition is true; `.append(x)` adds x to the end of a list.\n\nRun the two questions: elements touched? n. Work per element? `x in b` scans up to n items of `b`. Multiply: n × n = **O(n²)**. 😱\n\nIt *looks* like one loop. It\'s really two. When counting, **treat each built-in as the loop it is.**',words:["built-in","in","min","sum","method","slice","if","append"],quiz:{q:"`for x in nums: total = sum(nums)` runs on a list of n items. What's the time complexity?",options:["O(n²), because sum walks all n items on each of the n passes","O(n), because there's one loop","O(1), because sum is a built-in"],answer:0,why:"`sum(nums)` is O(n), and it runs n times: n × n. Being a built-in doesn't make it free; it just hides the loop."}},{emoji:"🎒",title:"Part 2: space = only what YOU allocate",explain:{what:"Space complexity counts only the extra (auxiliary) memory your code allocates, not the input it was handed.",how:"Ignore the input. Count each structure you build by how it grows: sets, dictionaries and output lists that can hold n items are O(n); fixed-size ones are O(1). Then add recursion depth.",why:"Counting the input makes every solution look O(n) and hides the real cost. Counting what you build shows exactly what your design costs in memory."},body:`Now memory. The routine for space has three rules.

**Rule 1: ignore the input.** You were handed it; you didn't create it. Like a backpack check at the airport: they weigh *your* bag, not the plane. A function that receives a list of n items and uses only a few variables needs **O(1)** extra space.

The memory you set aside yourself is called **auxiliary space** (auxiliary means "extra" or "helping"). To **allocate** memory means to reserve some for something new. In interviews, "space complexity" usually means auxiliary space.

**Rule 2: count every structure you build, by how it grows with n.**

- A **set** is a Python collection of unique items that can answer *"is x in here?"* very fast. A set holding up to n items is **O(n)**.
- A **dictionary** is like a set, but each item (a **key**) has a value attached, like a word and its meaning. Up to n entries: **O(n)**.
- A list of exactly 26 counters (one per letter) is **O(1)**: it doesn't grow with n.
- An **output** list of n items (the answer you return) is O(n). Some interviewers don't count the required output; **say which convention you're using**.

| What you built | Grows with n? | Space |
|---|---|---|
| 3 variables | no | O(1) |
| 26-slot list | no | O(1) |
| set of seen values | yes, up to n | O(n) |
| output list of n items | yes | O(n) (or excluded, say which) |

**Rule 3: count recursion depth.** This is the one everyone forgets, so it gets its own section next. 👇`,words:["auxiliary space","allocate","set","dictionary","key","output"],quiz:{q:"A function receives a list of n numbers and uses only two variables to find the largest. What's its space complexity?",options:["O(n), because the list has n numbers","O(1), because the input doesn't count and two variables don't grow","O(2)"],answer:1,why:"The input was handed to you, so it isn't counted. Two variables are a fixed amount, so O(1). O(2) isn't a real answer; fixed amounts are all O(1)."}},{emoji:"🔁",title:"Recursion: a function that calls itself",explain:{what:"Recursion is a function calling itself on a smaller piece of the problem, stopping at a base case.",how:"rec_sum adds the current element to the result of calling itself on the rest. When the index reaches the end (the base case) it returns 0, and the answers add up on the way back.",why:"Recursion often makes code short and clear, but every call that's waiting for an inner call to finish takes memory, which you must count."},body:`**Recursion** is when a function calls **itself** on a smaller piece of the problem. A function that does this is called **recursive**. It's like Russian nesting dolls: to see the smallest doll, each doll has to open the next one inside. 🪆

Here's a recursive way to add up a list:

\`\`\`python
def rec_sum(nums, i=0):
    if i == len(nums):
        return 0
    return nums[i] + rec_sum(nums, i + 1)

print(rec_sum([4, 2, 7]))   # 13
\`\`\`

Line by line:
- \`rec_sum\` adds up \`nums\` starting from position \`i\`. Positions are called **indexes** and start at 0. \`i=0\` means *"if nobody gives an i, start at 0"*.
- \`len(nums)\` is the number of elements. \`==\` asks *"are these equal?"*. If \`i\` has reached the end, there's nothing left to add, so return 0. This stopping rule is called the **base case**: without it, the function would call itself forever.
- Otherwise: return the current element, \`nums[i]\`, **plus** the sum of everything after it, which it gets by calling itself with \`i + 1\`.

Trace it for \`[4, 2, 7]\`:

| Call | What it needs | Returns |
|---|---|---|
| rec_sum(i=0) | 4 + rec_sum(i=1) | 4 + 9 = 13 |
| rec_sum(i=1) | 2 + rec_sum(i=2) | 2 + 7 = 9 |
| rec_sum(i=2) | 7 + rec_sum(i=3) | 7 + 0 = 7 |
| rec_sum(i=3) | base case | 0 |

Read the "Returns" column **from the bottom up**: the deepest call finishes first, and each answer flows back up. 🪜

Notice something: when \`rec_sum(i=0)\` starts, it can't finish until \`rec_sum(i=1)\` is done, which can't finish until \`rec_sum(i=2)\` is done... They're all **waiting at the same time**. And waiting takes memory.`,words:["recursion","recursive","index","len","base case"],quiz:{q:"What is the base case in `rec_sum`?",options:["`return nums[i] + rec_sum(nums, i + 1)`","`i == len(nums)`, where it returns 0 without calling itself","The first call, with i = 0"],answer:1,why:"The base case is the stopping rule: when i reaches the end, return 0 without another call. Without it, the function would call itself forever."}},{emoji:"📚",title:"Why recursion costs memory: the call stack",explain:{what:"The call stack is the memory where Python keeps a stack frame for every function call that has started but not finished.",how:"Each recursive call waits for the next, so frames pile up. The maximum pile height is the recursion depth, and it counts as space: n levels deep means O(n), even with no other allocations.",why:"People forget this cost because they can't see it in the code. It can also crash your program: Python's default limit is about 1,000 frames."},body:`When a function calls another function, the first one pauses and waits. Python must remember **where** it paused and **what** its variables were, so it can carry on later.

It keeps that information on the **call stack**: the memory where Python tracks every function call that has started but not finished. Each unfinished call gets a **stack frame**, like a sticky note holding its variables and where to return to. New notes go on top; the top one is removed when that call finishes. Think of a pile of plates. 🍽️

For \`rec_sum([4, 2, 7])\`, at its deepest moment the pile looks like this:

\`\`\`text
rec_sum(i=0)   waiting for rec_sum(i=1), will add 4
  rec_sum(i=1)   waiting for rec_sum(i=2), will add 2
    rec_sum(i=2)   waiting for rec_sum(i=3), will add 7
      rec_sum(i=3)   base case, returns 0
\`\`\`

**Four frames at once** for n = 3 elements. The largest number of unfinished calls stacked up at once is called the **recursion depth**. Here it's n + 1, so the space is **O(n)**, even though the function never builds a list or set!

Compare with the \`for\` loop version, \`total\`, which uses one variable: **O(1)** space. Same answer, very different memory.

| Version | Extra memory | Space |
|---|---|---|
| for loop | one variable \`s\` | O(1) |
| recursion | n + 1 stack frames | O(n) |

This isn't just theory. Python has a **recursion limit** of about 1,000 frames by default. Call \`rec_sum\` on 10,000 elements and Python stops with an **error** (its way of saying *"I can't do this"*) called \`RecursionError\`. 💥

So rule 3: **ask "how deep can the recursion go?"** and count that depth as space.`,words:["call stack","stack frame","recursion depth","recursion limit","error"],quiz:{q:"A recursive function goes n levels deep but creates no lists or sets. What's its space complexity?",options:["O(1), because it allocates nothing","O(n), because n stack frames sit on the call stack at once","O(log n)"],answer:1,why:"Every waiting call keeps a frame in memory. n levels deep means n frames at the same moment: O(n). Forgetting this is one of the most common analysis mistakes."}},{emoji:"🏷️",title:"Worked example: state it and name what dominates",explain:{what:"Practice at finishing the space analysis: give the Big-O and name the structure responsible for it.",how:"For each function, list what it builds (lists, sets) and how deep it recurses, find the biggest, and say it: 'O(n), dominated by the output list' or 'O(n), all call stack'.",why:"Naming what dominates proves you derived the answer rather than guessed it, and lets the interviewer follow your reasoning."},body:`The last step of space analysis: give the Big-O **and say what dominates it** (which structure is responsible). Let's practise on two small functions.

**Function A:**

\`\`\`python
def squares_of_evens(nums):
    out = []
    for x in nums:
        if x % 2 == 0:
            out.append(x * x)
    return out

print(squares_of_evens([1, 2, 3, 4]))   # [4, 16]
\`\`\`

**\`%\`** gives the remainder after division: \`x % 2 == 0\` means *"x divides by 2 exactly"*, so x is even. \`x * x\` is x times x.

| Step | Question | Answer |
|---|---|---|
| Time | elements × work each | n × constant = **O(n)** (append is about O(1) on average) |
| Space | what did I build? | \`out\` can hold up to n items if every number is even |
| Result | | **O(n) space, dominated by the output list** |
| Convention | if the required output isn't counted | O(1) extra space; say which you mean |

**Function B:**

\`\`\`python
def count_down(n):
    if n == 0:
        return
    count_down(n - 1)
\`\`\`

| Step | Question | Answer |
|---|---|---|
| Time | how many calls? | n + 1 calls, constant work each: **O(n)** |
| Space | what did I build? | nothing... |
| Recursion depth? | each call waits for the next | n + 1 frames at the deepest point |
| Result | | **O(n) space, all of it the call stack** |

And \`count_down(5000)\` would go past Python's default limit of about 1,000 frames and crash with \`RecursionError\`.

Notice how the sentences sound: *"O(n) space, dominated by the output list"* and *"O(n) space for the recursion stack; no other allocations"*. Short, specific, impossible to misunderstand. 🎯`,words:["%"],quiz:{q:"What is the space complexity of `count_down(n)`, and what dominates it?",options:["O(1), since it builds nothing","O(n), dominated by the output","O(n), dominated by the recursion depth on the call stack"],answer:2,why:"It allocates no lists, but n + 1 calls are waiting at once at the deepest point. Those frames are the whole cost: O(n) for the call stack. It returns nothing, so there's no output list."}},{emoji:"📈",title:"Part 3: the scale check",explain:{what:"The scale check converts a Big-O label into rough real times at a thousand, a million and a billion items.",how:"Multiply out the step count for each size, then divide by about a billion steps per second. O(n²) gives a millisecond, about 15 minutes, and about 30 years.",why:"It turns abstract labels into consequences anyone can feel, and it's how you decide whether a solution is good enough for the input size you were given."},body:`Big-O gives you the **shape**. The scale check turns the shape into **time**. Rough rule: a computer does about **a billion simple steps per second**. (Python is slower, maybe 10 to 100 million per second, which only makes things worse.)

Plug in three sizes:

| n | O(n) | O(n log n) | O(n²) | O(n²) at a billion steps per second |
|---|---|---|---|---|
| 1,000 | 1,000 | 10,000 | 1 million | a thousandth of a second: instantly fine ✅ |
| 1 million | 1 million | 20 million | a trillion (10¹²) | about 15 minutes; hours in Python 😬 |
| 1 billion | 1 billion | 30 billion | 10¹⁸ | about 30 years: never finishes 💀 |

Here **10¹²** means 1 followed by 12 zeros (a trillion), and 10¹⁸ is 1 followed by 18 zeros (a billion billion).

Where do those times come from? Divide steps by a billion per second:
- 1 million ÷ 1 billion = 0.001 seconds.
- 10¹² ÷ 10⁹ = 1,000 seconds, about 17 minutes.
- 10¹⁸ ÷ 10⁹ = 10⁹ seconds, and a year is about 31.5 million seconds, so about 30 years.

Meanwhile O(n) and O(n log n) at a billion items are about 1 and 30 seconds. 🤯

The scale check is one of the most impressive things you can say, because it shows you understand what Big-O actually *means* for a real system, not just the label.`,words:["10¹²"],quiz:{q:"An O(n²) solution runs on n = 100,000 items. Roughly how many steps is that?",options:["10 billion (about 10 seconds at a billion steps per second)","100,000","100 million"],answer:0,why:"100,000 × 100,000 = 10,000,000,000 = 10 billion steps, about 10 seconds at a billion per second (and longer in Python). 100 million would be n × 1,000."}},{emoji:"🧐",title:"Let the input size decide",explain:{what:"Using the stated input size to decide whether a brute force solution is acceptable or needs replacing.",how:"Plug the interviewer's maximum n into your Big-O. If the step count is small (thousands or millions), the simple solution is fine; if it's 10¹² or more, propose an O(n log n) or O(n) version and its cost.",why:"Good engineers match effort to need. Saying 'this is fine for n = 50' shows judgement; proposing a faster version for big n shows skill."},body:`The scale check answers a practical question:

> **Is the simple solution good enough for the input size the interviewer stated?**

The most direct, try-everything solution is called **brute force**. It's usually correct but often slow. Brute force isn't automatically bad! It depends on n.

Interview problems often state **constraints**: limits on the input, like *"at most 1,000 items"* or *"up to 10 million records"*. Use them:

| Interviewer says | Your O(n²) brute force does | Verdict |
|---|---|---|
| "at most 50 items" | 50 × 50 = 2,500 steps | instantly fine; say so ✅ |
| "at most 1,000 items" | about a million steps | still instant ✅ |
| "millions of records" | about 10¹² steps | too slow: propose something faster ❌ |

When the input is small, saying *"n is at most 50, so n² is 2,500 steps, effectively instant; the simple version is fine"* is a sign of **good judgement**. Optimising something that's already instant wastes time and adds risk of mistakes.

When the input is large, propose a faster approach, usually:
- **O(n log n)**: sort first, then do one pass, or
- **O(n)**: use a set or dictionary for instant lookups,

and **state what that costs**, which is usually extra memory. (That's part 4 of the routine, coming soon.)

Even when brute force is fine, offer the faster version as a follow-up: *"If the size could grow, I'd switch to a set, at the cost of O(n) memory."* 🎯`,words:["brute force","constraint"],quiz:{q:"The interviewer says the list has at most 200 items. Your solution is O(n²). What's the best response?",options:[`"200 × 200 is 40,000 steps, which is instant, so this is fine; if n could grow I'd use a set."`,'"O(n²) is always bad, so I must rewrite it."',`"I can't analyse it without running it."`],answer:0,why:"40,000 steps take a tiny fraction of a second. Saying so, and offering the faster version for bigger inputs, shows judgement. O(n²) isn't always bad; the input size decides."}},{emoji:"🔍",title:"Worked example, version 1: brute force",explain:{what:"The brute force duplicate check: compare every pair of elements, returning True on the first match.",how:"Two nested loops pick each pair (i, j) with j after i. In the worst case that's (n − 1) + ... + 1 = n × (n − 1) ÷ 2 comparisons, using only a few variables.",why:"It's the honest starting point: O(n²) time, O(1) space. The scale check then shows exactly when it stops being acceptable."},body:`Time to run the whole routine on one problem. **Contains duplicate:** given a list of n numbers, return True if any value appears twice. A **duplicate** is a repeated value.

\`\`\`python
def has_dup_brute(nums):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] == nums[j]:
                return True
    return False

print(has_dup_brute([3, 1, 4, 1]))   # True
print(has_dup_brute([3, 1, 4]))      # False
\`\`\`

Line by line:
- **\`range(n)\`** counts 0, 1, ..., n − 1. The tool \`range()\` can also take a start: \`range(i + 1, n)\` counts from i + 1 up to n − 1.
- The outer loop picks each index \`i\`. The inner loop (a loop inside a loop, called a **nested loop**) picks every index \`j\` **after** i, so each pair is compared exactly once.
- If any pair matches, return **\`True\`** (Python's "yes"). If no pair ever matches, return **\`False\`** ("no").

**Time.** Count comparisons for n = 4 in the **worst case** (the unluckiest input: no duplicates, so nothing stops early):

| i | j values | comparisons |
|---|---|---|
| 0 | 1, 2, 3 | 3 |
| 1 | 2, 3 | 2 |
| 2 | 3 | 1 |
| 3 | none | 0 |

Total: 3 + 2 + 1 = **6**. In general it's (n − 1) + (n − 2) + ... + 1 = **n × (n − 1) ÷ 2**. Check: 4 × 3 ÷ 2 = 6 ✅. Drop the "÷ 2" and the smaller part: **O(n²) time, worst case**.

**Space.** The input doesn't count. We allocate \`n\`, \`i\` and \`j\`: three numbers, whatever the list size. **O(1) space.**

**Scale check.** n × (n − 1) ÷ 2 comparisons:
- 1,000 items: about 500,000. Fine. ✅
- 1 million: about 500 billion. Too slow. ❌
- 1 billion: about 5 × 10¹⁷. Never. 💀`,words:["duplicate","range()","nested loop","True","False","worst case"],quiz:{q:"How many comparisons does `has_dup_brute` make on 5 distinct numbers?",options:["25","10","5"],answer:1,why:"4 + 3 + 2 + 1 = 10, which matches 5 × 4 ÷ 2. 25 would be comparing every element with every element, including itself and each pair twice."}},{emoji:"🗂️",title:"Worked example, version 2: with a set",explain:{what:"A one-pass duplicate check that remembers every value seen so far in a set.",how:"For each value: if it's already in the set, return True; otherwise add it. A set finds items by calculating where they'd be stored, so each check and add is about O(1) on average.",why:"It drops time from O(n²) to O(n), but the set can grow to n items, so space rises from O(1) to O(n). That swap is the trade-off you must say out loud."},body:`Now the faster version, using a set to remember what we've seen:

\`\`\`python
def has_dup_set(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

print(has_dup_set([3, 1, 4, 1]))   # True
\`\`\`

Line by line:
- \`seen = set()\` makes an empty set.
- For each value, ask: is it already in \`seen\`? If yes, it's a duplicate: return True.
- Otherwise \`.add(x)\` puts it in the set, and we move on.

Wait: isn't \`x in seen\` a hidden loop? Not for a set! \`in\` on a **list** checks items one by one, but a set works out **where** an item would be stored by doing a quick calculation on the value itself, then looks only there. Like a coat check: give your ticket number and they go straight to that hook. So checking and adding are each about **O(1) on average** (occasionally slower, but rarely enough not to matter).

Trace on \`[3, 1, 4, 1]\`:

| Step | x | x in seen? | seen after |
|---|---|---|---|
| 1 | 3 | no | {3} |
| 2 | 1 | no | {3, 1} |
| 3 | 4 | no | {3, 1, 4} |
| 4 | 1 | **yes** | return True 🎉 |

**Time.** n elements × O(1) average work each = **O(n)**.

**Space.** In the worst case (no duplicates), \`seen\` grows to hold all n values: **O(n), dominated by the set**.

| | Brute force | With a set |
|---|---|---|
| Time | O(n²) | O(n) |
| Space | O(1) | O(n) |

Faster time, bigger memory. Hmm. That second row is going to matter... 🤔`,words:["average"],quiz:{q:"Why is `x in seen` fast when `seen` is a set but slow when it's a list?",options:["A set calculates where x would be stored and looks only there; a list checks items one by one","Sets are always shorter than lists","Lists are sorted, which slows them down"],answer:0,why:"A set jumps straight to the right spot, O(1) on average. A list has no such shortcut, so `in` scans it, O(n). Sets aren't shorter, and lists aren't automatically sorted."}},{emoji:"💾",title:"The memory bill arrives",explain:{what:"A memory scale check: estimating how many bytes a data structure needs at a thousand, a million and a billion items.",how:"Multiply the number of entries by a rough cost per entry (about 60 bytes for a number in a Python set) and compare with the RAM available (8 to 64 gigabytes on a laptop).",why:"Faster solutions often spend memory. At a billion items the set needs about 60 gigabytes, which won't fit, so memory, not time, becomes the limit."},body:`Run the scale check on the set version. Time first: a billion items is about a billion set operations. Seconds to minutes. Great! ✅

Now **memory**. Computer memory is measured in **bytes**: one byte is one tiny storage box, roughly enough for one letter of text. A **gigabyte** is about a billion bytes.

A Python set uses roughly **60 bytes per number** stored, once you include the stored numbers themselves (Python numbers carry extra bookkeeping, and the set keeps spare empty room so lookups stay fast).

| n | memory for the set (about 60 bytes each) |
|---|---|
| 1,000 | 60,000 bytes (tiny) |
| 1 million | 60 million bytes, about 60 megabytes (fine) |
| 1 billion | 60 billion bytes, about **60 gigabytes** 😱 |

A laptop typically has 8 to 64 gigabytes of RAM in total, shared with everything else running. A 60-gigabyte set **does not fit**.

So the scale check for version 2 says: *"At a billion items, the time is fine but the memory isn't."*

| n = 1 billion | Brute force | Set |
|---|---|---|
| Time | about 30 years ❌ | seconds to minutes ✅ |
| Memory | a few variables ✅ | about 60 gigabytes ❌ |

Neither is perfect at that size. That's not a failure of analysis; it's the **point** of analysis. Now you know exactly which wall each approach hits. 🧱`,words:["byte","gigabyte"],quiz:{q:"Roughly how much memory would a Python set of 100 million numbers need, at about 60 bytes each?",options:["About 6 gigabytes","About 60 gigabytes","About 600 megabytes"],answer:0,why:"100 million × 60 bytes = 6 billion bytes, about **6 gigabytes**. That might just fit on a big laptop, but 60 gigabytes (a billion items) would not."}},{emoji:"⚖️",title:"Part 4: say the trade-off out loud",explain:{what:"A trade-off is giving up one resource to gain another, usually memory for speed. You must state both halves aloud.",how:"Say exactly what you spent and what you gained: 'O(n) extra memory to bring time from O(n²) to O(n)'. Mention alternatives too, like sorting first at O(n log n) time with little extra memory if sorting in place is allowed.",why:"Quoting only the new speed hides the cost. Naming the trade-off shows you weighed it, which is what interviewers are listening for."},body:`A **trade-off** is giving up some of one thing to gain another, like paying for a taxi to save time. In code, it's usually **memory for speed**.

The sentence to say, every time:

> **"I used O(n) extra memory to bring time from O(n²) to O(n)."**

Always say **both halves**. If you only say *"it's O(n) now"*, the interviewer can't tell whether you noticed the memory cost. Saying both shows you see the whole picture, not just the headline.

There's often a third option worth mentioning: **sort first**, then check neighbours. After sorting, equal values sit next to each other, so one pass comparing each element with the next finds any duplicate.

\`\`\`python
def has_dup_sorted(nums):
    s = sorted(nums)
    for i in range(len(s) - 1):
        if s[i] == s[i + 1]:
            return True
    return False

print(has_dup_sorted([3, 1, 4, 1]))   # True  (sorted: [1, 1, 3, 4])
\`\`\`

The tool \`sorted()\` makes a new, sorted copy: \`sorted(nums)\` is a sorted copy of the list. The loop compares each element with its right-hand neighbour.

| Approach | Time | Extra space |
|---|---|---|
| brute force | O(n²) | O(1) |
| set | O(n) | O(n) |
| sort, then check neighbours | O(n log n) | O(n) for the sorted copy, or about O(1) if you may sort **in place** |

Sorting **in place** means rearranging the original list itself instead of making a copy (in Python, \`nums.sort()\`). That saves memory but changes the caller's list, so you'd ask first: *"Am I allowed to modify the input?"*

Three options, three different trade-offs. Naming them is what a senior engineer sounds like. 🎙️`,words:["trade-off","sorted()","in place"],quiz:{q:"Which sentence states the set solution's trade-off best?",options:[`"It's O(n) now."`,'"Sets are fast."','"I used O(n) extra memory to bring time from O(n²) to O(n)."'],answer:2,why:"It names what was spent (O(n) memory) and what was gained (O(n²) → O(n) time). 'It's O(n) now' hides the memory cost entirely."}},{emoji:"🌊",title:"When the trade-off stops working",explain:{what:"The memory-for-speed trade-off breaks when the data doesn't fit in memory, so you switch to approaches that use the disk or keep only a little in memory.",how:"Stream (one piece at a time, small summary), chunk (split so each piece fits; equal values go to the same chunk), sort on disk then scan neighbours, or let a database answer a query using its indexes.",why:"Real data is often far bigger than RAM. Recognising that limit, and naming a direction, shows you think about real systems, not just interview-sized inputs."},body:`The set trick assumes everything fits in RAM. When the interviewer says *"10 billion rows"*, say so plainly:

> *"A set of 10 billion entries would need hundreds of gigabytes, which won't fit in memory, so I wouldn't hold it all at once."*

Then offer a direction. The **disk** is the computer's large, slower, permanent storage (it keeps files even when the power is off), and it's far bigger than RAM. Options:

- **Stream** the data: handle it one piece at a time as it arrives, keeping only a small summary in memory (a running count, the biggest value so far). Like counting cars passing your house without photographing them all.
- **Chunk** it: split the data into pieces that each fit in memory and handle them one after another. For duplicates, split by a property so equal values land in the same chunk, such as each value's **remainder** when divided by 100 (\`x % 100\`). Then check each chunk with its own in-memory set.
- **Sort on disk** (an **external sort**): sort chunks that fit in memory, write them to disk, then combine them into one sorted file by repeatedly taking the smallest front item from the sorted pieces. Duplicates end up next to each other, and one pass finds them.
- **Use a database**: a system that stores data on disk and answers questions about it. A question to a database is called a **query**. Databases keep **indexes** (like the index at the back of a book) so they can answer without loading everything into memory.

| Data size | Sensible approach |
|---|---|
| fits easily in RAM | in-memory set |
| too big for RAM | stream, chunk, external sort, or database |

The interviewer isn't expecting a perfect big-data design. They want to see that you **notice memory as a real limit** and can name a sensible direction. 🧭`,words:["disk","stream","chunk","remainder","external sort","database","query"],quiz:{q:"Why split values into chunks by `x % 100` when looking for duplicates?",options:["It makes each number smaller","Equal values always have the same remainder, so any duplicates land in the same chunk","It sorts the data automatically"],answer:1,why:"Two equal values give the same remainder, so they're guaranteed to meet in one chunk, which can then be checked with a set that fits in memory."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Counting the input as space.** Saying "O(n) space" for a function that uses only a few variables. *Fix:* count only what you allocate.

2. **Forgetting recursion depth.** A recursive search or sum "uses no memory" in your head, but uses O(depth) on the call stack. *Fix:* ask *"how deep can the recursion go?"*

3. **Stating time only.** *Fix:* always give time **and** space, and say what dominates each.

4. **Giving the new complexity without the trade-off.** *Fix:* *"I traded O(n) memory for O(n) time instead of O(n²)."*

5. **Assuming big inputs fit in memory.** *Fix:* do a rough byte count (tens of bytes per Python entry) and compare with RAM.

6. **Missing hidden loops.** \`in\` on a list, \`min\`, \`sum\`, \`.index\` and slicing inside a loop. *Fix:* treat each as a loop when counting.

7. **Saying O(n²) is "always bad".** For a few hundred items it's fine. *Fix:* let the stated input size decide.

Quick self-test: what's wrong with this analysis?

\`\`\`python
def first_repeat(nums):
    for i in range(len(nums)):
        if nums[i] in nums[:i]:
            return nums[i]
    return None
\`\`\`

*"One loop, so O(n) time and O(1) space."* Two mistakes! \`nums[:i]\` copies up to n elements and \`in\` scans them, so it's **O(n²) time**. And each slice is a new list of up to n items, so **O(n) space**, not O(1). (\`None\` is Python's word for "nothing".) 🕵️`,words:["None"],quiz:{q:"A recursive function on a list of n items goes n levels deep and builds nothing else. A candidate says 'O(1) space'. What did they miss?",options:["The input list, which is O(n)","The call stack: n waiting frames make it O(n) space","Nothing; O(1) is correct"],answer:1,why:"The input doesn't count, but recursion depth does: n frames are in memory at once. That's the most commonly forgotten part of space analysis."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Make the analysis a **reflex** at the end of every problem, in this order:

1. *"Time is O(...) because..."* (elements touched × work per element).
2. *"Space is O(...) because..."* (what you allocated, plus recursion depth).
3. *"At a thousand items this is fine; at a million...; at a billion..."*
4. *"The trade-off is..."* (what you spent to get the speed).

**A model answer** for the duplicate problem:

> *"This is O(n) time: one pass with O(1) average set operations. Space is O(n) for the set, in the worst case when there are no duplicates. I traded that memory for time; the brute force was O(n²) time and O(1) space. At a billion items the time is fine, but the set would need tens of gigabytes, so I'd chunk the data by value or use an external sort."*

Notice it hits all four parts in about 20 seconds. ⏱️

**Follow-ups to expect:**
- *"Can you do it in O(1) space?"* Often yes, by sorting in place, at O(n log n) time. Ask whether you may modify the input.
- *"What if it's a stream you can read only once?"* You can't go back, so you keep a summary as you go.
- *"What if it doesn't fit in memory?"* Stream, chunk, sort on disk, or use a database.

Interviewers have heard thousands of *"um, O(n) I think?"* answers. A calm, four-part analysis instantly sets you apart. 💪`,words:[],quiz:{q:"Which part is missing from this answer: 'O(n) time, one pass; O(n) space for the set; fine even at a billion items for time'?",options:["The time complexity","The trade-off: what was spent (O(n) memory) to get the speed, compared with the brute force","The space complexity"],answer:1,why:"It covers time, space and a scale check, but never says what was traded. Adding 'I used O(n) memory to bring time from O(n²) to O(n)' completes it (and the scale check should mention the memory at a billion)."}},{emoji:"🏁",title:"Recap: analyse like a pro",body:`Your four-part routine, in a nutshell:

- ⏱️ **Time** = elements touched × work per element. Watch for hidden loops in built-ins (\`in\` on a list, \`min\`, \`sum\`, \`.index\`, slicing).
- 🎒 **Space** = only the extra memory **you allocate**. The input doesn't count. Sets, dictionaries and output lists count by how they grow with n.
- 📚 **Recursion uses the call stack**, so maximum recursion depth counts as space, even with nothing else allocated.
- 🏷️ **State the Big-O and name what dominates it**: *"O(n), dominated by the set."*
- 📈 **O(n²) scale check:** a thousand is about a million steps (fine), a million about 10¹² (minutes to hours), a billion about 10¹⁸ (never finishes).
- 🧐 **Let the input size decide.** If inputs are large, propose the O(n) or O(n log n) alternative and its cost.
- ⚖️ **Say the trade-off:** *"I used O(n) extra memory to bring time from O(n²) to O(n)."*
- 🌊 **It breaks when data doesn't fit in memory**: then stream, chunk, sort on disk, or use a database.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! For the set-based duplicate check, which full analysis is right?",options:["O(n) time, O(n) space dominated by the set; traded memory for speed; at a billion items the set won't fit in RAM","O(n²) time, O(1) space","O(n) time, O(1) space, because the input doesn't count"],answer:0,why:"The set makes time O(n) but can hold n values, so space is O(n). The input not counting doesn't help, because the set is something you built. And at a billion items, memory is the wall."}}],glossary:[{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"solution",meaning:"The code you write to solve a problem."},{term:"Big-O",meaning:"A label for how work or memory grows as the input grows, keeping only the fastest-growing part. Written like O(n)."},{term:"n",meaning:"The size of the input, usually how many items are in a list."},{term:"O(1)",meaning:"Stays the same no matter how big the input is."},{term:"O(n)",meaning:"Grows in step with the input: twice the items, twice the work."},{term:"O(n log n)",meaning:"n multiplied by log n: the typical cost of sorting. About 20 million steps for a million items."},{term:"O(n²)",meaning:"Grows like n times n: ten times the input means a hundred times the work."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 10 for a thousand, 20 for a million, 30 for a billion."},{term:"sorting",meaning:"Putting a list in order, smallest to largest. Good sorting takes O(n log n) steps."},{term:"time complexity",meaning:"The Big-O of how many basic steps your code takes."},{term:"step",meaning:"One small action, like an addition or a comparison, whose cost doesn't depend on the input size."},{term:"space complexity",meaning:"The Big-O of the extra memory your code needs beyond its input."},{term:"memory",meaning:"The computer's fast working storage, where it keeps information while a program runs."},{term:"RAM",meaning:"Another name for the computer's fast working memory. A laptop typically has 8 to 64 gigabytes."},{term:"element",meaning:"One item in a list."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def total(nums):"},{term:"list",meaning:"An ordered collection of values, written with square brackets like [4, 2, 7]."},{term:"variable",meaning:"A named box that holds a value, like s = 0."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for x in nums: that runs the indented lines once for each item, in order."},{term:"+=",meaning:"Shorthand for 'add to what's already there'. s += x means s = s + x."},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"built-in",meaning:"A tool that comes ready-made with Python, like len, min or sum. Some secretly loop over a whole list."},{term:"in",meaning:"The Python word that asks 'is this in there?'. On a list it checks items one by one; on a set it's instant on average."},{term:"min",meaning:"A Python tool that finds the smallest value, by looking at every item."},{term:"sum",meaning:"A Python tool that adds up every number in a list, by looking at every item."},{term:"method",meaning:"A tool attached to a value and used with a dot, like nums.index(x) or seen.add(x)."},{term:"slice",meaning:"A copy of part of a list: nums[a:b] is a new list of the items from position a up to, not including, b."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"append",meaning:"Add an item to the end of a list: out.append(x). About O(1) on average."},{term:"auxiliary space",meaning:"The extra memory a solution sets aside for itself, not counting the input. Usually what 'space complexity' means in interviews."},{term:"allocate",meaning:"Reserve some memory for something new, like a new list or set."},{term:"set",meaning:"A Python collection of unique items that can answer 'is x in here?' in about O(1) on average."},{term:"dictionary",meaning:"A Python collection that pairs each key with a value, like a word with its meaning, and finds keys fast."},{term:"key",meaning:"The thing you look up in a dictionary, like the word whose meaning you want."},{term:"output",meaning:"The answer a function hands back, such as a list of results."},{term:"recursion",meaning:"When a function calls itself on a smaller piece of the problem."},{term:"recursive",meaning:"Using recursion: a recursive function is one that calls itself."},{term:"index",meaning:"An item's position number in a list, counting from 0. (A database index is different: a lookup guide, like the index at the back of a book.)"},{term:"len",meaning:"A Python tool that gives how many items a list has: len([4, 2, 7]) is 3."},{term:"base case",meaning:"The stopping rule in recursion: the simple case answered directly, without calling the function again."},{term:"call stack",meaning:"The memory where Python keeps track of every function call that has started but not finished."},{term:"stack frame",meaning:"One entry on the call stack: the notes for one unfinished call, holding its variables and where to return to."},{term:"recursion depth",meaning:"The largest number of unfinished calls stacked up at once during recursion."},{term:"recursion limit",meaning:"The maximum recursion depth Python allows, about 1,000 by default. Going deeper causes a RecursionError."},{term:"error",meaning:"A message the computer gives when it can't carry out an instruction. The program stops unless the error is handled."},{term:"%",meaning:"Python's remainder sign: 7 % 2 is 1, because 7 divided by 2 leaves 1 over."},{term:"10¹²",meaning:"1 followed by 12 zeros: a trillion. 10¹⁸ is 1 followed by 18 zeros."},{term:"brute force",meaning:"The most direct, try-everything solution. Usually correct, often slow."},{term:"constraint",meaning:"A stated limit on the input, such as 'at most 1,000 items'."},{term:"duplicate",meaning:"A value that appears more than once."},{term:"range()",meaning:"A Python tool that counts: range(n) gives 0 up to n − 1, and range(a, b) gives a up to b − 1."},{term:"nested loop",meaning:"A loop written inside another loop. Their step counts multiply."},{term:"True",meaning:"Python's word for 'yes' or 'true'."},{term:"False",meaning:"Python's word for 'no' or 'not true'."},{term:"worst case",meaning:"The input of a given size that makes an algorithm do the most work. The safe default to quote."},{term:"average",meaning:"Here: the typical cost over many operations. A set lookup is O(1) on average, though an occasional one can be slower."},{term:"byte",meaning:"One tiny storage box in memory, roughly enough for one letter of text."},{term:"gigabyte",meaning:"About a billion bytes. A laptop typically has 8 to 64 gigabytes of RAM."},{term:"trade-off",meaning:"Giving up some of one thing to gain another, usually extra memory in exchange for speed."},{term:"sorted()",meaning:"A Python tool that returns a new, sorted copy of a list: sorted([3, 1, 2]) gives [1, 2, 3]."},{term:"in place",meaning:"Changing the original list itself instead of making a copy, which saves memory but alters the caller's data."},{term:"disk",meaning:"The computer's large, slower, permanent storage, which keeps files even when the power is off."},{term:"stream",meaning:"Handle data one piece at a time as it arrives, keeping only a small summary in memory."},{term:"chunk",meaning:"A piece of a large dataset small enough to fit in memory. Chunking means handling the pieces one after another."},{term:"remainder",meaning:"What's left over after division: 17 divided by 5 is 3 remainder 2."},{term:"external sort",meaning:"Sorting data too big for memory: sort chunks, write them to disk, then combine them into one sorted file."},{term:"database",meaning:"A system that stores data on disk and answers questions about it, using indexes so it doesn't need everything in memory."},{term:"query",meaning:"A question asked of a database, such as 'which values appear more than once?'."},{term:"None",meaning:"Python's word for 'nothing' or 'no value'."}]};export{e as default};
