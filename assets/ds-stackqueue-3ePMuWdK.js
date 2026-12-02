const e={id:"ds-stackqueue",unitId:"stacks-queues",order:1,title:"Stacks and queues",summary:"A stack hands back the most recently added item first (last in, first out) and a queue hands back the oldest item first (first in, first out). In Python a list is a perfect stack, but using list.pop(0) as a queue is O(n) per removal, so use collections.deque instead. A priority queue is a different structure again: it hands back the smallest or largest item regardless of arrival order.",keyPoints:["Stack = LIFO: push, pop and peek at the top are all O(1); a Python list's append, pop() and [-1] do this.","Queue = FIFO: enqueue at the back, dequeue from the front; collections.deque gives O(1) append and popleft.","list.pop(0) shifts every remaining element down one slot, so it is O(n) per dequeue and O(n^2) to empty a queue of n items.","Bracket matching is LIFO: the most recently opened bracket must close first; push openers, pop and compare on closers.","At the end of bracket matching the stack must be empty; fail early on an empty stack or a mismatch. O(n) time, O(n) worst-case space.","A priority queue (heapq) returns the smallest item regardless of arrival, at O(log n) per push or pop.","Use a FIFO queue for BFS and fair arrival-order processing; use a heap when you repeatedly need the min or max."],body:"",resources:[{title:"NeetCode roadmap: Stack section",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Tech Interview Handbook: Stack and Queue",url:"https://www.techinterviewhandbook.org/algorithms/stack/",type:"article",free:!0}],video:{youtubeId:"wjI1WNcIntg",title:"Data Structures: Stacks and Queues",channel:"HackerRank"},check:[{q:"Why is using a Python list with pop(0) as a queue an interview mistake, and what do you use instead?",rubric:["pop(0) shifts every remaining element down, so it is O(n) per dequeue","A loop that dequeues n items becomes O(n^2)","collections.deque gives O(1) append and popleft","A list is fine as a stack because append and pop at the end are O(1)"]},{q:"Explain why a stack is the natural structure for matching brackets, and what you check when the input ends.",rubric:["The most recently opened bracket must be the first one closed, which is last-in-first-out","Push opening brackets; on a closing bracket pop and check it matches, failing if the stack is empty or mismatched","At the end the stack must be empty or there were unclosed brackets","O(n) time with O(n) worst-case stack space"]},{q:"A priority queue is also called a queue. Explain why it is a different structure from a FIFO queue and when you would reach for each.",rubric:["A FIFO queue returns items in arrival order with O(1) operations","A priority queue returns the smallest or largest item regardless of arrival order, usually via a heap at O(log n) per operation","Use FIFO for BFS and fair processing; use a heap when you repeatedly need the min or max","Choosing a heap when order of arrival is what matters, or vice versa, gives wrong behaviour"]}],bites:[{emoji:"🍽️",title:"Plates and shop lines",body:`Picture a pile of plates in a canteen. Clean plates go on **top**, and people take plates from the **top**. The plate you put down **last** is the **first** one someone picks up. 🍽️

Now picture the line at a shop till. The **first** person to join is the **first** person served, and newcomers go to the **back**. 🛒

These two everyday rules are the two most common ways a **program** (a set of instructions a computer follows) holds work that's waiting to be done:

| Rule | Everyday version | Computer version |
|---|---|---|
| last in, first out | pile of plates | a **stack** |
| first in, first out | line at a shop | a **queue** |

They sound too simple to matter. But they're hiding underneath the **undo** button in every editor, your browser's back button, the way Python remembers where it is while running your code, checking that brackets in code are balanced, and finding the shortest route on a map. 🗺️

And getting them wrong hurts: choose the wrong one and you get **wrong answers**; build the right one badly and your program **slows to a crawl**.

**In this lesson you'll learn:**
- what a stack and a queue each promise, and how to build each properly in Python,
- the very common mistake of using a plain list as a queue (and its one-line fix),
- why a stack is *exactly* the right tool for checking brackets,
- and why a "priority queue" isn't a queue in the shop-line sense at all.`,words:["program","stack","queue","undo"],quiz:{q:"You press undo three times. Which change is undone first?",options:["The very first change you ever made","The most recent change","A random change"],answer:1,why:"Undo follows the plate rule: the last change made is the first undone. That's last in, first out, the stack rule."}},{emoji:"🧰",title:"Containers, memory and lists",explain:{what:"A data structure is a way of organising information in memory so some jobs are fast. A Python list keeps items in a row of numbered slots with no gaps.",how:"Item i always sits in slot i, counting from 0, so Python can jump straight to any slot by its number. Negative indexes count back from the end.",why:"Where items sit decides which jobs are cheap. The 'no gaps' rule makes the end of a list cheap to change but the front expensive, which drives everything in this lesson."},body:`A **data structure** is a way of organising information in a computer's **memory** (where it keeps the things it's working on) so that certain jobs are fast. Stacks and queues are data structures. So is the humble list.

**Code** is instructions written in a **programming language**; we use **Python**, which reads almost like English. A **list** is an ordered row of items in square brackets:

\`\`\`python
jobs = ["print", "email", "backup"]
print(jobs[0])    # shows: print
print(jobs[-1])   # shows: backup
\`\`\`

- \`jobs = [...]\` stores the list in a **variable** called \`jobs\`: a name that holds a value, like a labelled box.
- Each item has an **index**: its position number, counting from **0**. \`jobs[0]\` is the first item.
- \`jobs[-1]\`: negative indexes count from the end, so -1 means *"the last item"*.
- \`print(...)\` shows something on the screen; text after \`#\` is a **comment**, a note for humans that the computer ignores.

**How is a list stored?** In a row of numbered slots in memory, one after another, like seats in a cinema row. 🎬 Because the slots are in a row, Python can jump straight to slot 500 without looking at slots 0 to 499: it just works out where seat 500 is.

The crucial rule: **a list has no gaps**. Item number i is *always* in slot i. Keep that rule in mind; it explains the biggest trap in this lesson.`,words:["data structure","memory","code","programming language","Python","list","variable","index","print","comment"],quiz:{q:'`jobs = ["print", "email", "backup"]`. What is `jobs[1]`?',options:["email","print","backup"],answer:0,why:'Indexes count from 0: "print" is 0, "email" is 1, "backup" is 2. Picking "print" is the counting-from-1 trap.'}},{emoji:"📈",title:"Big-O: measuring cost",explain:{what:"Big-O labels how the work of an operation grows with n, the number of items: O(1) fixed, O(log n) very slow growth, O(n) in step, O(n²) like n × n.",how:"Count the steps an operation takes for n items and keep the overall shape. log n is the number of times you can halve n before reaching 1.",why:"It predicts what happens at a million items: O(1) or O(log n) stays instant, O(n²) takes days. Interviewers expect you to state these costs."},body:`To compare data structures we need a way to talk about speed. Seconds depend on the computer, so programmers ask: **when the number of items grows, how does the work grow?** That's written in **Big-O**, with **n** meaning *"how many items there are"*:

- **O(1)**: a fixed number of steps, however many items. Like grabbing the top plate: same effort for 5 plates or 500.
- **O(n)**: steps grow in step with n. Double the items, double the work.
- **O(n²)**: about n × n steps. Double the items, four times the work.
- **O(log n)**: grows very slowly. **log n** means *"how many times you can halve n before reaching 1"*: about 10 for a thousand, 20 for a million, 30 for a billion.

Let's see the halving count on a small number. 16 → 8 → 4 → 2 → 1: that's **4** halvings, so log 16 = 4.

| n | O(1) | O(log n) | O(n) | O(n²) |
|---|---|---|---|---|
| 1,000 | 1 | about 10 | 1,000 | 1 million |
| 1 million | 1 | about 20 | 1 million | 10¹² 😬 |
| 1 billion | 1 | about 30 | 1 billion | 10¹⁸ 🤯 |

Rough guide: a computer does very roughly ten million simple Python steps per second. So 10¹² steps takes **more than a day**. O(n²) is fine for a thousand items and a disaster for a million.

Every operation in this lesson gets one of these labels. Learn to say them out loud: interviewers expect it.`,words:["Big-O","n","O(1)","O(n)","O(n²)","O(log n)","log n"],quiz:{q:"How many times can you halve 32 before reaching 1 (that is, log 32)?",options:["16","32","5"],answer:2,why:"32 → 16 → 8 → 4 → 2 → 1: five halvings. 16 is just the first halving, not the count."}},{emoji:"🎬",title:"Why a list's end is cheap and its front isn't",explain:{what:"Why changing the end of a Python list is O(1) but removing from the front with pop(0) is O(n).",how:"append and pop() only touch the last slot. pop(0) empties slot 0, and because lists can't have gaps, all n − 1 remaining items shift one slot left.",why:"It decides how to build stacks and queues: anything that repeatedly removes from the front of a list pays n − 1 moves each time."},body:"Two everyday list tools:\n- `append(x)` adds x to the **end** of a list.\n- `pop()` removes and returns the **last** item. `pop(0)` removes the item at index **0**, the **front**.\n\n**At the end: nothing moves.** `append` fills the next empty slot; `pop()` empties the last one. No other item is touched. **O(1).**\n\n(Occasionally `append` runs out of room and must move the whole list to a bigger block of memory. But Python grows the block generously, so this is rare, and averaged over many appends the cost per append stays O(1). That averaging idea is called **amortised** cost.)\n\n**At the front: everything moves.** `pop(0)` removes the item in slot 0, leaving a hole. But lists aren't allowed gaps! So every remaining item must **shift** one slot left: slot 1 moves to slot 0, slot 2 to slot 1, and so on.\n\n```text\nbefore pop(0):   [ A | B | C | D | E ]\nremove A:        [   | B | C | D | E ]\nshift left:      [ B | C | D | E ]      4 items moved\n```\n\nWith n items, `pop(0)` makes **n − 1** moves. That's **O(n)**. 🐌\n\nIt's like the cinema row again: if the person in seat 0 leaves and the rule says *no empty seats*, everyone else must shuffle one seat along. Leaving from the **end** of the row disturbs nobody.\n\n> **The end of a list is cheap. The front is expensive.**\n\nThat single sentence decides how to build both a stack and a queue.",words:["append","pop","amortised","shift"],quiz:{q:"A list holds 1,000 items. How many items shift when you call `pop(0)`?",options:["0","1","999"],answer:2,why:"Removing slot 0 leaves a gap, so all the other 999 items shift left one place. pop() at the END would shift 0."}},{emoji:"🥞",title:"Stacks: last in, first out",explain:{what:"A stack is a collection where you add (push) and remove (pop) only at the top, so the last item in is the first out (LIFO).",how:"Push puts an item on top, pop removes and returns the top item, and peek looks at it without removing. All three touch only the top, so all are O(1).",why:"Many problems need 'most recent first': undo, the back button, matching brackets, and depth-first exploring. A stack gives exactly that order."},body:`A **stack** is a collection where you only add and remove at **one** end, called the **top**. The last item added is the first removed: **LIFO**, *last in, first out*. 🥞

Three operations, with names you'll hear constantly:

| Operation | Meaning | Plate version |
|---|---|---|
| **push** | add an item to the top | put a clean plate on the pile |
| **pop** | remove and return the top item | take the top plate |
| **peek** | look at the top item without removing it | glance at the top plate |

Let's watch a stack by hand:

\`\`\`text
push "a"     →  [ a ]
push "b"     →  [ a  b ]
push "c"     →  [ a  b  c ]      top is c
peek         →  c   (stack unchanged)
pop          →  c   [ a  b ]     top is now b
pop          →  b   [ a ]
\`\`\`

Notice: c went in last and came out first.

**Why does LIFO matter?** Because many problems naturally need *"the most recent thing first"*:
- **Undo**: the most recent change is undone first.
- **Browser back button**: takes you to the page you visited most recently.
- **Matching brackets**: the most recently opened bracket must close first (coming up!).
- **DFS** (depth-first search): exploring a maze by going as deep as possible down one path, then backing up to the most recent junction and trying the next path. 🧭

All three stack operations only touch the top, so a good stack makes all of them **O(1)**.`,words:["top","LIFO","push","peek","DFS"],quiz:{q:"Push 1, push 2, push 3, pop, push 4, pop. What did the second pop return?",options:["3","4","2"],answer:1,why:"After the first pop (3), the stack is [1, 2]. Push 4 gives [1, 2, 4], so the next pop returns 4, the most recent item."}},{emoji:"🐍",title:"A Python list is a perfect stack",explain:{what:"Using a Python list as a stack, with the end of the list as the top: append is push, [-1] is peek, pop() is pop.",how:"All three only touch the last slot, so each is O(1). Check if stack: before peeking or popping, because an empty list raises IndexError.",why:"The end of a list is the cheap end, so a list gives a perfectly fast stack. Using the front instead would make every push and pop O(n)."},body:`A list is a perfect stack, as long as **the end of the list is the top**:

\`\`\`python
stack = []
stack.append("a")
stack.append("b")
stack.append("c")
print(stack[-1])     # shows: c
print(stack.pop())   # shows: c
print(stack)         # shows: ['a', 'b']
\`\`\`

Line by line:
- \`stack = []\` makes an **empty list**: a list with no items.
- \`stack.append(x)\` is **push**: put x on top (the end). O(1).
- \`stack[-1]\` is **peek**: index -1 means the last item. O(1).
- \`stack.pop()\` with nothing in the brackets is **pop**: remove and return the last item. O(1).

**A danger: empty stacks.** Peeking or popping an empty list is impossible, and Python stops with an **error**: a message saying it can't do what you asked. The kind here is **IndexError**, the error for asking for a position that doesn't exist.

The fix is to check first:

\`\`\`python
stack = []
if stack:
    print(stack.pop())
else:
    print("nothing to undo")   # shows: nothing to undo
\`\`\`

- \`if stack:\` means *"if the stack has anything in it"*. \`if\` runs the indented lines only when its test is true, and an empty list counts as **False** (Python's value for "no"). \`else:\` means *"otherwise"*.

**Why the end and not the front?** Because the end is cheap. A stack built at the front, with \`insert(0, x)\` (put x at index 0) and \`pop(0)\`, would shift every item on every push and pop: O(n) each time. Same behaviour, much slower. 🐢`,words:["empty list","error","IndexError","if","False","else","insert"],quiz:{q:"Which version of a list-based stack is fast?",options:["Top at the end: append(x) and pop()","Top at the front: insert(0, x) and pop(0)","Both are equally fast"],answer:0,why:"The end of a list is cheap (O(1)); the front makes every item shift (O(n)). Same stack behaviour, very different speed."}},{emoji:"🚶",title:"Queues: first in, first out",explain:{what:"A queue adds at the back (enqueue) and removes from the front (dequeue), so the first item in is the first out (FIFO).",how:"New items join the back; the item that has waited longest leaves from the front. A good queue does both in O(1).",why:"Many jobs must follow arrival order: fair service, printing, and breadth-first search, which explores nearest things first to find fewest-step routes."},body:`A **queue** is a collection where you add at the **back** and remove from the **front**. The first item added is the first removed: **FIFO**, *first in, first out*. 🚶🚶🚶

| Operation | Meaning | Shop version |
|---|---|---|
| **enqueue** | add an item at the back | join the end of the line |
| **dequeue** | remove and return the front item | serve the person at the front |

By hand:

\`\`\`text
enqueue Ann   →  front [ Ann ] back
enqueue Ben   →  front [ Ann  Ben ] back
enqueue Cal   →  front [ Ann  Ben  Cal ] back
dequeue       →  Ann    front [ Ben  Cal ] back
dequeue       →  Ben    front [ Cal ] back
\`\`\`

Ann arrived first and was served first. Fair! ⚖️

**Why does FIFO matter?** Because many jobs must be handled **in arrival order**:
- serving customer requests fairly,
- printing documents in the order they were sent,
- **BFS** (breadth-first search): exploring level by level, nearest things first, like ripples spreading out from a stone dropped in a pond. 🌊 To find the fewest steps from A to B, you must look at everything 1 step away before anything 2 steps away. A FIFO queue guarantees exactly that.

Compare with the stack: same idea of "things waiting", **opposite order**.

| | Stack | Queue |
|---|---|---|
| rule | LIFO | FIFO |
| add at | top | back |
| remove from | top | front |
| natural uses | undo, brackets, DFS | fair order, BFS |

A good queue makes enqueue and dequeue both **O(1)**. The question is: how do you build one in Python? 🤔`,words:["FIFO","enqueue","dequeue","front","back","BFS"],quiz:{q:"Enqueue X, enqueue Y, dequeue, enqueue Z, dequeue. What did the second dequeue return?",options:["Y","X","Z"],answer:0,why:"The first dequeue removes X (the oldest). The queue is then [Y, Z], so the next dequeue returns Y. Z joined last, so it leaves last."}},{emoji:"🐌",title:"The pop(0) trap",explain:{what:"The mistake of using a Python list as a queue with pop(0): correct answers, but each dequeue is O(n) and emptying n items is O(n²).",how:"Each pop(0) shifts all remaining items. Draining n items costs (n − 1) + (n − 2) + ... + 0 = n × (n − 1) ÷ 2 shifts: 10 for 5 jobs, about 2 × 10¹² for 2 million.",why:"It passes small tests, so it slips through, then becomes catastrophically slow at scale. Interviewers specifically watch for it."},body:`Because a list is fast at the end, people often try to use one as a queue: \`append\` to enqueue, \`pop(0)\` to dequeue. It gives the **right answers**. But it's **slow**, because \`pop(0)\` shifts every remaining item down. **Each dequeue is O(n).**

How bad is it to empty a whole queue? Suppose it starts with n items:

- the 1st \`pop(0)\` moves n − 1 items,
- the 2nd moves n − 2,
- ... down to the last, which moves 0.

Total: (n − 1) + (n − 2) + ... + 1 + 0 = **n × (n − 1) ÷ 2** moves. That grows like n × n, so **a loop that dequeues n items is O(n²)**.

Let's check the formula on 5 jobs:

\`\`\`text
start              [J1 | J2 | J3 | J4 | J5]
pop(0) -> J1       [J2 | J3 | J4 | J5]        4 shifts
pop(0) -> J2       [J3 | J4 | J5]             3 shifts
pop(0) -> J3       [J4 | J5]                  2 shifts
pop(0) -> J4       [J5]                       1 shift
pop(0) -> J5       []                         0 shifts
total shifts: 4 + 3 + 2 + 1 + 0 = 10 = 5 * 4 / 2
\`\`\`

✅ 10 = 5 × 4 ÷ 2. Now scale it:

| items n | shifts with pop(0), n × (n − 1) ÷ 2 | shifts with a proper queue |
|---|---|---|
| 50 | 1,225 | 0 |
| 1,000 | about 500,000 | 0 |
| 1 million | about 500 billion (hours) | 0 |
| 2 million | about 2 × 10¹² (days) | 0 |

At 50 jobs, nobody notices, so it **passes every small test**. In production with 2 million waiting jobs, it crawls. 🐢 That's exactly why interviewers watch for it.`,words:[],quiz:{q:"A list-based queue with pop(0) drains 100 items. Roughly how many shifts happen in total?",options:["100","About 10,000","About 4,950"],answer:2,why:"n × (n − 1) ÷ 2 = 100 × 99 ÷ 2 = 4,950. Each pop(0) shifts everything left, so the shifts pile up like n × n."}},{emoji:"🃏",title:"The fix: collections.deque",explain:{what:"A deque (double-ended queue) from Python's collections module, which can add and remove at both ends in O(1).",how:"It's a chain of blocks with a 'start here' marker, so removing from the front moves the marker instead of shifting items. append enqueues; popleft dequeues.",why:"It turns draining n items from O(n²) into O(n). A list is fine as a stack (cheap end), but a queue needs a cheap front too, which only deque gives."},body:`The fix is a **deque** (said *"deck"*), short for **double-ended queue**: a structure built so that **both ends are cheap**.

**How does it avoid shifting?** Instead of one solid row of slots, a deque is a **chain of fixed-size blocks**. Removing from the front just moves a *"start here"* marker one place along. Nothing shifts. 🎯

\`\`\`text
list:   [ A | B | C | D ]  remove A → B, C, D all slide left
deque:  [ A | B | C | D ]  remove A → marker moves: [ x | B | C | D ]
                                                         ↑ start here
\`\`\`

Python provides one in the **collections** **module** (a ready-made bundle of extra tools that comes with Python):

\`\`\`python
from collections import deque

line = deque()
line.append("Ann")
line.append("Ben")
line.append("Cal")
print(line.popleft())   # shows: Ann
print(line)             # shows: deque(['Ben', 'Cal'])
print(len(line), line[0])   # shows: 2 Ben
\`\`\`

- \`from collections import deque\`: **import** means *"bring in a tool from a module"*.
- \`line = deque()\` makes an empty deque.
- \`line.append(x)\` is **enqueue**: join the back. O(1).
- \`line.popleft()\` is **dequeue**: remove and return the front. **O(1).** It raises IndexError if the deque is empty.
- \`line[0]\` peeks at the front and \`len(line)\` counts the items, both O(1).

**Draining 2 million jobs:** 2 million cheap steps, well under a second, instead of about 2 × 10¹² shifts. 🚀

**The rule to remember:**
> **A list is fine as a stack, because append and pop() at the end are O(1). For a queue, use deque.**`,words:["deque","collections","module","import","popleft","len"],quiz:{q:"You need a queue for 2 million jobs. What should you use?",options:["A list with append and pop(0)","collections.deque with append and popleft","A list with insert(0, x) and pop()"],answer:1,why:"deque gives O(1) append and popleft. Both list versions touch the front of the list, so one of the operations shifts every item: O(n) each time."}},{emoji:"🧩",title:"Why brackets need a stack",explain:{what:"Bracket matching checks that every opener is closed by the matching closer in the right order; a stack fits because the most recent opener must close first.",how:"Push each opener. On a closer, pop the top opener and check they match. At the end, the stack must be empty.",why:"Brackets close in reverse order of opening, which is exactly last in, first out. The top of the stack is always the opener that must close next."},body:'Problem: given a **string** (text, in quote marks) of brackets like `"{[()]}"`, decide whether it\'s **balanced**: every opening bracket is closed by the matching type, in the right order. Each symbol in a string is a **character**.\n\n- `"{[()]}"` is balanced ✅\n- `"([)]"` is **not** ❌: the `[` is closed by `)`.\n\nLet\'s call `(`, `[`, `{` **openers** and `)`, `]`, `}` **closers**.\n\n**What does "the right order" mean?** In `{[(`, the brackets were opened in the order `{`, `[`, `(`. They must be closed in **reverse** order: `)` first, then `]`, then `}`. Like Russian nesting dolls 🪆: you must close the innermost doll before the one around it.\n\nSo: **the most recently opened bracket must be the first one closed.** That is exactly *last in, first out*, which is exactly what a **stack** gives you.\n\nThe plan:\n1. Read the string one character at a time.\n2. Opener? **Push** it: it\'s now waiting for its closer.\n3. Closer? The opener it must match is **whatever is on top of the stack**. Pop it and check it\'s the right type.\n4. At the end, everything must have been closed.\n\n```text\n"{[()]}"\n {  → push           stack: {\n [  → push           stack: { [\n (  → push           stack: { [ (\n )  → pop (, match   stack: { [\n ]  → pop [, match   stack: {\n }  → pop {, match   stack: (empty) → balanced ✅\n```\n\nThe stack always holds exactly the openers still waiting for their closers, with the one that must close **next** on top. That\'s why the structure fits the problem so perfectly. 🧩',words:["string","character","balanced","opener","closer"],quiz:{q:'In `"{[("`, which closer must come first?',options:["}",")","]"],answer:1,why:"The ( was opened most recently, so it must be closed first. That's LIFO: the top of the stack is (."}},{emoji:"🐍",title:"Bracket matching in code",explain:{what:"The is_balanced function: a stack of waiting openers, a dictionary pairing each closer with its opener, and three ways to fail.",how:"Push openers. On a closer, fail if the stack is empty or the popped opener doesn't match. After the loop, return True only if the stack is empty.",why:"Each check matches a real way brackets go wrong: a closer with no opener, crossed brackets, or openers never closed. Missing any one gives wrong answers."},body:'```python\ndef is_balanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack\n\nprint(is_balanced("{[()]}"), is_balanced("([)]"), is_balanced("(()"), is_balanced("())"))\n# shows: True False False False\n```\n\nLine by line:\n\n- `def is_balanced(s):` creates a **function**: a named, reusable recipe that takes the string `s`.\n- `pairs` is a **dictionary**: labelled values in curly brackets. Each closer (the label) maps to the opener it needs. Looking one up is O(1).\n- `stack = []` will hold the openers still waiting for a closer.\n- `for ch in s:` is a **for loop**: it repeats the indented lines once for each character, calling it `ch`.\n- `if ch in "([{":` (`in` asks *"is it one of these?"*) → `stack.append(ch)` pushes every opener.\n- `elif ch in pairs:` (`elif` = *"else, if"*) handles a closer. Two things can go wrong:\n  - **The stack is empty**: there\'s no opener at all for this closer (like `"())"`). Fail.\n  - **The popped opener doesn\'t match** (`!=` means "is not equal to"): the brackets cross over (like `"([)]"`). Fail.\n- `not stack or ...`: `not` flips True and False, and `or` means *"either is enough"*. Python checks the left side first and **stops if it\'s already True**, so `stack.pop()` never runs on an empty list. Clever and safe. 🛡️\n- `return False` hands back "not balanced" immediately. **True** is Python\'s "yes".\n- `return not stack`: at the very end, **the stack must be empty**. Anything left over is an opener that was never closed (like `"(()"`). Forgetting this final check is the most common mistake in this problem.\n\nCharacters that aren\'t brackets (like letters) match neither test, so they\'re simply ignored.',words:["def","function","dictionary","for loop","in","elif","!=","not","or","return","True"],quiz:{q:'Without the final `return not stack` (just `return True`), what would `is_balanced("(((")` return?',options:["True, wrongly","False","An error"],answer:0,why:'"(((" only pushes openers and never hits a mismatch, so the loop finishes happily. Only the final emptiness check notices the three unclosed brackets.'}},{emoji:"🧭",title:"Trace: balanced and crossed brackets",explain:{what:"Step-by-step traces of is_balanced on a balanced string and two strings with crossed brackets.",how:"For each character, record whether it's pushed or popped and what the stack holds. A closer whose popped opener doesn't match ends the check with False.",why:"Tracing shows the stack always holding exactly the waiting openers, with the one that must close next on top, which is why mismatches are caught immediately."},body:'**Trace 1: `is_balanced("{[()]}")`**\n\n| step | char | kind | action | stack after |\n|---|---|---|---|---|\n| 1 | `{` | opener | push | `{` |\n| 2 | `[` | opener | push | `{ [` |\n| 3 | `(` | opener | push | `{ [ (` |\n| 4 | `)` | closer, needs `(` | pop `(`: matches | `{ [` |\n| 5 | `]` | closer, needs `[` | pop `[`: matches | `{` |\n| 6 | `}` | closer, needs `{` | pop `{`: matches | (empty) |\n| end | | | stack empty → **True** ✅ | |\n\n**Trace 2: `is_balanced("([)]")`**\n\n| step | char | action | stack after |\n|---|---|---|---|\n| 1 | `(` | push | `(` |\n| 2 | `[` | push | `( [` |\n| 3 | `)` | needs `(`, but pop gives `[`: **mismatch → False** ❌ | `(` |\n\nIt stops at step 3. The `)` tried to close the `(`, but the most recently opened bracket was `[`, which had to be closed first. Crossed brackets are caught the instant they happen.\n\n**Trace 3: `is_balanced("[{}(])")`**\n\n| step | char | action | stack after |\n|---|---|---|---|\n| 1 | `[` | push | `[` |\n| 2 | `{` | push | `[ {` |\n| 3 | `}` | pop `{`: matches | `[` |\n| 4 | `(` | push | `[ (` |\n| 5 | `]` | needs `[`, pop gives `(`: **mismatch → False** ❌ | `[` |\n\nThe `]` tried to close the `[` while the `(` opened after it was still open. 🚫',words:[],quiz:{q:'Trace `is_balanced("{(})")`. What happens at the third character, `}`?',options:["It pops { and matches","It pushes }","It pops ( , which doesn't match {, so it returns False"],answer:2,why:"After { and ( are pushed, the top is (. The } needs {, but pop gives (, a mismatch, so the answer is False."}},{emoji:"📦",title:"The leftovers check, and what it costs",explain:{what:"The final check (the stack must be empty at the end) and the costs: O(n) time and O(n) worst-case space.",how:"Leftover openers mean unclosed brackets; a closer on an empty stack means a closer with no opener. Each character is pushed and popped at most once; the stack holds at most n characters.",why:"Without the final check, inputs like '(((' wrongly pass. Stating time and worst-case space precisely is exactly what interviewers ask for."},body:`Two more ways to fail, both caught by the code:

\`\`\`text
"(()":  push (   -> [ ( ]
        push (   -> [ ( ( ]
        ) pops ( -> [ ( ]
        end: stack not empty -> False (one opener never closed)

"())":  push (   -> [ ( ]
        ) pops ( -> [ ]
        ) but stack is empty -> False (a closer with no opener)
\`\`\`

- In \`"(()"\`, nothing ever mismatches! Only the **final emptiness check** catches the opener left waiting. ⏳
- In \`"())"\`, the second \`)\` arrives when the stack is **empty**: there's no opener for it. The \`not stack\` test catches it before \`pop\` could crash.

So the full checklist when the input ends: **the stack must be empty**, or there were unclosed brackets.

**How much does it cost?**

**Time:** each character is pushed **at most once** and popped **at most once**. With n characters, that's at most 2 × n stack operations, each O(1). So **O(n) time**. For a million characters: about 2 million quick steps.

**Extra memory (space):** what's the most the stack can ever hold? Think of the **worst case**: the input that makes it as big as possible. That's a string like \`"(((((("\`: every character is pushed and none popped, so the stack holds all n characters. So **O(n) worst-case space**.

| input | stack's biggest size |
|---|---|
| \`"()()()"\` | 1 |
| \`"((()))"\` | 3 |
| \`"(((((("\` | 6, all n characters (worst case) |

When asked *"what's the space cost?"*, say: *"O(n) in the worst case, when every character is an opener."* 🎯`,words:["worst case","space"],quiz:{q:"What's the worst-case extra space for is_balanced on n characters, and which input causes it?",options:['O(1), for "()()()"',"O(n²), for crossed brackets",'O(n), for a string of only openers like "(((("'],answer:2,why:`If every character is an opener, all n are pushed and none popped, so the stack holds n items. Balanced pairs like "()()" keep it tiny, but that's the best case, not the worst.`}},{emoji:"🏥",title:"Priority queues: not a queue at all",explain:{what:"A priority queue always hands back the item with the smallest (or largest) priority, ignoring the order items arrived in.",how:"Each item carries a priority number. Removing gives the most urgent item; a naive list scan does this in O(n), a heap in O(log n).",why:"Some problems need 'most urgent next', not 'oldest next'. Treating a priority queue like a FIFO queue (or vice versa) gives different, wrong answers."},body:`A **priority queue** has "queue" in its name, but it does **not** follow the shop-line rule. It always hands back the item with the **smallest** (or largest) **priority**, **regardless of arrival order**. A priority is a number saying how urgent or important something is.

Think of a hospital emergency room. 🏥 The most urgent patient is seen next, even if they arrived last. Someone with a sprained ankle who came in at 9:00 waits while someone with chest pains who arrived at 9:30 goes straight in.

| | FIFO queue | Priority queue |
|---|---|---|
| hands back | the **oldest** item | the **smallest-priority** (most urgent) item |
| arrival order | is the rule | is ignored |
| typical cost | O(1) per operation | O(log n) per push or pop |

Same three tasks, two structures:

\`\`\`text
arrive:  "write report" (priority 3), "fix outage" (1), "reply to email" (2)

FIFO queue gives:      write report, fix outage, reply to email   (arrival order)
priority queue gives:  fix outage, reply to email, write report   (priority order)
\`\`\`

Same items, **different structure, different answer**.

**How would you build one?** The naive way keeps a plain list and scans it for the minimum every time you remove. Scanning n items is O(n) per removal. For a million tasks, that's a million checks per removal. 😩

The proper structure is called a **heap**, and it brings each push and pop down to O(log n): about 20 steps for a million items. Next bite: how. ⛰️`,words:["priority queue","priority"],quiz:{q:"Tasks arrive in order: A (priority 5), B (priority 2), C (priority 8). Which comes out first from a smallest-first priority queue?",options:["A","B","C"],answer:1,why:"A priority queue ignores arrival order and returns the smallest priority: B (2). A FIFO queue would return A, the first to arrive."}},{emoji:"⛰️",title:"Heaps: the smallest is always on top",explain:{what:"A heap is a tree of items, stored in a list, where every parent is smaller than or equal to its children, so the smallest is always at the top.",how:"Push adds at the bottom and swaps upward; pop moves the last item to the top and swaps it downward. Each travels one path, and the tree has only about log n levels.",why:"It gives O(1) peek at the minimum and O(log n) push and pop: about 20 steps for a million items, instead of scanning all of them."},body:`A **heap** is a **tree**-shaped arrangement of items: like a family tree, each item (a **parent**) has up to two items below it (its **children**). It's stored inside an ordinary list. The one rule:

> **Every parent is smaller than or equal to its children.**

That rule guarantees the **smallest item is always at the very top**, index 0. 🏔️ So peeking at the minimum is **O(1)**.

\`\`\`text
            1            ← index 0: always the smallest
          /   \\
         3     2
        / \\   /
       7   4 5
stored as the list: [1, 3, 2, 7, 4, 5]
\`\`\`

Check the rule: 1 ≤ 3 and 1 ≤ 2 ✅; 3 ≤ 7 and 3 ≤ 4 ✅; 2 ≤ 5 ✅. Notice the heap is **not** fully sorted (3 comes before 2 in the list). It only promises that the top is the smallest, and that's all a priority queue needs.

**Push and pop are O(log n).** When you push, the new item goes at the bottom and swaps upward past any bigger parent until the rule holds. When you pop the top, the last item moves to the top and sinks down, swapping with its smaller child, until the rule holds. Either way, **one item travels up or down one path**.

How long is a path? Each **level** of the tree holds twice as many items as the level above: 1, 2, 4, 8, 16... So n items need only about **log n levels**:

| n items | levels, about log n |
|---|---|
| 1,000 | 10 |
| 1 million | 20 |
| 1 billion | 30 |

A million-item heap: about 20 swaps per push or pop, instead of a million-item scan. 🤯`,words:["heap","tree","parent","child","level"],quiz:{q:"A heap holds 1 million items. Roughly how many swaps can one pop need?",options:["About 20","1 million","About 500,000"],answer:0,why:"The item sinks down one path, and the tree is only about log n = 20 levels tall. That's why heap operations are O(log n)."}},{emoji:"🐍",title:"Heaps in Python: heapq",explain:{what:"Python's heapq module turns a plain list into a min-heap: heappush adds, heappop removes the smallest, both O(log n).",how:"Store (priority, task) tuples. Tuples compare by their first value, so the smallest priority pops first. Negate priorities for largest-first; add an arrival counter to break ties fairly.",why:"It's the ready-made priority queue in Python, and knowing the negation and tie-break tricks covers the usual interview follow-ups."},body:`Python's heap tools live in the **heapq** module:

\`\`\`python
import heapq

tasks = []
heapq.heappush(tasks, (3, "write report"))
heapq.heappush(tasks, (1, "fix outage"))
heapq.heappush(tasks, (2, "reply to email"))
print(heapq.heappop(tasks))   # shows: (1, 'fix outage')
print(heapq.heappop(tasks))   # shows: (2, 'reply to email')
\`\`\`

- \`import heapq\` brings in the module. heapq works on a **plain list**, so \`tasks = []\` starts an empty heap.
- \`heapq.heappush(tasks, item)\` adds an item and restores the heap rule: O(log n).
- Each item is a **tuple**: a fixed group of values in round brackets, here \`(priority, task)\`. Python compares tuples **by their first value first**, so the smallest priority number comes out first.
- \`heapq.heappop(tasks)\` removes and returns the smallest: O(log n).

heapq is a **min-heap**: smallest first. Want **largest** first? Push the priority as a **negative** number, like \`(-score, name)\`. The biggest score becomes the most negative number, which is the smallest, so it comes out first. 🔄

Had the same three tasks gone into a deque, \`popleft\` would return \`"write report"\` first, because it **arrived** first. Same items, different structure, different answer.

**Ties:** if two tasks share a priority, heapq compares the *next* value in the tuple, and ignores arrival order. If arrival order should break ties, add a counter: \`(priority, arrival_number, task)\`.`,words:["heapq","heappush","heappop","tuple","min-heap"],quiz:{q:"You want the HIGHEST score first using heapq. What do you push?",options:["(-score, name)","(score, name)","(name, score)"],answer:0,why:"heapq always pops the smallest. Negating makes the highest score the most negative, so it pops first. Putting name first would sort alphabetically."}},{emoji:"🔀",title:"Which one when?",explain:{what:"How to choose: a stack for newest-first, a FIFO queue for oldest-first (BFS, fairness), a heap for most-important-first (repeated min or max).",how:"Ask what should come out next. Newest → stack. Oldest → deque. Smallest or largest → heapq with (priority, ...) tuples.",why:"The structures give different orders, so the wrong choice gives wrong answers, such as BFS no longer exploring level by level, not merely slower ones."},body:`Now the decision that interviewers really care about.

**Use a FIFO queue (deque) when arrival order is what matters:**
- **BFS**, where nearer things must be handled before farther ones,
- serving requests fairly, first come first served,
- holding messages in the order they were sent.

**Use a heap when you repeatedly need the minimum or maximum:**
- the next event by time (whatever happens soonest),
- the k largest items,
- **Dijkstra's algorithm** (an **algorithm** is a step-by-step recipe; this one finds shortest routes on a map where roads have different lengths), which always continues from the closest unfinished place,
- scheduling by urgency.

**Use a stack when the most recent thing must come first:** undo, brackets, DFS.

| Situation | Structure | Why |
|---|---|---|
| undo button | stack | most recent first |
| support tickets in arrival order | FIFO queue (deque) | first come, first served |
| always the most severe ticket next | heap, with \`(-severity, arrival_number, ticket)\` | biggest severity, regardless of arrival |
| visit friends-of-friends, closest first | FIFO queue | that's BFS |

⚠️ **Choosing wrongly gives wrong behaviour, not just slow behaviour.** For example, BFS run with a heap ordered by place name would no longer explore level by level, so its "fewest steps" answers would be **wrong**. And a "most severe first" system built on a FIFO queue would make a critical ticket wait behind a hundred trivial ones. 🚨

So before choosing, ask: *"What should come out next: the newest, the oldest, or the most important?"* Newest → stack. Oldest → queue. Most important → heap.`,words:["algorithm","Dijkstra's algorithm"],quiz:{q:"You must always handle the support ticket with the highest severity next. Which structure?",options:["A stack","A FIFO queue","A heap (priority queue)"],answer:2,why:"You repeatedly need the maximum severity regardless of arrival, which is exactly a heap's job. A FIFO queue would serve by arrival time instead."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Using `list.pop(0)` (or `list.insert(0, x)`) for a queue.** It works on small tests, so it slips through. Interviewers watch for it. **Fix:** `deque.popleft()` and `deque.append()`.\n2. **Popping or peeking an empty stack.** `[].pop()` raises IndexError. **Fix:** always check `if stack:` first, as `is_balanced` does with `not stack or ...`.\n3. **Forgetting the final emptiness check.** In bracket matching, `"((("` never triggers a mismatch, so without `return not stack` it would wrongly pass. **Fix:** the stack must be empty at the end.\n4. **Thinking a priority queue is FIFO.** heapq ignores arrival order. **Fix:** if ties should go by arrival, add a counter: `(priority, arrival_number, item)`.\n5. **Using the front of a list as the stack top.** `insert(0, x)` and `pop(0)` are both O(n). **Fix:** the top of a list-based stack is the **end**.\n6. **Reading the middle of a deque in a loop.** `d[i]` near the middle of a deque is O(n), because it must walk along the chain of blocks. **Fix:** if you need fast access to any position, use a list. 🎯',words:[],quiz:{q:"A teammate's queue passes all tests with 20 items but crawls with millions. What's the most likely cause?",options:["They used deque.popleft()","They used list.pop(0), which shifts every item on each dequeue","They checked if the queue was empty"],answer:1,why:"pop(0) is O(n) per dequeue, so draining n items is O(n²): invisible at 20 items, catastrophic at millions. deque.popleft() is O(1)."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Stacks and queues are rarely the whole question; they're the **tool inside the answer**:
- **Valid Parentheses** is the classic stack warm-up.
- Any *"handle things in arrival order"* or *"fewest steps"* question (BFS) needs a **queue**.
- *"Top k"*, *"next earliest"*, *"combine k sorted lists into one"* need a **heap**.
- Another stack family, the **monotonic stack** (a stack kept in increasing or decreasing order), solves *"next greater element"* questions. It's worth learning right after this.

**What to say out loud:**
- *"Brackets close in reverse order of opening, which is last in, first out, so I'll use a stack."*
- *"I'll use collections.deque for the queue, because list.pop(0) shifts every element and would make the loop O(n²)."*
- *"I need the smallest item repeatedly, not the oldest, so this is a heap, O(log n) per operation, not a FIFO queue."*

**Follow-ups to expect:**

| They ask | You say |
|---|---|
| "What's the space cost of the bracket check?" | O(n) in the worst case: all openers. |
| "What about other characters in the string?" | Ignore anything that isn't a bracket; the code already does. |
| "Can you build a queue from two stacks?" | Yes: push onto one; to dequeue, pour it into the other (reversing the order) and pop. Each item moves once, so it's O(1) on average. |
| "How do you get the largest from heapq?" | Negate the priority. |`,words:["monotonic stack"],quiz:{q:"An interviewer asks why you didn't use a plain list as your BFS queue. Best answer?",options:[`"Lists can't hold many items."`,'"list.pop(0) shifts every remaining item, so draining the queue would be O(n²); deque.popleft() is O(1)."','"BFS needs a stack."'],answer:1,why:"It names the exact cost and the fix. BFS needs a FIFO queue, and deque is the right way to build one in Python."}},{emoji:"🏁",title:"Recap: newest, oldest or most important?",body:"- 🥞 **Stack = LIFO**: push, pop and peek at the top, all **O(1)**. A Python list does this with `append`, `pop()` and `[-1]`.\n- 🚶 **Queue = FIFO**: add at the back, remove from the front. Use **`collections.deque`** for O(1) `append` and `popleft`.\n- 🐌 **`list.pop(0)` shifts every remaining element**: O(n) per dequeue and **O(n²)** to drain n items.\n- ✅ A list is fine **as a stack**, because the **end** is cheap; it's the **front** that's expensive.\n- 🧩 **Bracket matching is LIFO**: push openers; on a closer, fail if the stack is **empty** or the popped opener **doesn't match**; at the end the stack **must be empty**. **O(n) time, O(n) worst-case space.**\n- 🏥 A **priority queue** returns the smallest (or largest) item **regardless of arrival**, using a **heap** at **O(log n)** per push or pop.\n- 🔀 Use **FIFO for BFS and fair order**, a **heap for repeated min or max**. Mixing them up gives **wrong answers**, not just slow ones.\n\nNext up: the **✅ Check** step. Push on! 🥞",words:[],quiz:{q:"Which pairing is correct?",options:["Stack: list append and pop() are O(1); queue: deque append and popleft are O(1)","Queue: list.pop(0) is O(1)","Priority queue: returns items in arrival order"],answer:0,why:"That's the core rule: list for stacks, deque for queues. pop(0) is O(n), and a priority queue ignores arrival order."}}],glossary:[{term:"program",meaning:"A set of instructions that a computer follows to do a job."},{term:"stack",meaning:"A collection where you add and remove only at the top, so the last item in is the first out (LIFO)."},{term:"queue",meaning:"A collection where you add at the back and remove from the front, so the first item in is the first out (FIFO)."},{term:"undo",meaning:"The feature that reverses your most recent change, then the one before, and so on."},{term:"data structure",meaning:"A way of organising information in a computer's memory so that certain jobs are fast."},{term:"memory",meaning:"Where a computer keeps the information it is working on."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"An ordered row of items, written in Python with square brackets, stored in numbered slots with no gaps."},{term:"variable",meaning:"A name that holds a value, like a labelled box."},{term:"index",meaning:"An item's position number in a list, counting from 0. Index -1 means the last item."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"Big-O",meaning:"A short way of writing how work grows with the number of items, such as O(1) or O(n)."},{term:"n",meaning:"Shorthand for 'how many items there are'."},{term:"O(1)",meaning:"'Constant': a fixed number of steps, however many items there are."},{term:"O(n)",meaning:"'Linear': the work grows in step with the number of items."},{term:"O(n²)",meaning:"'Quadratic': the work grows like n × n. Twice the items, four times the work."},{term:"O(log n)",meaning:"'Logarithmic': the work grows very slowly, about 20 steps for a million items."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 10 for a thousand, 20 for a million."},{term:"append",meaning:'Adds an item to the end of a list (or the back of a deque): jobs.append("scan").'},{term:"pop",meaning:"Removes and returns an item from a list: pop() takes the last item, pop(0) the first."},{term:"amortised",meaning:"Averaged over many operations: an occasional slow step is shared out across many fast ones."},{term:"shift",meaning:"When items move one slot along in a list to fill a gap or make room."},{term:"top",meaning:"The one end of a stack where items are added and removed."},{term:"LIFO",meaning:"Last in, first out: the most recently added item is removed first, like a pile of plates."},{term:"push",meaning:"To add an item to the top of a stack."},{term:"peek",meaning:"To look at the top (or front) item without removing it."},{term:"DFS",meaning:"Depth-first search: exploring by going as deep as possible down one path before backing up. It uses a stack."},{term:"empty list",meaning:"A list with no items in it, written []."},{term:"error",meaning:"A message Python gives when it can't do what you asked; the program stops unless the error is handled."},{term:"IndexError",meaning:"The error for asking for a position that doesn't exist, such as popping from an empty list."},{term:"if",meaning:"Python's word for 'only do the indented lines below when this is true'."},{term:"False",meaning:"Python's value for 'no'. An empty list counts as False in an if test."},{term:"else",meaning:"Python's word for 'otherwise': its lines run when the if test was false."},{term:"insert",meaning:"Puts an item at a chosen position in a list, shifting later items along: insert(0, x) puts x at the front."},{term:"FIFO",meaning:"First in, first out: the item that has waited longest is removed first, like a shop line."},{term:"enqueue",meaning:"To add an item to the back of a queue."},{term:"dequeue",meaning:"To remove the item at the front of a queue."},{term:"front",meaning:"The end of a queue where items are removed: the item that has waited longest."},{term:"back",meaning:"The end of a queue where new items join."},{term:"BFS",meaning:"Breadth-first search: exploring level by level, nearest things first. It needs a FIFO queue."},{term:"deque",meaning:"Short for double-ended queue (said 'deck'): a Python structure that adds and removes at both ends in O(1)."},{term:"collections",meaning:"A module that comes with Python and provides extra containers such as deque."},{term:"module",meaning:"A ready-made bundle of extra Python tools that you bring in with import."},{term:"import",meaning:"Python's word for bringing in tools from a module: from collections import deque."},{term:"popleft",meaning:"The deque tool that removes and returns the front item in O(1)."},{term:"len",meaning:"A Python tool that counts the items in a list or deque: len([1, 2]) is 2."},{term:"string",meaning:'Text in a program, written in quote marks, like "{[()]}".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"balanced",meaning:"Said of brackets when every opener is closed by the matching closer in the right order."},{term:"opener",meaning:"An opening bracket: (, [ or {."},{term:"closer",meaning:"A closing bracket: ), ] or }."},{term:"def",meaning:"The Python word that starts creating a function, as in def is_balanced(s):"},{term:"function",meaning:"A named, reusable recipe of instructions. It takes inputs and hands back a result."},{term:"dictionary",meaning:'A collection of labelled values in curly brackets, like {")": "("}. You look a value up by its label.'},{term:"for loop",meaning:"A loop written for x in something: that runs the indented lines once for each item."},{term:"in",meaning:`Python's word for asking 'is this item one of these?', as in ch in "([{".`},{term:"elif",meaning:"Short for 'else if': a check that runs only when the previous if test was false."},{term:"!=",meaning:`Python's 'is not equal to' check: "(" != "[" is True.`},{term:"not",meaning:"Python's word that flips True to False and False to True. not stack is True when the stack is empty."},{term:"or",meaning:"Python's word meaning 'either is enough'. It checks the left side first and skips the right if the left is already True."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"True",meaning:"Python's value for 'yes'."},{term:"worst case",meaning:"The input that makes something take the most time or memory."},{term:"space",meaning:"Here: the extra memory a piece of code needs, also measured with Big-O."},{term:"priority queue",meaning:"A collection that always hands back the item with the smallest (or largest) priority, whatever order items arrived in."},{term:"priority",meaning:"A number saying how urgent or important an item is."},{term:"heap",meaning:"A tree-shaped arrangement, stored in a list, where every parent is no bigger than its children, so the smallest is always on top."},{term:"tree",meaning:"A branching arrangement of items, like a family tree, with one item at the top and others below it."},{term:"parent",meaning:"In a tree, an item with items directly below it."},{term:"child",meaning:"In a tree, an item directly below another item (its parent)."},{term:"level",meaning:"One row of a tree. Each level holds about twice as many items as the one above."},{term:"heapq",meaning:"Python's module of heap tools, which works on a plain list."},{term:"heappush",meaning:"The heapq tool that adds an item to a heap in O(log n)."},{term:"heappop",meaning:"The heapq tool that removes and returns the smallest item in O(log n)."},{term:"tuple",meaning:'A fixed group of values in round brackets, like (1, "fix outage"). Tuples compare by their first value first.'},{term:"min-heap",meaning:"A heap that keeps the smallest item on top. Python's heapq is a min-heap."},{term:"algorithm",meaning:"A step-by-step recipe for solving a problem."},{term:"Dijkstra's algorithm",meaning:"A recipe for finding shortest routes when roads have different lengths. It uses a heap."},{term:"monotonic stack",meaning:"A stack kept in increasing or decreasing order, used for 'next greater element' questions."}]};export{e as default};
