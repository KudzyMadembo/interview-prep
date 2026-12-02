const e={id:"queues-deque-and-design",unitId:"stacks-queues",order:3,title:"Deques, monotonic queues and building one structure from another",summary:"Queues power breadth-first search, but interviews test understanding with design twists: build a queue out of two stacks, keep the maximum of a sliding window with a deque, process a tree one level at a time, or explain why an 'amortised O(1)' claim is true. This lesson builds each one by hand with traces. It also explains what collections.deque is good at, what it is bad at, and why.",keyPoints:["collections.deque gives O(1) append, appendleft, pop and popleft, but indexing the middle is O(n) because it is a chain of blocks; use a list when you need random access.","Two-stack queue: enqueue pushes to an inbox; dequeue pops from an outbox, refilling it from the inbox only when the outbox is empty.","Pouring the inbox into the outbox reverses it, and two reversals cancel, so the outbox pops in arrival order.","Each element moves from inbox to outbox once in its life, so n operations cost O(n) total: amortised O(1) each, even though one dequeue can cost O(n).","Sliding window maximum: a deque of indices with decreasing values; pop smaller values from the back before pushing, pop the front when it leaves the window, read the max at the front. O(n).","Level-order BFS: record len(queue) before the inner loop and process exactly that many; anything enqueued meanwhile belongs to the next level.","Circular queue: a fixed list plus head and size, wrapping indices with % capacity.","Say 'amortised' only when you can give the move-once argument."],body:"",resources:[{title:"Python docs: collections.deque",url:"https://docs.python.org/3/library/collections.html#collections.deque",type:"article",free:!0},{title:"Real Python: Python's deque",url:"https://realpython.com/python-deque/",type:"article",free:!0},{title:"GeeksforGeeks: Sliding window maximum",url:"https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/",type:"article",free:!0},{title:"NeetCode roadmap: Stack and Queue problems",url:"https://neetcode.io/roadmap",type:"practice",free:!0}],video:{youtubeId:"DfljaUwZsOk",title:"Sliding Window Maximum - Monotonic Queue - Leetcode 239",channel:"NeetCode"},check:[{q:"Explain the two-stack queue and justify the claim that dequeue is amortised O(1) even though one call can be O(n).",rubric:["Enqueue pushes onto an inbox stack; dequeue pops from an outbox stack, refilling it from the inbox only when it is empty","Reversing the inbox into the outbox restores arrival order because two reversals cancel","Each element moves from inbox to outbox exactly once in its lifetime","So n operations cost O(n) total, which is amortised O(1) per operation"]},{q:"For sliding window maximum, explain what invariant the deque maintains and why the front is always the window maximum.",rubric:["The deque holds indices whose values are decreasing from front to back","Before pushing a new index, pop from the back any index whose value is smaller, because it can never be the maximum while the new element is in the window","Pop from the front when that index has left the window","The front is therefore the largest in-window value, and each index enters and leaves once so the whole thing is O(n)"]},{q:"Why is collections.deque the right structure for BFS but the wrong one if you need to read the element in the middle? Describe how level-order BFS processes one level at a time.",rubric:["deque gives O(1) at both ends but indexing the middle is O(n) because it is a linked list of blocks","If random access is needed, a list or array is the right choice","In level-order BFS record len(queue) before the inner loop and process exactly that many nodes","Nodes enqueued during the inner loop belong to the next level"]}],bites:[{emoji:"📮",title:"The post office with two trays",body:`Picture a busy post office with two trays. 📬

- Letters **arriving** go into an "in" tray, piled on top of each other.
- When the clerk needs to send letters out and the "out" tray is **empty**, they lift the whole "in" pile, **flip it over**, and drop it into the "out" tray.

Now the **oldest** letter, which was at the bottom of the "in" pile, is on top of the "out" pile, so it goes first. Fair! Flipping a big pile is slow, but **each letter is only ever flipped once**, so on average the clerk is quick. ⚡

That picture is one of the classic **interview** design questions (an interview here means a session where an engineer asks you to solve programming problems out loud): **build a queue (first in, first out) out of two stacks (last in, first out)**.

It belongs to a group of questions that test whether you *really* understand queues, rather than just using a ready-made tool:

- 🔄 a queue built from **two stacks**,
- 🪟 keeping the **maximum** of a sliding window using a double-ended queue,
- 🌳 visiting a tree **one level at a time**,
- ⭕ a **circular queue** inside a fixed-size list,
- 🧾 and explaining what **amortised O(1)** means, and when you're allowed to claim it.

**By the end** you'll be able to build and trace each one, justify how fast it is, and explain what Python's deque is good at and where it's slow. 🚀`,words:["interview"],quiz:{q:"Why is the clerk quick on average, even though flipping a big pile is slow?",options:["Because piles are always small","Because each letter is flipped only once in its whole life","Because the out tray is never used"],answer:1,why:"A big flip is occasional, and no letter is ever flipped twice. Spread over all the letters, the flipping cost per letter is tiny. That's the amortised idea."}},{emoji:"🚶",title:"Queues and stacks: a quick refresher",explain:{what:"A queue removes the oldest item first (FIFO); a stack removes the newest first (LIFO). A Python list works well as a stack but badly as a queue.",how:"Queue: enqueue at the back, dequeue from the front. Stack: push and pop at the top. A list's append and pop() touch only its end, so they're cheap.",why:"Every design in this lesson is built from these two behaviours, and knowing why a list is a bad queue explains why we need better tools."},body:`**Code** is instructions written in a **programming language**; we use **Python**, which reads almost like English. A **list** is an ordered row of items in square brackets; each item has an **index**, its position number counting from 0.

Two ways of holding waiting items:

| | Queue 🚶🚶🚶 | Stack 🥞 |
|---|---|---|
| everyday version | a line at a shop | a pile of plates |
| add at | the **back** (**enqueue**) | the **top** (**push**) |
| remove from | the **front** (**dequeue**) | the **top** (**pop**) |
| who leaves first | the oldest: **FIFO**, first in, first out | the newest: **LIFO**, last in, first out |

In Python, a list is a perfect stack:

\`\`\`python
plates = []
plates.append("red")    # push
plates.append("blue")   # push
print(plates.pop())     # pop: shows blue
print(plates)           # shows: ['red']
\`\`\`

- \`plates = []\` stores an empty list in a **variable** (a name that holds a value).
- \`append\` adds to the end of the list (the top); \`pop()\` removes and returns the last item.
- \`print\` shows something on the screen; text after \`#\` is a **comment**, a note for humans.

Both are cheap because they only touch the end of the list. But a list is a **bad** queue: removing from the front (\`pop(0)\`) makes every other item shift one slot left. With a million items, that's a million moves per removal. 🐌

So how do we build a fast queue? Python has a ready-made one, and interviews also ask you to build them yourself. Let's do both.`,words:["code","programming language","Python","list","index","queue","stack","back","enqueue","front","dequeue","top","push","pop","FIFO","LIFO","variable","append","print","comment"],quiz:{q:"Enqueue 1, 2, 3 into a queue and push 1, 2, 3 onto a stack. What comes out first from each?",options:["Queue 1, stack 3","Queue 3, stack 1","Both 1"],answer:0,why:"A queue is FIFO, so the oldest (1) leaves first. A stack is LIFO, so the newest (3) leaves first."}},{emoji:"📈",title:"Big-O, and what 'amortised' means",explain:{what:"Amortised cost is the average cost per operation over a long run: total cost divided by the number of operations.",how:"Add up the cost of n operations and divide by n. If the total is O(n), each operation is amortised O(1), even if a few single operations are expensive.",why:"Several designs here have rare expensive steps. 'Amortised O(1)' is the honest description, but only if you can show the total stays O(n)."},body:`Programmers measure speed by asking: **when the number of items grows, how does the work grow?** That's written in **Big-O**, with **n** meaning *"how many items"*:

- **O(1)**: a fixed number of steps, however many items.
- **O(n)**: steps grow in step with n.
- **O(n²)**: about n × n steps. Double the items, four times the work.

Now a subtler idea that this whole lesson relies on. **Amortised cost** is the **average cost per operation over a long sequence of operations**.

Example: 1,000 operations cost 3,000 steps **in total**. The amortised cost is 3,000 ÷ 1,000 = **3 steps each**, even if *one* of those operations alone cost 900. 😮

\`\`\`text
operation:   1  2  3  4 ... 500 ...  1000
cost:        2  2  2  2     900       2
total ≈ 3,000 steps  →  amortised: 3 steps each
\`\`\`

Everyday version: a gym membership. ✨ One big payment a year, then nothing each visit. Per visit, it's cheap, even though one day was expensive.

**When can you claim amortised O(1)?** Only when you can show that the **total** cost of n operations is O(n), so the average per operation is a fixed number. Usually that means arguing that **each item can only be involved in the expensive work a fixed number of times**. We'll do exactly that for the two-stack queue.

⚠️ Amortised O(1) is **not** the same as "every operation is O(1)". One single call can still be slow. Always say *"amortised"* out loud, and be ready with the argument.`,words:["Big-O","n","O(1)","O(n)","O(n²)","amortised cost"],quiz:{q:"100 operations: 99 cost 1 step each and one costs 101 steps. What's the amortised cost per operation?",options:["101 steps","1 step","2 steps"],answer:2,why:"Total = 99 + 101 = 200 steps; 200 ÷ 100 = 2 steps each. The expensive one is shared out across all of them."}},{emoji:"🃏",title:"deque: fast at both ends",explain:{what:"collections.deque is a double-ended queue: append, appendleft, pop and popleft are all O(1).",how:"It's a chain of fixed-size blocks linked to their neighbours, so changes at either end only touch the end block and nothing shifts.",why:"Queues (and BFS) only ever touch the two ends, so deque gives them O(1) operations where a list's pop(0) would be O(n)."},body:"Python's ready-made queue is the **deque** (said *\"deck\"*), short for **double-ended queue**: you can add and remove at **both** ends quickly. It lives in the **collections** **module**, a bundle of extra tools that comes with Python.\n\n**How is it built?** A list is one solid row of slots. A deque is a **chain of fixed-size blocks**: each block holds a few dozen items and records where the next and previous blocks are. A chain of pieces that each know their neighbours is called a **linked list**. 🔗\n\n```text\n[blk: 1 2 3 ...] ⇄ [blk: ... 40 41 ...] ⇄ [blk: ... 98 99]\n ↑ left end                                        right end ↑\n```\n\nAdding or removing at either end only touches the **end block**. Nothing shifts. So these four are all **O(1)**:\n\n```python\nfrom collections import deque\n\nd = deque([2, 3])\nd.appendleft(1)\nd.append(4)\nprint(d)                      # shows: deque([1, 2, 3, 4])\nprint(d.popleft(), d.pop(), d)   # shows: 1 4 deque([2, 3])\n```\n\n- `from collections import deque`: **import** brings a tool in from a module.\n- `deque([2, 3])` makes a deque holding 2 and 3.\n- `appendleft(1)` adds at the **front**; `append(4)` adds at the **back**.\n- `popleft()` removes and returns the front; `pop()` removes and returns the back.\n\nThat's exactly what a queue needs: `append` to enqueue, `popleft` to dequeue, both O(1). This is why deque is the right structure for **BFS** (breadth-first search: exploring nearest things first, one level at a time), which only ever touches the two ends. 🎯",words:["deque","collections","module","linked list","import","appendleft","popleft","BFS"],quiz:{q:"After `d = deque([5])`, `d.appendleft(4)`, `d.append(6)`, what does `d.popleft()` return?",options:["5","6","4"],answer:2,why:"appendleft put 4 at the front, so the deque is [4, 5, 6]. popleft removes the front: 4."}},{emoji:"🎯",title:"deque's weakness: the middle",explain:{what:"The deque's weakness: reading a position in the middle is O(n), because it must hop along its chain of blocks. A list does it in O(1).",how:"d[i] walks from one end, block by block, until it reaches position i. A list calculates slot i's location directly.",why:"Choosing by access pattern avoids hidden slowness: deque for work at the ends (queues, BFS), list for jumping to arbitrary positions (binary search, k-th item)."},body:`The deque's design has a price: **random access**, meaning jumping straight to any position, like \`items[500]\`.

- A **list** stores items in one solid row, so Python can calculate exactly where slot 500 is and jump there: **O(1)**.
- A **deque** is a chain of blocks. To read \`d[i]\` near the middle, Python must **hop from block to block** starting at one end. **Indexing near the middle is O(n).** 🐢

Like finding page 500 of a book: in a bound book you flip straight there, but if the pages were a stack of separate booklets, each saying only where the next booklet is, you'd have to follow them one by one.

| | list | deque |
|---|---|---|
| add/remove at the back | O(1) | O(1) |
| add/remove at the front | **O(n)** (everything shifts) | O(1) |
| read the middle, \`x[i]\` | **O(1)** | **O(n)** (hop along blocks) |

**So choose by what your code does most:**
- Touch only the **ends** (queues, BFS)? → **deque**.
- Read **arbitrary positions** again and again? → **list**.

Examples of "arbitrary positions": **binary search** (finding a value in a sorted list by repeatedly jumping to the middle and discarding half), or *"give me the k-th item"*. Run those on a deque and every jump costs O(n), which ruins them.

> **If you need random access, use a list.** If you need both ends, use a deque.`,words:["random access","binary search"],quiz:{q:"Your code repeatedly reads `items[k]` for many different k. Which structure?",options:["deque, because it's fast","list, because random access is O(1)","Either, they're the same"],answer:1,why:"A list jumps straight to any index. A deque must hop along its blocks to reach the middle, O(n) each time."}},{emoji:"🔄",title:"Design 1: a queue from two stacks",explain:{what:"A FIFO queue built from two stacks: enqueue pushes to an inbox; dequeue pops from an outbox, refilling it from the inbox only when it's empty.",how:"Pouring the inbox into the outbox reverses it. The inbox had newest on top; after pouring, oldest is on top. Two reversals cancel, restoring arrival order.",why:"It shows you understand both structures deeply, and the 'only pour when empty' rule is what keeps both the FIFO order and the speed."},body:`**The challenge:** support enqueue and dequeue in FIFO order using **only stacks** (push and pop at the top).

**The key trick: pouring one stack into another reverses its order.** 🔃

\`\`\`text
inbox (top on the right):  [1, 2, 3]       3 on top: newest first
pour: pop 3 → push 3, pop 2 → push 2, pop 1 → push 1
outbox (top on the right): [3, 2, 1]       1 on top: OLDEST first ✅
\`\`\`

Why does that work? Think of it as two flips:
1. The **inbox** already reversed arrival order once: the newest is on top.
2. **Pouring** reverses it again.

**Two reversals cancel**, like turning a pancake over twice: it's back the right way up. 🥞 So the outbox pops in **arrival order**.

The design:
- **enqueue**: push onto the inbox.
- **dequeue**: pop from the outbox. If the outbox is **empty**, first pour the whole inbox into it.

**The rule that makes it work: only pour when the outbox is empty.** Why? Suppose the outbox still holds [3, 2] (2 on top, waiting to leave) and 4 has just arrived in the inbox. If you poured now, 4 would land **on top** of 2 and leave before it, but 4 arrived **later**. FIFO broken! ❌

\`\`\`text
WRONG: pour while outbox not empty
  outbox [3, 2] + pour 4 → [3, 2, 4]   4 leaves before 2 ✗
RIGHT: wait until the outbox is empty
  outbox [3, 2] → 2 leaves, 3 leaves → now pour 4 ✓
\`\`\`

Exactly like the post office: the clerk only flips the "in" pile when the "out" tray is empty.`,words:["inbox","outbox","reverse"],quiz:{q:"Why must you only pour when the outbox is empty?",options:["Otherwise newer items land on top of older ones in the outbox and leave first, breaking FIFO","To save memory","Because pouring is not allowed twice"],answer:0,why:"Items in the outbox are the oldest and must leave first. Pouring newer items on top of them would let the newer ones jump the queue."}},{emoji:"🐍",title:"The two-stack queue in code",explain:{what:"Python code for the two-stack queue: a class with an inbox and an outbox list, an enqueue method and a dequeue method.",how:"enqueue appends to the inbox. dequeue, if the outbox is empty, pours the inbox into it with a while loop, then pops the outbox's top.",why:"The single 'if not self.outbox' check is the whole 'only pour when empty' rule, which keeps FIFO order and the amortised speed."},body:'```python\nclass TwoStackQueue:\n    def __init__(self):\n        self.inbox = []\n        self.outbox = []\n\n    def enqueue(self, x):\n        self.inbox.append(x)\n\n    def dequeue(self):\n        if not self.outbox:\n            while self.inbox:\n                self.outbox.append(self.inbox.pop())\n        return self.outbox.pop()\n\nq = TwoStackQueue()\nfor x in [1, 2, 3]:\n    q.enqueue(x)\nprint(q.dequeue())                           # shows: 1\nq.enqueue(4)\nprint(q.dequeue(), q.dequeue(), q.dequeue())   # shows: 2 3 4\n```\n\nNew words first:\n- A **class** is a blueprint that bundles data with the functions that use it. `TwoStackQueue()` builds one queue from the blueprint.\n- A **function** is a named, reusable recipe; `def` starts one. A function that belongs to a class is called a **method**, used with a dot: `q.enqueue(1)`.\n- `__init__` is the special method that runs when a new queue is built. `self` means *"this particular queue"*, so `self.inbox` and `self.outbox` are its two lists, used as stacks.\n\nLine by line:\n- `enqueue` just pushes onto the inbox. **O(1).**\n- `dequeue` checks `if not self.outbox:`. `if` runs the indented lines only when its test is true, and `not` flips true and false, so this means *"if the outbox is empty"*.\n- Only then, `while self.inbox:` is a **while loop** (a **loop** is code that repeats instructions): it repeats as long as the inbox has items, popping each one and pushing it onto the outbox. That\'s the pour.\n- `return self.outbox.pop()` hands back the top of the outbox: the oldest item still in the queue. (On a completely empty queue this would stop with an error; a real version would check first.)\n- `for x in [1, 2, 3]:` is a **for loop**: it runs `q.enqueue(x)` once for each number.\n\nOutput: 1, 2, 3, 4. Arrival order, exactly as a queue should behave. ✅',words:["class","function","def","method","__init__","self","if","not","loop","while loop","return","for loop"],quiz:{q:"In `dequeue`, what does `if not self.outbox:` check?",options:["Whether the outbox is empty, the only time pouring is allowed","Whether the inbox is empty","Whether the queue is full"],answer:0,why:"An empty list counts as false, and not flips it to true. So the pour happens only when the outbox has nothing left to give."}},{emoji:"🧭",title:"Trace: the two-stack queue",explain:{what:"A step-by-step trace of the two-stack queue, showing when pouring happens and that items leave in arrival order.",how:"Track the inbox and outbox after each call. A dequeue pours only when the outbox is empty; otherwise it simply pops the outbox's top.",why:"The trace shows the rule in action (4 waits in the inbox) and that each item moves only once, which is the key to the amortised O(1) proof."},body:`Top of each stack on the right. Watch every move:

\`\`\`text
enqueue 1      inbox [1]          outbox []
enqueue 2      inbox [1, 2]       outbox []
enqueue 3      inbox [1, 2, 3]    outbox []
dequeue        outbox empty, pour: pop 3, push 3; pop 2, push 2; pop 1, push 1
               inbox []           outbox [3, 2, 1]
               pop outbox -> 1    outbox [3, 2]
enqueue 4      inbox [4]          outbox [3, 2]
dequeue        outbox not empty, no pour; pop -> 2      outbox [3]
dequeue        pop -> 3           outbox []
dequeue        outbox empty, pour: inbox [] outbox [4]; pop -> 4
\`\`\`

Output order: **1, 2, 3, 4**. ✅

Key moments:
- The **first dequeue** was the expensive one: it poured three items.
- **4 was not poured on top of 3 and 2.** It waited patiently in the inbox until the outbox was empty, which is exactly the rule.
- The next two dequeues were cheap: just a pop each.

**Count the moves per item:** every item was pushed to the inbox once, poured once (popped from the inbox, pushed to the outbox) and popped from the outbox once. Nobody moved twice. Hold onto that observation: it's the whole proof of the speed, coming next. 🔑

Another to try: enqueue a, enqueue b, dequeue (pour → outbox [b, a], returns **a**), enqueue c, enqueue d (inbox [c, d], outbox [b]), dequeue (no pour, returns **b**), dequeue (outbox empty → pour → outbox [d, c], returns **c**). Arrival order again: a, b, c.`,words:[],quiz:{q:"Enqueue x, enqueue y, dequeue, enqueue z. What's in the inbox and outbox now?",options:["inbox [], outbox [z, y]","inbox [y, z], outbox []","inbox [z], outbox [y]"],answer:2,why:"The dequeue poured [x, y] into the outbox as [y, x] and returned x, leaving outbox [y]. Then z goes into the inbox, which isn't poured yet because the outbox isn't empty."}},{emoji:"⚖️",title:"Why dequeue is amortised O(1)",explain:{what:"The proof that the two-stack queue's dequeue is amortised O(1), even though a single dequeue can be O(n).",how:"Each item is pushed to the inbox once, poured once and popped from the outbox once: at most 4 steps per item. So n operations cost at most about 4 × n steps in total.",why:"Interviewers want the move-once argument, not just the claim. It also explains why pouring back and forth would ruin the speed (O(n²))."},body:`A single dequeue **can** be expensive. If a million items are waiting in the inbox, the next dequeue moves all of them: **O(n)** for that one call. That's its **worst case**: the slowest a single operation can be. So why do people say O(1)?

**Follow one item through its whole life.** It is:
1. pushed onto the inbox **once**,
2. popped from the inbox **once** (during a pour),
3. pushed onto the outbox **once** (same pour),
4. popped from the outbox **once** (when it's dequeued).

Because we **only pour when the outbox is empty**, an item never moves back. That's **at most 4 steps per item, ever**. 🎟️

So any sequence of n enqueues and dequeues costs at most about **4 × n steps in total**. Total O(n), divided by n operations = **amortised O(1) per operation**. The expensive pour is *"paid for"* by all the cheap enqueues that put those items in the inbox.

| n items through the queue | total steps, at most 4 × n | average per item |
|---|---|---|
| 1,000 | 4,000 | 4 |
| 1 million | 4 million | 4 |

**Compare a broken version** that pours everything **back** into the inbox after each dequeue. Then every dequeue moves every item still waiting: n operations cost about n × n ÷ 2 moves: **O(n²)**. 💥 At a million items, about 500 billion moves.

> The "only when empty" rule is what makes it fast. Say **"amortised O(1)"**, never just "O(1)", and give the move-once argument.`,words:["worst case"],quiz:{q:"What's the worst case for a SINGLE dequeue in the two-stack queue?",options:["Always O(1)","O(n), when the outbox is empty and the inbox is full","O(n²)"],answer:1,why:"One unlucky dequeue pours everything. That's why we say AMORTISED O(1): it's the average over many operations that's constant, not every single call."}},{emoji:"🪟",title:"Design 2: the sliding window maximum",explain:{what:"The sliding window maximum problem: report the largest value in every window of k consecutive items.",how:"The naive way computes max over each window separately, about n × k steps. A running maximum fails because when the maximum leaves, you don't know the next one.",why:"With a million items and k = 1,000, the naive way takes a billion steps, which motivates a smarter structure that remembers the runners-up."},body:`**Problem:** given a list \`nums\` and a window size **k**, return the **maximum** (largest value) of every **window** of k **consecutive** items (items next to each other, in a row).

For \`[4, 2, 12, 3, 8, 1, 5]\` with k = 3:

\`\`\`text
[4, 2, 12] 3  8  1  5    max 12
 4 [2, 12, 3] 8  1  5    max 12
 4  2 [12, 3, 8] 1  5    max 12
 4  2  12 [3, 8, 1] 5    max 8
 4  2  12  3 [8, 1, 5]   max 8
\`\`\`

Answer: **[12, 12, 12, 8, 8]**. A window like this that moves one step at a time is called a **sliding window**. 🪟

**The naive way:** recompute \`max\` for each window. That's k steps per window, about n × k in total.

| n | k | naive, about n × k |
|---|---|---|
| 1,000 | 100 | 100,000 |
| 1 million | 1,000 | 1 billion 😬 |

**Why not keep a running maximum, like a running sum?** For a sum, when an item leaves you just subtract it. But when the **maximum** leaves the window, you have no idea what the new maximum is. Look at the 4th window: the 12 slides out, and you'd have to search the remaining items to discover the answer is 8. 🤷

What we need is a way to remember *"who would be the maximum if the current champion left?"*, and *"who after that?"*, without searching. That's exactly what a cleverly-maintained deque gives us. Next bite. 🏆`,words:["maximum","k","window","consecutive","sliding window"],quiz:{q:"Why can't you keep a simple running maximum as the window slides?",options:["Because maximums are always at the front","Because when the current maximum leaves the window, you don't know what the new maximum is without searching","Because Python has no max tool"],answer:1,why:"A sum can subtract a leaving item, but a maximum can't 'un-max'. You need a record of the next-best candidates, which the deque provides."}},{emoji:"📉",title:"The monotonic deque idea",explain:{what:"The deque holds indexes with values decreasing from front to back; the front is always the window's maximum.",how:"For each new index: pop smaller values from the back, push the new index, pop the front if it has left the window, then read nums[front] once the window is full.",why:"A smaller, older value behind a newcomer can never be the maximum again, so dropping it is safe. With only in-window, decreasing values left, the front must be the maximum."},body:`Keep a deque of **indexes** whose values are **decreasing from front to back** (ties allowed). The **front** is always the index of the current window's maximum. Something we make sure stays true at every step like this is called an **invariant**; this deque is **monotonic** (its values only ever go one direction: down).

When a new index i arrives, four steps:

1. **Clean the back.** Pop from the back every index whose value is **smaller** than \`nums[i]\`. 🧹
2. **Push i** at the back. The deque is still decreasing.
3. **Clean the front.** If the front index has slid out of the window (it's \`i - k\` or smaller), pop it from the front.
4. **Read the answer.** Once the first full window is reached (i ≥ k − 1), \`nums[front]\` is the window's maximum.

**Why is throwing away smaller values in step 1 safe?** Suppose an older value 3 sits in the deque and a new 8 arrives. The 8 is **larger** *and* arrived **later**, so it will stay in the window **at least as long** as the 3. While the 8 is in the window, the 3 can **never** be the maximum. So the 3 is useless forever. 🗑️ It's like a job applicant who is both less qualified and retiring sooner than a newcomer: they'll never get the top job.

**Why is the front the maximum?**
- Every index in the deque is **inside the window** (step 3 removes the one that left).
- Values **decrease from front to back** (step 1 keeps it so).
- So the front holds the **largest in-window value**.
- And nothing thrown away could have been the maximum, by the argument above. ✅

\`\`\`text
deque (front → back), values: [12, 8, 1]
new value 5 arrives → pop 1 (smaller) → stop at 8 → push 5 → [12, 8, 5]
\`\`\``,words:["invariant","monotonic"],quiz:{q:"The deque's values (front to back) are [9, 6, 4]. A 7 arrives. What does the deque hold after step 2?",options:["[9, 7]","[9, 6, 4, 7]","[7]"],answer:0,why:"Step 1 pops 4 and 6 (both smaller than 7) and stops at 9. Step 2 pushes 7: [9, 7], still decreasing."}},{emoji:"🐍",title:"Sliding window maximum: the code",explain:{what:"Python code for the sliding window maximum, using a deque of indexes as a monotonic structure.",how:"Each round: a while loop pops smaller values from the back, the new index is appended, an if pops the front when it's out of the window, and from i = k − 1 onwards the front's value is recorded.",why:"Storing indexes lets step 3 detect expired items, and the four short steps keep the invariant so the front is always the answer."},body:"```python\nfrom collections import deque\n\ndef max_sliding_window(nums, k):\n    dq = deque()\n    result = []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] < x:\n            dq.pop()\n        dq.append(i)\n        if dq[0] <= i - k:\n            dq.popleft()\n        if i >= k - 1:\n            result.append(nums[dq[0]])\n    return result\n\nprint(max_sliding_window([4, 2, 12, 3, 8, 1, 5], 3))   # shows: [12, 12, 12, 8, 8]\n```\n\nLine by line:\n- `dq` holds **indexes**. `dq[-1]` is the back, `dq[0]` the front.\n- `for i, x in enumerate(nums):` visits each item; **enumerate** hands over its index `i` and value `x` together.\n- `while dq and nums[dq[-1]] < x: dq.pop()` is **step 1**. `and` means both must be true: the deque isn't empty, and the back's value is smaller (`<`) than the newcomer.\n- `dq.append(i)` is **step 2**.\n- `if dq[0] <= i - k: dq.popleft()` is **step 3** (`<=` means \"is at most\"). The window ending at i covers indexes `i - k + 1` to `i`, so index `i - k` or anything smaller has left. Only **one** index leaves per step, so a single `if` is enough.\n- `if i >= k - 1:` (`>=` means \"is at least\") waits until the first window is complete, then records the front's value.\n- `return result` hands back the list of maximums.\n\n**Why store indexes, not values?** Step 3 needs to know **when** the front entered, to tell whether it has left the window. A value alone can't tell you its position. 📍",words:["enumerate","and","<","<=",">="],quiz:{q:"Why is step 3 (removing an expired front) an `if` rather than a `while`?",options:["Because if is faster than while","Because the front never expires","Because the window moves one step at a time, so at most one index leaves per step"],answer:2,why:"Each step, exactly one old position (i − k) drops out of the window, so at most one index needs removing from the front."}},{emoji:"🧭",title:"Trace: the sliding maximum by hand",explain:{what:"A full trace of max_sliding_window on [4, 2, 12, 3, 8, 1, 5] with k = 3, row by row.",how:"Each row: pop smaller values from the back, push the new index, pop the front if its index is at most i − 3, and record the front's value once the window is full.",why:"It shows the invariant holding in every row and the deque handing over the runner-up (8) the moment the maximum (12) expires, without any search."},body:`\`max_sliding_window([4, 2, 12, 3, 8, 1, 5], 3)\`. Deque entries are written \`index(value)\`, front on the left.

| i (x) | pop from back | after push | front expired? (front ≤ i − 3) | deque | output |
|---|---|---|---|---|---|
| 0 (4) | none | [0(4)] | 0 ≤ −3? no | [0(4)] | (window not full) |
| 1 (2) | 4 is not < 2 | [0(4), 1(2)] | 0 ≤ −2? no | [0(4), 1(2)] | (window not full) |
| 2 (12) | pop 1(2), pop 0(4) | [2(12)] | 2 ≤ −1? no | [2(12)] | **12** |
| 3 (3) | none | [2(12), 3(3)] | 2 ≤ 0? no | [2(12), 3(3)] | **12** |
| 4 (8) | pop 3(3) | [2(12), 4(8)] | 2 ≤ 1? no | [2(12), 4(8)] | **12** |
| 5 (1) | none | [2(12), 4(8), 5(1)] | 2 ≤ 2? **yes, popleft** | [4(8), 5(1)] | **8** |
| 6 (5) | pop 5(1) | [4(8), 6(5)] | 4 ≤ 3? no | [4(8), 6(5)] | **8** |

Result: **[12, 12, 12, 8, 8]**. 🎉

The magic moment is **i = 5**. The 12 at index 2 slid out of the window (which is now indexes 3 to 5), and the front correctly became **8**, with no searching. The deque had already remembered the runner-up. 🥈

Also notice at i = 2: the 12 arrived and swept away both 4 and 2. They could never be the maximum again while 12 was around.

And in **every row**, the values in the deque decrease from front to back. The invariant held throughout. ✅`,words:[],quiz:{q:"Run `max_sliding_window([1, 3, 1, 2, 0, 5], 3)`. What's the result?",options:["[3, 3, 3, 5]","[1, 3, 2, 5]","[3, 3, 2, 5]"],answer:2,why:"Windows: [1,3,1] → 3, [3,1,2] → 3, [1,2,0] → 2 (index 1's 3 expires at i = 4), [2,0,5] → 5. The deque handles the expiry automatically."}},{emoji:"⏱️",title:"Why the sliding maximum is O(n)",explain:{what:"The proof that the sliding window maximum is O(n) whatever k is: each index is added once and removed at most once.",how:"Count operations per index: one append, and at most one removal (from the back if beaten, from the front if expired). That's at most 2 × n operations of O(1) each.",why:"It turns a billion-step naive solution into about 2 million steps, and the same counting argument justifies many 'nested loop but O(n)' solutions."},body:`There's a while loop inside a for loop again. Is it O(n × k)? O(n²)? No. Count **deque operations per index**, not loops:

- Each index is **appended exactly once** (step 2).
- Each index is **removed at most once**: either from the **back** (step 1, beaten by a bigger newcomer) **or** from the **front** (step 3, expired). Once removed, it's gone for good.

So the total number of deque operations over the whole run is at most **2 × n**. Each is O(1). The whole thing is **O(n)**, **regardless of k**. 🎉

| n | k | naive, about n × k | monotonic deque, at most 2 × n |
|---|---|---|---|
| 1,000 | 100 | 100,000 | 2,000 |
| 1 million | 1,000 | 1 billion | 2 million 🤯 |

Same amortised style of argument as the two-stack queue: **each item is involved in the expensive work only a fixed number of times**. One step might pop several items from the back (like 12 sweeping away 4 and 2), but those items can never be popped again.

**Variations:**
- **Sliding window minimum?** Keep values **increasing** from front to back instead (pop **larger** values from the back).
- **Extra memory:** the deque holds at most k indexes (all must be in the window), so O(k).

**Ties:** the code pops only strictly smaller values (\`<\`), so equal values are kept. That's fine: the older equal value sits nearer the front and simply expires first. Using \`<=\` also works. Just be consistent. ⚖️`,words:[],quiz:{q:"How do you adapt the code for sliding window MINIMUM?",options:["Pop from the front instead","Keep values increasing from front to back, popping larger values from the back","Store values instead of indexes"],answer:1,why:"Flip the comparison: a larger, older value behind a smaller newcomer can never be the minimum, so pop it. The front is then the minimum."}},{emoji:"🌳",title:"Trees and breadth-first search",explain:{what:"A tree is nodes connected parent-to-children from a single root; BFS visits it nearest-first, level by level, using a FIFO queue.",how:"Start with the root in a deque. Repeatedly popleft a node and append its children to the back. Children wait behind the rest of the current level.",why:"FIFO order guarantees whole levels come out in order, and BFS only touches the ends of the queue, which is exactly what deque does in O(1)."},body:`A **tree** is a structure of **nodes** (items) where each node can have **children** below it, starting from one top node called the **root**. Like a family tree drawn upside down, or a company's organisation chart. 🌳

A node's **level** is how many steps it is below the root: the root is level 0, its children level 1, their children level 2.

\`\`\`text
            A            level 0  (root)
          /   \\
         B     C         level 1
        / \\     \\
       D   E     F       level 2
\`\`\`

In Python we can store this tree as a **dictionary** (labelled values in curly brackets) from each node to the list of its children:

\`\`\`python
tree = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"], "D": [], "E": [], "F": []}
print(tree["B"])   # shows: ['D', 'E']
\`\`\`

**BFS (breadth-first search)** visits nodes **nearest-first**, one level at a time, using a FIFO queue:
1. Put the root in the queue.
2. Repeatedly take a node from the **front**, and add its children to the **back**.

Because children join **behind everything already waiting**, all nodes of one level come out before any node of the next level: A, then B, C, then D, E, F. Like ripples spreading outwards from a stone dropped in a pond. 🌊

This is why deque is the right structure for BFS: it **only ever touches the two ends** (popleft at the front, append at the back), both O(1). It never needs the middle, so the deque's one weakness doesn't matter.`,words:["tree","node","children","root","level","dictionary"],quiz:{q:"In the tree above, in what order does BFS visit the nodes?",options:["A, B, C, D, E, F","A, B, D, E, C, F","D, E, F, B, C, A"],answer:0,why:"BFS goes level by level: A (level 0), then B and C (level 1), then D, E, F (level 2). Going deep down B first would be depth-first, not breadth-first."}},{emoji:"📏",title:"Level by level: freeze the count",explain:{what:"Level-order BFS: record len(queue) at the start of each level and handle exactly that many nodes, so each round is one level.",how:"At the start of a round the queue holds exactly one level. Freeze its size, pop exactly that many nodes, and enqueue their children, which wait for the next round.",why:"Without the frozen count, children added during the round would be handled in the same round and the levels would blur together."},body:`Many questions want nodes **grouped by level**: *"return each level as a separate list"*, or *"find the rightmost node of each level"*. Plain BFS mixes levels together in one stream. How do you know where one level ends and the next begins?

**The trick: at the start of each level, record \`len(queue)\`.** (\`len\` counts the items.)

Why does that work? At that exact moment, the queue holds **exactly the current level** and nothing else. So:
1. Save \`level_size = len(queue)\`. 📸 (A snapshot, frozen.)
2. Handle **exactly** that many nodes in an inner loop.
3. The children you enqueue **during** that inner loop belong to the **next** level. They wait behind, untouched, until the next round.

\`\`\`text
queue [A]          level_size = 1 → handle A, enqueue B, C
queue [B, C]       level_size = 2 → handle B (enqueue D, E), handle C (enqueue F)
queue [D, E, F]    level_size = 3 → handle D, E, F
\`\`\`

During the second round, D and E joined the queue **behind C**. But because level_size was frozen at 2, the inner loop stopped right after C. D, E and F waited for their own round. ✅

**What goes wrong without freezing?** If the inner loop kept going "while the queue isn't empty", it would happily continue into D, E, F in the same round, and the levels would **blur together** into one list. ❌

It's like a teacher counting the children on the bus *before* setting off. Kids who join at the next stop belong to the next trip, not this one. 🚌`,words:["level_size"],quiz:{q:"At the start of a round the queue is [P, Q, R]. During the round, 5 children are enqueued. How many nodes does this round handle?",options:["3","8","5"],answer:0,why:"level_size is frozen at 3 before anything is added. The 5 children belong to the next level and wait for the next round."}},{emoji:"🐍",title:"Level-order BFS: the code",explain:{what:"Python code for level-order BFS, returning one list of nodes per level.",how:"An outer while loop handles one level per pass: it freezes level_size, then a for loop pops exactly that many nodes, records them and enqueues their children.",why:"Freezing the count separates the levels cleanly, and deque keeps every enqueue and dequeue O(1), so the whole traversal is O(n)."},body:`\`\`\`python
from collections import deque

def levels(root, children):
    result = []
    queue = deque([root])
    while queue:
        level_size = len(queue)
        level = []
        for _ in range(level_size):
            node = queue.popleft()
            level.append(node)
            for child in children[node]:
                queue.append(child)
        result.append(level)
    return result

tree = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"], "D": [], "E": [], "F": []}
print(levels("A", tree))   # shows: [['A'], ['B', 'C'], ['D', 'E', 'F']]
\`\`\`

Line by line:
- \`queue = deque([root])\` starts with just the root.
- \`while queue:\` keeps going while there are nodes waiting. **Each pass of this outer loop handles one level.**
- \`level_size = len(queue)\` freezes the count **before** anything new is added.
- \`for _ in range(level_size):\` runs exactly level_size times. \`range(3)\` produces 0, 1, 2. The **underscore** \`_\` is a name meaning *"I don't need this counter"*.
- \`node = queue.popleft()\` takes the next node of this level from the front, and \`level.append(node)\` records it.
- \`for child in children[node]: queue.append(child)\` adds its children to the **back**, for the next level.
- \`result.append(level)\` saves the finished level.

**A subtle question:** is \`for _ in range(len(queue)):\` (without a named variable) the same as freezing level_size first? **Yes!** In Python, \`range(len(queue))\` is worked out **once**, when the for loop starts, so it captures the size before any children are added. It would be wrong only with a loop that re-checks the length each time, like \`while i < len(queue)\`. Using the named \`level_size\` just makes the intent obvious to the interviewer. 👀

Cost: every node is enqueued once and dequeued once: **O(n)**.`,words:["range","_"],quiz:{q:"A teammate writes `for _ in range(len(queue)):` instead of saving level_size first. Does it still separate levels correctly?",options:["No, the length changes as children are added","Only for trees with two levels","Yes, because range(len(queue)) is worked out once when the loop starts"],answer:2,why:"Python evaluates range(len(queue)) once, before the loop body runs, so it captures the level's size. It's the same as freezing it; the named variable is just clearer."}},{emoji:"⭕",title:"Design 4: a circular queue",explain:{what:"A circular queue: a fixed list of slots with a head index and a size, where indexes wrap around using modulo (%).",how:"The tail slot is (head + size) % capacity. Enqueue writes there and adds 1 to size; dequeue reads slots[head], moves head on with wrap-around and subtracts 1 from size.",why:"It gives O(1) enqueue and dequeue with no shifting and no extra tools, reusing freed slots at the start of the list."},body:`Some design questions ask for a queue with a **fixed capacity** (a maximum number of items) and no ready-made tools.

**The idea:** a list of \`capacity\` slots, plus two numbers:
- \`head\`: the index of the front item,
- \`size\`: how many items are in the queue.

The back slot (where the next item goes) is \`(head + size) % capacity\`. The **modulo** operator \`%\` gives the remainder after division: \`7 % 5\` is 2, and \`3 % 3\` is 0. It makes the index **wrap around** from the last slot back to slot 0, so freed slots at the start get reused. Like seats around a round table: after the last seat comes the first one again. 🔄

\`\`\`python
class CircularQueue:
    def __init__(self, capacity):
        self.slots = [None] * capacity
        self.head = 0
        self.size = 0

    def enqueue(self, x):
        if self.size == len(self.slots):
            return False
        tail = (self.head + self.size) % len(self.slots)
        self.slots[tail] = x
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return None
        x = self.slots[self.head]
        self.slots[self.head] = None
        self.head = (self.head + 1) % len(self.slots)
        self.size -= 1
        return x
\`\`\`

- \`[None] * capacity\` makes \`capacity\` empty slots. **None** is Python's value for "nothing here".
- \`enqueue\`: if \`size\` equals (\`==\`) the number of slots, the queue is full, so refuse with **False** (Python's "no"). Otherwise put x in the tail slot, add 1 to size (\`+=\`), and return **True** ("yes").
- \`dequeue\`: if empty, return None. Otherwise take the head item, clear its slot, move head forward **with wrap-around**, and subtract 1 from size (\`-=\`).

Every operation is **O(1)**, and **nothing ever shifts**. ⚡`,words:["capacity","head","size","modulo","None","==","False","+=","True","-="],quiz:{q:"A circular queue has capacity 4, head = 3 and size = 2. Which slot does the next enqueue write to?",options:["5","1","3"],answer:1,why:"(head + size) % capacity = (3 + 2) % 4 = 5 % 4 = 1. The index wraps past the end (slot 3) round to slot 1."}},{emoji:"🧭",title:"Trace: the circular queue wraps around",explain:{what:"A trace of the circular queue filling up, refusing a fourth item, freeing a slot and wrapping the next item round to slot 0.",how:"Compute tail = (head + size) % capacity for each enqueue and move head with (head + 1) % capacity on each dequeue, tracking slots, head and size.",why:"It shows wrap-around reusing freed slots, and why tracking size avoids the full-versus-empty confusion of using only head and tail."},body:`\`\`\`python
cq = CircularQueue(3)
print(cq.enqueue("a"), cq.enqueue("b"), cq.enqueue("c"), cq.enqueue("d"))
print(cq.dequeue(), cq.enqueue("d"), cq.slots)
\`\`\`

The first line prints \`True True True False\`. The second prints \`a True ['d', 'b', 'c']\`. Let's see why:

| step | slots | head | size | result |
|---|---|---|---|---|
| start | [None, None, None] | 0 | 0 | |
| enqueue a | tail = (0+0) % 3 = 0 → [a, None, None] | 0 | 1 | True |
| enqueue b | tail = (0+1) % 3 = 1 → [a, b, None] | 0 | 2 | True |
| enqueue c | tail = (0+2) % 3 = 2 → [a, b, c] | 0 | 3 | True |
| enqueue d | size 3 == 3 slots: **full**, refused | 0 | 3 | False |
| dequeue | take slots[0] = a, clear it → [None, b, c]; head = (0+1) % 3 = 1 | 1 | 2 | a |
| enqueue d | tail = (1+2) % 3 = **0** → [d, b, c] | 1 | 3 | True |

The last row is the magic: d **wraps around** into slot 0, the slot that \`a\` freed. 🎡 The queue's order is still b, c, d (starting from head = 1 and wrapping).

**Why keep \`size\` at all?** Some designs keep only \`head\` and \`tail\` indexes. But then think about two states:
- **empty**: head and tail point at the same slot,
- **full**: the tail has wrapped all the way round... and **also** points at the head's slot!

Both look like \`head == tail\`. You can't tell full from empty. 😵 That's a classic **off-by-one** trap (being one position out). Keeping \`size\` removes the confusion: size 0 means empty, size == capacity means full. ✅`,words:["off-by-one"],quiz:{q:"With only head and tail indexes (no size), why is head == tail ambiguous?",options:["Because indexes can't be equal","Because it happens both when the queue is empty and when it's completely full","Because modulo gives wrong answers"],answer:1,why:"After filling every slot, the tail wraps back onto the head's slot, exactly as when nothing is in the queue. A size counter tells the two apart."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Pouring the inbox into the outbox on every dequeue.** Newer items land on top of older ones, breaking FIFO, and the amortised O(1) is lost. **Fix:** pour only when the outbox is empty.\n2. **Claiming O(1) without saying "amortised".** One dequeue can be O(n). **Fix:** say *"amortised O(1)"* and give the move-once argument.\n3. **Storing values instead of indexes in the window deque.** **Why it breaks:** you can\'t tell when the front has left the window. **Fix:** store indexes.\n4. **Using `<=` versus `<` carelessly in the back-cleaning loop.** Either works for the maximum, but be consistent. With `<`, equal values are kept, which is fine because the older one expires first.\n5. **Working out `len(queue)` inside a loop that re-checks it.** It changes as you enqueue children, and levels blur together. **Fix:** freeze it in a variable before the inner loop.\n6. **Reading the middle of a deque in a busy loop.** `d[i]` in the middle is O(n). **Fix:** use a list for random access.\n7. **Off-by-one in the circular queue.** With only head and tail, full and empty both look like `head == tail`. **Fix:** keep a `size`. 🧮',words:[],quiz:{q:"A teammate's two-stack queue pours the outbox back into the inbox after every dequeue. What happens?",options:["Items move on every operation, so n operations cost about O(n²)","It's still amortised O(1)","It becomes a stack"],answer:0,why:"The O(1) argument relied on each item moving inbox → outbox only once. Pouring back and forth moves every waiting item every time, giving O(n²)."}},{emoji:"🎤",title:"How this shows up in interviews",body:`You'll meet: **Implement Queue using Stacks** (and the reverse, **Implement Stack using Queues**), **Sliding Window Maximum**, **Binary Tree Level Order Traversal** (a **binary tree** is a tree where each node has at most two children; also *right side view* and *zigzag order*), **Design Circular Queue**, and BFS inside map problems like **Rotting Oranges** or *shortest path in a **grid*** (a board of squares, like a chessboard).

**What to say out loud:**
- *"Enqueue pushes to an inbox. Dequeue pops from an outbox and refills it only when it's empty. Pouring reverses order, and two reversals restore arrival order. Each element moves once, so it's amortised O(1)."*
- *"For sliding window maximum I keep a deque of indexes with decreasing values. Smaller values behind a new value can never be the maximum, so I drop them. The front is the maximum; I pop it when it leaves the window. Every index enters and leaves once: O(n)."*
- *"I record the queue length before the inner loop, so I handle exactly one level per round."*
- *"I use deque because I only touch the ends; if I needed the middle I'd use a list."*

**Follow-ups to expect:**

| They ask | You say |
|---|---|
| "Worst case for a single dequeue?" | O(n), when the outbox is empty and the inbox is full. |
| "Sliding window minimum?" | Keep values increasing instead. |
| "Zigzag level order?" | Reverse every other level's list, or use appendleft on alternate levels. |`,words:["binary tree","grid"],quiz:{q:"Asked 'what's the worst case for a single dequeue in your two-stack queue?', what's the honest answer?",options:["O(1), always","O(n²)","O(n), when the outbox is empty and the inbox holds everything; it's amortised O(1) over many operations"],answer:2,why:"A single call can pour everything. Being precise (worst case O(n), amortised O(1)) is exactly what the follow-up is testing."}},{emoji:"🏁",title:"Recap: queues with a twist",body:`- 🃏 **deque** gives **O(1) at both ends**; **indexing the middle is O(n)** because it's a chain of blocks. Use a **list** for random access.
- 🔄 **Two-stack queue:** enqueue to the **inbox**; dequeue from the **outbox**, pouring the inbox in **only when the outbox is empty**.
- 🥞 Pouring **reverses** the inbox, and **two reversals cancel**, so items leave in arrival order.
- ⚖️ **Each element moves from inbox to outbox once**, so n operations cost O(n): **amortised O(1)**, even though one dequeue can be O(n).
- 📉 **Sliding window maximum:** a deque of **indexes with decreasing values**; drop **smaller values from the back** before pushing; drop the **front when it leaves** the window; the **front is the maximum**; each index enters and leaves once, so **O(n)**.
- 🌳 **Level-order BFS:** **freeze len(queue)** before the inner loop and handle exactly that many; children enqueued meanwhile **belong to the next level**.
- ⭕ **Circular queue:** a fixed list, \`head\` and \`size\`, wrapping indexes with **% capacity**.

Next up: the **✅ Check** step. Queue up! 🚶🚶🚶`,words:[],quiz:{q:"Which statement is correct?",options:["deque gives O(1) access to any position","Level-order BFS should re-check len(queue) after every child is added","In the two-stack queue, each element moves from inbox to outbox at most once, so dequeue is amortised O(1)"],answer:2,why:"That's the move-once argument. deque is O(n) in the middle, and the level size must be frozen before the inner loop."}}],glossary:[{term:"interview",meaning:"Here: a technical job interview, where an engineer gives you programming problems to solve out loud."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"An ordered row of items, written in Python with square brackets, stored as one solid row of slots."},{term:"index",meaning:"An item's position number in a list, counting from 0. Index -1 means the last item."},{term:"queue",meaning:"A collection where items join at the back and leave from the front, so the oldest leaves first."},{term:"stack",meaning:"A collection where items are added and removed at the top, so the newest leaves first."},{term:"back",meaning:"The end of a queue where new items join."},{term:"enqueue",meaning:"To add an item to the back of a queue."},{term:"front",meaning:"The end of a queue where items leave: the item that has waited longest."},{term:"dequeue",meaning:"To remove the item at the front of a queue."},{term:"top",meaning:"The one end of a stack where items are added and removed."},{term:"push",meaning:"To add an item to the top of a stack."},{term:"pop",meaning:"To remove and return the top item of a stack; on a list or deque, pop() removes the last item."},{term:"FIFO",meaning:"First in, first out: the oldest item leaves first, like a shop line."},{term:"LIFO",meaning:"Last in, first out: the newest item leaves first, like a pile of plates."},{term:"variable",meaning:"A name that holds a value, like a labelled box."},{term:"append",meaning:"Adds an item to the end of a list, or the back of a deque."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"Big-O",meaning:"A short way of writing how work grows with the number of items, such as O(1) or O(n)."},{term:"n",meaning:"Shorthand for 'how many items there are'."},{term:"O(1)",meaning:"'Constant': a fixed number of steps, however many items there are."},{term:"O(n)",meaning:"'Linear': the work grows in step with the number of items."},{term:"O(n²)",meaning:"'Quadratic': the work grows like n × n. Twice the items, four times the work."},{term:"amortised cost",meaning:"The average cost per operation over a long run: total cost divided by the number of operations."},{term:"deque",meaning:"Short for double-ended queue (said 'deck'): adds and removes at both ends in O(1)."},{term:"collections",meaning:"A module that comes with Python and provides extra containers such as deque."},{term:"module",meaning:"A ready-made bundle of extra Python tools that you bring in with import."},{term:"linked list",meaning:"A chain of pieces where each piece records where its neighbours are, instead of one solid row."},{term:"import",meaning:"Python's word for bringing in tools from a module: from collections import deque."},{term:"appendleft",meaning:"The deque tool that adds an item at the front in O(1)."},{term:"popleft",meaning:"The deque tool that removes and returns the front item in O(1)."},{term:"BFS",meaning:"Breadth-first search: visiting things nearest-first, one level at a time, using a FIFO queue."},{term:"random access",meaning:"Jumping straight to any position, like items[500], without walking there."},{term:"binary search",meaning:"Finding a value in a sorted list by repeatedly checking the middle and discarding half."},{term:"inbox",meaning:"In the two-stack queue, the stack that new items are pushed onto."},{term:"outbox",meaning:"In the two-stack queue, the stack items are popped from; it's refilled from the inbox only when empty."},{term:"reverse",meaning:"To flip the order of items, so the last becomes the first."},{term:"class",meaning:"A blueprint in Python that bundles data together with the functions that use it."},{term:"function",meaning:"A named, reusable recipe of instructions. It takes inputs and hands back a result."},{term:"def",meaning:"The Python word that starts creating a function or method."},{term:"method",meaning:"A function that belongs to a class, used with a dot, like q.enqueue(1)."},{term:"__init__",meaning:"The special method that runs when a new item is built from a class, setting up its starting data."},{term:"self",meaning:"Inside a class's methods, the name for 'this particular one', such as this particular queue."},{term:"if",meaning:"Python's word for 'only do the indented lines below when this is true'."},{term:"not",meaning:"Python's word that flips true and false. not self.outbox is true when the outbox is empty."},{term:"loop",meaning:"Code that repeats the same instructions several times."},{term:"while loop",meaning:"A loop that keeps repeating as long as a condition is true."},{term:"return",meaning:"Inside a function, hands a result back to whoever used it, and stops the function."},{term:"for loop",meaning:"A loop written for x in something: that runs the indented lines once for each item."},{term:"worst case",meaning:"The slowest a single operation can possibly be."},{term:"maximum",meaning:"The largest value in a group of numbers."},{term:"k",meaning:"Here, the window size: how many consecutive items each window holds."},{term:"window",meaning:"A stretch of consecutive items being looked at together."},{term:"consecutive",meaning:"Next to each other in order, with no gaps."},{term:"sliding window",meaning:"A window that moves along a list one step at a time, dropping one item and adding the next."},{term:"invariant",meaning:"A fact you make sure stays true at every step; it's how you explain why the method works."},{term:"monotonic",meaning:"Only ever moving in one direction, such as values that only decrease from front to back."},{term:"enumerate",meaning:"A Python tool that gives each item's index along with the item: for i, x in enumerate(nums):"},{term:"and",meaning:"Python's word meaning both checks must be true. It stops early if the first is false."},{term:"<",meaning:"Python's 'is less than' check: 2 < 5 is true."},{term:"<=",meaning:"Python's 'is at most' check: 2 <= 2 is true."},{term:">=",meaning:"Python's 'is at least' check: 3 >= 2 is true."},{term:"tree",meaning:"A structure of nodes where each node can have children below it, starting from one root at the top."},{term:"node",meaning:"One item in a tree."},{term:"children",meaning:"The nodes directly below a node in a tree."},{term:"root",meaning:"The single node at the top of a tree."},{term:"level",meaning:"How many steps a node is below the root: the root is level 0, its children level 1."},{term:"dictionary",meaning:'A collection of labelled values in curly brackets, like {"A": ["B", "C"]}.'},{term:"level_size",meaning:"In level-order BFS, the number of nodes in the queue at the start of a round, frozen before the inner loop."},{term:"range",meaning:"A Python tool that produces whole numbers in order: range(3) gives 0, 1, 2."},{term:"_",meaning:"An underscore used as a variable name, meaning 'I don't need this value'."},{term:"capacity",meaning:"The maximum number of items something can hold."},{term:"head",meaning:"In a circular queue, the index of the front item."},{term:"size",meaning:"In a circular queue, how many items it currently holds."},{term:"modulo",meaning:"The remainder after division, written %. 7 % 5 is 2. It makes indexes wrap round to 0."},{term:"None",meaning:"Python's special value meaning 'nothing here'."},{term:"==",meaning:"Python's 'is equal to' check. A single = stores a value instead."},{term:"False",meaning:"Python's value for 'no'."},{term:"+=",meaning:"Shorthand for 'add this to what's already there'. size += 1 means size = size + 1."},{term:"True",meaning:"Python's value for 'yes'."},{term:"-=",meaning:"Shorthand for 'subtract this from what's already there'. size -= 1 means size = size - 1."},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few."},{term:"binary tree",meaning:"A tree where each node has at most two children."},{term:"grid",meaning:"A board of squares in rows and columns, like a chessboard or a map of tiles."}]};export{e as default};
