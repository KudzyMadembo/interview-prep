const e={id:"algo-pointers",unitId:"two-pointers-sliding-window",order:1,title:"Two pointers and sliding window",summary:"Sliding windows and two pointers turn many 'check every pair' or 'check every stretch' problems from O(n^2) into a single O(n) pass. A window keeps a running state over a contiguous range and updates it as the edges move, either at a fixed size or growing and shrinking around a condition. Opposite-ends pointers need sorted input so that each move can safely discard an item.",keyPoints:["Cue words for a window: subarray, substring, contiguous, consecutive, longest or shortest with at most k.","Contiguous means the answer is a range with two edges, which is exactly what a window tracks.","Update the running state (sum, set, count map) incrementally as edges move; that is what turns O(n^2) into O(n).","Fixed window: size k is given, add one and remove one per step, no inner loop.","Variable window: grow until a condition breaks, shrink in an inner while loop until it holds; still O(n) because left never moves back.","Opposite-ends pointers rely on sorted order to know which pointer to move; on unsorted data they can skip the answer.","Sorting first costs O(n log n) and you must say so; fast/slow pointers are a separate variant that needs no sorting."],body:"",resources:[{title:"NeetCode roadmap: Two Pointers and Sliding Window",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"freeCodeCamp: Data structure and algorithm patterns for LeetCode interviews",url:"https://www.freecodecamp.org/news/data-structure-and-algorithm-patterns-for-leetcode-interviews/",type:"article",free:!0}],video:{youtubeId:"MK-NZ4hN7rs",title:"Sliding Window Technique - Algorithmic Mental Models",channel:"Ryan Schachte"},check:[{q:"What words in a problem statement tell you to try a sliding window, and why do those cues point at a window specifically?",rubric:["Words like subarray, substring, contiguous, longest or shortest with at most k","Contiguous means the answer is a range defined by two edges, which is exactly what a window tracks","The running state over the range can be updated incrementally as edges move instead of recomputed","That incremental update is what turns O(n^2) into O(n)"]},{q:"Explain the difference between a fixed-size window and a variable-size window, and give one problem for each.",rubric:["Fixed size: the window length k is given; slide by adding one element and removing one, as in max sum of k consecutive elements","Variable size: the window grows until a condition breaks and shrinks until it holds again, as in longest substring without repeats","Fixed windows need no inner loop; variable windows need a shrink loop with a condition check","Both keep a running state such as a sum or count map"]},{q:"Why does the two-pointer technique usually require sorted input when the pointers start at opposite ends? What is lost if the input is unsorted?",rubric:["The decision to move left or right depends on knowing that one side holds smaller values and the other larger","In sorted data, moving a pointer safely discards elements that cannot be part of a better answer","On unsorted data there is no such guarantee, so you could skip the real answer","Sorting first costs O(n log n) which you must state; fast/slow pointers are a different variant that does not need sorting"]}],bites:[{emoji:"🧾",title:"The receipt that took all night",body:`Someone hands you a very long till receipt and asks: *"Which three items in a row cost the most together?"*

The obvious way: put your finger on item 1 and add up items 1, 2 and 3. Then move to item 2 and add up items 2, 3 and 4 **from scratch**. Then items 3, 4 and 5... You keep re-adding numbers you added a moment ago. 🔁

On a ten-line receipt, nobody notices. On a receipt with a **million** lines, that repeated work is the difference between an instant answer and a **program** (a set of instructions a computer follows) that runs for hours. 😴

This lesson teaches two closely related tricks that remove that repeated work:

- 🪟 The **sliding window** keeps a running total over a stretch of the list and nudges it a little as the stretch moves, instead of re-adding everything.
- 👉👈 **Two pointers** uses two position markers that walk through the list in a clever order, so every step rules out some possibilities for good, and you never have to check every pair.

Both turn problems that seem to need *"check every pair"* or *"check every stretch"* into problems that need **one pass** along the list. They're among the most common patterns in coding interviews.

**By the end you'll be able to:**
- spot the words in a problem that point to a window,
- write a fixed-size and a variable-size window,
- explain why the two-pointer trick needs sorted input,
- and say the cost out loud like a pro.`,words:["program","sliding window","two pointers"],quiz:{q:"What's wasteful about the 'obvious way' to find the best three items in a row?",options:["It reads the receipt backwards","It re-adds numbers it added a moment ago for every new stretch","It only works on short receipts"],answer:1,why:"Neighbouring stretches share most of their items, yet the obvious way adds them all up again each time. Removing that repeated work is what this lesson is about."}},{emoji:"📦",title:"Lists, indexes and pointers",explain:{what:"A pointer (in this lesson) is a variable holding an index: a whole number that marks a position in a list, like a finger on one item.",how:"Items in a list are numbered from 0. A pointer such as left = 0 marks position 0; adding 1 moves it to the next item. nums[left] reads the item it points at.",why:"Two pointers can mark the two ends of a stretch or two candidates for a pair, and moving one step is almost free. That's the raw material for both tricks in this lesson."},body:"Some words first, all used constantly from here on.\n\n**Code** is instructions for a computer, written in a **programming language**. We use **Python**, which reads almost like English.\n\nA **list** is an ordered row of items, written in square brackets. In many languages (and many interview problems) it's called an **array**; for this lesson, treat the two words as the same thing.\n\n```python\nnums = [7, 2, 9]\nprint(nums[0])   # shows: 7\nprint(nums[2])   # shows: 9\n```\n\n- `nums = [7, 2, 9]` makes a list and stores it in a **variable** called `nums`. A variable is a name that holds a value, like a labelled box.\n- Each item has an **index**: its position number. Python counts from **0**, so 7 is at index 0, 2 at index 1, 9 at index 2.\n- `nums[0]` means *\"the item at index 0\"*. `print(...)` shows it on the screen, and anything after `#` is a **comment**, a note for humans that the computer ignores.\n\nNow the star of the lesson. A **pointer**, in this lesson, is just a variable holding an index, like `left = 0`. It **points at** a position, like a finger resting on one item of the receipt. ☝️ Move the finger one place right? That's `left = left + 1`. A pointer is an **integer** (a whole number) and nothing more mysterious than that.\n\nWhy use pointers instead of just looking at items? Because a pair of fingers can mark the **start and end of a stretch**, or two candidates for a pair, and moving a finger one step costs almost nothing.",words:["code","programming language","Python","list","array","variable","index","print","comment","pointer","integer"],quiz:{q:"`nums = [5, 8, 3, 6]` and `right = 2`. What is `nums[right]`?",options:["3","8","6"],answer:0,why:"Counting from 0: 5 is index 0, 8 is index 1, 3 is index 2. So nums[2] is 3. Picking 8 is the 'counting from 1' trap."}},{emoji:"🧱",title:"Contiguous: no gaps allowed",explain:{what:"Contiguous means touching with no gaps. A subarray (or, for text, a substring) is a contiguous stretch; a subsequence keeps order but may skip items.",how:"Check whether the chosen items sit right next to each other. If any item between them is skipped, it isn't a subarray or substring, though it may still be a subsequence.",why:"A contiguous stretch is fully described by two numbers, its start and its end. That's exactly what makes the sliding window trick possible."},body:'One word unlocks this whole lesson: **contiguous**. It means **touching, with no gaps**. Houses 3, 4 and 5 on a street are contiguous; houses 3, 5 and 8 are not.\n\nFrom that word come a few more:\n\n- A **subarray** is a contiguous stretch of a list. In `[4, 1, 7, 2]`, `[1, 7]` is a subarray. `[4, 7]` is **not**, because it skips the 1.\n- A **string** is text, like `"cabin"`. Each letter, digit or symbol in it is a **character**, and each character has an index, just like a list.\n- A **substring** is the same idea for text: a contiguous run of characters. In `"cabin"`, `"abi"` is a substring. `"cbn"` is **not**: it skips letters.\n- A **subsequence** is different: items kept **in order but possibly with gaps**. `"cbn"` *is* a subsequence of `"cabin"`. Gaps allowed!\n\n```text\n"c a b i n"\n   └───┘       "abi" : substring  ✅ (touching)\n ↑   ↑   ↑     "cbn" : NOT a substring, but a subsequence (gaps)\n```\n\nWhy fuss over this? Because a contiguous stretch can be described completely by just **two numbers**: where it starts and where it ends. `[1, 7]` inside `[4, 1, 7, 2]` is simply *"from index 1 to index 2"*. A stretch with gaps can\'t: you\'d have to list every index it uses.\n\nKeep that in your pocket: **contiguous = two ends are enough**. It\'s the reason windows work. 🔑',words:["contiguous","subarray","string","character","substring","subsequence"],quiz:{q:"In `[3, 9, 4, 6]`, which is a subarray?",options:["[3, 4]","[3, 6]","[9, 4, 6]"],answer:2,why:"[9, 4, 6] sits at indexes 1, 2, 3 with no gaps. [3, 4] and [3, 6] skip items in between, so they're subsequences but not subarrays."}},{emoji:"🪟",title:"Meet the window",explain:{what:"A window is the current stretch of a list, marked by a left pointer and a right pointer, together with a running state (like a sum) describing what's inside.",how:"With both ends inclusive, the window holds nums[left] to nums[right], and its length is right − left + 1. When an edge moves, you adjust the running state.",why:"Two pointers plus a little state are enough to describe any contiguous stretch, so you can explore stretches cheaply by moving edges rather than re-examining everything."},body:`A **window** is the stretch you're currently looking at, described by two pointers:

- \`left\`: the index where it **starts**,
- \`right\`: the index where it **ends**.

Think of a cardboard frame laid over the receipt, showing only a few lines at a time. The two sides of the frame are its **edges**: the left edge and the right edge.

In this lesson both ends are **inclusive**, which means both end items count as inside. So the window holds \`nums[left]\` through \`nums[right]\`. How many items is that? Let's count on an example:

\`\`\`text
index:   0   1   2   3   4   5
value:   2   1   5   1   3   2
                 ↑       ↑
               left=2  right=4      window = [5, 1, 3]
\`\`\`

Indexes 2, 3, 4: that's **3** items. But \`right - left\` is only 4 − 2 = **2**. We need to add one: **length = right − left + 1**. (Like counting the fence posts from post 2 to post 4: three posts, not two.)

The last ingredient is the **running state**: whatever you keep up to date about the window as it moves. It might be:
- the **sum** of the items inside,
- a collection of which characters are inside,
- a count of how many times each item appears inside.

The whole point is that you **update** the running state when an edge moves, rather than rebuilding it from scratch. That's the trick we'll unpack in a moment. ✨`,words:["window","edge","inclusive","running state"],quiz:{q:"A window has `left = 3` and `right = 7`, both inclusive. How many items are inside?",options:["4","7","5"],answer:2,why:"Indexes 3, 4, 5, 6, 7 make 5 items: right − left + 1 = 7 − 3 + 1 = 5. Answering 4 is the classic off-by-one slip of forgetting the +1."}},{emoji:"📈",title:"Big-O: a way to talk about speed",explain:{what:"Big-O is a label for how the work grows as the input (n items) grows: O(1) fixed, O(n) in step with n, O(n²) like n × n.",how:"Count the steps your approach takes for n items and keep the overall shape. Checking every pair gives n × (n − 1) ÷ 2 steps, which grows like n × n, so O(n²).",why:"Growth, not seconds, decides whether code survives big inputs. O(n²) on a million items takes over a day; O(n) takes a fraction of a second."},body:`Interviewers constantly ask *"how fast is that?"* But seconds depend on the computer, so programmers ask a different question:

> **When the input gets bigger, how much more work does this take?**

The answer is written in **Big-O** notation. **n** means *"how many items are in the input"*. Count the steps for n items and keep only the overall shape:

- **O(1)**, "O of one": a fixed number of steps, however big n is.
- **O(n)**, "O of n": about n steps. Double the items, double the work.
- **O(n²)**, "O of n squared": about n × n steps. Double the items, **four times** the work.

Where does n × n come from? Typically from checking every **pair**. Count the pairs in a small list: with 4 items (A, B, C, D) the pairs are A-B, A-C, A-D, B-C, B-D, C-D: **6**. In general there are n × (n − 1) ÷ 2 pairs: 4 × 3 ÷ 2 = 6. ✅ That grows like n × n.

Now see how differently these grow. Python manages very roughly ten million simple steps per second:

| Items n | O(n) steps | O(n²) steps | O(n²) time, roughly |
|---|---|---|---|
| 1,000 | 1,000 | 1,000,000 | a tenth of a second |
| 1 million | 1 million | 1,000,000,000,000 | more than a day 😬 |
| 1 billion | 1 billion | a billion billion | thousands of years 🤯 |

The O(n) column stays comfortable all the way: a million steps is a fraction of a second, and a billion is a couple of minutes. That enormous gap is **why** these patterns exist: they turn O(n²) into O(n).`,words:["Big-O","n","O(1)","O(n)","O(n²)","pair"],quiz:{q:"How many pairs can you make from 5 items?",options:["25","10","5"],answer:1,why:"n × (n − 1) ÷ 2 = 5 × 4 ÷ 2 = 10. 25 (5 × 5) counts each pair twice and pairs items with themselves."}},{emoji:"🐌",title:"The slow way: check every stretch",explain:{what:"The brute force way to find the best stretch: try every starting position (or every substring) and examine it from scratch.",how:"With n items and window size k, there are n − k + 1 windows, each costing k additions. For substrings there are n × (n + 1) ÷ 2 candidates. Both grow like n × n.",why:"It's O(n²) because neighbouring stretches share almost everything, yet brute force recomputes the shared part every time. That waste is what the window removes."},body:`Let's state the receipt problem precisely: given a list \`nums\` and a number **k**, find the largest sum of **k** consecutive items (items in a row).

The **brute force** approach (the simplest, try-everything approach) looks at every possible starting position and adds up the k items from there.

How much work is that? Count it. For a list of length n:

- Number of starting positions: **n − k + 1**. (With n = 6 and k = 3, the windows start at 0, 1, 2, 3: that's 6 − 3 + 1 = **4**.)
- Each one costs **k** additions.
- Total: (n − k + 1) × k additions. For n = 6, k = 3: 4 × 3 = **12**.

Now suppose k is about half of n. Then there are about n ÷ 2 starting positions, each costing about n ÷ 2 additions: roughly **n × n ÷ 4**. That's O(n²). 🐌

The same thing happens with *"find the longest substring with some property"*. How many substrings does a string of length n have? Count for \`"abcd"\` (n = 4):

| Length | Substrings | How many |
|---|---|---|
| 1 | \`a\`, \`b\`, \`c\`, \`d\` | 4 |
| 2 | \`ab\`, \`bc\`, \`cd\` | 3 |
| 3 | \`abc\`, \`bcd\` | 2 |
| 4 | \`abcd\` | 1 |
| | **total** | **10** |

That's 4 + 3 + 2 + 1, which in general is n × (n + 1) ÷ 2: 4 × 5 ÷ 2 = 10. ✅ Grows like n × n, so checking each one is O(n²), *before* you even count the cost of checking each substring.

The waste is always the same: neighbouring stretches overlap almost completely, and brute force re-examines the overlap every time.`,words:["k","consecutive","brute force"],quiz:{q:"A list has 10 items and k = 4. How many starting positions does brute force try?",options:["7","10","6"],answer:0,why:"n − k + 1 = 10 − 4 + 1 = 7 (windows start at indexes 0 through 6). Answering 6 forgets the +1, the same fence-post slip as before."}},{emoji:"🪄",title:"The sliding trick: subtract one, add one",explain:{what:"The sliding window trick: when the window moves one step, update the running state by removing what left and adding what arrived.",how:"new sum = old sum − item leaving on the left + item entering on the right. Each item is added once and removed at most once, so at most 2 × n updates in total.",why:"Neighbouring windows share almost everything, so recomputing is pure waste. Incremental updates make the whole scan O(n) instead of O(n²)."},body:`Look at two neighbouring windows of size 3 in \`[2, 1, 5, 1, 3, 2]\`:

\`\`\`text
window A: [2, 1, 5] 1  3  2      sum = 8
window B:  2 [1, 5, 1] 3  2      sum = 7
\`\`\`

A and B **share** the 1 and the 5. The only differences: B **lost** the 2 on the left and **gained** the 1 on the right. So:

> **B's sum = A's sum − what left + what arrived = 8 − 2 + 1 = 7** ✅

That's 2 operations instead of 3 additions. Tiny saving here, but it grows with k: for a window of 1,000 items, it's **2 operations instead of 1,000**. 🚀

This is the heart of the sliding window. The running state is **updated incrementally**, meaning *by a small change*, as the edges move, instead of being recomputed from scratch.

Now let's count the total work. Watch any single item: it gets **added** to the running sum exactly once (when the right edge reaches it) and **removed** at most once (when the left edge passes it). So with n items, there are at most **2 × n** updates in total.

| n | brute force (k = n ÷ 2) | sliding window, at most 2 × n |
|---|---|---|
| 1,000 | about 250,000 | 2,000 |
| 1 million | about 250 billion | 2 million |
| 1 billion | about 250 billion billion | 2 billion |

2 × n grows in step with n, so it's **O(n)**. That incremental update is *exactly* what turns O(n²) into O(n). Like a train's window seat: as the train moves, one view slides out on one side while a new one slides in on the other. You don't need a whole new landscape each second. 🚆`,words:["incremental"],quiz:{q:"A window of size 4 has sum 20. It slides right: 3 leaves on the left and 9 enters on the right. What's the new sum?",options:["26","32","29"],answer:0,why:"20 − 3 + 9 = 26. Adding both (20 + 3 + 9 = 32) is the tempting slip: the leaving item must be subtracted."}},{emoji:"🔎",title:"Cue words that shout 'window!'",explain:{what:"Cue words (subarray, substring, contiguous, consecutive, longest or shortest with at most k) that signal a sliding window problem.",how:"Spot the words, then confirm the answer must be one unbroken range. If gaps are allowed (subset, subsequence), a window won't work.",why:"Contiguous means the answer is a range defined by two edges, and a window is exactly two edges plus running state, so the problem and the tool have the same shape."},body:`Problem statements give the pattern away with certain words. Learn to hear them:

- **"subarray"**, **"substring"**, **"contiguous"**, **"consecutive"**, **"in a row"**
- **"longest ... such that"**, **"shortest ... such that"**, **"at most k"**, **"at least k"**
- **"maximum sum of k consecutive"**, **"every window of size k"**

**Why do these words point at a window specifically?** Remember the key from earlier: **contiguous means the answer is a single unbroken range, and any unbroken range is fully described by two edges**, where it starts and where it ends. A window is *exactly* a pair of edges plus some state about what lies between them. The problem's shape and the tool's shape match. 🧩

Compare with a problem that allows gaps: *"choose any **subset**"* (any selection of items, in any combination) or *"any subsequence"*. Two edges can't describe a stretch with holes in it, so a window simply doesn't fit. 🚫

And the words "longest" or "shortest" alongside a rule, like *"longest substring with at most 2 different letters"*, mean: *find the best range that obeys a rule*. A window that grows and shrinks explores those ranges in one pass.

| Problem says... | Window? | Why |
|---|---|---|
| "max sum of 5 consecutive readings" | ✅ | contiguous, two edges |
| "longest substring with no repeated letter" | ✅ | contiguous + rule |
| "largest sum of any items you like" | ❌ | gaps allowed; not a range |`,words:["subset"],quiz:{q:"Which problem is a good fit for a sliding window?",options:["Pick any 3 numbers from a list with the biggest total","Count how many even numbers are in a list","Find the shortest stretch of consecutive days whose rainfall adds to at least 50 mm"],answer:2,why:"'Shortest' + 'consecutive' + a rule ('at least 50') is the window signature. Picking ANY 3 numbers allows gaps, so it isn't a range at all."}},{emoji:"📏",title:"Fixed-size window: the code",explain:{what:"A fixed-size window keeps exactly k items. Each step adds the item entering on the right and removes the one leaving on the left.",how:"Build the first window's sum once, then for each new right index add nums[right], subtract nums[right − k] and keep the best sum seen.",why:"With the size fixed, every step is just one add and one remove with no inner loop, so the cost is k steps plus two per remaining item: O(n)."},body:'In a **fixed-size window**, the length k is given by the problem and never changes. Each step slides the window one place right: add the new item, remove the old one. Here\'s the receipt problem in Python:\n\n```python\ndef max_sum_k(nums, k):\n    window_sum = sum(nums[:k])\n    best = window_sum\n    for right in range(k, len(nums)):\n        window_sum += nums[right]\n        window_sum -= nums[right - k]\n        best = max(best, window_sum)\n    return best\n\nprint(max_sum_k([2, 1, 5, 1, 3, 2], 3))   # shows: 9\n```\n\nLine by line:\n\n- `def max_sum_k(nums, k):` creates a **function**, a named reusable recipe, taking the list and k.\n- `sum(nums[:k])` builds the **first** window the slow way. `nums[:k]` is a **slice**: a copy of the items from index 0 up to (not including) k. `sum` adds them. We do this only once, costing k steps.\n- `best = window_sum` records that first window as the best so far.\n- `for right in range(k, len(nums)):` is a **for loop**. (A **loop** is code that repeats some instructions; a for loop repeats the indented lines once for each value.) `range(k, len(nums))` gives k, k + 1, ... up to the last index (`len` counts the items). `right` is the index of the item **entering** the window.\n- `window_sum += nums[right]` adds the newcomer. `+=` means *"add this to what\'s already there"*.\n- `window_sum -= nums[right - k]` removes the item that just **fell off** the left. Why `right - k`? The window now ends at `right` and holds k items, so it starts at `right - k + 1`. The item just before that, at `right - k`, is the one that left. `-=` means *"subtract this"*.\n- `best = max(best, window_sum)` keeps the bigger of the two.\n- `return best` hands back the answer.\n\nNotice: **no loop inside the loop**. There\'s no decision about shrinking, just one add and one remove per step.',words:["fixed-size window","def","function","slice","sum","loop","for loop","range","len","+=","-=","max","return"],quiz:{q:"When `right = 5` and `k = 3`, which index leaves the window?",options:["3","2","5"],answer:1,why:"The item leaving is at right − k = 5 − 3 = 2. The new window is indexes 3, 4, 5, so index 2 just dropped off the left."}},{emoji:"🧭",title:"Trace: the fixed window by hand",explain:{what:"A hand trace of the fixed window on [2, 1, 5, 1, 3, 2] with k = 3, showing every slide.",how:"Start with the sum of the first k items, then for each new right index add the entering item and subtract the item at right − k, updating best each time.",why:"Seeing each row do only two updates makes it obvious why the approach is O(n), and tracing like this is exactly what interviewers want to watch."},body:`Let's run \`max_sum_k([2, 1, 5, 1, 3, 2], 3)\` with a pen. Indexes and values:

\`\`\`text
index:  0  1  2  3  4  5
value:  2  1  5  1  3  2
\`\`\`

First the starting window, built directly: indexes 0 to 2, 2 + 1 + 5 = **8**, so \`best = 8\`. Then \`right\` runs through \`range(3, 6)\`: 3, 4, 5.

| right | enters | leaves (index right − 3) | window (indexes) | window_sum | best |
|---|---|---|---|---|---|
| start | – | – | 0..2 = [2, 1, 5] | 8 | 8 |
| 3 | 1 | 2 (index 0) | 1..3 = [1, 5, 1] | 8 + 1 − 2 = 7 | 8 |
| 4 | 3 | 1 (index 1) | 2..4 = [5, 1, 3] | 7 + 3 − 1 = **9** | **9** |
| 5 | 2 | 5 (index 2) | 3..5 = [1, 3, 2] | 9 + 2 − 5 = 6 | 9 |

Answer: **9**, from the window [5, 1, 3]. 🎉

Look at the \`window_sum\` column: every row did exactly **two** pieces of arithmetic, never a full re-add. Check it against brute force: [1, 5, 1] really is 7, [5, 1, 3] really is 9, [1, 3, 2] really is 6. Same answers, less work.

**Total cost:** k = 3 steps to build the first window, then 2 updates for each of the remaining n − k = 3 positions: 3 + 6 = 9 small steps. In general it's k + 2 × (n − k), which is never more than 2 × n. That's **O(n)**.`,words:[],quiz:{q:"Using the fixed window with k = 3 on `[4, 2, 1, 7, 8, 1]`, what is the largest sum?",options:["10","16","15"],answer:1,why:"Windows: 4+2+1 = 7, then 7 + 7 − 4 = 10, then 10 + 8 − 2 = 16, then 16 + 1 − 1 = 16. The best is 16 (from [1, 7, 8] or [7, 8, 1])."}},{emoji:"🎈",title:"Variable-size window: grow and shrink",explain:{what:"A variable-size window grows by moving right and, whenever a condition breaks, shrinks by moving left until the condition holds again.",how:"In the main loop, add the new item on the right; then an inner while loop removes items from the left while the rule is broken; then record the window's length.",why:"When the problem gives a rule instead of a length, the best window could be any size. Growing and shrinking explores every valid range in one pass."},body:`Sometimes the problem doesn't tell you the length. Instead it gives a **condition**, a rule the window must obey, such as *"no repeated characters"* or *"sum at most 100"*. Then you use a **variable-size window**:

1. **Grow**: move \`right\` forward to let a new item in.
2. If the rule is now **broken**, **shrink**: move \`left\` forward, removing items, until the rule holds again.
3. Measure the (valid) window, keep the best, and repeat.

Picture a caterpillar 🐛 crawling along a twig: its head stretches forward, and when it's stretched too far, its tail catches up.

Because you may need to remove **several** items before the window is valid again, the shrink step is a **while loop**: a loop that keeps repeating **as long as** a condition is true. It sits *inside* the main for loop. That inner shrink loop, with its condition check, is the visible difference from a fixed window.

The classic example: **longest substring without repeating characters**. In \`"abcbad"\`, the answer is 4 (\`"cbad"\`).

For the running state we'll use a **set**: a collection that holds each item at most once and can answer *"is x in here?"* in about one step, however big it is. The set holds exactly the characters currently in the window.

| | Fixed-size window | Variable-size window |
|---|---|---|
| length | given (k) | found by the rule |
| each step | add one, remove one | add one, then remove until valid |
| inner loop? | no | yes: a while loop that shrinks |
| example | max sum of k consecutive | longest substring without repeats |

Both keep a running state: a sum, a set, or a count of each item.`,words:["condition","variable-size window","while loop","set"],quiz:{q:"What's the key visible difference between a fixed and a variable window in code?",options:["The variable window has an inner while loop that shrinks it until a condition holds","The fixed window uses two pointers and the variable uses one","Only the fixed window keeps a running state"],answer:0,why:"Both keep a running state and both have two edges. The variable window needs an inner shrink loop with a condition check, because one step may need several removals."}},{emoji:"🧑‍💻",title:"Variable window: the code",explain:{what:"Python code for the longest substring without repeating characters, using a set as the window's running state.",how:"For each right index, a while loop removes s[left] from the set and moves left on until s[right] isn't in the set; then s[right] is added and the window length right − left + 1 is compared with best.",why:"The set answers 'is this character already in the window?' in about one step, and removing on every left move keeps the state exactly in sync with the window."},body:'```python\ndef longest_unique(s):\n    seen = set()\n    left = 0\n    best = 0\n    for right in range(len(s)):\n        while s[right] in seen:\n            seen.remove(s[left])\n            left += 1\n        seen.add(s[right])\n        best = max(best, right - left + 1)\n    return best\n\nprint(longest_unique("abcbad"))   # shows: 4\n```\n\nBlock by block:\n\n- `seen = set()` creates an empty set: the running state, holding exactly the characters in the window.\n- `left = 0` is the window\'s start. `best = 0` is the longest valid length found so far.\n- `for right in range(len(s)):` grows the window by one character each round. `s[right]` is the character trying to come in.\n- `while s[right] in seen:` is the **condition check**. `in` asks *"is this inside that collection?"*. If the newcomer is already in the window, letting it in would create a repeat, so the window must shrink first.\n- Inside that loop, `seen.remove(s[left])` takes the leftmost character out of the state, and `left += 1` moves the left edge past it. The loop repeats until the clashing character has been removed.\n- `seen.add(s[right])` lets the newcomer in. The window is valid again. ✅\n- `best = max(best, right - left + 1)` measures the window: `right - left + 1` is the number of characters from left to right inclusive.\n\n**Golden rule:** every time `left` moves, the state must be updated **first**. Here, `seen.remove(s[left])` comes before `left += 1`. Forget it, and the set still contains characters that have left the window, so the condition check gives wrong answers. 🧟 (Stale data is the zombie of sliding windows.)',words:["in"],quiz:{q:"What goes wrong if you write `left += 1` but forget `seen.remove(s[left])`?",options:["Nothing, the answer is the same","The program runs faster","The set keeps characters that have left the window, so the condition check gives wrong answers"],answer:2,why:"The state no longer matches the window. A character that left still looks 'in the window', so the loop shrinks wrongly or forever. Every left move needs a state update."}},{emoji:"🧭",title:"Trace: the variable window on 'abcbad'",explain:{what:"A full hand trace of longest_unique on 'abcbad', showing the window growing, shrinking, and the best length at each step.",how:"For each right index, check whether the character is in seen; if so, remove from the left one at a time until it isn't; then add it and measure right − left + 1.",why:"The trace shows the shrink loop removing exactly what's needed and the set always matching the window, and it lets you count pointer moves to prove the speed."},body:'Indexes: `a`=0, `b`=1, `c`=2, `b`=3, `a`=4, `d`=5. Follow every step:\n\n| right | char | shrink steps | left | window | seen after add | length | best |\n|---|---|---|---|---|---|---|---|\n| 0 | a | none | 0 | "a" | {a} | 1 | 1 |\n| 1 | b | none | 0 | "ab" | {a, b} | 2 | 2 |\n| 2 | c | none | 0 | "abc" | {a, b, c} | 3 | 3 |\n| 3 | b | b is in seen: remove a, left=1; b still in seen: remove b, left=2; now clear | 2 | "cb" | {c, b} | 2 | 3 |\n| 4 | a | none (a was removed at step 3) | 2 | "cba" | {c, b, a} | 3 | 3 |\n| 5 | d | none | 2 | "cbad" | {c, b, a, d} | 4 | **4** |\n\nAnswer: **4**, the substring `"cbad"`. 🎉\n\nThe interesting row is right = 3. The incoming `b` clashes with the `b` at index 1. The while loop removes characters from the left **one at a time**: first the `a` (it wasn\'t the problem, but it\'s in the way, since the window must stay contiguous), then the `b`. Now the window is just `"c"`, the new `b` joins, and we have `"cb"`.\n\nThen at right = 4, the incoming `a` causes **no** clash, because that earlier `a` was already removed at step 3.\n\nNow count the pointer moves: `right` moved **6** times (once per character) and `left` moved only **2** times. Hold onto those numbers. They\'re the key to why this is fast, coming up next. ⏭️',words:[],quiz:{q:'Run longest_unique on "abca". What does it return?',options:["4","2","3"],answer:2,why:'a, ab, abc grow to length 3. At the second a (index 3), the first a is removed (left = 1), giving "bca", also length 3. Best is 3. 4 would require all four letters to be different.'}},{emoji:"⏱️",title:"Why a loop inside a loop is still O(n) here",explain:{what:"The proof that a variable window is O(n) despite its inner while loop: the left pointer only moves forward.",how:"Right moves n times; left moves at most n times in total because it never goes back. That's at most 2 × n pointer moves, each with about one step of state work.",why:"Nested loops are only O(n²) if the inner one restarts. Recognising this lets you confidently claim O(n), and choosing the right running state (sum, set, count map) is the core design decision."},body:`A while loop inside a for loop *looks* like it should be O(n²). Usually a loop inside a loop means *"for each item, go through lots of items"*. So why isn't this one?

**Because \`left\` only ever moves forward, and it can never pass \`right\`.** It never jumps back to the start.

Count all the pointer moves over the whole run:
- \`right\` moves **n** times (once per item, in the for loop).
- \`left\` moves **at most n** times in total (it can't move more than n steps forward without falling off the end).

So the total is at most **2 × n** moves, no matter how the moves are spread between rounds. In the \`"abcbad"\` trace: right moved 6, left moved 2, total 8, which is under 2 × 6 = 12. ✅

Each set operation (add, remove, "is it in here?") takes about one step, so the whole function is **O(n)**.

\`\`\`text
Nested loop that IS O(n²):  inner pointer restarts at 0 every round
   round 1: ■ ■ ■ ■ ■ ■
   round 2: ■ ■ ■ ■ ■ ■
   ...      (n rounds × n steps)

Sliding window: left only creeps forward
   left:  ■ ■ → → ■ ■ → ■   (at most n moves EVER, shared across all rounds)
\`\`\`

The only way a nested loop is O(n²) is if the inner loop can **restart** each time. In a sliding window, it can't.

**Choosing the running state** is most of the design work in window problems:

| Problem | Running state |
|---|---|
| max sum of k consecutive | a number (the sum) |
| longest substring without repeats | a set of characters |
| longest substring with at most 2 different letters | a **count map**: a **dictionary** from each letter to how many times it's in the window |

A dictionary stores labelled values, like \`{"a": 2, "b": 1}\`: you look a value up by its label.`,words:["dictionary","count map"],quiz:{q:"In a sliding window over 1,000 items, what's the most the left pointer can move in total?",options:["About 1,000,000 times","About 1,000 times","Exactly 2 times"],answer:1,why:"Left only moves forward and can't pass the end, so it moves at most about n = 1,000 times across the WHOLE run. A million would need it to restart every round, which it never does."}},{emoji:"👉👈",title:"Two pointers from opposite ends",explain:{what:"Opposite-ends two pointers: one pointer at the smallest item, one at the largest, moving inwards to find a pair with a target sum.",how:"Add the two pointed-at items. Equal to target: done. Too small: move lo right to a bigger number. Too big: move hi left to a smaller number. Stop when they meet.",why:"Each step rules out one item for good, so the search takes at most n steps instead of checking all n × (n − 1) ÷ 2 pairs."},body:'The second pattern: two pointers start at **opposite ends** of a **sorted** list (arranged smallest to largest) and walk towards each other.\n\nThe classic problem: *given a sorted list and a target, find two items that add up to the target.* Brute force checks every pair: n × (n − 1) ÷ 2 of them, O(n²). Two pointers do it in one pass:\n\n```python\ndef pair_with_sum(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        total = nums[lo] + nums[hi]\n        if total == target:\n            return (lo, hi)\n        if total < target:\n            lo += 1\n        else:\n            hi -= 1\n    return None\n\nprint(pair_with_sum([1, 3, 4, 6, 8, 11], 10))   # shows: (2, 3)\n```\n\n- `lo, hi = 0, len(nums) - 1` sets two pointers at once: `lo` on the smallest item (index 0) and `hi` on the largest (the last index).\n- `while lo < hi:` keeps going while there are two different items to pair (`<` means "is less than").\n- `total` is the sum of the two items pointed at. `if total == target:` (`==` means "is equal to") returns the two indexes as a pair in round brackets.\n- **Too small?** The only way to get a bigger sum is a bigger number. Since the list is sorted, moving `lo` right gives a bigger (or equal) number. So `lo += 1`.\n- `else:` means *"otherwise"*. Here: **too big**, so moving `hi` left gives a smaller (or equal) number. `hi -= 1`.\n- If the pointers meet, no pair works, so `return None`: Python\'s value for *"nothing"*.\n\nThe answer `(2, 3)` means indexes 2 and 3: the values 4 and 6. 4 + 6 = 10. ✅',words:["sorted","<","==","else","None"],quiz:{q:"Sorted list, lo points at 2, hi points at 9, target is 15. What should happen next?",options:["Move lo right","Move hi left","Return the pair"],answer:0,why:"2 + 9 = 11, which is too small. The only way to increase the sum is a bigger number, and in a sorted list that's found by moving lo right."}},{emoji:"🧭",title:"Trace: two pointers finding 10",explain:{what:"A step-by-step trace of opposite-ends two pointers finding the pair that sums to 10.",how:"At each step compare the sum with the target and move the pointer whose item has just been proven useless: hi when too big, lo when too small.",why:"Each step throws away one item permanently, so at most about n steps are needed: 5 here instead of 15 pairs, and a million instead of 500 billion at scale."},body:`Let's watch \`pair_with_sum([1, 3, 4, 6, 8, 11], 10)\` step by step:

\`\`\`text
index:   0  1  2  3  4  5
value:   1  3  4  6  8  11
\`\`\`

| step | lo (value) | hi (value) | sum | decision |
|---|---|---|---|---|
| 1 | 0 (1) | 5 (11) | 12 | too big, so 11 can't pair with anything: hi −= 1 |
| 2 | 0 (1) | 4 (8) | 9 | too small, so 1 can't pair with anything left: lo += 1 |
| 3 | 1 (3) | 4 (8) | 11 | too big: hi −= 1 |
| 4 | 1 (3) | 3 (6) | 9 | too small: lo += 1 |
| 5 | 2 (4) | 3 (6) | **10** | found! return (2, 3) 🎉 |

Look at the decision column in step 1. The sum with the *smallest* possible partner (1) is already too big. So 11 is too big with **every** partner. It can never be part of the answer, and we throw it away. Step 2 is the mirror image: 1 plus the *biggest* remaining partner (8) is still too small, so 1 is useless.

Every step permanently rules out one item. With n items, at most about n steps can happen before the pointers meet.

**Count the saving:**

| n | brute force pairs, n × (n − 1) ÷ 2 | two pointers, at most |
|---|---|---|
| 6 | 15 | 5 |
| 1,000 | 499,500 | about 1,000 |
| 1 million | about 500 billion | about 1 million 🤯 |

So the pair search is **O(n)** instead of O(n²).`,words:[],quiz:{q:"In step 1 the sum was 12 (1 + 11) against a target of 10. Why is it safe to discard 11 completely?",options:["Because even paired with the smallest item, 11 gives too big a sum, so every other partner is too big too","Because 11 is an odd number","Because hi always moves first"],answer:0,why:"1 is the smallest item in the sorted list. If 1 + 11 is already too big, 11 plus anything else is bigger still. So 11 can't be in any answer."}},{emoji:"🛡️",title:"Why it needs sorted input",explain:{what:"The reason opposite-ends pointers need sorted input: each move must safely discard an item, which only works if one side holds smaller values and the other larger.",how:"If the sum is too small, nums[lo] with any remaining partner is at most this sum, so nums[lo] is useless and can be discarded. If too big, nums[hi] is useless. Both arguments use the sorted order.",why:"Without sorted order a move can land on a smaller or bigger number unpredictably, so you could discard the real answer, silently and without any error."},body:"The decision *\"move lo or move hi?\"* depends entirely on one guarantee:\n\n> **Everything to the right of lo is at least as big as nums[lo], and everything to the left of hi is at most as big as nums[hi].**\n\nThat's exactly what **sorted** means. And with that guarantee, every move **safely discards** an item.\n\nLet's prove the \"too small\" case carefully, like a mini detective story 🕵️. Suppose `nums[lo] + nums[hi]` is **too small**:\n\n1. Every partner for `nums[lo]` at or before `hi` is **at most** `nums[hi]` (sorted!). So pairing `nums[lo]` with any of them gives a sum that's at most our current sum, which is **also too small**.\n2. Every partner **after** `hi` has already been thrown away earlier, because it was proven useless.\n3. So `nums[lo]` cannot be part of **any** answer. Discarding it loses nothing. ✅\n\nThe \"too big\" case is the mirror image: `nums[hi]` with any partner at or after `lo` is at least the current sum, also too big, so `nums[hi]` is useless.\n\n**On unsorted data, there's no such guarantee.** Moving `lo` right might land on a *smaller* number, not a bigger one. The move no longer pushes the sum the way you intend, and you can **skip right past the real answer**. The worst part? The code doesn't crash or complain. It just quietly gives a wrong answer. 😶\n\nIt's like playing the higher/lower guessing game with someone who answers randomly: your clever strategy of ruling out halves only works if the answers are trustworthy. Sorted order is what makes each pointer move trustworthy.",words:["discard"],quiz:{q:"What does sorted order guarantee that two pointers rely on?",options:["That the list has no repeats","That the answer is always in the middle","That moving lo right never gives a smaller number, and moving hi left never gives a bigger one"],answer:2,why:"That guarantee is what lets each move push the sum in a known direction and safely rule out an item. Repeats are fine in a sorted list; the answer can be anywhere."}},{emoji:"💥",title:"Unsorted? It fails silently",explain:{what:"What happens when opposite-ends pointers run on unsorted data: they discard items that might be the answer and return a wrong result without any error.",how:"On [8, 1, 11, 4, 3, 6] with target 10, the first 'too big' move throws away the 6 that was needed. The fix is to sort first (O(n log n)) or use a dictionary of seen values (O(n)).",why:"The safe-discard argument depends on sorted order. Knowing the failure and the cost of fixing it, and saying that cost out loud, is exactly what interviewers check."},body:`Here's the same function on an **unsorted** list where 4 + 6 = 10 really does exist:

\`\`\`python
def pair_with_sum(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        total = nums[lo] + nums[hi]
        if total == target:
            return (lo, hi)
        if total < target:
            lo += 1
        else:
            hi -= 1
    return None

print(pair_with_sum([8, 1, 11, 4, 3, 6], 10))   # shows: None
\`\`\`

The trace:

| step | lo (value) | hi (value) | sum | decision |
|---|---|---|---|---|
| 1 | 0 (8) | 5 (6) | 14 | too big: hi −= 1 → **the 6 we needed is gone!** |
| 2 | 0 (8) | 4 (3) | 11 | too big: hi −= 1 |
| 3 | 0 (8) | 3 (4) | 12 | too big: hi −= 1 → the 4 is gone too |
| 4 | 0 (8) | 2 (11) | 19 | too big: hi −= 1 |
| 5 | 0 (8) | 1 (1) | 9 | too small: lo += 1 |
| 6 | 1 | 1 | – | lo = hi, loop stops, return None |

The 6 was thrown away on the **very first move**, because "too big, move hi left" assumed everything to the left was smaller. It wasn't. ❌

**Fixes:**
1. **Sort first.** **Sorting** puts the list in order, but it isn't free: a good sort costs **O(n log n)** (n times log n, where log n is how many times you can halve n before reaching 1; for a million that's about 20). You **must say so**: total cost = O(n log n) for the sort + O(n) for the scan = **O(n log n)**. And if the problem wants the *original* indexes, remember where each item came from before sorting.
2. **Use a dictionary** of *"value I've seen → its index"*. For each number, check whether \`target − number\` is already in the dictionary. That's O(n) time (but needs extra memory for the dictionary), often the better answer for unsorted input.`,words:["sorting","O(n log n)","log n","memory"],quiz:{q:"You sort an unsorted list and then use two pointers to find a pair. What's the total cost?",options:["O(n)","O(n log n)","O(n²)"],answer:1,why:"Sorting costs O(n log n) and the scan costs O(n). The sort is the bigger part, so the total is O(n log n). Saying O(n) forgets the sort, which is the classic slip."}},{emoji:"🐢",title:"Fast and slow pointers: no sorting needed",explain:{what:"Fast/slow pointers both move left to right: fast visits every item, slow marks where the next kept item should go. No sorting is needed.",how:"For each fast index, if the item is worth keeping (here: not zero), swap it into position slow and move slow on. Everything before slow is finished.",why:"It never compares sizes to decide a direction, so sorted order doesn't matter. It's a different variant from opposite-ends pointers, which do need sorting."},body:`Not every two-pointer technique needs sorted input. In the **fast/slow** (or *same direction*) variant, both pointers start at the left and move right:
- \`fast\` looks at **every** item, one by one;
- \`slow\` marks where the next item **worth keeping** should go.

Example: *move all zeroes to the end, keeping the other items in their original order.*

\`\`\`python
def move_zeroes(nums):
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
    return nums

print(move_zeroes([0, 1, 0, 3, 12]))   # shows: [1, 3, 12, 0, 0]
\`\`\`

- \`if nums[fast] != 0:\` (\`!=\` means "is not equal to"): only non-zero items get kept.
- \`nums[slow], nums[fast] = nums[fast], nums[slow]\` is a **swap**: the two items trade places in one line.
- \`slow += 1\` moves the "next keeper goes here" marker on.

| fast | value | action | list after | slow |
|---|---|---|---|---|
| 0 | 0 | skip | [0, 1, 0, 3, 12] | 0 |
| 1 | 1 | swap positions 0 and 1 | [1, 0, 0, 3, 12] | 1 |
| 2 | 0 | skip | [1, 0, 0, 3, 12] | 1 |
| 3 | 3 | swap positions 1 and 3 | [1, 3, 0, 0, 12] | 2 |
| 4 | 12 | swap positions 2 and 4 | [1, 3, 12, 0, 0] | 3 |

Everything before \`slow\` is always the finished, zero-free part. 🧹 Notice nothing ever **compares sizes**, so sorting is irrelevant. The input was never sorted, and it didn't matter. One pass: O(n).

(Fast/slow pointers also appear with a **linked list**, a chain of items where each one leads to the next, to find the middle or detect a loop. That's a separate lesson.)`,words:["fast/slow pointers","!=","swap","linked list"],quiz:{q:"Do fast/slow pointers (like move_zeroes) need the input sorted?",options:["Yes, always","No, they never compare sizes to decide which way to move","Only if there are zeroes"],answer:1,why:"Opposite-ends pointers need sorting because 'too small, move right' relies on order. Fast/slow pointers just scan and keep; order of sizes is never used."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Using a window when the problem allows gaps.** "Subsequence" is not "subarray". **Why it happens:** the words look similar. **Fix:** check for "contiguous", "consecutive" or "substring" before reaching for a window.\n2. **Recomputing the window instead of updating it.** Writing `sum(nums[left:right + 1])` inside the loop sneaks a k-step job into every round and brings back O(n²). **Fix:** keep a running variable and adjust it by what entered and what left.\n3. **Off-by-one on the window length.** With both ends included, the length is `right - left + 1`, not `right - left`. **Fix:** decide once that your window is inclusive, and trace a tiny example to check.\n4. **Forgetting to update the state when shrinking.** Moving `left` without removing its item leaves stale data, and the condition check lies. **Fix:** pair every `left += 1` with "remove `nums[left]` from the state", done **before** moving.\n5. **Opposite-ends pointers on unsorted data.** It runs without complaint and silently returns a wrong answer. **Fix:** sort first (and say it costs O(n log n)) or use a dictionary.\n6. **Thinking a while inside a for is always O(n²).** It\'s only O(n²) if the inner loop restarts. **Fix:** count total moves: left never goes backwards, so at most 2 × n.\n7. **Negative numbers in a sum-based variable window.** If items can be negative, adding an item no longer always makes the sum bigger, so "shrink when the sum is too big" can break. **Fix:** notice and say so; a different approach is needed. ⚠️',words:[],quiz:{q:"A teammate writes `best = max(best, sum(nums[left:right + 1]))` inside their window loop. What's the problem?",options:["It re-adds the whole window every round, bringing back O(n²)","It gives wrong answers","It doesn't run in Python"],answer:0,why:"The answer is right, but the cost is wrong: each round re-adds up to k items. The whole point of a window is to update a running sum by one add and one remove."}},{emoji:"🎤",title:"How this shows up in interviews",body:`These patterns are everywhere: *longest substring without repeating characters*, *maximum sum subarray of size k*, *minimum size subarray with sum at least target*, *two sum on a sorted array*, *valid **palindrome*** (a word that reads the same backwards, like "level"; two pointers from the ends check it), *3Sum* (three numbers adding to zero) and *container with most water*.

**What to say out loud, in order:**

1. **Name the cue.** *"The problem says contiguous subarray, so the answer is a range with two edges. I'll try a sliding window."* Or: *"The input is sorted and I need a pair, so I'll try two pointers from both ends."*
2. **State the brute force first, with its cost.** *"Checking every subarray is O(n²). I can avoid recomputing by updating a running sum as the window moves."*
3. **Say the state and the condition.** *"My state is a set of the characters in the window. The window is invalid if the incoming character is already in the set."*
4. **Justify the cost.** *"Each index is added once and removed at most once, so it's O(n) even with the inner while loop. Extra memory is O(k) for the set, where k is the number of different characters."*
5. **For two pointers, justify the move.** *"If the sum is too small, the left item can't pair with anything still in range, so discarding it is safe. That only works because the array is sorted."*

**Follow-ups to expect:**
- *"What if the array isn't sorted?"* Sort at O(n log n), or use a dictionary at O(n) time and O(n) extra memory.
- *"What if the numbers can be negative?"* A sum-based variable window can break, because adding an item no longer always increases the sum. Say so.
- *"What if k is larger than the list?"* An edge case: check for it and return early. 🎯`,words:["palindrome"],quiz:{q:"An interviewer asks why your window with a while loop inside a for loop isn't O(n²). Best answer?",options:['"Python loops are fast."','"Because the list is sorted."','"Left only moves forward, so across the whole run each index is added once and removed at most once: at most 2 × n moves."'],answer:2,why:"That's the actual argument: the inner loop never restarts, so total work is bounded by 2 × n. Sorting has nothing to do with windows."}},{emoji:"🏁",title:"Recap: slide, don't redo",body:`You've learned two of the most useful patterns in interviews:

- 🔎 **Cue words** for a window: subarray, substring, contiguous, consecutive, longest or shortest with at most / at least k.
- 🧱 **Contiguous** means the answer is a range defined by **two edges**, which is exactly what a window tracks.
- 🪄 The window's **running state** (sum, set, count map) is **updated incrementally** as edges move: subtract what left, add what arrived. That's what turns **O(n²) into O(n)**.
- 📏 **Fixed-size window**: k is given; add one, remove one each step; **no inner loop**. Example: max sum of k consecutive items.
- 🎈 **Variable-size window**: grow until a condition breaks, **shrink with an inner while loop** until it holds again. Example: longest substring without repeats. Still O(n), because left never moves back.
- 👉👈 **Opposite-ends two pointers** need **sorted** input: each move discards an item only because one side is known to be smaller and the other larger.
- 💥 On **unsorted** input the moves can **skip the real answer**, silently. Sorting first costs **O(n log n)**, and you must say so (or use a dictionary for O(n)).
- 🐢 **Fast/slow pointers** walk in one direction and **don't need sorting**.

Next up: the **✅ Check** step. Slide on over! 🛝`,words:[],quiz:{q:"Which pairing is correct?",options:["Fixed window: needs sorted input. Opposite-ends pointers: no sorting needed","Fast/slow pointers: need sorted input","Variable window: inner shrink loop. Opposite-ends pointers: need sorted input"],answer:2,why:"Variable windows shrink with an inner while loop; opposite-ends pointers rely on sorted order to discard safely. Windows and fast/slow pointers don't need sorting."}}],glossary:[{term:"program",meaning:"A set of instructions that a computer follows to do a job."},{term:"sliding window",meaning:"A technique that keeps a running total (or other summary) over a stretch of a list and updates it as the stretch moves, instead of recomputing."},{term:"two pointers",meaning:"A technique using two position markers that move through a list in a clever order, so each step rules out some possibilities."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"An ordered row of items, written in Python with square brackets, like [7, 2, 9]."},{term:"array",meaning:"Another name for a list: items stored in order, each at a numbered position."},{term:"variable",meaning:"A name that holds a value, like a labelled box. In left = 0, the variable left holds 0."},{term:"index",meaning:"An item's position number in a list, counting from 0. In [7, 2, 9], the 9 is at index 2."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"pointer",meaning:"In this lesson, a variable holding an index, so it 'points at' one position in a list."},{term:"integer",meaning:"A whole number with no decimal part, such as 0, 3 or -7."},{term:"contiguous",meaning:"Touching, with no gaps. Items at positions 3, 4 and 5 are contiguous."},{term:"subarray",meaning:"A contiguous stretch of a list. In [4, 1, 7, 2], [1, 7] is a subarray but [4, 7] is not."},{term:"string",meaning:'Text in a program, written in quote marks, like "cabin".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"substring",meaning:'A contiguous run of characters inside a string. "abi" is a substring of "cabin".'},{term:"subsequence",meaning:'Items taken in their original order but possibly with gaps. "cbn" is a subsequence of "cabin".'},{term:"window",meaning:"The stretch of a list currently being looked at, marked by a left index and a right index."},{term:"edge",meaning:"One end of a window: the left edge (where it starts) or the right edge (where it ends)."},{term:"inclusive",meaning:"Counting both end points as inside. A window from 2 to 4 inclusive holds positions 2, 3 and 4."},{term:"running state",meaning:"Whatever you keep up to date about a window as it moves, such as its sum or which characters are in it."},{term:"Big-O",meaning:"A short way of writing how work grows with input size, such as O(1), O(n) or O(n²)."},{term:"n",meaning:"Shorthand for 'how many items are in the input'."},{term:"O(1)",meaning:"'Constant': a fixed amount of work, however many items there are."},{term:"O(n)",meaning:"'Linear': the work grows in step with the number of items. Twice the items, twice the work."},{term:"O(n²)",meaning:"'Quadratic': the work grows like n × n. Twice the items, four times the work."},{term:"pair",meaning:"Two items considered together, such as two numbers that might add up to a target."},{term:"k",meaning:"In window problems, the given size of the window, such as 3 items in a row."},{term:"consecutive",meaning:"Following one after another with no gaps, like days in a row."},{term:"brute force",meaning:"The simplest, try-everything way of solving a problem. Often slow, but a good starting point."},{term:"incremental",meaning:"Done by a small change to what you already have, rather than starting again from scratch."},{term:"subset",meaning:"Any selection of items from a collection, in any combination, with gaps allowed."},{term:"fixed-size window",meaning:"A window whose length k never changes; each step adds one item on the right and removes one on the left."},{term:"def",meaning:"The Python word that starts creating a function, as in def max_sum_k(nums, k):"},{term:"function",meaning:"A named, reusable recipe of instructions. It takes inputs and hands back a result."},{term:"slice",meaning:"A copy of part of a list, written nums[start:stop]. nums[:3] is the first three items."},{term:"sum",meaning:"A Python tool that adds up all the numbers in a list: sum([2, 1, 5]) is 8."},{term:"loop",meaning:"Code that repeats the same instructions several times."},{term:"for loop",meaning:"A loop written for x in something: that runs the indented lines once for each value."},{term:"range",meaning:"A Python tool that produces whole numbers in order: range(3, 6) gives 3, 4, 5 (it stops before the second number)."},{term:"len",meaning:"A Python tool that counts the items in a list or characters in a string: len([7, 2, 9]) is 3."},{term:"+=",meaning:"Shorthand for 'add this to what's already there'. x += 2 means x = x + 2."},{term:"-=",meaning:"Shorthand for 'subtract this from what's already there'. x -= 2 means x = x - 2."},{term:"max",meaning:"A Python tool that gives back the biggest of its inputs: max(8, 9) is 9."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"condition",meaning:"A rule that is either true or false, such as 'the window has no repeated characters'."},{term:"variable-size window",meaning:"A window that grows by moving its right edge and shrinks by moving its left edge to keep a condition true."},{term:"while loop",meaning:"A loop that keeps repeating as long as a condition is true."},{term:"set",meaning:"A collection that holds each item at most once and can answer 'is x in here?' in about one step."},{term:"in",meaning:"Python's word for asking 'is this item inside that collection?', as in 'a' in seen."},{term:"dictionary",meaning:'A collection of labelled values, like {"a": 2}, where you look a value up by its label.'},{term:"count map",meaning:'A dictionary from each item to how many times it appears, such as {"a": 2, "b": 1}.'},{term:"sorted",meaning:"Arranged in order, from smallest to largest. [1, 3, 4, 6] is sorted."},{term:"<",meaning:"Python's 'is less than' check: 3 < 5 is true."},{term:"==",meaning:"Python's 'is equal to' check. A single = stores a value instead."},{term:"else",meaning:"Python's word for 'otherwise': the lines under it run when the if check was false."},{term:"None",meaning:"Python's special value meaning 'nothing here' or 'no answer'."},{term:"discard",meaning:"To throw away an item from consideration because it cannot be part of the answer."},{term:"sorting",meaning:"Putting a list into order. A good approach takes about n × log n steps."},{term:"O(n log n)",meaning:"The cost of good sorting: more than O(n) but far less than O(n²). About 20 million steps for a million items."},{term:"log n",meaning:"How many times you can halve n before you reach 1. About 20 for a million, about 30 for a billion."},{term:"memory",meaning:"Where a computer keeps the information it is working on. Extra memory use is also measured with Big-O."},{term:"fast/slow pointers",meaning:"Two pointers that both move in the same direction: one checks every item, the other marks where kept items go."},{term:"!=",meaning:"Python's 'is not equal to' check: 3 != 0 is true."},{term:"swap",meaning:"Making two items trade places. In Python: a, b = b, a."},{term:"linked list",meaning:"A chain of items where each item holds a link to the next one, instead of sitting in numbered positions."},{term:"palindrome",meaning:'A word or phrase that reads the same backwards as forwards, such as "level".'}]};export{e as default};
