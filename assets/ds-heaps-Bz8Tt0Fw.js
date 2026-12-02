const e={id:"ds-heaps",unitId:"heaps",order:1,title:"Heaps and priority queues",summary:"A heap is a structure that always knows its smallest item: you can read it in O(1) and add or remove items in O(log n), without paying to keep everything sorted. It is a complete binary tree stored in a plain Python list, where every parent is no larger than its children. This lesson traces push, pop and heapify step by step with the list and the tree side by side, and shows why a size-k min-heap is the standard answer to 'find the k largest'.",keyPoints:["A binary min-heap is a complete binary tree where every parent is no larger than its children, so the minimum is always at the root, readable in O(1).","It is stored in a list with no pointers: the children of index i are at 2*i + 1 and 2*i + 2, and its parent is at (i - 1) // 2.","Push appends at the end and sifts up; pop moves the last item to the root and sifts down. Each sift follows one root-to-leaf path of about log2(n) levels, so O(log n).","A heap is not sorted; only the root is guaranteed. That weaker promise is why it is cheaper than keeping a sorted list.","Python's heapq is a min-heap; for a max-heap, push negated numbers and negate again when you pop.","heapify builds a heap from n items in O(n) because most nodes sit near the bottom and barely move; n separate pushes cost O(n log n).","For the k largest of n items, keep a min-heap of size k and replace the root when a bigger item arrives: O(n log k) time and O(k) space."],body:"",resources:[{title:"NeetCode roadmap: Heap / Priority Queue",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Tech Interview Handbook: Heap cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/heap/",type:"article",free:!0},{title:"VisuAlgo: Heap",url:"https://visualgo.net/en/heap",type:"tool",free:!0}],video:{youtubeId:"wptevk0bshY",title:"Priority Queue Introduction",channel:"WilliamFiset"},check:[{q:"Explain how a binary heap gives O(1) access to the minimum while keeping inserts and removals at O(log n). What property of the structure makes both possible?",rubric:["The heap property guarantees every parent is no larger than its children, so the minimum is always at the root, readable in O(1).","It is a complete binary tree stored in an array, so parent and child positions are computed arithmetically with no pointers.","Insert appends at the end and sifts up; pop swaps the last element into the root and sifts down. Each sift moves along one root-to-leaf path of length log n.","The heap is not fully sorted; only the root is guaranteed, which is what makes it cheaper than a sorted structure."]},{q:"You need the k largest items from a stream of n numbers. Why would you keep a min-heap of size k rather than a max-heap, and what is the complexity?",rubric:["A min-heap of size k keeps the k largest seen so far, with the smallest of them at the root ready to be evicted.","For each new item, compare with the root; if larger, pop and push, so each step costs O(log k).","Total O(n log k) time and O(k) space, which beats sorting at O(n log n) when k is much smaller than n.","A max-heap of all n items would cost O(n) space and give you the top item, not an efficient top-k window."]},{q:"Why is heapify O(n) when n separate pushes are O(n log n), and when does that difference matter in an interview?",rubric:["Heapify sifts down from the bottom up; most nodes are near the leaves and move only a step or two, so the total work sums to O(n).","Repeated pushes each pay the full O(log n) sift-up cost, giving O(n log n).","It matters when you have all the data up front: build with heapify in bulk rather than pushing in a loop.","In Python, heapq.heapify(list) is the O(n) build; mention it when you state the complexity of a heap-based solution."]}],bites:[{emoji:"🏥",title:"The emergency room puzzle",body:`You're the receptionist at a hospital emergency department. Patients arrive all day, and the triage nurse gives each one an **urgency score**: 1 means "see right now", 9 means "a plaster will do".

Every time a doctor becomes free, you must send in **the most urgent patient waiting**. Nobody else matters at that moment.

You could keep the waiting list perfectly in order. But then every new arrival means shuffling everyone below them down a place. 😩 Or you could keep the list in any old order and read the *whole thing* every time a doctor is free. Also exhausting.

What you actually need is narrower: *"always know who is most urgent, and make adding and removing patients cheap."*

A tool that does exactly that is called a **priority queue**. The usual way to build one is a clever **data structure** (a way of arranging information inside a computer so certain jobs are fast) called a **heap**.

The heap's secret is that it promises *less* than a sorted list. It only guarantees that the single most important item is at the front. Because it promises less, it can work faster.

**In this lesson you'll learn to:**
- picture a heap as a tree *and* as a plain list,
- add and remove items by hand, step by step,
- explain why building a heap all at once is quicker than adding items one by one,
- use Python's ready-made heap tools,
- find "the k biggest" items fast, a favourite **interview** question.

Every word gets explained the first time it shows up. Let's triage! 🚑`,words:["priority queue","data structure","heap","interview"],quiz:{q:"What does a priority queue have to be good at?",options:["Keeping every item in perfect order at all times","Telling you the most important item, and adding or removing items cheaply","Storing items in the order they arrived"],answer:1,why:"A priority queue only has to hand over the most important item and accept new ones cheaply. Keeping *everything* in order is more than it needs, and that extra work is exactly what a heap avoids."}},{emoji:"📏",title:"Lists, positions and counting work",explain:{what:"A list is a row of items numbered from 0; Big-O is a label for how the work of a job grows as the number of items, n, grows.",how:"You read a list item by its index, like `urgency[2]`. For Big-O you count the steps a job needs for n items and keep only the overall shape: O(1) means fixed work, O(n) means work that grows in step with n.",why:"Seconds depend on the machine, but growth doesn't. Big-O lets you compare ideas on paper and predict what happens at a billion items, and interviewers ask for it on almost every question."},body:`Two tools first.

**Code** is instructions written for a computer, in a **programming language**: a set of words and rules the computer understands. This course uses **Python**, which reads almost like English.

A **list** is a row of items kept in order. You write one with square brackets. Each item has a position number called its **index**, and computers start counting at **0**:

\`\`\`python
urgency = [4, 1, 7]
print(urgency[0])   # shows: 4
print(urgency[2])   # shows: 7
\`\`\`

Line 1 makes a list of three numbers named \`urgency\`. Line 2 asks for the item at index 0 and shows it on screen (\`print\` means "show this"). Anything after \`#\` is a **comment**: a note for humans that the computer ignores. Reading any position like this is instant, because Python can jump straight to it.

Now, *counting work*. "Fast" depends on the computer, so programmers ask a different question: **when the number of items grows, how much more work does the job take?** We call the number of items **n**. The answer is written in **Big-O** (said "big oh"), and the answer for a job is called its **complexity**.

- **O(1)**: the work stays the same however big n gets. Reading \`urgency[2]\` is O(1).
- **O(n)**: the work grows in step with n. Checking every item one by one is O(n).

| n | O(1) steps | O(n) steps |
|---|---|---|
| 1,000 | 1 | 1,000 |
| 1 million | 1 | 1 million |
| 1 billion | 1 | 1 billion 😬 |

Keep this table in mind. Heaps are all about dodging that right-hand column.`,words:["code","programming language","Python","list","index","print","comment","n","Big-O","complexity","O(1)","O(n)"],quiz:{q:"A job is O(n). The list grows from 1,000 to 1 million items. Roughly how much more work is there?",options:["The same amount","About 1,000 times more","About 1 million times more"],answer:1,why:"O(n) means the work grows in step with n. 1 million is 1,000 times 1,000, so the work is about 1,000 times bigger, not a million times."}},{emoji:"🤷",title:"The two obvious plans (and why both hurt)",explain:{what:"Two simple ways to run a priority queue: keep the list unsorted, or keep it sorted.",how:"Unsorted: append new items to the end (cheap), but scan everything to find the smallest (slow). Sorted: the smallest sits at the front (cheap), but each new item forces everything after its spot to shift along (slow).",why:"Each plan makes one job O(n), so with a million items one of the jobs costs a million steps every time. A heap gets both jobs down to about 20 steps by promising less than full sorting."},body:`Back to the waiting room. Say lower score = more urgent, so we always want the **smallest** number. Two obvious plans:

**Plan A: an unsorted list** (*unsorted* = in no particular order). A new patient just goes on the end. Python calls adding to the end **append**, and it's cheap: nothing else has to move, so it's O(1). 👍 But to find the smallest score you must look at **every** patient, because any of them could be it. That's O(n) every time a doctor is free. 👎

**Plan B: a sorted list** (*sorted* = arranged in order, smallest first). Now the most urgent patient is always at index 0. 👍 But a new arrival with score 3 must be squeezed into the right spot, and everyone after that spot has to **shift** along one position to make room, like a row of people on a bench budging up. That can be up to n moves: O(n). 👎

| Plan | Add a patient | Remove the most urgent |
|---|---|---|
| A: unsorted list | O(1) | O(n) |
| B: sorted list | O(n) | O(1) |
| **Heap** | **O(log n)** | **O(log n)** |

Each plan is fast at one job and slow at the other. With a million patients, one of the two jobs costs up to a million steps *every time*.

The heap row uses a label you haven't met yet, **O(log n)**. Spoiler: for a million items it's about **20** steps. 🤯 The next few cards build up to it.

The price? A heap is **not** sorted. You can't ask it for "the third most urgent patient" directly. But for "always give me the most urgent", that's a price worth paying.`,words:["unsorted","append","sorted","shift"],quiz:{q:"With Plan B (a sorted list), what is slow?",options:["Finding the smallest item","Adding a new item, because later items must shift along","Reading the item at index 0"],answer:1,why:"In a sorted list the smallest is right at the front, so finding it is instant. Adding is the slow part: everything after the new item's spot has to budge up one place."}},{emoji:"🌳",title:"Trees, drawn upside down",explain:{what:"A tree is a top-down family of nodes: one root at the top, each node linked to its children below. In a binary tree each node has at most two children.",how:"Every node except the root has exactly one parent. Going from the root to a leaf means stepping down one level at a time, so the trip is at most the tree's height.",why:"A heap is a special binary tree. Its operations walk one root-to-leaf path, so their cost depends on the height, which (as you'll see next) stays tiny even for huge trees."},body:`To understand a heap you need one more picture: a **tree**.

Think of a company organisation chart. The boss is at the top. Under the boss are managers, and under each manager are their team members. Computer people call this shape a tree, even though it grows *downwards*. (Nobody knows why. Just go with it. 🙃)

\`\`\`text
            boss            <- root (top)
           /    \\
       Ana        Ben       <- children of the boss
      /   \\         \\
   Cai    Dee       Eve     <- leaves (no children)
\`\`\`

The words:

- **Node**: one box in the tree, holding a value (here, a name).
- **Parent** and **child**: a line going down links a parent to its child. Ana is the boss's child, and the parent of Cai and Dee. Every node except the top one has exactly one parent.
- **Root**: the one node at the very top, with no parent.
- **Leaf**: a node with no children (Cai, Dee, Eve).
- **Binary tree**: a tree where every node has **at most two** children, a left one and a right one. (*Binary* means "two".)
- **Level**: how far down a node is. The root is level 1, its children level 2, and so on.
- **Height**: how many levels the tree has. This chart has height 3.

The key thing to notice: to get from the root down to any leaf, you pass through **one node per level**. So the trip is never longer than the height. Hold on to that; it's why heaps are fast.`,words:["tree","node","parent","child","root","leaf","binary tree","level","height"],quiz:{q:"In a tree of height 5, what is the most nodes you can pass through going from the root down to a leaf?",options:["5","2","As many as there are nodes in the tree"],answer:0,why:"A root-to-leaf trip visits one node per level, so in a tree of 5 levels it visits at most 5 nodes, however wide the tree is."}},{emoji:"📐",title:"Complete trees stay short",explain:{what:"A complete binary tree has every level full except maybe the last, which fills from the left with no gaps.",how:"Each full level holds twice as many nodes as the one above, so n nodes need only about log n levels: the number of times you can halve n before reaching 1.",why:"Its height is tiny (about 30 for a billion nodes), so any job that walks one root-to-leaf path costs O(log n). That's the speed secret of heaps."},body:`A **complete binary tree** is a binary tree where every level is completely full, except possibly the last one, and the last level fills up **from left to right with no gaps**. Like filling theatre seats row by row, each row from the left.

Why care? Because full levels **double** in size as you go down:

| Level | Nodes on this level | Total nodes so far |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 4 | 7 |
| 4 | 8 | 15 |
| 5 | 16 | 31 |
| 10 | 512 | 1,023 |

Each new level holds as many nodes as all the levels above it put together, plus one. So the number of nodes races ahead while the number of levels crawls.

Flip it around: with n nodes, how many levels do you need? About as many times as you can **halve** n before you reach 1. Programmers write that number as **log n** (strictly "log base 2 of n", sometimes written log2(n)).

- 1,000 nodes: halve 1,000 about 10 times to reach 1, so about **10** levels.
- 1 million nodes: about **20** levels.
- 1 billion nodes: about **30** levels. 🤯

Work that grows like this is written **O(log n)**: it grows, but incredibly slowly. Doubling n adds just **one** extra level.

Put this together with the last bite: any trip from the root to a leaf in a complete tree of a billion nodes passes through at most about 30 nodes.`,words:["complete binary tree","log n","O(log n)"],quiz:{q:"A complete binary tree has 1,023 nodes. About how many levels does it have?",options:["About 100","About 10","About 1,000"],answer:1,why:"From the table: 10 full levels hold 1 + 2 + 4 + ... + 512 = 1,023 nodes. Halving 1,023 down to 1 takes about 10 halvings, which is log n."}},{emoji:"👑",title:"The heap rule: parents never bigger",explain:{what:"A binary heap is a complete binary tree with the heap property: every parent is less than or equal to its children (a min-heap).",how:"Walking up from any node, values can only stay the same or shrink, so the smallest value must sit at the root. Nothing else about the order is promised.",why:"Reading the minimum becomes O(1): just look at the root. And because only the root is guaranteed, keeping the rule true after a change takes far less work than keeping everything sorted."},body:`Now the main character. A **binary heap** is a complete binary tree that obeys one rule, the **heap property**:

> **Every parent is less than or equal to each of its children.**

A heap with this rule is a **min-heap** (the minimum rises to the top). Flip the rule (every parent is *greater* than or equal to its children) and you get a **max-heap**. In this lesson, "heap" means min-heap unless we say otherwise.

Here's a min-heap of six numbers:

\`\`\`text
level 1:          2
                /   \\
level 2:       5     3
              / \\   /
level 3:     9   6 8
\`\`\`

Check every parent: 2 ≤ 5 and 2 ≤ 3. 5 ≤ 9 and 5 ≤ 6. 3 ≤ 8. ✅ It's also complete: levels 1 and 2 are full, and level 3 fills from the left.

**Why must the smallest be at the root?** Take any node, say 8. Walk upwards: 8's parent is 3, and 3's parent is 2. Each step up can only stay the same or get *smaller*. Every node has a path like that up to the root, so nothing can be smaller than the root.

**What the rule does NOT say.** It says nothing about brothers and sisters or cousins. 3 sits on level 2 but is smaller than 5, also on level 2. 8 on level 3 is bigger than 6 but smaller than 9. The levels are not in order, and the second smallest number is not at any fixed spot.

So a heap is **not sorted**. Only the root is guaranteed. That weaker promise is exactly why a heap is cheaper to maintain than a sorted list: it has far less tidying to do.`,words:["binary heap","heap property","min-heap","max-heap"],quiz:{q:"In a valid min-heap, which statement is always true?",options:["The second smallest value is the root's left child","Each level is sorted from left to right","The smallest value is at the root"],answer:2,why:"The heap property only links parents to their children, which forces the minimum to the root. Nothing pins down the second smallest or the order within a level."}},{emoji:"🧮",title:"A tree hiding inside a list",explain:{what:"A heap is stored as a plain list (an array), written level by level, left to right, with the root at index 0.",how:"Because the tree has no gaps, positions follow fixed sums: children of index i at 2 × i + 1 and 2 × i + 2, parent at (i - 1) // 2.",why:"No pointers are needed, so the heap is compact, and moving between parent and child is one quick sum instead of following links around memory."},body:`Here's the neat trick: a heap doesn't need a fancy tree-shaped thing in memory. It's just a plain list.

Because the tree is complete (no gaps), you can write it out **level by level, left to right**, like reading a page:

\`\`\`text
list:  [2, 5, 3, 9, 6, 8]          tree:      2
index:  0  1  2  3  4  5                    /   \\
                                           5     3
                                          / \\   /
                                         9   6 8
\`\`\`

Index 0 is the root. Indexes 1 and 2 are level 2. Indexes 3, 4 and 5 are level 3. A list stored like this, items side by side in memory, is what computer people call an **array**.

Now the arithmetic. For the node at index \`i\`:

- left child at \`2 * i + 1\`
- right child at \`2 * i + 2\`
- parent at \`(i - 1) // 2\`

The \`//\` means "divide and drop the remainder", so \`5 // 2\` is 2.

| i | value | left child | right child | parent |
|---|---|---|---|---|
| 0 | 2 | index 1 (5) | index 2 (3) | none: it's the root |
| 1 | 5 | index 3 (9) | index 4 (6) | (1 - 1) // 2 = 0 (2) |
| 2 | 3 | index 5 (8) | index 6 (doesn't exist) | (2 - 1) // 2 = 0 (2) |
| 5 | 8 | index 11 (doesn't exist) | index 12 (doesn't exist) | (5 - 1) // 2 = 2 (3) |

**Why do the formulas work?** The root's children take the next two slots, 1 and 2. Node 1's children take the next two free slots, 3 and 4. Node 2 gets 5 and 6. Each node gets the next pair in turn, so node i's pair starts at slot 2 × i + 1.

Many tree designs store a **pointer** in each node: a note saying where in memory its children live. A heap needs none. Just a list and two little sums. That makes it compact and fast. 🎒`,words:["array","//","pointer"],quiz:{q:"In a heap list, where is the parent of the item at index 6?",options:["Index 3","Index 2","Index 12"],answer:1,why:"Parent = (i - 1) // 2 = (6 - 1) // 2 = 5 // 2 = 2. (Index 12 would be a child, not a parent: 2 × 6 + 1 = 13 and 2 × 6 + 2 = 14 are its children, if they exist.)"}},{emoji:"⬆️",title:"Push: add at the end, then sift up",explain:{what:"Push adds a value to a heap: append it at the end, then sift it up.",how:"Sift up compares the value with its parent at (i - 1) // 2. If it's smaller, they swap and the check repeats one level higher; it stops at the root or when the parent is no bigger.",why:"Appending keeps the tree complete, and each swap fixes the only spot where the rule could be broken. The value climbs at most one path, so push costs at most the height: O(log n)."},body:"To **push** (add) a value into a heap, do two things:\n\n1. Put it at the **end** of the list. That's the next free seat on the bottom level, so the tree stays complete.\n2. The new value might be smaller than its parent, breaking the rule. So **sift up**: while it's smaller than its parent, **swap** them (trade their places).\n\nIt's like a new employee who's secretly brilliant getting promoted, one level at a time, until their boss is better than them. 📈\n\n```python\ndef push(heap, value):\n    heap.append(value)\n    i = len(heap) - 1\n    while i > 0:\n        parent = (i - 1) // 2\n        if heap[i] < heap[parent]:\n            heap[i], heap[parent] = heap[parent], heap[i]\n            i = parent\n        else:\n            break\n\nh = [2, 5, 3, 9, 6, 8]\npush(h, 1)\nprint(h)   # shows: [1, 5, 2, 9, 6, 8, 3]\n```\n\nLine by line:\n- `def push(heap, value):` creates a **function**: a named, reusable recipe. `def` is the Python word that starts one; `heap` and `value` are its inputs.\n- `heap.append(value)` puts the value at the end.\n- `i = len(heap) - 1` makes a **variable** (a name that holds a value) called `i`, set to the last index. `len` gives the list's length.\n- `while i > 0:` is a **while loop**: repeat the indented lines as long as `i` is above 0 (not yet at the root).\n- `parent = (i - 1) // 2` finds the parent's index.\n- `if heap[i] < heap[parent]:` asks \"is the new value smaller than its parent?\" `if` runs the lines below it only when the answer is yes.\n- The swap line trades the two values in one go. Then `i = parent` follows the value up.\n- `else:` covers \"no\": the rule holds again, so `break` stops the loop early.",words:["push","sift up","swap","function","def","variable","len","while loop","if","else","break"],quiz:{q:"You push a value that is LARGER than its new parent. How many swaps happen?",options:["One","As many as the tree's height","None"],answer:2,why:"Sift up only swaps when the value is smaller than its parent. If it's already larger, the rule holds straight away and the loop breaks with zero swaps."}},{emoji:"🔍",title:"Watch push climb, step by step",explain:{what:"A hand trace of pushing 1 into the heap [2, 5, 3, 9, 6, 8].",how:"Append at index 6, compare with the parent at index 2 and swap, then compare with the parent at index 0 and swap again. At the root, stop.",why:"Tracing small examples is how you prove to yourself, and to an interviewer, that sift up only ever walks one path and leaves the rest of the tree alone."},body:`Let's push **1** into \`[2, 5, 3, 9, 6, 8]\`, watching the list and the tree side by side.

**Step 1.** Append 1 at index 6. Its parent is (6 - 1) // 2 = 2, which holds 3.

\`\`\`text
list:  [2, 5, 3, 9, 6, 8, 1]       tree:      2
index:  0  1  2  3  4  5  6                 /   \\
                                           5     3
                                          / \\   / \\
                                         9   6 8   1
\`\`\`

**Step 2.** Is 1 smaller than its parent 3? Yes, so swap indexes 6 and 2. Now 1 is at index 2. Its parent is (2 - 1) // 2 = 0, which holds 2.

\`\`\`text
list:  [2, 5, 1, 9, 6, 8, 3]       tree:      2
index:  0  1  2  3  4  5  6                 /   \\
                                           5     1
                                          / \\   / \\
                                         9   6 8   3
\`\`\`

**Step 3.** Is 1 smaller than its parent 2? Yes, so swap indexes 2 and 0. Now 1 is at index 0, the root. The loop stops (\`i\` is 0).

\`\`\`text
list:  [1, 5, 2, 9, 6, 8, 3]       tree:      1
index:  0  1  2  3  4  5  6                 /   \\
                                           5     2
                                          / \\   / \\
                                         9   6 8   3
\`\`\`

Done: 1 is the new minimum, right where it belongs. 🎉

Notice what we did **not** touch: the left side (5, 9, 6) never moved. The new value climbed one single path from a leaf to the root, two swaps in a tree of three levels. Each swap fixed the only possible problem, between the moving value and its parent. Everything else was already a valid heap.`,words:[],quiz:{q:"You push 4 (not 1) into [2, 5, 3, 9, 6, 8]. What does the list look like afterwards?",options:["[2, 5, 3, 9, 6, 8, 4]","[2, 5, 4, 9, 6, 8, 3]","[4, 5, 3, 9, 6, 8, 2]"],answer:0,why:"4 lands at index 6, and its parent (index 2) holds 3. 4 is not smaller than 3, so no swap happens. A push can finish with zero swaps."}},{emoji:"⬇️",title:"Pop: lift the root out, then sift down",explain:{what:"Pop removes the smallest value: the root. The last item takes its place and then sifts down.",how:"Sift down compares the item with its two children (at 2 × i + 1 and 2 × i + 2). If either is smaller, it swaps with the smaller child and repeats one level lower; it stops at a leaf or when no child is smaller.",why:"Moving the last item keeps the tree complete with no gap. Swapping with the smaller child keeps the rule true, and the item sinks along one path, so pop costs O(log n)."},body:`To **pop** (remove and hand back) the smallest value: it's at index 0. Easy to read, but you can't leave a hole at the top of the tree.

So:
1. Save the root: that's the answer.
2. Take the **last** item in the list (the rightmost leaf) and move it into the root's place. The list is one shorter and the tree is still complete.
3. That item is probably too big for the top. So **sift down**: while it's bigger than its **smaller** child, swap with that smaller child.

Picture a new boss who is clearly not up to it, being demoted one level at a time until they sit above people who are no better than them. 📉

\`\`\`python
def pop(heap):
    smallest = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        i, n = 0, len(heap)
        while True:
            left, right = 2 * i + 1, 2 * i + 2
            child = i
            if left < n and heap[left] < heap[child]:
                child = left
            if right < n and heap[right] < heap[child]:
                child = right
            if child == i:
                break
            heap[i], heap[child] = heap[child], heap[i]
            i = child
    return smallest

h = [1, 5, 2, 9, 6, 8, 3]
print(pop(h), h)   # shows: 1 [2, 5, 3, 9, 6, 8]
\`\`\`

Line by line:
- \`smallest = heap[0]\` saves the root as the answer.
- \`heap.pop()\` is the list's own pop: it removes the **last** item and hands it over as \`last\`.
- \`if heap:\` means "if the list isn't empty now". If it is, there's nothing to fix.
- \`heap[0] = last\` moves that item into the root's place.
- \`while True:\` repeats forever until a \`break\`. (\`True\` is Python's word for "yes".)
- \`child = i\` starts by assuming "the current spot is the smallest". The two \`if\` lines check whether the left or right child **exists** (index \`< n\`) **and** is smaller; \`and\` needs both to be true.
- If no child is smaller (\`child == i\`), the rule holds: \`break\`.
- Otherwise swap with that smaller child and carry on from there.
- \`return smallest\` hands the answer back to whoever used the function.

Why the **smaller** child? It becomes the parent of the other child, so it must be the smaller of the two, or the rule breaks right there.`,words:["pop","sift down","True","and","return"],quiz:{q:"During sift down in a min-heap, the moving value is 7 and its children are 4 and 2. What happens?",options:["Swap 7 with 4","Stop: 7 is fine where it is","Swap 7 with 2"],answer:2,why:"Always swap with the smaller child, here 2. If you swapped with 4, then 4 would become the parent of 2, and 4 > 2 breaks the heap property."}},{emoji:"🔍",title:"Watch pop sink, step by step",explain:{what:"A hand trace of popping from the heap [1, 5, 2, 9, 6, 8, 3].",how:"Save the root 1, move the last item 3 to the root, compare it with its smaller child 2 and swap, then find no smaller child and stop.",why:"Seeing it once shows that pop only touches one path, and that repeated pops come out smallest-first without the heap ever being fully sorted."},body:`Pop from \`[1, 5, 2, 9, 6, 8, 3]\`, the heap we built a moment ago.

**Step 1.** The answer is the root, 1. Remove the last item (3) and put it at the root.

\`\`\`text
list:  [3, 5, 2, 9, 6, 8]          tree:      3
index:  0  1  2  3  4  5                    /   \\
                                           5     2
                                          / \\   /
                                         9   6 8
\`\`\`

**Step 2.** 3 is at index 0. Its children are index 1 (5) and index 2 (2). The smaller child is 2. Is 3 bigger than 2? Yes, so swap indexes 0 and 2.

\`\`\`text
list:  [2, 5, 3, 9, 6, 8]          tree:      2
index:  0  1  2  3  4  5                    /   \\
                                           5     3
                                          / \\   /
                                         9   6 8
\`\`\`

**Step 3.** 3 is now at index 2. Its children would be at index 5 (value 8) and index 6 (doesn't exist). Is 3 bigger than 8? No. Stop. ✋

The heap is valid again, and the new minimum, 2, sits at the root.

Here's a fun consequence. Pop again and you get 3, then 5, then 6... **Popping over and over hands you the items smallest-first**, even though the list was never sorted. The heap does just enough tidying, each time, to bring the next smallest to the top.

| Pop number | Returned | List afterwards |
|---|---|---|
| 1 | 1 | [2, 5, 3, 9, 6, 8] |
| 2 | 2 | [3, 5, 8, 9, 6] |
| 3 | 3 | [5, 6, 8, 9] |`,words:[],quiz:{q:"You pop from [2, 5, 3, 9, 6, 8]. What is returned, and what is the new list?",options:["2, and [3, 5, 8, 9, 6]","2, and [5, 3, 9, 6, 8]","8, and [2, 5, 3, 9, 6]"],answer:0,why:"The root 2 is returned. The last item, 8, moves to the root; its children are 5 and 3, so it swaps with the smaller, 3. At index 2 it has no children, so it stops: [3, 5, 8, 9, 6]."}},{emoji:"⏱️",title:"Counting the cost of push and pop",explain:{what:"The cost of heap operations: peek is O(1); push and pop are O(log n).",how:"Count swaps: each moves a value one level, and a sift follows a single root-to-leaf path, so it takes at most the height, about log n swaps. Peeking is just reading index 0.",why:"O(log n) is about 20 steps for a million items, versus up to a million shifts for a sorted list insert. That's the whole reason to choose a heap for a priority queue."},body:`Time to **derive** the speed, not just claim it.

**What are we counting?** Comparisons and swaps during a sift. Each swap moves the value exactly **one level**.

- A sift up starts at a leaf and moves toward the root.
- A sift down starts at the root and moves toward a leaf.

Either way the value travels along **one root-to-leaf path**, so the number of swaps is at most the **height** of the tree. (Each swap also needs at most two comparisons, a small fixed amount.) And a complete tree of n items has height about log n:

| Items in the heap | Height (about) | Most swaps per push or pop |
|---|---|---|
| 1,000 | 10 | 10 |
| 1 million | 20 | 20 |
| 1 billion | 30 | 30 |

So push and pop are **O(log n)**.

What about just **looking** at the smallest without removing it? Programmers call that a **peek**. It's simply \`heap[0]\`: one step, **O(1)**.

Now compare with Plan B, the sorted list, where inserting could shift every item:

| n | Sorted list insert (worst) | Heap push (worst) |
|---|---|---|
| 1,000 | 1,000 | 10 |
| 1 million | 1 million | 20 |
| 1 billion | 1 billion | 30 |

At a billion items: 30 steps versus a billion. 🤯 That gap is why heaps exist.

The small print: a heap can't do everything cheaply. Finding some random value inside it (not the root) still means checking item after item, O(n), because the heap's order only tells you about the root.`,words:["peek"],quiz:{q:"A heap holds about 1 million items. At most how many swaps does one push need?",options:["About 1 million","About 20","About 1,000"],answer:1,why:"A push climbs one path, at most the height of the tree. A complete tree of 1 million nodes has about 20 levels (log n), so at most about 20 swaps."}},{emoji:"🧰",title:"Python's ready-made heap: heapq",explain:{what:"heapq is Python's built-in heap toolkit. It turns an ordinary list into a min-heap.",how:"heappush adds an item (append and sift up), heappop removes the smallest (move last to root and sift down), and h[0] peeks. For a max-heap, push negated numbers and negate again when popping.",why:"In interviews you use heapq rather than writing sifts by hand, but you must know it's min-only and what each call costs, so you can state the complexity of your answer."},body:`Good news: you rarely write push and pop yourself. Python comes with a **module** (a bundle of ready-made tools you can switch on) called **heapq**. You switch it on with **import**, and it works on an ordinary list.

\`\`\`python
import heapq

h = []
for x in [5, 9, 2, 7]:
    heapq.heappush(h, x)
print(h[0])                 # shows: 2
print(heapq.heappop(h))     # shows: 2
print(heapq.heappop(h))     # shows: 5

mh = []
for x in [5, 9, 2, 7]:
    heapq.heappush(mh, -x)
print(-heapq.heappop(mh))   # shows: 9
\`\`\`

Line by line:
- \`import heapq\` switches on the module.
- \`h = []\` makes an empty list to be our heap.
- \`for x in [5, 9, 2, 7]:\` is a **for loop**: it runs the indented line once for each number, calling it \`x\` each time.
- **heappush** is exactly the push you traced: append, then sift up. O(log n).
- \`h[0]\` peeks at the minimum. O(1).
- **heappop** is exactly the pop you traced. O(log n). Two pops give 2, then 5.

**The catch:** heapq only does **min-heaps**. Want the *largest* first? Use a trick: **negate** each number (flip its sign, so 9 becomes -9) on the way in. The biggest number becomes the most negative, which is the smallest, so it sits at the root. Flip the sign back when you pop. That's the second half of the code: in go -5, -9, -2, -7; out comes -9; flip it, and you get 9. 🔄

**Storing more than a number?** Push a **tuple**: a small, fixed group of values in brackets, like \`(3, "Ana")\`. Tuples are compared item by item, so the first item (the priority) decides the order. For a max-heap of records, push \`(-priority, name)\`.`,words:["module","heapq","import","for loop","heappush","heappop","negate","tuple"],quiz:{q:"You push -4, -10 and -1 into a heapq heap. What does popping and flipping the sign give you first?",options:["1","10","4"],answer:1,why:"The heap's root is the smallest value, -10. Flipping its sign gives 10, the largest original number. That's how negation turns heapq into a max-heap."}},{emoji:"🏗️",title:"Heapify: building a whole heap at once",explain:{what:"Heapify turns a whole existing list into a heap in one go: heapq.heapify(list).",how:"Skip the leaves. Starting from the last parent (index n // 2 - 1) and moving backwards to the root, sift each node down.",why:"Working bottom-up means each node's children are already valid heaps when you reach it, so one sift down fixes it. And, as the next bite shows, the total work is only O(n)."},body:`Sometimes you already have **all** the items in a list. You could push them one at a time. But there's a smarter way: **heapify**, which rearranges an existing list into a heap **in place** (changing the list itself rather than building a new copy). In Python: \`heapq.heapify(data)\`.

**How it works:** go **bottom-up**. Leaves need no work, because a single node is already a valid little heap. So start at the **last parent** and sift it down, then the parent before it, and so on, backwards to the root. With n items, the last parent sits at index \`n // 2 - 1\`.

Let's heapify \`[9, 5, 8, 2, 6, 3]\`. Six items, so the last parent is at 6 // 2 - 1 = **2**.

\`\`\`text
start:  [9, 5, 8, 2, 6, 3]            9
                                    /   \\
                                   5     8
                                  / \\   /
                                 2   6 3
\`\`\`

**Sift down index 2** (value 8). Its only child is 3, which is smaller, so swap. → \`[9, 5, 3, 2, 6, 8]\`

**Sift down index 1** (value 5). Children 2 and 6; the smaller is 2, and 5 > 2, so swap. 5 lands at index 3, a leaf, so stop. → \`[9, 2, 3, 5, 6, 8]\`

**Sift down index 0** (value 9). Children 2 and 3; swap with 2. Now 9 is at index 1 with children 5 and 6; swap with 5. 9 is at index 3, a leaf, so stop. → \`[2, 5, 3, 9, 6, 8]\`

\`\`\`text
end:    [2, 5, 3, 9, 6, 8]            2
                                    /   \\
                                   5     3
                                  / \\   /
                                 9   6 8
\`\`\`

That's a valid min-heap, and the very same one we've been using all lesson. 🎯 Four swaps in total.

Why go backwards? When you sift down a node, both of its children must **already** be valid heaps. Working from the bottom up guarantees that.`,words:["heapify","in place","bottom-up"],quiz:{q:"You heapify a list of 10 items. At which index do you start sifting down?",options:["Index 9","Index 4","Index 0"],answer:1,why:"The last parent is at n // 2 - 1 = 10 // 2 - 1 = 4. Indexes 5 to 9 are leaves and need no work. Starting at 0 would sift the root before its children are valid heaps."}},{emoji:"🧾",title:"Why heapify is O(n), not O(n log n)",explain:{what:"Heapify builds a heap from n items in O(n) steps, while pushing them one by one costs O(n log n).",how:"In heapify, a node sinks at most as far as there are levels below it. Half the nodes are leaves (0 moves), a quarter move at most 1, an eighth at most 2... and that sum stays below n. Pushes are the opposite: the many bottom nodes may each climb the full height.",why:"When all the data is available at the start, heapify saves a factor of about log n (20 times at a million items), and mentioning it shows an interviewer you know the difference."},body:`Pushing n items one at a time costs up to log n each, so about **n × log n** in total, written **O(n log n)**. Heapify is cheaper: **O(n)**. Let's see why by counting.

Take a full tree of **15** nodes (4 levels). With heapify, a node can sift down at most as many levels as there are **below** it:

| Where the node sits | How many nodes | Most levels each can sink | Total |
|---|---|---|---|
| bottom level (leaves) | 8 | 0 | 0 |
| one above | 4 | 1 | 4 |
| two above | 2 | 2 | 4 |
| root | 1 | 3 | 3 |
| | | **worst total** | **11** |

11 swaps at most for 15 items: less than n. 💡 Half the nodes are leaves and do nothing. The nodes that *could* travel far (near the top) are very few.

Now pushing the same 15 one by one. Each new item lands at the bottom and may climb to the root, as far as its own level is from the top:

| Level of the new item | How many items | Most levels each can climb | Total |
|---|---|---|---|
| 1 | 1 | 0 | 0 |
| 2 | 2 | 1 | 2 |
| 3 | 4 | 2 | 8 |
| 4 | 8 | 3 | 24 |
| | | **worst total** | **34** |

Pushes get it backwards: the *many* nodes at the bottom are the ones with the *longest* climb.

In general, heapify's total is \`n/4 × 1 + n/8 × 2 + n/16 × 3 + ...\`, which always adds up to less than n.

| n | heapify (at most about) | n pushes (up to about) |
|---|---|---|
| 1,000 | 1,000 | 10,000 |
| 1 million | 1 million | 20 million |

**When does it matter?** When you have **all the data up front**: call \`heapq.heapify(list)\` instead of pushing in a loop. If items arrive one at a time, pushing is your only option. In an interview, say "I'll heapify in O(n)" when you state your complexity. 🗣️`,words:["O(n log n)"],quiz:{q:"You're given a list of 1 million numbers up front and need a heap. What's the best build, and its cost?",options:["Push each number: O(n log n)","heapq.heapify(list): O(n)","Sort the list first: O(n)"],answer:1,why:"With all the data available, heapify does it in O(n): most nodes are near the bottom and barely move. Pushing in a loop pays up to log n per item, O(n log n). Sorting also works (a sorted list is a valid heap) but costs O(n log n), not O(n)."}},{emoji:"🕴️",title:"Top k: the bouncer trick",explain:{what:"To find the top k (k largest) of many numbers, keep a min-heap holding only k items.",how:"The min-heap's root is the smallest of the current top k. Each new number is compared with that root: if it's bigger, it replaces the root; otherwise it's ignored.",why:"The root is exactly the member that should be evicted when someone better arrives, so one comparison decides everything. A max-heap would need all n items stored and gives no cheap top-k group."},body:`The most common heap question: *"return the k largest numbers from a stream of n numbers."* Here **k** is just how many winners you want (say 3), and a **stream** means the numbers arrive one at a time, possibly too many to keep them all.

Picture a VIP lounge with exactly **k** seats. A bouncer at the door wants the lounge to always hold the k biggest spenders seen so far. When a new guest arrives and the lounge is full, who does the bouncer compare them with? Not the richest person inside. The **poorest** person inside! If the newcomer beats *them*, the poorest one gets **evicted** (thrown out) and the newcomer takes the seat. 🕺

That's why the trick feels backwards: for the k **largest**, keep a **min-heap** of size k.

- The heap holds the k largest values seen so far.
- Its root is the **smallest of those k**: the weakest member, exactly the one to compare against and evict.
- For each new number: if the heap has fewer than k items, push it. Otherwise, if the number is bigger than the root, replace the root with it. If not, ignore it.

**Why not a max-heap?** A max-heap puts the single *largest* at the root. To get k winners from it you'd have to store **all n** numbers and pop k times. Its root is the best member, which tells you nothing about who should be thrown out. It gives you no small, cheap "top k so far" group.

The mirror version: for the k **smallest**, keep a **max-heap** of size k (in Python, a min-heap of negated values), so the biggest of the current k smallest sits at the root, ready to be evicted. 🪞`,words:["k","top k","stream","evict"],quiz:{q:"You want the 5 SMALLEST values from a huge stream. Which heap do you keep?",options:["A min-heap holding every value","A min-heap of size 5","A max-heap of size 5"],answer:2,why:"Mirror the trick: the root must be the weakest member of the current group, which for 'smallest' means the largest of the 5. A max-heap of size 5 puts that one at the root, ready to evict."}},{emoji:"🧪",title:"Top k in code, traced",explain:{what:"Code for the k largest numbers using a size-k min-heap, traced on [5, 1, 9, 3, 7, 8] with k = 3.",how:"Push the first k numbers. After that, compare each number with the root; if it's bigger, heapreplace swaps it in with one sift down. At the end the heap holds the k largest, and its root is the kth largest.",why:"The trace shows the heap never grows past k, so each step is cheap, and it shows why the root, the weakest winner, is the one to compare against."},body:`Here's the bouncer in Python:

\`\`\`python
import heapq

def k_largest(nums, k):
    heap = []
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return heap

print(k_largest([5, 1, 9, 3, 7, 8], 3))   # shows: [7, 8, 9]
\`\`\`

Line by line:
- \`heap = []\` starts with an empty lounge.
- \`for x in nums:\` looks at each number in turn.
- \`if len(heap) < k:\` while there are free seats, just push.
- \`elif x > heap[0]:\` (\`elif\` means "else, if": checked only when the line above was false) if the lounge is full and the newcomer beats the weakest member...
- **heapreplace** pops the root and pushes \`x\` in a single O(log k) step: one sift down instead of a pop *and* a push.
- \`return heap\` hands back the k largest. \`heap[0]\` is the **kth largest**.

Trace with k = 3:

| x | heap before | action | heap after | root |
|---|---|---|---|---|
| 5 | [] | free seat: push | [5] | 5 |
| 1 | [5] | free seat: push | [1, 5] | 1 |
| 9 | [1, 5] | free seat: push | [1, 5, 9] | 1 |
| 3 | [1, 5, 9] | 3 > 1: replace root | [3, 5, 9] | 3 |
| 7 | [3, 5, 9] | 7 > 3: replace root | [5, 7, 9] | 5 |
| 8 | [5, 7, 9] | 8 > 5: replace root | [7, 8, 9] | 7 |

The three largest are 7, 8 and 9, and the root, 7, is the 3rd largest. 🥉

Notice 1 got in early (the lounge had free seats) and then was the first to be evicted. That's fine: the heap's root always holds the current weakest member.`,words:["elif","heapreplace"],quiz:{q:"Run k_largest([4, 10, 2, 8], 2). What is the root (heap[0]) at the end?",options:["8","10","2"],answer:0,why:"Push 4, push 10: heap [4, 10]. 2 is not bigger than 4: ignored. 8 > 4: replace root, giving [8, 10]. The root, 8, is the 2nd largest."}},{emoji:"⚖️",title:"What top k costs, and why it beats sorting",explain:{what:"The top-k heap runs in O(n log k) time and O(k) space, against O(n log n) time and O(n) space for sorting.",how:"Each of the n numbers costs at most one push or heapreplace on a heap of size k, which is O(log k). Only k numbers are ever stored.",why:"When k is much smaller than n, log k is far smaller than log n, so you save time and huge amounts of memory, and you can handle a stream too big to store."},body:`Let's count. The heap never holds more than k items, so its height is about log k, and each step (one push or one heapreplace) costs at most **O(log k)**.

There are n numbers, each costing at most one such step:

> total time = n × log k, written **O(n log k)**

And we only ever store k numbers, so the **memory** used (how much storage the computer needs while working, often called **space**) is **O(k)**.

The obvious alternative is to sort all n numbers and take the last k. Sorting costs about n × log n steps, O(n log n), and needs all n numbers stored, O(n) space.

Let's put numbers in: n = 1 million readings, k = 10. log 10 is about 3.3 and log 1 million is about 20.

| Plan | Steps (about) | Numbers stored |
|---|---|---|
| Sort everything | 1 million × 20 = 20 million | 1 million |
| Size-k min-heap | 1 million × 3.3 = 3.3 million | 10 |

About six times fewer steps and a **hundred thousand** times less storage. 🤯 And because the heap only needs to remember k numbers, it works on a stream too big to hold in memory at all, like every reading a sensor makes all year.

**When doesn't it help?** If k is close to n (say, the top 900,000 of a million), log k is about log n, so the heap saves little. Then just sort: it's simpler.`,words:["memory","space","O(n log k)","O(k)"],quiz:{q:"n = 1 million, k = 1 million (you want them all, in order). Which is the better plan?",options:["The size-k heap: it's always better","Just sort: with k equal to n the heap saves nothing","Neither can do it"],answer:1,why:"With k equal to n, log k equals log n, so the heap costs O(n log n) anyway, the same as sorting. Sorting is simpler, so use it. The heap shines when k is much smaller than n."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Thinking a heap is sorted.** Only the root is guaranteed. \`h[1]\` is **not** necessarily the second smallest. To get items in order, pop repeatedly.
2. **Forgetting heapq is min-only.** For the largest first, negate going in *and* coming out. Forgetting the second minus sign hands back -9 instead of 9.
3. **Sifting down with the wrong child.** Always swap with the **smaller** child in a min-heap. Swap with the larger and that larger child ends up parent of the smaller one: rule broken.
4. **Using a max-heap for "k largest".** It sounds natural, but you'd store everything. Use a min-heap of size k so the weakest winner is at the root, ready to evict.
5. **Pushing n items in a loop when you have them all.** Call \`heapq.heapify(list)\`: O(n) instead of O(n log n).
6. **Popping then pushing when one call does both.** \`heapreplace\` (pop, then push) and **heappushpop** (push, then pop) each do it in one sift. Not wrong to use two calls, just twice the work.
7. **Saying push and pop are O(1).** Only **peeking** at \`h[0]\` is O(1). Push and pop are O(log n).
8. **Records that can't be compared.** If two tuples like \`(3, something)\` tie on priority, Python compares the second items, and some things can't be compared, which stops the program with an error. Put a tie-breaker number in the middle: \`(3, 17, something)\`.

Why do these happen? Mostly because "heap" *feels* like "sorted list" and "largest" *feels* like "max-heap". Slow down and ask: *what exactly does the root guarantee?* 🧘`,words:["heappushpop"],quiz:{q:"A min-heap list is [1, 4, 2, 9, 5]. Which statement is safe?",options:["4 is the second smallest value","The list is sorted","1 is the smallest value"],answer:2,why:"Only the root is guaranteed. Here the second smallest is actually 2 (index 2), not 4 (index 1): the heap promises nothing about the order of the rest."}},{emoji:"🎤",title:"How heaps show up in interviews",body:`**Spot the signal.** Heap questions are announced by phrases like *"top k"*, *"k smallest"*, *"k most frequent"*, *"kth largest"*, *"merge k sorted lists"* (**merge** = combine several sorted lists into one sorted list), *"schedule by priority"* and *"always handle the cheapest next"*.

**What to say out loud:**
> *"A heap keeps the minimum at the root, so peeking is O(1). Push and pop sift along one path of height log n, so they're O(log n)."*

> *"It's a complete binary tree stored in a list: children of i are at 2i + 1 and 2i + 2, parent at (i − 1) // 2, so no pointers are needed."*

> *"For the k largest I'll keep a min-heap of size k, so the smallest of the current top k is at the root. That's O(n log k) time and O(k) space, better than sorting when k is much smaller than n."*

> *"I have all the data up front, so I'll heapify in O(n) instead of pushing n times."*

> *"Python's heapq is a min-heap, so I'll negate for a max-heap."*

**Follow-up questions to expect:**
- *"Why is heapify O(n)?"* Most nodes are near the bottom and barely move; the sum stays below n.
- *"What if k is close to n?"* Then sorting is just as good and simpler.
- *"Can you remove any item, not just the root?"* Not efficiently: finding it is O(n).
- *"What if two items have equal priority and can't be compared?"* Add a **tie-breaker** (like an arrival counter) to the tuple.

**Test cases to try out loud:** a **test case** is a small example input you check your answer on. Try k = 1, k equal to n, k bigger than n, repeated numbers, and an empty input. 💪`,words:["merge","tie-breaker","test case"],quiz:{q:"An interviewer says: 'Find the 10 most expensive orders among 50 million.' What's the best opening line?",options:[`"I'll keep a min-heap of size 10; the cheapest of my current top 10 sits at the root, ready to evict. That's O(n log k) time and O(k) space."`,`"I'll sort all 50 million orders and take the last 10."`,`"I'll use a max-heap of all 50 million orders."`],answer:0,why:"It names the right structure, explains why the root is the one to compare against, and states the cost. Sorting works but costs O(n log n) time and stores everything."}},{emoji:"🏁",title:"Recap: you speak heap now",body:`Look at what you can do now:

- 🏥 A **priority queue** hands over the most important item and accepts new ones cheaply. A **heap** is the usual way to build one.
- 👑 A **min-heap** is a **complete binary tree** where every parent ≤ its children, so the minimum is at the **root**: **peek is O(1)**.
- 🧮 It lives in a plain **list**: children of \`i\` at \`2 * i + 1\` and \`2 * i + 2\`, parent at \`(i - 1) // 2\`. No pointers.
- ⬆️ **Push** appends and **sifts up**; ⬇️ **pop** moves the last item to the root and **sifts down** (swapping with the smaller child). Each follows one path of height about log n: **O(log n)**.
- 🤷 A heap is **not sorted**. Only the root is guaranteed, and that weaker promise is why it's cheaper than a sorted list.
- 🧰 Python's **heapq** is a min-heap; **negate** for a max-heap, and use tuples for records.
- 🏗️ **heapify** builds a heap in **O(n)** because most nodes sit near the bottom and barely move; n pushes cost O(n log n). Use it when all the data is there up front.
- 🕴️ For the **k largest**, keep a **min-heap of size k**: the weakest winner is at the root. **O(n log k)** time, **O(k)** space, versus O(n log n) for sorting.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which pairing is correct for a binary heap?",options:["Peek O(log n), push O(1)","Peek O(1), push and pop O(log n)","Everything O(n)"],answer:1,why:"The minimum sits at the root, so peeking is one step. Push and pop each walk one root-to-leaf path, about log n levels."}}],glossary:[{term:"priority queue",meaning:"Anything that lets you add items and remove the most important one (for example, the most urgent patient). A heap is the usual way to build one."},{term:"data structure",meaning:"A way of arranging information inside a computer so that certain jobs (finding, adding, removing) are fast."},{term:"heap",meaning:"A data structure that always keeps its most important item (the smallest, in a min-heap) at the front, while adding and removing stay cheap."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A row of items kept in order, written in Python with square brackets, like [4, 1, 7]."},{term:"index",meaning:"An item's position number in a list, counting from 0. The first item is index 0."},{term:"print",meaning:"A Python instruction that shows something on the screen, like print(h)."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"n",meaning:"Shorthand for how many items there are. A list of 8 things has n = 8."},{term:"Big-O",meaning:"A way of describing how much more work a job takes as the number of items grows, written like O(1) or O(n)."},{term:"complexity",meaning:"How the work (or storage) a job needs grows with the size of its input, usually given in Big-O."},{term:"O(1)",meaning:"Constant time: the work stays the same however many items there are, like reading the first item of a list."},{term:"O(n)",meaning:"Linear time: the work grows in step with the number of items. Twice the items, twice the work."},{term:"unsorted",meaning:"In no particular order."},{term:"append",meaning:"Add an item to the end of a list. In Python: my_list.append(item). Cheap, because nothing has to move."},{term:"sorted",meaning:"Arranged in order, usually smallest to biggest."},{term:"shift",meaning:"Move every item after a chosen spot one place along, to make room or close a gap. Costs one move per item moved."},{term:"tree",meaning:"A way of arranging items like an upside-down family tree or company chart: one item at the top, each linked to the items below it."},{term:"node",meaning:"One box in a tree, holding a value."},{term:"parent",meaning:"In a tree, the node directly above another node and linked to it. Every node except the root has exactly one parent."},{term:"child",meaning:"In a tree, a node directly below another node and linked to it."},{term:"root",meaning:"The single node at the top of a tree. It has no parent."},{term:"leaf",meaning:"A node with no children, at the bottom of the tree."},{term:"binary tree",meaning:"A tree where every node has at most two children, a left one and a right one."},{term:"level",meaning:"How far down the tree a node sits. The root is level 1, its children level 2, and so on."},{term:"height",meaning:"The number of levels in a tree. A trip from the root to a leaf passes at most this many nodes."},{term:"complete binary tree",meaning:"A binary tree whose levels are all full except perhaps the last, which fills from the left with no gaps."},{term:"log n",meaning:"How many times you can halve n before you reach 1. About 10 for a thousand, 20 for a million, 30 for a billion."},{term:"O(log n)",meaning:"Logarithmic time: work that grows very slowly, by one extra step each time n doubles. About 20 steps for a million items."},{term:"binary heap",meaning:"A complete binary tree that obeys the heap property. Usually just called a heap."},{term:"heap property",meaning:"The heap's one rule: every parent is less than or equal to its children (in a min-heap)."},{term:"min-heap",meaning:"A heap where every parent is less than or equal to its children, so the smallest value is at the root."},{term:"max-heap",meaning:"A heap where every parent is greater than or equal to its children, so the largest value is at the root."},{term:"array",meaning:"A list whose items sit side by side in memory with no gaps, numbered from 0. Python lists work this way."},{term:"//",meaning:"Python's divide-and-drop-the-remainder sign: 5 // 2 is 2."},{term:"pointer",meaning:"A stored note saying where in memory something else lives, used to link nodes. Heaps don't need any."},{term:"push",meaning:"Add an item to a heap: put it at the end of the list, then sift it up."},{term:"sift up",meaning:"Repeatedly swap an item with its parent while it is smaller than that parent, so it rises to its proper spot."},{term:"swap",meaning:"Make two items trade places."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets, like push(h, 1)."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"variable",meaning:"A name that holds a value, like i = 6. You can change the value later."},{term:"len",meaning:"A Python tool that tells you how many items a list holds: len([4, 1, 7]) is 3."},{term:"while loop",meaning:"Code that keeps repeating its indented lines as long as a condition is true, like while i > 0:"},{term:"if",meaning:"A Python word that runs the indented lines below it only when a condition is true."},{term:"else",meaning:"A Python word for 'otherwise': its lines run when the if condition above it was false."},{term:"break",meaning:"A Python word that stops a loop immediately, even if its condition is still true."},{term:"pop",meaning:"Remove the smallest item from a heap and hand it back. (A plain Python list also has a pop, which removes its last item.)"},{term:"sift down",meaning:"Repeatedly swap an item with its smaller child while it is bigger than that child, so it sinks to its proper spot."},{term:"True",meaning:"Python's word for 'yes'. while True: repeats until something inside says break."},{term:"and",meaning:"A Python word joining two conditions; the whole thing is true only if both are true."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"peek",meaning:"Look at the most important item (the root, h[0]) without removing it. O(1)."},{term:"module",meaning:"A bundle of ready-made Python tools that you switch on with import."},{term:"heapq",meaning:"Python's built-in module of heap tools. It works on ordinary lists and gives you a min-heap."},{term:"import",meaning:"The Python word that switches on a module so you can use its tools, like import heapq."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for each item, in order."},{term:"heappush",meaning:"The heapq tool that pushes an item into a heap: heapq.heappush(h, x). O(log n)."},{term:"heappop",meaning:"The heapq tool that removes and returns the smallest item: heapq.heappop(h). O(log n)."},{term:"negate",meaning:"Flip a number's sign, so 9 becomes -9 and -9 becomes 9. Used to turn a min-heap into a max-heap."},{term:"tuple",meaning:'A small, fixed group of values in round brackets, like (3, "Ana"). Tuples are compared item by item, first item first.'},{term:"heapify",meaning:"Rearrange a whole existing list into a heap in one go, working from the bottom up. heapq.heapify(list) does it in O(n)."},{term:"in place",meaning:"Changing the original list directly instead of building a new copy."},{term:"bottom-up",meaning:"Starting from the lowest parents in the tree and working back towards the root."},{term:"O(n log n)",meaning:"Work of about n times log n steps: a bit more than O(n), far less than n times n. About 20 million steps for a million items."},{term:"k",meaning:"The number of winners you want, as in 'the k largest'. Usually much smaller than n."},{term:"top k",meaning:"The k largest (or most important) items out of many."},{term:"stream",meaning:"Data that arrives one item at a time, possibly too much to keep it all."},{term:"evict",meaning:"Throw an item out to make room for a better one."},{term:"elif",meaning:"Python's 'else, if': a condition checked only when the if above it was false."},{term:"heapreplace",meaning:"The heapq tool that pops the smallest item and pushes a new one in a single step: heapq.heapreplace(h, x)."},{term:"memory",meaning:"Where a computer keeps information while it is working."},{term:"space",meaning:"How much memory a job needs while it runs, also described in Big-O. A size-k heap uses O(k) space."},{term:"O(n log k)",meaning:"About n times log k steps: the cost of the top-k heap trick, one small heap step for each of n items."},{term:"O(k)",meaning:"Storage (or work) that grows with k, not with n. A heap of k items uses O(k) space."},{term:"heappushpop",meaning:"The heapq tool that pushes a new item and then pops the smallest, in one step."},{term:"merge",meaning:"Combine several sorted lists into one sorted list, keeping everything in order."},{term:"tie-breaker",meaning:"An extra value (like an arrival number) added so two items with equal priority still have a clear order."},{term:"test case",meaning:"A small example input, with the answer you expect, used to check that your solution works."}]};export{e as default};
