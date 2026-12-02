const e={id:"intervals-and-bit-tricks",unitId:"tries-intervals-bits",order:3,title:"Interval patterns and bit manipulation tricks",summary:'Two small toolkits come up again and again in interviews: interval patterns for scheduling questions and bit tricks for a handful of classic warm-ups. This lesson covers merging intervals, the greedy "keep the one that ends earliest" rule for removing overlaps, and the sweep line for counting how many intervals overlap at once, then the XOR trick for finding an unpaired number and the n & (n - 1) trick for clearing the lowest set bit. Every idea is traced by hand, with binary shown in tables.',keyPoints:["Intervals almost always start with a sort. Merge: sort by start, then extend the last merged interval while the next start is within it (use max for the end). O(n log n).","Ask whether touching intervals such as [1, 3] and [3, 5] overlap; it changes < to <= (or the order of events in a sweep).","Minimum removals so none overlap: sort by end, keep an interval if it starts at or after the end of the last kept one, count the rest. Keeping the earliest-ending interval leaves the most room. Sorting by start fails: [1, 10] would block [2, 3] and [4, 5].","Sweep line: turn each interval into (start, +1) and (end, -1), sort, and keep a running total; the total is the number of active intervals and its maximum is the peak overlap (the minimum number of meeting rooms). Same answer as the heap-of-end-times method, with a sort and a counter.","XOR: a ^ a = 0, a ^ 0 = a, and order does not matter, so XOR-ing every element cancels the pairs and leaves the single unpaired value: 4 ^ 1 ^ 2 ^ 1 ^ 2 = 4. O(n) time, O(1) space, versus O(n) space for a counting dict.","n - 1 flips the lowest set bit of n and every bit below it, so n & (n - 1) clears the lowest set bit: 12 (1100) becomes 8 (1000). Repeating until zero counts set bits in O(number of set bits); n > 0 and n & (n - 1) == 0 tests for a power of two.","Python integers have no fixed width. When a problem assumes 32 bits, mask with & 0xFFFFFFFF, or loops on negative numbers may never end."],body:"",resources:[{title:"NeetCode: Merge Intervals",url:"https://neetcode.io/problems/merge-intervals",type:"practice",free:!0},{title:"Real Python: Bitwise operators in Python",url:"https://realpython.com/python-bitwise-operators/",type:"article",free:!0},{title:"Tech Interview Handbook: Interval cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/interval/",type:"article",free:!0},{title:"GeeksforGeeks: Bitwise hacks for competitive programming",url:"https://www.geeksforgeeks.org/bitwise-hacks-for-competitive-programming/",type:"article",free:!0}],video:{youtubeId:"44H3cEC2fFM",title:"Merge Intervals - Sorting - Leetcode 56",channel:"NeetCode"},check:[{q:"Explain why the greedy 'keep the interval that ends earliest' rule gives the minimum removals for non-overlapping intervals, and why sorting by start instead can fail.",rubric:["Keeping the earliest-ending interval leaves the most room for later intervals, so it never hurts the count of intervals you can keep.","Sort by end, keep a running end, and skip (count as removed) any interval that starts before it.","Sorting by start can keep a long interval that blocks several short ones, for example [1,10] blocking [2,3] and [4,5].","Complexity is O(n log n) for the sort; the pass is O(n)."]},{q:"Explain how the sweep-line idea counts overlapping intervals and how it relates to the meeting-rooms heap solution.",rubric:["Turn each interval into two events, (start, +1) and (end, -1), and sort them; process ends before starts at equal times if touching does not count.","A running total as you sweep is the number of active intervals; the maximum reached is the peak overlap.","It answers the same question as the heap of end times in meeting rooms, but with a sort and a counter instead of a heap.","Both are O(n log n); the sweep is often simpler when you only need the maximum count."]},{q:"Why does XOR-ing every element find the single number without a partner, and what does n & (n - 1) do? Give a tiny example of each.",rubric:["XOR is associative and commutative, a ^ a = 0 and a ^ 0 = a, so paired values cancel and only the unpaired value survives: 4 ^ 1 ^ 2 ^ 1 ^ 2 = 4.","It runs in O(n) time and O(1) space, beating a hash map's O(n) space.","n - 1 flips the lowest set bit and all bits below it, so n & (n - 1) clears the lowest set bit: 12 (1100) becomes 8 (1000).","Repeating that until n is zero counts set bits in O(number of set bits), and n & (n - 1) == 0 tests for a power of two."]}],bites:[{emoji:"🏢",title:"One meeting room, three questions, and an odd one out",body:`A small office has **one meeting room** 🏢 and a pile of booking requests. Some of them clash. The office manager wants three answers:

1. **Which blocks of time are busy?** (Combine clashing bookings into tidy blocks.)
2. **What's the fewest bookings to cancel** so everything left fits in the one room?
3. If they rent extra rooms instead: **how many rooms are needed at the busiest moment?**

The obvious approach compares **every booking with every other booking**. With 1,000 bookings that's about half a million comparisons, plus lots of fiddly special cases. 😵‍💫 The trick for all three: **sort first, then make one pass**. Each answer takes a few lines.

**A totally different puzzle.** 🔍 In a list where **every number appears twice except one**, find the odd one out:

\`[4, 1, 2, 1, 2]\` → the answer is **4**.

The obvious way: count each number in a lookup table. That works, but needs memory that grows with the list. A **one-line trick using the binary digits of the numbers** does it with **no extra memory at all**. It feels like magic the first time. ✨

These two little toolkits, **interval patterns** and **bit tricks**, come up again and again in interviews, and interviewers expect you to carry them.

**By the end of this lesson you'll be able to:**
- merge overlapping bookings,
- find the fewest cancellations with a "greedy" rule and **explain why it's correct**,
- count the busiest moment with a **sweep line**,
- find the odd one out with **XOR**,
- and use \`n & (n - 1)\` to count binary 1s and spot powers of two. 🚀`,words:[],quiz:{q:"What's the shared trick behind all three meeting-room questions?",options:["Compare every booking with every other","Sort first, then make one pass","Use a lookup table"],answer:1,why:"Sorting puts the bookings in a useful order, so a single pass can answer each question."}},{emoji:"🧰",title:"The Python toolkit",explain:{what:"The Python basics for this lesson, especially sorting lists of pairs by their first or second number.",how:"sorted(pairs) orders pairs by their first number; sorted(pairs, key=lambda x: x[1]) orders them by their second. A lambda is a tiny unnamed function that picks what to sort by.",why:"Every interval technique in this lesson begins with a sort, and choosing what to sort by is the difference between right and wrong answers."},body:"**Code** is instructions for a computer, written in a **programming language**; we use **Python**.\n\n- A **list** is items in order: `[1, 3]`. Each position is an **index**, counted from 0; `out[-1]` is the last item. A list of lists like `[[1, 3], [2, 6]]` holds several pairs.\n- A **tuple** is like a list but written with round brackets and can't be changed: `(5, 1)`.\n- A **function** is a named recipe made with **`def`**; **`return`** hands back the answer.\n- **`if`** / **`else`** choose what to do. **`True`** and **`False`** are Python's yes and no.\n- A **loop** repeats code; a **for loop** runs once per item. `for start, end in pairs:` takes each pair apart into two names. A **while loop** repeats **while** a test stays true.\n- **`print`** shows output; `#` starts a **comment** (a note for humans).\n- `x += 1` means \"add 1 to x\"; `x ^= y` and `x &= y` work the same way for the operators we'll meet.\n\n**Sorting** (arranging smallest to biggest) is our key move:\n\n```python\npairs = [[8, 10], [1, 3], [2, 6]]\nprint(sorted(pairs))                          # shows: [[1, 3], [2, 6], [8, 10]]\nprint(sorted(pairs, key=lambda x: x[1]))      # shows: [[1, 3], [2, 6], [8, 10]]\nprint(sorted([[1, 10], [2, 3]], key=lambda x: x[1]))   # shows: [[2, 3], [1, 10]]\n```\n\n- **`sorted(pairs)`** sorts pairs by their **first** number (ties broken by the second).\n- `key=...` tells `sorted` **what to sort by**. A **`lambda`** is a tiny unnamed function: `lambda x: x[1]` means *\"given x, hand back its second item\"*. So `key=lambda x: x[1]` sorts by the **second** number.\n- In the last line, sorting by the second number puts `[2, 3]` (ends at 3) before `[1, 10]` (ends at 10), even though `[1, 10]` starts first. Keep that example in mind; it's coming back! 👀",words:["code","programming language","Python","list","index","tuple","function","def","return","if","True","False","loop","for loop","while loop","print","comment","sorted","key","lambda"],quiz:{q:"What does `sorted([[5, 6], [1, 9]], key=lambda x: x[1])` give?",options:["[[1, 9], [5, 6]]","[[5, 6], [1, 9]]","[[6, 5], [9, 1]]"],answer:1,why:"The key picks the second number: 6 and 9. Sorting by those puts [5, 6] first."}},{emoji:"📏",title:"Intervals, overlaps and Big-O",explain:{what:"Intervals are ranges with a start and end; whether touching ones overlap depends on closed versus half-open, and Big-O measures cost.",how:"Closed intervals include both ends, so [1, 3] and [3, 5] overlap; half-open ones exclude the end, so they don't. Big-O labels like O(n log n) and O(n²) describe how work grows.",why:"The touching rule changes the code and the answer, so you ask it first; Big-O lets you show that sorting beats comparing every pair."},body:`An **interval** is a range with a start and an end, written \`[start, end]\`, like a meeting from 1 to 3 o'clock. 📅 Two intervals **overlap** if they share some time.

**The touching question.** Do \`[1, 3]\` and \`[3, 5]\` overlap? They meet at 3. It depends what the intervals mean:
- **Closed intervals** include both ends. Then both contain 3, so **yes**, they overlap.
- **Half-open intervals** include the start but **not** the end. Meetings work like this: one ending at 3:00 and another starting at 3:00 **don't clash**. So **no**. 🕒

Neither is "right"; it's a rule of the problem, and it flips \`<=\` versus \`<\` in the code. **Always ask.**

**Measuring speed.** Programmers use **Big-O**: a label for **how the work grows** as the input grows, ignoring small fixed extras. How a program's running time grows is its **time complexity**.

| Label | Meaning | n = 1 million |
|---|---|---|
| **O(1)** | same work whatever the size | 1 step |
| **O(n)** | grows in step with n | about a million |
| **O(n log n)** | n × log n (log n is how many times you can halve n: about 20 for a million) | about 20 million |
| **O(n²)** | n × n: double the input, four times the work | about a trillion 🐌 |

Comparing every booking with every other is about n × n ÷ 2 pairs: **O(n²)**. Sorting costs **O(n log n)**. That's the gap between "a fraction of a second" and "come back tomorrow". ⏱️

We'll also measure **memory**, the computer's working storage. **Space complexity** is how the extra memory a program needs grows with the input.`,words:["interval","overlap","closed interval","half-open interval","Big-O","time complexity","O(1)","O(n)","O(n log n)","log n","O(n²)","memory","space complexity"],quiz:{q:"Two meetings: 2:00 to 3:00 and 3:00 to 4:00, half-open. Do they overlap?",options:["Yes, they share 3:00","No: the first ends just as the second starts","Only if sorted"],answer:1,why:"Half-open intervals exclude their end, so the first meeting doesn't include 3:00. Back-to-back meetings don't clash."}},{emoji:"🧩",title:"Merging intervals (quick refresher)",explain:{what:"Merging sorts intervals by start, then one pass extends the last block or starts a new one.",how:"For each sorted interval, if its start is within the last block's end, set that end to the max of the two ends; otherwise add a new block.",why:"Sorting makes a single pass correct, max handles contained intervals, and the cost is O(n log n) with the sort dominating."},body:`**Problem:** **merge** (combine) all overlapping intervals into single blocks. This answers the manager's first question: which blocks of time are busy?

**The idea:** sort by **start**. Then any interval overlapping the block you're currently building must start **at or before that block's end**, because every later interval starts even later. So **one pass** comparing with only the **last** block is enough.

\`\`\`python
def merge(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:            # overlaps (or touches) the last block
            out[-1][1] = max(out[-1][1], end)       # extend it
        else:
            out.append([start, end])                # gap: new block
    return out

print(merge([[1, 3], [8, 10], [2, 6], [9, 12]]))   # shows: [[1, 6], [8, 12]]
\`\`\`

Line by line: sort by start. \`out[-1]\` is the last block, \`out[-1][1]\` its end. If there's a block and this interval starts within it, **extend** the end using **\`max\`** (Python's "the larger of these"). Otherwise **\`append\`** (add to the end of the list) a new block.

| Interval (sorted) | Last block end | Compare | Action | out |
|---|---|---|---|---|
| [1, 3] | none | | new block | [[1, 3]] |
| [2, 6] | 3 | 2 <= 3 | extend to max(3, 6) = 6 | [[1, 6]] |
| [8, 10] | 6 | 8 > 6 | new block | [[1, 6], [8, 10]] |
| [9, 12] | 10 | 9 <= 10 | extend to max(10, 12) = 12 | [[1, 6], [8, 12]] |

**Two details that matter:**
- \`<=\` treats **touching** intervals as overlapping (closed). Use \`<\` for half-open, and **say which** you chose.
- **\`max\`**, not just \`end\`: for \`[1, 10]\` then \`[2, 3]\`, setting the end to 3 would **shrink** the block. \`max(10, 3)\` keeps 10. ✅

**Cost:** O(n log n) for the sort plus O(n) for the pass, so **O(n log n)**. The sort **dominates** (is the bigger part, so decides the total).`,words:["merge","max","append","dominates"],quiz:{q:"Merge [[1, 4], [2, 3], [5, 6]] (touching counts as overlapping). Result?",options:["[[1, 3], [5, 6]]","[[1, 6]]","[[1, 4], [5, 6]]"],answer:2,why:"[2, 3] sits inside [1, 4], and max keeps 4. Then 5 > 4, so [5, 6] is a new block."}},{emoji:"✂️",title:"Fewest cancellations: the greedy rule",explain:{what:"To keep the most non-overlapping intervals, sort by end and keep each one that starts at or after the last kept one ends.",how:"Walk the intervals in order of end. Keep an interval if start >= the last kept end, updating that end; otherwise count it as removed.",why:"Keeping the earliest-ending interval frees the room soonest, leaving the most space for later intervals, so the fewest need cancelling."},body:`**Problem:** remove as **few** intervals as possible so the rest don't overlap (touching is allowed). Equivalently: **keep as many as possible** in one room.

A **greedy algorithm** (an **algorithm** is a step-by-step recipe) makes the choice that **looks best right now** and **never goes back** on it. 🍰 Greedy is fast and simple, but only correct when you can **argue** that the local choice never hurts. Often it fails! So you must always be able to say *why* it works.

**The greedy rule here: keep the one that ends earliest.**

1. Sort the intervals by their **end**.
2. Walk through them. **Keep** an interval if it starts **at or after** the end of the last kept one.
3. Otherwise, **remove** it (count it).

**Intuition first.** You're choosing meetings for one room. Whatever you keep first, the room is busy until it **ends**. Picking the meeting that **ends earliest** frees the room **soonest**, which leaves **the most room for everything after it**. 🚪

Compare picking the meeting that **starts** earliest: it might run all day and block everything else. Starting early tells you nothing about how much of the room a meeting **uses up**; ending early does.

Before the code, let's make sure the rule is actually **right**, not just plausible. That's the next step, and it's exactly what interviewers ask: ***"Prove the greedy rule."*** 🎤`,words:["greedy algorithm","algorithm"],quiz:{q:'Why is "keep the earliest-ending meeting" a good rule for one room?',options:["It frees the room soonest, leaving the most space for later meetings","Early meetings are more important","It's alphabetical"],answer:0,why:"Whatever you keep, the room is busy until it ends. The earliest end gives everything else the most room."}},{emoji:"🔁",title:"Why the greedy rule is right: the swap argument",explain:{what:"The swap argument proves that keeping the earliest-ending interval never reduces the number you can keep.",how:"Take any best answer and replace its first interval with the earliest-ending one. It ends no later, so it can't clash with anything after it, and the count stays the same. Repeat on what remains.",why:"Greedy rules are often wrong; this argument is what makes this one trustworthy, and interviewers ask for it directly."},body:`Here's the proof, in plain words. It's called a **swap argument** (also "exchange argument"). 🔄

**Setup.** Let E be the interval that **ends earliest** of all. Imagine some **best possible answer** (a largest set of non-overlapping intervals someone could keep). Call its first interval F.

**Step 1: swap F for E.**
- E ends **no later** than F (E ends earliest of all).
- Everything else in the best answer starts **after F ends** (they don't overlap F).
- So everything else starts after E ends too. Swapping F for E **creates no clash**. ✅
- The count is **unchanged**. So there's a best answer that **starts with E**.

**Step 2: repeat.** Having kept E, throw away everything that overlaps it. What's left is a **smaller version of the same problem**, and the same argument says: keep the earliest-ending of those. And so on.

**Conclusion:** taking the earliest end **never hurts** the number of intervals you can keep. At every step, greedy matches some best answer, so at the end it **is** a best answer. 🏆

**A concrete check:**
- Intervals: \`[1, 10]\`, \`[2, 3]\`, \`[4, 5]\`.
- Suppose someone's answer keeps \`[1, 10]\` first.
- Swap it for the earliest-ending, \`[2, 3]\`. Nothing breaks, and now \`[4, 5]\` fits too.
- Their answer had 1 interval; ours has 2.

**Interview sentence:** *"If an optimal answer starts with some other interval, I can swap it for the earliest-ending one without causing a clash, because it ends no later. So greedy is never worse."* 🎤`,words:["swap argument","optimal"],quiz:{q:"In the swap argument, why can't swapping F for E cause a clash?",options:["Because E is shorter","Because E ends no later than F, and everything else starts after F ends","Because E starts first"],answer:1,why:"Everything else in the best answer starts after F ends. E ends at or before F does, so it ends before them too."}},{emoji:"💻",title:"Fewest cancellations: the code",explain:{what:"min_removals sorts by end, keeps intervals that start at or after the last kept end, and counts the rest.",how:"last_end starts at minus infinity so the first interval is kept. For each interval in order of end: if start >= last_end, keep it and update last_end; otherwise add one to removed.",why:"It's the greedy rule turned into six lines, running in O(n log n) with the sort dominating."},body:`\`\`\`python
def min_removals(intervals):
    removed = 0
    last_end = float("-inf")                    # nothing kept yet
    for start, end in sorted(intervals, key=lambda x: x[1]):   # sort by END
        if start >= last_end:
            last_end = end                      # keep it
        else:
            removed += 1                        # it would overlap: remove
    return removed

print(min_removals([[1, 2], [2, 3], [3, 4], [1, 3]]))   # shows: 1
print(min_removals([[1, 10], [2, 3], [4, 5]]))          # shows: 1
\`\`\`

Line by line:
- \`removed = 0\` counts cancellations.
- \`last_end\` is the **end of the last kept interval**. \`float("-inf")\` is **minus infinity**, a number smaller than every other, so the first interval is always kept.
- \`sorted(intervals, key=lambda x: x[1])\` sorts by the **second** number: the **end**. Earliest-ending first.
- \`if start >= last_end:\` the interval starts when or after the room frees up. **Keep it** and move \`last_end\` to its end. (\`>=\` means touching is fine: half-open.)
- Otherwise it overlaps the kept one: \`removed += 1\`.

**Trace the first example.** Sorted by end: \`[1, 2]\`, \`[2, 3]\`, \`[1, 3]\`, \`[3, 4]\`.

| Interval | last_end before | start >= last_end? | Action | removed |
|---|---|---|---|---|
| [1, 2] | −∞ | yes | keep, last_end = 2 | 0 |
| [2, 3] | 2 | 2 >= 2, yes | keep, last_end = 3 | 0 |
| [1, 3] | 3 | 1 >= 3, no | **remove** | 1 |
| [3, 4] | 3 | 3 >= 3, yes | keep, last_end = 4 | 1 |

Three kept, one removed. ✅

Notice: we **don't** need to update \`last_end\` when removing. The removed interval is simply ignored.

**Cost:** O(n log n) for the sort, then O(n) for the pass: **O(n log n)**. For a million bookings, about 20 million comparisons for the sort: a fraction of a second. ⚡`,words:["minus infinity"],quiz:{q:'Why does `last_end` start at `float("-inf")`?',options:["So the very first interval is always kept","To make sorting work","To count removals"],answer:0,why:"Every start is >= minus infinity, so the first (earliest-ending) interval is kept, as the greedy rule says."}},{emoji:"🔍",title:"Worked example: why sorting by start fails",explain:{what:"On [1, 10], [2, 3], [4, 5], sorting by end gives 1 removal while sorting by start gives 2.",how:"By end, the two short meetings are kept first and the long one is removed. By start, the long meeting is kept first and blocks both short ones.",why:"It's the counterexample that proves the sort key matters, and the one to quote when asked why not sort by start."},body:`Take \`[1, 10]\`, \`[2, 3]\`, \`[4, 5]\`: one long meeting and two short ones. 📅

**Sorted by end** (the right way): \`[2, 3]\`, \`[4, 5]\`, \`[1, 10]\`.

| Interval | last_end before | start >= last_end? | Action | last_end after | removed |
|---|---|---|---|---|---|
| [2, 3] | −∞ | yes | keep | 3 | 0 |
| [4, 5] | 3 | 4 >= 3, yes | keep | 5 | 0 |
| [1, 10] | 5 | 1 >= 5, no | remove | 5 | 1 |

**1 removal**, keeping two meetings. ✅

**Sorted by start** (the tempting way): \`[1, 10]\`, \`[2, 3]\`, \`[4, 5]\`.

| Interval | last_end before | start >= last_end? | Action | removed |
|---|---|---|---|---|
| [1, 10] | −∞ | yes | keep, last_end = 10 | 0 |
| [2, 3] | 10 | 2 >= 10, no | remove | 1 |
| [4, 5] | 10 | 4 >= 10, no | remove | 2 |

**2 removals.** ❌ The long interval that **started first** got kept and then **blocked two short ones**.

\`\`\`text
time:  1  2  3  4  5  6  7  8  9  10
       [--------------------------]   [1, 10]  blocks both...
          [--]                        [2, 3]
                [--]                  [4, 5]
\`\`\`

**The lesson:** starting early says **nothing** about how much of the room an interval uses up. Ending early does. That's why the sort key is the **end**.

Keep this three-interval example in your pocket. 🧠 If you ever forget which way to sort, run it in your head: sorting by start gives 2 removals, sorting by end gives 1. It's also the perfect example to give when an interviewer asks *"why not sort by start?"*`,words:[],quiz:{q:"Sorted by START, how many removals for [[1, 10], [2, 3], [4, 5]]?",options:["0","1","2"],answer:2,why:"[1, 10] is kept first (it starts first), and both [2, 3] and [4, 5] start before 10, so both are removed. Sorting by end gives the correct 1."}},{emoji:"🧹",title:"Sweep line: how many at once?",explain:{what:"The sweep line turns each interval into a +1 event at its start and a −1 event at its end, then sorts and sums them.",how:"Walk the events in time order, adding each +1 or −1 to a running total. The total is how many intervals are active; its maximum is the peak overlap.",why:"The count only changes at starts and ends, so checking after each event finds the peak, with just a sort and a counter in O(n log n)."},body:`**Problem:** what's the **largest number of intervals active at the same moment**? That's also the **minimum number of meeting rooms** needed. 🏢🏢

**The idea: turn intervals into events.** Each interval becomes two **events**:
- \`(start, +1)\`: a meeting **begins**, one more room in use.
- \`(end, -1)\`: a meeting **ends**, one room freed.

Sort the events by time and walk through them, keeping a **running total**. The total at any point is the number of meetings in progress. Its **maximum** is the answer.

This is a **sweep line**: imagine a vertical line moving **left to right** across a timeline, updating a counter every time it crosses an event. 🧹

\`\`\`text
time:   0    5    10   15   20        30
        [------------------------------]   [0, 30]
             [----]                        [5, 10]
                       [----]              [15, 20]
in use:   1    2    1    2    1        0
\`\`\`

The line sweeps across. At time 5 a second meeting starts (2 in use); at 10 one ends (1); at 15 another starts (2); and so on. The peak is **2**, so two rooms are enough. ✅

**Why it works:** the only moments when the number of active meetings changes are starts and ends. Between events, nothing changes. So checking the total **right after each event** catches every possible peak. 🎯

**Cost:** n intervals make **2n events**. Sorting them is **O(n log n)**; the sweep is **O(n)**. Total **O(n log n)**.

No pairwise comparing, no special cases: just a sort and a counter.`,words:["event","running total","sweep line"],quiz:{q:"Intervals [1, 5] and [2, 6] and [3, 4]. What's the peak overlap?",options:["2","3","1"],answer:1,why:"At time 3, all three are in progress: [1, 5], [2, 6] and [3, 4]. So the peak is 3, and three rooms are needed."}},{emoji:"💻",title:"Sweep line: the code and the tie rule",explain:{what:"max_overlap builds start and end events, sorts them, and tracks the running total and its maximum; the tie order sets the touching rule.",how:"Tuples sort by time, then by delta, so (t, −1) comes before (t, +1): ends before starts, meaning touching intervals don't overlap. Sorting by (time, −delta) puts starts first instead.",why:"The tie order is the sweep line's version of < versus <=, and getting it right is how you match the problem's touching rule."},body:"```python\ndef max_overlap(intervals):\n    events = []\n    for s, e in intervals:\n        events.append((s, 1))\n        events.append((e, -1))\n    events.sort()           # at equal times, (t, -1) sorts before (t, 1): ends first\n    best = cur = 0\n    for _, delta in events:\n        cur += delta\n        best = max(best, cur)\n    return best\n\nprint(max_overlap([[0, 30], [5, 10], [15, 20]]))   # shows: 2\nprint(max_overlap([[1, 3], [3, 5]]))               # shows: 1\n```\n\nLine by line:\n- Build `events`: a list of tuples, `(start, 1)` and `(end, -1)` for every interval.\n- `events.sort()` sorts the list in place.\n- `best = cur = 0` sets both to 0. `cur` is the running total; `best` is the highest it has reached.\n- `for _, delta in events:` takes each event apart; `_` is a name meaning *\"I don't need this part\"* (the time). `delta` is +1 or −1.\n- Add `delta` to `cur`, and keep the biggest value seen in `best`.\n\n**The tie rule: what happens at equal times?** Python sorts tuples by their **first** item, then by their **second**. At time 3, `(3, -1)` comes **before** `(3, 1)` because −1 is less than 1. So an **end** at 3 is counted **before** a **start** at 3: the meeting ending at 3 frees its room before the next one takes it. **Touching intervals don't overlap** (half-open). That's why `[[1, 3], [3, 5]]` gives 1.\n\n**If touching should count as overlapping** (closed), process **starts first** at equal times:\n\n```python\nevents = [(1, 1), (3, -1), (3, 1), (5, -1)]\nprint(sorted(events, key=lambda ev: (ev[0], -ev[1])))\n# shows: [(1, 1), (3, 1), (3, -1), (5, -1)]\n```\n\nThe key sorts by time, then by the **negated** delta: +1 becomes −1 (comes first), −1 becomes +1 (comes second). Now at time 3 the start is counted first, so the total briefly hits 2. 🔄\n\nSame idea as `<=` versus `<` in merge: **ask about touching**, then pick the tie order.",words:["tie order"],quiz:{q:"With the default `events.sort()`, what's `max_overlap([[1, 4], [4, 6]])`?",options:["2","0","1"],answer:2,why:"At time 4, the end (4, −1) is counted before the start (4, +1), so the total drops to 0 then rises to 1. The peak is 1."}},{emoji:"🔍",title:"Worked example: tracing the sweep",explain:{what:"Two sweep traces: one simple, one with a tie at time 4 that shows how the event order changes the peak.",how:"Sort the events, add each delta to the running total, and record the maximum. At equal times, ends before starts keeps touching intervals apart.",why:"Tracing proves the answer and shows concretely how the touching rule can change 2 rooms into 3."},body:`Trace \`max_overlap([[0, 30], [5, 10], [15, 20]])\`:

| Event (sorted) | delta | cur after | best |
|---|---|---|---|
| (0, +1) | +1 | 1 | 1 |
| (5, +1) | +1 | 2 | **2** |
| (10, −1) | −1 | 1 | 2 |
| (15, +1) | +1 | 2 | 2 |
| (20, −1) | −1 | 1 | 2 |
| (30, −1) | −1 | 0 | 2 |

**Peak 2: two rooms.** ✅ The total always returns to 0 at the end, a nice sanity check: every meeting that started has ended.

**A trickier one, with a tie:** \`[[1, 4], [2, 5], [4, 6]]\`, touching **not** overlapping.

| Event (sorted) | delta | cur after | best |
|---|---|---|---|
| (1, +1) | +1 | 1 | 1 |
| (2, +1) | +1 | 2 | 2 |
| (4, −1) | −1 | 1 | 2 |
| (4, +1) | +1 | 2 | 2 |
| (5, −1) | −1 | 1 | 2 |
| (6, −1) | −1 | 0 | 2 |

At time 4 the end comes **before** the start, so the total goes 2 → 1 → 2, never 3. **Peak 2.**

If touching **did** count (starts first at time 4), the total would go 2 → **3** → 2, and the answer would be **3 rooms**. 😮 One tie rule, a different answer. That's why you ask. 🎤`,words:[],quiz:{q:"In the second trace, why does the total never reach 3?",options:["Because [4, 6] is too short","Because the end at 4 is counted before the start at 4","Because the sweep skips ties"],answer:1,why:"Ends sort before starts at equal times, so [1, 4] frees its room just before [4, 6] takes one. The total dips to 1, then rises to 2."}},{emoji:"⛰️",title:"The heap version, for comparison",explain:{what:"The heap version sorts meetings by start and keeps a heap of room end times, reusing the earliest-free room when possible.",how:"For each meeting, if the smallest end time is at or before its start, pop it (that room is free); then push the meeting's end. The heap's final size is the room count.",why:"It's the other well-known solution, giving the same answer as the sweep line, and interviewers like you to know both."},body:`Another well-known solution to meeting rooms uses a **heap**: a structure that always keeps its **smallest** item at the front, ready to look at instantly. Adding an item (**\`heappush\`**) or removing the smallest (**\`heappop\`**) costs **O(log n)**. In Python it lives in the **\`heapq\`** module (a **module** is a ready-made toolbox you bring in with \`import\`). ⛰️

**The idea:** sort meetings by **start**. Keep a heap of the **end times of rooms in use**. For each meeting:
- If the **earliest-ending room** is already free (its end is at or before this start), **reuse** it: pop that end.
- Then push this meeting's end.

At the finish, the heap's size is the number of rooms.

\`\`\`python
import heapq

def min_rooms(intervals):
    ends = []                                   # heap of end times of rooms in use
    for s, e in sorted(intervals):
        if ends and ends[0] <= s:
            heapq.heappop(ends)                 # that room is free again
        heapq.heappush(ends, e)
    return len(ends)

print(min_rooms([[0, 30], [5, 10], [15, 20]]))  # shows: 2
\`\`\`

\`ends[0]\` is the smallest end time: the room that frees up first. **\`len(ends)\`** is how many items the heap holds.

| Meeting | ends before | ends[0] <= start? | Action | ends after |
|---|---|---|---|---|
| [0, 30] | [] | (empty) | push 30 | [30] |
| [5, 10] | [30] | 30 <= 5? no | push 10 | [10, 30] |
| [15, 20] | [10, 30] | 10 <= 15? yes | pop 10, push 20 | [20, 30] |

Two end times left: **2 rooms**. ✅ Same answer as the sweep.`,words:["heap","O(log n)","heappush","heappop","heapq","module","len"],quiz:{q:"In min_rooms, what does `ends[0]` represent?",options:["The first meeting's start","The end time of the room that frees up soonest","The number of rooms"],answer:1,why:"A heap keeps its smallest item at the front, so ends[0] is the earliest end time among rooms in use."}},{emoji:"⚖️",title:"Sweep or heap?",explain:{what:"The sweep line and the heap of end times solve the same problem with the same O(n log n) cost.",how:"The sweep sorts 2n events and keeps a counter; the heap sorts n meetings and pushes and pops end times. The heap's size and the sweep's total measure the same thing.",why:"Offering both, and knowing the sweep is simpler for just the peak while the heap tracks room assignment, shows depth."},body:`Both answer **"how many rooms at the busiest moment?"** Both cost **O(n log n)**:

| | Sweep line | Heap of end times |
|---|---|---|
| Sort | 2n events: O(n log n) | n meetings: O(n log n) |
| Main loop | add +1 / −1: O(1) each | push/pop: O(log n) each |
| Extra tools | a counter | a heap |
| Total | **O(n log n)** | **O(n log n)** |
| Best when | you only need the **peak count** | you also need **which room** each meeting gets |

**Why they agree.** The heap's size at any moment is the number of rooms currently in use; the sweep's running total is the number of meetings currently in progress. **Same quantity, counted two ways.** 🤝

**Which to choose?** The sweep needs only a **sort and a counter**, so it's often **simpler** when you just want the maximum count. The heap is handy when you also need to know **which room** each meeting goes into (you could store room numbers alongside the end times).

**Interview move:** offer both. *"I can sweep over start and end events, keeping a running count, or keep a heap of end times. Both are O(n log n); the sweep is simpler for just the peak."* That shows you see the same problem from two angles. 🎤

**One more connection:** the sweep line works for **any** "how many at once?" question: the most people in a building, the most checkout tills busy, the most overlapping video clips. Whenever you see "at the same time", think **events plus a running total**. 🧠`,words:[],quiz:{q:"You only need the peak number of overlapping intervals. Which is usually simpler?",options:["The sweep line: a sort and a counter","The heap: it's faster","Neither works"],answer:0,why:"Both are O(n log n), but the sweep needs no heap at all, just sorted events and a running total."}},{emoji:"💡",title:"Bits refresher: AND, OR, XOR",explain:{what:"Integers are rows of bits; AND, OR and XOR combine two numbers bit by bit.",how:"AND gives 1 where both bits are 1, OR where either is, XOR where they differ. Apply the rule to each column: 12 ^ 10 is 1100 ^ 1010 = 0110, which is 6.",why:"XOR and AND are the tools behind both bit tricks in this lesson, so reading them column by column is essential."},body:"Now the bit tricks. 🔢\n\nAn **integer** (a whole number) is stored in **binary**: a row of **bits**, each 0 or 1, like light switches. 💡 **Bit k** is worth **2^k** (2 multiplied by itself k times), counting from 0 on the **right**. So 12 is `1100` (8 + 4) and 13 is `1101` (8 + 4 + 1).\n\n**Bitwise operators** work on each bit position separately:\n\n| a | b | `a & b` (AND) | `a \\| b` (OR) | `a ^ b` (XOR) |\n|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 1 |\n| 1 | 0 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | **0** |\n\n- **AND** `&`: 1 only where **both** are 1.\n- **OR** `|`: 1 where **either** is 1.\n- **XOR** `^` (\"exclusive or\"): 1 where the bits **differ**. Note the last row: two 1s give **0**.\n\n**Example on whole numbers**, 12 and 10:\n\n```text\n  12 = 1100          12 = 1100          12 = 1100\n& 10 = 1010        | 10 = 1010        ^ 10 = 1010\n     = 1000 (8)         = 1110 (14)        = 0110 (6)\n```\n\n```python\nprint(12 & 10, 12 | 10, 12 ^ 10, bin(12))   # shows: 8 14 6 0b1100\n```\n\n**`bin(...)`** shows a number in binary, with `0b` in front.\n\nA **set bit** is a bit that's 1. The **lowest set bit** is the **rightmost** 1: for 12 (`1100`) it's bit 2, worth 4. Keep that phrase handy; it's the star of a later trick. ⭐",words:["integer","binary","bit","2^k","bitwise operator","AND","OR","XOR","bin","set bit","lowest set bit"],quiz:{q:"What is 5 ^ 3? (5 = 101, 3 = 011)",options:["7","1","6"],answer:2,why:"Column by column: 1^0 = 1, 0^1 = 1, 1^1 = 0, giving 110, which is 6."}},{emoji:"✨",title:"XOR cancels pairs",explain:{what:"XOR-ing a list together cancels every pair, leaving the one value without a partner.",how:"a ^ a = 0 and a ^ 0 = a, and XOR can be reordered and regrouped freely. So each pair becomes 0 and disappears, and the leftover is the unpaired value.",why:"It finds the single number without counting anything, and the three facts are exactly what you say aloud in an interview."},body:`Three facts about XOR follow straight from its table:

1. **\`a ^ a = 0\`**: every bit matches itself, so every column gives 0.
2. **\`a ^ 0 = a\`**: XOR with zero changes nothing.
3. **Order and grouping don't matter.** XOR is **commutative** (you can swap the order: \`a ^ b = b ^ a\`) and **associative** (you can regroup: \`(a ^ b) ^ c = a ^ (b ^ c)\`), just like ordinary addition.

**Put them together.** In \`4 ^ 1 ^ 2 ^ 1 ^ 2\`, rearrange freely:

\`4 ^ (1 ^ 1) ^ (2 ^ 2)\` = \`4 ^ 0 ^ 0\` = **4**

**The pairs cancel, and the unpaired value survives.** ✨ That's the whole trick.

You don't actually have to rearrange; going left to right gives the same answer, even though the middle values look random:

| Step | value | binary | running XOR (binary) | running XOR |
|---|---|---|---|---|
| start | | | 000 | 0 |
| ^ 4 | 4 | 100 | 100 | 4 |
| ^ 1 | 1 | 001 | 101 | 5 |
| ^ 2 | 2 | 010 | 111 | 7 |
| ^ 1 | 1 | 001 | 110 | 6 |
| ^ 2 | 2 | 010 | 100 | **4** |

Look at each column of bits: every time a 1 gets flipped on by the first copy of a number, the **second copy flips it back off**. Only 4's bit is flipped an odd number of times, so only it remains. 🪄

**Important limit:** this works only when **every other value appears an even number of times**. If some value appeared three times, it would survive too.`,words:["commutative","associative"],quiz:{q:"What is 6 ^ 9 ^ 6?",options:["9","6","0"],answer:0,why:"Regroup as (6 ^ 6) ^ 9 = 0 ^ 9 = 9. The pair of 6s cancels."}},{emoji:"💻",title:"Single number: the code and why it saves memory",explain:{what:"single_number XORs every element into an accumulator that starts at 0; the pairs cancel and the unpaired value is returned.",how:"acc starts at 0 because 0 ^ x = x. Each number is XORed in; matching pairs turn into 0, so only the lone value remains after one pass.",why:"It runs in O(n) time with O(1) extra memory, compared with O(n) memory for a counting dictionary, which is the improvement interviewers want."},body:'```python\ndef single_number(nums):\n    acc = 0\n    for x in nums:\n        acc ^= x            # pairs cancel; the unpaired value remains\n    return acc\n\nprint(single_number([4, 1, 2, 1, 2]))   # shows: 4\nprint(single_number([7, 3, 5, 3, 7]))   # shows: 5\n```\n\nLine by line: `acc` (short for "accumulator", the value that builds up) starts at 0, the "nothing yet" value for XOR, since `0 ^ x = x`. Each number is XOR-ed in. Pairs cancel; the survivor is returned.\n\n**Trace `[7, 3, 5, 3, 7]` in binary:** 0 ^ 7 = `111`; ^ 3 (`011`) = `100`; ^ 5 (`101`) = `001`; ^ 3 (`011`) = `010`; ^ 7 (`111`) = `101`, which is **5**. ✅\n\n**Why this is the point of the question: memory.**\n\nThe obvious approach is a **dictionary** (a lookup table linking each **key** to a **value**) counting how often each number appears, then finding the one with count 1.\n\n| Approach | Time | Extra memory |\n|---|---|---|\n| Counting dictionary | O(n) | **O(n)**: one entry per distinct number |\n| XOR | O(n) | **O(1)**: a single integer |\n\nBoth read the list once. But for a **billion** numbers, the dictionary needs **gigabytes** (a gigabyte is about a billion bytes, and a byte is a small storage box), while XOR needs **one integer**. 😎 That space saving is usually what the interviewer is fishing for.\n\n**A related puzzle:** *the numbers 0 to n, with one missing.* XOR all the positions 0 to n together **with** all the values. Every present number cancels with its matching position, leaving the missing one. For `[3, 0, 1]`: XOR of 0, 1, 2, 3 and 3, 0, 1 leaves **2**. 🎯',words:["accumulator","dictionary","value","gigabyte","byte"],quiz:{q:"Why is XOR better than a counting dictionary here?",options:["It's faster: O(1) time","Same O(n) time, but only O(1) extra memory instead of O(n)","It works when values appear three times"],answer:1,why:"Both read the list once, so both are O(n) time. XOR keeps a single integer; the dictionary grows with the list."}},{emoji:"🪄",title:"n & (n − 1) clears the lowest set bit",explain:{what:"n & (n − 1) removes the lowest set bit of n.",how:"Subtracting 1 flips the lowest 1 to 0 and every 0 below it to 1, leaving higher bits alone. ANDing with n keeps the higher bits and zeroes the lowest 1 and everything below.",why:"This one identity powers fast bit counting and the power-of-two test, and saying it aloud is what interviewers want before you code."},body:"**What does subtracting 1 do to binary?** It flips the **lowest 1 to 0**, and turns **every 0 below it into 1**. Bits **above** the lowest 1 are unchanged.\n\nIt's the same as borrowing in normal subtraction: 1000 − 1 = 0999 in ordinary numbers; in binary, `1000` − 1 = `0111`.\n\n| | binary | decimal |\n|---|---|---|\n| n | 1**1**00 | 12 |\n| n − 1 | 1**0**11 | 11 |\n| n & (n − 1) | 1**0**00 | 8 |\n\n**Now AND them together:**\n- **Above** the lowest 1: n and n − 1 agree, so AND keeps those bits. ✅\n- **The lowest 1 itself:** n has 1, n − 1 has 0. AND gives **0**. 💥\n- **Below it:** n has 0s, n − 1 has 1s. AND gives **0**.\n\nSo **`n & (n - 1)` is n with its lowest set bit removed.** For 12, the lowest set bit (worth 4) is gone, leaving 8.\n\n```python\nprint(12 & 11, 13 & 12, 8 & 7)    # shows: 8 12 0\n```\n\n- 13 is `1101`, lowest set bit is bit 0. `13 & 12` = `1100` = 12. One bit gone.\n- 8 is `1000`, just one set bit. `8 & 7` = `1000 & 0111` = **0**. Nothing left!\n\nThat last one is a hint for the power-of-two test coming up. 👀\n\n(A cousin trick: `n & -n` keeps **only** the lowest set bit: `12 & -12` is **4**. It works because of how computers store negative numbers. You only need to know the identity.)",words:["n & (n - 1)"],quiz:{q:"What is 10 & 9? (10 = 1010, 9 = 1001)",options:["8","2","1"],answer:0,why:"10 is 1010; its lowest set bit is worth 2. Removing it leaves 1000, which is 8."}},{emoji:"🔢",title:"Counting set bits with the trick",explain:{what:"Repeating n &= n − 1 until n is 0 counts the set bits, one step per bit.",how:"Each round removes exactly one set bit and increments a counter; the loop stops when no 1s remain, so the count equals the number of set bits.",why:"It costs O(number of set bits) rather than checking all 32 positions, and it's a classic warm-up interviewers use to test the identity."},body:`Each \`n &= n - 1\` removes **exactly one** 1 bit. So the number of steps to reach zero is the **number of set bits**. 🔢

\`\`\`python
def count_bits(n):
    count = 0
    while n:
        n &= n - 1          # remove the lowest set bit
        count += 1
    return count

print(count_bits(13), count_bits(12), count_bits(0))   # shows: 3 2 0
\`\`\`

Line by line: \`while n:\` keeps going while n isn't 0 (in Python, 0 counts as false). Each round removes one set bit and adds 1 to the count.

**Trace \`count_bits(13)\`:**

| Step | n (binary) | n − 1 (binary) | n & (n − 1) | count |
|---|---|---|---|---|
| 1 | 1101 (13) | 1100 | 1100 (12) | 1 |
| 2 | 1100 (12) | 1011 | 1000 (8) | 2 |
| 3 | 1000 (8) | 0111 | 0000 (0) | 3 |

Three steps for three set bits. ✅ For 0, the loop never runs: 0 bits.

**Cost:** O(number of set bits). For a **32-bit** number (one stored in exactly 32 bits, as in many languages), that's at most 32, and often far fewer. The more obvious approach, checking every bit one at a time, **always** takes 32 steps, even for a number like 8 with a single 1.

**Try it: \`count_bits(40)\`.** 40 is \`101000\`.
- Step 1: \`101000 & 100111\` = \`100000\` (32).
- Step 2: \`100000 & 011111\` = 0.
- **Two steps, so 2 set bits.**

**In real code**, \`bin(n).count("1")\` counts the 1s for you, and Python 3.10+ has \`n.bit_count()\`. Mention them, but be able to write the loop: that's what's being tested. 🎤`,words:["32-bit"],quiz:{q:"How many loop steps does `count_bits(7)` take? (7 = 111)",options:["1","7","3"],answer:2,why:"7 has three set bits. Each step removes one: 111 → 110 → 100 → 0. Three steps."}},{emoji:"🎯",title:"Is it a power of two?",explain:{what:"A positive number is a power of two exactly when n & (n − 1) is 0.",how:"Powers of two have exactly one set bit, and n & (n − 1) removes the lowest one, leaving zero. The n > 0 check excludes zero, which would otherwise pass.",why:"It's an O(1) one-liner that tests understanding of the identity, with a classic trap at zero."},body:"A **power of two** is 1, 2, 4, 8, 16, ...: 2 multiplied by itself some number of times. In binary, each has **exactly one** set bit:\n\n| n | binary | power of two? |\n|---|---|---|\n| 1 | 1 | yes |\n| 8 | 1000 | yes |\n| 12 | 1100 | no |\n| 16 | 10000 | yes |\n\n**The test:** clearing the lowest set bit of a power of two leaves **nothing**, because that was its only bit. So:\n\n```python\ndef is_power_of_two(n):\n    return n > 0 and n & (n - 1) == 0\n\nprint(is_power_of_two(8), is_power_of_two(12), is_power_of_two(0))   # shows: True False False\n```\n\n- `8 & 7` = `1000 & 0111` = **0** → power of two. ✅\n- `12 & 11` = `1100 & 1011` = `1000` = **8**, not zero → not a power of two. ❌\n- **Why `n > 0`?** Zero has **no** set bits, and `0 & -1` is 0, so without the check, 0 would wrongly pass. 0 isn't a power of two. The `and` (True only if both parts are true) catches it.\n- `40 & 39` is 32, not 0, so **40 is not a power of two**. Matches the 2 set bits we counted. ✅\n\nOne line, constant time: **O(1)**. No loop, no dividing by 2 over and over. ⚡\n\n**Why interviewers love it:** it's tiny, it tests whether you understand **why** `n & (n - 1)` works, and it has a sneaky trap (zero). Say the identity aloud, then mention zero before they do. 🎤",words:["power of two"],quiz:{q:"Without the `n > 0` part, which input is wrongly reported as a power of two?",options:["1","0","2"],answer:1,why:"0 & -1 is 0, so the test passes for 0, but 0 is not a power of two. The n > 0 check rules it out."}},{emoji:"♾️",title:"Python's integers have no fixed width",explain:{what:"Python integers have no fixed width and negatives act as if they had endless 1s, so bit loops on negatives may never end.",how:"Masking with & 0xFFFFFFFF keeps only the lowest 32 bits, giving the pattern a 32-bit language would store; subtract 2^32 if bit 31 is set to recover a negative value.",why:"Problems that assume 32-bit integers need this step in Python, or loops like count_bits run forever on negative input."},body:`In many languages, a normal integer has exactly **32 bits**, and negative numbers are stored as a fixed pattern of 32 bits. **Python is different**: 🐍
- integers **grow as large as needed** (no fixed width),
- and **negative numbers behave as if they had infinitely many 1 bits on the left**.

**That breaks \`count_bits\` for negatives.** Try n = −1: \`-1 & -2\` is **−2**, then −4, −8, ... The infinite 1s on the left never run out, so n **never reaches 0** and the loop runs forever. 😵

**The fix: mask to 32 bits first.** A **mask** is a number used with \`&\` to keep only certain bits.

\`\`\`python
print(count_bits(-1 & 0xFFFFFFFF))   # shows: 32
\`\`\`

- \`0xFFFFFFFF\` is written in **hexadecimal** (base 16, digits 0-9 then A-F, marked by \`0x\`). Each F is four 1 bits, so it's **32 ones**.
- \`x & 0xFFFFFFFF\` keeps only the **lowest 32 bits**, giving exactly the pattern a 32-bit language would store.
- −1 in 32 bits is **all ones**, so the count is **32**. ✅ And the masked number is positive, so the loop ends.

**Going back:** to turn a 32-bit pattern into a signed (possibly negative) value, check **bit 31** (the top bit). If it's set, the pattern means a negative number: subtract 2^32. Otherwise leave it.

**Say it in interviews:** *"Python integers are unbounded, so if the problem assumes 32 bits I'll mask with 0xFFFFFFFF first."* It shows you know exactly where Python differs from other languages. 🎤`,words:["mask","hexadecimal"],quiz:{q:"What does `count_bits(-1)` do in Python, without a mask?",options:["Returns 32","Returns 1","Never finishes"],answer:2,why:"-1 acts as endless 1 bits, so removing one at a time never reaches 0. Mask with 0xFFFFFFFF first to get 32."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Forgetting to sort.** *Why:* example inputs often look sorted already. *Fix:* sort by start for merging, by end for removals, by time for events.\n2. **Sorting by the wrong key.** *Why:* "start" feels natural. *Result:* removals go wrong. *Fix:* run `[1, 10]`, `[2, 3]`, `[4, 5]` in your head: by start gives 2 removals, by end gives 1.\n3. **Not asking about touching intervals.** *Result:* `<=` versus `<` (or the event tie order) is wrong, and so is the answer. *Fix:* ask first.\n4. **Replacing instead of extending with `max`** when merging. *Result:* a contained interval shrinks the block. *Fix:* `max(last_end, end)`.\n5. **Thinking XOR finds any unique element.** *Why:* it seems like magic. *Result:* if a value appears three times, it survives too. *Fix:* it only works when every other value appears an even number of times.\n6. **Forgetting `n > 0` in the power-of-two test.** *Result:* 0 passes. *Fix:* include it.\n7. **Running bit loops on negative Python integers.** *Why:* the code works in Java. *Result:* the loop never ends. *Fix:* mask to 32 bits first.\n\n**The pattern:** for intervals, the danger is the **order** (what you sort by, how ties break). For bits, the danger is the **assumption** (pairs, positive numbers, 32 bits). Check those and you\'re safe. 🛡️',words:[],quiz:{q:"`single_number([5, 5, 5, 2, 2])`: what does the XOR approach return?",options:["5, because 5 appears an odd number of times","2","0"],answer:0,why:"5 ^ 5 cancels, but the third 5 remains, and 2 ^ 2 cancels. So it returns 5. The trick assumes every other value appears an even number of times."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Intervals are scheduling questions in disguise:** calendars, meeting rooms, bookings, video segments. 📅

- Say *"I'll sort first"*, **and say by what and why**: *"by end, because keeping the earliest-ending meeting leaves the most room."*
- **Ask the touching question** before coding.
- Give **O(n log n)** and say the sort dominates.
- For meeting rooms, **offer both** the sweep and the heap and say they have the same cost.

**For bits, say the identity aloud before coding:**
- *"XOR of a number with itself is zero, so the pairs cancel."*
- *"n minus 1 flips the lowest set bit and everything below it, so AND clears that bit."*
- State **O(n) time, O(1) space**: usually exactly what they want.

**Follow-ups to expect:**
- **"Insert one new interval into an already merged, sorted list."** No sort needed: copy the intervals that end before it, merge the ones that overlap it, copy the rest. O(n).
- **"Prove the greedy rule."** The swap argument: replace the first choice of any best answer with the earliest-ending interval; it ends no later, so nothing clashes.
- **"Two numbers appear once, the rest twice."** XOR everything to get \`a ^ b\`; any set bit of that is a place where a and b differ, so split the numbers into two groups by that bit and XOR each group. For \`[1, 2, 1, 3, 2, 5]\` this finds 3 and 5.
- **"Count bits for every number 0 to n."** \`bits[i] = bits[i & (i - 1)] + 1\`: i has one more set bit than i with its lowest bit removed.

**Tests to say aloud:** an empty list, a single interval, one interval inside another, identical intervals; for bits: zero, one, a power of two, and a negative number. 🧪`,words:[],quiz:{q:'For "count bits for every number 0 to n", why does `bits[i] = bits[i & (i - 1)] + 1` work?',options:["i & (i − 1) is i with one set bit removed, so i has exactly one more","It doubles the count","It only works for powers of two"],answer:0,why:"Removing the lowest set bit gives a smaller number whose count is already known. Add 1 for the bit that was removed."}},{emoji:"🏁",title:"Recap: intervals and bit tricks",body:"- 🧩 **Merge:** sort by start, extend with `max` or start a new block. **O(n log n).**\n- ✂️ **Fewest removals:** sort by **end**, keep if `start >= last_end`. The earliest end leaves the most room (the swap argument proves it). Sorting by start fails on `[1, 10]`, `[2, 3]`, `[4, 5]`.\n- 🧹 **Sweep line:** events `(start, +1)` and `(end, -1)`, sorted; the running total's maximum is the peak overlap. Same answer and cost as the **heap** of end times; simpler when you only need the peak.\n- 🤝 **Touching intervals:** decide `<` versus `<=`, and the event tie order. **Ask.**\n- ✨ **XOR:** `a ^ a = 0`, `a ^ 0 = a`, order doesn't matter, so pairs cancel and the unpaired value survives. **O(n) time, O(1) space.**\n- 🪄 **`n & (n - 1)`** clears the lowest set bit; loop it to count bits in O(number of set bits); `n > 0 and n & (n - 1) == 0` tests a power of two.\n- ♾️ **Python integers are unbounded:** mask with `& 0xFFFFFFFF` when a problem assumes 32 bits.\n\nNext: the **✅ Check**. You've got two compact toolkits that interviewers love. Brilliant work! 🎉",words:[],quiz:{q:"Which sort key does each interval technique need?",options:["Merge by end; removals by start","Merge by start; removals by end; sweep events by time","Always by end"],answer:1,why:"Merging needs starts in order, the greedy removal rule needs ends in order, and the sweep processes events in time order."}}],glossary:[{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"list",meaning:"A collection of items kept in order, written with square brackets, like [1, 3]."},{term:"index",meaning:"An item's position number in a list, counting from 0. Index -1 means the last item."},{term:"tuple",meaning:"Like a list but written with round brackets and unchangeable, such as (5, 1)."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true; else gives the alternative."},{term:"True",meaning:`Python's word for "yes".`},{term:"False",meaning:`Python's word for "no".`},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item in a collection."},{term:"while loop",meaning:"A loop that keeps repeating as long as its test stays true."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"sorted",meaning:"Arranged smallest to biggest. Python's sorted(x) returns a sorted copy."},{term:"key",meaning:"What to sort by (as in sorted(x, key=...)), or the label you look things up by in a dictionary."},{term:"lambda",meaning:'A tiny unnamed function written in one line: lambda x: x[1] means "given x, return its second item".'},{term:"interval",meaning:"A range with a start and an end, such as a meeting from 1 to 3, written [1, 3]."},{term:"overlap",meaning:"When two intervals share some time."},{term:"closed interval",meaning:"An interval that includes both its ends, so [1, 3] and [3, 5] overlap at 3."},{term:"half-open interval",meaning:"An interval that includes its start but not its end, like a meeting ending at 3:00 as the next starts."},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, ignoring small fixed extras."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"O(1)",meaning:"Work or memory that stays the same however big the input is."},{term:"O(n)",meaning:"Work or memory that grows in step with the number of items."},{term:"O(n log n)",meaning:"Work of about n times log n steps: the cost of good sorting. About 20 million steps for a million items."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 20 for a million."},{term:"O(n²)",meaning:'Said "O of n squared": work that grows like n times n, such as comparing every pair.'},{term:"memory",meaning:"Where a computer keeps information while it works, like a long street of numbered storage boxes."},{term:"space complexity",meaning:"How the extra memory a program needs grows as the input grows."},{term:"merge",meaning:"Combine overlapping intervals into single blocks."},{term:"max",meaning:`Python's "give me the largest": max(10, 3) is 10.`},{term:"append",meaning:"Add an item to the end of a list."},{term:"dominates",meaning:"Is the larger part of a cost, and so decides how the total grows."},{term:"greedy algorithm",meaning:"A recipe that makes the choice that looks best right now and never goes back on it."},{term:"algorithm",meaning:"A step-by-step recipe for solving a problem."},{term:"swap argument",meaning:"A proof that a greedy choice is safe: swap it into any best answer and show nothing gets worse."},{term:"optimal",meaning:"The best possible, such as keeping the largest possible number of intervals."},{term:"minus infinity",meaning:'Written float("-inf") in Python: a number smaller than every other number.'},{term:"event",meaning:"In a sweep line, a moment where something changes: (time, +1) for a start, (time, -1) for an end."},{term:"running total",meaning:"A count updated step by step as you go, such as meetings currently in progress."},{term:"sweep line",meaning:"Processing events in time order, as if a line moved across a timeline, keeping a running count."},{term:"tie order",meaning:"Which of two events with the same time is handled first. It decides whether touching intervals overlap."},{term:"heap",meaning:"A structure that always keeps its smallest item at the front; adding or removing costs O(log n)."},{term:"O(log n)",meaning:"Work that grows with log n: it barely rises as n gets huge, about 20 steps for a million items."},{term:"heappush",meaning:"Adds an item to a heap, keeping the smallest at the front."},{term:"heappop",meaning:"Removes and returns the smallest item from a heap."},{term:"heapq",meaning:"Python's built-in module of heap tools."},{term:"module",meaning:"A ready-made toolbox of code you bring in with import."},{term:"len",meaning:`Python's "how many items?": len([1, 2]) is 2.`},{term:"integer",meaning:"A whole number, like 12 or -5."},{term:"binary",meaning:"Writing numbers using only 0s and 1s. 12 in binary is 1100."},{term:"bit",meaning:"A binary digit: a single 0 or 1. Bit k of a number is worth 2^k, counting from 0 on the right."},{term:"2^k",meaning:"2 multiplied by itself k times. 2^3 is 8."},{term:"bitwise operator",meaning:"An operator that works on each bit position separately, such as &, | or ^."},{term:"AND",meaning:"Bitwise &: gives 1 only where both bits are 1."},{term:"OR",meaning:"Bitwise |: gives 1 where either bit is 1."},{term:"XOR",meaning:"Bitwise ^ (exclusive or): gives 1 where the two bits differ, so a ^ a is 0."},{term:"bin",meaning:"A Python tool that shows a number in binary: bin(12) is '0b1100'."},{term:"set bit",meaning:"A bit that is 1."},{term:"lowest set bit",meaning:"The rightmost 1 in a number's binary form. For 12 (1100) it is worth 4."},{term:"commutative",meaning:"Order doesn't matter: a ^ b equals b ^ a, as with ordinary addition."},{term:"associative",meaning:"Grouping doesn't matter: (a ^ b) ^ c equals a ^ (b ^ c), as with ordinary addition."},{term:"accumulator",meaning:"A value that builds up as a loop goes, such as a running XOR."},{term:"dictionary",meaning:"A Python lookup table of pairs: each key is linked to a value."},{term:"value",meaning:"The information a dictionary stores next to a key, such as how many times a number appears."},{term:"gigabyte",meaning:"About a billion bytes."},{term:"byte",meaning:"One small storage box in memory, made of 8 bits."},{term:"n & (n - 1)",meaning:"n with its lowest set bit removed. 12 & 11 is 8."},{term:"32-bit",meaning:"Stored in exactly 32 bits, as normal integers are in languages like C and Java."},{term:"power of two",meaning:"A number made by multiplying 2 by itself: 1, 2, 4, 8, 16 and so on. It has exactly one set bit."},{term:"mask",meaning:"A number used with & to keep only certain bits, such as 0xFFFFFFFF for the lowest 32."},{term:"hexadecimal",meaning:"Writing numbers in base 16 with digits 0-9 then A-F, marked with 0x. Each digit is 4 bits."}]};export{e as default};
