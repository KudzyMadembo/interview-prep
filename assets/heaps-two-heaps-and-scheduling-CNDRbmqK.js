const e={id:"heaps-two-heaps-and-scheduling",unitId:"heaps",order:3,title:"Two heaps, scheduling by priority, and when a heap is the wrong tool",summary:"The harder heap questions use a heap as the engine inside a bigger algorithm: two heaps kept in balance to read a running median instantly, a heap of end times to count meeting rooms, a heap of counts to schedule tasks with a cooldown, and a heap of distances in Dijkstra's shortest-path algorithm. This lesson traces each one with the heaps drawn as lists and trees. It finishes with the judgement interviewers care about most: recognising when a heap is the wrong tool and what to use instead.",keyPoints:["Running median: keep the lower half in a max-heap and the upper half in a min-heap, with sizes equal or differing by one; the median is a root or the mean of the two roots.","Each running-median insert does a constant number of heap operations, so O(log n); reading the median is O(1).","Meeting rooms: sort meetings by start, keep a min-heap of end times; if the earliest end is at or before the new start, reuse that room; the heap size is the number of rooms in use. Total O(n log n).","Task scheduler with cooldown: a max-heap of remaining counts picks the most frequent ready task, and a queue holds tasks waiting out their cooldown.","Dijkstra is breadth-first search with a min-heap keyed on distance; Python's heapq has no decrease-key, so push duplicates and skip stale entries when popped (lazy deletion).","Reject a heap when you need the full order (sort), arbitrary removal or update (sorted structure or lazy deletion), k close to n (sort), or keys that are small integers (counting buckets)."],body:"",resources:[{title:"NeetCode: Find Median From Data Stream",url:"https://neetcode.io/problems/find-median-in-a-data-stream",type:"practice",free:!0},{title:"GeeksforGeeks: Dijkstra's shortest path algorithm",url:"https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/",type:"article",free:!0},{title:"MIT 6.006 Introduction to Algorithms (priority queues and shortest paths)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0}],video:{youtubeId:"itmhHWaHupI",title:"Find Median from Data Stream - Heap & Priority Queue - Leetcode 295",channel:"NeetCode"},check:[{q:"Explain why the running-median problem uses two heaps instead of one, and how the balancing rule lets you read the median in O(1).",rubric:["A single heap exposes only one extreme; the median sits in the middle, so you split the data into a lower half and an upper half.","The lower half is a max-heap (its root is the largest small value) and the upper half is a min-heap (its root is the smallest large value).","Keep the sizes equal or differing by one by moving a root across when they drift; the median is then a root or the mean of the two roots.","Each insert is O(log n) because of at most two heap operations; reading the median is O(1)."]},{q:"In the meeting-rooms problem, why do you sort by start time but keep a heap of end times? What does the heap size mean at any moment?",rubric:["Sorting by start lets you process meetings in the order they begin, so you only ever ask whether a room has freed up before this one starts.","The min-heap of end times exposes the room that frees up earliest, which is the only one worth checking.","If the earliest end is at or before the new start, pop it and reuse the room; either way push the new end time.","The heap size after each step is the number of rooms in use, so the answer is the maximum size reached; total O(n log n)."]},{q:"Give two situations where reaching for a heap is the wrong choice, and say what you would use instead and why.",rubric:["When you need the full order of all items, just sort: O(n log n) either way and sorting is simpler to read.","When you need to remove or update arbitrary elements, a heap cannot find them in O(log n); use a balanced tree, a sorted container, or lazy deletion with a tombstone set.","When k is close to n, the O(n log k) advantage disappears and sorting is at least as good.","Dijkstra's stale-entry trick is the lazy-deletion idea in action: skip popped entries that are out of date instead of decreasing keys."]}],bites:[{emoji:"💓",title:"The heart-rate puzzle",body:`You're building a fitness watch. Every second it reads your heart rate, and the screen must show the **median** so far: the middle value if you lined up every reading from smallest to largest.

Easy, right? Just line them all up every second. But after one day that's 86,400 readings, lined up from scratch 86,400 times. Your watch battery would be dead by lunch. 🔋💀

A **heap** (a way of arranging data that always knows its smallest item) doesn't help on its own either: it only knows one *extreme*, the smallest or the largest, and the median lives in the **middle**.

The trick: split the readings into a **lower half** and an **upper half**. Keep the biggest of the lower half and the smallest of the upper half instantly available. The median is right there, sitting between the two. Two heaps, working as a team. 🤝

This lesson also uses a heap as a **clock**. Whenever a problem acts out time passing (meetings starting and ending, tasks waiting their turn, a route being explored), the next thing to happen is "whatever has the smallest time", and a heap hands you exactly that.

**By the end you'll be able to:**
- keep a running median with two heaps,
- work out how many meeting rooms a calendar needs,
- schedule tasks that need a rest between runs,
- find shortest routes with Dijkstra's method and its "skip the out-of-date entries" trick,
- and, just as important in an **interview**, say when a heap is the **wrong** tool and what to use instead.

Every word gets explained as it appears. Let's go! 🏃`,words:["median","heap","interview"],quiz:{q:"Why can't a single heap give you the median directly?",options:["Heaps can't store numbers","A heap only knows one extreme (smallest or largest), but the median is in the middle","Heaps are always sorted"],answer:1,why:"A heap's promise is about its root: the smallest (or largest) item. The middle value could be anywhere in it, so one heap can't hand it over."}},{emoji:"📏",title:"Lists, positions and counting work",explain:{what:"Big-O labels how a job's work grows as n, the number of items, grows. log n is how many times you can halve n to reach 1.",how:"Count the steps for n items and keep the overall shape: fixed (O(1)), halving (O(log n)), in step (O(n)), n times log n (O(n log n)), or n times n (O(n²)).",why:"Every solution in this lesson is chosen by comparing these labels, and interviewers expect you to state them. log of a million is only about 20, which is why heap steps are cheap."},body:`**Code** is instructions for a computer, written in a **programming language** (words and rules a computer understands). We use **Python**, which reads almost like English.

A **list** is a row of items in order, in square brackets. Each item's position number is its **index**, counting from **0**:

\`\`\`python
rates = [72, 80, 65]
print(rates[0])   # shows: 72
\`\`\`

\`print\` shows something on screen. Text after \`#\` is a **comment**, a note the computer ignores.

To compare ideas we ask: **as the number of items (called n) grows, how much more work is there?** The answer is written in **Big-O**, and a job's Big-O is its **complexity**:

- **O(1)**: the same work whatever n is.
- **O(n)**: work grows in step with n.
- **log n**: how many times you can halve n before reaching 1. About 10 for a thousand, 20 for a million, 30 for a billion.
- **O(log n)**: work growing like log n; doubling n adds one step.
- **O(n log n)**: about n × log n steps. Good sorting costs this.
- **O(n²)**: about n × n steps, like comparing every item with every other item.

| n | O(log n) | O(n log n) | O(n²) |
|---|---|---|---|
| 1,000 | 10 | 10,000 | 1 million |
| 1 million | 20 | 20 million | 1 trillion 😱 |

The jump from O(n log n) to O(n²) is the difference between a blink and a week.`,words:["code","programming language","Python","list","index","print","comment","n","Big-O","complexity","O(1)","O(n)","log n","O(log n)","O(n log n)","O(n²)"],quiz:{q:"Checking every pair of 1,000 meetings for overlap is about how many comparisons?",options:["About 10,000","About 1,000","About 1 million (n × n, give or take)"],answer:2,why:"Pairing every item with every other is O(n²): roughly 1,000 × 1,000 = 1 million (exactly 1,000 × 999 ÷ 2 = 499,500 distinct pairs, the same ballpark)."}},{emoji:"🌳",title:"Heap refresher: the tree inside a list",explain:{what:"A min-heap is a complete binary tree where every parent is no bigger than its children; a max-heap is the reverse. Both are stored as a plain list.",how:"The tree is written into the list level by level, so the children of index i sit at 2 × i + 1 and 2 × i + 2, and its parent at (i - 1) // 2. The rule forces the extreme value to index 0.",why:"You can read the extreme instantly, and because the tree is only about log n levels tall, repairing it after a change is cheap. Every pattern in this lesson leans on that."},body:"A **tree** is like a company chart drawn upside down. Each box is a **node** holding a value. The top node is the **root**. Lines go down from a **parent** to each **child** below it (several are called children); a node with no children is a **leaf**. In a **binary tree** each node has at most two children. Rows are **levels**, and the number of levels is the **height**.\n\nA **complete binary tree** fills each level fully, left to right, before starting the next. Because each full level doubles, n nodes need only about log n levels.\n\nA **min-heap** is a complete binary tree where **every parent is less than or equal to its children**. Walk up from any node and the values can only stay the same or shrink, so the **smallest value sits at the root**. A **max-heap** flips the rule: every parent is greater than or equal to its children, so the **largest** is at the root.\n\nThe heap lives in a plain list, level by level, left to right. Stored side by side in memory like this, it's an **array**:\n\n```text\nlist:  [3, 8, 5]           tree:    3\nindex:  0  1  2                    / \\\n                                  8   5\n```\n\nFor the node at index i: children at `2 * i + 1` and `2 * i + 2`, parent at `(i - 1) // 2`. (`//` means divide and drop the remainder, so `5 // 2` is 2.)\n\nA heap is **not sorted**. Only the root is promised. In `[3, 8, 5]` the 8 comes before the 5 even though it's bigger, and that's fine: the rule only links parents to their own children, never brothers and sisters.",words:["tree","node","root","parent","child","leaf","binary tree","level","height","complete binary tree","min-heap","max-heap","array","//"],quiz:{q:"In a max-heap, what is always at the root?",options:["The largest value","The smallest value","The median"],answer:0,why:"A max-heap's rule is that every parent is at least as big as its children, so nothing can be bigger than the root."}},{emoji:"🧰",title:"Push, pop, and Python's heapq",explain:{what:"Push adds a value and pop removes the root; Python's heapq module does both on plain lists, as a min-heap.",how:"Push appends and sifts up; pop moves the last item to the root and sifts down past its smaller child. For a max-heap, store negated numbers.",why:"Each sift follows one root-to-leaf path, so both cost O(log n). Knowing that, and the negation trick, is all the machinery the rest of the lesson needs."},body:`A **swap** means two items trade places. Two moves keep a heap working:

**Push** (add): append the value at the end, then **sift up**: swap it with its parent while it's smaller. Push 2 into \`[3, 8, 5]\`:

\`\`\`text
append 2:     list: [3, 8, 5, 2]      tree:    3
                                              / \\
                                             8   5
                                            /
                                           2
swap with 8:  list: [3, 2, 5, 8]      tree:    3
                                              / \\
                                             2   5
                                            /
                                           8
swap with 3:  list: [2, 3, 5, 8]      tree:    2
                                              / \\
                                             3   5
                                            /
                                           8
\`\`\`

**Pop** (remove the root): move the last item to the root, then **sift down**: swap it with its **smaller** child while it's bigger. Each sift walks one path of about log n levels, so push and pop are **O(log n)**. A **peek**, just reading the root, is **O(1)**.

Python ships these tools in a **module** (a bundle of ready-made tools) called **heapq**, switched on with **import**:

| Tool | Does | Cost |
|---|---|---|
| **heappush**(h, x) | push | O(log n) |
| **heappop**(h) | pop the smallest | O(log n) |
| \`h[0]\` | peek | O(1) |
| **heapreplace**(h, x) | pop the root and push x, in one sift | O(log n) |
| **heapify**(h) | turn a whole list into a heap | O(n) |

heapq only makes **min-heaps**. For a max-heap, **negate** each number (flip its sign: 9 becomes -9) on the way in and flip it back on the way out. The largest number becomes the most negative, so it rises to the root. 🔄`,words:["swap","push","sift up","pop","sift down","peek","module","heapq","import","heappush","heappop","heapreplace","heapify","negate"],quiz:{q:"You push 5, 1 and 9 into a heapq heap as -5, -1 and -9. What does flipping the sign of heappop's result give you?",options:["1","5","9"],answer:2,why:"The root of the stored values is the smallest, -9. Flipping it gives 9, the largest original number. That's how negation makes heapq act as a max-heap."}},{emoji:"⚖️",title:"Two halves, two heaps",explain:{what:"A running median keeps the smaller half of the data in a max-heap and the larger half in a min-heap.",how:"The invariant: everything in low is at most everything in high, and low's size equals high's or is one more. Then the median is low's root, or the mean of both roots when sizes are equal.",why:"A single heap only exposes one extreme, but splitting the data puts the two middle values at the two roots, so the median can be read in O(1) at any moment."},body:`The **median** is the middle value of sorted data. With an even count there are two middle values, and the median is their **mean** (add them and divide by 2). For 1, 3, 5, 15 the middle two are 3 and 5, so the median is 4.

One heap can't help: it only shows an extreme. So split the data into two halves, like a teacher splitting a group of students by height into a "shorter" group and a "taller" group:

- **low** holds the smaller half as a **max-heap**, so its root is the **largest of the small values**.
- **high** holds the larger half as a **min-heap**, so its root is the **smallest of the large values**.

Those two roots are the two people standing nearest the dividing line, which is exactly where the median lives. 🎯

To make this reliable we keep an **invariant**: a fact the code makes true after every single change, so you can trust it whenever you read the answer. Ours has two parts:

1. **Order:** every value in low is ≤ every value in high.
2. **Size:** low has either the same number of items as high, or exactly one more.

Then reading the median is easy:

| Sizes | Median |
|---|---|
| low has one more | low's root (the single middle value) |
| equal | mean of the two roots (the two middle values) |

Either way you only read roots, so reading the median is **O(1)**. ⚡

Example: low holds 1 and 3, high holds 5 and 15. Order holds (3 ≤ 5), sizes are equal, so the median is (3 + 5) ÷ 2 = **4**.`,words:["mean","invariant"],quiz:{q:"low (max-heap) holds 2, 6 and 7; high (min-heap) holds 9 and 12. What's the median?",options:["7","8","6"],answer:0,why:"low has one more item than high, so the median is low's root, its largest value: 7. Check: sorted, the data is 2, 6, 7, 9, 12, and the middle value is 7."}},{emoji:"🧑‍💻",title:"Running median in code",explain:{what:"A RunningMedian class with an add method (three heap steps) and a median method (read the roots).",how:"add pushes into low, moves low's largest up to high, then moves high's smallest back if high got bigger. median returns low's root, or the mean of both roots when sizes match.",why:"Routing every value through low and up guarantees the order rule without any case analysis, and the rebalance guarantees the size rule, so median can trust the roots."},body:`We bundle the two heaps in a **class**: a blueprint for making **objects**, where an object is a bundle of data plus the **functions** (named, reusable recipes) that work on it. A function inside a class is a **method**.

\`\`\`python
import heapq

class RunningMedian:
    def __init__(self):
        self.low = []
        self.high = []

    def add(self, x):
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2

rm = RunningMedian()
for x in [5, 15, 1, 3]:
    rm.add(x)
    print(x, rm.median())
# shows: 5 5
# shows: 15 10.0
# shows: 1 5
# shows: 3 4.0
\`\`\`

Line by line:
- \`def\` starts a function or method. **__init__** is the setup method Python runs when you create an object; **self** means "this particular object", so \`self.low\` and \`self.high\` are its two heaps. low stores **negated** values, since heapq only does min-heaps.
- **Step 1**: push the new value into low (negated).
- **Step 2**: pop low's largest and push it into high. This protects the **order** rule: whatever the new value was, the biggest thing on the low side has just moved up, so nothing in low is bigger than anything in high.
- **Step 3**: \`if\` high now has more items than low (\`len\` gives a list's length), move high's smallest back down. This protects the **size** rule.
- \`median\`: if low is bigger, **return** (hand back) low's root, flipped back to positive. Otherwise return the mean of both roots; \`/\` is division, which gives a decimal like 10.0.
- \`for x in [...]:\` is a **for loop**: it runs the indented lines once for each value.

The "always push into low, move one up, then rebalance" shape means you never have to decide which heap a new value belongs in. It sorts itself out. 🧘`,words:["class","object","function","method","def","__init__","self","if","len","return","/","for loop"],quiz:{q:"Why does add ALWAYS move low's largest up to high in step 2, even when the new value is small?",options:["To keep the order rule: after it, nothing in low can be bigger than anything in high","Because high must always be bigger","It's a mistake; it should only happen sometimes"],answer:0,why:"Whatever x was, the largest value on the low side is passed up, so the order rule can't break. Step 3 then fixes any size imbalance this caused."}},{emoji:"🔍",title:"Trace it: median of 5, 15, 1, 3",explain:{what:"A hand trace of the running median on the values 5, 15, 1 and 3.",how:"For each value: push into low, move low's largest to high, rebalance if high got bigger, then read the roots.",why:"Tracing proves that after every add the two roots are the middle values, which is exactly what the invariant promised."},body:`Values in low are shown as **real** values (not negated) so you can read them; low's root is its largest.

**Add 5.** Push into low → low [5]. Move low's largest up → low [], high [5]. high is bigger, so move 5 back → low [5], high [].
Median: low is bigger, so its root: **5**.

**Add 15.** Push into low → low [15, 5]. Move low's largest (15) up → low [5], high [15]. Sizes 1 and 1: no rebalance.
Median: equal sizes, (5 + 15) ÷ 2 = **10.0**.

**Add 1.** Push into low → low [5, 1]. Move low's largest (5) up; in high it sifts above 15 → low [1], high [5, 15]. high has 2, low has 1, so move high's smallest (5) back → low [5, 1], high [15].

\`\`\`text
low tree:  5        high tree:  15
          /
         1
\`\`\`

Median: low is bigger, so its root: **5**.

**Add 3.** Push into low → low [5, 1, 3]. Move low's largest (5) up; it becomes high's root → low [3, 1], high [5, 15]. Sizes 2 and 2: no rebalance.

\`\`\`text
low tree:  3        high tree:   5
          /                     /
         1                    15
\`\`\`

Median: equal sizes, (3 + 5) ÷ 2 = **4.0**.

**Check:** sorted, the data is 1, 3, 5, 15. The middle two are 3 and 5, mean 4. ✅ The two roots were exactly the two middle values.

Notice how 5 bounced around: up and straight back down when it first arrived, up and back again when 1 arrived, then up for good when 3 arrived. That's fine: the heaps just keep shuffling the nearest-the-line values until both rules hold. 🏓`,words:[],quiz:{q:"Start empty and add 2, then 8. What is the median?",options:["2","5.0","8"],answer:1,why:"Add 2: it ends in low. Add 8: pushed into low, then low's largest (8) moves to high. Sizes are equal, so the median is (2 + 8) ÷ 2 = 5.0."}},{emoji:"⏱️",title:"What the running median costs",explain:{what:"Adding a value to the running median costs O(log n); reading the median costs O(1).",how:"add performs at most five heap operations, each O(log n) on heaps of about n ÷ 2 items. median reads two roots at most.",why:"Re-sorting after every reading would cost O(n log n) each time. Two heaps turn a day of readings into about 85 steps per new reading instead of 1.5 million."},body:`**What are we counting?** Heap operations.

Each \`add\` does at most **five** heap operations: one push into low, one pop from low, one push into high, and maybe one pop from high plus one push into low. Each heap holds at most about n ÷ 2 values, so each operation is O(log n). Five times O(log n) is still **O(log n)**: a fixed number of cheap steps.

Reading the median only looks at roots: **O(1)**.

Compare with the "line them all up every second" plan. Sorting n readings costs about n × log n steps, and you'd do it after **every** reading.

Back to the watch, after a day of n = 86,400 readings (log n is about 17):

| Plan | Work for the next reading (about) |
|---|---|
| Re-sort everything | 86,400 × 17 ≈ 1.5 million steps |
| Two heaps | 5 × 17 = 85 steps |

That's roughly **17,000 times** less work per reading. 🤯 And the gap widens every second the watch keeps running.

One honest caveat: the heaps still store all n readings, so memory grows with n. If you only cared about the last hour of readings, values would need to *leave* as well as arrive. That version (a "sliding window" median) needs extra tricks covered later in this lesson.`,words:[],quiz:{q:"What does reading the median cost with two heaps?",options:["O(n), because you scan both heaps","O(n log n), because you sort","O(1), because you only read the roots"],answer:2,why:"The invariant puts the middle values at the roots, so median just reads low[0] and maybe high[0]. No scanning or sorting needed."}},{emoji:"🏢",title:"Meeting rooms: the idea",explain:{what:"To count meeting rooms, go through meetings sorted by start time while keeping a min-heap of the end times of rooms in use.",how:"For each meeting, check the heap's root (the earliest end). If it's at or before the new start, reuse that room; otherwise open a new one. Push the new end time either way.",why:"Sorting by start means you only ever ask whether some room has freed up; the min-heap puts the earliest-freeing room at the root, so that check is one look. The heap's size is the rooms in use."},body:`Puzzle: *"Given a list of meetings, what's the fewest rooms needed so none overlap?"* Each meeting is an **interval**: a pair \`(start, end)\`, like (9, 10) for nine until ten.

Think like a building manager. 🧑‍💼 Go through the meetings **in the order they start**. When a meeting is about to begin, which room should you check? Only **the one that frees up earliest**. If even that room is still busy, then *every* room is busy, and you must open a new one.

Two ingredients fall out of that:

1. **Sort the meetings by start time**, so you handle them in the order they begin. That way you only ever ask one question: *"has any room freed up before this meeting starts?"*
2. **Keep a min-heap of end times**, one per room in use. Its root is the room that frees up earliest: the only room worth checking.

For each meeting:
- If the earliest end time is **at or before** this start, that room is free: reuse it (swap its old end time for this meeting's end).
- Otherwise every room is busy: open a new room (push this meeting's end time).

Either way, this meeting's end time goes into the heap.

**The heap's size = the number of rooms in use.** So the answer is the biggest size the heap ever reaches.

Why sort by **start** but store **end** times? Starts decide the *order of events* (who needs a room next). Ends decide *when rooms free up* (which room is free soonest). Mixing them up is a classic mistake.`,words:["interval"],quiz:{q:"In the meeting-rooms method, what does the heap's root tell you?",options:["When the room that frees up earliest becomes free","When the next meeting starts","How many rooms there are"],answer:0,why:"The heap holds end times of rooms in use, and as a min-heap its root is the smallest: the earliest-freeing room. The heap's size, not its root, is the room count."}},{emoji:"🧑‍💻",title:"Meeting rooms in code, traced",explain:{what:"A min_rooms function that sorts meetings by start and keeps a heap of end times, traced on four meetings.",how:"For each meeting in start order: if the earliest end is at or before the start, heapreplace it with the new end; else push the new end. Return the heap's size.",why:"The trace shows the heap size tracking rooms in use, and the <= versus < choice shows why boundary rules are worth asking about. Total cost is O(n log n), far better than O(n²) pair checks."},body:`\`\`\`python
import heapq

def min_rooms(intervals):
    ends = []
    for start, end in sorted(intervals):
        if ends and ends[0] <= start:
            heapq.heapreplace(ends, end)
        else:
            heapq.heappush(ends, end)
    return len(ends)

print(min_rooms([(0, 30), (5, 10), (15, 20), (10, 15)]))   # shows: 2
\`\`\`

Line by line:
- \`ends = []\` is the min-heap of end times.
- **sorted()**, Python's sorting tool, returns the meetings in order of start time (pairs are ordered by their first item). \`for start, end in ...\` unpacks each pair into two names.
- \`if ends and ends[0] <= start:\` (\`and\` needs both parts true) means "there's at least one room, and the earliest-freeing one is free by now".
- If so, \`heapreplace\` pops that old end time and pushes the new one in one step: the room is reused.
- \`else:\` (otherwise) every room is busy, so push a new end time: a new room.
- In this version the heap never shrinks (reusing a room replaces, never just pops), so its final size is also its biggest size: the answer.

Trace, with meetings sorted as (0, 30), (5, 10), (10, 15), (15, 20):

| Meeting | Root ≤ start? | Action | Heap after | Rooms |
|---|---|---|---|---|
| (0, 30) | heap empty | push 30 | [30] | 1 |
| (5, 10) | 30 ≤ 5? no | push 10 (sifts above 30) | [10, 30] | 2 |
| (10, 15) | 10 ≤ 10? yes | replace root with 15 | [15, 30] | 2 |
| (15, 20) | 15 ≤ 15? yes | replace root with 20 | [20, 30] | 2 |

Answer: **2 rooms**. ✅

**\`<=\` or \`<\`?** With \`<=\`, a meeting ending at 10 frees its room for one starting at 10. If the problem says touching meetings clash, use \`<\`. The answer can change, so **ask the interviewer**.

**Cost:** sorting is O(n log n), and each of the n meetings does one heap operation, O(log n). Total **O(n log n)**. Checking every pair of meetings for overlap would be O(n²).`,words:["sorted()","and","else"],quiz:{q:"Meetings (1, 5), (2, 6), (5, 8), (6, 9), touching allowed. How many rooms?",options:["2","3","4"],answer:0,why:"Push 5; 5 ≤ 2? no, push 6; 5 ≤ 5? yes, replace with 8 (heap [6, 8]); 6 ≤ 6? yes, replace with 9. The heap never grew past 2. (If touching clashed, using <, the answer would be 3.)"}},{emoji:"😴",title:"Task scheduler: the idea",explain:{what:"A task scheduler with cooldown picks, at each time unit, the ready task with the most copies left, and parks just-run tasks in a queue until their rest is over.",how:"A max-heap of remaining counts holds the ready tasks; a first-in, first-out queue holds resting tasks with the time they'll be ready. Each unit: run from the heap, then move any newly ready task back.",why:"Running the most-frequent ready task first (a greedy choice) avoids piling up forced idle time, and the heap finds that task in O(log m) per step."},body:`Puzzle: *"Run tasks like \`A A A B B\`. Each takes one time unit. The same task must rest for at least **n** units before running again (its **cooldown**). Idle slots are allowed. What's the shortest total time?"* (Here n is the cooldown length, not the number of items.)

Think of a gym with one bench and several people doing sets. After each set, a person must rest before their next one. The person with the **most sets left** is the hardest to fit in, so whenever the bench is free, give it to whoever is **ready** and has the most sets remaining. 🏋️

That "take the best-looking choice right now" style is called **greedy**. Here it gives the right answer, because putting off the busiest task only creates more forced idle time at the end.

Two tools:

1. A **max-heap of remaining counts**, for tasks that are ready. Its root is the ready task with the most copies left.
2. A **queue** for tasks that are resting. A queue is a first-in, first-out line, like a shop queue: you join at the back and leave from the front. Tasks join it in time order, so the one at the front is always the next to be ready again. Python's **deque** (said "deck") is a list that's fast to add to at the back and remove from at the front.

Each time unit:
- If a task is ready, pop the one with the most copies, run one copy, and (if copies remain) put it in the queue with the time it'll be ready again.
- If the task at the front of the queue has finished resting, move it back into the heap.
- If no task was ready, that time unit is **idle** (nothing runs).`,words:["cooldown","greedy","queue","deque","idle"],quiz:{q:"Why does the scheduler prefer the task with the MOST copies left?",options:["It's alphabetical","It's the hardest to fit in, so delaying it creates more idle slots later","It has the shortest cooldown"],answer:1,why:"Every copy of a frequent task needs cooldown gaps. Leaving it until last would force lots of idle time at the end, so the greedy choice runs it as early as possible."}},{emoji:"🧑‍💻",title:"Task scheduler in code, traced",explain:{what:"A least_interval function: a max-heap of task counts plus a deque of resting tasks, traced on A A A B B with cooldown 2.",how:"Each time unit: pop the most frequent ready task, run one copy, park it in the queue until time + n if copies remain; when the queue's front is ready, push it back into the heap.",why:"The trace shows exactly where idle slots come from and why the answer is 7. The same 'heap of ready items plus queue of resting items' shape appears in many scheduling questions."},body:`\`\`\`python
import heapq
from collections import Counter, deque

def least_interval(tasks, n):
    heap = [-c for c in Counter(tasks).values()]
    heapq.heapify(heap)
    waiting = deque()
    time = 0
    while heap or waiting:
        time += 1
        if heap:
            remaining = heapq.heappop(heap) + 1
            if remaining:
                waiting.append((time + n, remaining))
        if waiting and waiting[0][0] == time:
            heapq.heappush(heap, waiting.popleft()[1])
    return time

print(least_interval(["A", "A", "A", "B", "B"], 2))   # shows: 7
\`\`\`

Line by line:
- **Counter** (from the **collections** module) counts each task: A 3, B 2. \`.values()\` gives just the counts. The **list comprehension** \`[-c for c in ...]\` builds a list of the negated counts, [-3, -2], so heapq acts as a max-heap.
- \`waiting\` is the resting queue; each entry is a **tuple** (a small fixed group of values in round brackets): \`(time it's ready, negated count)\`.
- \`while heap or waiting:\` is a **while loop**, repeating while anything is left; \`or\` needs just one side true.
- \`time += 1\` adds 1 to time (\`+=\` means "add to what's there").
- Pop the most frequent task. Counts are negative, so adding 1 means "one fewer left": -3 + 1 = -2. If that's not zero, the task rests until \`time + n\`.
- If the front of the queue is ready now, \`popleft\` removes it and its count goes back into the heap, ready for the **next** unit.

| time | ready (real counts) | runs | resting after | rejoins |
|---|---|---|---|---|
| 1 | A:3, B:2 | A | A:2 ready at 3 | none |
| 2 | B:2 | B | A at 3, B:1 at 4 | none |
| 3 | none | idle | B at 4 | A:2 |
| 4 | A:2 | A | B at 4, A:1 at 6 | B:1 |
| 5 | B:1 | B (last) | A at 6 | none |
| 6 | none | idle | none | A:1 |
| 7 | A:1 | A (last) | none | none |

Schedule: **A B idle A B idle A** = 7 units. ✅ Each unit does O(log m) heap work, where m is the number of different tasks.`,words:["Counter","collections","list comprehension","tuple","while loop","or","+="],quiz:{q:"In the trace, why is time unit 3 idle?",options:["The heap was full","A is resting until 3 and B is resting until 4, so nothing is ready during unit 3","The cooldown is 3"],answer:1,why:"After units 1 and 2, both tasks are resting. A becomes ready only at the END of unit 3 (rejoining for unit 4), so unit 3 has nothing to run."}},{emoji:"🗺️",title:"Graphs and shortest paths",explain:{what:"A graph is nodes joined by edges; with weighted edges, the shortest path is the route with the smallest total cost.",how:"Dijkstra's algorithm explores outward from a start node, always taking next the node with the smallest known distance, which a min-heap keyed on distance supplies.",why:"With unequal edge costs, the fewest-edges route isn't necessarily the cheapest. The heap makes 'which node is closest so far?' an O(log) question instead of a scan."},body:`New setting: maps. 🗺️ A **graph** is a set of points joined by lines. The points are called **nodes** (as in trees), and the lines are called **edges**. Cities and roads, people and friendships, web pages and links: all graphs.

A **weighted** edge has a cost, like a road with a length in kilometres. We write the number of nodes as **V** and the number of edges as **E**.

\`\`\`text
   A ---4---> B
   |        ^ |
   1       /  1
   |      2   |
   v     /    v
   C ---5---> D

edges: A->B 4, A->C 1, C->B 2, B->D 1, C->D 5
\`\`\`

The arrows mean one-way roads. Here V = 4 and E = 5.

A **shortest path** between two nodes is the route with the smallest total edge cost. From A to B, the direct road costs 4, but A → C → B costs 1 + 2 = **3**. Shorter isn't always more direct! 😮

In Python we can store this graph as a **dictionary**: a lookup table pairing each **key** with a value. Here each node is a key, and its value is a list of \`(neighbour, weight)\` pairs:

\`\`\`python
g = {"A": [("B", 4), ("C", 1)], "B": [("D", 1)], "C": [("B", 2), ("D", 5)], "D": []}
\`\`\`

When every edge costs the same, a method called **breadth-first search** (BFS) finds shortest paths: it explores nodes in rings, nearest first, using a queue. But with different costs, "fewest roads" isn't "shortest distance". The next node to finish should be the one with the **smallest known distance**, and "always give me the smallest" is a heap's whole job. Swap BFS's queue for a min-heap keyed on distance, and you get **Dijkstra's algorithm** (an **algorithm** is a step-by-step method for solving a problem; Dijkstra was the Dutch computer scientist who invented this one).`,words:["graph","edge","weighted","V","E","shortest path","dictionary","key","breadth-first search","algorithm","Dijkstra's algorithm"],quiz:{q:"In the graph above, what's the shortest distance from A to D?",options:["5 (A to B to D)","4 (A to C to B to D)","6 (A to C to D)"],answer:1,why:"A → C costs 1, C → B costs 2, B → D costs 1: total 4. The other routes cost 4 + 1 = 5 and 1 + 5 = 6."}},{emoji:"🧑‍💻",title:"Dijkstra in code: push duplicates, skip the stale",explain:{what:"Dijkstra's algorithm with heapq: a dictionary of best distances, a heap of (distance, node), and a check that skips stale entries.",how:"Pop the closest entry; if its distance is worse than the recorded best, skip it. Otherwise try every edge out of it, and whenever a shorter distance appears, record it and push a new entry.",why:"heapq has no decrease-key, so pushing duplicates and skipping the stale ones (lazy deletion) gives the same answer with simple code."},body:"```python\nimport heapq\n\ndef dijkstra(graph, src):\n    dist = {src: 0}\n    heap = [(0, src)]\n    while heap:\n        d, u = heapq.heappop(heap)\n        if d > dist[u]:\n            continue\n        for v, w in graph[u]:\n            nd = d + w\n            if nd < dist.get(v, float(\"inf\")):\n                dist[v] = nd\n                heapq.heappush(heap, (nd, v))\n    return dist\n```\n\nLine by line:\n- `dist` is a dictionary of the best distance found so far to each node. The start node `src` is 0 away from itself.\n- The heap holds `(distance, node)` tuples, so it's ordered by distance.\n- Pop the closest entry: distance `d`, node `u`.\n- `if d > dist[u]: continue` skips out-of-date entries (more below). `continue` means \"skip the rest of this round of the loop and start the next\".\n- For each neighbour `v` reached by an edge of weight `w`, the new distance through u is `nd = d + w`.\n- `dist.get(v, float(\"inf\"))` looks up v's best distance, or gives **infinity** (a value bigger than any number) if we've never reached v. If the new distance beats it, record it and push `(nd, v)`.\n\n**The out-of-date entry trick.** A textbook heap can *lower* an entry's distance in place when a shorter path turns up; this is called **decrease-key**. Python's heapq can't, because it can't find an arbitrary entry quickly. So instead we push a **new** entry with the better distance and leave the old one in the heap. The old one is now a **stale entry**: still sitting there, but out of date.\n\nWhen a stale entry is eventually popped, its distance is bigger than the best in `dist`, so `d > dist[u]` is true and it's skipped. Leaving items in place and ignoring them when they surface is called **lazy deletion**. 😴",words:["continue","infinity","decrease-key","stale entry","lazy deletion"],quiz:{q:'You pop (7, "B") but dist["B"] is 3. What happens?',options:["B's distance is updated to 7","The entry is stale, so it's skipped with continue","The program crashes"],answer:1,why:"A shorter path to B (length 3) was found after this entry was pushed. 7 > 3, so the entry is out of date and the loop moves on without using it."}},{emoji:"🔍",title:"Trace it: Dijkstra from A",explain:{what:"A hand trace of Dijkstra's algorithm from node A on the four-node example graph.",how:"Six pops: A, C, B, a stale B, D, and a stale D. Each real pop relaxes its edges and may push improved entries; stale pops are skipped.",why:"Seeing the stale entries appear and get skipped shows the lazy-deletion trick working, and the final distances match the shortest routes you can check by eye."},body:`Run \`dijkstra(g, "A")\` on the graph from two cards ago. Heap entries are \`(distance, node)\`.

\`\`\`text
pop (0,A): dist A=0. B via A = 4, C via A = 1. push both.
           heap: [(1,C), (4,B)]
                  tree:   (1,C)
                          /
                       (4,B)

pop (1,C): B via C = 1+2 = 3 < 4, so dist B=3, push (3,B).
           D via C = 1+5 = 6, new, so dist D=6, push (6,D).
           heap: [(3,B), (4,B), (6,D)]
                  tree:   (3,B)
                          /    \\
                       (4,B)  (6,D)

pop (3,B): D via B = 3+1 = 4 < 6, so dist D=4, push (4,D).
           heap: [(4,B), (6,D), (4,D)]
                  tree:   (4,B)
                          /    \\
                       (6,D)  (4,D)

pop (4,B): 4 > dist B (3): STALE, skip.
           heap: [(4,D), (6,D)]

pop (4,D): D has no outgoing edges.
           heap: [(6,D)]

pop (6,D): 6 > dist D (4): STALE, skip.
           heap: []  -> stop
\`\`\`

\`\`\`python
g = {"A": [("B", 4), ("C", 1)], "B": [("D", 1)], "C": [("B", 2), ("D", 5)], "D": []}
print(dijkstra(g, "A"))   # {'A': 0, 'B': 3, 'C': 1, 'D': 4}
\`\`\`

Final distances: **A 0, C 1, B 3, D 4**. 🎉

Two stale entries, (4,B) and (6,D), were skipped. Each was pushed when it was the best known, then beaten by a shorter path found later. Rather than hunting them down inside the heap, we let them rise to the root and ignored them there. Lazy, and correct.

Check the answers by eye against the map: C is 1 away (the direct road). B is 3 away via C, beating the direct road's 4. D is 4 away via C and B, beating both 5 (A, B, D) and 6 (A, C, D).

Also notice the order nodes were finalised: A (0), C (1), B (3), D (4). Always closest first, like ripples spreading out from a stone dropped in a pond, except the ripples move faster along cheap roads. 🌊`,words:[],quiz:{q:"Why was (6,D) still in the heap at the end?",options:["Because D is unreachable","It was pushed when 6 was D's best distance, then a shorter path (4) was found; the old entry was left in place","Because 6 is the answer for D"],answer:1,why:"Lazy deletion leaves the old entry where it is. When it finally reaches the root, 6 > dist[D] = 4, so it's recognised as stale and skipped."}},{emoji:"✅",title:"Why skipping stale entries is safe",explain:{what:"Skipping stale entries is correct whenever all edge weights are zero or more; Dijkstra then costs O((V + E) log V).",how:"When a node is popped at its best distance, every remaining entry is at least as large, and adding non-negative edges can't shrink a total, so that distance is final and later entries are stale.",why:"This is the reason you can trust lazy deletion here, and the negative-weight case is a favourite interview follow-up."},body:`Is it really safe to ignore those stale entries? Yes, as long as **no edge has a negative weight**.

The argument, step by step:
1. The heap always pops the **smallest** distance left.
2. Suppose node u is popped with distance d, and d equals \`dist[u]\`, its best known distance.
3. Every other entry still in the heap has distance **≥ d** (that's what "smallest" means).
4. Any other route to u would start from one of those entries and add more edges. Edge weights are never negative, so adding them can only keep the total the same or make it bigger.
5. So no route found later can beat d. **u's distance is final.** Any later entry for u is bigger, carries no new information, and can be skipped. ✅

**When does it break?** With a **negative** edge weight (imagine a road that pays you to drive on it). Then a route that looks longer at first could become shorter after a negative edge, so step 4 fails, the "first pop is final" argument collapses, and Dijkstra can give wrong answers. That needs a different method (one called Bellman-Ford). Zero-weight edges are fine: they're not negative.

**Cost.** What are we counting? Heap operations. Each edge can cause at most one push, so the heap holds at most about E entries, and each push or pop costs O(log E). Since E is at most about V × V, log E is at most about 2 × log V: the same Big-O as log V. Every node and edge is looked at a fixed number of times, so the total is:

> **O((V + E) log V)**

For a road map with 1 million places and 3 million roads: about 4 million × 20 = 80 million steps. A blink. ⚡`,words:["O((V + E) log V)","negative weight"],quiz:{q:"Why does Dijkstra's 'first pop is final' argument fail with a negative edge weight?",options:["Negative numbers can't go in a heap","A route that looks longer could become shorter after a negative edge, so a popped distance might not be final","It doesn't fail; Dijkstra handles negative weights"],answer:1,why:"The argument relies on extra edges never shrinking a total. A negative edge can shrink it, so a later route could beat a node that was already popped."}},{emoji:"🙅",title:"When a heap is the WRONG tool",explain:{what:"Heaps only give the extreme item cheaply; several common needs call for something else.",how:"Full order or k near n: sort. Arbitrary removal or update: lazy deletion with a tombstone set if rare, a sorted structure (balanced binary search tree, or a bisect-maintained list) if frequent. Small whole-number keys: counting buckets.",why:"Choosing the right tool, and saying why, shows the interviewer you understand what a heap is for, not just how to call it."},body:`A heap does one thing brilliantly: hand you the current minimum (or maximum), again and again, while items keep arriving. Reach for something else when the problem needs more than that.

**1. You need everything in order.** Just sort: O(n log n), and afterwards you can jump to any position. Popping a heap n times is also O(n log n), but it's more code and you can't jump to "the 500th item".

**2. k is close to n.** "Top k" with a heap costs O(n log k). As k approaches n, that approaches O(n log n), the cost of sorting. Sorting is just as fast and simpler.

**3. You need to find, remove or update any item, not just the root.** A heap isn't sorted, so finding an item means checking one after another: O(n).
- If removals are **rare**, use lazy deletion: record removed items in a **set** (a collection that can tell you very quickly whether it holds something), called a **tombstone** set (a marker that says "this one is dead"). Skip them when they reach the root, exactly as Dijkstra skips stale entries.
- If removals or updates are **frequent**, use a structure that keeps everything sorted and can find any value in about log n steps: a **balanced binary search tree**, or in Python a sorted list kept in order with the **bisect** module.

**4. You need both the smallest and largest repeatedly, with removals.** Two heaps plus lazy deletion works, but a sorted structure is simpler to reason about.

**5. The keys are small whole numbers.** Counting into buckets beats a heap entirely. That's the next card. 🪣

Saying "I considered a heap, but here I need X, so I'll use Y" is a strong interview moment.`,words:["set","tombstone","balanced binary search tree","bisect"],quiz:{q:"A problem needs you to delete arbitrary items often and always know the minimum. Best choice?",options:["A plain heap: deletion is O(log n)","A sorted structure such as a balanced binary search tree, which can find and remove any value in about log n steps","A list you re-sort every time"],answer:1,why:"A heap can't find an arbitrary item quickly (O(n)). With frequent removals, a structure that keeps everything sorted finds, removes and reports the minimum in about log n steps."}},{emoji:"🪣",title:"Buckets beat heaps for small counts",explain:{what:"Bucket counting finds the k most frequent items in O(n) by placing each item on a 'shelf' numbered by its count.",how:"Counts can't exceed n, so make n + 1 empty lists, put each item in the list for its count, then read lists from the highest count down until you have k items.",why:"When keys are small whole numbers, direct placement avoids comparisons entirely, beating the heap's O(n log k)."},body:`*"Return the k most frequent items."* The heap way costs O(n log k). But a count can never be bigger than n (the number of items), so there's a faster way: **buckets**. 🪣

Picture shelves numbered 0 to n. Put each item on the shelf matching its count. Then read shelves from the top down until you've collected k items. No comparing, no heap.

\`\`\`python
from collections import Counter

def top_k_frequent_buckets(items, k):
    counts = Counter(items)
    buckets = [[] for _ in range(len(items) + 1)]
    for item, c in counts.items():
        buckets[c].append(item)
    out = []
    for c in range(len(buckets) - 1, 0, -1):
        for item in buckets[c]:
            out.append(item)
            if len(out) == k:
                return out
    return out

print(top_k_frequent_buckets(["a", "b", "a", "c", "b", "a"], 2))   # shows: ['a', 'b']
\`\`\`

Line by line:
- \`Counter(items)\` gives a: 3, b: 2, c: 1.
- \`range(len(items) + 1)\` produces the numbers 0 to 6 (**range** counts up, stopping just before its end number). So \`buckets\` is 7 empty lists: shelves 0 to 6. The \`_\` is a name meaning "I don't need this number".
- Each item is **appended** (added to the end) to the shelf for its count: shelf 3 gets "a", shelf 2 gets "b", shelf 1 gets "c".
- \`range(len(buckets) - 1, 0, -1)\` counts **down**: 6, 5, 4, 3, 2, 1. Shelves 6 to 4 are empty; shelf 3 gives "a", shelf 2 gives "b", and we have k = 2, so return.

**Cost:** there are at most n + 1 shelves. Filling them touches each distinct item once; reading them touches each shelf once. Both are **O(n)**: no log at all. 🏎️

This only works because the keys are **small whole numbers** with a known top limit. For keys like prices with decimals, or distances on a map, you're back to heaps or sorting.`,words:["bucket","range","_","append"],quiz:{q:"Why can't any count be bigger than len(items)?",options:["Python limits counts","An item can't appear more times than there are items in total","Because buckets are sorted"],answer:1,why:"If there are n items in total, no single item can appear more than n times. That's what lets us create exactly n + 1 shelves, numbered 0 to n."}},{emoji:"🪤",title:"Traps beginners fall into",body:`A **bug** is a mistake in code that makes it behave wrongly. The classic ones here:

1. **Forgetting to negate in the max-heap half.** low must store \`-x\`, and you must flip the sign back when reading its root. Forget either and the median is nonsense.
2. **Letting the two heaps' sizes drift.** If they can differ by two, the roots aren't the middle values any more. Rebalance after **every** add.
3. **Pushing straight into "the right heap" without moving a root across.** A value can land on the wrong side and break the order rule. Always route through low and up.
4. **Sorting meetings by end time.** Go through them by **start** time; the heap holds **end** times.
5. **Using \`<\` when touching meetings may share a room (or \`<=\` when they can't).** Ask which the problem wants; the answer can change.
6. **Treating Dijkstra's stale entries as a bug.** They're expected. Skip them with the distance check.
7. **Running Dijkstra with negative edge weights.** The "first pop is final" argument breaks. A different method is needed.
8. **Using a heap when sorting once would do.** If you only need the order once, sort.

Why do these happen? Mostly because each pattern has two similar-looking choices (start vs end, \`<\` vs \`<=\`, negate vs not), and under pressure people grab the wrong one. Before coding, say each choice out loud with its reason. 🗣️`,words:["bug"],quiz:{q:"Your running median gives 15 for the data 1, 3, 5. What's the most likely bug?",options:["The heaps' sizes are balanced","low's root was read without flipping its sign back, or values weren't negated going in","The data has an odd count"],answer:1,why:"The true median is 3. A wildly wrong value usually means the max-heap side was stored or read with the wrong sign, so its 'root' isn't the largest small value."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Two-heap and scheduling questions are common in the second half of an interview. **Name the pattern before you code.**

**What to say out loud:**
> *"The median sits between two halves, so I keep the lower half in a max-heap and the upper half in a min-heap, sizes within one. The median is at the roots: O(log n) per add, O(1) per read."*

> *"This acts out time passing, so a min-heap of end times is my clock. Sort by start, reuse the earliest-ending room if it's free; the heap size is rooms in use. O(n log n)."*

> *"Dijkstra is breadth-first search with a heap keyed on distance. heapq has no decrease-key, so I push duplicates and skip stale entries: lazy deletion."*

> *"I considered a heap, but I need arbitrary removal, so I'd use a sorted structure"* (or: *"k is close to n, so I'll just sort"*).

**Follow-ups to expect:**
- *"Median of only the last k readings?"* This is a **sliding window**: a fixed-size stretch of the most recent items that slides forward as new ones arrive. Use two heaps plus lazy deletion for values leaving the window.
- *"What if touching meetings conflict?"* Switch \`<=\` to \`<\`.
- *"Why is the stale check correct?"* The non-negative-weights argument.
- *"Negative weights?"* Dijkstra fails; a different method is needed.

**Tricky inputs to test:** a single value, two equal values, all meetings overlapping, no meetings at all, a node Dijkstra can't reach (it simply never appears in \`dist\`), and a zero-weight edge (fine). 💪`,words:["sliding window"],quiz:{q:"An interviewer asks how many rooms a set of meetings needs. What's the best opening?",options:[`"I'll compare every pair of meetings."`,`"I'll sort by start time and keep a min-heap of end times; the heap size is the rooms in use. O(n log n)."`,`"I'll sort by end time and count."`],answer:1,why:"It names the pattern, the two key choices (sort by start, heap of ends), what the heap size means, and the cost. Comparing every pair is O(n²)."}},{emoji:"🏁",title:"Recap: heaps as a team and as a clock",body:`Look what you can do now:

- ⚖️ **Running median**: a **max-heap** for the lower half and a **min-heap** for the upper half, sizes equal or low one bigger. The median is low's root, or the mean of both roots.
- ⏱️ Each add is **O(log n)** (at most five heap operations); reading the median is **O(1)**.
- 🏢 **Meeting rooms**: sort by **start**, keep a min-heap of **end** times; reuse the room if its end is at or before the new start. Heap size = rooms in use. **O(n log n)**.
- 😴 **Task scheduler**: a max-heap of remaining counts picks the most frequent **ready** task; a **queue** holds tasks in **cooldown**.
- 🗺️ **Dijkstra**: a min-heap keyed on distance; push duplicates and skip **stale entries** (lazy deletion). Correct with non-negative weights. **O((V + E) log V)**.
- 🙅 **Not a heap** when you need the full order (sort), k near n (sort), arbitrary removal or update (lazy deletion with a tombstone set, or a sorted structure), or small whole-number keys (**buckets**, O(n)).

Next up: the **✅ Check**. Explain these in your own words and see what the coach says. You've got this! 🎉`,words:[],quiz:{q:"Last one! In the meeting-rooms method, what does the heap's size mean?",options:["The number of meetings so far","The number of rooms in use","The earliest end time"],answer:1,why:"Each entry is the end time of one occupied room, so the count of entries is the number of rooms in use. The biggest size it reaches is the answer."}}],glossary:[{term:"median",meaning:"The middle value when data is lined up smallest to largest. With an even count, the mean of the two middle values."},{term:"heap",meaning:"A way of arranging data that always keeps its smallest (or largest) item at the front, while adding and removing stay cheap."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A row of items kept in order, written in Python with square brackets."},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"n",meaning:"Shorthand for how many items there are. (In the task scheduler, n is the cooldown length instead.)"},{term:"Big-O",meaning:"A way of describing how much more work a job takes as the number of items grows, written like O(1) or O(n)."},{term:"complexity",meaning:"How the work (or storage) a job needs grows with the size of its input, usually given in Big-O."},{term:"O(1)",meaning:"Constant time: the same work however many items there are."},{term:"O(n)",meaning:"Linear time: work that grows in step with the number of items."},{term:"log n",meaning:"How many times you can halve n before you reach 1. About 10 for a thousand, 20 for a million."},{term:"O(log n)",meaning:"Work that grows very slowly: one extra step each time n doubles."},{term:"O(n log n)",meaning:"About n times log n steps: the cost of good sorting."},{term:"O(n²)",meaning:"About n times n steps, like comparing every item with every other. A million items means about a trillion steps."},{term:"tree",meaning:"A way of arranging items like an upside-down company chart: one item at the top, each linked to items below it."},{term:"node",meaning:"One point holding a value, in a tree or a graph."},{term:"root",meaning:"The single node at the top of a tree."},{term:"parent",meaning:"The node directly above another node in a tree, linked to it."},{term:"child",meaning:"A node directly below another node in a tree, linked to it."},{term:"leaf",meaning:"A node with no children."},{term:"binary tree",meaning:"A tree where every node has at most two children."},{term:"level",meaning:"How far down the tree a node sits. The root is level 1."},{term:"height",meaning:"The number of levels in a tree."},{term:"complete binary tree",meaning:"A binary tree whose levels are all full except perhaps the last, which fills from the left with no gaps."},{term:"min-heap",meaning:"A heap where every parent is less than or equal to its children, so the smallest value is at the root."},{term:"max-heap",meaning:"A heap where every parent is greater than or equal to its children, so the largest value is at the root."},{term:"array",meaning:"A list whose items sit side by side in memory, numbered from 0. Python lists work this way."},{term:"//",meaning:"Python's divide-and-drop-the-remainder sign: 5 // 2 is 2."},{term:"swap",meaning:"Make two items trade places."},{term:"push",meaning:"Add an item to a heap: append it, then sift it up."},{term:"sift up",meaning:"Repeatedly swap an item with its parent while it is smaller, so it rises to its proper spot."},{term:"pop",meaning:"Remove the root of a heap and hand it back: move the last item to the root, then sift it down."},{term:"sift down",meaning:"Repeatedly swap an item with its smaller child while it is bigger, so it sinks to its proper spot."},{term:"peek",meaning:"Look at the root (h[0]) without removing it. O(1)."},{term:"module",meaning:"A bundle of ready-made Python tools that you switch on with import."},{term:"heapq",meaning:"Python's built-in module of heap tools. It works on plain lists and gives a min-heap."},{term:"import",meaning:"The Python word that switches on a module, like import heapq."},{term:"heappush",meaning:"heapq's push: heapq.heappush(h, x). O(log n)."},{term:"heappop",meaning:"heapq's pop: heapq.heappop(h) removes and returns the smallest. O(log n)."},{term:"heapreplace",meaning:"heapq tool that pops the root and pushes a new item in one sift."},{term:"heapify",meaning:"heapq tool that turns a whole list into a heap in one go, in O(n)."},{term:"negate",meaning:"Flip a number's sign, so 9 becomes -9. Used to make heapq behave as a max-heap."},{term:"mean",meaning:"The average: add the values and divide by how many there are. The mean of 3 and 5 is 4."},{term:"invariant",meaning:"A fact your code keeps true after every change, so you can rely on it whenever you read the answer."},{term:"class",meaning:"A blueprint for making objects: it bundles some data with the functions that work on it."},{term:"object",meaning:"One thing made from a class, holding its own data, like one RunningMedian with its own two heaps."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def."},{term:"method",meaning:"A function that belongs to a class, used with a dot, like rm.add(5)."},{term:"def",meaning:"The Python word that starts creating a function or method: def name(inputs):"},{term:"__init__",meaning:"The setup method Python runs automatically when a new object is made from a class."},{term:"self",meaning:"Inside a class's methods, the name for 'this particular object'."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a condition is true."},{term:"len",meaning:"A Python tool that gives how many items a list holds."},{term:"return",meaning:"Inside a function, hands the answer back to whoever used it, and stops the function."},{term:"/",meaning:"Python's division sign. It always gives a decimal answer: 20 / 2 is 10.0."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for each item."},{term:"interval",meaning:"A pair (start, end) describing a stretch of time, like a meeting from 9 to 10."},{term:"sorted()",meaning:"Python tool that returns a sorted copy of a list. Pairs are sorted by their first item first."},{term:"and",meaning:"A Python word joining two conditions; the whole thing is true only if both are true."},{term:"else",meaning:"A Python word for 'otherwise': its lines run when the if condition above was false."},{term:"cooldown",meaning:"A required rest before the same kind of task may run again."},{term:"greedy",meaning:"A strategy that always takes the best-looking choice right now, without planning ahead. It works for some problems."},{term:"queue",meaning:"A first-in, first-out line: items join at the back and leave from the front, like a shop queue."},{term:"deque",meaning:"Python's double-ended queue (said 'deck'): fast to add at the back and remove from the front with popleft."},{term:"idle",meaning:"A time slot where nothing runs."},{term:"Counter",meaning:"A Python tool that counts how many times each item appears."},{term:"collections",meaning:"A Python module of extra ways to hold data. Counter and deque come from it."},{term:"list comprehension",meaning:"A one-line way to build a list, like [-c for c in counts]."},{term:"tuple",meaning:'A small, fixed group of values in round brackets, like (3, "A"). Compared item by item, first item first.'},{term:"while loop",meaning:"A loop that repeats its indented lines as long as a condition is true."},{term:"or",meaning:"A Python word joining two conditions; the whole thing is true if at least one is true."},{term:"+=",meaning:"Shorthand for 'add this to what is already there': time += 1 means time = time + 1."},{term:"graph",meaning:"A set of points (nodes) joined by lines (edges), like cities joined by roads."},{term:"edge",meaning:"A line joining two nodes in a graph, like a road between two cities."},{term:"weighted",meaning:"Describes an edge that carries a cost, like a road's length."},{term:"V",meaning:"The number of nodes in a graph."},{term:"E",meaning:"The number of edges in a graph."},{term:"shortest path",meaning:"The route between two nodes with the smallest total edge cost."},{term:"dictionary",meaning:'A lookup table pairing each key with a value, like {"A": 0}. Python calls it a dict.'},{term:"key",meaning:"The thing you look up in a dictionary, like a word in a phone book; it leads to its value."},{term:"breadth-first search",meaning:"BFS: a way to explore a graph in rings, nearest first, using a queue. Finds shortest routes when every edge costs the same."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"Dijkstra's algorithm",meaning:"A method for finding shortest distances in a graph with non-negative edge costs, using a min-heap keyed on distance."},{term:"continue",meaning:"A Python word that skips the rest of the current round of a loop and starts the next round."},{term:"infinity",meaning:`A value bigger than any number, written float("inf") in Python. Used to mean 'not reached yet'.`},{term:"decrease-key",meaning:"Lowering the priority of an item already inside a heap. heapq can't do it, so we push a new entry instead."},{term:"stale entry",meaning:"An item still in a heap that is out of date because a better value was pushed later."},{term:"lazy deletion",meaning:"Leaving unwanted items in a heap and skipping them when they reach the root, instead of removing them straight away."},{term:"O((V + E) log V)",meaning:"The cost of Dijkstra with a heap: every node and edge handled a fixed number of times, each heap step about log V."},{term:"negative weight",meaning:"An edge cost below zero. Dijkstra's method gives wrong answers when any exist."},{term:"set",meaning:"A collection that can quickly tell you whether it contains something, written like {2, 5}."},{term:"tombstone",meaning:"A marker saying an item has been removed; the item is skipped when it later surfaces."},{term:"balanced binary search tree",meaning:"A tree that keeps values in sorted order and stays short, so finding, adding or removing any value takes about log n steps."},{term:"bisect",meaning:"A Python module for finding where a value belongs in a sorted list by repeated halving."},{term:"bucket",meaning:"A small list that collects all items sharing the same key, such as every item seen exactly 3 times."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(3) gives 0, 1, 2; range(6, 0, -1) counts down 6 to 1."},{term:"_",meaning:"A name used for a value you don't need."},{term:"append",meaning:"Add an item to the end of a list: out.append(item)."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly or crash."},{term:"sliding window",meaning:"A fixed-size stretch of the most recent items that moves forward as new items arrive."}]};export{e as default};
