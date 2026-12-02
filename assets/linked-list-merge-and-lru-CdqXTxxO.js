const e={id:"linked-list-merge-and-lru",unitId:"linked-lists",order:3,title:"Merging, splicing and the LRU cache",summary:"The second tier of linked-list questions combines lists with each other or with another data structure. Merging two sorted lists is done by splicing existing nodes behind a dummy head, merging k lists uses a heap so the smallest head is found in O(log k), and an LRU cache pairs a dictionary with a doubly linked list so both get and put are O(1). This lesson builds all three and draws the references at every step.",keyPoints:["Dummy head plus a tail reference: attach the chosen node at tail.next and advance tail; return dummy.next.","Merge two sorted lists by splicing existing nodes: O(n + m) time, O(1) extra space, no new nodes; use <= so equal values keep their order (stable).","When one list runs out, the rest of the other is already sorted, so tail.next = remainder finishes in one step.","Merge k lists: a heap holds one node per list as (value, list index, node), so the global minimum costs O(log k); total O(N log k) versus O(N * k) for merging one list at a time.","The list index in the heap tuple is a tiebreaker so Python never has to compare two Node objects.","LRU cache: a dict maps key to node for O(1) lookup; a doubly linked list keeps recency order so the least recently used node is at one end for O(1) eviction.","The list must be doubly linked so a node in the middle can be unlinked in O(1) and moved to the front; neither structure alone gives O(1) get and put.","collections.OrderedDict does the same job in a few lines with move_to_end and popitem(last=False); know both and say which you are using."],body:"",resources:[{title:"NeetCode: LRU Cache",url:"https://neetcode.io/problems/lru-cache",type:"practice",free:!0},{title:"Python docs: collections.OrderedDict",url:"https://docs.python.org/3/library/collections.html#collections.OrderedDict",type:"article",free:!0},{title:"GeeksforGeeks: LRU cache implementation",url:"https://www.geeksforgeeks.org/lru-cache-implementation/",type:"article",free:!0}],video:{youtubeId:"7ABFKPK2hD4",title:"LRU Cache - Twitch Interview Question - Leetcode 146",channel:"NeetCode"},check:[{q:"Explain why an LRU cache needs both a hash map and a doubly linked list, and what each structure contributes.",rubric:["The map gives O(1) lookup from key to node","The doubly linked list keeps recency order so the least recently used item is at one end for O(1) eviction","Doubly linked is required so a node can be unlinked from the middle in O(1) and moved to the front","Neither structure alone achieves O(1) for get and put together"]},{q:"When merging two sorted linked lists, why splice nodes instead of copying values, and why attach the leftover list in one step?",rubric:["Splicing reuses existing nodes, so extra space is O(1) and node identity is preserved","Copying values would allocate n plus m new nodes","When one list runs out, the other is already sorted, so tail.next equals the remainder finishes in O(1)","Using <= when comparing keeps the merge stable"]},{q:"For merging k sorted lists, explain why a heap is used and what the complexity is compared with merging pairs naively.",rubric:["The heap holds one node from each list so the global minimum is found in O(log k) instead of scanning k heads","Each of the N total nodes is pushed and popped once, giving O(N log k)","Merging list 1 with 2, then with 3 and so on reprocesses early nodes repeatedly, O(N * k) in the worst case","Store a tiebreaker such as list index in the heap tuple so nodes are never compared directly"]}],bites:[{emoji:"🎢",title:"Two lines, one gate, and a very small desk",body:`**Scene 1.** At a theme park, two lines of people are waiting, each already sorted by ticket number. The gates are about to merge them into **one** line that must stay sorted. Do you print new tickets? Ask everyone to step out and re-join? No! You look at the **front person** of each line, wave the one with the lower number through, and repeat. When one line is empty, everyone left in the other line just walks through in the order they're already standing. 🎟️

**Scene 2.** Your desk can hold only **three** files. Each time you use a file, it goes on top of the pile. When you need a fourth file and the desk is full, you send back the one at the **bottom**: the one you used longest ago. To do this fast you need two things: a way to find any file on the desk **instantly**, and a way to keep the pile **in order of last use**. 🗂️

Scene 2 is a **cache**: a small, fast store of things you used recently, so you don't have to fetch them again from somewhere slow. The "throw out whatever was used longest ago" rule is called **LRU**, short for *least recently used*. Building an LRU cache is one of the most common design questions in a coding **interview** (a job interview where you solve programming puzzles out loud while an engineer watches).

**In this lesson you'll learn to:**
- merge two sorted chains by re-linking the items that already exist (Scene 1),
- merge **many** sorted chains at once with a clever helper called a heap,
- build an LRU cache from two tools working together (Scene 2),

and explain how fast each one is, with reasons an interviewer wants to hear. Every word gets explained as we go. 🚀`,words:["cache","LRU","interview"],quiz:{q:"In the theme-park merge, what happens when one line runs out?",options:["Everyone in the other line has to be re-sorted","The rest of the other line walks through as it is, because it's already in order","The gates close"],answer:1,why:"The remaining line was sorted from the start, so nobody needs to be compared again. They just follow on in the order they're standing. The same trick finishes a list merge in one step."}},{emoji:"🔗",title:"Linked lists in one minute",explain:{what:"A linked list is a chain of nodes; each node holds a value and an arrow to the next node, and the last arrow points to None.",how:"You keep the head. To reach any other node you start at the head and follow arrows one by one.",why:"Rearranging a linked list only means changing a few arrows, never shifting lots of items, which is exactly what merging and the LRU cache need."},body:`A computer's **memory** is where it keeps information while it works: a huge street of tiny numbered boxes. The usual way to store a list is an **array**: items packed side by side in memory and numbered from 0. An item's number is its **index**.

A **linked list** is different. Its items can be scattered anywhere in memory. Each item lives in a small package called a **node**, which holds:

1. a **value** (the data itself, like the number 4), and
2. an arrow to the **next** node.

The first node is the **head**. The last node is the **tail**, and its arrow points to **\`None\`**, which is **Python**'s word for *"nothing here"*. (Python is the programming language, a set of words and rules for giving a computer instructions, that this course uses.)

\`\`\`text
head -> [1] -> [4] -> [7] -> None
\`\`\`

It's like a treasure hunt 🗺️: each clue tells you where the next clue is. To reach the third node you start at the head and follow two arrows.

Why do linked lists matter for this lesson? Because rearranging a linked list doesn't mean moving values around. You just **change arrows**. Merging two lists, moving a file to the top of the pile, throwing out the oldest file: each is a handful of arrow changes. That's what makes these techniques fast. ⚡`,words:["memory","array","index","linked list","node","value","head","tail","None","Python"],quiz:{q:"How do you reach the third node of a linked list?",options:["Jump straight to index 2","Start at the head and follow two arrows","Start at None and walk backwards"],answer:1,why:"Nodes are scattered in memory, so there's no position to jump to. From the head, one arrow gets you to node 2 and a second arrow gets you to node 3."}},{emoji:"🧱",title:"Arrows are references; nodes come from a blueprint",explain:{what:"A reference (or pointer) is what a Python name or arrow really holds: a link to an object. A Node is an object with two attributes, `val` and `next`.",how:"The `class Node` blueprint describes the two slots. `Node(4, b)` runs `__init__`, which stores 4 in `val` and the reference `b` in `next`.",why:"Merging and the LRU cache work by changing `next` (and later `prev`) references so existing nodes form a new order. No values are ever copied."},body:"In **code** (instructions written for a computer), a **variable** is a name label stuck on a piece of data, like `x = 5`. In Python, a variable doesn't hold a copy of the data: it holds a **reference**, a link to where the thing lives. The thing itself is an **object** (any piece of data Python keeps in memory). Programmers also call a reference a **pointer**, because it points at an object. So `tail.next = a` makes `tail`'s arrow point at **the very same node** `a`, not a copy of it.\n\nTo make nodes we write a **class**: a blueprint for making objects of one kind, like a cookie cutter. 🍪\n\n```python\nclass Node:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n```\n\n- `class Node:` starts a blueprint called `Node`.\n- `def` starts a **function**: a named, reusable recipe of instructions. The special one called `__init__` runs automatically every time a new node is made, to set it up.\n- `self` means *\"the node being made right now\"*.\n- `next=None` is a **default value**: if you don't say what comes next, it's `None`.\n- `self.val = val` stores the value in the node; `self.next = next` stores the arrow. A named slot inside an object, like `val` or `next`, is called an **attribute**, and you read it with a dot: `node.val`.\n\nSo `Node(4, b)` makes a node holding 4 whose arrow points at whatever `b` refers to. Anything after a `#` in code is a **comment**: a note for humans that the computer ignores.",words:["code","variable","reference","object","pointer","class","function","def","__init__","self","default value","attribute","comment"],quiz:{q:"After `tail.next = a`, what does `tail.next` refer to?",options:["A fresh copy of node a","The very same node object as `a`","The value stored in a"],answer:1,why:"Assigning a reference links to the same object; nothing gets copied. That's why we can rearrange existing nodes without making new ones."}},{emoji:"🚶",title:"Two little helpers: build and to_list",explain:{what:"Two helper functions: `build` turns a Python list into a linked list, and `to_list` walks a linked list and collects its values.",how:"`build` goes through the values backwards, putting each new node in front. `to_list` starts at the head, saves each value and follows `next` until it reaches None.",why:"They let us test every technique in one line, like `to_list(merge_two(build([1, 4]), build([2])))`, and walking with `head = head.next` is the basic move of all linked-list code."},body:'To test our code we need to turn ordinary values into a linked list, and back again.\n\n```python\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = Node(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head is not None:\n        out.append(head.val)\n        head = head.next\n    return out\n\nprint(to_list(build([1, 4, 7])))   # shows: [1, 4, 7]\n```\n\n**`build`** line by line:\n- `head = None`: start with an empty chain.\n- A **loop** repeats instructions. A **for loop**, `for v in ...:`, runs the indented lines once for each item, naming the current one `v`.\n- `reversed(values)` gives the values backwards: 7, 4, 1.\n- `head = Node(v, head)` puts a new node in **front** of the chain so far. After 7: `[7]`. After 4: `[4] -> [7]`. After 1: `[1] -> [4] -> [7]`. That\'s why we go backwards.\n- `return head` hands the finished chain back to whoever used the function.\n\n**`to_list`** line by line:\n- `out = []` makes an empty Python **list** (an ordinary ordered collection written in square brackets).\n- A **while loop** keeps repeating as long as its condition is true. **`is`** asks *"is this the very same object?"*, so `head is not None` means *"head is on a real node"*.\n- `out.append(head.val)`: **append** adds an item to the end of a Python list.\n- `head = head.next` steps forward one node.\n\n`print(...)` shows the result on the screen.',words:["loop","for loop","reversed","return","list","while loop","is","append","print"],quiz:{q:"What does `to_list(build([3, 9]))` give?",options:["[9, 3]","[3, 9]","[3]"],answer:1,why:"`build` processes 9 first and then puts 3 in front of it, so the chain is 3 -> 9. `to_list` walks from the head, collecting 3 then 9."}},{emoji:"📈",title:"Big-O in two minutes",explain:{what:"Big-O describes how the work (time) or memory (space) grows as the input grows.",how:"Count the steps on a small example, then see how the count changes with size: fixed is O(1), in step with n is O(n), one pass over two lists is O(n + m).",why:"It lets you compare approaches on paper and predict what happens at a billion items, and interviewers expect both time and extra space for every answer."},body:`Interviewers always ask *"how fast is it, and how much memory does it use?"*. Seconds depend on the machine, so programmers ask: **as the input gets bigger, how does the work grow?** The answer is written in **Big-O** (said "big oh").

We'll use letters for sizes:
- **n** = how many nodes are in the first list,
- **m** = how many are in the second list.

Labels you need today:
- **O(1)**: a fixed amount of work, no matter how big the lists are.
- **O(n)**: work that grows in step with n. Walking a 3-node list takes 3 steps; a 1,000-node list, 1,000 steps.
- **O(n + m)**: walking through **both** lists once. Lists of 3 and 4 nodes: 7 steps.

Big-O also describes memory. **Extra space** means memory used on top of the input itself. Keeping two or three names costs the same whether the lists hold 10 nodes or 10 billion: **O(1) extra space**. Making a brand-new node for each of the n + m values costs **O(n + m) extra space**.

At a millionth of a second per step:

| Nodes | O(1) | O(n) |
|---|---|---|
| 1,000 | 1 step | 1,000 steps (instant) |
| 1 million | 1 step | 1 million steps (1 second) |
| 1 billion | 1 step | 1 billion steps (about 17 minutes) |

Later we'll meet **capital N** for the total nodes across *many* lists and **k** for how many lists there are. Same idea, more letters. 🔤`,words:["Big-O","n","m","O(1)","O(n)","O(n + m)","extra space","capital N","k"],quiz:{q:"You merge a 300-node list with a 700-node list, touching each node once. How many steps, roughly?",options:["1,000","300","210,000"],answer:0,why:"Touching each node once is n + m = 300 + 700 = 1,000 steps: O(n + m). 210,000 would be 300 × 700, which you'd only get by comparing every node with every other node."}},{emoji:"🪝",title:"The dummy head trick",explain:{what:"A dummy head is a throwaway node placed before the real start of a chain you're building, plus a `tail` name on the chain's last node.",how:"Attach each node with `tail.next = node`, then move `tail = node`. At the end, return `dummy.next`, which is the real first node.",why:"The first node is attached exactly like every other node, so there's no special empty-chain check, and fewer places for mistakes."},body:`When you build a new chain, the **first** node is awkward: there's nothing before it to hook it onto. You'd need a special *"if the chain is still empty..."* check, and special checks are where mistakes hide.

The fix is a **dummy head**: a throwaway placeholder node placed before the real head. 🪝 Think of it like the hook on a coat rack: it isn't a coat, it's just something to hang the first coat on.

We also keep a name called \`tail\` that always points at the **last** node of the chain we're building. Then **every** node, including the first, is attached exactly the same way:

1. \`tail.next = node\` hooks the node on the end.
2. \`tail = node\` moves \`tail\` onto it, ready for the next one.

At the end, the real chain starts at \`dummy.next\`, so that's what we return. The dummy itself is thrown away.

\`\`\`python
dummy = Node(0)
tail = dummy
for v in [5, 6, 7]:
    tail.next = Node(v)
    tail = tail.next
print(to_list(dummy.next))   # shows: [5, 6, 7]
\`\`\`

- \`dummy = Node(0)\`: the placeholder. Its value (0) is never used.
- \`tail = dummy\`: the chain is "empty", so the last node is the dummy.
- Inside the loop: hook a new node on, then move \`tail\` forward.
- \`dummy.next\` skips the placeholder and gives the real chain.

\`\`\`text
start      dummy
after 5    dummy -> [5]
after 6    dummy -> [5] -> [6]
after 7    dummy -> [5] -> [6] -> [7]      return dummy.next = [5]
\`\`\``,words:["dummy head"],quiz:{q:"You built a chain behind a dummy head. What should the function return?",options:["`dummy`","`tail`","`dummy.next`"],answer:2,why:"The dummy is only a placeholder; the real chain starts right after it, at `dummy.next`. `tail` is the last node, not the first."}},{emoji:"🤝",title:"Merging two sorted lists: the code",explain:{what:"Merging two sorted linked lists into one sorted list by splicing: re-linking the existing nodes behind a dummy head.",how:"While both lists have nodes, compare their fronts, attach the smaller (or equal one from `a`) at `tail.next`, and advance. When one runs out, attach the other's leftover chain in one step. Return `dummy.next`.",why:"Each node is attached once, so it's O(n + m) time, and only `dummy` and `tail` are extra, so O(1) extra space. No new nodes are made."},body:"A list is **sorted** when its values are in order, smallest to largest. To **merge** two sorted lists means to combine them into one sorted list. We'll **splice** them: re-linking the **existing** nodes into a new order by changing their `next` arrows, instead of copying values into new nodes. Just like the theme-park gate. 🎟️\n\n```python\ndef merge_two(a, b):\n    dummy = Node(0)\n    tail = dummy\n    while a is not None and b is not None:\n        if a.val <= b.val:\n            tail.next = a\n            a = a.next\n        else:\n            tail.next = b\n            b = b.next\n        tail = tail.next\n    tail.next = a if a is not None else b\n    return dummy.next\n\nprint(to_list(merge_two(build([1, 4, 7]), build([2, 3, 8]))))   # shows: [1, 2, 3, 4, 7, 8]\nprint(to_list(merge_two(None, build([5]))))                     # shows: [5]\n```\n\nLine by line:\n- `dummy` and `tail`: the merged chain is built behind the placeholder.\n- `while a is not None and b is not None:` while **both** lists still have a front person, compare them. (`and` means both must be true.)\n- **`if`** runs the indented lines only when its condition is true; **`else`** runs its lines when it's false.\n- `a.val <= b.val`: **`<=`** means *\"less than or equal to\"*. If `a`'s front is smaller **or equal**, hook that very node on (`tail.next = a`) and move `a` to its next node.\n- Otherwise, do the same with `b`.\n- `tail = tail.next`: the node just attached is now the last one.\n- After the loop one list is empty. `tail.next = a if a is not None else b` means *\"attach `a` if anything's left in it, otherwise attach `b`\"*: the whole leftover chain in **one** step.\n- `return dummy.next`: the real head.\n\nThe second test shows an empty first list works too: the loop never runs, and the leftover `b` gets attached.",words:["sorted","merge","splice","if","else","<="],quiz:{q:"Comparing fronts, `a` shows 4 and `b` shows 4. Which node is attached?",options:["The one from `a`, because the test is `<=`","The one from `b`","Both at once"],answer:0,why:"`a.val <= b.val` is true when they're equal, so `a`'s node goes first. We'll see in a moment why that choice matters."}},{emoji:"🎬",title:"Watch the merge, step by step",explain:{what:"A full trace of `merge_two` on [1, 4, 7] and [2, 3, 8].",how:"Each round compares the two front values, hooks the smaller node onto the merged chain, and moves that list's front forward. When `a` runs out, node 8 is attached in one step.",why:"Tracing by hand shows exactly why it's O(n + m): each node is attached once, and the leftover chain costs one step, not one per node."},body:"Let's trace `merge_two([1, 4, 7], [2, 3, 8])`. Each row shows one comparison, then the chains afterwards.\n\n```text\nstart     merged: dummy                      a: [1] -> [4] -> [7]   b: [2] -> [3] -> [8]\n1 <= 2    merged: dummy -> [1]               a: [4] -> [7]          b: [2] -> [3] -> [8]\n4 >  2    merged: dummy -> [1] -> [2]        a: [4] -> [7]          b: [3] -> [8]\n4 >  3    merged: dummy -> [1] -> [2] -> [3] a: [4] -> [7]          b: [8]\n4 <= 8    merged: ... -> [3] -> [4]          a: [7]                 b: [8]\n7 <= 8    merged: ... -> [4] -> [7]          a: None                b: [8]\na ran out: tail.next = b\n          merged: dummy -> [1] -> [2] -> [3] -> [4] -> [7] -> [8] -> None\nreturn dummy.next\n```\n\nIn words:\n1. 1 vs 2: 1 is smaller, so node 1 is hooked on and `a` moves to 4.\n2. 4 vs 2: 2 is smaller, so node 2 is hooked on and `b` moves to 3.\n3. 4 vs 3: 3 wins, `b` moves to 8.\n4. 4 vs 8: 4 wins, `a` moves to 7.\n5. 7 vs 8: 7 wins, `a` moves to `None`.\n6. `a` is empty, so the loop stops. `tail.next = b` hooks on node 8 (and anything after it, if there were more).\n\nCount it: **six nodes, six attachments**, and the last attachment would have hooked on the *entire* rest of `b` however long it was. Apart from the dummy, **not one new node** was made. The arrows were simply re-pointed. 🧵\n\nNotice also that `tail` was always on the newest node; if we'd forgotten `tail = tail.next`, every attachment would overwrite the previous one.",quiz:{q:"Merging [1, 2] with [5, 6, 7, 8]: how many comparisons happen before the leftover is attached?",options:["2","6","4"],answer:0,why:"1 vs 5 (take 1), then 2 vs 5 (take 2). Now `a` is empty, so the loop stops and `tail.next = b` attaches 5, 6, 7 and 8 in one step. No more comparisons are needed."}},{emoji:"🧵",title:"Why splice, why one step, why <=",explain:{what:"Three reasons behind the merge's design: splice to save memory, attach the leftover in one step, and use <= to stay stable.",how:"Splicing re-points existing nodes instead of making n + m new ones. The leftover chain is already sorted and linked, so one assignment attaches it. `<=` takes ties from the first list.",why:"That gives O(1) extra space, keeps every node the same object (node identity), finishes the tail in O(1), and keeps equal items in their original order, which matters when nodes carry more than a number."},body:"Three design choices hide in that short function. Interviewers ask about all three.\n\n**1. Why splice instead of copying values?** The copying way makes a fresh `Node` for every value: **n + m new nodes**, so **O(n + m) extra space**. Splicing reuses the nodes that already exist, so the only extra memory is `dummy` and `tail`: **O(1) extra space**. It also **preserves node identity**: each node stays the very same object. If other code was holding a reference to, say, node 4, it still points at node 4, which is now part of the merged list. With copies, that outside reference would point at an old node that's no longer in the result.\n\n**2. Why attach the leftover in one step?** When one list runs out, the other list's remaining nodes are **already sorted** (it was sorted to begin with) and **already linked together** (their `next` arrows are intact). So `tail.next = remainder` attaches all of it with a single assignment: **O(1)**, whether 1 node or a million remain. Looping over them node by node would give the same result, just slower and with more chances for mistakes.\n\n**3. Why `<=` and not `<`?** A merge is **stable** if items with equal values keep their original relative order. Picture two lists of exam results sorted by score, where ties should keep the order they arrived in. With `<=`, a tie takes from `a` first, so `a`'s equal items stay ahead of `b`'s, matching their original order.\n\nExample: merge `[2, 5]` with `[1, 5, 9]`. Call the two fives 5a and 5b.\n\n| compare | take | merged |\n|---|---|---|\n| 2 vs 1 | 1 (from b) | 1 |\n| 2 vs 5b | 2 | 1, 2 |\n| 5a vs 5b | **5a** (`<=` is true) | 1, 2, 5a |\n| a empty | attach 5b → 9 | 1, 2, 5a, 5b, 9 |\n\nWith `<` instead, 5b would have jumped ahead of 5a. ⚖️",words:["node identity","stable"],quiz:{q:"Why can `tail.next = remainder` attach the leftover nodes in a single step?",options:["Because Python copies them very quickly","Because the leftover is always just one node","Because the leftover is already sorted and already linked, so hooking on its first node brings the rest along"],answer:2,why:"The remaining nodes are still chained together by their own `next` arrows and were sorted from the start. Pointing `tail.next` at the first one brings the whole chain. Nothing is copied, and the leftover can be any length."}},{emoji:"📚",title:"k lists: the slow ways",explain:{what:"Two naive ways to merge k sorted lists: scan every front each time, or merge the lists one by one.",how:"Scanning k fronts for each of N nodes costs N × k steps. Merging one at a time re-walks earlier nodes: 2 + 3 + ... + k lists' worth, about N × k ÷ 2 steps.",why:"Both are O(N × k), which explodes when there are many lists. Seeing where the wasted work comes from shows what a better tool must fix: finding the smallest front cheaply."},body:`Level up: now there are **k** sorted lists (say k = 1,000 lists of customer orders, each sorted by time), holding **N** nodes in total (capital N: the total across all the lists). Merge them all into one sorted list.

At every step we need the **smallest front node among all k lists**.

**Slow way 1: scan all the fronts.** Look at all k front values to find the smallest: k steps. We do that once per node, N times. Total: **N × k** steps, written **O(N × k)**.

**Slow way 2: merge one list at a time.** Merge list 1 with list 2. Then merge that result with list 3. Then with list 4... It sounds sensible, but the early nodes get walked **again at every merge**. Let's count with k = 4 lists of 3 nodes each (N = 12):

| merge | nodes walked |
|---|---|
| list 1 + list 2 | 3 + 3 = 6 |
| (result) + list 3 | 6 + 3 = 9 |
| (result) + list 4 | 9 + 3 = 12 |
| **total** | **27** |

That's 2 + 3 + 4 lists' worth of nodes, times 3 nodes per list. In general it's (2 + 3 + ... + k) × N ÷ k, which is roughly **N × k ÷ 2**. Still **O(N × k)**. The poor nodes of list 1 get walked k − 1 times! 🥵

With k = 1,000 and N = 1 million, that's about **500 million** steps. We need a smarter way to find "the smallest front" than looking at all of them. Enter the heap. ⛰️`,words:["O(N × k)"],quiz:{q:"Merging 5 lists of 2 nodes one at a time: how many nodes get walked in total?",options:["10","28","50"],answer:1,why:"Merges walk 2 + 3 + 4 + 5 lists' worth of nodes = 14 lists' worth, × 2 nodes each = 28. Just 10 would mean each node is walked only once, which this approach can't manage."}},{emoji:"⛰️",title:"Meet the heap",explain:{what:"A heap is a collection that always gives back its smallest item quickly. Python's `heapq` module provides one.",how:"It keeps a half-sorted arrangement where the smallest item is on top. `heappush` adds an item and `heappop` removes the smallest, each fixing just one path of about log k items.",why:"Finding the smallest of k items normally takes k steps; with a heap it takes about log k (10 instead of 1,000). That's exactly the speed-up merging k lists needs."},body:`A **heap** is a collection that always hands you its **smallest** item quickly. Think of a hospital waiting room 🏥 where the most urgent patient is always called next, however many people arrive.

How does it stay quick? A heap keeps items in a clever *half-sorted* arrangement: it doesn't sort everything, it only guarantees that each item is no bigger than the items "below" it. So the smallest is always on top. Adding or removing an item only needs fixing along **one path** from top to bottom, and that path is only about **log k** items long, where k is how many items the heap holds.

**log k** (short for the **logarithm** of k) means *"how many times can you halve k before reaching 1"*. Halving 1,000: 500, 250, 125, 62, 31, 15, 7, 3, 1: about **10** times. So a heap of 1,000 items needs only about 10 steps per add or remove: **O(log k)**. 🤯

Python has a ready-made heap in a **module** (a toolbox of extra code) called **\`heapq\`**. You bring a module in with **\`import\`**:

\`\`\`python
import heapq

h = []
heapq.heappush(h, 5)
heapq.heappush(h, 1)
heapq.heappush(h, 3)
print(heapq.heappop(h), heapq.heappop(h))   # shows: 1 3
\`\`\`

- \`import heapq\` brings in the heap toolbox.
- \`h = []\`: a heap starts as an empty Python list.
- \`heapq.heappush(h, x)\` adds x and quietly rearranges so the smallest stays on top.
- \`heapq.heappop(h)\` removes and returns the smallest: first 1, then 3.

This kind, smallest-on-top, is called a **min-heap**.`,words:["heap","logarithm","log k","O(log k)","module","heapq","import","min-heap"],quiz:{q:"A heap holds 1,000 items. Roughly how many steps does one `heappop` take?",options:["1,000","500","About 10"],answer:2,why:"Removing the top only fixes one path of about log k items, and 1,000 halves to 1 in about 10 steps. Scanning all 1,000 is what we're avoiding."}},{emoji:"🧺",title:"Merging k lists with a heap: the code",explain:{what:"The heap merge: keep each list's current front in a heap, repeatedly pop the smallest, splice it on, and push its successor.",how:"Push (value, list index, node) for every non-empty list. While the heap isn't empty: pop the smallest tuple, attach the node at `tail.next`, and push `node.next` from the same list if there is one.",why:"The heap only ever holds k items, so finding the overall smallest costs O(log k) instead of k steps. Splicing means no new nodes are made."},body:`The plan: keep a heap holding **one node from each list**, the current front. Pop the smallest, hook it on, and push the next node from the same list.

\`\`\`python
import heapq

def merge_k(lists):
    heap = []
    for i, node in enumerate(lists):
        if node is not None:
            heapq.heappush(heap, (node.val, i, node))
    dummy = Node(0)
    tail = dummy
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next is not None:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next

print(to_list(merge_k([build([1, 4, 5]), build([1, 3, 4]), build([2, 6]), None])))
# shows: [1, 1, 2, 3, 4, 4, 5, 6]
\`\`\`

Line by line:
- \`enumerate(lists)\` hands out each item **with its position**: 0 and the first list's head, 1 and the second's, and so on. **\`enumerate\`** saves you counting by hand.
- For each non-empty list we push a **tuple**: a small fixed group of values in round brackets, here \`(value, list index, node)\`. Empty lists (\`None\`) are skipped.
- \`while heap:\` keeps going while the heap still has anything in it (an empty list counts as false).
- \`val, i, node = heapq.heappop(heap)\` takes the smallest tuple and unpacks its three parts into three names.
- \`tail.next = node; tail = node\`: splice it on, exactly like \`merge_two\`.
- If that node has a successor, push it, so its list stays represented in the heap.

How does the heap decide which tuple is "smallest"? Python compares tuples **item by item**: first by value; only if the values tie does it look at the second item, the list index. Why that index is there at all is the next bite's story. 🕵️

The heap never holds more than k tuples, one per list, so it uses **O(k) extra space**.`,words:["enumerate","tuple"],quiz:{q:"After popping a node from list 2, what gets pushed?",options:["Nothing; the heap refills itself","The next node from list 2, if there is one","The front node of every list again"],answer:1,why:"The heap holds one front per list. Popping list 2's front means list 2's new front, `node.next`, must be pushed so list 2 is still represented."}},{emoji:"🎯",title:"The tiebreaker that prevents a crash",explain:{what:"A tiebreaker is an extra value in the heap tuple, unique for every item, so ties on value never lead Python to compare two nodes.",how:"Python compares tuples item by item. With (value, list index, node), a tie on value is decided by the index, which differs for every list, so the node is never compared.",why:"Without it, any two equal values make Python try to compare Node objects, which raises a TypeError and crashes the merge."},body:`Why does the tuple have the list index in the middle? Try it without:

\`\`\`python
try:
    h = []
    heapq.heappush(h, (1, Node(1)))
    heapq.heappush(h, (1, Node(1)))
except TypeError as e:
    print("TypeError:", e)
\`\`\`

Running this shows:

\`\`\`text
TypeError: '<' not supported between instances of 'Node' and 'Node'
\`\`\`

What happened? Both tuples start with 1: a tie. So Python moves on to compare the second items, which are two \`Node\` objects. But nobody ever told Python how to decide whether one node is "smaller" than another, so it gives up with an **error** (a message saying an instruction couldn't be carried out; the program stops unless it's handled). This one is called **\`TypeError\`**: *"I can't do that with this type of thing"*.

About the test code: **\`try\`** means *"attempt these lines"*, and \`except TypeError as e:\` means *"if a TypeError happens, don't stop: run these lines instead, calling the error \`e\`"*. That's how we caught the crash to print it.

The fix is a **tiebreaker**: an extra value placed before the node that is **different for every item in the heap**. The list index works perfectly, because the heap holds only one node per list at a time, so no two tuples ever share an index. With \`(value, index, node)\`, a tie on value is settled by the index, and Python **never reaches** the nodes. ✅

| tuples | Python compares | result |
|---|---|---|
| (1, 0, n1) vs (1, 1, n2) | 1 vs 1: tie; 0 vs 1 | (1, 0, n1) is smaller |
| (1, n1) vs (1, n2) | 1 vs 1: tie; n1 vs n2 | 💥 TypeError |

A running counter (0, 1, 2, ... for every push) works as a tiebreaker too.`,words:["error","TypeError","try","tiebreaker"],quiz:{q:"Why is the list index a safe tiebreaker?",options:["The heap holds at most one node per list, so no two tuples share an index","Indexes are always bigger than values","Python ignores indexes"],answer:0,why:"Each list contributes at most one tuple at a time, so indexes in the heap are all different. Any tie on value is settled there, before Python could reach the nodes."}},{emoji:"🏁",title:"Watch the heap merge, and count its cost",explain:{what:"A trace of the heap merge on three lists, and where its O(N log k) cost comes from.",how:"Each step pops the smallest (value, index) tuple, appends that node, and pushes its successor. Each of N nodes is pushed and popped once, at about log k steps each.",why:"O(N log k) beats the O(N × k) of merging one list at a time because no node is ever re-walked and the minimum costs log k instead of k."},body:`Merging \`[1, 4, 5]\` (list 0), \`[1, 3, 4]\` (list 1) and \`[2, 6]\` (list 2). Heap entries shown as \`(value, list index)\`.

| step | heap before pop | popped | pushed | merged so far |
|---|---|---|---|---|
| 1 | (1,0) (1,1) (2,2) | (1,0) | (4,0) | 1 |
| 2 | (1,1) (2,2) (4,0) | (1,1) | (3,1) | 1 1 |
| 3 | (2,2) (3,1) (4,0) | (2,2) | (6,2) | 1 1 2 |
| 4 | (3,1) (4,0) (6,2) | (3,1) | (4,1) | 1 1 2 3 |
| 5 | (4,0) (4,1) (6,2) | (4,0) | (5,0) | 1 1 2 3 4 |
| 6 | (4,1) (5,0) (6,2) | (4,1) | none | 1 1 2 3 4 4 |
| 7 | (5,0) (6,2) | (5,0) | none | 1 1 2 3 4 4 5 |
| 8 | (6,2) | (6,2) | none | 1 1 2 3 4 4 5 6 |

In steps 1 and 5 the values tied, and the list index decided. The heap never held more than 3 items (k = 3).

**The cost.** Each of the **N** nodes is pushed once and popped once. Each push or pop costs about **log k** steps, because the heap holds at most k items. Total: about N × log k steps, written **O(N log k)**.

Compare with merging one list at a time (about N × k ÷ 2). With k = 1,000 lists, log k is about 10:

| N total nodes | heap: N × 10 | one at a time: N × 1,000 ÷ 2 |
|---|---|---|
| 1,000 | 10,000 | 500,000 |
| 1 million | 10 million | 500 million |
| 1 billion | 10 billion | 500 billion |

**50 times less work**, and the gap grows as k grows. 🚀`,words:["O(N log k)"],quiz:{q:"k = 100 lists with 10,000 nodes each (N = 1 million). log of 100 is about 7. Roughly how many steps does the heap merge take?",options:["7 million","100 million","50 million"],answer:0,why:"N × log k = 1,000,000 × 7 = about 7 million. Merging one at a time would be about N × k ÷ 2 = 50 million, roughly 7 times more."}},{emoji:"🗄️",title:"The LRU cache: the job, and why one tool can't do it",explain:{what:"An LRU cache stores up to `capacity` key-value pairs and evicts the least recently used when full. It combines a dict with a linked list.",how:"The dict maps each key to its node for O(1) lookup. The linked list keeps nodes in recency order, so a used node moves to the front and the least recently used sits at the back, ready to evict.",why:"A dict alone can't tell which key is oldest without scanning (O(n)); a list alone can't find a key without walking (O(n)). Only the pair gives O(1) get and put."},body:`**The job.** Build a cache with a fixed **capacity** (the most items it may hold) and two operations:
- **\`get(key)\`**: return the value stored for that key (or -1 if absent), and mark the key as **most recently used**.
- **\`put(key, value)\`**: store or update the value, mark it most recently used, and if the cache is now over capacity, **evict** (throw out) the **least recently used** key.

A **key** is the label you look things up by, like a file's name; the value is what's stored under it. **Recency** means how recently something was used. And the catch: both operations must be **O(1)**. ⏱️

To find things by key, Python has the **dictionary**, or **\`dict\`**: a collection that maps keys to values, like \`{"tax": 2023}\`. You look up with \`d[key]\`. Internally it's a **hash map**: it scrambles each key into a box number, so it can go straight to the right box in about **one step, O(1)**, on average.

Now try each tool alone:

| tool | find a key | find the least recently used |
|---|---|---|
| dict alone | O(1) ✅ | no idea who's oldest; must check every key: O(n) ❌ |
| linked list alone (most recent at front) | must walk the list: O(n) ❌ | it's at the back: O(1) ✅ |

Each tool is good at exactly what the other is bad at. 🤝 So we use **both**:
- the **dict maps each key to its node**: instant lookup;
- the **linked list keeps recency order**, most recent at the front and least recent at the back: instant eviction, and moving a used node to the front is a few arrow changes.

**Neither structure alone gets both \`get\` and \`put\` to O(1).** Together, they do.`,words:["capacity","get","put","evict","key","recency","dictionary","dict","hash map"],quiz:{q:"Why can't a dict alone run an LRU cache in O(1)?",options:["Dict lookups are slow","It has no idea which key was used longest ago, so finding it means checking every key","Dicts can't store values"],answer:1,why:"Lookup by key is O(1), so that's not the problem. The problem is eviction: nothing in a plain dict says who's oldest, so you'd have to check them all, O(n)."}},{emoji:"↔️",title:"Why the list must be doubly linked",explain:{what:"A doubly linked list gives each node both a `next` and a `prev` arrow.",how:"To unlink node X, set `X.prev.next = X.next` and `X.next.prev = X.prev`. Dummy HEAD and TAIL nodes on the ends mean every real node always has both neighbours.",why:"With only `next` arrows, finding X's predecessor means walking from the head, O(n). The `prev` arrow makes unlinking from the middle O(1), which `get` needs to move a node to the front."},body:'When `get` uses a key, its node might be in the **middle** of the list, and we must **unlink** it (take it out of the chain) and move it to the front.\n\nTo unlink node X, the node **before** X must change its arrow to skip over X. That node before is X\'s **predecessor**.\n\nIn an ordinary **singly linked list** (only `next` arrows), X has no idea who its predecessor is. The only way to find out is to walk from the head until you reach the node whose `next` is X: **O(n)**. 🐌\n\nIn a **doubly linked list**, every node has **two** arrows: `next` (forwards) and `prev` (backwards). Now X knows its predecessor directly, so unlinking takes two arrow changes, **O(1)**:\n\n```text\nbefore:   [A] <-> [X] <-> [B]\n          A.next = B      (A skips forward over X)\n          B.prev = A      (B skips back over X)\nafter:    [A] <-> [B]          X is unlinked\n```\n\nOne more neat trick: we add **two dummy nodes**, `HEAD` on the most-recent side and `TAIL` on the least-recent side. Then every real node **always** has a real node on both sides, so we never need *"is this the first node?"* checks.\n\n```text\nempty cache:      HEAD <-> TAIL\nwith two items:   HEAD <-> [2:b] <-> [1:a] <-> TAIL\n                          most recent     least recent = TAIL.prev\n```\n\nThe least recently used node is always `TAIL.prev`: found in one step. 🎯',words:["unlink","predecessor","singly linked list","doubly linked list"],quiz:{q:"Why can't a singly linked list unlink a middle node in O(1)?",options:["Because nodes can't be deleted in Python","It can; it's the same as a doubly linked list","The node doesn't know its predecessor, so you must walk from the head to find it"],answer:2,why:"Unlinking means changing the predecessor's `next`. With only forward arrows, the only way to find the predecessor is walking from the head, which is O(n)."}},{emoji:"🔧",title:"LRU code, part 1: the wiring",explain:{what:"The building blocks of the LRU cache: a doubly linked node that stores its key, plus two O(1) helpers that unlink a node and add one at the front.",how:"`_remove` sets `node.prev.next = node.next` and `node.next.prev = node.prev`. `_add_front` sets the node's two arrows, then points the old first node and HEAD at it.",why:"Every cache operation is built from these two helpers, so if each is a fixed handful of arrow changes, get and put are O(1) too."},body:`\`\`\`python
class DNode:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.map = {}
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node
\`\`\`

- **\`DNode\`** is a doubly linked node. It stores the **key** as well as the value. Why? When we evict the last node, we need its key to delete it from the dict too.
- **\`LRUCache.__init__\`** sets up an empty cache: remember the capacity, make an empty dict (\`{}\`), make the two dummies, and link them to each other: \`HEAD <-> TAIL\`.
- **\`_remove(node)\`** makes the neighbours skip over \`node\`: the node before now points forward to the node after, and the node after points back to the node before. Two assignments, O(1), no searching.
- **\`_add_front(node)\`** slots \`node\` in right after \`HEAD\`. First set the node's own two arrows (back to \`HEAD\`, forward to the old first node). Then update the old first node's \`prev\` and \`HEAD.next\`. Four assignments, O(1).

The underscore at the start of \`_remove\` is a convention meaning *"a **helper** for use inside this class only"*: a small function that does one job for the others.

Draw it! Adding X to the front of \`HEAD <-> [2] <-> TAIL\`:

\`\`\`text
X.prev = HEAD; X.next = [2]      X points both ways already
[2].prev = X; HEAD.next = X      neighbours now point at X
HEAD <-> [X] <-> [2] <-> TAIL
\`\`\`

Four arrows, all needed. Miss one and the list is only half connected. 😵`,words:["helper"],quiz:{q:"Why does each `DNode` store its key, not just its value?",options:["When we evict a node we need its key to delete it from the dict as well","Keys make the list sorted","Python requires it"],answer:0,why:"Eviction finds the node via `tail.prev`, but the dict is organised by key. Without the key stored in the node, we couldn't remove the matching dict entry."}},{emoji:"🔑",title:"LRU code, part 2: get and put",explain:{what:"`get` and `put`: the two cache operations, each a dict step plus a few arrow changes.",how:"get: if the key is in the dict, move its node to the front and return its value; else -1. put: replace any old node, add the new one at the front and in the dict, and if over capacity remove `tail.prev` from both.",why:"Both structures change together on every operation, so the dict always finds nodes in O(1) and the list always has the least recently used at `tail.prev` for O(1) eviction."},body:`These two functions go inside the same \`LRUCache\` class, under the helpers:

\`\`\`python
class LRUCache:   # continued from part 1
    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add_front(node)
        return node.val

    def put(self, key, val):
        if key in self.map:
            self._remove(self.map[key])
        node = DNode(key, val)
        self.map[key] = node
        self._add_front(node)
        if len(self.map) > self.capacity:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]
\`\`\`

**\`get\`**:
- **\`not in\`** asks *"is this key absent from the dict?"*. If so, return -1.
- Otherwise look up its node (O(1)), unlink it, put it at the front (it's now most recent), and return its value.

**\`put\`**:
- If the key is already there, unlink its old node first.
- Make a new node, store it in the dict under its key, and add it at the front.
- **\`len\`** tells you how many items a collection holds. If the dict now has more than \`capacity\` keys, the least recently used node is \`self.tail.prev\`. Unlink it, then **\`del\`** (delete) its key from the dict.

Notice the pattern: **every change touches both structures together**. Add to the list, add to the dict. Remove from the list, remove from the dict. If they ever disagree, the cache breaks.

Trying it out (with a small helper, \`order()\`, that walks from \`HEAD\` to \`TAIL\` collecting keys):

\`\`\`text
cache = LRUCache(2)
cache.put(1, "a"); cache.put(2, "b")
cache.get(1)                      returns "a"   order [1, 2]
cache.put(3, "c")                 evicts key 2  order [3, 1]
cache.get(2), cache.get(3)        returns -1, "c"
\`\`\`

Each line is a dict lookup plus a fixed number of arrow changes: **O(1)**. 🎉`,words:["not in","len","del"],quiz:{q:"Capacity 2. You `put(1)`, `put(2)`, then `get(1)`, then `put(3)`. Which key is evicted?",options:["1","3","2"],answer:2,why:"`get(1)` moved key 1 to the front, leaving key 2 least recently used at `tail.prev`. Adding 3 makes three keys, so key 2 is evicted."}},{emoji:"🎬",title:"Watch the cache, arrow by arrow",explain:{what:"A full trace of an LRU cache of capacity 2 through five operations.",how:"Each put adds at the front; each get moves the node to the front. When a put pushes the count over capacity, the node at `TAIL.prev` is unlinked and its key deleted from the dict.",why:"Watching the arrows shows why it's O(1): no step ever walks the list, it only touches neighbours of one node."},body:`Capacity 2. Most recent is next to \`HEAD\`; least recent is next to \`TAIL\`.

\`\`\`text
put(1, a)   HEAD <-> [1:a] <-> TAIL                     map {1}
put(2, b)   HEAD <-> [2:b] <-> [1:a] <-> TAIL           map {1, 2}

get(1)      _remove([1:a]):
              [2:b].next = TAIL;  TAIL.prev = [2:b]
            HEAD <-> [2:b] <-> TAIL
            _add_front([1:a]):
              [1:a].prev = HEAD; [1:a].next = [2:b]
              [2:b].prev = [1:a]; HEAD.next = [1:a]
            HEAD <-> [1:a] <-> [2:b] <-> TAIL           returns a

put(3, c)   new node at front:
            HEAD <-> [3:c] <-> [1:a] <-> [2:b] <-> TAIL map {1, 2, 3}: over capacity
            evict TAIL.prev = [2:b]:
              [1:a].next = TAIL; TAIL.prev = [1:a]; delete key 2 from map
            HEAD <-> [3:c] <-> [1:a] <-> TAIL           map {1, 3}

get(2)      not in map: -1
get(3)      move [3:c] to front (it already is)         returns c
\`\`\`

Walk through the key moments:
1. After two puts, key 1 is the oldest (next to \`TAIL\`).
2. \`get(1)\` uses key 1, so it's unlinked from the back and added at the front. Now **key 2** is the oldest.
3. \`put(3, c)\` adds a third key, which is one too many. \`TAIL.prev\` is \`[2:b]\`, so it's unlinked from the list **and** deleted from the dict.
4. \`get(2)\` finds nothing: -1. \`get(3)\` returns c.

**Updating counts as using.** If we'd done \`put(1, "z")\` instead of \`get(1)\`, key 1 would also have jumped to the front with its new value, and key 2 would still be evicted.

Every single step was a dict operation plus a fixed number of arrow changes. That's **O(1)** per operation, however big the capacity. 💪`,quiz:{q:"Capacity 2: `put(1,x)`, `put(2,y)`, `put(1,z)`, `put(3,w)`. What does `get(2)` return?",options:["-1, because key 2 was evicted","y","z"],answer:0,why:"Updating key 1 counts as using it, so key 1 moves to the front and key 2 becomes least recently used. Adding key 3 goes over capacity and evicts key 2."}},{emoji:"📦",title:"The shortcut: OrderedDict",explain:{what:"`OrderedDict` is a dict that remembers key order, from Python's `collections` module. It's a dict plus a doubly linked list inside.",how:"`move_to_end(key)` marks a key as most recently used; `popitem(last=False)` removes the least recently used key from the front.",why:"It gives the same O(1) LRU cache in a few lines. Knowing both versions, and saying which you're using, shows understanding and practicality."},body:`Python comes with a **library**: a big collection of ready-made tools. One of its modules, **\`collections\`**, has **\`OrderedDict\`**: a dict that also remembers the order of its keys. Inside, it's literally a dict plus a doubly linked list, so it can do all our wiring for us. 🎁

\`\`\`python
from collections import OrderedDict

class LRUCacheOD:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, val):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = val
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)

c = LRUCacheOD(2)
c.put(1, "a"); c.put(2, "b"); c.get(1); c.put(3, "c")
print(list(c.data.keys()))   # shows: [1, 3]
\`\`\`

- \`from collections import OrderedDict\` brings in just that one tool.
- Here the **end** is the most recent side. \`move_to_end(key)\` marks a key as just used by moving it to the end.
- \`self.data[key] = val\` stores the value (new keys are added at the end).
- \`popitem(last=False)\` removes the item at the **start**: the least recently used.
- The semicolons on the test line just let several short instructions share one line.

Same result as before: key 2 was evicted, leaving 1 and 3.

**Which should you write?** Use \`OrderedDict\` in real code, or when the interviewer says libraries are fine. Write the manual dict-plus-doubly-linked-list version when they want to see that you understand the mechanism. Either way, **say which you're doing** and offer the other. 🗣️`,words:["library","collections","OrderedDict"],quiz:{q:"In the `OrderedDict` version, which side holds the least recently used key?",options:["The end, removed by `popitem()`","The start, removed by `popitem(last=False)`","Neither; it's random"],answer:1,why:"`move_to_end` puts each used key at the end, so the start holds whatever was used longest ago. `popitem(last=False)` removes from the start."}},{emoji:"🪤",title:"Traps beginners fall into",body:"A **bug** is a mistake in code that makes it do the wrong thing. Here are the classics for this lesson:\n\n1. **Forgetting to advance `tail`.** If you hook a node on but never move `tail`, the next hook overwrites it. Every `tail.next = x` is followed by `tail = x`.\n2. **Looping over the leftover list.** After one list runs out, `tail.next = remainder` attaches the rest in one step. A loop works but wastes time and invites bugs.\n3. **Copying values into new nodes.** It costs O(n + m) extra space and breaks node identity. Splice instead.\n4. **Using `<` instead of `<=`.** The merge still sorts, but it's no longer stable: equal items from the second list jump ahead.\n5. **Pushing bare `(value, node)` into the heap.** Equal values make Python compare nodes and raise a `TypeError`. Add the list index (or a counter) as a tiebreaker.\n6. **Not storing the key in the LRU node.** On eviction you have the node but need its key to delete it from the dict.\n7. **Forgetting one side of the double link.** `_remove` and `_add_front` must update both `next` and `prev` arrows. Miss one and a node is reachable one way but not the other: very confusing bugs. Draw the four arrows.\n8. **Updating the dict but not the list, or the other way round.** Every `put` and every eviction must change both together.",words:["bug"],quiz:{q:`Your heap merge crashes with "TypeError: '<' not supported between instances of 'Node' and 'Node'". What's the fix?`,options:["Sort the lists first","Use `>` instead","Put a tiebreaker such as the list index between the value and the node"],answer:2,why:"Two equal values made Python move on to compare the nodes, which it can't order. A unique tiebreaker before the node settles every tie first."}},{emoji:"🎤",title:"How this shows up in interviews",body:`*Merge Two Sorted Lists* is a common warm-up. *Merge k Sorted Lists* is a classic "hard" question. *LRU Cache* is one of the most frequently asked design questions for new graduates.

**What to say out loud:**

> *"I'll merge by splicing behind a dummy head with a tail pointer. That's O(n + m) time and O(1) extra space, because I reuse the nodes instead of allocating n + m new ones. I use \`<=\` so the merge is stable. When one list runs out I attach the rest in one step, since it's already sorted and linked."*

> *"For k lists I keep the current front of each list in a heap, so the overall minimum costs O(log k) instead of scanning k fronts. Each of the N nodes is pushed and popped once: O(N log k). Merging one list at a time re-walks early nodes and costs O(N × k). I put the list index in the tuple so nodes are never compared."*

> *"For the LRU cache, the dict gives O(1) lookup from key to node, and the doubly linked list keeps recency order with the least recently used at the tail, for O(1) eviction. It must be doubly linked so I can unlink a node from the middle in O(1). Neither structure alone gets both operations to O(1)."*

Then offer: *"I can also do this with \`OrderedDict\`. Would you like the manual version or the library one?"*

(To **allocate** memory just means to set aside fresh memory for something new, like a new node.)

**Follow-up questions to expect:**
- *"Merge k lists without a heap?"* Merge them in pairs, then pairs of the results, and so on. Each round walks all N nodes and there are about log k rounds: also O(N log k).
- *"What if many users hit the cache at the same moment?"* Make each operation wait its turn using a lock. Mention it; don't over-build.
- *"Make it evict the least **frequently** used instead?"* Much harder: you'd track a use count per key and a list per count.`,words:["allocate"],quiz:{q:"The interviewer asks why your k-list merge beats merging lists one at a time. Best answer?",options:['"Heaps are always faster."','"One at a time re-walks early nodes, O(N × k); the heap finds each minimum in O(log k), so O(N log k) total."','"It uses less code."'],answer:1,why:"It names both costs and explains where the waste comes from (re-walking) and where the saving comes from (log k per minimum). That reasoning is what the question is testing."}},{emoji:"🏁",title:"Recap: merges and caches, sorted",body:"Here's what you now understand:\n\n- 🪝 **Dummy head plus `tail`:** attach with `tail.next = node`, advance `tail`, return `dummy.next`. No special case for the first node.\n- 🧵 **Merging by splicing** reuses existing nodes: O(n + m) time, **O(1) extra space**, node identity preserved. Copying would allocate n + m new nodes.\n- ⚡ When one list runs out, **`tail.next = remainder`** finishes in O(1), because the rest is already sorted and linked.\n- ⚖️ Compare with **`<=`** so the merge is **stable**: equal items keep their original order.\n- ⛰️ **Merge k lists with a heap** of `(value, list index, node)`: O(log k) per step, **O(N log k)** total, versus O(N × k) for merging one list at a time.\n- 🎯 The **list index is a tiebreaker**, so Python never compares two nodes (which would raise a `TypeError`).\n- 🗄️ **LRU cache:** the **dict** gives O(1) key-to-node lookup; the **doubly linked list** keeps recency order with the least recently used at one end for O(1) eviction.\n- ↔️ It must be **doubly linked** to unlink a middle node in O(1) and move it to the front. **Neither structure alone** gives O(1) get and put.\n- 📦 **`OrderedDict`** with `move_to_end` and `popitem(last=False)` is the short version. Say which one you're writing.\n\nNext: the **✅ Check**. Explain these in your own words and see what you've nailed. You've got this! 🎉",quiz:{q:"Final one! In the LRU cache, what does each structure contribute?",options:["The dict keeps recency order; the list finds keys","The dict finds a key's node in O(1); the doubly linked list keeps recency order for O(1) eviction","Both do the same job twice for safety"],answer:1,why:"Lookup by key is the dict's strength; ordering by last use (and unlinking from the middle in O(1)) is the doubly linked list's. Swap them and both would be O(n)."}}],glossary:[{term:"cache",meaning:"A small, fast store of recently used things, so you don't have to fetch them again from somewhere slow."},{term:"LRU",meaning:'Short for "least recently used": the rule "when full, throw out whatever was used longest ago".'},{term:"interview",meaning:"Here: a technical job interview, where you solve programming puzzles out loud while an engineer watches and asks questions."},{term:"memory",meaning:"Where a computer keeps information while it works: a very long street of tiny numbered storage boxes."},{term:"array",meaning:"A list of items stored side by side in memory and numbered from 0, so any item can be reached by its number."},{term:"index",meaning:"An item's position number in an array or list, counting from 0."},{term:"linked list",meaning:"A chain of nodes where each node holds a value and an arrow to the next node. You reach items by following arrows from the start."},{term:"node",meaning:"One link in a linked list: a small package holding a value and an arrow to the next node."},{term:"value",meaning:"The data a node carries, such as the number 4."},{term:"head",meaning:"The first node of a linked list."},{term:"tail",meaning:"The last node of a linked list; its next arrow points to None. In merge code, tail is also the name kept on the last node of the chain being built."},{term:"None",meaning:`Python's word for "nothing here". A next of None marks the end of a chain.`},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"variable",meaning:"A name label stuck on a piece of data, like x = 5."},{term:"reference",meaning:"What a Python name or arrow really holds: a link to where an object lives, not a copy of it."},{term:"object",meaning:"Any piece of data Python keeps in memory, such as a number, a list or a node."},{term:"pointer",meaning:"Another word for a reference: a name or arrow pointing at an object, like tail or node.next."},{term:"class",meaning:"A blueprint for making objects of one kind. class Node describes what every node holds."},{term:"function",meaning:"A named, reusable recipe of instructions, run by writing its name with brackets, like merge_two(a, b)."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"__init__",meaning:"The special set-up function inside a class. Python runs it automatically whenever a new object is made."},{term:"self",meaning:"Inside a class, the name for the particular object being made or used right now."},{term:"default value",meaning:"The value an input takes if you don't give one, like next=None."},{term:"attribute",meaning:"A named slot inside an object, read with a dot, like node.val or node.next."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop written for item in items: that runs the indented lines once for every item."},{term:"reversed",meaning:"A Python tool that hands you a list's items in backwards order."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"list",meaning:"Python's ordinary ordered collection, written with square brackets like [1, 4, 7]."},{term:"while loop",meaning:"A loop that keeps repeating as long as a condition stays true."},{term:"is",meaning:`Python's check for "the very same object". x is not None means x points at something real.`},{term:"append",meaning:"Add an item to the end of a Python list: out.append(4)."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"Big-O",meaning:"A way of describing how work or memory grows as the input grows, written like O(1) or O(n)."},{term:"n",meaning:"Shorthand for the number of nodes in the first list."},{term:"m",meaning:"Shorthand for the number of nodes in the second list."},{term:"O(1)",meaning:"A fixed amount of work or memory, however big the input is."},{term:"O(n)",meaning:"Work or memory that grows in step with n. Twice the nodes, twice the work."},{term:"O(n + m)",meaning:"Work that grows with the total length of two lists, such as walking through both once."},{term:"extra space",meaning:"Memory used on top of the input itself, such as a couple of names (O(1)) or new copies of every node (O(n + m))."},{term:"dummy head",meaning:"A throwaway placeholder node placed before the real start of a chain being built, so the first real node is attached like any other."},{term:"sorted",meaning:"Arranged in order, usually smallest to largest."},{term:"merge",meaning:"Combine two or more sorted lists into one sorted list."},{term:"splice",meaning:"Re-link existing nodes into a new order by changing their next arrows, instead of copying their values into new nodes."},{term:"if",meaning:`Python's "only do this when the condition is true".`},{term:"else",meaning:"The part after an if that runs when the condition is false."},{term:"<=",meaning:'"Less than or equal to". 4 <= 4 is true, while 4 < 4 is false.'},{term:"node identity",meaning:"A node staying the very same object, so any outside reference to it still finds it after the list is rearranged."},{term:"stable",meaning:"A merge or sort is stable if items with equal values keep their original order relative to each other."},{term:"k",meaning:"Shorthand for how many lists are being merged."},{term:"capital N",meaning:"Shorthand for the total number of nodes across all the lists being merged (a capital letter, unlike small n)."},{term:"logarithm",meaning:'The maths name for "how many times you can halve (or divide) a number before reaching 1". Written log for short.'},{term:"O(N × k)",meaning:"Work that grows with the total nodes times the number of lists. Merging lists one at a time costs this much."},{term:"heap",meaning:"A collection that always gives back its smallest item quickly, keeping a half-sorted arrangement with the smallest on top."},{term:"log k",meaning:"How many times you can halve k before reaching 1. For 1,000 it's about 10."},{term:"O(log k)",meaning:"Work that grows very slowly with k, because it's about the number of halvings of k. One heap push or pop costs this."},{term:"module",meaning:"A toolbox of extra ready-made code that you load into your program."},{term:"heapq",meaning:"Python's built-in heap module, with heappush (add an item) and heappop (remove the smallest)."},{term:"import",meaning:"The Python word that loads a module so you can use its tools, like import heapq."},{term:"min-heap",meaning:"A heap that keeps its smallest item on top, ready to be removed first."},{term:"enumerate",meaning:"A Python tool that hands out each item of a collection together with its position: (0, first), (1, second) and so on."},{term:"tuple",meaning:"A small fixed group of values in round brackets, like (4, 0, node). Python compares tuples item by item."},{term:"error",meaning:"A message the computer gives when an instruction can't be carried out. The program stops unless the error is handled."},{term:"TypeError",meaning:"The error Python raises when an operation doesn't make sense for that kind of thing, such as asking which of two nodes is smaller."},{term:"try",meaning:"Python's way of attempting some lines; a matching except part says what to do if a particular error happens instead of stopping."},{term:"tiebreaker",meaning:"An extra value placed in a tuple, different for every item, that settles ties so Python never compares the parts after it."},{term:"O(N log k)",meaning:"The heap merge's cost: N nodes, each pushed and popped once at about log k steps."},{term:"capacity",meaning:"The largest number of items a cache is allowed to hold."},{term:"get",meaning:"The cache operation that returns the value for a key (or -1) and marks the key as most recently used."},{term:"put",meaning:"The cache operation that stores a key and value, marks it most recently used, and evicts the oldest key if the cache is over capacity."},{term:"evict",meaning:"Throw an item out of a cache to make room."},{term:"key",meaning:"The label you look something up by, like a file's name. The value is what's stored under it."},{term:"recency",meaning:"How recently something was used."},{term:"dictionary",meaning:'A collection that maps keys to values, like {"tax": 2023}, and finds the value for a key in about one step.'},{term:"dict",meaning:"Python's name for a dictionary."},{term:"hash map",meaning:"How a dictionary works inside: it scrambles each key into a box number, so it can jump straight to the right box. Lookup is O(1) on average."},{term:"unlink",meaning:"Take a node out of a linked list by making its neighbours point past it."},{term:"predecessor",meaning:"The node just before a given node in a list."},{term:"singly linked list",meaning:"A linked list whose nodes have only a next arrow, so you can only move forwards."},{term:"doubly linked list",meaning:"A linked list whose nodes have both next and prev arrows, so you can move both ways and unlink a node in O(1)."},{term:"helper",meaning:"A small function that does one job for other functions. A leading underscore, as in _remove, signals it's for internal use."},{term:"not in",meaning:"Python's check that something is absent from a collection: key not in self.map."},{term:"len",meaning:"A Python tool that tells you how many items a collection holds."},{term:"del",meaning:"The Python word that deletes something, such as a key from a dict: del self.map[key]."},{term:"library",meaning:"The big collection of ready-made tools that comes with Python."},{term:"collections",meaning:"A module in Python's library with extra collection types, including OrderedDict."},{term:"OrderedDict",meaning:"A dict that remembers the order of its keys, with move_to_end and popitem(last=False). Inside it's a dict plus a doubly linked list."},{term:"bug",meaning:"A mistake in code that makes it do the wrong thing or crash."},{term:"allocate",meaning:"Set aside fresh memory for something new, such as a new node."}]};export{e as default};
