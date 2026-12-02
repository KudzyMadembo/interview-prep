const e={id:"heaps-topk-and-kway-merge",unitId:"heaps",order:2,title:"Top-k, k-way merge and heapq idioms",summary:"Most heap interview questions use one of a few code shapes: a size-k heap for 'kth largest' or 'top k', a heap of tuples for 'top k frequent', and a heap of list heads for merging k sorted lists. This lesson traces each one with the heap's list and tree side by side, compares heapq.nlargest with sorting, and explains the tuple-comparison crash that catches people who have never run their heap code.",keyPoints:["Kth largest: keep a min-heap of the k largest values seen; when a new value beats the root, replace the root. The root is the answer: O(n log k) time, O(k) space.","heapq.nlargest(k, items) runs in O(n log k) time and O(k) extra space; sorted(items)[:k] is O(n log n) time and O(n) space. Heap wins when k is much smaller than n; sort when k is close to n.","Top k frequent: count with Counter, then take the k largest (count, item) pairs.","heapq compares tuples item by item; on a tie it compares the next item, which crashes if those items are not comparable. Insert a unique counter: (count, counter, item).","k-way merge: seed the heap with the first item of each list as (value, list index, position), pop the smallest, then push the next item from the same list: O(N log k) time, O(k) heap space.","Build with heapify (O(n)) when you have the data up front; push one at a time (O(log n) each) when it streams in.","A heap only gives the extreme item; finding or removing an arbitrary item is O(n), so use lazy deletion or a different structure when you need that."],body:"",resources:[{title:"Python docs: heapq",url:"https://docs.python.org/3/library/heapq.html",type:"article",free:!0},{title:"Real Python: Python's heapq module",url:"https://realpython.com/python-heapq-module/",type:"article",free:!0},{title:"NeetCode: Kth Largest Element in a Stream",url:"https://neetcode.io/problems/kth-largest-integer-in-a-stream",type:"practice",free:!0},{title:"Tech Interview Handbook: Heap cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/heap/",type:"article",free:!0}],video:{youtubeId:"hOjcdrqMoQ8",title:"Kth Largest Element in a Stream - Leetcode 703 - Python",channel:"NeetCode"},check:[{q:"Explain the difference between heapq.nlargest(k, items) and sorted(items)[:k] in complexity terms, and when you would pick each.",rubric:["nlargest keeps a size-k heap internally, so it runs in O(n log k) time and O(k) extra space.","sorted is O(n log n) time and O(n) space regardless of k.","When k is small relative to n the heap wins clearly; when k is close to n, sorting is simpler and no slower.","Saying which you used and why, rather than just calling the function, is the interview signal."]},{q:"Walk through how a heap merges k sorted lists into one sorted output. What goes into each heap entry and why?",rubric:["Seed the heap with the first element of every list, so it holds at most k entries at any time.","Each entry is a tuple like (value, source index, position) so you know where the popped element came from and can push its successor.","Repeatedly pop the minimum, append it to the output, and push the next element from that same source.","Total N items each cost O(log k) to push and pop, giving O(N log k) time and O(k) heap space."]},{q:"You push (count, item) tuples into a heap and the code crashes partway through. What is the likely cause, and how do you fix it without changing the ordering you want?",rubric:["Tuples compare element by element; when two counts tie, Python compares the items, which fails if the items are not mutually comparable (such as dicts or custom objects).","Add a unique tie-breaker, usually an incrementing counter, as the second element: (count, counter, item).","The counter guarantees comparison never reaches the item, and it also makes ordering deterministic for equal counts.","This is a correctness bug rather than a performance one, so it is worth mentioning before writing the push."]}],bites:[{emoji:"🎵",title:"Ten songs out of fifty million",body:`You run a music app. Your boss wants the **ten most played songs** out of 50 million. 🎧

The obvious move: put all 50 million in order by play count, then read off the first ten. That works, but think about how much effort it wastes. It carefully places song number 31,415,926 in *exactly* the right spot, and nobody will ever look at it.

What you really need is much smaller: **keep track of the ten best so far, and whenever something better comes along, kick out the weakest of the ten.** That *"keep the best k, throw out the weakest"* idea is the single most common use of a **heap** in a job **interview**. (A heap is a clever way of arranging data that always knows its smallest item. We'll rebuild it from scratch in a minute.)

The same tool solves a second puzzle. Imagine 100 computers each hand you a **sorted** list (one in order, smallest first) of the day's events, and you want **one** sorted list of everything. You don't need to pour it all together and sort again. At every moment, the next item out must be the smallest of the 100 front items, and a heap can tell you which one that is, cheaply. Combining sorted lists like this is called a **merge**.

**By the end of this lesson you'll be able to:**
- find the kth largest and the top k items with a small heap,
- say exactly when Python's \`heapq.nlargest\` beats sorting, and when it doesn't,
- find the most frequent items,
- dodge a sneaky crash that catches people who never ran their heap code,
- merge many sorted lists into one.

Every word gets explained as it appears. Let's go! 🚀`,words:["heap","interview","sorted","merge"],quiz:{q:"Why is sorting all 50 million songs wasteful when you only want the top ten?",options:["Sorting gives the wrong answer","It carefully orders millions of songs nobody will ever look at","Computers can't sort that many items"],answer:1,why:"Sorting does give the right answer, but it spends effort placing every single song precisely. You only need the best ten, so most of that work is thrown away."}},{emoji:"📏",title:"Lists, positions and counting work",explain:{what:"Big-O is a label for how a job's work grows as the number of items, n, grows; log n is how many times you can halve n to reach 1.",how:"Count the steps for n items and keep the overall shape: O(1) is fixed, O(log n) grows by one step each time n doubles, O(n) grows in step with n, O(n log n) is n times log n.",why:"Every answer in this lesson is a trade between these labels. Knowing that log of a million is about 20 lets you see at a glance why a heap of size k beats sorting n items."},body:`**Code** is instructions for a computer, written in a **programming language** (a set of words and rules the computer understands). We use **Python**, which reads almost like English.

A **list** is a row of items in order, written with square brackets. Each item has a position number, its **index**, counting from **0**:

\`\`\`python
plays = [40, 95, 12]
print(plays[1])   # shows: 95
\`\`\`

Line 1 makes a list called \`plays\`. Line 2 shows (\`print\`) the item at index 1. Text after \`#\` is a **comment**: a note for humans that the computer ignores.

To compare ideas we ask: **as the number of items grows, how much more work is there?** The number of items is called **n**, and the answer is written in **Big-O**. A job's Big-O is called its **complexity**.

- **O(1)**: the same work however big n is.
- **O(n)**: work grows in step with n.
- **log n**: how many times you can halve n before reaching 1. Halve 1,000 ten times and you're at about 1, so log of 1,000 is about 10. A million: about 20. A billion: about 30. (Strictly this is "log base 2", sometimes written log2.)
- **O(log n)**: work that grows like log n. Doubling n adds just one step.
- **O(n log n)**: about n × log n steps. Good sorting costs this.

| n | O(log n) | O(n) | O(n log n) |
|---|---|---|---|
| 1,000 | 10 | 1,000 | 10,000 |
| 1 million | 20 | 1 million | 20 million |
| 1 billion | 30 | 1 billion | 30 billion |

Look how tiny the O(log n) column stays. 🤯 Heaps live in that column.`,words:["code","programming language","Python","list","index","print","comment","n","Big-O","complexity","O(1)","O(n)","log n","O(log n)","O(n log n)"],quiz:{q:"About how big is log n when n is 1 million?",options:["About 20","About 1,000","About 500,000"],answer:0,why:"log n counts halvings: 1 million halved about 20 times reaches 1. That's why O(log n) jobs stay so cheap even on huge inputs."}},{emoji:"🌳",title:"Heap refresher: a tree in a list",explain:{what:"A min-heap is a complete binary tree where every parent is no bigger than its children, stored as a plain list.",how:"The tree is written into the list level by level, so the children of index i sit at 2 × i + 1 and 2 × i + 2, and the parent at (i - 1) // 2. The heap property forces the smallest value to index 0.",why:"Reading the minimum is instant, and because the tree is only about log n levels tall, fixing it after a change is cheap. Every trick in this lesson builds on that."},body:"A **tree** is like a company chart drawn upside down: one **node** (box holding a value) at the top, called the **root**, and lines going down from each **parent** to its **children**. A node with no children is a **leaf**. In a **binary tree** each node has at most two children. Rows are **levels** (the root is level 1), and the number of levels is the **height**.\n\nA **complete binary tree** fills every level fully, left to right, before starting the next (only the last level may be part-full). Since each full level doubles, n nodes need only about log n levels. A tree of a million nodes is only about 20 levels tall.\n\nA **min-heap** is a complete binary tree obeying the **heap property**: *every parent is less than or equal to its children*. Walking up from any node, values can only stay the same or shrink, so **the smallest value is always at the root**. A **max-heap** flips the rule and keeps the largest at the root.\n\nThe heap lives in a plain list, written level by level, left to right. Stored like that, side by side in memory, it's what computer people call an **array**:\n\n```text\nlist:  [3, 4, 7]           tree:     3\nindex:  0  1  2                     / \\\n                                   4   7\n```\n\nFor the node at index i: left child at `2 * i + 1`, right child at `2 * i + 2`, parent at `(i - 1) // 2`. (The `//` means divide and drop the remainder: `5 // 2` is 2.) So index 0's children are 1 and 2; index 2's parent is (2 - 1) // 2 = 0.\n\nOne more thing: a heap is **not sorted**. Only the root is guaranteed. That lighter promise is exactly what makes it cheap.",words:["tree","node","root","parent","child","leaf","binary tree","level","height","complete binary tree","min-heap","heap property","max-heap","array","//"],quiz:{q:"In a heap list, where are the children of the item at index 3?",options:["Indexes 4 and 5","Indexes 6 and 7","Indexes 7 and 8"],answer:2,why:"Left child = 2 × 3 + 1 = 7, right child = 2 × 3 + 2 = 8. Indexes 4 and 5 are just the next items in the list, not its children."}},{emoji:"🔁",title:"Push and pop, side by side",explain:{what:"Push adds a value to a heap; pop removes the smallest. Each repairs the heap with a sift.",how:"Push appends at the end and sifts up (swap with parent while smaller). Pop moves the last item to the root and sifts down (swap with the smaller child while bigger).",why:"Each sift follows one root-to-leaf path of about log n levels, so both are O(log n), and the heap stays valid after every change."},body:`Two moves keep a heap working. A **swap** means two items trade places.

**Push** (add a value): append it to the end of the list, then **sift up**: while it's smaller than its parent, swap them.

Push **1** into \`[3, 4, 7]\`:

\`\`\`text
step 1: append at index 3. Parent (3-1)//2 = 1 holds 4.
  list: [3, 4, 7, 1]       tree:     3
                                    / \\
                                   4   7
                                  /
                                 1
step 2: 1 < 4, swap indexes 3 and 1. Parent of 1 is index 0 (3).
  list: [3, 1, 7, 4]       tree:     3
                                    / \\
                                   1   7
                                  /
                                 4
step 3: 1 < 3, swap indexes 1 and 0. At the root: stop.
  list: [1, 3, 7, 4]       tree:     1
                                    / \\
                                   3   7
                                  /
                                 4
\`\`\`

**Pop** (remove the smallest): save the root, move the **last** item to the root, then **sift down**: while it's bigger than its **smaller** child, swap with that child.

Pop from \`[1, 3, 7, 4]\`:

\`\`\`text
step 1: answer is 1. Move last item (4) to the root.
  list: [4, 3, 7]          tree:     4
                                    / \\
                                   3   7
step 2: children are 3 and 7; smaller is 3; 4 > 3, swap. 4 is a leaf: stop.
  list: [3, 4, 7]          tree:     3
                                    / \\
                                   4   7
\`\`\`

Each sift travels one path between root and leaf, so it takes at most the height, about log n swaps: push and pop are **O(log n)**. Just looking at the smallest, a **peek** at \`heap[0]\`, is **O(1)**.`,words:["swap","push","sift up","pop","sift down","peek"],quiz:{q:"During sift down, the moving value is 9 and its children are 5 and 2. What happens next?",options:["Swap 9 with 5","Swap 9 with 2","Stop"],answer:1,why:"Always swap with the smaller child, 2. If 5 went up instead, it would become the parent of 2, and 5 > 2 breaks the heap rule."}},{emoji:"🧰",title:"The heapq toolbox",explain:{what:"heapq is Python's built-in heap toolkit: push, pop, peek, heapify and heapreplace, all on plain lists.",how:"heappush and heappop sift as you traced; heapify builds a heap from a whole list bottom-up; heapreplace pops and pushes in one sift. For a max-heap, negate the numbers.",why:"Knowing the cost of each tool lets you state your answer's complexity, and choosing heapify (O(n)) over n pushes (O(n log n)) when you have the data up front is an easy win."},body:`Python ships a **module** (a bundle of ready-made tools) called **heapq**. You switch it on with **import**, and its tools work on ordinary lists:

| Tool | What it does | Cost |
|---|---|---|
| **heappush**(h, x) | push x (append, sift up) | O(log n) |
| **heappop**(h) | remove and return the smallest | O(log n) |
| \`h[0]\` | peek at the smallest | O(1) |
| **heapify**(h) | turn a whole list into a heap, in place | O(n) |
| **heapreplace**(h, x) | pop the root and push x, in one sift | O(log n) |

heapq only makes **min-heaps**. For a max-heap of numbers, push each number negated (\`-x\`) and flip the sign back when you pop.

**Build versus push.** If you have all n items **up front**, call \`heapify\`. It works from the bottom of the tree upwards, and since about half the nodes are leaves that never move, a quarter move at most one level, an eighth at most two, and so on, the total work stays below n: **O(n)**. Pushing the same items one by one costs up to log n each, so O(n log n).

| n | heapify (at most about) | n pushes (up to about) |
|---|---|---|
| 1,000 | 1,000 | 10,000 |
| 1 million | 1 million | 20 million |

So: data already in hand → \`heapify\`. Data arriving one item at a time (a **stream**) → push.

\`\`\`python
import heapq
h = [7, 3, 9, 1]
heapq.heapify(h)
print(h[0])                  # shows: 1
heapq.heappush(h, 0)
print(heapq.heappop(h))      # shows: 0
\`\`\`

Line 1 imports the module. Line 3 heapifies the list (it changes \`h\` itself). Line 4 peeks: 1. Then we push 0 and pop it straight back out, because it's now the smallest.`,words:["module","heapq","import","heappush","heappop","heapify","heapreplace","stream"],quiz:{q:"You receive all 500,000 numbers in one list and need a heap. What should you do?",options:["Push them one at a time: O(n log n)","Call heapq.heapify on the list: O(n)","Make a max-heap instead"],answer:1,why:"With all the data in hand, heapify builds the heap in O(n) because most nodes sit near the bottom and barely move. Pushing one at a time pays up to log n each."}},{emoji:"🥉",title:"Kth largest: why a MIN-heap?",explain:{what:"To find the kth largest of many numbers, keep a min-heap holding only the k largest seen so far.",how:"Fill the heap up to k items. Then, for each new value, compare with the root (the smallest of the top k): if the new value is bigger, replace the root; if not, skip it.",why:"The root is both the current answer and the one to evict, so a single comparison decides each value. The heap never grows past k, so every step is cheap."},body:`Puzzle: *"find the **kth largest** value"*: for k = 3, the third biggest. Here **k** is just the number we care about, usually much smaller than n.

Picture a podium with exactly **k** spots. As numbers arrive, you want the podium to always hold the k biggest seen so far. A new number shows up and the podium is full. Who do you compare it with? Not the champion. The person in **last place** on the podium! If the newcomer beats them, last place is **evicted** (thrown out) and the newcomer steps up. 🏅

So keep the k largest values seen so far in a **min-heap** of size k. Its root is the smallest of those k, which makes it two things at once:

1. the **kth largest so far** (it's the weakest of the top k), and
2. the **first to throw out** if a bigger value arrives.

The rule for each new value x:
- If the heap has fewer than k items, push x.
- Otherwise, if x is bigger than the root, replace the root with x.
- Otherwise, ignore x. One comparison and done.

At the end, the root is the answer.

**Why not a max-heap?** A max-heap's root is the *biggest* value, the champion. To find the kth largest with it you'd have to store **all n** values and pop k times. And its root tells you nothing about who to throw out. The min-heap keeps only k values and always has the "weakest winner" ready at the top.

This is the same tool for **top k** (return the k largest values themselves): when you're done, the heap *is* the top k.`,words:["kth largest","k","evict","top k"],quiz:{q:"You keep a min-heap of the 4 largest values so far. Its root is 30. Value 25 arrives. What happens?",options:["25 replaces the root","25 is skipped","The heap grows to 5 items"],answer:1,why:"The root, 30, is the weakest of the current top 4. 25 doesn't beat it, so 25 can't be in the top 4. One comparison, and it's ignored."}},{emoji:"🧑‍💻",title:"Kth largest in code",explain:{what:"A short Python function that returns the kth largest number using a min-heap of size k.",how:"Loop over the numbers: push while the heap has fewer than k items; afterwards, use heapreplace whenever a number beats the root. Finally return the root.",why:"It turns the podium idea into eight lines you can write from memory, and each line maps to a reason you can say out loud in an interview."},body:'```python\nimport heapq\n\ndef kth_largest(nums, k):\n    heap = []\n    for x in nums:\n        if len(heap) < k:\n            heapq.heappush(heap, x)\n        elif x > heap[0]:\n            heapq.heapreplace(heap, x)\n    return heap[0]\n\nprint(kth_largest([4, 1, 7, 3, 8, 5], 3))   # shows: 5\n```\n\nLine by line:\n- `def kth_largest(nums, k):` creates a **function**, a named reusable recipe. `def` starts it; `nums` (the numbers) and `k` are its inputs.\n- `heap = []` makes a **variable** (a name holding a value) set to an empty list.\n- `for x in nums:` is a **for loop**: it runs the indented lines once for each number, calling it `x`.\n- `if len(heap) < k:` (`len` gives a list\'s length; `if` runs its lines only when the condition is true) means "the podium still has free spots", so we push.\n- `elif x > heap[0]:` (`elif` means "else, if": only checked when the line above was false) means "full, but x beats the weakest winner".\n- `heapq.heapreplace(heap, x)` pops the root and pushes x in **one** sift. Cheaper than a separate pop and push.\n- `return heap[0]` hands back the root, the kth largest. `return` gives a function\'s answer back to whoever used it.\n\nValues that don\'t beat the root are skipped with a single comparison: no heap work at all.\n\n⚠️ Notice we return `heap[0]`, **not** `heap[-1]` (the last item). The list is in heap order, not sorted, so the last item isn\'t necessarily the largest.',words:["function","def","variable","for loop","len","if","elif","return"],quiz:{q:"What does `elif x > heap[0]:` check?",options:["Whether the heap is empty","Whether x is the smallest value so far","Whether the heap is full and x beats the weakest of the current top k"],answer:2,why:"elif only runs when `len(heap) < k` was false, so the heap is full. heap[0] is its smallest member, the weakest winner, so this asks whether x deserves a spot."}},{emoji:"🔍",title:"Trace it: kth largest, k = 3",explain:{what:"A full hand trace of kth_largest on [4, 1, 7, 3, 8, 5] with k = 3.",how:"The first three values are pushed. Then 3, 8 and 5 each beat the root and replace it, with 8 sifting down below 4. The root at the end is 5.",why:"Tracing it once proves the heap never grows past k, shows a real sift down, and shows why the answer is the root and not the last item in the list."},body:`Run \`kth_largest([4, 1, 7, 3, 8, 5], 3)\` by hand, drawing the heap as a list and a tree after each value:

\`\`\`text
x=4: push                    list: [4]           tree:  4

x=1: push (1 sifts up)       list: [1, 4]        tree:  1
                                                       /
                                                      4

x=7: push                    list: [1, 4, 7]     tree:  1
                                                       / \\
                                                      4   7

x=3: 3 > root 1, replace;    list: [3, 4, 7]     tree:  3
     3 stays (3 < 4 and 7)                             / \\
                                                      4   7

x=8: 8 > root 3, 8 goes      list: [8, 4, 7]     tree:  8
     to the root...                                    / \\
                                                      4   7
     ...sift down: swap      list: [4, 8, 7]     tree:  4
     with smaller child 4                              / \\
                                                      8   7

x=5: 5 > root 4, replace;    list: [5, 8, 7]     tree:  5
     5 stays (5 < 8 and 7)                             / \\
                                                      8   7
\`\`\`

The heap ends holding the three largest values, 5, 7 and 8, and the root, **5**, is the 3rd largest. ✅

Three things to notice:
- The 1 got in early because the podium had free spots, then it was the first one evicted. That's fine.
- Step x=8 needed a real sift down: 8 can't sit above 4.
- The final list \`[5, 8, 7]\` is **not sorted**. Only the root is guaranteed, which is exactly why we return \`heap[0]\`.`,words:[],quiz:{q:"Trace kth_largest([9, 2, 6, 4, 10], 2). What is returned?",options:["10","9","6"],answer:1,why:"Push 9, push 2: [2, 9]. 6 > 2, replace: [6, 9]. 4 < 6, skip. 10 > 6, replace and sift down: [9, 10]. The root, 9, is the 2nd largest."}},{emoji:"⚖️",title:"What it costs: O(n log k)",explain:{what:"The size-k heap method costs O(n log k) time and O(k) space.",how:"Each of n values triggers at most one heap step on a heap of at most k items, and each such step is O(log k). Only k values are ever stored.",why:"When k is much smaller than n, log k is tiny compared with log n, so it beats sorting's O(n log n) time and O(n) space, and it even works when the data can't all fit in memory."},body:`**What are we counting?** Heap operations and their sift steps.

The heap never holds more than k items, so it's about log k levels tall, and one push or heapreplace costs at most about log k swaps: **O(log k)**. Each of the n values causes **at most one** such operation (many cause none). So:

> time = n × log k, written **O(n log k)**

And the heap only ever stores k values, so the **memory** it needs (the computer's working storage; the amount a job uses is called its **space**) is **O(k)**.

Compare with sorting all n values first: O(n log n) time, and all n values stored, O(n) space.

Numbers, with n = 1 million and k = 10 (log 10 is about 3.3, log 1 million about 20):

| Plan | Steps (about) | Values stored |
|---|---|---|
| Sort first | 1 million × 20 = 20 million | 1 million |
| Size-k min-heap | 1 million × 3.3 = 3.3 million | 10 |

Now push n to **1 billion**. Sorting would need all billion values in memory, which may simply not fit. The heap still holds just **10**. 🤯 That's why the heap method works on a stream that could never fit in memory: every song play, every sensor reading, forever.`,words:["memory","space","O(log k)","O(n log k)","O(k)"],quiz:{q:"n = 1 million, k = 10. Roughly how many values does the heap method keep in memory at once?",options:["10","1 million","About 20"],answer:0,why:"The heap never holds more than k values, so its space is O(k): just 10 values, however many numbers stream past."}},{emoji:"📻",title:"The streaming version: a heap that remembers",explain:{what:"A class that keeps a size-k min-heap between calls, so add(x) can return the current kth largest of everything seen so far.",how:"__init__ sets up k and an empty heap, then adds the starting values. Each add uses the same push or heapreplace rule and returns the root.",why:"Real data often arrives one item at a time. Keeping the heap inside an object means each new value costs only O(log k), and memory stays at k values forever."},body:`A common twist: *"design something whose \`add(x)\` returns the current kth largest, every time a new value arrives."* Same heap, just **kept between uses**.

To keep a heap around, we bundle it with its tools in a **class**: a blueprint for making **objects**, where an object is a bundle of data plus the functions that work on it. A function that belongs to a class is called a **method**.

\`\`\`python
import heapq

class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.heap = []
        for x in nums:
            self.add(x)

    def add(self, x):
        if len(self.heap) < self.k:
            heapq.heappush(self.heap, x)
        elif x > self.heap[0]:
            heapq.heapreplace(self.heap, x)
        return self.heap[0]

kl = KthLargest(3, [4, 1, 7])
print(kl.add(3), kl.add(8), kl.add(5))   # shows: 3 4 5
\`\`\`

Line by line:
- \`class KthLargest:\` starts the blueprint.
- **__init__** is the setup method Python runs automatically when you make a new object. **self** means "this particular object", so \`self.k\` and \`self.heap\` are values the object keeps between calls.
- The setup simply calls \`add\` for each starting value, leaving the heap as \`[1, 4, 7]\`.
- \`add\` is the same podium logic as before, then returns the root.
- \`kl = KthLargest(3, [4, 1, 7])\` makes an object with k = 3.

What happens on each call:

| Call | Heap after | Returns |
|---|---|---|
| add(3) | 3 beats root 1, replace: [3, 4, 7] | 3 |
| add(8) | 8 beats 3, replace and sift down: [4, 8, 7] | 4 |
| add(5) | 5 beats 4, replace: [5, 8, 7] | 5 |

The same states as the last trace, because it's the same values in the same order. Each \`add\` is O(log k), and the object only ever stores k values however many arrive. 🎯`,words:["class","object","method","__init__","self"],quiz:{q:"After `kl = KthLargest(2, [5, 1])`, what does `kl.add(3)` return?",options:["5","1","3"],answer:2,why:"Setup leaves the heap [1, 5]. 3 beats the root 1, so it replaces it: [3, 5]. The root, 3, is the 2nd largest of 5, 1, 3."}},{emoji:"🥊",title:"nlargest versus sorting",explain:{what:"heapq.nlargest(k, items) returns the k largest using a size-k heap; sorted(items)[:k] sorts everything and takes the first k.",how:"nlargest keeps a heap of k items as it scans, costing O(n log k) time and O(k) extra space. Sorting costs O(n log n) time and O(n) space regardless of k.",why:"When k is much smaller than n the heap wins clearly; when k is close to n sorting is simpler and no slower. Explaining that choice out loud is what interviewers listen for."},body:`Python wraps the size-k heap trick in one tool, **nlargest**. Its twin **nsmallest** does the opposite.

\`\`\`python
import heapq

nums = [4, 1, 7, 3, 8, 5]
print(heapq.nlargest(3, nums))               # shows: [8, 7, 5]
print(sorted(nums, reverse=True)[:3])        # shows: [8, 7, 5]
print(heapq.nsmallest(2, nums))              # shows: [1, 3]
words = ["kiwi", "fig", "banana", "apple"]
print(heapq.nlargest(2, words, key=len))     # shows: ['banana', 'apple']
\`\`\`

Line by line:
- \`heapq.nlargest(3, nums)\` returns the 3 largest, biggest first.
- **sorted()** makes a sorted copy of a list; \`reverse=True\` makes it biggest first; \`[:3]\` is a **slice**, meaning "the items from the start up to (not including) index 3", so the first three.
- \`nsmallest(2, nums)\` returns the 2 smallest.
- \`key=len\` tells nlargest to rank items by a **key**: here, each word's length. "banana" (6 letters) and "apple" (5) win.

Same answers, very different costs:

| Tool | Time | Extra space |
|---|---|---|
| \`heapq.nlargest(k, items)\` | O(n log k) | O(k) |
| \`sorted(items)[:k]\` | O(n log n) | O(n) |

Sorting pays the full price **no matter how small k is**.

**When to pick each:**
- k much smaller than n (top 10 of a million): the heap clearly wins, 3.3 million steps versus 20 million.
- k close to n (top 900,000 of a million): log k is about log n, so the heap saves nothing. Sorting is simpler and no slower. (Python's own nlargest even switches to sorting when k is as big as the whole input.)

💡 **The interview signal** isn't which tool you call. It's **saying which you chose and why**: *"k is small compared with n, so I'll use nlargest: O(n log k) instead of O(n log n)."*`,words:["nlargest","nsmallest","sorted()","slice","key"],quiz:{q:"You need the top 5 scores out of 10 million. Which is the better choice, and why?",options:["heapq.nlargest(5, scores): O(n log k), and k is tiny","sorted(scores)[:5]: sorting is always fastest","They cost exactly the same"],answer:0,why:"With k = 5 and n = 10 million, log k is about 2.3 versus about 23 for log n, and the heap stores 5 values instead of 10 million. Sorting would only be as good if k were close to n."}},{emoji:"🔢",title:"Top k frequent: count, then pick",explain:{what:"To find the k most frequent items, count them with Counter, then take the k largest (count, item) pairs.",how:"Counter builds a dictionary of item → count in one pass. Turning it into (count, item) tuples means the heap compares counts first, and nlargest keeps the top k.",why:"It's a two-step shape (count, then top k) that appears constantly in interviews, and it costs O(n + m log k) instead of sorting everything."},body:`Puzzle: *"return the k **most frequent** items"*, like the 2 most common words in a review. Two steps: **count**, then **pick the k largest counts**.

For counting, Python has **Counter**, from a module called **collections**. A Counter is a kind of **dictionary**: a lookup table that pairs each key with a value (here, each item with how many times it appears).

\`\`\`python
import heapq
from collections import Counter

def top_k_frequent(items, k):
    counts = Counter(items)
    pairs = [(c, item) for item, c in counts.items()]
    return [item for c, item in heapq.nlargest(k, pairs)]

print(top_k_frequent(["a", "b", "a", "c", "b", "a"], 2))   # shows: ['a', 'b']
\`\`\`

Line by line:
- \`from collections import Counter\` switches on just the Counter tool.
- \`Counter(items)\` counts everything in one pass: here \`{"a": 3, "b": 2, "c": 1}\`. That's O(n).
- The next line is a **list comprehension**: a one-line way to build a list, reading "make \`(c, item)\` for each item and count \`c\` in the counts". It gives \`[(3, "a"), (2, "b"), (1, "c")]\`.
- Each pair is a **tuple**: a small fixed group of values in round brackets. We put the count **first** so comparisons look at the count first.
- \`heapq.nlargest(k, pairs)\` picks the 2 biggest pairs, \`(3, "a")\` and \`(2, "b")\`, and the last comprehension keeps just the items.

**Cost:** O(n) to count, then O(m log k) for the heap, where **m** is the number of **distinct** items (different items, ignoring repeats). Here n = 6, m = 3.

That \`(count, item)\` tuple looks innocent. But it's hiding a trap that can crash your program, and to see it we need to know exactly how Python compares tuples. 🪤`,words:["Counter","collections","dictionary","list comprehension","tuple","m","distinct"],quiz:{q:"Why is each pair written (count, item) rather than (item, count)?",options:["Because Python requires numbers to come first","So the heap compares counts first, which is what 'most frequent' means","To make the list shorter"],answer:1,why:"Tuples are compared from their first item. Putting the count first makes nlargest rank by frequency. With (item, count) it would rank items alphabetically instead."}},{emoji:"🔤",title:"How Python compares tuples",explain:{what:"Python compares tuples item by item: the first items decide, and only if they tie does it compare the second items, and so on.",how:"It checks position 0 of both tuples; if they differ, that's the answer. If they're equal it moves to position 1, then 2, until something differs.",why:"In a heap, ties on the priority push the comparison onto the next item. If that item can't be compared (like a dictionary), the program crashes, so you must know exactly when the comparison reaches it."},body:`Python compares two tuples the way a phone book orders people: surname first, and only if the surnames match does it look at first names. So: **first items first**. Only if those are equal does it look at the second items, then the third, and so on.

| Comparison | First items | Decided by | Result |
|---|---|---|---|
| \`(3, "a") < (5, "b")\` | 3 vs 5 | 3 < 5 | True |
| \`(3, "z") < (5, "a")\` | 3 vs 5 | 3 < 5 (second items ignored) | True |
| \`(3, "a") < (3, "b")\` | tie! | "a" < "b" | True |
| \`(3, 9, "x") < (3, 2, "y")\` | tie, then 9 vs 2 | 9 < 2 is false | False |

Notice row 2: once the first items differ, Python never even glances at the rest. Row 3 is the interesting one: when the first items **tie**, Python moves on and compares the **second** items.

That's perfectly fine when the second items are **strings** (pieces of text, like "a") or numbers, which Python knows how to put in order.

But what if the second item is something Python **can't** order? A dictionary, for example. Is \`{"name": "backup"}\` less than \`{"name": "report"}\`? Python has no idea, and it refuses to guess. 🤷

Inside a heap, comparisons happen all the time during sift up and sift down. So if two entries ever tie on their first item, and their second items can't be compared... boom. That's the crash coming up next.

The fix will use an extra value that decides the order when the main value ties. That extra value is called a **tie-breaker**.`,words:["string","tie-breaker"],quiz:{q:'Which item decides `(4, 1, "z") < (4, 7, "a")`?',options:["The first items, 4 and 4","The second items, 1 and 7",'The third items, "z" and "a"'],answer:1,why:"The first items tie (4 and 4), so Python moves on. 1 < 7, so the answer is True, and the third items are never looked at."}},{emoji:"💥",title:"The tuple crash, caught in the act",explain:{what:"Pushing (priority, item) tuples crashes when two priorities tie and the items can't be compared, such as two dictionaries.",how:"During sift up the heap compares the new tuple with its parent. Equal priorities send Python on to the second items; comparing two dictionaries raises a TypeError.",why:"The crash only appears when equal priorities meet in a comparison, so it can slip past a test and fail later. It's a correctness bug, so naming it early is a strong interview signal."},body:`Here's the trap in action. Some jobs have a priority number and a dictionary describing the task:

\`\`\`python
import heapq

jobs = [(2, {"name": "backup"}), (2, {"name": "report"}), (1, {"name": "email"})]
heap = []
try:
    for job in jobs:
        heapq.heappush(heap, job)
except TypeError as e:
    print("crash:", e)
\`\`\`

Running it prints:

\`\`\`text
crash: '<' not supported between instances of 'dict' and 'dict'
\`\`\`

New words first:
- \`try:\` means "attempt the indented lines". \`except TypeError as e:\` means "if a **TypeError** happens, don't stop the program; run these lines instead, calling the message \`e\`". A TypeError is the **error** (the computer's way of saying "I can't do that") you get when you use something in a way its type doesn't allow, such as asking which of two dictionaries is smaller. ("dict" is Python's short name for a dictionary.)

What happened, step by step:
1. Push \`(2, backup)\` into an empty heap. Nothing to compare with. Fine.
2. Push \`(2, report)\`. It sifts up, comparing itself with its parent \`(2, backup)\`. The 2s **tie**, so Python compares the two dictionaries. 💥

**Why this bug hides:** a **bug** is a mistake in code that makes it behave wrongly. If the email job (priority 1) had arrived second instead, the comparison would have been \`1 < 2\`, decided instantly, and nothing would have crashed. So the code can pass a test, then crash later when the input happens to put two equal priorities in a parent-child comparison.

This is a **correctness** problem (the program breaks), not a speed problem. That's why it's worth mentioning *before* you write the push in an interview.`,words:["try","except","TypeError","error","dict","bug"],quiz:{q:"Pushing (count, item) tuples, the code crashes only on some inputs. What's the most likely cause?",options:["The heap got too big","Two counts tied, so Python compared the items, and they can't be compared","heapq can't store tuples"],answer:1,why:"heapq stores tuples happily. The crash appears only when a tie on the first item forces a comparison of the second items, and things like dictionaries can't be ordered."}},{emoji:"🎫",title:"The fix: a unique counter",explain:{what:"Add a unique counter as the second tuple item: (priority, counter, item).",how:"enumerate supplies 0, 1, 2, ... When priorities tie, the counters decide, and because they're never equal, Python never has to compare the items themselves.",why:"It removes the crash without changing the order you wanted, and it makes equal priorities come out first in, first out, so output is deterministic and reproducible."},body:`The cure: slip a **unique counter** in as the second item, so the tuple becomes \`(priority, counter, task)\`. Like a deli ticket machine: two customers can want the same thing, but their ticket numbers are never equal. 🎫

\`\`\`python
import heapq

jobs = [(2, {"name": "backup"}), (2, {"name": "report"}), (1, {"name": "email"})]
heap = []
for counter, (priority, task) in enumerate(jobs):
    heapq.heappush(heap, (priority, counter, task))
while heap:
    priority, _, task = heapq.heappop(heap)
    print(priority, task["name"])
\`\`\`

It prints:

\`\`\`text
1 email
2 backup
2 report
\`\`\`

Line by line:
- **enumerate** hands out each item along with a running number: 0, 1, 2. We name that number \`counter\` and unpack each job into \`priority\` and \`task\`.
- We push \`(priority, counter, task)\`. If priorities tie, the counters differ (they're unique), so Python **never** reaches the dictionary.
- \`while heap:\` is a **while loop** (it repeats as long as its condition is true); a list counts as true while it isn't empty.
- \`priority, _, task = ...\` unpacks the popped tuple. The \`_\` is a name meaning "I don't need this one".
- \`task["name"]\` looks up the "name" in the dictionary.

**Two bonuses:**
1. Equal priorities now come out in arrival order, **first in, first out** (backup was pushed before report, so it comes out first).
2. The order is **deterministic**: the same input always gives exactly the same output, which makes results reproducible and easy to test.

The same fix works for top k frequent: push \`(count, counter, item)\`. (Another option: \`nlargest(k, items, key=...)\` only ever compares the keys. But the counter is the general fix.)`,words:["enumerate","while loop","_","first in, first out","deterministic"],quiz:{q:"Why must the counter be the SECOND item, not the last?",options:["Because Python only reads two items","So that ties on priority are settled by the counter before the comparison ever reaches the item","To make the heap smaller"],answer:1,why:"Tuples compare left to right. With (priority, item, counter), a priority tie would compare the items first and crash. Putting the counter second stops the comparison before it reaches them."}},{emoji:"🗂️",title:"Merging k sorted lists: the idea",explain:{what:"A k-way merge combines k sorted lists into one sorted list using a heap of the lists' front items.",how:"Seed the heap with each list's first item as (value, list index, position). Repeatedly pop the smallest, output it, and push the next item from the same list.",why:"The next output item must be the smallest front item, and a heap finds that in O(log k). Using the lists' existing order beats gluing everything together and re-sorting."},body:`New puzzle: you have **k sorted lists**, with **capital N** items in total (N = all items across all lists; small n stays free for other counts), and want **one** sorted list.

**The naive way:** glue them together and sort: O(N log N). It works, but it throws away a gift: each list is **already sorted**.

**The smart way:** picture k lines of people, each line arranged shortest to tallest. You want to line *everyone* up by height. Who goes first? It must be the shortest of the people at the **front** of each line. Nobody further back can be shorter than their own line's front person. 🧍🧍‍♀️🧍‍♂️

So:
1. Put the **front item of each list** into a min-heap: at most k entries.
2. **Pop** the smallest. Add it to the output.
3. **Push** the next item from **the same list** it came from (if there is one).
4. Repeat until the heap is empty.

The heap only ever holds one entry per list, so it never has more than k entries, however long the lists are.

To do step 3 you must know **which list** the popped item came from, and **where** in that list it was. So each heap entry is a tuple:

> **(value, list index, position)**

- **value** first, so the heap orders by it.
- **list index** says which list it came from. It also acts as a tie-breaker: if two lists have the same value, the (unique) list number decides, so the comparison never needs anything else.
- **position** says where it sat in that list, so the next item is at position + 1.`,words:["capital N","k sorted lists"],quiz:{q:"You're merging 50 sorted lists with 1 million items in total. At most how many entries does the heap hold?",options:["1 million","50","1"],answer:1,why:"The heap holds one front item per list, so never more than k = 50 entries. That's what keeps every push and pop at O(log k)."}},{emoji:"🧑‍💻",title:"K-way merge in code",explain:{what:"A Python function that merges k sorted lists using a heap of (value, list index, position) entries.",how:"Build entries for every non-empty list's first item and heapify them. Then loop: pop the smallest, append it to the output, and push the next item from that same list if it has one.",why:"Each line has a job you can name: the list index tells you where to get the successor, the position tells you which one, and skipping empty lists prevents a crash."},body:'```python\nimport heapq\n\ndef merge_sorted(lists):\n    heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]\n    heapq.heapify(heap)\n    out = []\n    while heap:\n        val, i, j = heapq.heappop(heap)\n        out.append(val)\n        if j + 1 < len(lists[i]):\n            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))\n    return out\n\nprint(merge_sorted([[1, 6], [2, 3], [4, 5]]))   # shows: [1, 2, 3, 4, 5, 6]\n```\n\nLine by line:\n- Line 4 is a list comprehension that builds the starting entries: for each list number `i` and list `lst`, make `(first value, i, position 0)`. The `if lst` at the end skips **empty** lists, because asking for `lst[0]` of an empty list stops the program with an error.\n- `heapq.heapify(heap)` turns those k entries into a heap in O(k). We have them all up front, so heapify beats pushing one by one.\n- `out = []` is the output list.\n- `while heap:` repeats until the heap is empty.\n- `val, i, j = heapq.heappop(heap)` takes the smallest front item and unpacks it: its value, which list it came from (`i`) and its position in that list (`j`).\n- **append** adds `val` to the end of the output.\n- `if j + 1 < len(lists[i]):` asks "does list i have another item after position j?"\n- If so, push that next item, `lists[i][j + 1]`, with the same list number and position j + 1.\n- `return out` hands back the merged list.\n\nEvery item enters the heap once and leaves once. Each list is visited strictly left to right, so its sortedness is used, never re-done.\n\n(Python also has a ready-made `heapq.merge`, which does exactly this, handing out items one at a time.)',words:["append"],quiz:{q:"You pop the entry (7, 2, 4). What gets pushed next, if it exists?",options:["The item at position 5 of list 2","The item at position 4 of list 7","The item at position 0 of list 3"],answer:0,why:"The entry means value 7, from list 2, at position 4. Its successor is the next item in the same list: position 5 of list 2, pushed as (lists[2][5], 2, 5)."}},{emoji:"🔍",title:"Trace it: merging three lists",explain:{what:"A hand trace of merging [[1, 6], [2, 3], [4, 5]] with the heap shown as a list and a tree.",how:"Heapify the three front items, then six rounds of pop-output-push. Finished lists stop pushing, and the heap shrinks to empty.",why:"Seeing it once shows the heap never holds more than k entries and that each entry's list index and position tell you exactly which successor to push."},body:`Merge \`[[1, 6], [2, 3], [4, 5]]\`. Entries are written (value, list, position).

\`\`\`text
seed (heapify):
  list: [(1,0,0), (2,1,0), (4,2,0)]      tree:     (1,0,0)
                                                   /     \\
                                              (2,1,0)   (4,2,0)

pop (1,0,0) -> output 1. List 0 has 6 next: push (6,0,1).
  after pop:  [(2,1,0), (4,2,0)]
  after push: [(2,1,0), (4,2,0), (6,0,1)]  tree:     (2,1,0)
                                                   /     \\
                                              (4,2,0)   (6,0,1)

pop (2,1,0) -> output 2. List 1 has 3 next: push (3,1,1).
  after pop:  [(4,2,0), (6,0,1)]
  push lands at index 2, parent index 0 holds 4; 3 < 4, swap:
  after push: [(3,1,1), (6,0,1), (4,2,0)]  tree:     (3,1,1)
                                                   /     \\
                                              (6,0,1)   (4,2,0)

pop (3,1,1) -> output 3. List 1 is finished: no push.
  after pop:  [(4,2,0), (6,0,1)]

pop (4,2,0) -> output 4. List 2 has 5 next: push (5,2,1).
  after pop:  [(6,0,1)]
  push lands at index 1; 5 < 6, swap:
  after push: [(5,2,1), (6,0,1)]

pop (5,2,1) -> output 5. List 2 is finished.
  after pop:  [(6,0,1)]

pop (6,0,1) -> output 6. List 0 is finished. Heap empty: stop.
\`\`\`

Output: **[1, 2, 3, 4, 5, 6]** 🎉

Watch the heap's size: 3, then 3, 3, 2, 2, 1, 0. It never grows past k = 3, one entry per list still running. And each time we popped from a list, its next item took its place, so every list "kept a representative" in the heap until it ran out.

Notice the pop of (2,1,0) brought in (3,1,1), which then came out **immediately** next: list 1's two items were the next two smallest overall, and the heap noticed that without any special rule.`,words:[],quiz:{q:"In the trace, why was nothing pushed after popping (3,1,1)?",options:["Because 3 was the smallest value","Because list 1 had no item after position 1","Because the heap was full"],answer:1,why:"(3,1,1) came from list 1 at position 1, the last spot in [2, 3]. There's no position 2, so that list is finished and has nothing to push."}},{emoji:"🧮",title:"What merging costs, and where it shows up",explain:{what:"Merging k sorted lists with N items in total costs O(N log k) time and O(k) heap space.",how:"Each of N items is pushed once and popped once, and each of those operations works on a heap of at most k entries, so it costs O(log k).",why:"When k is much smaller than N it beats re-sorting at O(N log N), and because only k entries sit in memory, it's how computers sort data far bigger than their memory."},body:`**What are we counting?** Heap operations.

The heap never holds more than k entries, so each push or pop is **O(log k)**. Every one of the N items is pushed once and popped once: about 2 × N operations. So:

> time = **O(N log k)**, heap space = **O(k)** (plus the output list itself)

Numbers: N = 1 million items spread over k = 100 lists. log 100 is about 7, log 1 million about 20.

| Plan | Steps (about) |
|---|---|
| Glue together and sort: O(N log N) | 1 million × 20 = 20 million |
| Heap merge: O(N log k) | 1 million × 7 = 7 million |

With k = 2 this is the merging step of **merge sort**, a famous sorting method that splits a list in halves, sorts each, and merges them back.

**Where the pattern shows up:**
- *"Kth smallest value in a sorted grid"*: treat each row as a sorted list, seed the heap with each row's first item, and pop k times instead of until empty.
- **External sorting**: sorting data too big for memory. Sort chunks that do fit, save each sorted chunk to **disk** (the computer's long-term storage, big but slower than memory), then k-way merge the chunks, reading each a piece at a time. Only k entries ever sit in memory at once. This is the answer to the classic *"how would you sort a file bigger than memory?"* 💾`,words:["merge sort","external sorting","disk"],quiz:{q:"You merge k = 8 sorted lists holding N = 1 million items in total. Roughly how many heap steps is that?",options:["About 3 million (1 million × 3)","About 20 million (1 million × 20)","About 8 (just k)"],answer:0,why:"Each item costs O(log k), and log 8 = 3 (8 halves to 1 in three steps). So about 1 million × 3, versus about 20 million to glue and re-sort."}},{emoji:"🚫",title:"What a heap can't do",explain:{what:"A heap can't efficiently find or remove an arbitrary item; only the root is cheap.",how:"Because the heap isn't sorted, finding a given value means scanning the whole list, O(n). Lazy deletion marks items as removed in a set and discards them only when they surface at the root.",why:"Knowing the limit tells you when to reach for a different structure, and mentioning it unprompted shows the interviewer real understanding."},body:`A heap is brilliant at exactly one thing: the **extreme** item (smallest for a min-heap). Peek O(1), push and pop O(log n).

But ask it *"is the number 42 in here?"* or *"remove 42"* and it's stuck. The heap isn't sorted, so it has no idea where 42 might be. It has to check item after item: **O(n)**. 🐢

**Fix 1: lazy deletion.** *Lazy* here means "put off the work until you have to". Don't dig the item out. Instead keep a **set** (a collection that can tell you very quickly whether it contains something) of items marked as removed. Leave them sitting in the heap. Whenever one of them reaches the root, pop it and throw it away, then carry on.

\`\`\`python
import heapq
heap = [1, 4, 2, 9]
heapq.heapify(heap)
removed = {2}
heapq.heappop(heap)                   # takes out 1
while heap and heap[0] in removed:
    heapq.heappop(heap)               # quietly discards 2
print(heap[0])                        # shows: 4
\`\`\`

\`removed = {2}\` makes a set holding 2. After popping 1, the root is 2, which \`in removed\` says is marked, so it's discarded, and the true next value, 4, is at the root.

**Fix 2: a different structure.** If removals or lookups are frequent, a heap is the wrong tool. Use something that keeps everything sorted, so you can find any value quickly.

Naming this limit *before* the interviewer asks is a strong signal: it shows you know what the tool is for, not just how to call it. 💪`,words:["lazy deletion","set"],quiz:{q:"Why is removing an arbitrary value from a heap O(n)?",options:["Because popping is slow","Because the heap isn't sorted, so finding the value means checking items one by one","Because heaps can't shrink"],answer:1,why:"Only the root's position is known. Any other value could be anywhere in the list, so finding it is a scan, O(n). The removal itself would be cheap once found."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Using a max-heap for "k largest".** It feels natural, but you'd store everything. Use a **min-heap of size k**, so the weakest of the top k sits at the root ready to be evicted.
2. **Letting the heap grow to n.** Pushing every item and popping k at the end is O(n log n) time and O(n) space: no better than sorting. Keep it at size k.
3. **Pushing \`(count, item)\` when items might tie and can't be compared.** It works on your test, then crashes on real data. Push \`(count, counter, item)\`.
4. **Forgetting the list index in a k-way merge.** Without it you don't know which list to take the next item from, and ties fall through to comparing whatever comes next.
5. **Not skipping empty lists.** \`lst[0]\` on an empty list stops the program with an **IndexError** ("there's no item at that position").
6. **Claiming nlargest always beats sorting.** When k is close to n, sorting is just as fast and simpler.
7. **Returning the wrong thing for "kth largest".** The answer is \`heap[0]\`. The list is in heap order, not sorted, so \`heap[-1]\` (the last item) is **not** the largest.

Why do these happen? Mostly because "largest" *sounds* like "max-heap", and because a heap *looks* like a sorted list when you print it. Before writing a line, ask: *what exactly is at the root, and what will Python compare?* 🧘`,words:["IndexError"],quiz:{q:"A k-largest min-heap ends as [5, 8, 7]. What is the largest value?",options:["7, because it's last","5, because it's at the root","8"],answer:2,why:"Only the root is guaranteed: 5 is the smallest of the top 3, the 3rd largest. The rest isn't sorted, so the last item, 7, isn't the largest; 8 is."}},{emoji:"🎤",title:"How this shows up in interviews",body:`"Top k" appears constantly, often hidden inside a bigger question like *"the ten most frequent error messages"*. Merging shows up as *"merge k sorted lists"* and in big-picture design questions like *"how would you sort a file bigger than memory?"*

**What to say out loud:**
> *"I keep a min-heap of size k. Each item costs O(log k), so O(n log k) time and O(k) space, versus O(n log n) for sorting."*

> *"If k were close to n I'd just sort; the heap only helps when k is small."*

> *"I'll push (count, counter, item) so ties never compare the items themselves."*

For merging, start with the simple version, then improve it:
> *"Gluing the lists and sorting is O(N log N). A heap of the k list fronts gives O(N log k), and each entry carries the list index and position so I can push the next item from the same list."*

**Follow-up questions to expect:**
- *"Make it work on a stream."* Keep the heap between calls (the KthLargest class).
- *"Equal counts must come out alphabetically?"* Choose the tuple carefully, such as \`(-count, word)\` with nsmallest, or sort the final k.
- *"What if one list is empty?"* Skip it when seeding.
- *"k bigger than n?"* You just get everything.
- *"k = 1?"* Just use Python's \`max\`: no heap needed.

Remember: the code is half the answer. The other half is **why**: why a min-heap, why the counter, why O(n log k). 🗣️`,words:[],quiz:{q:"Which is the strongest thing to say when you call heapq.nlargest in an interview?",options:['"nlargest is faster."',`"k is small compared with n, so nlargest gives O(n log k) time and O(k) space instead of sorting's O(n log n)."`,'"I always use heaps."'],answer:1,why:"It names the choice, the reason (k much smaller than n) and the cost of both options. Interviewers listen for the why, not just the function name."}},{emoji:"🏁",title:"Recap: the heap playbook",body:"You now have the three classic heap shapes in your pocket:\n\n- 🥉 **Kth largest**: a **min-heap of size k**. Replace the root when something bigger arrives; the root is the answer. **O(n log k)** time, **O(k)** space.\n- 📻 **Streaming**: keep that same heap inside a class; each `add` is O(log k).\n- 🥊 **nlargest vs sorting**: `nlargest` is O(n log k) time and O(k) space; `sorted(...)[:k]` is O(n log n) and O(n) whatever k is. Heap for small k, sort when k is near n, and **say why**.\n- 🔢 **Top k frequent**: count with `Counter`, then take the k largest `(count, item)` pairs.\n- 💥 **Tuples compare item by item**. A tie on the first item compares the next one, which crashes if those can't be compared. Fix: `(count, counter, item)`.\n- 🗂️ **K-way merge**: heap of `(value, list index, position)`. Pop, output, push the next item from the same list. **O(N log k)** time, **O(k)** heap space.\n- 🧰 **heapify** (O(n)) when you have all the data; **push** (O(log n) each) when it streams in.\n- 🚫 A heap can't find or remove an arbitrary item cheaply: use **lazy deletion** or a different structure.\n\nNext up: the **✅ Check**. Explain these in your own words and see what the coach says. You've got this! 🎉",words:[],quiz:{q:"Last one! What goes in each heap entry for a k-way merge?",options:["Just the value","(value, list index, position)","(list index, value)"],answer:1,why:"Value first so the heap orders by it, the list index to know where to fetch the next item (and break ties), and the position to know which item comes next."}}],glossary:[{term:"heap",meaning:"A way of arranging data that always keeps its smallest (or largest) item at the front, while adding and removing stay cheap."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"sorted",meaning:"Arranged in order, usually smallest first."},{term:"merge",meaning:"Combine several sorted lists into one sorted list."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A row of items kept in order, written in Python with square brackets, like [40, 95, 12]."},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"n",meaning:"Shorthand for how many items there are."},{term:"Big-O",meaning:"A way of describing how much more work a job takes as the number of items grows, written like O(1) or O(n)."},{term:"complexity",meaning:"How the work (or storage) a job needs grows with the size of its input, usually given in Big-O."},{term:"O(1)",meaning:"Constant time: the same work however many items there are."},{term:"O(n)",meaning:"Linear time: work that grows in step with the number of items."},{term:"log n",meaning:"How many times you can halve n before you reach 1. About 10 for a thousand, 20 for a million, 30 for a billion."},{term:"O(log n)",meaning:"Work that grows very slowly: one extra step each time n doubles."},{term:"O(n log n)",meaning:"About n times log n steps: the cost of good sorting. About 20 million steps for a million items."},{term:"tree",meaning:"A way of arranging items like an upside-down company chart: one item at the top, each linked to the items below it."},{term:"node",meaning:"One box in a tree, holding a value."},{term:"root",meaning:"The single node at the top of a tree, with no parent."},{term:"parent",meaning:"The node directly above another node in a tree, linked to it."},{term:"child",meaning:"A node directly below another node in a tree, linked to it."},{term:"leaf",meaning:"A node with no children."},{term:"binary tree",meaning:"A tree where every node has at most two children."},{term:"level",meaning:"How far down the tree a node sits. The root is level 1."},{term:"height",meaning:"The number of levels in a tree."},{term:"complete binary tree",meaning:"A binary tree whose levels are all full except perhaps the last, which fills from the left with no gaps."},{term:"min-heap",meaning:"A heap where every parent is less than or equal to its children, so the smallest value is at the root."},{term:"heap property",meaning:"The heap's one rule: every parent is less than or equal to its children (in a min-heap)."},{term:"max-heap",meaning:"A heap where every parent is greater than or equal to its children, so the largest value is at the root."},{term:"array",meaning:"A list whose items sit side by side in memory, numbered from 0. Python lists work this way."},{term:"//",meaning:"Python's divide-and-drop-the-remainder sign: 5 // 2 is 2."},{term:"swap",meaning:"Make two items trade places."},{term:"push",meaning:"Add an item to a heap: append it, then sift it up."},{term:"sift up",meaning:"Repeatedly swap an item with its parent while it is smaller, so it rises to its proper spot."},{term:"pop",meaning:"Remove the smallest item from a heap and hand it back: move the last item to the root, then sift it down."},{term:"sift down",meaning:"Repeatedly swap an item with its smaller child while it is bigger, so it sinks to its proper spot."},{term:"peek",meaning:"Look at the root (heap[0]) without removing it. O(1)."},{term:"module",meaning:"A bundle of ready-made Python tools that you switch on with import."},{term:"heapq",meaning:"Python's built-in module of heap tools. It works on plain lists and gives a min-heap."},{term:"import",meaning:"The Python word that switches on a module, like import heapq."},{term:"heappush",meaning:"heapq's push: heapq.heappush(h, x). O(log n)."},{term:"heappop",meaning:"heapq's pop: heapq.heappop(h) removes and returns the smallest. O(log n)."},{term:"heapify",meaning:"Rearrange a whole existing list into a heap in one go, bottom-up. heapq.heapify(list) is O(n)."},{term:"heapreplace",meaning:"heapq tool that pops the root and pushes a new item in one sift: heapq.heapreplace(h, x)."},{term:"stream",meaning:"Data that arrives one item at a time, possibly too much to store all at once."},{term:"kth largest",meaning:"The value that would be in position k if everything were sorted biggest first. For k = 3, the third biggest."},{term:"k",meaning:"How many items you want (as in top k), or how many lists you are merging."},{term:"evict",meaning:"Throw an item out to make room for a better one."},{term:"top k",meaning:"The k largest (or most important) items out of many."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"variable",meaning:"A name that holds a value, like heap = []."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for each item."},{term:"len",meaning:"A Python tool that gives how many items a list holds."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a condition is true."},{term:"elif",meaning:"Python's 'else, if': a condition checked only when the if above it was false."},{term:"return",meaning:"Inside a function, hands the answer back to whoever used it, and stops the function."},{term:"memory",meaning:"Where a computer keeps the information it is working on right now. Fast, but limited in size."},{term:"space",meaning:"How much memory a job needs while it runs, also described with Big-O."},{term:"O(log k)",meaning:"Work that grows with log k: the cost of one push or pop on a heap holding k items."},{term:"O(n log k)",meaning:"About n times log k steps: one small heap step for each of n items. Written O(N log k) for merging, where N counts all items across the lists."},{term:"O(k)",meaning:"Storage that grows with k, not with n. A heap of k items uses O(k) space."},{term:"class",meaning:"A blueprint for making objects: it bundles some data with the functions that work on it."},{term:"object",meaning:"One thing made from a class, holding its own data, like one KthLargest with its own heap."},{term:"method",meaning:"A function that belongs to a class, used with a dot, like kl.add(3)."},{term:"__init__",meaning:"The setup method Python runs automatically when a new object is made from a class."},{term:"self",meaning:"Inside a class's methods, the name for 'this particular object', so self.heap is this object's own heap."},{term:"nlargest",meaning:"heapq.nlargest(k, items) returns the k largest items, biggest first, using a size-k heap: O(n log k)."},{term:"nsmallest",meaning:"heapq.nsmallest(k, items) returns the k smallest items, smallest first."},{term:"sorted()",meaning:"Python tool that returns a sorted copy of a list. sorted(items, reverse=True) puts the biggest first."},{term:"slice",meaning:"A piece of a list taken by positions: items[:3] means the items from the start up to (not including) index 3."},{term:"key",meaning:"A rule telling a tool what to rank items by, such as key=len to rank words by length."},{term:"Counter",meaning:"A Python tool that counts how many times each item appears, giving a dictionary of item to count."},{term:"collections",meaning:"A Python module of extra ways to hold data. Counter comes from it."},{term:"dictionary",meaning:'A lookup table pairing each key with a value, like {"a": 3}. Python calls it a dict.'},{term:"list comprehension",meaning:"A one-line way to build a list, like [x * 2 for x in nums]."},{term:"tuple",meaning:'A small, fixed group of values in round brackets, like (3, "a"). Compared item by item, first item first.'},{term:"m",meaning:"Here: the number of distinct items, which can be much smaller than n."},{term:"distinct",meaning:"Different from each other: the distinct items in a, b, a are a and b."},{term:"string",meaning:'A piece of text, like "apple". Python can put strings in alphabetical order.'},{term:"tie-breaker",meaning:"An extra value that decides the order when the main value is equal."},{term:"try",meaning:"Python word meaning 'attempt the following lines'; paired with except to catch errors."},{term:"except",meaning:"Python word naming an error to catch after try, and the lines to run instead of stopping."},{term:"TypeError",meaning:"The error Python raises when something is used in a way its type doesn't allow, like asking which of two dictionaries is smaller."},{term:"error",meaning:"The computer's message that it can't carry out an instruction. The program stops unless the error is caught."},{term:"dict",meaning:"Python's short name for a dictionary, a lookup table of keys and values."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly or crash."},{term:"enumerate",meaning:"Python tool that hands out each item with a running number: 0, 1, 2, ..."},{term:"while loop",meaning:"A loop that repeats its indented lines as long as a condition is true."},{term:"_",meaning:"A name used for a value you don't need, like the counter when unpacking (priority, _, task)."},{term:"first in, first out",meaning:"Items that tie come out in the order they went in, like a fair queue."},{term:"deterministic",meaning:"Always giving exactly the same output for the same input."},{term:"capital N",meaning:"Capital N: the total number of items across all the lists being merged."},{term:"k sorted lists",meaning:"The input to a k-way merge: k separate lists, each already in order."},{term:"append",meaning:"Add an item to the end of a list: out.append(val)."},{term:"merge sort",meaning:"A famous sorting method that splits a list in halves, sorts each half, and merges them back together."},{term:"external sorting",meaning:"Sorting data too big for memory: sort chunks that fit, save them to disk, then merge the chunks."},{term:"disk",meaning:"A computer's long-term storage. It holds far more than memory but is slower to read."},{term:"lazy deletion",meaning:"Marking items as removed instead of digging them out, and discarding them only when they reach the root."},{term:"set",meaning:"A collection that can quickly tell you whether it contains something, written like {2, 5}."},{term:"IndexError",meaning:"The error Python raises when you ask for a list position that doesn't exist."}]};export{e as default};
