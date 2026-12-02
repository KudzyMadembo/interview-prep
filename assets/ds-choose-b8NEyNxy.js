const e={id:"ds-choose",unitId:"big-o-analysis",order:3,title:"Choosing the right structure",summary:"Choosing a data structure means asking which operation the problem needs to be fast, then picking the structure that makes that operation cheap. This lesson defines the main structures from scratch (hash map, sorted array, balanced tree, stack, queue, heap, graph, trie), shows what question each one answers fastest, and walks through decisions out loud. It ends with what to do when the data is too big for any in-memory structure.",keyPoints:["Start from the operation you need most often (lookup by key, sorted order, most recent, oldest, smallest), not from the data's shape.","Hash map: average O(1) lookup by key but no useful order; getting sorted keys means sorting each time, O(n log n).","Need lookup and order together: a balanced binary search tree (O(log n) for lookup, insert and next-larger) or a sorted array with binary search (O(log n) lookup, O(n) insert).","Stack answers 'most recent first' (undo, bracket matching, DFS); queue answers 'oldest first' (BFS, task processing); heap answers 'current smallest or largest' in O(log n) per change.","Graph for relationships between things; trie for prefix searches over words.","Always name the alternative you rejected and why: 'A list works but lookup is O(n), so I will use a set.'","At 10 billion rows an in-memory map will not fit in RAM; say so and offer streaming, external sorting or a database."],body:"",resources:[{title:"Tech Interview Handbook: Algorithms study cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/",type:"article",free:!0,note:"One page per structure with 'what to look out for' and corner cases."},{title:"Grokking the Coding Interview patterns (free overview)",url:"https://www.designgurus.io/blog/grokking-the-coding-interview-patterns",type:"article",free:!0},{title:"Big-O Cheat Sheet (structure comparison table)",url:"https://www.bigocheatsheet.com/",type:"article",free:!0}],video:{youtubeId:"uhYq27iSk9s",title:"Top 8 Data Structures for Coding Interviews",channel:"NeetCode"},check:[{q:"You need fast lookup by key and also need to iterate the keys in sorted order. Why is a plain hash map not enough, and what would you choose instead?",rubric:["A hash map gives average O(1) lookup but has no useful ordering","Sorted iteration would require sorting the keys every time at O(n log n)","A balanced BST or a sorted array plus binary search gives O(log n) lookup with order built in","Name the rejected alternative and why, as the interviewer is grading the reasoning"]},{q:"Explain how you would decide between a stack, a queue and a heap for a problem, by describing what question each one answers fastest.",rubric:["Stack: you need the most recently added item first, as in undo, bracket matching or DFS","Queue: you need items in arrival order, as in BFS or task processing","Heap: you repeatedly need the current min or max among changing items in O(log n)","The choice follows from which element you need to retrieve next, not from how the data arrives"]},{q:"The interviewer says the dataset is 10 billion rows. How does that change your structure choice, and what options do you raise?",rubric:["An in-memory map or set of 10 billion entries will not fit in RAM, so the usual O(1) answer is off the table","Consider streaming through the data in one pass keeping only what is needed","Consider sorting on disk, external merge, or pushing the work to a database","Say the memory constraint aloud as the reason for rejecting the in-memory structure"]}],bites:[{emoji:"🍴",title:"A kitchen with one giant box",body:`Think about how you organise a kitchen.

- **Cutlery** lives in a drawer with little sections, because you grab a spoon dozens of times a day and want it *instantly*.
- **Plates** sit in a pile, because you always take the top one.
- **The shopping list** is in the order things ran out.
- **Spices** are alphabetical, because you like to scan along them in order.

None of these is "the best storage". Each is best **for how you use it**. Now imagine throwing everything into one giant box. Every task would mean rummaging. 📦😩

Computers have the same problem. A **data structure** is a way of organising data in the computer's **memory** (its fast working storage) so that certain jobs are fast. Every structure makes some jobs cheap and others expensive. There is no single best one.

The skill a job **interview** tests isn't memorising every structure ever invented. It's this:

1. look at a problem,
2. spot which job it will do over and over,
3. choose the structure that makes that job cheap,
4. and say out loud what you **rejected** and why.

**By the end of this lesson you'll be able to:**
- describe what each core structure is good at, in plain words,
- choose between a fast-lookup structure and an ordered one,
- choose between a pile, a line and a "most urgent first" structure by asking which item you need next,
- and respond sensibly when the interviewer says the data has **10 billion rows**. 😱

Every term gets explained as it appears. Let's go! 🚀`,words:["data structure","memory","interview"],quiz:{q:"Why do you keep plates in a pile rather than in a sorted drawer?",options:["Because piles are the best storage for everything","Because you always take the top one, so a pile makes that job instant","Because plates can't be sorted"],answer:1,why:"Storage is chosen for how you use it. You always want the top plate, so a pile makes that one job effortless. Nothing is best for everything."}},{emoji:"📋",title:"Lists, keys and the jobs we do",explain:{what:"A list keeps elements in order with index numbers from 0. A key is what you look something up by; the value is what you get back. An operation is a job done to the data.",how:"`scores[1]` jumps straight to index 1. But finding where a value is means checking elements one by one. Operations include lookup, insert, delete, smallest and sorted order.",why:"Every structure in this lesson is judged by how cheaply it does these operations, so you need the vocabulary before comparing them."},body:`Some basics first. **Code** is a set of instructions for a computer. We'll write ours in **Python**, a language that reads almost like English.

The simplest structure is a **list**: items kept in order, written with square brackets.

\`\`\`python
scores = [70, 95, 88]
print(scores[1])      # shows: 95
scores.append(60)     # add 60 to the end
print(scores)         # shows: [70, 95, 88, 60]
\`\`\`

Each item is an **element**, and its position number is its **index**, counting from **0**: so \`scores[1]\` is the second element, 95. \`print\` shows something on screen; text after \`#\` is a **comment**, a note the computer ignores. \`.append(60)\` adds an element to the end. Tools used with a dot like this are called **methods**.

Under the hood a Python list keeps its elements side by side, like lockers in a corridor. That kind of side-by-side storage is called an **array**. Reading the element at a known index is instant; but *finding* a value, like "where is 88?", means checking elements one by one.

We'll use **n** to mean *how many elements there are*.

Two more words you'll hear constantly:
- A **key** is what you look something up by (a username). The **value** is what you get back (their score). Like a coat-check ticket (key) and your coat (value). 🧥
- An **operation** is a job you do to the data: look something up, **insert** (add an item), **delete** (remove one), find the smallest, list everything in order.

Choosing a structure always starts from the operations. Hold that thought. 🎯`,words:["code","Python","list","element","index","print","comment","method","array","n","key","value","operation","insert","delete"],quiz:{q:"In `scores = [70, 95, 88]`, which is instant: reading `scores[2]`, or finding which index holds 88?",options:["Finding which index holds 88","Both take the same time","Reading `scores[2]`"],answer:2,why:"A known index lets the computer jump straight there. Finding a value means checking elements one by one until you hit it, which grows with the list."}},{emoji:"📏",title:"Big-O: the price tag on every operation",explain:{what:"Big-O is the price tag on an operation: how its cost grows with the number of items n.",how:"O(1) never grows, O(log n) grows by one step each time n doubles, O(n) grows in step with n, and O(n log n) is the cost of sorting. Average case is the typical cost; worst case is the unluckiest.",why:"Choosing a structure means comparing these price tags for the operations your problem does most. Without them, 'fast' and 'slow' are just guesses."},body:`To compare structures, we need a way to say how expensive an operation is. That's **Big-O** (said "big oh"): a label for *how the cost grows as the number of items n grows*.

| Label | Meaning | Steps at n = 1 million | Steps at n = 1 billion |
|---|---|---|---|
| **O(1)** | constant: same cost whatever n is | 1 | 1 |
| **O(log n)** | grows very slowly | about 20 | about 30 |
| **O(n)** | grows in step with n | 1 million | 1 billion |
| **O(n log n)** | n × log n: the usual cost of **sorting** | about 20 million | about 30 billion |

What's **log n**? It's how many times you can halve n before reaching 1. A million halves down to 1 in about 20 steps; a billion in about 30. That's why O(log n) is almost as good as O(1). **Sorting** means putting items in order; doing it well costs O(n log n).

One more distinction. Some structures are fast *usually* but occasionally slow:

- **Average case**: the typical cost over many operations.
- **Worst case**: the cost on the unluckiest possible input.

When we say a structure has "O(1) average lookup", we mean it's instant almost always, with rare slow moments.

At a billion items, the gap between O(1) and O(n) is the gap between "instant" and "a second or more, *every single time*". Do that a million times and it's the gap between a blink and nearly a fortnight. 🤯`,words:["Big-O","O(1)","O(log n)","O(n)","O(n log n)","log n","sorting","average case","worst case"],quiz:{q:"An operation is O(log n). Roughly how many steps does it take on a billion items?",options:["About 30","About a billion","About 1"],answer:0,why:"log n counts halvings: a billion halves down to 1 in about 30 steps. A billion would be O(n); 1 would be O(1)."}},{emoji:"🎯",title:"The method: start from the operation",explain:{what:"Choosing a structure starts from the operations the code will do most often, not from what the data looks like.",how:"List the operations with rough counts, choose the structure that makes the frequent ones cheap, then check the rare ones are acceptable.",why:"The frequent operation multiplies: 10 million lookups at 1 million checks each is 10 trillion checks a day. Getting the hot operation right is what makes code fast."},body:`Here's the whole method in one sentence:

> **Before choosing, ask: "What will this code do most often?"**

Write the operations down with rough counts. Pick the structure that makes the **frequent** operations cheap. Then check that the **rare** ones aren't disastrous.

Don't start from the *shape* of the data ("it's a list of users, so a list"). Start from what you'll *do* with it.

**Example.** An app has 1 million users. Every time someone logs in, it looks up their profile by username, about 10 million logins a day. Once a day it prints a report of all usernames.

| Operation | How often | What it needs |
|---|---|---|
| look up a profile by username | 10 million a day | must be very fast |
| list all usernames once | once a day | can be slowish |

With a plain list, each lookup means scanning: up to 1 million checks. Multiply:

> 10 million lookups × 1 million checks = 10 trillion checks a day 😱

At about a billion checks per second, that's nearly 3 hours of non-stop work, every day, just for logins. If each lookup were O(1), it would be 10 million steps: a hundredth of a second.

So the hot operation (*lookup by key*) decides the structure. The rare one (*list everything once a day*) just needs to be acceptable.

That "look up by key, instantly" structure is next. 🔑`,words:[],quiz:{q:"A program checks 'is this ID allowed?' 5 million times and prints the full ID list once. Which operation should drive your choice?",options:["The 'is this ID allowed?' lookup","Printing the full list","Neither; pick whatever matches the data's shape"],answer:0,why:"5 million lookups dominate the cost. Printing once just has to be acceptable. Starting from the data's shape instead of the operations is the mistake this method avoids."}},{emoji:"🔑",title:"Hash maps and sets: instant lookup, no order",explain:{what:"A hash map (Python dictionary) stores key-value pairs and finds any key in O(1) on average. A hash set (Python set) stores only keys.",how:"Hashing turns each key into a slot number with a quick calculation, so the map jumps straight to the right slot instead of searching.",why:"It's the default answer for 'look things up by key'. But because keys are scattered by hashing, there's no order: smallest key or sorted listing means looking at everything."},body:`How do you find a coat instantly in a cloakroom with 1,000 hooks? You don't search. Your ticket *tells you* the hook number. 🧥

A **hash map** does the same for data. It takes a key (like \`"ana"\`), runs a quick calculation on it that turns it into a slot number, and goes straight to that slot. That calculation is called **hashing**. No searching, so lookup, insert and delete are all **O(1) on average**. (Occasionally two keys land in the same slot and it needs a few extra steps, which is why it's "average".)

In Python, a hash map is a **dictionary**, written with curly brackets:

\`\`\`python
age = {"ana": 31, "ben": 27}
age["cy"] = 45          # insert a new key and value
print(age["ben"])       # shows: 27
print("ana" in age)     # shows: True
\`\`\`

\`age["cy"] = 45\` stores 45 under the key \`"cy"\`. \`age["ben"]\` looks up a key. **\`in\`** asks *"is this key here?"*, and **\`True\`** is Python's "yes".

A **hash set** is the same idea storing **only keys**, no values: perfect for *"have I seen this before?"*. In Python it's called a **set**: \`seen = {"ana", "ben"}\`.

**The catch:** hashing scatters keys around the slots with **no useful order**. The map can't tell you the smallest key, or the keys in alphabetical order, without looking at all of them.

| Operation | Hash map cost |
|---|---|
| look up / insert / delete by key | O(1) average ✅ |
| smallest or largest key | O(n) ❌ |
| all keys in sorted order | sort them: O(n log n) ❌ |

Brilliant for lookups. Useless for order. Keep that trade in mind. ⚖️`,words:["hash map","hashing","dictionary","in","True","hash set","set"],quiz:{q:`You store 1 million usernames in a set. What does checking 'is "zed" in the set?' cost?`,options:["O(n): it checks all 1 million","O(1) on average: hashing goes straight to the slot","O(log n): it halves the set each time"],answer:1,why:`Hashing computes where "zed" would be and looks only there. That's what makes sets and dictionaries instant for 'is this here?' questions.`}},{emoji:"📚",title:"Sorted lists and binary search",explain:{what:"A sorted list keeps elements in ascending order so binary search can find any value in O(log n), and the order is always ready.",how:"Binary search checks the middle and discards half each time. Python's bisect module does it. But inserting means shifting every later element right, which costs O(n).",why:"It's the simplest way to get fast lookup and order together, ideal for data built once and searched often, and a poor fit when inserts keep coming."},body:`What if you need order? One option is a **sorted list**: a list kept in **ascending** order (smallest to largest).

Finding a value in it uses **binary search**, the higher/lower guessing game: check the middle element; if your target is bigger, throw away the left half, otherwise the right half; repeat. Each check halves what's left, so it's **O(log n)**: about 20 checks for a million elements. 🎯

Python's **\`bisect\`** module does binary search for you. A **module** is a toolbox of extra code that you switch on with **\`import\`**.

\`\`\`python
import bisect

prices = [3, 8, 12, 20]
i = bisect.bisect_left(prices, 12)
print(i)                    # shows: 2 (12 is at index 2)
bisect.insort(prices, 10)   # insert 10 in the right place
print(prices)               # shows: [3, 8, 10, 12, 20]
\`\`\`

\`bisect_left\` uses binary search to find where 12 is (or would go). \`insort\` inserts a value in its sorted position.

But inserting has a hidden cost. Binary search *finds* the spot in O(log n), but the list must keep its elements side by side, so every element after the spot **shifts one place right** to make room:

\`\`\`text
before:  [3, 8, 12, 20]
         12 and 20 shift right  ->  [3, 8, _, 12, 20]
insert:  [3, 8, 10, 12, 20]
\`\`\`

With n elements that can be up to n shifts: **O(n) per insert**.

| Operation | Sorted list cost |
|---|---|
| find a value | O(log n) ✅ |
| smallest / largest | O(1): just look at the ends ✅ |
| sorted order | free: it's already sorted ✅ |
| insert / delete | O(n): shifting ❌ |

Great when the data is built **once** and searched **many** times. Poor when inserts are frequent. 📖`,words:["sorted list","ascending","binary search","bisect","module","import"],quiz:{q:"You insert a value at the front of a sorted list of 1 million elements. Roughly how many elements must shift?",options:["About 20","1 million","None"],answer:1,why:"Binary search finds the spot in about 20 steps, but every element after it, all 1 million, must shift right to make room. That's why sorted-list inserts are O(n)."}},{emoji:"🌳",title:"Balanced trees: order without the shifting",explain:{what:"A balanced binary search tree (BST) keeps keys in order: smaller keys down each node's left branch, larger down the right, with a height of about log n.",how:"To find or insert a key, start at the top and go left if smaller, right if larger. Each step discards one side, so it takes about log n steps, and inserting just relinks a node: no shifting.",why:"It gives lookup, insert, delete and 'next larger key' all in O(log n), plus sorted order for free, which neither a hash map nor a sorted list can match together."},body:`Can we have fast lookup, fast inserts **and** order? Yes, with a tree.

In computing, a **tree** is a structure made of **nodes**: little boxes that each hold a key plus links to other nodes below them. Each node below another is its **child** (two or more are its children). It's drawn upside down, like a family tree, with the top node at the top.

A **binary search tree** (**BST**) is a tree where each node has at most two children and follows one rule: **everything down a node's left side (its left branch) is smaller; everything down its right branch is larger.**

\`\`\`text
            20
          /    \\
        8        30
       / \\      /  \\
      3   12   25    40
\`\`\`

To find 12: start at 20. 12 is smaller, go left to 8. 12 is bigger, go right: found it in 3 steps. Each step down throws away a whole side, like binary search.

A tree's **height** is the number of levels from top to bottom. **Balanced** means the tree is kept bushy rather than long and thin, so its height stays about **log n**: around 20 levels for a million keys. (An unbalanced tree can degrade into a long chain, with n levels.)

In a balanced BST, everything costs about one walk from top to bottom:

| Operation | Balanced BST cost |
|---|---|
| look up a key | O(log n) |
| insert / delete | O(log n): no shifting, just relink a node |
| next larger key | O(log n) |
| all keys in sorted order | walk it left-to-right: O(n) |

Python has no balanced tree built in. In an interview you can say: *"I'd use a balanced BST, such as a TreeMap in Java or the \`sortedcontainers\` package in Python."* (A **package** is a toolbox you download, made by other people.) 🌲`,words:["tree","node","child","binary search tree","BST","branch","height","balanced","package"],quiz:{q:"In the tree pictured, which path does a search for 25 take?",options:["20 → 8 → 12","20 → 30 → 40","20 → 30 → 25"],answer:2,why:"25 is bigger than 20, so go right to 30. 25 is smaller than 30, so go left to 25. Found in 3 steps. Going to 40 would mean treating 25 as bigger than 30."}},{emoji:"🔀",title:"Worked example: lookup AND sorted order",explain:{what:"Choosing a structure when a problem needs both fast lookup by key and needs to iterate over the keys in sorted order often.",how:"Compare options: a hash map must re-sort (O(n log n)) for every sorted listing; a sorted list pays O(n) per insert; a balanced BST does lookup, insert and next-larger in O(log n) with order built in.",why:"It shows the hash map's weakness (no order) and why the answer must name the rejected alternatives. The reasoning is what's being graded."},body:`**The problem:** you need fast lookup by key **and** you must go through the keys in sorted order often. To **iterate** over the keys means to go through every one of them in turn.

Picture a game with 1 million players, looked up by name. New players join and scores change 1,000 times a minute, and after **every** change the screen shows all players in name order.

**Option 1: hash map.** Lookup is O(1) average. ✅ But a hash map has no useful order, so every sorted listing means sorting all the keys: **O(n log n) each time**.

| | per listing | 1,000 listings a minute |
|---|---|---|
| sort 1 million keys | about 20 million steps | about 20 **billion** steps 😱 |

And "what's the next name after Kim?" is just as bad: the map has to check every key, O(n).

**Option 2: sorted list + binary search.** Lookup O(log n) and order for free. ✅ But each new player must be inserted into the list: **O(n) shifting**, up to a million moves per insert. ❌

**Option 3: balanced BST.** Lookup O(log n), insert O(log n), next-larger O(log n), and sorted order by walking it. ✅✅✅

So the answer, said out loud:

> *"A hash map gives O(1) average lookup but no order, so going through the keys in sorted order would cost O(n log n) every time. I'll use a balanced BST for O(log n) lookup with order built in. I rejected a sorted list because inserts would be O(n)."*

Notice the last sentence. **Naming the rejected alternative and why** is part of the answer. The interviewer is grading your **reasoning**, not just your pick. A correct choice with no reasons sounds like a lucky guess. 🎲

(If data were built once and then only searched, the sorted list would win: simpler, and inserts wouldn't matter.)`,words:["iterate"],quiz:{q:"Why is a plain hash map not enough when you need to iterate over the keys in sorted order often?",options:["Its lookup is O(n)","It has no useful order, so each sorted listing means sorting all keys, O(n log n), every time","It can't store more than a million keys"],answer:1,why:"Hash map lookup is O(1) average; that's not the problem. The problem is order: keys are scattered by hashing, so every sorted pass needs a full sort."}},{emoji:"🥞",title:"Stacks: most recent first",explain:{what:"A stack is a pile where you add (push) and remove (pop) only at the top: last in, first out (LIFO).",how:"In Python, use a list: `.append(x)` pushes onto the end and `.pop()` removes the last element. Both are O(1) because nothing else moves.",why:"Whenever the problem needs the most recently added item next (undo, back button, bracket matching, depth-first search), a stack makes that operation instant."},body:`A **stack** is a pile where you add and remove **only at the top**, like a stack of pancakes. 🥞 The last one added is the first one taken: **last in, first out**, or **LIFO**.

Adding to the top is called **push**; removing from the top is **pop**. A Python list works perfectly, using the end of the list as the top:

\`\`\`python
stack = []
stack.append("type A")   # push
stack.append("type B")   # push
stack.append("delete")   # push
print(stack.pop())       # shows: delete   (most recent comes off first)
print(stack.pop())       # shows: type B
print(stack)             # shows: ['type A']
\`\`\`

\`.append\` pushes onto the end; \`.pop()\` removes **and returns** the last element. Both are **O(1)**: nothing else moves.

**When does a stack fit?** Whenever you need **the most recently added item next**:

- **Undo** in a text editor: undo the *last* action first.
- The browser's **back button**: go back to the page you were on most recently.
- **Matching brackets** in text like \`([])\`: the most recent unclosed bracket must close first.
- **Depth-first search** (**DFS**): exploring a maze by going as deep as possible down one path, then returning to the **most recent** fork and trying the next way. The stack remembers the forks.

\`\`\`text
push A, push B, push C        top -> C
                                     B
                                     A
pop -> C, pop -> B, pop -> A   (reverse order of arrival)
\`\`\`

Things come out in **reverse order** of arrival. If that's what your problem needs, it's a stack. 🎯`,words:["stack","LIFO","push","pop","DFS"],quiz:{q:"You push 1, then 2, then 3 onto a stack, then pop twice. What's left?",options:["[1]","[3]","[1, 2]"],answer:0,why:"Pops come from the top: first 3, then 2. Only 1 remains. [3] would be what's left if you removed from the bottom, which is a queue's behaviour."}},{emoji:"🚶",title:"Queues: oldest first",explain:{what:"A queue is a line: add at the back, remove from the front, so items come out in arrival order (first in, first out, FIFO).",how:"In Python, use `collections.deque`: `.append` at the back and `.popleft()` at the front, both O(1). A list's `pop(0)` shifts every element, O(n).",why:"Whenever the problem needs the oldest item next (fair task handling, printers, breadth-first search), a queue gives it instantly."},body:`A **queue** is a line, like customers at a till. 🛒 You join at the **back** and leave from the **front**. The first to arrive is the first served: **first in, first out**, or **FIFO**.

**The trap:** a plain Python list *can* remove from the front with \`pop(0)\`, but then every remaining element shifts one place left to close the gap. That's **O(n)** per removal. With a million people in the line, each departure moves a million elements. 🐌

The right tool is a **deque** (said "deck", short for *double-ended queue*), from Python's \`collections\` module. It's built so that adding or removing at **either end** is **O(1)**.

\`\`\`python
from collections import deque

line = deque()
line.append("Ana")      # join at the back
line.append("Ben")
line.append("Cy")
print(line.popleft())   # shows: Ana   (oldest leaves first)
print(line)             # shows: deque(['Ben', 'Cy'])
\`\`\`

\`from collections import deque\` switches on the deque tool. \`.append\` adds at the back; **\`.popleft()\`** removes from the front. Both O(1).

**When does a queue fit?** Whenever you need items **in arrival order**:

- customers at a till, or print jobs waiting for a printer,
- tasks handled fairly, first come first served,
- **Breadth-first search** (**BFS**): exploring a map **level by level**, nearest places first, then places two steps away, then three. The queue holds the places waiting to be explored, in the order they were discovered.

| | list with \`pop(0)\` | deque with \`popleft()\` |
|---|---|---|
| remove from front | O(n): everything shifts | O(1) |

Same behaviour, wildly different cost. Always use a deque for a queue. ✅`,words:["queue","FIFO","deque","popleft","BFS"],quiz:{q:"Why not use `my_list.pop(0)` for a queue of 1 million items?",options:["It removes the wrong item","It shifts all remaining elements left, so each removal is O(n)","Lists can't hold a million items"],answer:1,why:"pop(0) does remove the front item correctly, but closing the gap means shifting everything after it. A deque removes from the front in O(1)."}},{emoji:"⛰️",title:"Heaps: always the smallest (or largest)",explain:{what:"A heap (priority queue) always gives quick access to the smallest item (min-heap) or largest (max-heap), even while items change.",how:"Peeking at the top is O(1); adding or removing replays one path from bottom to top, about log n steps. In Python, `heapq.heappush` and `heapq.heappop` work on a plain list.",why:"A plain list needs an O(n) scan or an O(n log n) sort every time you want the smallest. The heap's O(log n) is what makes 'most urgent first' affordable at scale."},body:`A hospital emergency room doesn't treat people in arrival order. It treats the **most urgent** patient first, whenever they arrived. 🏥 And new patients keep arriving.

A **heap** is a structure that always gives you the **smallest** item quickly (a **min-heap**) or the **largest** (a **max-heap**), even as items keep being added and removed. It's also called a **priority queue**: a queue where priority, not arrival time, decides who's next.

| Operation | Heap cost |
|---|---|
| peek at the smallest | O(1) |
| add an item | O(log n) |
| remove the smallest | O(log n) |

How does it manage O(log n)? Picture a tournament bracket where each match winner moves up a level: the overall champion (the smallest) is always at the top. When a new player arrives or the champion leaves, only one path from bottom to top needs replaying: about log n matches, not n.

In Python, the **\`heapq\`** module keeps an ordinary list in heap order:

\`\`\`python
import heapq

h = []
heapq.heappush(h, 5)
heapq.heappush(h, 1)
heapq.heappush(h, 3)
print(h[0])                  # shows: 1   (peek at the smallest)
print(heapq.heappop(h))      # shows: 1   (remove the smallest)
print(heapq.heappop(h))      # shows: 3
\`\`\`

**\`heappush\`** adds and restores the order; **\`heappop\`** removes and returns the smallest. \`h[0]\` is always the smallest.

Why not just a list? Finding the smallest means scanning: **O(n)** every time. Sorting after every insert: **O(n log n)** every time. With 1 million items and 1 million changes, a scan each time is about **a trillion** steps; the heap is about 20 million. 🤯

**When does a heap fit?** Whenever you repeatedly need **the current smallest or largest** among changing items: triage, *"keep the top 10 scores seen so far"*, or *"which event happens next?"* by time.`,words:["heap","min-heap","max-heap","priority queue","heapq","heappush","heappop"],quiz:{q:"You push 7, 2 and 9 into a min-heap and then pop once. What comes out?",options:["2","7","9"],answer:0,why:"A min-heap always pops the smallest, 2, regardless of arrival order. 7 arrived first, which is what a queue would return."}},{emoji:"🤔",title:"Stack, queue or heap? Ask which item you need next",explain:{what:"A decision rule for stack versus queue versus heap: choose by which item you need to take out next.",how:"Most recent next: stack. Oldest next (arrival order): queue. Current smallest or largest next: heap. Ignore the order the data arrives in.",why:"All three hold changing collections; only the retrieval order differs. Asking 'which item next?' turns a confusing choice into a one-line decision."},body:`All three hold a changing collection and let you take items out. The **only** real difference is **which** item comes out next. So that's the question that decides:

> **"Which item do I need to take out next?"**

| You need next... | Structure | Python | Cost per add/remove |
|---|---|---|---|
| the **most recent** item | stack | list: \`append\`, \`pop()\` | O(1) |
| the **oldest** item (arrival order) | queue | deque: \`append\`, \`popleft()\` | O(1) |
| the **smallest or largest** item | heap | \`heapq\` | O(log n) |

**Ignore how the data arrives.** Data always arrives in *some* order; that doesn't mean you need it in that order. In the emergency room, patients arrive one after another, but you need the most urgent next, so it's a heap, not a queue.

Practice:

| Situation | Item needed next | Answer |
|---|---|---|
| "Undo" button | the last action | stack |
| Printer handling documents | the oldest document | queue |
| Ride-sharing: assign the nearest driver | the smallest distance | heap |
| Checking brackets \`{[()]}\` | the most recent open bracket | stack |
| Exploring a map nearest-first | the earliest discovered place | queue |

If you used the wrong one, you'd get the right items in the wrong order: undoing your *first* action instead of your last, or treating a sprained ankle before a heart attack. 😬`,words:[],quiz:{q:"A server handles requests strictly in the order they arrived. Which structure?",options:["Stack","Heap","Queue"],answer:2,why:"Arrival order means oldest first: a queue. A stack would answer the newest request first, and a heap would pick by some priority value."}},{emoji:"🧱",title:"Worked example: matching brackets with a stack",explain:{what:"Bracket matching: checking that every closing bracket matches the most recent unmatched opening bracket, using a stack.",how:"Push each opening bracket. On a closing bracket, pop the top and check it's the matching kind; an empty stack or a wrong kind means unbalanced. At the end the stack must be empty.",why:"'Most recent unclosed bracket must close first' is exactly last in, first out, so a stack gives an O(n) one-pass answer."},body:`**Problem:** is a piece of text like \`"([]{})"\` properly nested? A piece of text in a program is called a **string**. Each closing bracket must match the **most recent** unmatched opening bracket. "Most recent first" means: stack.

\`\`\`python
def balanced(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("([]{})"))   # True
print(balanced("(]"))       # False
print(balanced("(("))       # False
\`\`\`

Line by line:
- A **function** is a named, reusable recipe; **\`def\`** starts one and **\`return\`** hands back its answer.
- \`pairs\` is a dictionary mapping each closing bracket to the opening bracket it needs.
- A **for loop** (\`for ch in s:\`) repeats its indented lines once for each character \`ch\`.
- **\`if\`** runs its lines only when a condition is true; **\`elif\`** ("else if") is checked only when the \`if\` wasn't true.
- Opening bracket? Push it.
- Closing bracket? **\`not stack\`** is true when the stack is empty. If it's empty, or the popped bracket isn't the one we need (\`!=\` means "not equal"), return **\`False\`** (Python's "no").
- At the end, \`return not stack\` is True only if the stack is empty: every bracket was closed.

Trace for \`"([]{})"\`:

| Step | ch | Action | Stack after |
|---|---|---|---|
| 1 | ( | push | \`(\` |
| 2 | [ | push | \`( [\` |
| 3 | ] | pop \`[\`, matches | \`(\` |
| 4 | { | push | \`( {\` |
| 5 | } | pop \`{\`, matches | \`(\` |
| 6 | ) | pop \`(\`, matches | empty |
| end | | stack empty: **True** | |

Each character is pushed or popped once: **O(n) time**, and up to **O(n) space** for the stack (if every character is an opening bracket). ✅`,words:["string","function","def","return","for loop","if","elif","not","False"],quiz:{q:'What does `balanced("{[}]")` return?',options:["True","False, because `}` pops `[`, which doesn't match","False, because the stack is empty at the end"],answer:1,why:"Push `{`, push `[`. Then `}` pops `[`, but `}` needs `{`: mismatch, return False immediately. The brackets overlap instead of nesting."}},{emoji:"🏥",title:"Worked example: hospital triage with a heap",explain:{what:"Triage with a min-heap: always taking the patient with the smallest urgency number, whenever they arrived.",how:"Store (urgency, name) tuples in a heap. Tuples compare by their first item, so heappop always returns the most urgent; each push and pop costs O(log n).",why:"It shows why arrival order is a red herring: a queue or stack would treat the wrong patient. The question 'which item next?' picks the heap."},body:`**Problem:** patients arrive with an urgency number, where **1 is most urgent**. Always treat the most urgent waiting patient next. Arrival order doesn't matter; the **smallest urgency** does. So: a min-heap.

\`\`\`python
import heapq

waiting = []
heapq.heappush(waiting, (3, "Ana"))
heapq.heappush(waiting, (1, "Ben"))
heapq.heappush(waiting, (2, "Cy"))
print(heapq.heappop(waiting))   # (1, 'Ben')
heapq.heappush(waiting, (1, "Dee"))
print(heapq.heappop(waiting))   # (1, 'Dee')
print(heapq.heappop(waiting))   # (2, 'Cy')
\`\`\`

Each entry is a **tuple**: a small fixed group of values in round brackets, like \`(3, "Ana")\`. Python compares tuples by their **first** item, so the smallest urgency rises to the front. \`heappush\` adds in O(log n); \`heappop\` removes the most urgent in O(log n).

| Step | Operation | Returned | Waiting afterwards (by urgency) |
|---|---|---|---|
| 1 | push (3, Ana) | | Ana 3 |
| 2 | push (1, Ben) | | Ben 1, Ana 3 |
| 3 | push (2, Cy) | | Ben 1, Cy 2, Ana 3 |
| 4 | pop | Ben 1 | Cy 2, Ana 3 |
| 5 | push (1, Dee) | | Dee 1, Cy 2, Ana 3 |
| 6 | pop | Dee 1 | Cy 2, Ana 3 |
| 7 | pop | Cy 2 | Ana 3 |

(The "waiting" column is shown sorted to make it readable. Inside, a heap only guarantees the smallest is at index 0; the rest is only partly ordered.)

**Ana arrived first but is treated last.** Is that right? Yes! Her urgency is 3. Compare the wrong structures:

| Structure | Who's treated first? | Correct? |
|---|---|---|
| queue (oldest first) | Ana (urgency 3) | ❌ |
| stack (newest first) | Cy (urgency 2), with Ben waiting | ❌ |
| min-heap (smallest first) | Ben (urgency 1) | ✅ |

The right structure came from one question: *"which patient do I need next?"* 🩺`,words:["tuple"],quiz:{q:'After the steps above, one more patient arrives: (2, "Eve"). Then you pop once. Who comes out?',options:["Ana","Eve","It's a tie, so either could"],answer:1,why:"Only Ana (3) and Eve (2) are waiting. The smallest urgency, 2, belongs to Eve, so she comes out even though Ana has waited longest."}},{emoji:"🕸️",title:"Graphs and tries, briefly",explain:{what:"A graph stores things (each a vertex) and the connections between them (edges). A trie stores words letter by letter so words with the same start share a path.",how:"A graph is usually kept as an adjacency list: a dictionary from each vertex to its neighbours. A trie steps down one letter per level, so finding all words starting with 'pre' means walking three steps.",why:"Graphs answer relationship questions (who's connected, shortest route); tries answer prefix questions (autocomplete) that a hash set can't answer without checking every word."},body:`Two more structures, each made for one special kind of question.

**Graphs: for relationships.** A **graph** is a set of things, each called a **vertex**, plus connections between them, each called an **edge**. People and friendships. Cities and roads. Tasks and "this must happen before that". 🗺️

Choose a graph when the problem is about **who is connected to whom**. The usual way to store one in Python is an **adjacency list**: a dictionary mapping each vertex to a list of its neighbours.

\`\`\`python
roads = {
    "Leeds": ["York", "Hull"],
    "York": ["Leeds"],
    "Hull": ["Leeds"],
}
print(roads["Leeds"])   # shows: ['York', 'Hull']
\`\`\`

Breadth-first search on a graph like this finds the **shortest path** measured in number of steps (fewest roads travelled), because it explores nearest places first.

**Tries: for prefixes.** A **prefix** is the start of a word: "ca" is a prefix of "cat" and "car". A **trie** (said "try", also called a *prefix tree*) is a tree where each step down adds **one letter**, so all words starting with the same letters share the same path:

\`\`\`text
        (start)
           |
           c
           |
           a
         /   \\
        t     r
      (cat) (car)
\`\`\`

Choose a trie for **prefix questions** over many words: autocomplete (*"all words starting with \`pre\`"*), or *"is any stored word a prefix of this one?"*. A hash set can answer *"is this exact word stored?"* in O(1), but **not** *"which words start with \`pre\`?"* without checking every single word. In a trie you walk down p, r, e (3 steps) and everything below is your answer. ⌨️`,words:["graph","vertex","edge","adjacency list","prefix","trie"],quiz:{q:`Which structure suits autocomplete: 'show all stored words starting with "pho"'?`,options:["A hash set","A trie","A queue"],answer:1,why:'A trie walks p, h, o and everything below that point starts with "pho". A hash set only answers exact-word questions; it would have to check every word.'}},{emoji:"🗺️",title:"The cheat sheet",explain:{what:"A table of average costs for every core structure across the main operations: lookup, insert, delete, smallest/largest and sorted order.",how:"List your operations, find the column for the most frequent one, choose a structure that's cheap there, check the rarer operations, and name the runner-up.",why:"It turns the method into a lookup you can rebuild from understanding, and shows at a glance why no single structure wins every column."},body:`Here's every structure side by side (average costs, n items). Read across a row to see a structure's strengths; read down a column to find the best structure for an operation.

| Structure | Lookup | Insert | Delete | Smallest / largest | Sorted order |
|---|---|---|---|---|---|
| Unsorted list | O(n) | O(1) at end | O(n) | O(n) | sort: O(n log n) |
| Sorted list | O(log n) | O(n) | O(n) | O(1) at the ends | free |
| Hash map / set | O(1) average | O(1) average | O(1) average | O(n) | sort: O(n log n) |
| Balanced BST | O(log n) | O(log n) | O(log n) | O(log n) | free (in-order walk) |
| Heap | O(n) | O(log n) | O(log n), top only | O(1) peek | no |
| Stack | top only | O(1) | O(1), top only | no | no |
| Queue (deque) | front/back only | O(1) | O(1), front only | no | no |

How to use it, for a new problem:

1. **List the operations** and how often each happens.
2. **Find the column** for the most frequent one and pick a structure that's cheap there.
3. **Check the other columns** for your rarer operations. Nothing disastrous? Done.
4. **Name the runner-up** and why it lost.

**Example:** *"Store 1 million product IDs; check 'is this ID valid?' millions of times; never need order."* Most frequent: lookup. Cheapest lookup column: hash set, O(1) average. Rare operations: none needing order. Runner-up: sorted list, O(log n) lookup, rejected because we don't need order and O(1) beats O(log n).

You don't need to memorise the table. If you understand *why* each cell is what it is (hashing, halving, shifting, piles, lines, tournaments), you can rebuild it on the spot. 🧠`,words:[],quiz:{q:"You need 'give me the smallest' and 'add an item' thousands of times, and never need lookup by key. Which structure?",options:["Heap","Hash map","Queue"],answer:0,why:"Heap: O(1) peek at the smallest and O(log n) insert. A hash map needs O(n) to find the smallest, and a queue gives the oldest, not the smallest."}},{emoji:"🗄️",title:"When nothing fits: 10 billion rows",explain:{what:"When data is too big for RAM (like 10 billion rows), in-memory structures like hash maps are off the table, and you switch to disk-based or one-pass approaches.",how:"Estimate the memory (10 billion entries × tens of bytes = hundreds of gigabytes), say it aloud as the reason, then offer: stream with a small summary, external merge sort, partition into files, or a database query.",why:"Real datasets often dwarf memory. Noticing the limit and naming a direction shows you think about real systems, not just interview-sized inputs."},body:`Everything so far assumes the data fits in **RAM**, the computer's fast working memory: tens of **gigabytes** on a laptop (a gigabyte is about a billion **bytes**, and a byte is one tiny storage box, roughly one letter of text).

Now the interviewer says: *"There are 10 billion rows."* 😱

A Python dictionary entry costs tens of bytes, plus the keys and values themselves. 10 billion entries × tens of bytes = **hundreds of gigabytes**. That's more than any laptop has. The usual O(1) answer is **off the table**, and you should say the memory limit aloud **as the reason**:

> *"A set of 10 billion IDs won't fit in memory, so I wouldn't build one."*

Then raise options. Data that doesn't fit in RAM lives on the **disk**: the large, slower, permanent storage that keeps files.

- **Stream** the data: read it once, piece by piece, keeping only what you need: a running total, a count, or a heap of the top k items. "Top 10 scores" needs a heap of just **10 entries**, not 10 billion. 🌊
- **Sort on disk** with an **external merge sort**: sort **chunks** (pieces small enough to fit in memory), write each to disk, then **merge** them, meaning combine sorted pieces into one sorted file by repeatedly taking the smallest front item. Afterwards, equal items sit next to each other, so one pass finds duplicates or groups.
- **Partition** the data: split it into many smaller files by a rule (for example, a hash of the key), so equal keys land in the same file and each file fits in memory.
- **Use a database**: a system that stores data on disk and answers questions about it. A question to a database is a **query**. Databases keep **indexes** (like the index at the back of a book) so they can answer without loading everything.

The interviewer isn't expecting a perfect design. They want to hear you **notice the memory limit** and name a sensible direction. 🧭`,words:["RAM","gigabyte","byte","disk","stream","external merge sort","chunk","merge","partition","database","query"],quiz:{q:"You need the 10 highest scores from 10 billion rows. What's a sensible approach?",options:["Put all rows in a dictionary first","Stream through once, keeping a heap of just the top 10","Sort all 10 billion rows in memory"],answer:1,why:"A heap of 10 entries fits anywhere, and one pass over the data is enough. The other two need all 10 billion rows in memory at once, which won't fit."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Reaching for a dictionary for everything.** It has no order and no fast smallest or largest. *Fix:* write the operations down first.

2. **Using \`list.pop(0)\` as a queue.** It shifts every element: O(n). *Fix:* \`collections.deque\` with \`popleft\`.

3. **Sorting a list after every insert to get the smallest.** That's O(n log n) per insert. *Fix:* a heap.

4. **Choosing by how data arrives instead of what you need next.** Arrival order only matters if you need oldest first. *Fix:* ask *"which item do I take out next?"*

5. **Forgetting that a sorted list's insert is O(n).** Binary search finds the spot in O(log n), but inserting still shifts. *Fix:* mention it, and consider a balanced tree if inserts are frequent.

6. **Not naming the rejected alternative.** *Fix:* one sentence: *"X would work but costs Y, so I chose Z."*

7. **Assuming everything fits in RAM.** *Fix:* estimate the bytes when the input is in the billions.

Spot the trap:

\`\`\`python
import heapq
tasks = [5, 1, 4]
heapq.heapify(tasks)                 # arrange the list into heap order: O(n)
tasks.sort()                         # ...then sort it again "to be safe"
print(heapq.heappop(tasks))          # 1
\`\`\`

**\`heapify\`** turns an existing list into a heap in one O(n) go. The extra \`.sort()\` is O(n log n) of wasted work: the heap already guarantees the smallest comes out first. Trust the structure. 🙃`,words:["heapify"],quiz:{q:"A candidate implements a queue with a list and `pop(0)`, on a million items. What's the problem?",options:["Nothing; it's O(1)","Each `pop(0)` shifts all remaining elements, so it's O(n) per removal","Lists can only be used as stacks"],answer:1,why:"Removing from the front of a list closes the gap by shifting everything. A deque does front removal in O(1). Lists are fine as stacks because they pop from the end."}},{emoji:"🎤",title:"How this shows up in interviews",body:`A big part of many interviews is exactly this: *"given the problem, which structure, and why?"* Use a **three-beat answer**:

1. **The operation:** *"The hot operation is looking up a user by ID, thousands of times."*
2. **The choice and its cost:** *"So a hash map: O(1) average lookup and insert, O(n) memory."*
3. **The rejected alternative:** *"A list would work, but each lookup is O(n). A balanced BST gives order I don't need, at O(log n)."*

Three sentences, and the interviewer can see your entire reasoning. 🎯

**Expect follow-ups that change the requirements:**

| Follow-up | What it's testing | Your move |
|---|---|---|
| *"Now we also need them in sorted order."* | can you spot the hash map's weakness? | move to a balanced BST or sorted structure |
| *"Now always give me the highest score."* | can you spot "current largest"? | heap |
| *"Now handle them strictly in arrival order."* | oldest first? | queue (deque) |
| *"Now the data is 10 billion rows."* | do you notice memory? | say the limit aloud; stream, disk sort, partition, database |

Each follow-up tests whether you **re-run the method** rather than defending your first answer. It's perfectly fine to say *"In that case I'd switch to..."*. Changing your mind when the requirements change isn't weakness; it's exactly the skill being tested. 💪`,words:[],quiz:{q:"The interviewer adds: 'Now we also need the keys in sorted order.' You chose a hash map. Best response?",options:[`"A hash map is still fine; I'll sort when needed." (without mentioning cost)`,'"Hash maps are always best."',`"Then I'd switch to a balanced BST: O(log n) lookup with order built in, instead of re-sorting at O(n log n) each time."`],answer:2,why:"The requirement changed, so re-run the method and name the cost that made you switch. Defending the first answer without the cost misses what's being tested."}},{emoji:"🏁",title:"Recap: the right tool for the job",body:`Here's what you can now do:

- 🎯 **Choose by the operation you need most**, then check the rare operations are acceptable. Never start from the data's shape.
- 🔑 **Hash map / set:** O(1) average lookup by key, **no order**. Sorted listing costs O(n log n) every time.
- 🌳 **Lookup plus order:** a **balanced BST** (O(log n) for lookup, insert and next-larger) or a **sorted list + binary search** (O(log n) lookup, O(n) insert).
- 🥞 **Stack** = most recent first (undo, brackets, DFS).
- 🚶 **Queue** = arrival order (BFS, fair task handling). Use a deque, never \`pop(0)\`.
- ⛰️ **Heap** = the current smallest or largest, O(log n) per change.
- 🤔 For stack vs queue vs heap, ask **"which item do I take out next?"**, not how the data arrives.
- 🕸️ **Graph** for relationships; **trie** for prefix search.
- 🗣️ **Always name the alternative you rejected, and why.**
- 🗄️ At **10 billion rows**, say the memory limit aloud; then stream, sort on disk, partition, or use a database.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Match each need to its structure: (a) most recent first, (b) arrival order, (c) current smallest.",options:["(a) stack, (b) queue, (c) heap","(a) queue, (b) stack, (c) heap","(a) heap, (b) queue, (c) stack"],answer:0,why:"Stack is last in, first out; queue is first in, first out; heap always gives the smallest (or largest). The second option swaps stack and queue, the classic mix-up."}}],glossary:[{term:"data structure",meaning:"A way of organising data in memory so that certain jobs on it are fast."},{term:"memory",meaning:"The computer's fast working storage, where it keeps information while a program runs."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"Items kept in order, written with square brackets like [70, 95, 88]."},{term:"element",meaning:"One item stored in a list or other structure."},{term:"index",meaning:"An element's position number in a list, counting from 0. (A database index is different: a lookup guide, like the index at the back of a book.)"},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"method",meaning:"A tool attached to a value and used with a dot, like scores.append(60)."},{term:"array",meaning:"Items stored side by side in memory, so any position can be reached instantly. Python's list is built on one."},{term:"n",meaning:"How many items there are in the structure."},{term:"key",meaning:"What you look something up by, like a username or a coat-check ticket."},{term:"value",meaning:"What you get back when you look up a key, like a user's score or your coat."},{term:"operation",meaning:"A job you do to the data: look something up, insert, delete, find the smallest, list in order."},{term:"insert",meaning:"Add a new item to a structure."},{term:"delete",meaning:"Remove an item from a structure."},{term:"Big-O",meaning:"A label for how the cost of an operation grows as the number of items grows, written like O(1) or O(n)."},{term:"O(1)",meaning:"Constant cost: the same however many items there are."},{term:"O(log n)",meaning:"Cost that grows very slowly: about 20 steps for a million items, 30 for a billion."},{term:"O(n)",meaning:"Cost that grows in step with the number of items."},{term:"O(n log n)",meaning:"n times log n: the usual cost of sorting. About 20 million steps for a million items."},{term:"log n",meaning:"How many times you can halve n before reaching 1."},{term:"sorting",meaning:"Putting items in order. Doing it well costs O(n log n)."},{term:"average case",meaning:"The typical cost over many operations, allowing for rare slow moments."},{term:"worst case",meaning:"The cost on the unluckiest possible input."},{term:"hash map",meaning:"A structure that stores key-value pairs and finds any key in O(1) on average by calculating its slot. In Python, a dictionary."},{term:"hashing",meaning:"Turning a key into a slot number with a quick calculation, so the structure can jump straight to it."},{term:"dictionary",meaning:`Python's hash map, written with curly brackets like {"ana": 31}. It pairs each key with a value.`},{term:"in",meaning:`The Python word that asks 'is this here?', as in "ana" in age.`},{term:"True",meaning:"Python's word for 'yes' or 'true'."},{term:"hash set",meaning:"Like a hash map but storing only keys, no values. Perfect for 'have I seen this?'."},{term:"set",meaning:`Python's hash set, written like {"ana", "ben"}.`},{term:"sorted list",meaning:"A list kept in ascending order, so binary search works on it."},{term:"ascending",meaning:"Going up: smallest first, largest last."},{term:"binary search",meaning:"Finding a value in sorted data by checking the middle and discarding the half it can't be in, again and again."},{term:"bisect",meaning:"A Python module that does binary search on sorted lists and can insert into them in order."},{term:"module",meaning:"A toolbox of extra Python code, such as bisect or heapq, that you switch on with import."},{term:"import",meaning:"The Python word that switches on a module, as in import heapq."},{term:"tree",meaning:"A structure of nodes linked from a single top node downwards, drawn like an upside-down family tree."},{term:"node",meaning:"One box in a tree, holding a key and links to the nodes below it."},{term:"child",meaning:"A node directly below another node in a tree."},{term:"binary search tree",meaning:"A tree where each node has at most two children, with smaller keys down the left side and larger keys down the right."},{term:"BST",meaning:"Short for binary search tree."},{term:"branch",meaning:"In a tree, everything hanging below one side of a node: its left branch or its right branch."},{term:"height",meaning:"The number of levels in a tree, from the top node to the lowest."},{term:"balanced",meaning:"Kept bushy rather than long and thin, so a tree's height stays about log n."},{term:"package",meaning:"A toolbox of code made by other people that you download and add to Python, like sortedcontainers."},{term:"iterate",meaning:"Go through every item in turn, one after another."},{term:"stack",meaning:"A pile where you add and remove only at the top: last in, first out."},{term:"LIFO",meaning:"Last in, first out: the newest item is the first one taken. How a stack behaves."},{term:"push",meaning:"Add an item to the top of a stack."},{term:"pop",meaning:"Remove and return an item: from the top of a stack, or the end of a Python list."},{term:"DFS",meaning:"Depth-first search: exploring a maze or network by going as deep as possible, then returning to the most recent fork. Uses a stack."},{term:"queue",meaning:"A line where you add at the back and remove from the front: first in, first out."},{term:"FIFO",meaning:"First in, first out: the oldest item is the first one taken. How a queue behaves."},{term:"deque",meaning:"Short for double-ended queue, said 'deck'. A Python structure that adds or removes at either end in O(1)."},{term:"popleft",meaning:"The deque method that removes and returns the item at the front, in O(1)."},{term:"BFS",meaning:"Breadth-first search: exploring level by level, nearest places first. Uses a queue."},{term:"heap",meaning:"A structure that always gives quick access to the smallest (or largest) item, even as items change."},{term:"min-heap",meaning:"A heap that gives the smallest item first."},{term:"max-heap",meaning:"A heap that gives the largest item first."},{term:"priority queue",meaning:"Another name for a heap: a line where priority, not arrival time, decides who's next."},{term:"heapq",meaning:"Python's module for keeping an ordinary list in min-heap order."},{term:"heappush",meaning:"The heapq tool that adds an item to a heap in O(log n)."},{term:"heappop",meaning:"The heapq tool that removes and returns the smallest item in O(log n)."},{term:"string",meaning:'A piece of text in a program, such as "([]{})".'},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def balanced(s):"},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"for loop",meaning:"Code written like for ch in s: that repeats its indented lines once for each item."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"elif",meaning:"Short for 'else if': a condition checked only when the if above it wasn't true."},{term:"not",meaning:"The Python word that flips true and false. not stack is true when the stack is empty."},{term:"False",meaning:"Python's word for 'no' or 'not true'."},{term:"tuple",meaning:'A small fixed group of values in round brackets, like (3, "Ana"). Compared item by item, starting with the first.'},{term:"graph",meaning:"A set of things (each called a vertex) plus the connections between them (edges), like people and friendships."},{term:"vertex",meaning:"One thing in a graph, such as one person or one city."},{term:"edge",meaning:"A connection between two things in a graph, such as a friendship or a road."},{term:"adjacency list",meaning:"A common way to store a graph: a dictionary mapping each vertex to a list of its neighbours."},{term:"prefix",meaning:'The start of a word: "ca" is a prefix of "cat".'},{term:"trie",meaning:"Said 'try'. A tree where each step down adds one letter, so words with the same start share a path. Good for prefix searches."},{term:"RAM",meaning:"The computer's fast working memory, typically tens of gigabytes on a laptop."},{term:"gigabyte",meaning:"About a billion bytes."},{term:"byte",meaning:"One tiny storage box in memory, roughly enough for one letter of text."},{term:"disk",meaning:"The computer's large, slower, permanent storage, which keeps files even when the power is off."},{term:"stream",meaning:"Read data once, piece by piece, keeping only a small summary in memory."},{term:"external merge sort",meaning:"Sorting data too big for memory: sort chunks, write them to disk, then merge them into one sorted file."},{term:"chunk",meaning:"A piece of a large dataset small enough to fit in memory."},{term:"merge",meaning:"Combine sorted pieces into one sorted whole by repeatedly taking the smallest front item."},{term:"partition",meaning:"Split a large dataset into smaller files by a rule, so each file fits in memory and related items stay together."},{term:"database",meaning:"A system that stores data on disk and answers questions about it, using indexes to avoid loading everything."},{term:"query",meaning:"A question asked of a database."},{term:"heapify",meaning:"The heapq tool that rearranges an existing list into heap order in one O(n) pass."}]};export{e as default};
