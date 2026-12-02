const e={id:"arrays-prefix-sums-inplace",unitId:"arrays-strings",order:2,title:"Prefix sums and in-place techniques",summary:"Two array techniques turn many slow interview answers into fast ones. A prefix-sum array stores running totals once, so the sum of any range becomes a single subtraction. The write-pointer technique edits an array in place with two indexes, so you remove or rearrange elements without allocating a second array, at the price of destroying the original input.",keyPoints:["pre[i] is the total of the first i elements (pre[0] = 0), so the sum of nums[l..r] inclusive is pre[r + 1] - pre[l].","Building pre takes one O(n) pass; after that every range query is O(1). The cost is O(n) extra memory.","The extra leading 0 slot means a range starting at index 0 needs no special case.","Cues for prefix sums: 'sum of a subarray', 'range sum query', 'many queries', 'pivot or equilibrium index'.","Write pointer: read visits every index; write only moves forward when an element is kept. The first write slots are the answer and write is the new length.","Slots after write are leftover garbage, and the caller's original array has been changed.","Before mutating, ask 'Am I allowed to modify the input?'. If not, build a new list with O(n) extra space."],body:"",resources:[{title:"NeetCode roadmap: Arrays & Hashing",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Prefix sums (USACO Guide)",url:"https://usaco.guide/silver/prefix-sums",type:"article",free:!0},{title:"Tech Interview Handbook: Array cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/array/",type:"article",free:!0}],video:{youtubeId:"PhgtNY_-CiY",title:"Prefix Sums - Problems, Code in C++ & Python",channel:"Errichto Algorithms"},check:[{q:"Explain why a prefix-sum array lets you answer the sum of any range l..r in O(1), and why the array is built with one extra slot at index 0.",rubric:["pre[i] stores the total of the first i elements, so the sum of l..r inclusive is pre[r+1] minus pre[l]","Every range sum becomes a single subtraction after one O(n) pass to build the array","The leading zero slot means a range starting at index 0 needs no special case because pre[0] is 0","The trade-off is O(n) extra memory in exchange for O(1) per query"]},{q:"Walk through the write-pointer technique on the array [3, 1, 3, 2] when removing every 3. Say where read and write are after each step and what the array looks like at the end.",rubric:["read scans every index; write only advances when an element is kept","Step by step: 3 skipped (write stays 0); 1 kept at index 0 (write 1); 3 skipped; 2 kept at index 1 (write 2)","The first write elements [1, 2] are the answer and write equals the new length, 2","Elements beyond write are garbage and the input has been mutated"]},{q:"When would you refuse to use the in-place write-pointer approach even though it saves memory? What question do you ask the interviewer first?",rubric:["In-place destroys the original input, so it is wrong if the caller still needs the data or the input is shared or read-only","Ask whether mutating the input is allowed before committing to it","If not allowed, use a new output list at O(n) extra space, or note that order constraints may rule out some in-place tricks","State the trade-off aloud: O(1) extra space versus preserving the input"]}],bites:[{emoji:"🛒",title:"The manager with a thousand questions",body:`Picture a small shop. Every evening someone writes down how much money came in that day: day 1, day 2, all the way to day 30.

The manager loves questions. *"How much did we take from the 5th to the 12th?"* Then *"What about the 3rd to the 28th?"* Then another. And another.

The obvious way to answer is to add up the days one by one each time. One question over 26 days means 26 additions. A thousand questions could mean tens of thousands of additions. Your calculator finger is crying. 😩

A smarter assistant adds one extra column to the notebook: **"total so far"**. By the end of day 1, by the end of day 2, by the end of day 3, and so on. Now *"5th to 12th"* is just **total by day 12 minus total by day 4**. One subtraction, however long the stretch of days. 🤯

That running-total trick is the first idea in this lesson. The second idea is about tidying a **list** (an ordered collection of values) *without* fetching a second sheet of paper: crossing things out and shuffling the rest up, right there on the same page.

**By the end you'll be able to:**
- build a running-total list and use it to answer *"sum from here to there"* with one subtraction,
- explain why that list starts with a lonely 0,
- tidy a list on the spot using two moving markers, tracing every step by hand,
- and know when tidying on the spot is a *bad* idea, and the question to ask first in a job **interview**.

Every word gets explained the first time it appears. Let's go! 🚀`,words:["list","interview"],quiz:{q:"Days 1 to 4 took 100 in total and days 1 to 12 took 340. How much came in from day 5 to day 12?",options:["440","240","340"],answer:1,why:"Days 5 to 12 are *everything up to day 12* minus *everything up to day 4*: 340 − 100 = 240. Adding them (440) would count days 1 to 4 twice."}},{emoji:"📦",title:"Lists, positions and the counting-from-zero quirk",explain:{what:"An array is a row of values stored side by side; Python calls it a list. Each value (an element) has a position number called its index, starting at 0.",how:"You write `nums = [3, -1, 4, 1, 5]` to make one, and `nums[2]` to read the element at index 2. The computer calculates where that box is and opens it directly.",why:"Both techniques in this lesson are built entirely out of reading and writing list positions by index, so you need to be fluent in 'index 0 is the first element' before anything else makes sense."},body:`A computer keeps a list of numbers in a row of storage boxes sitting side by side, rather like numbered lockers in a corridor. Computer people call that row an **array**. In the language this course uses, it's simply called a list.

That language is **Python**: a **programming language**, meaning a set of words and rules for writing instructions a computer can follow. Instructions written in it are called **code**. In Python you write a list with square brackets:

\`\`\`python
nums = [3, -1, 4, 1, 5]
print(nums[0])    # shows: 3
print(nums[2])    # shows: 4
\`\`\`

Line 1 makes a list of five numbers and gives it the name \`nums\`. Line 2 asks for the item at position 0 and shows it on screen: \`print(...)\` means *"show this"*. Anything after a \`#\` is a **comment**, a note for humans that the computer ignores.

Some words you'll use constantly:

- **Element**: one item in the list. The 4 above is an element.
- **Index**: an element's position number. Computers count from **0**, so the first element is at index 0, the second at index 1.
- **n**: shorthand for *"how many elements there are"*. Here n = 5, so the indexes run 0 to 4.

Why start at 0? Think of the index as *"how many steps from the start"*. The first element is zero steps in.

\`\`\`text
index:   0   1   2   3   4
nums:  [ 3, -1,  4,  1,  5 ]
\`\`\`

Reading the element at any index is instant: the computer works out exactly which box to open with one quick sum, so it never walks past the others.`,words:["array","Python","programming language","code","print","comment","element","index","n"],quiz:{q:"In `nums = [3, -1, 4, 1, 5]`, what is `nums[3]`?",options:["4","1","5"],answer:1,why:"Count from 0: index 0 is 3, index 1 is −1, index 2 is 4, index 3 is **1**. Picking 4 is the classic mistake of counting from 1."}},{emoji:"🎯",title:"What's a range query?",explain:{what:"A range-sum query asks for the total of the elements from index l to index r, inclusive (both ends count).",how:"You pick the left index l and the right index r, then add up every element from l through r. A range is also called a subarray.",why:"Interview problems love this shape: 'sum of a subarray', 'range sum query'. If you don't pin down what 'inclusive' means, you'll be off by one element and get the wrong answer."},body:`Back to the shop. *"How much from the 5th to the 12th?"* is a question about a stretch of neighbouring days. Lists have the same idea.

A **range** is a run of neighbouring elements, with no gaps, like indexes 1 to 3. Another name for it is a **subarray** (a smaller array sitting inside the big one). We usually call the left end \`l\` and the right end \`r\`.

We'll always say the range is **inclusive**, which means *both ends count*. So "1 to 3 inclusive" means indexes 1, 2 and 3. Not 1 and 2. Not 2 and 3. All three.

A **query** is a question you ask of some data (several of them are **queries**). A **range-sum query** asks: *"what is the total of the elements from index l to index r?"* We'll write it as \`sum(l..r)\`.

Let's answer one by hand with our list:

\`\`\`text
index:   0   1   2   3   4
nums:  [ 3, -1,  4,  1,  5 ]
             ^-------^
             l=1     r=3
\`\`\`

\`sum(1..3)\` = nums[1] + nums[2] + nums[3] = −1 + 4 + 1 = **4**.

And \`sum(0..4)\` is the whole list: 3 − 1 + 4 + 1 + 5 = **12**.

Notice how many additions each one needed: the first touched 3 elements, the second touched all 5. The longer the range, the more work. Hold that thought, because it's exactly the problem we're about to fix. 🔧`,words:["range","subarray","inclusive","query","queries"],quiz:{q:"For `nums = [3, -1, 4, 1, 5]`, what is `sum(2..4)` (inclusive)?",options:["10","5","9"],answer:0,why:"Indexes 2, 3 and 4 hold 4, 1 and 5. 4 + 1 + 5 = **10**. Answering 5 means you forgot that both ends count."}},{emoji:"🐢",title:"The slow way, in code",explain:{what:"The naive approach: answer each range-sum query by looping over the range and adding up each element.",how:"A `for` loop walks `i` from l to r (using `range(l, r + 1)`), adding `nums[i]` to a running total with `+=`, then the function returns the total.",why:"It's correct and easy to write, so it's the right thing to mention first in an interview, but the work grows with the length of the range, and you repeat it all for every single query."},body:"Here's the obvious way to answer a range-sum query in Python. First, three building blocks:\n\n- A **variable** is a name that holds a value, like a labelled jar. `total = 0` puts 0 in a jar called `total`.\n- A **function** is a named, reusable recipe. You create one with **`def`**, give it inputs in brackets, and it hands back an answer with **`return`**.\n- A **loop** repeats some lines. A **for loop** (it starts with the word `for`) runs the indented lines once for each value it's given.\n\n```python\ndef range_sum_naive(nums, l, r):\n    total = 0\n    for i in range(l, r + 1):\n        total += nums[i]\n    return total\n\nprint(range_sum_naive([3, -1, 4, 1, 5], 1, 3))   # shows: 4\n```\n\nLine by line:\n1. `def range_sum_naive(nums, l, r):` creates a function with three inputs: the list and the two ends.\n2. `total = 0` starts a running total at zero.\n3. `for i in range(l, r + 1):` makes `i` take each index from l up to r. The tool `range()` counts: `range(a, b)` goes from `a` up to *but not including* `b`, so we write `r + 1` to make r itself count.\n4. `total += nums[i]` adds the element at index `i` to the total. **`+=`** is shorthand for *\"add this to what I already have\"*: `total = total + nums[i]`.\n5. `return total` hands the answer back.\n\nTracing `sum(1..3)`:\n\n| i | nums[i] | total after |\n|---|---|---|\n| start | | 0 |\n| 1 | −1 | −1 |\n| 2 | 4 | 3 |\n| 3 | 1 | 4 |\n\nIt works! But one query over the whole list touches every element. And the manager never asks just once... 😬",words:["variable","function","def","return","loop","for loop","range()","+="],quiz:{q:"Why does the loop use `range(l, r + 1)` instead of `range(l, r)`?",options:["Because `range` stops just *before* its second number, so `r + 1` makes index r included","Because Python counts from 1","To skip the first element"],answer:0,why:"`range(1, 4)` gives 1, 2, 3. It never includes its stopping number. Writing `r + 1` makes the range inclusive of r. Python does count from 0, so the second option is backwards."}},{emoji:"📈",title:"Big-O: how the cost grows",explain:{what:"Big-O is a label for how the amount of work grows as the input grows.",how:"Count the steps on the input, then keep only the overall shape: O(1) means the steps don't depend on n; O(n) means they grow in step with n; O(n × q) means n steps for each of q queries.",why:"It lets you compare ideas on paper and predict what happens at a million or a billion items, without needing a stopwatch. Interviewers ask for it on almost every question."},body:`How slow is "slow"? Seconds depend on the computer, so programmers ask a better question: **when the input grows, how much more work does this take?** The label for the answer is **Big-O** (said "big oh").

- **O(1)** ("O of one"): the work stays the **same** no matter how big the list is. Like pressing one lift button whether you want floor 2 or floor 200.
- **O(n)** ("O of n"): the work grows **in step with n**. Double the elements, double the work.
- **O(n × q)**: n work for each of q queries. Here **q** just means *"how many queries"*.

Let's count the naive approach. One query can cover the whole list, so it may add up to n elements: that's **O(n) per query**. The manager asks q questions, so the total is up to **n × q** additions.

Now scale it, letting q equal n:

| n (and q) | Naive: n × q additions |
|---|---|
| 1,000 | 1,000 × 1,000 = 1 million |
| 1 million | 1 million × 1 million = 1 trillion |
| 1 billion | a billion billion (1 followed by 18 zeros) |

A computer does very roughly a billion simple steps a second. A trillion additions is about 17 minutes. A billion billion would take about 30 years. 💀

So the naive way is fine for one question and hopeless for a million. We need each query to cost the same tiny amount whatever the range: O(1).`,words:["Big-O","O(1)","O(n)","O(n × q)"],quiz:{q:"A list has 1 million elements and you get 1,000 queries, each covering the whole list. Roughly how many additions does the naive way do?",options:["1 million","1 billion","1,001,000"],answer:1,why:"Each query adds up to 1 million elements, and there are 1,000 queries: 1,000,000 × 1,000 = **1 billion**. 1,001,000 would be the cost of a smarter method that does the work once."}},{emoji:"💡",title:"The running-total idea",explain:{what:"A prefix-sum array `pre` stores running totals: `pre[i]` is the total of the first i elements, with `pre[0] = 0`.",how:"Fill it left to right with `pre[i + 1] = pre[i] + nums[i]`. Then any range sum is `pre[r + 1] − pre[l]`: the first r + 1 elements minus the first l elements.",why:"The shared starting part cancels out in the subtraction, so every range sum becomes one subtraction, O(1), no matter how long the range is."},body:`Remember the shop's "total so far" column? Let's build it for a list.

A **prefix** is the first part of something. The prefix of length 3 of \`[3, -1, 4, 1, 5]\` is \`[3, -1, 4]\`. A **prefix sum** is the total of a prefix. A **prefix-sum array** stores the prefix sum for *every* length. We'll call it \`pre\`.

Here's the precise definition, and it's worth reading twice:

> **\`pre[i]\` is the total of the first i elements.**

Not "up to index i". *The first i elements*, which are indexes 0 to i − 1. So:

- \`pre[0]\` = total of the first **zero** elements = **0**.
- \`pre[1]\` = nums[0].
- \`pre[2]\` = nums[0] + nums[1].
- ... up to \`pre[n]\`, the total of the whole list.

That's n + 1 slots, **one more** than \`nums\` has. Each slot is the previous one plus the next element:

> \`pre[i + 1] = pre[i] + nums[i]\`

Now the magic. The sum from l to r is *"the first r + 1 elements"* minus *"the first l elements"*:

> **\`sum(l..r) = pre[r + 1] − pre[l]\`**

Why does this work? Both totals contain exactly the same elements at the start (indexes 0 to l − 1). Subtracting cancels them out, leaving only indexes l to r. Just like the shop: total by day 12 minus total by day 4 leaves days 5 to 12.

Two lookups and one subtraction. The range could be 3 elements or 3 billion: the work doesn't change. That's **O(1) per query**. 🎉`,words:["prefix","prefix sum","prefix-sum array"],quiz:{q:"Using `pre`, which expression gives `sum(2..5)` (indexes 2 to 5 inclusive)?",options:["pre[5] − pre[2]","pre[5] − pre[1]","pre[6] − pre[2]"],answer:2,why:"The first 6 elements (indexes 0 to 5) minus the first 2 (indexes 0 and 1) leaves indexes 2 to 5. `pre[5] − pre[2]` would drop index 5, because pre[5] only covers indexes 0 to 4."}},{emoji:"🧮",title:"Worked example: build it, then ask it things",explain:{what:"A full hand trace of building a prefix-sum array and answering three queries with it.",how:"Start with n + 1 zeros; for each index i, write pre[i] + nums[i] into slot i + 1. Then answer each query with pre[r + 1] − pre[l] and check it by adding by hand.",why:"Tracing one small example step by step is how you convince yourself (and an interviewer) the formula is right, including the awkward cases: a range at index 0 and a one-element range."},body:`Let's build \`pre\` for \`nums = [3, -1, 4, 1, 5]\` (n = 5) one step at a time. We start with six zeros (n + 1 slots), then fill each slot with *previous slot + next element*.

| Step | i | nums[i] | pre[i + 1] = pre[i] + nums[i] | pre so far |
|---|---|---|---|---|
| start | | | | \`[0, 0, 0, 0, 0, 0]\` |
| 1 | 0 | 3 | 0 + 3 = 3 | \`[0, 3, 0, 0, 0, 0]\` |
| 2 | 1 | −1 | 3 + (−1) = 2 | \`[0, 3, 2, 0, 0, 0]\` |
| 3 | 2 | 4 | 2 + 4 = 6 | \`[0, 3, 2, 6, 0, 0]\` |
| 4 | 3 | 1 | 6 + 1 = 7 | \`[0, 3, 2, 6, 7, 0]\` |
| 5 | 4 | 5 | 7 + 5 = 12 | \`[0, 3, 2, 6, 7, 12]\` |

Read the finished row as sentences: "the first 0 elements total 0, the first 1 total 3, the first 2 total 2, the first 3 total 6", and so on.

Now the queries:

**\`sum(1..3)\`** = pre[3 + 1] − pre[1] = pre[4] − pre[1] = 7 − 3 = **4**.
Check by hand: −1 + 4 + 1 = 4. ✅

**\`sum(0..2)\`** = pre[3] − pre[0] = 6 − 0 = **6**.
Check: 3 + (−1) + 4 = 6. ✅ Notice the range starting at index 0 needed no special treatment.

**\`sum(4..4)\`** (a single element) = pre[5] − pre[4] = 12 − 7 = **5**.
Check: nums[4] is 5. ✅

Building took 5 additions, one per element. Each query after that took one subtraction, however wide the range. Build once, ask forever. 🔁`,words:[],quiz:{q:"With `pre = [0, 3, 2, 6, 7, 12]`, what is `sum(2..4)`?",options:["10","5","9"],answer:0,why:"pre[4 + 1] − pre[2] = 12 − 2 = **10**. Check: 4 + 1 + 5 = 10. Getting 5 would come from pre[5] − pre[4], which is only index 4."}},{emoji:"0️⃣",title:"Why the lonely zero at the front?",explain:{what:"The extra slot `pre[0] = 0` stands for 'the total of the first zero elements'.",how:"Because of it, a range starting at index 0 becomes pre[r + 1] − pre[0] = pre[r + 1] − 0, so the one formula pre[r + 1] − pre[l] covers every range.",why:"Without it you'd need inc[l − 1], which becomes inc[−1] when l is 0. In Python that silently means the last element and gives a wrong answer, unless you add a special case."},body:'Why not skip the zero and store "the sum up to *and including* index i"? Call that version `inc`. For our list, `inc = [3, 2, 6, 7, 12]`. Then the formula would be:\n\n> `sum(l..r) = inc[r] − inc[l − 1]`\n\nLooks fine. Try `sum(1..3)`: inc[3] − inc[0] = 7 − 3 = 4. ✅\n\nNow try a range starting at the very beginning, `sum(0..2)`: inc[2] − inc[**−1**]. What on earth is index −1?\n\nHere\'s a nasty Python surprise. A **negative index** counts from the **end**: `inc[-1]` means *"the last element"*, which is 12. So Python happily computes 6 − 12 = **−6**. The right answer is 6. No crash, no warning, just a wrong number. 😱\n\nTo avoid that you\'d need an **`if`** (a line that only runs its indented code when a condition is true): *"if l is 0, just return inc[r]"*. That extra rule is called a **special case**, and special cases are where mistakes hide.\n\nThe leading zero makes the problem vanish. With `pre`, a range starting at 0 is `pre[r + 1] − pre[0]` = `pre[r + 1] − 0`. The same formula works for every range, with no `if` at all.\n\nRanges at the very start or end of a list are called **edge cases**: unusual inputs at the boundaries. Saying *"I put a 0 at index 0 so ranges starting at the beginning need no special case"* in an interview shows you\'ve thought about them. 🧠',words:["negative index","if","special case","edge case"],quiz:{q:"Using `inc = [3, 2, 6, 7, 12]` (sum up to and including i), what does Python compute for `inc[1] - inc[-1]`?",options:["An error message","2 − 12 = −10","2 − 0 = 2"],answer:1,why:"Index −1 means the last element in Python, so it's 2 − 12 = −10. There's no error, which is exactly why this hidden mistake is dangerous."}},{emoji:"🐍",title:"Prefix sums in Python, line by line",explain:{what:"Two functions: `build_prefix` makes the prefix-sum list once, and `range_sum` answers any query with one subtraction.",how:"`build_prefix` makes n + 1 zeros, then uses `enumerate` to visit each index and element, writing `pre[i] + x` into slot `i + 1`. `range_sum` returns `pre[r + 1] - pre[l]`.",why:"Splitting 'build' from 'ask' is the whole point: the slow part happens once, and each of the many queries is instant."},body:"Here's the whole technique as two short functions:\n\n```python\ndef build_prefix(nums):\n    pre = [0] * (len(nums) + 1)\n    for i, x in enumerate(nums):\n        pre[i + 1] = pre[i] + x\n    return pre\n\ndef range_sum(pre, l, r):          # inclusive l..r\n    return pre[r + 1] - pre[l]\n\nnums = [3, -1, 4, 1, 5]\npre = build_prefix(nums)\nprint(pre)                  # [0, 3, 2, 6, 7, 12]\nprint(range_sum(pre, 1, 3)) # 4  (-1 + 4 + 1)\nprint(range_sum(pre, 0, 4)) # 12 (whole list)\nprint(range_sum(pre, 0, 0)) # 3\n```\n\nLine by line:\n- **`len(nums)`** gives the length of the list (here 5).\n- `[0] * (len(nums) + 1)` makes a list of n + 1 zeros: `[0, 0, 0, 0, 0, 0]`. So `pre[0]` is already the 0 we want.\n- **`enumerate(nums)`** hands the loop each index together with its element: (0, 3), then (1, −1), and so on. `for i, x in ...` puts the index in `i` and the element in `x`.\n- `pre[i + 1] = pre[i] + x` writes the running total into the next slot, exactly like the table in the worked example.\n- `return pre` hands back the finished list.\n- `range_sum` is the one-line formula. Notice it takes `pre`, not `nums`: you **build once**, then pass `pre` to every query.\n\nThe last four lines try it out. The outputs match our hand trace: `[0, 3, 2, 6, 7, 12]`, then 4, 12 and 3. The last one, `range_sum(pre, 0, 0)`, is a one-element range at index 0: two edge cases in one test, and it still works. ✅",words:["len","enumerate"],quiz:{q:"What does `build_prefix([2, 4, -3, 5])` return?",options:["[2, 6, 3, 8]","[0, 2, 6, 3, 8]","[0, 2, 4, -3, 5]"],answer:1,why:"Start with 0, then keep adding: 0, 0+2=2, 2+4=6, 6−3=3, 3+5=8. The leading 0 is always there, so the answer has n + 1 = 5 slots. The first option forgot it."}},{emoji:"⚖️",title:"What it costs: time versus memory",explain:{what:"The cost of prefix sums: O(n) time to build, O(1) per query, and O(n) extra space for the `pre` list.",how:"Building does one addition per element (n). Each query does two lookups and one subtraction. Over q queries that's about n + q steps instead of n × q. The pre list stores n + 1 numbers.",why:"Every speed-up has a price. Naming the trade-off, memory for speed, is what interviewers listen for, and at a billion elements the extra memory is several gigabytes, so it's a real decision."},body:`Let's count, rather than just claim.

**Building:** one pass over n elements, one addition each. That's n additions: **O(n)** time.

**Each query:** two lookups and one subtraction, whatever the range: **O(1)**.

**Total for q queries:** about n + q steps, written **O(n + q)**, instead of the naive n × q.

| n (and q = n) | Naive: n × q | Prefix: about n + q |
|---|---|---|
| 1,000 | 1 million | 2,000 |
| 1 million | 1 trillion | 2 million |
| 1 billion | a billion billion (never finishes) | 2 billion (seconds) |

From "about 30 years" to "a couple of seconds". 🚀

But nothing is free. The computer's **memory** is where it keeps information while working. Memory your solution uses on top of the input it was given is called **extra space**. The \`pre\` list holds n + 1 numbers, so it costs **O(n) extra space**.

How big is that? A computer stores each whole number (an **integer**) in a few storage boxes called **bytes**; a common size is 8 bytes. A billion integers × 8 bytes is about 8 gigabytes (8 billion bytes), and Python's numbers take even more room than that.

So here's the trade-off sentence to say out loud:

> **"O(n) extra memory buys O(1) per query."**

With a few queries on a giant list, that memory might not be worth it. With millions of queries, it's a bargain. Asking *"how many queries will there be?"* shows you're weighing it, not just reciting.`,words:["memory","extra space","integer","byte"],quiz:{q:"You have n = 1 million and q = 1 million queries. Roughly how many steps does the prefix-sum approach take in total?",options:["About 2 million","About 1 trillion","About 1 million"],answer:0,why:"About n steps to build plus q steps to answer: 1 million + 1 million = **2 million**. A trillion is the naive n × q cost."}},{emoji:"🔦",title:"Spotting the pattern (and a cousin)",explain:{what:"A pivot index is a position where the sum of everything to its left equals the sum of everything to its right.",how:"Compute the grand total once. Walk left to right keeping a running left total; the right side is total − left − current element. Stop when they match.",why:"It shows prefix-sum thinking without storing the whole prefix list: a running total plus a grand total gives O(n) time and O(1) extra space."},body:`When should prefix sums pop into your head? Listen for these phrases:

- *"sum of a subarray"*
- *"range sum query"*
- *"many queries on a list that doesn't change"*
- *"pivot index"* or *"equilibrium index"*

A **pivot index** is a position where the total of everything to its **left** equals the total of everything to its **right** (the element itself counts on neither side). Picture a see-saw balancing on that element.

You don't even need the full \`pre\` list for this one, just a running left total and the grand total. Everything to the right of i is *total − left − nums[i]*.

\`\`\`python
def pivot_index(nums):
    total, left = sum(nums), 0
    for i, x in enumerate(nums):
        if left == total - left - x:
            return i
        left += x
    return -1

print(pivot_index([1, 7, 3, 6, 5, 6]))  # 3  (1+7+3 = 11 = 5+6)
print(pivot_index([1, 2, 3]))           # -1
\`\`\`

- \`sum()\` adds up a whole list, so \`sum(nums)\` is the grand total, computed once (here 28). \`left\` starts at 0 because nothing is left of index 0.
- For each element, \`==\` asks *"are these equal?"*. If left equals right, we've found the pivot and return its index.
- Otherwise we add the current element to \`left\` before moving on.
- \`return -1\` means *"no pivot exists"*.

Trace: i = 0: left 0, right 28 − 0 − 1 = 27. i = 1: left 1, right 20. i = 2: left 8, right 17. i = 3: left 11, right 28 − 11 − 6 = **11**. Balanced! 🎯 One pass, O(n) time, O(1) extra space.

A cousin problem, *"product of the list except the element itself"*, uses the same thinking with multiplication: one pass stores the product of everything before each index, a second pass from the right multiplies in everything after it. That end part is a **suffix**, the opposite of a prefix.`,words:["pivot index","sum()","suffix"],quiz:{q:"For `[2, 1, 2]`, what does `pivot_index` return?",options:["0","-1","1"],answer:2,why:"At index 1, left = 2 and right = 5 − 2 − 1 = 2. They match, so it returns 1. At index 0, left is 0 but right is 3, so no match there."}},{emoji:"🧹",title:"New puzzle: tidy the list without a second sheet",explain:{what:"In-place editing means changing the input list itself instead of making a new one, so extra space stays O(1).",how:"The naive options either build a new list of keepers (O(n) extra space) or call .remove repeatedly, which shifts every later element each time (up to O(n²) time).",why:"Interviews often add 'using constant extra memory' to see if you can avoid both traps: no second list, and no repeated shifting."},body:`Second technique! The puzzle:

> *"Remove every copy of \`target\` from \`nums\` and return the new length, using O(1) extra space."*

O(1) extra space means you may use only a fixed handful of variables, however long the list. No second list allowed.

Working **in place** means changing the input list itself rather than building a new one. To **mutate** something means to change it. Python lists are **mutable**: they can be changed after they're made.

**Naive idea 1:** build a new list of the keepers.

\`\`\`python
nums = [3, 1, 3, 2]
kept = [x for x in nums if x != 3]
print(kept)   # [1, 2]
\`\`\`

That's a **list comprehension**: a one-line recipe meaning *"make a new list of each x in nums, but only if x is not 3"*. (\`!=\` means *"is not equal to"*.) It's correct and O(n) time, but \`kept\` can be as long as \`nums\`: **O(n) extra space**. Forbidden here.

**Naive idea 2:** call \`nums.remove(3)\` again and again. A **method** is a function that belongs to a value and is called with a dot. \`.remove(x)\` deletes the first x it finds. But to close the gap, every element after it shuffles left one place, like a row of people shuffling up a bench. Each removal can cost O(n), and you might do n removals: about n × n steps, which is **O(n²)** ("O of n squared"). Double the list, four times the work. 🐌

We want both: **O(n) time and O(1) extra space**.`,words:["in place","mutate","mutable","list comprehension","method","O(n²)"],quiz:{q:"Why is calling `nums.remove(target)` in a loop slow on a long list?",options:["It makes a copy of the whole list each time","Each removal shifts every later element left, and you may do it many times","It removes elements in random order"],answer:1,why:"Closing each gap moves everything after it, so each call can be O(n). Doing that up to n times gives O(n²). It doesn't copy the list, but the shifting is just as costly."}},{emoji:"✍️",title:"Two fingers: read and write",explain:{what:"The write-pointer technique: two indexes over one list, `read` scanning every element and `write` marking where the next keeper goes.",how:"For each `read`, if the element is a keeper, copy it to `nums[write]` and add 1 to `write`; if not, skip it and leave `write` where it is. At the end, `write` is the new length.",why:"It removes elements in one pass (O(n) time) using just two integer variables (O(1) extra space), and the invariant 'everything before write is kept, in order' proves it's correct."},body:"Imagine copying out a shopping list onto the *same* page, skipping the items you've crossed out. One finger reads, the other marks where to write next.\n\nIn code, a **pointer** here is just a variable holding an index: it \"points\" at a position. We use two:\n\n- **`read`** visits **every** index, left to right.\n- **`write`** marks **the next slot to fill** with an element we want to keep. It only moves forward when we keep something.\n\n```python\ndef remove_value(nums, target):\n    write = 0\n    for read in range(len(nums)):\n        if nums[read] != target:\n            nums[write] = nums[read]\n            write += 1\n    return write                    # new length\n\nnums = [3, 1, 3, 2]\nk = remove_value(nums, 3)\nprint(k, nums[:k])   # 2 [1, 2]\nprint(nums)          # [1, 2, 3, 2]\n```\n\nLine by line:\n- `write = 0`: nothing has been kept yet, so the next keeper goes in slot 0.\n- `for read in range(len(nums))`: `read` takes every index, 0 to n − 1.\n- `if nums[read] != target`: is this element a keeper?\n- If yes: copy it into slot `write`, then move `write` on by one.\n- If it's the target: do nothing. `write` stays put, so the next keeper will overwrite that slot.\n- `return write`: the number of keepers, which is the new length.\n- `nums[:k]` is a **slice**: a copy of the first k elements.\n\nThe rule that stays true at every step (an **invariant**) is: *everything before `write` is a kept element, in its original order.* And because `write` never gets ahead of `read`, we only ever overwrite slots we've already read. Nothing we still need gets lost. 🔒",words:["pointer","slice","invariant"],quiz:{q:"In `remove_value`, when does `write` move forward?",options:["On every step of the loop","Only when an element is kept","Only when the target is found"],answer:1,why:"`write += 1` sits inside the `if` that checks for keepers. If it moved on every step, it would just be `read` again and nothing would be removed."}},{emoji:"🔍",title:"Worked example: remove every 3 from [3, 1, 3, 2]",explain:{what:"A step-by-step trace of the write pointer removing every 3 from [3, 1, 3, 2].",how:"read checks indexes 0, 1, 2, 3. The 3s are skipped (write stays put); the 1 is copied to index 0 and the 2 to index 1, so write ends at 2.",why:"The trace shows the three facts interviewers check: the first write elements are the answer, write is the new length, and the slots after it are garbage in a list that has been changed."},body:"Let's trace `remove_value([3, 1, 3, 2], 3)` one step at a time. Watch `read` march along while `write` only moves on keepers.\n\n| Step | read | nums[read] | Keep? | Action | write after | nums after |\n|---|---|---|---|---|---|---|\n| start | | | | | 0 | `[3, 1, 3, 2]` |\n| 1 | 0 | 3 | no | skip; write stays 0 | 0 | `[3, 1, 3, 2]` |\n| 2 | 1 | 1 | yes | nums[0] = 1; write becomes 1 | 1 | `[1, 1, 3, 2]` |\n| 3 | 2 | 3 | no | skip; write stays 1 | 1 | `[1, 1, 3, 2]` |\n| 4 | 3 | 2 | yes | nums[1] = 2; write becomes 2 | 2 | `[1, 2, 3, 2]` |\n\nThe result:\n- **The answer is the first `write` elements**: `[1, 2]`.\n- **`write` = 2 is the new length.**\n- Slots from index 2 onwards still hold `3, 2`. Those are **garbage**: leftovers nobody should look at. The function returns a *length*, not a cleaned list, and interviewers check that you know the tail means nothing.\n- **The input has been mutated.** The caller's original `[3, 1, 3, 2]` is gone forever; it's now `[1, 2, 3, 2]`. 😮\n\n**Cost, counted:** `read` visits each of the n elements once, doing at most one copy and one comparison each: **O(n) time**. We used two integer variables, whatever the list length: **O(1) extra space**.\n\nCompare that to repeated `.remove`: no shifting at all, because each keeper is copied straight to its final slot exactly once.",words:["garbage"],quiz:{q:"After `remove_value([5, 0, 5, 7], 5)`, what are the returned length and the full list?",options:["2 and [0, 7, 5, 7]","2 and [0, 7]","3 and [0, 5, 7, 7]"],answer:0,why:"Keepers are 0 and 7, copied to indexes 0 and 1, so write = 2. The list itself keeps its 4 slots: `[0, 7, 5, 7]`, with garbage after index 1. The list never shrinks to `[0, 7]`."}},{emoji:"🔁",title:"Same trick, new jobs",explain:{what:"Variations of the write pointer where only the 'should I keep this?' test changes.",how:"Move zeroes: keep non-zeros, then fill slots from write to the end with 0. Remove duplicates from a sorted list: start write at 1 and keep an element only if it differs from nums[write − 1].",why:"Recognising the shared skeleton means you can solve a new problem by changing one condition, instead of inventing a new method under interview pressure."},body:`Once you know the write pointer, a whole family of problems falls over. Only the *"keep?"* test changes.

**Move zeroes to the end, keeping order.** Keep the non-zeros, then fill the garbage tail with 0.

\`\`\`python
def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write] = nums[read]
            write += 1
    for i in range(write, len(nums)):
        nums[i] = 0

a = [0, 1, 0, 3, 12]
move_zeroes(a)
print(a)   # [1, 3, 12, 0, 0]
\`\`\`

The first loop is \`remove_value\` with target 0: it packs 1, 3, 12 into slots 0, 1, 2, so \`write\` ends at 3. The second loop overwrites slots 3 and 4 (the garbage) with zeros. Two passes over n elements is still **O(n) time**, and still **O(1) extra space**.

| after first loop | write | after second loop |
|---|---|---|
| \`[1, 3, 12, 3, 12]\` | 3 | \`[1, 3, 12, 0, 0]\` |

**Remove duplicates from a sorted list.** A **sorted** list is in order, smallest to biggest, so copies of the same value sit next to each other. A **duplicate** is a repeated copy. Keep \`nums[read]\` only if it differs from the last keeper, \`nums[write - 1]\`. Start with \`write = 1\`, because the first element is always kept.

For \`[1, 1, 2, 3, 3]\`: keepers are 1, 2, 3, so the list becomes \`[1, 2, 3, 3, 3]\` and \`write\` = 3.

Same skeleton, different question. 🦴`,words:["sorted","duplicate"],quiz:{q:"In 'remove duplicates from a sorted list', why does `write` start at 1?",options:["Because Python counts from 1","Because index 0 is always garbage","Because the first element can never be a duplicate of an earlier one, so it is always kept"],answer:2,why:"Nothing comes before index 0, so it's always a keeper and already in the right place. Python counts from 0, so the first option is wrong."}},{emoji:"🛑",title:"When NOT to tidy in place",explain:{what:"Knowing when in-place editing is the wrong choice, and the question to ask first: 'Am I allowed to modify the input?'",how:"In-place work overwrites the original list. If the caller still needs it, if another name shares it, or if it's read-only, you build a new list instead and accept O(n) extra space.",why:"Silently destroying data someone else relies on is a real-world disaster that no speed gain justifies. Asking first shows judgement, which interviewers value as much as the trick itself."},body:`In-place editing saves memory **by destroying the input**. Sometimes that's exactly wrong. Think of correcting someone's essay by scribbling on their only copy. 😬

When to refuse:

1. **The caller still needs the original.** The **caller** is the code that used your function and handed you the list. If it reads \`nums\` afterwards, it finds a scrambled list.
2. **The list is shared.** In Python, two names can refer to the *same* list. Change it through one name and every name sees the change:

\`\`\`python
a = [3, 1, 3, 2]
b = a              # b is another name for the same list
a[0] = 99
print(b)           # [99, 1, 3, 2]
\`\`\`

3. **The input is read-only**, meaning it can be looked at but not changed. A **tuple** (like a list but written with round brackets, \`(3, 1, 2)\`) can never be changed, and neither can a **string** (a piece of text like \`"hello"\`). Some tools also promise their users they won't change what they're given.

So before writing a single line, ask:

> **"Am I allowed to modify the input?"**

That question is often worth more than the code. If the answer is no, build a new output list instead, at **O(n) extra space**, leaving the input intact.

Then say the trade-off out loud: *"In place is O(1) extra space but destroys the input; a new list is O(n) extra space but preserves it."*

One more wrinkle: some in-place tricks **reorder** elements. For example, overwriting a removed item with the *last* element is faster, but it scrambles the order. If order matters, say which version you're writing. 🗣️`,words:["caller","read-only","tuple","string"],quiz:{q:"The interviewer says the original list will be used again after your function returns. What should you do?",options:["Build and return a new list, accepting O(n) extra space","Use the write pointer anyway, since it saves memory","Sort the list first"],answer:0,why:"The write pointer would scramble data the caller still needs. A new list costs O(n) extra space but keeps the input intact, and you should say that trade-off aloud."}},{emoji:"🪤",title:"Traps beginners fall into",body:'Everyone falls into at least one of these. Now you won\'t:\n\n1. **Forgetting the leading zero.** Then you either need an `if l == 0` special case, or you write `pre[l - 1]`, get `pre[-1]` (the *last* element), and a wrong answer appears silently. *Fix:* always build n + 1 slots with `pre[0] = 0` and use `pre[r + 1] - pre[l]`.\n\n2. **Mixing up inclusive and exclusive ends.** **Exclusive** means an end does *not* count. Confusing the two puts you one element out, a classic **off-by-one** mistake (one too many or one too few). *Fix:* write the meaning of `pre[i]` ("total of the first i elements") as a comment, and test a one-element range like `range_sum(pre, 0, 0)`.\n\n3. **Rebuilding `pre` inside every query.** That brings back O(n) per query and throws the whole benefit away. *Fix:* build once, pass `pre` in.\n\n4. **Returning the whole list after an in-place removal.** The answer is only the first `write` elements; the rest is garbage. *Fix:* return `write` (or `nums[:write]` if a list is wanted, noting that the slice makes a copy).\n\n5. **Moving `write` on every step.** Then it\'s just `read` again and nothing is removed. *Fix:* only do `write += 1` inside the "keep" check.\n\n6. **Mutating without asking.** *Fix:* ask whether the input may be modified, and say what happens to the caller\'s data.\n\n7. **Calling `.remove` in a loop and claiming O(n).** Each call searches and shifts. *Fix:* use the write pointer.',words:["exclusive","off-by-one"],quiz:{q:"You build `pre` without the leading zero (so `pre[i]` = sum up to and including i) and compute `sum(0..2)` as `pre[2] - pre[-1]`. What happens?",options:["Python stops with an error","You get a wrong number with no warning","You get the right answer"],answer:1,why:"`pre[-1]` is the last element, so Python quietly subtracts the grand total. No error appears, which is what makes this trap so sneaky."}},{emoji:"🎤",title:"How this shows up in interviews",body:`These two techniques are favourite warm-ups in an **online assessment** (a timed coding test you take on a website) and in a **phone screen** (a first, shorter interview, often over video).

**Start with the simple answer, then improve it.** The simple, try-everything answer is called the **brute force** solution. Say it, give its cost, then upgrade:

> *"Summing each range directly is O(n) per query, so O(n × q) overall. If I precompute prefix sums in one O(n) pass, each query becomes one subtraction, O(1). The cost is O(n) extra memory. I put a 0 at index 0 so ranges starting at the beginning need no special case."*

**For in-place work, say the invariant:**

> *"Everything before \`write\` is kept, in its original order. \`read\` is always at or ahead of \`write\`, so I never overwrite something I haven't read yet."*

**Ask before mutating:** *"Am I allowed to modify the input?"*

**Test the edge cases out loud:** an empty list, every element removed, no element removed, and the target at both ends.

**Follow-ups to expect:**
- *"What if the list changes between queries?"* Then \`pre\` must be rebuilt, O(n) per change. (More advanced structures exist for that; you can mention you'd look them up.)
- *"What if there are a billion elements?"* The prefix list doubles memory; are there enough queries to justify it?
- *"Can you do it without modifying the input?"* Yes: a new list, O(n) extra space.

Interviewers want to hear *why* it's fast and what it costs, not just working code. 💪`,words:["online assessment","phone screen","brute force"],quiz:{q:"An interviewer asks: 'Remove all copies of x using O(1) extra space.' What's the best FIRST thing to say?",options:[`"I'll use a list comprehension."`,`"Am I allowed to modify the input? If so, I'll use a write pointer."`,`"I'll call .remove in a loop."`],answer:1,why:"A list comprehension uses O(n) extra space, and .remove in a loop can be O(n²). Asking about mutation first, then naming the right technique, shows both judgement and skill."}},{emoji:"🏁",title:"Recap: running totals and two fingers",body:'Look at what you can now do:\n\n- 📋 **`pre[i]` is the total of the first i elements**, with `pre[0] = 0`. The list has n + 1 slots.\n- ➖ **Sum of `l..r` inclusive = `pre[r + 1] − pre[l]`**: the shared start cancels out, leaving just the range.\n- ⏱️ Build once in **O(n)**; every query after that is **O(1)**. The price: **O(n) extra memory**.\n- 0️⃣ The **leading zero** means a range starting at index 0 needs no special case (and dodges Python\'s sneaky `[-1]`).\n- 🔦 Cues: "sum of a subarray", "range sum query", "many queries", "pivot index".\n- ✍️ **Write pointer:** `read` scans every index; `write` moves forward only when an element is kept.\n- 🔢 After the loop, the **first `write` elements are the answer** and `write` is the new length. O(n) time, O(1) extra space.\n- 🗑️ Slots after `write` are **garbage**, and the caller\'s **input has been mutated**.\n- 🛑 Before going in place, ask **"Am I allowed to modify the input?"** If not, use a new list at O(n) extra space, and say the trade-off aloud.\n\nNext up: the **✅ Check** step. You\'ll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You\'ve got this! 🎉',words:[],quiz:{q:"Last one! Which pair of statements is correct?",options:["Prefix sums: O(1) build, O(n) per query. Write pointer: O(n) extra space","Prefix sums: O(n) build, O(1) per query. Write pointer: O(1) extra space","Both techniques need O(n²) time"],answer:1,why:"Building pre is one O(n) pass, then each query is one subtraction. The write pointer uses just two integer variables, so O(1) extra space. The first option has the costs back to front."}}],glossary:[{term:"list",meaning:"An ordered collection of values. In Python you write one with square brackets, like [3, 1, 4]."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"array",meaning:"A row of values stored side by side in the computer's storage, each the same size, so any position can be found instantly. Python's list is built on one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"print",meaning:"A Python instruction that shows something on the screen, like print(5)."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"element",meaning:"One item stored in a list."},{term:"index",meaning:"An element's position number in a list, counting from 0. The first element is at index 0."},{term:"n",meaning:"Shorthand for how many elements the input has. A list of 5 numbers has n = 5."},{term:"range",meaning:"A run of neighbouring elements with no gaps, such as indexes 1 to 3. Also called a subarray."},{term:"subarray",meaning:"A run of neighbouring elements inside a bigger list, such as indexes 2 to 5."},{term:"inclusive",meaning:"Both ends count. 'Indexes 1 to 3 inclusive' means 1, 2 and 3."},{term:"query",meaning:"A question asked of some data, such as 'what is the total from index 1 to index 3?'."},{term:"queries",meaning:"More than one query: several questions asked of the same data."},{term:"variable",meaning:"A name that holds a value, like a labelled jar. total = 0 puts 0 in a jar called total."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def range_sum(pre, l, r):"},{term:"return",meaning:"Inside a function, hands the answer back to whoever used the function, and stops the function."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for i in something: that runs the indented lines once for each value, in order."},{term:"range()",meaning:"A Python tool that counts: range(a, b) gives a, a + 1, ... up to but not including b."},{term:"+=",meaning:"Shorthand for 'add this to what I already have'. total += 5 means total = total + 5."},{term:"Big-O",meaning:"A way of describing how much more work a task takes as the input grows, written like O(1) or O(n)."},{term:"O(1)",meaning:"Work that stays the same no matter how big the input is. Also called constant time."},{term:"O(n)",meaning:"Work that grows in step with the input: twice the elements, twice the work."},{term:"O(n × q)",meaning:"n steps of work for each of q queries, so the total is n times q."},{term:"prefix",meaning:"The first part of something. The prefix of length 2 of [5, 2, 8] is [5, 2]."},{term:"prefix sum",meaning:"The total of a prefix: the sum of the first few elements of a list."},{term:"prefix-sum array",meaning:"A list, usually called pre, where pre[i] is the total of the first i elements and pre[0] is 0."},{term:"negative index",meaning:"In Python, an index below zero counts from the end: [-1] is the last element, [-2] the one before it."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"special case",meaning:"An extra rule added just for one awkward input, like 'if l is 0, do something different'."},{term:"edge case",meaning:"An unusual input at the boundary, such as an empty list or a range starting at index 0. Mistakes often hide there."},{term:"len",meaning:"A Python tool that gives the length of a list: len([3, 1, 4]) is 3."},{term:"enumerate",meaning:"A Python tool that hands a loop each position together with its element: (0, first), (1, second), and so on."},{term:"memory",meaning:"Where a computer keeps information while it is working: a huge row of tiny numbered storage boxes."},{term:"extra space",meaning:"Memory a solution uses on top of the input it was given. O(1) extra space means just a fixed handful of variables."},{term:"integer",meaning:"A whole number, with no fractional part, such as 7, 0 or -3."},{term:"byte",meaning:"One tiny storage box in the computer's memory. A whole number commonly takes 8 of them."},{term:"pivot index",meaning:"A position where the total of everything to its left equals the total of everything to its right."},{term:"sum()",meaning:"A Python tool that adds up every number in a list: sum([1, 2, 3]) is 6."},{term:"suffix",meaning:"The end part of something. The suffix of length 2 of [5, 2, 8] is [2, 8]."},{term:"in place",meaning:"Changing the input list itself instead of building a new one, so almost no extra memory is needed."},{term:"mutate",meaning:"To change something after it has been made. Mutating a list changes it for everyone using it."},{term:"mutable",meaning:"Able to be changed after being made. Python lists are mutable."},{term:"list comprehension",meaning:"A one-line Python recipe for building a new list, like [x for x in nums if x != 3]."},{term:"method",meaning:"A function that belongs to a value and is used with a dot, like nums.remove(3)."},{term:"O(n²)",meaning:"Work that grows like n times n. Double the input and the work goes up four times."},{term:"pointer",meaning:"In these techniques, just a variable holding an index. It 'points' at a position in the list."},{term:"slice",meaning:"A copy of part of a list. nums[:k] is a new list of the first k elements."},{term:"invariant",meaning:"A statement that stays true at every step of a loop. Naming it is how you show the loop is correct."},{term:"garbage",meaning:"Leftover values in slots you no longer care about, such as the tail after the write pointer."},{term:"sorted",meaning:"Arranged in order, usually smallest to biggest."},{term:"duplicate",meaning:"A repeated copy of a value that already appeared."},{term:"caller",meaning:"The code that used your function and handed it its inputs. It may still need them afterwards."},{term:"read-only",meaning:"Can be looked at but not changed."},{term:"tuple",meaning:"Like a list but written with round brackets, such as (3, 1, 2), and it can never be changed."},{term:"string",meaning:'A piece of text, such as "hello". In Python it can never be changed once made.'},{term:"exclusive",meaning:"An end that does not count. range(1, 4) is exclusive of 4, so it stops at 3."},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few."},{term:"online assessment",meaning:"A timed coding test taken on a website, often the first step of a job application."},{term:"phone screen",meaning:"A first, shorter interview, often over phone or video, before the main interviews."},{term:"brute force",meaning:"The simple, try-everything solution. Correct but usually slow; a good starting point to improve on."}]};export{e as default};
