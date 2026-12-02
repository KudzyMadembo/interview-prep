const e={id:"graphs-topo-sort-and-union-find",unitId:"graphs",order:3,title:"Topological sort, cycle detection and union-find",summary:"Three graph algorithms go one step beyond plain traversal and come up again and again: topological sort (ordering tasks so every prerequisite comes first), cycle detection (spotting impossible circular dependencies), and union-find (tracking which items are in the same group as connections arrive). This lesson defines every term, traces Kahn's algorithm, three-colour DFS and union-find by hand, and explains why each costs what it costs. You will be able to choose the right one from the wording of a question and explain it aloud.",keyPoints:["Build the graph first: an adjacency list (dict from node to the nodes it points to) and, for directed graphs, an in-degree count (how many arrows point into each node). Both take O(V + E).","Kahn's algorithm: queue every node with in-degree 0; repeatedly pop one, append it to the order, and decrement the in-degree of each node it points to, queueing any that reach 0. Each node is queued once and each edge decremented once, so O(V + E).","If Kahn's order is shorter than the number of nodes, there is a cycle: nodes on a cycle wait for each other and never reach in-degree 0.","Directed cycle detection with DFS needs three colours: white (not seen), grey (on the current path), black (finished). Reaching a grey node is a back edge, which means a cycle; reaching a black node is not.","A single visited flag gives false alarms in a directed graph, for example a diamond A to B, A to C, B to D, C to D. In an undirected graph, ignore the edge back to the parent; any other visited neighbour closes a cycle.","Union-find keeps a parent pointer per item; find follows pointers to the group's root, union joins two roots. Without care, trees become long chains and find is O(n).","Path compression (point every node on a find path straight at the root) and union by rank (hang the shorter tree under the taller) together give effectively O(1) amortised time per operation.","Cue words: prerequisites, build order, dependencies mean topological sort; groups, connected, redundant connection, edges arriving over time mean union-find."],body:"",resources:[{title:"NeetCode: Course Schedule",url:"https://neetcode.io/problems/course-schedule",type:"practice",free:!0},{title:"GeeksforGeeks: Topological sorting",url:"https://www.geeksforgeeks.org/topological-sorting/",type:"article",free:!0},{title:"GeeksforGeeks: Union-find (disjoint set union)",url:"https://www.geeksforgeeks.org/introduction-to-disjoint-set-data-structure-or-union-find-algorithm/",type:"article",free:!0},{title:"MIT 6.006 Introduction to Algorithms (graph lectures)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0}],video:{youtubeId:"eL-KzMXSXXI",title:"Topological Sort Algorithm | Graph Theory",channel:"WilliamFiset"},check:[{q:"Walk through Kahn's algorithm on the prerequisites A before B, A before C, B before C, and explain how it detects a cycle.",rubric:["Build in-degrees: A has 0, B has 1, C has 2. Start the queue with A.","Pop A, append it to the order, decrement B and C; B drops to 0 and is enqueued. Pop B, decrement C to 0, enqueue C. Pop C. Order is A, B, C.","If a cycle exists, the nodes in it never reach in-degree 0, so the final order is shorter than V; that mismatch is the cycle signal.","Time is O(V + E) because each node is enqueued once and each edge is decremented once."]},{q:"Explain why DFS cycle detection in a directed graph needs three colours rather than a simple visited flag.",rubric:["A visited flag alone cannot tell the difference between 'currently on the recursion stack' and 'fully explored earlier'.","Reaching a grey (in-progress) node means there is a path from it back to itself, which is a back edge and therefore a cycle.","Reaching a black (done) node is a cross edge or forward edge in a DAG and is not a cycle, so it must not trigger a false positive.","In an undirected graph the same idea reduces to ignoring the edge back to the parent, since any other visited neighbour closes a cycle."]},{q:"What do path compression and union by rank each fix in a naive union-find, and how would you explain the resulting complexity to an interviewer?",rubric:["Naive find can walk a long chain of parents if trees become tall, making find O(n) in the worst case.","Path compression points every node on the find path directly at the root so later finds are short.","Union by rank (or size) attaches the shorter tree under the taller one so trees stay shallow in the first place.","Together they give amortised near-constant time per operation (inverse Ackermann); say 'effectively O(1) amortised' and name the two optimisations."]}],bites:[{emoji:"🎓",title:"Which course first?",body:`You're planning your semester. 📚 Data Structures needs Programming 1. Algorithms needs Data Structures **and** Discrete Maths. In what order can you take them? Is there any order at all?

Now imagine the handbook has a typo: Algorithms needs Data Structures, **and** Data Structures needs Algorithms. No order can ever work. You'd want a program that **notices** instead of looping forever. 🔁

A second situation. A company is joining up duplicate customer accounts. Whenever two accounts share an email address, they belong to the same person. These pairs arrive **one at a time**, and at any moment someone may ask: *"Are these two accounts the same person?"* or *"How many different people are there?"* Rebuilding everything from scratch after every pair would be painfully slow. 🐌

These are the jobs of three tools:
- **topological sort**: put tasks in an order that respects every "this before that" rule,
- **cycle detection**: notice when the rules contradict each other,
- **union-find**: keep track of groups that merge over time.

**By the end of this lesson you'll be able to:**
- turn a list of "before" pairs into a graph,
- produce a valid order (and spot an impossible one) with Kahn's method,
- detect cycles with a three-colour trick, and explain why one "seen it" flag isn't enough,
- build union-find with the two tweaks that make it lightning fast,
- say all of it out loud in a job **interview**.

Every word gets explained as it appears. Let's plan that semester. 🗓️`,words:["topological sort","cycle detection","union-find","interview"],quiz:{q:"The handbook says A needs B and B needs A. What should a good course-ordering program do?",options:["Report that no valid order exists","Pick A first anyway","Loop forever trying"],answer:0,why:"Two courses that each require the other can never be ordered. The program should detect this contradiction and say so, rather than guessing or getting stuck."}},{emoji:"📏",title:"Code, lists and counting work",explain:{what:"Big-O is a label for how a job's work grows as its input grows; n is the number of items.",how:"Count the steps for n items and keep the overall shape: fixed (O(1)), in step with n (O(n)), or n times n (O(n²)). log n is the number of halvings from n down to 1.",why:"Every tool in this lesson is chosen and defended by its Big-O, and the difference between O(n) and O(n²) at a million items is the difference between instant and days."},body:`**Code** is instructions for a computer, written in a **programming language** (words and rules a computer understands). We use **Python**, which reads almost like English.

A **list** is a row of items in order, in square brackets. Each item's position is its **index**, counting from 0. A **string** is a piece of text in quote marks; Python can loop over a string letter by letter, so \`"ABC"\` can stand for the three items A, B and C.

\`\`\`python
order = ["A", "B", "C"]
print(order[0])   # shows: A
\`\`\`

\`print\` shows something on screen. Text after \`#\` is a **comment**: a note the computer ignores.

To compare ideas we ask: **as the input grows, how much more work is there?** The answer is written in **Big-O** (said "big oh"), and a job's Big-O is its **complexity**. With n items:

- **O(1)**: the same work whatever the size.
- **O(n)**: work grows in step with n.
- **log n**: how many times you can halve n before reaching 1. About 20 for a million.
- **O(n²)**: about n × n steps, like every item doing something with every other item.

| n | O(1) | O(n) | O(n²) |
|---|---|---|---|
| 1,000 | 1 | 1,000 | 1 million |
| 1 million | 1 | 1 million | 1 trillion 😱 |

That last column is what union-find's two tweaks rescue us from. Hold that thought.`,words:["code","programming language","Python","list","index","string","print","comment","Big-O","complexity","O(1)","O(n)","log n","O(n²)"],quiz:{q:"A job is O(n²). n grows from 1,000 to 2,000. What happens to the work?",options:["It doubles","It roughly quadruples","It stays the same"],answer:1,why:"O(n²) means work grows like n × n. Doubling n gives 2 × 2 = 4 times the work: from about 1 million to about 4 million steps."}},{emoji:"➡️",title:"Graphs with arrows",explain:{what:"A directed graph is nodes joined by one-way arrows; a topological order lists every node so that all arrows point forward.",how:"Read A -> B as 'A before B'. An order is valid if, for every arrow, its start appears earlier in the list than its end. A cycle makes that impossible.",why:"Ordering tasks with dependencies and spotting contradictory rules are the same problem: a topological order exists exactly when the graph has no cycle (is a DAG)."},body:`A **graph** is a set of **nodes** (also called **vertices**: the things) joined by **edges** (the connections). **V** is the number of nodes and **E** the number of edges.

An **undirected** edge works both ways, like a friendship. A **directed** edge is a one-way arrow. In this lesson, \`A -> B\` means **"A must come before B"**.

\`\`\`text
Programming 1 -> Data Structures -> Algorithms
                                      ^
Discrete Maths -----------------------+
\`\`\`

A **cycle** is a path of arrows that comes back to where it started, like A -> B -> A. 🔁 A directed graph with **no** cycles is called a **DAG** (directed acyclic graph; *acyclic* just means "no cycles").

A **topological order** is a list of **all** the nodes where every arrow points **forward**: from earlier in the list to later. For the courses above, one valid order is:

> Programming 1, Discrete Maths, Data Structures, Algorithms

Check every arrow: Programming 1 is before Data Structures ✅, Data Structures before Algorithms ✅, Discrete Maths before Algorithms ✅. (Discrete Maths first would work too: orders aren't always unique.)

**Only a DAG has a topological order.** If there's a cycle A -> B -> A, then A must come before B **and** B before A. Impossible. So "find an order" and "detect a cycle" are two sides of the same coin. 🪙

Most graph work in this lesson costs **O(V + E)**: look at each node once and each edge once.`,words:["graph","node","vertices","edge","V","E","undirected","directed","cycle","DAG","topological order","O(V + E)"],quiz:{q:"Arrows: X -> Y, Y -> Z, X -> Z. Which is a valid topological order?",options:["Y, X, Z","X, Z, Y","X, Y, Z"],answer:2,why:"X must precede Y and Z, and Y must precede Z. Only X, Y, Z has every arrow pointing forward. X, Z, Y breaks Y -> Z."}},{emoji:"📥",title:"In-degree: counting what you're waiting for",explain:{what:"A node's in-degree is how many arrows point into it: how many prerequisites it still has.",how:"Nodes with in-degree 0 are ready. Taking a ready node removes its outgoing arrows, lowering each target's in-degree by one; targets that reach 0 become ready.",why:"Repeating 'take a ready node, free its targets' produces a topological order. It's Kahn's algorithm, and in-degrees are the bookkeeping that makes it work."},body:`The **in-degree** of a node is the number of arrows pointing **into** it. In course terms: how many prerequisites it still has. 📥

Take three rules: A before B, A before C, B before C.

\`\`\`text
  A -----> B
  |        |
  +------> C <--+
                (from B)
arrows: A->B, A->C, B->C
\`\`\`

| Node | Arrows pointing in | In-degree |
|---|---|---|
| A | none | 0 |
| B | from A | 1 |
| C | from A and from B | 2 |

**A node with in-degree 0 is ready**: nothing is blocking it. 🟢

Now the key idea. When you finish a ready node, you can **remove** its outgoing arrows, because the things it was blocking no longer wait for it. Each target's in-degree drops by one. Any target that drops to 0 becomes ready.

Do it by hand:
1. A is ready (in-degree 0). Take A. Remove A->B and A->C: B drops to 0, C drops to 1.
2. B is now ready. Take B. Remove B->C: C drops to 0.
3. C is ready. Take C.

Order: **A, B, C**. ✅

This is exactly what you'd do with a course list and a pencil: take any course with no remaining prerequisites, cross it off, and see what that frees up. The computer version is called **Kahn's algorithm** (an **algorithm** is a step-by-step method; Arthur Kahn published this one in 1962). Before coding it, we need to turn the rules into data the computer can use.`,words:["in-degree","algorithm","Kahn's algorithm"],quiz:{q:"Arrows: P->R, Q->R, R->S. What is R's in-degree at the start?",options:["2","1","3"],answer:0,why:"Two arrows point into R: from P and from Q. R->S points out of R, so it doesn't count towards R's in-degree."}},{emoji:"🏗️",title:"Build the graph first",explain:{what:"Before any search, convert the list of (a, b) pairs into an adjacency list and an in-degree count for every node.",how:"Create an empty list and a zero count for each node, then for each pair append b to a's list and add 1 to b's in-degree.",why:"It takes O(V + E), and initialising every node first means nodes with no edges aren't lost, which would otherwise cause wrong answers later."},body:`Problems usually hand you a list of pairs, not a graph. Spend the first lines turning pairs into an **adjacency list** (each node stored with the list of nodes it points to) plus in-degree counts.

Both live in a **dictionary**: Python's lookup table, pairing each **key** with a value, like \`{"A": 0}\`.

\`\`\`python
def build(nodes, edges):
    adj = {u: [] for u in nodes}
    indeg = {u: 0 for u in nodes}
    for a, b in edges:
        adj[a].append(b)
        indeg[b] += 1
    return adj, indeg

adj, indeg = build("ABC", [("A", "B"), ("A", "C"), ("B", "C")])
print(adj)     # shows: {'A': ['B', 'C'], 'B': ['C'], 'C': []}
print(indeg)   # shows: {'A': 0, 'B': 1, 'C': 2}
\`\`\`

Line by line:
- \`def build(nodes, edges):\` creates a **function** (a named, reusable recipe); \`def\` starts it.
- \`{u: [] for u in nodes}\` is a **dict comprehension**: a one-line way to build a dictionary. It gives **every** node an empty list, so nodes with no edges still appear. The next line gives every node a count of 0.
- \`for a, b in edges:\` is a **for loop**: it runs once per pair. Each pair is a **tuple** (a small fixed group of values in round brackets), unpacked into \`a\` and \`b\`, meaning a -> b.
- \`adj[a].append(b)\`: **append** adds b to the end of a's list.
- \`indeg[b] += 1\`: b gains one incoming arrow (\`+=\` means "add to what's there").
- **return** hands both dictionaries back.

**Cost:** one pass over the nodes and one over the edges: **O(V + E)** time and storage. Say this out loud in an interview; it's often the cost of the whole solution. 🗣️`,words:["adjacency list","dictionary","key","function","def","dict comprehension","for loop","tuple","append","+=","return"],quiz:{q:"Why does build() give every node an entry BEFORE looking at the edges?",options:["To make the code longer","So nodes with no edges still appear, with in-degree 0","Because Python requires it"],answer:1,why:"A course with no prerequisites and no dependants never shows up in the pairs. Initialising every node first makes sure it still gets an in-degree (0) and ends up in the order."}},{emoji:"🧑‍💻",title:"Kahn's algorithm in code",explain:{what:"Kahn's algorithm in Python: a queue of ready nodes, an order list, and in-degrees that drop as nodes are taken.",how:"Seed the queue with in-degree-0 nodes. Repeatedly popleft a node, append it to the order, and decrement each target's in-degree, queueing any that hit 0. Return the order only if it holds every node.",why:"It's about a dozen lines you can write from memory, and the final length check gives cycle detection for free."},body:`To hold ready nodes we use a **queue**: first in, first out, like a queue at a shop. Python's **deque** (said "deck") does this: \`append\` adds at the back, **popleft** takes from the front.

\`\`\`python
from collections import deque

def topo_order(nodes, edges):
    adj, indeg = build(nodes, edges)
    queue = deque(u for u in nodes if indeg[u] == 0)
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    return order if len(order) == len(nodes) else None

print(topo_order("ABC", [("A", "B"), ("A", "C"), ("B", "C")]))   # shows: ['A', 'B', 'C']
print(topo_order("ABC", [("A", "B"), ("B", "C"), ("C", "B")]))   # shows: None
\`\`\`

Line by line:
- \`from collections import deque\` switches on deque from Python's collections **module** (a bundle of ready-made tools).
- The queue starts with every node whose in-degree is 0 (\`==\` asks "is equal to?"). The part in brackets works like a list comprehension, a one-line "for each... if..." filter.
- \`while queue:\` is a **while loop**: repeat while the queue isn't empty.
- Pop a ready node and append it to the answer.
- For each arrow u -> v, \`v\` has one fewer unmet prerequisite (\`-=\` means "take away"). \`if\` it reaches 0, it joins the queue.
- Finally, **len** counts items. If every node made it into \`order\`, the order is valid. If not, return **None**: Python's word for "nothing", used here to mean "no valid order exists".

Notice the second example: C -> B and B -> C point at each other. We'll see exactly what happens to them in two cards. 👀`,words:["queue","deque","popleft","module","while loop","==","-=","if","len","None"],quiz:{q:"What does topo_order return if some nodes never reach in-degree 0?",options:["A shorter list that should be trusted","An error","None, meaning no valid order exists"],answer:2,why:"If the order is shorter than the number of nodes, some nodes were blocked forever. The final line returns None to signal that no topological order exists."}},{emoji:"🔍",title:"Trace it: Kahn's on A, B, C",explain:{what:"A step-by-step trace of Kahn's algorithm on the rules A before B, A before C, B before C.",how:"Start with A queued (in-degree 0). Taking A frees B and lowers C to 1; taking B lowers C to 0 and frees it; taking C finishes. Order: A, B, C.",why:"It shows a node waiting until its last prerequisite is done, which is precisely why the resulting order has every arrow pointing forward."},body:`Rules: A before B, A before C, B before C. Start: in-degrees A 0, B 1, C 2. The queue starts as [A].

| Step | Pop | Arrows followed | In-degrees after | Queue after | Order |
|---|---|---|---|---|---|
| 0 | | | A 0, B 1, C 2 | [A] | [] |
| 1 | A | A->B: B 1 to 0, queue B. A->C: C 2 to 1 | B 0, C 1 | [B] | [A] |
| 2 | B | B->C: C 1 to 0, queue C | C 0 | [C] | [A, B] |
| 3 | C | none | | [] | [A, B, C] |

The queue is empty and the order holds all 3 nodes, so it's valid: **A, B, C**, with every arrow pointing forward. ✅

Look at step 1 closely: C's in-degree went from 2 to 1, but **not** to 0, so C wasn't queued yet. It was still waiting for B. Only in step 2, when B was taken, did C become free. That's the in-degree doing its job: **a node joins the queue only when its very last prerequisite is done**.

\`\`\`text
after step 1:  A done.  B free.  C still waiting for B.
after step 2:  B done.  C free.
after step 3:  C done.  Everyone placed.
\`\`\`

Each node entered the queue exactly once, and each of the 3 arrows was followed exactly once. Keep that in mind for the cost.

This is exactly the classic interview question "**Course Schedule**": *can you finish all the courses?* The answer is just "did Kahn's place every node?" Its sequel, "Course Schedule II", asks for the order itself. 📋`,words:[],quiz:{q:"In the trace, why wasn't C queued after step 1?",options:["C's in-degree only dropped to 1: it was still waiting for B","C had already been taken","C has no arrows"],answer:0,why:"C started with in-degree 2 (from A and B). Taking A removed one arrow, leaving 1. C becomes ready only when B is taken and its in-degree hits 0."}},{emoji:"🔁",title:"How Kahn's spots a cycle, and what it costs",explain:{what:"Kahn's algorithm detects a cycle when its final order contains fewer nodes than the graph.",how:"Nodes on a cycle wait for each other, so their in-degrees never reach 0 and they never enter the queue; anything depending on them is stuck too. The order comes up short.",why:"Cycle detection comes free with the length check, and the whole thing costs O(V + E): each node queued once, each edge decremented once."},body:`Now the broken rules: A before B, B before C, **C before B**.

In-degrees: A 0, B 2 (from A and from C), C 1 (from B).

| Step | Pop | Effect | Queue after | Order |
|---|---|---|---|---|
| 0 | | | [A] | [] |
| 1 | A | A->B: B 2 to 1 | [] | [A] |

The queue is **empty**, and we're stuck. B is waiting for C. C is waiting for B. 🤝 Neither will ever reach in-degree 0, so neither is ever queued.

The order is [A]: **1 node instead of 3**. That mismatch is the cycle signal, and the \`len(order) == len(nodes)\` check catches it. No extra code needed! 🎉

**Why it always works:** nodes on a cycle wait for each other, so none of them can be the first to reach 0. And anything that depends on them (directly or further along) waits too. So every node on or behind a cycle is left out, and the order comes up short.

Even a **self-loop** (A -> A, "A requires itself") is caught: A's in-degree starts at 1 and can only be lowered by taking A, which never happens.

**Cost, counted:**
- Each node enters the queue at most once (only when its in-degree hits 0, which happens once): at most V pops.
- Each arrow is followed exactly once, when its start node is popped: E decrements.

Total: **O(V + E)**.

| Graph | Steps (about) |
|---|---|
| 1,000 courses, 5,000 rules | 6,000: instant |
| 1 million build targets, 10 million dependencies | 11 million: a second or two |`,words:["self-loop"],quiz:{q:"Kahn's algorithm on 10 nodes returns an order of 7 nodes. What does that tell you?",options:["The order is valid but short","The graph has a cycle, and 3 nodes are stuck on or behind it","There are 3 nodes with no edges"],answer:1,why:"A complete order must hold all 10 nodes. The 3 missing ones never reached in-degree 0, which only happens when they're on a cycle or depend on one."}},{emoji:"💎",title:"Why one 'seen it' flag fails on arrows",explain:{what:"In a directed graph, a single visited flag reports false cycles, such as on a diamond-shaped graph.",how:"DFS from A reaches D via B, finishes it, then reaches D again via C. The flag sees 'visited' and cries cycle, though D was simply reached by a second route.",why:"The flag can't separate 'still on the current path' (a real loop) from 'finished earlier' (harmless). That distinction is exactly what three colours provide."},body:`Sometimes you only want yes or no: *"is there a cycle?"*, and the problem is naturally written with **DFS** (**depth-first search**: explore by following arrows as deep as possible before backing up). We'll write DFS with **recursion** (a function calling itself), so calls that have started but not finished wait on the **call stack**, the computer's own pile of unfinished calls.

A first attempt: DFS with a **set** (a collection that quickly answers "is this inside?") of visited nodes, shouting "cycle!" whenever it meets a visited node. **That's wrong for arrows.** Take the diamond:

\`\`\`text
     A
    / \\
   v   v
   B   C
    \\ /
     v
     D
A -> B, A -> C, B -> D, C -> D       (no cycle!)
\`\`\`

DFS from A goes to B, then D. It comes back to A and moves on to C. C points to D, which is visited. The flag shouts *"cycle!"* 🚨

But there's no cycle. You can't follow arrows from D back to anything. D was just reached by **two different routes**, which is perfectly fine: two courses can both require the same course.

The flag can't tell two situations apart:
1. *"I'm still in the middle of exploring this node"* (we followed arrows from it and came back to it: a real loop), and
2. *"I finished this node earlier, on a different route"* (harmless).

One flag, two meanings. We need **three** states. 🚦`,words:["DFS","depth-first search","recursion","call stack","set"],quiz:{q:"In the diamond A->B, A->C, B->D, C->D, why is reaching D a second time NOT a cycle?",options:["Because D has no arrows going out","Because D is a letter after C","Because D was finished earlier via another route; there's no path from D back to C"],answer:2,why:"A cycle needs a way back to where you are. D was reached twice by separate routes, but no arrows lead from D back to C (or anywhere), so no loop exists."}},{emoji:"🚦",title:"Three colours: white, grey, black",explain:{what:"Three-colour DFS marks nodes white (unseen), grey (on the current path) or black (finished).",how:"Paint a node grey when its DFS starts and black when it ends. Reaching a grey node is a back edge, which closes a cycle; reaching a black node is a forward or cross edge, which doesn't.",why:"Grey versus black separates 'still exploring' from 'done', which one visited flag can't, so cycles are found without false alarms on shapes like the diamond."},body:`Give every node one of three colours:

- ⚪ **White**: not seen yet.
- 🔘 **Grey**: **on the current path**: its DFS call has started but not finished. We're still exploring what it leads to.
- ⚫ **Black**: completely **finished**: everything reachable from it has been explored.

Think of exploring a cave system with a ball of string. 🧶 Grey caves are the ones your string currently runs through. Black caves are ones you've fully explored and left.

**The rule:**
- Reaching a **grey** node means: following arrows from that node led **back to that same node**. Your string has come back round to itself. That's a cycle! The arrow that does it is called a **back edge**: an arrow from the current node to one still on the current path. 🔁
- Reaching a **black** node is **not** a cycle. That region was explored completely without ever finding a way back to your current path, so it can't close a loop. An arrow into a finished region is called a **forward edge** (if the finished node is further down the same route) or a **cross edge** (if it's in a route explored earlier). Both are harmless.
- Reaching a **white** node: explore it.

So in the diamond: when C points to D, D is already **black**, so it's ignored. No false alarm. ✅

And in a real loop A -> B -> C -> A: A, B and C are all grey (all on the path), then C's arrow reaches A, which is **grey**: back edge, cycle. 🚨

Every node goes white → grey (on entry) → black (on exit), exactly once each.`,words:["white","grey","black","back edge","forward edge","cross edge"],quiz:{q:"During DFS you follow an arrow into a BLACK node. What does it mean?",options:["Nothing dangerous: that node is finished, so it can't lead back to the current path","A cycle","The graph has no edges"],answer:0,why:"Black means fully explored with no route back to the current path. Arrows into it are forward or cross edges, never cycles. Only grey nodes signal a back edge."}},{emoji:"🧑‍💻",title:"Three-colour DFS in code",explain:{what:"A has_cycle_directed function: a colour dictionary and a recursive dfs that paints nodes grey on entry and black on exit.",how:"dfs returns True on meeting a grey target, recurses into white targets and passes any True upwards, and skips black targets. The outer line runs dfs from every white node.",why:"It turns the three-colour rule into a dozen lines, runs in O(V + E), and the 'start from every white node' loop ensures cycles in disconnected pieces are found."},body:`\`\`\`python
def has_cycle_directed(adj):
    WHITE, GREY, BLACK = 0, 1, 2
    colour = {u: WHITE for u in adj}

    def dfs(u):
        colour[u] = GREY
        for v in adj[u]:
            if colour[v] == GREY:
                return True
            if colour[v] == WHITE and dfs(v):
                return True
        colour[u] = BLACK
        return False

    return any(colour[u] == WHITE and dfs(u) for u in adj)

diamond = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
loop = {"A": ["B"], "B": ["C"], "C": ["A"]}
print(has_cycle_directed(diamond))   # shows: False
print(has_cycle_directed(loop))      # shows: True
\`\`\`

Line by line:
- \`WHITE, GREY, BLACK = 0, 1, 2\` gives the three colours names (they're just the numbers 0, 1, 2 underneath).
- \`colour\` is a dictionary starting every node white.
- \`dfs(u)\` is defined **inside** the outer function, so it can use \`colour\` directly.
- On entry, paint \`u\` **grey**: it's on the path.
- For each target \`v\`: if it's grey, **return True** (back edge: cycle). **True** and **False** are Python's yes and no. If it's white, explore it with \`dfs(v)\`; \`and\` means "only if the first part is true too", and if that exploration found a cycle, pass the True straight back up. If it's black, nothing happens: skip.
- After all targets, paint \`u\` **black** on exit and return False.
- The last line: **any** gives True if at least one item is true. It starts a DFS from **every** still-white node, because the graph may be in separate pieces, and the cycle might not be reachable from the first node.

**Cost:** each node is painted grey once and black once, and each arrow is checked once: **O(V + E)** time, plus O(V) storage for the colours and the call stack.

⚠️ Python stops recursion at about 1,000 calls deep (with a **RecursionError**). For very deep graphs, Kahn's algorithm avoids recursion entirely.`,words:["True","False","and","any","RecursionError"],quiz:{q:"Why does the last line start a DFS from EVERY white node, not just the first one?",options:["For speed","The graph may be in separate pieces, and a cycle might not be reachable from the first node","To paint everything grey"],answer:1,why:"DFS only reaches nodes connected by arrows from its start. A cycle in an unconnected part would never be visited unless you launch a DFS there too."}},{emoji:"🔍",title:"Trace it: the diamond and the loop",explain:{what:"Hand traces of three-colour DFS on the diamond (no cycle) and the loop A->B->C->A (cycle).",how:"In the diamond, D is black when C reaches it, so it's skipped and the answer is False. In the loop, C's arrow reaches grey A, so True is returned and passed up through every waiting call.",why:"Seeing that grey nodes are exactly those on the call stack makes the rule obvious: hitting grey means returning to your own path."},body:`**Diamond** (A->B, A->C, B->D, C->D):

| Moment | Call stack (bottom to top) | Event | Colours after |
|---|---|---|---|
| 1 | dfs(A) | A grey; first target B is white | A grey |
| 2 | dfs(A), dfs(B) | B grey; target D white | A, B grey |
| 3 | dfs(A), dfs(B), dfs(D) | D grey; no targets; D black; return False | D black |
| 4 | dfs(A), dfs(B) | B done: B black; return False | B black |
| 5 | dfs(A), dfs(C) | C grey; target D is **black**: skip | C grey |
| 6 | dfs(A) | C black; A black; return False | all black |

At **moment 5** the single-flag version would have shouted "cycle!". With colours, D is **black** (finished), so it's correctly ignored. ✅ Result: **False**, no cycle.

**Loop** (A->B, B->C, C->A):

| Moment | Call stack (bottom to top) | Event |
|---|---|---|
| 1 | dfs(A) | A grey; B white, explore |
| 2 | dfs(A), dfs(B) | B grey; C white, explore |
| 3 | dfs(A), dfs(B), dfs(C) | C grey; target A is **grey**: return True 🚨 |
| 4 | dfs(A), dfs(B) | dfs(C) said True: return True |
| 5 | dfs(A) | dfs(B) said True: return True |

The True **bubbles up** through every waiting call, and \`has_cycle_directed\` answers **True**.

Notice the call stack *is* the current path. Grey nodes are exactly the ones on the call stack right now. That's why "reached a grey node" means "came back to somewhere on my own path". 🧶`,words:[],quiz:{q:"In the loop trace, which nodes are grey at moment 3?",options:["Only C","None","A, B and C"],answer:2,why:"All three calls (A, B, C) have started and none has finished, so all three are grey. C's arrow back to A meets a grey node: a back edge."}},{emoji:"↔️",title:"Undirected graphs: just skip your parent",explain:{what:"To detect a cycle in an undirected graph, run DFS but ignore the edge back to the node you came from (the parent).",how:"Pass the parent into each DFS call and skip it. If any other neighbour is already visited, there are two routes to it, which closes a cycle.",why:"Every undirected edge looks like a tiny loop back to the parent; skipping it removes that false alarm, so a plain visited set is enough here instead of three colours."},body:`In an **undirected** graph every edge is stored **both ways**. So when DFS goes from A to B, B sees A as a neighbour. That's not a loop; it's just the edge you **arrived on**. 🚪

The fix: pass along the **parent** (the node you came from) and skip it. **Any other** visited neighbour means there's a **second** route to it, which closes a cycle.

\`\`\`python
def has_cycle_undirected(adj):
    visited = set()

    def dfs(u, parent):
        visited.add(u)
        for v in adj[u]:
            if v == parent:
                continue
            if v in visited or dfs(v, u):
                return True
        return False

    return any(u not in visited and dfs(u, None) for u in adj)

print(has_cycle_undirected({"A": ["B"], "B": ["A", "C"], "C": ["B"]}))            # shows: False
print(has_cycle_undirected({"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}))  # shows: True
\`\`\`

Line by line:
- \`visited.add(u)\` marks u as seen.
- \`if v == parent: continue\`: **continue** means "skip the rest of this round of the loop and move to the next neighbour". We ignore the edge we came in on.
- \`if v in visited or dfs(v, u):\` (**or** is true if either side is): a visited non-parent neighbour is a cycle; otherwise explore v with u as its parent.
- The first \`dfs\` call has parent **None**, since the starting node came from nowhere.

**Triangle trace** (A-B, B-C, A-C): DFS goes A, then B (parent A), then C (parent B). C's neighbours are A and B. B is the parent: skip. A is **visited and not the parent**: cycle! ✅

**The line** A-B-C: from C, the only neighbour is B, its parent: skip. No cycle.

Why don't undirected graphs need three colours? Because every edge goes both ways, there's no such thing as a harmless "second arrival" like the diamond: reaching a visited node by any edge other than the one you came on **always** means two routes, which in an undirected graph always form a loop.`,words:["parent","continue","or"],quiz:{q:"DFS on an undirected graph is at node X, which came from W. X's neighbours are W (visited) and Y (visited). Cycle?",options:["Yes: Y is visited and isn't X's parent, so there are two routes to Y","No: both neighbours are visited, so it's fine","Can't tell without colours"],answer:0,why:"W is the parent: the edge we arrived on, so it's ignored. Y is visited by some other route, and reaching it again from X closes a loop."}},{emoji:"👥",title:"Union-find: groups that merge",explain:{what:"Union-find keeps items in groups: find(x) returns x's group root, and union(a, b) merges two groups.",how:"Each item stores a parent pointer. find follows parents up to the root (the item that is its own parent). union finds both roots and, if they differ, points one at the other.",why:"Groups that merge over time, like accounts linked pair by pair, would need a full search after every pair. Union-find answers 'same group?' almost instantly instead."},body:`Back to the duplicate customer accounts. 👥 Pairs like "account 3 and account 7 share an email" arrive one at a time. To **merge** two groups means to join them into one. At any moment you might be asked:
- *"Are accounts 3 and 12 the same person?"*
- *"How many different people are there now?"*

**The slow way:** after each new pair, rebuild the graph and run a search to see what's connected. Each search costs O(V + E). With a million pairs, that's a million full searches. 🐌

**Union-find** (also called **disjoint set union**) answers each question in effectively constant time. It supports two operations:
- **find**(x): *"which group is x in?"* It returns the group's representative.
- **union**(a, b): *"merge a's group and b's group."*

Two items are in the same group exactly when \`find\` gives the same answer for both.

**How it's stored.** Each item has a **parent pointer**: a note saying "my parent is item p". (A **pointer** is a stored reference to another item.) Following parent pointers upwards leads to the group's **root**: the one item that represents the group, recognisable because it is **its own parent**. Each group forms a small **tree** (an upside-down family tree: one root at the top, every other item linked upward to a parent).

\`\`\`text
group {0, 1, 2}:     0  <- root (its own parent)
                    / \\
                   1   2
parent list: [0, 0, 0]
\`\`\`

Picture each group as a club, and the root as its club president. 🏛️ To find your club, ask your parent, who asks theirs, until you reach someone who answers "I'm the president". Two people are in the same club if they reach the same president.`,words:["merge","find","union","disjoint set union","parent pointer","pointer","root","tree"],quiz:{q:"parent = [0, 0, 1, 3]. Are items 2 and 3 in the same group?",options:["Yes","No: 2's root is 0, and 3 is its own root","Can't tell"],answer:1,why:"Item 2's parent is 1, whose parent is 0, whose parent is 0: root 0. Item 3 is its own parent: root 3. Different roots, different groups."}},{emoji:"⛓️",title:"The naive version, and the chain problem",explain:{what:"Naive union-find can build long chains of parent pointers, making a single find O(n).",how:"Always hanging the first root under the second can stack items in a line: unions (0,1), (1,2), (2,3), (3,4) give 0 → 1 → 2 → 3 → 4, so find(0) walks every link.",why:"With a million items, finds could cost a million steps each and n finds a trillion. Keeping trees short (low height) is the whole game."},body:`The simplest union-find:
- Start: every item is its own parent, so each is the root of its own one-item group.
- **find(x)**: follow parent pointers until you reach a root.
- **union(a, b)**: find both roots; if they differ, make the first root point at the second.

What could go wrong? Do the unions (0,1), (1,2), (2,3), (3,4), always attaching the first root under the second:

| Union | Roots | Action | Shape |
|---|---|---|---|
| (0, 1) | 0, 1 | 0 under 1 | 0 → 1 |
| (1, 2) | 1, 2 | 1 under 2 | 0 → 1 → 2 |
| (2, 3) | 2, 3 | 2 under 3 | 0 → 1 → 2 → 3 |
| (3, 4) | 3, 4 | 3 under 4 | 0 → 1 → 2 → 3 → 4 |

We've built a **chain**. ⛓️ Now \`find(0)\` walks 4 steps: 0 → 1 → 2 → 3 → 4.

With n items the chain can have length n, so **one find is O(n)**, and n finds are **O(n²)**.

| Items | Worst single find | n finds (worst) |
|---|---|---|
| 1,000 | 1,000 steps | 1 million |
| 1 million | 1 million steps | 1 trillion 😱 |

The club analogy: a club whose chain of command is a single line a million people long. Asking "who's our president?" means a million messages passed up the line.

The problem is **height**: the number of steps from the bottom of a group's tree to its root. Two fixes attack it from both sides. One stops tall trees from **forming**; the other **flattens** them as you use them.`,words:["chain","height"],quiz:{q:"After a naive chain of 10 items, how many steps does find on the bottom item take?",options:["1","10 × 10","9"],answer:2,why:"The bottom item must follow 9 parent pointers to reach the root at the top of a 10-item chain. That's the O(n) find."}},{emoji:"📐",title:"Fix 1: union by rank",explain:{what:"Union by rank hangs the shorter tree's root under the taller tree's root, so trees stay shallow.",how:"Each root stores a rank, an upper bound on its height. On union, the lower-rank root goes under the higher; only equal ranks raise the new root's rank by 1.",why:"Height can only grow when two equal trees merge, which doubles the group, so height stays at most about log n: find drops from O(n) to O(log n)."},body:`**Union by rank** stops tall trees from forming in the first place. 🌳

Each root keeps a **rank**: a number that is an upper bound on its tree's height (start: 0 for everyone). When joining two groups:
- Hang the root with the **smaller** rank under the root with the **larger** rank. The taller tree doesn't get any taller, because the shorter one fits underneath it.
- Only when the two ranks are **equal** does it matter which goes on top; then the new root's rank goes up by 1.

Redo the chain unions (0,1), (1,2), (2,3), (3,4) with union by rank:

| Union | Roots (ranks) | Action | Ranks after |
|---|---|---|---|
| (0, 1) | 0 (0), 1 (0) | equal: 1 under 0 | rank[0] = 1 |
| (1, 2) | 0 (1), 2 (0) | 2 under 0 | unchanged |
| (2, 3) | 0 (1), 3 (0) | 3 under 0 | unchanged |
| (3, 4) | 0 (1), 4 (0) | 4 under 0 | unchanged |

\`\`\`text
        0
     / | | \\
    1  2  3  4      every find takes at most 1 step
\`\`\`

A flat bush instead of a chain! 🌿

**Why height stays small:** a tree's height only grows when two **equal**-rank trees merge, and that at least **doubles** the number of items in it. You can only double n items about log n times. So height stays at most about **log n**: around 20 for a million items, 30 for a billion.

That already brings find down to **O(log n)**. (A close cousin, **union by size**, hangs the group with fewer items under the bigger one, and works just as well.)`,words:["union by rank","rank","O(log n)","union by size"],quiz:{q:"Roots X (rank 3) and Y (rank 1) are joined with union by rank. What happens?",options:["Y goes under X, and X's rank stays 3","X goes under Y, and Y's rank becomes 4","Both ranks become 2"],answer:0,why:"The lower-rank root (Y) hangs under the higher-rank one (X). X's tree doesn't get taller, so its rank stays 3. Ranks only rise when they were equal."}},{emoji:"🗜️",title:"Fix 2: path compression",explain:{what:"Path compression makes every node visited during a find point directly at the root.",how:"find first follows parent pointers up to the root, then, on the way back, sets each visited node's parent to that root.",why:"The extra work happens on a path find was walking anyway, and every later find on those nodes takes one step. Combined with union by rank, operations become effectively constant time."},body:`**Path compression** flattens trees **as you use them**. 🗜️

During \`find(x)\`, after you've found the root, go back and point **every node you passed** directly at the root. The next find on any of them takes **one** step.

Club version: after a long chain of messages finally reaches the president, everyone on the way writes down the president's name. Next time, they ask the president directly. 📝

Example: parent pointers 3 → 2 → 0 (0 is the root).

\`\`\`text
before find(3):        after find(3):
      0                      0
      |                    /   \\
      2                   2     3
      |
      3
\`\`\`

The find walked 3 → 2 → 0 once. Afterwards, 3 points straight at 0. (2 already did.)

Why is this worth doing? The work of compressing is done **during** a find that was walking that path anyway, so it costs almost nothing extra. And it pays back every future find on those nodes.

**Together**, the two fixes attack height from both directions:
- **Union by rank** stops trees from getting tall **when groups join**.
- **Path compression** squashes whatever height there is **when you look things up**.

The combined result is astonishing: on average, each operation costs barely more than a constant number of steps, for any amount of data you could ever store. The next cards show the code and then put a proper name to that cost. 🤯`,words:["path compression"],quiz:{q:"Parents form the path 5 → 4 → 1 → 0 (0 is the root). After find(5) with path compression, what is the parent of 4?",options:["1","0","5"],answer:1,why:"Every node on the find path (5, 4 and 1) is re-pointed straight at the root 0. So 4's parent becomes 0."}},{emoji:"🧑‍💻",title:"Union-find in code",explain:{what:"A UnionFind class with parent and rank lists, a recursive find with path compression, and a union by rank that tracks the number of groups.",how:"find re-points each node on its path at the root as the recursion returns. union compares the two roots, hangs the lower-rank one under the higher, bumps rank on ties, and returns whether a merge happened.",why:"It's about 20 lines that combine both fixes, and the True/False result from union directly answers 'was this pair already connected?'."},body:`We bundle the data and operations in a **class**: a blueprint for making **objects** (bundles of data plus the functions that work on them). A function inside a class is a **method**.

\`\`\`python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.count = n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        self.count -= 1
        return True
\`\`\`

Line by line:
- **__init__** is the setup method Python runs when you make an object. **self** means "this particular object", so \`self.parent\` is its own parent list.
- \`list(range(n))\` makes [0, 1, ..., n − 1]: **range** counts up from 0, so every item starts as its own parent (its own root). \`[0] * n\` makes n zeros for the ranks. \`count\` starts at n groups.
- **find** is recursive: if x isn't a root (\`!=\` means "not equal"), find the root of x's parent, then set x's parent to that root before returning it. As the recursion unwinds, **every node on the path** gets pointed straight at the root. That one line *is* path compression.
- **union** finds both roots. Same root? They're already grouped: return False.
- Otherwise swap the names if needed (\`ra, rb = rb, ra\`) so \`ra\` has the larger rank, hang \`rb\` under \`ra\`, raise \`ra\`'s rank only if the ranks were equal, and reduce the group count by one.

Returning True or False from union is handy: False means "these two were already connected", which matters for the next card. 🔑`,words:["class","object","method","__init__","self","range","!=","recursive"],quiz:{q:"What does `uf.union(a, b)` return if a and b are already in the same group?",options:["True","None","False"],answer:2,why:"union first finds both roots. If they're the same, nothing needs merging, so it returns False. That signal is exactly what detects a redundant connection."}},{emoji:"🔍",title:"Trace it: six items",explain:{what:"A hand trace of UnionFind(6) through five unions, a find with path compression, and a union that returns False.",how:"Each union finds both roots, hangs the lower-rank root under the higher, and lowers the count. find(3) re-points 3 directly at root 0. union(3, 4) finds the same root and returns False.",why:"Tracing parent and rank by hand proves both fixes work, and the final False shows how union-find spots a redundant connection (an edge that would close a cycle)."},body:`\`\`\`python
uf = UnionFind(6)
uf.union(0, 1); uf.union(2, 3); uf.union(1, 3)
print(uf.parent)                  # shows: [0, 0, 0, 2, 4, 5]
uf.find(3)
print(uf.parent)                  # shows: [0, 0, 0, 0, 4, 5]
uf.union(4, 5); uf.union(0, 5)
print(uf.count, uf.union(3, 4))   # shows: 1 False
\`\`\`

(The semicolons just let several commands share one line.)

| Operation | Roots found | Action | parent after | Rank changes |
|---|---|---|---|---|
| start | | | [0, 1, 2, 3, 4, 5] | all 0 |
| union(0, 1) | 0, 1 (ranks 0, 0) | 1 under 0 | [0, 0, 2, 3, 4, 5] | rank[0] = 1 |
| union(2, 3) | 2, 3 (ranks 0, 0) | 3 under 2 | [0, 0, 2, 2, 4, 5] | rank[2] = 1 |
| union(1, 3) | 0, 2 (ranks 1, 1) | 2 under 0 | [0, 0, 0, 2, 4, 5] | rank[0] = 2 |
| find(3) | path 3, 2, 0 | compress: 3 now points at 0 | [0, 0, 0, 0, 4, 5] | |
| union(4, 5) | 4, 5 | 5 under 4 | [0, 0, 0, 0, 4, 4] | rank[4] = 1 |
| union(0, 5) | 0 (rank 2), 4 (rank 1) | 4 under 0 | [0, 0, 0, 0, 0, 4] | none |
| union(3, 4) | 0, 0 | same root: return False | unchanged | |

Notes:
- In union(1, 3), the roots are found **first**: 1's root is 0 and 3's root is 2. We join **roots**, never the items themselves.
- After find(3), item 3 skips straight to 0. Path compression at work.
- In union(0, 5), 5's root is 4. The lower-rank root (4) goes under the higher (0).

Five successful unions took the count from 6 groups to **1**. The final union(3, 4) returns **False** because 3 and 4 are already connected.

**Redundant connection:** in an undirected graph, an edge whose two ends are already connected would close a cycle. So: feed the edges to union in order, and the **first union that returns False** is the redundant edge. One of the neatest interview tricks there is. ✨`,words:["redundant connection"],quiz:{q:"Edges arrive in order: 1-2, 2-3, 3-1, 3-4. Using union-find, which edge is the redundant connection?",options:["3-1","1-2","3-4"],answer:0,why:"1-2 and 2-3 join 1, 2 and 3 into one group. Then union(3, 1) finds the same root and returns False: that edge would close the cycle 1-2-3-1."}},{emoji:"♾️",title:"Saying the cost: amortised, effectively O(1)",explain:{what:"With path compression and union by rank, union-find costs effectively O(1) amortised per operation.",how:"Amortised means averaged over a long sequence: occasional finds walk a few steps but flatten paths for later. Formally it's O(α(n)), the inverse Ackermann function, which never exceeds 4 for any real n.",why:"Stating it as 'effectively O(1) amortised' and naming both fixes is the precise, honest answer interviewers look for; plain 'O(1)' hides that naive union-find can be O(n)."},body:`With **both** fixes, what does each operation cost? The honest answer has two words you need.

**Amortised** cost is the **average** cost per operation over a long sequence, even if a single operation is occasionally slower. Like a gym membership: one big payment, but spread over a year of visits, each visit is cheap. 🏋️ Here, one find might walk a few steps, but it compresses the path, so later finds on those nodes are cheaper. Averaged over many operations, the cost per operation is tiny.

The precise result: amortised **O(α(n))** per operation, where α (the Greek letter alpha) is the **inverse Ackermann function**. You don't need its definition. You need one fact: it grows **absurdly** slowly. For any n you could ever store (even more items than there are atoms in the universe), α(n) is **at most 4**. 🤯

So in practice it's a constant. In an interview, say:

> *"Effectively O(1) amortised per operation, thanks to path compression and union by rank."*

and be ready to name both fixes and what each one does.

**Space:** two lists of n numbers: **O(n)**.

| Version | One find (worst) | n operations |
|---|---|---|
| Naive | O(n) | O(n²): a trillion for a million items |
| Union by rank only | O(log n) | about 20 million for a million items |
| Both fixes | effectively O(1) amortised | about a few million for a million items |

Don't just say "union-find is O(1)". Without the fixes it can be O(n) per find, and "amortised" is the honest, important word. 🗣️`,words:["amortised","inverse Ackermann function"],quiz:{q:"What's the best way to state union-find's cost in an interview?",options:['"O(1) always."','"Effectively O(1) amortised per operation, with path compression and union by rank; without them a find can be O(n)."','"O(n²)."'],answer:1,why:"It's honest (amortised, not worst-case), names the two fixes that make it true, and shows you know what happens without them."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **One visited flag for directed cycles.** It reports a cycle on every diamond. Use grey and black, and say why.
2. **Forgetting nodes with no edges.** If you build in-degrees only from edges, a course with no rules never enters the queue, the order comes up short, and you **wrongly** report a cycle. Initialise every node first.
3. **Only starting DFS from the first node.** A cycle in a separate piece of the graph is missed. Loop over every white node.
4. **Not checking the order length in Kahn's.** Without \`len(order) == len(nodes)\`, you return a partial order as if it were valid.
5. **Comparing items instead of roots in union.** \`if a == b\` is wrong: two different items can share a group. Compare \`find(a)\` and \`find(b)\`.
6. **Claiming union-find is plain O(1).** Say "amortised, effectively constant", and name both fixes. Without them a find can be O(n).
7. **Getting the arrow direction backwards.** "To take B you must first take A" is **A -> B**. Reversing it gives a reversed order, which may even pass some tests by luck. Say the direction out loud before coding.

Why do these happen? Most come from carrying habits across: visited flags from undirected graphs, "start at node 0" from trees, and "equal means same group" from everyday thinking. Graph problems punish autopilot. ✈️`,words:[],quiz:{q:"Your Kahn's code says 'cycle!' for a course list with no contradictions. What's the most likely mistake?",options:["The queue was too small","Kahn's algorithm can't handle courses","A course with no rules was never given an in-degree, so it never entered the queue and the order came up short"],answer:2,why:"If in-degrees are built only from edges, an isolated course is missing. It never gets queued, the order is one short, and the length check falsely reports a cycle."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Spot the cue words:**

| The problem mentions... | Reach for |
|---|---|
| prerequisites, build order, dependencies, "an order that respects..." | **topological sort** (Kahn's) |
| directed, just "is there a cycle?" | three-colour DFS, or Kahn's |
| groups, connected, "same person?", redundant connection, pairs arriving over time | **union-find** |
| undirected, fixed list of edges, "is there a cycle?" | DFS with the parent rule, or union-find |

**Name the model in the first minute:**
> *"Courses are nodes, prerequisites are directed edges, and I need a topological order; if none exists there's a cycle."*

Then build the adjacency list and in-degrees, say **O(V + E)**, and write Kahn's. If asked for DFS instead, explain the three colours and why grey means a back edge.

**For union-find:** say the cue (*"groups that merge as pairs arrive"*), write the class, explain each fix in one sentence, and give the cost honestly: *effectively O(1) amortised*.

**Follow-ups to expect:**
- *"How do you know there's a cycle?"* The order is shorter than V, or DFS meets a grey node.
- *"Why not just a visited set?"* The diamond.
- *"What does path compression buy you?"* Later finds take one step.
- *"Is this graph a valid tree?"* Exactly n − 1 edges, and no union returns False.

**Test on:** no edges at all, a self-loop (A -> A), two separate pieces, a cycle that doesn't include the first node, and duplicate pairs. 💪`,words:[],quiz:{q:"A problem says: 'Edges arrive one by one; after each, report whether the network has become fully connected.' Best tool?",options:["Union-find: union each edge and check whether the group count has reached 1","Kahn's topological sort","Three-colour DFS after every edge"],answer:0,why:"Groups merging as pairs arrive is union-find's cue. Each union is effectively O(1) amortised, and the count tells you when everything is one group."}},{emoji:"🏁",title:"Recap: order, loops and groups",body:`Look what you can do now:

- 🏗️ **Build first:** an adjacency list and in-degrees for every node, in **O(V + E)**.
- 📥 **Kahn's algorithm:** queue the in-degree-0 nodes; pop, append, decrement each target, queue new zeros. **O(V + E)**.
- 🔁 If Kahn's order is **shorter than V**, the missing nodes are stuck on or behind a **cycle**.
- 🚦 **Three-colour DFS:** grey means on the current path, so reaching grey is a **back edge** and a cycle; black means finished and is safe. One visited flag gives false alarms on diamonds.
- ↔️ **Undirected** cycle check: skip the **parent**; any other visited neighbour closes a cycle.
- 👥 **Union-find:** find follows parent pointers to the root; union joins two roots.
- 📐🗜️ **Union by rank** keeps trees short; **path compression** flattens them on every find. Together: **effectively O(1) amortised** per operation.
- ✨ The first union that returns False is a **redundant connection**.

Next up: the **✅ Check**. Explain these in your own words and see what the coach says. You've got this! 🎉`,words:[],quiz:{q:"Last one! In three-colour DFS, what does reaching a GREY node mean?",options:["The node is finished","A back edge: you've returned to a node on your current path, so there's a cycle","The node is unseen"],answer:1,why:"Grey nodes are exactly those whose DFS calls are still on the call stack. Reaching one means following arrows led back onto your own path: a cycle."}}],glossary:[{term:"topological sort",meaning:"Putting the nodes of a directed graph in an order where every arrow points forward, like a valid course order."},{term:"cycle detection",meaning:"Finding out whether a graph contains a cycle (a loop of edges back to the start)."},{term:"union-find",meaning:"A structure that keeps items in groups and answers 'which group is x in?' (find) and 'merge these groups' (union) very fast."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A row of items kept in order, written in Python with square brackets."},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"string",meaning:'A piece of text in quote marks, like "ABC". Looping over it gives one letter at a time.'},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"Big-O",meaning:"A way of describing how much more work a job takes as its input grows, written like O(1) or O(n)."},{term:"complexity",meaning:"How the work (or storage) a job needs grows with the size of its input, usually given in Big-O."},{term:"O(1)",meaning:"Constant: the same work however big the input is."},{term:"O(n)",meaning:"Linear: work that grows in step with the number of items."},{term:"log n",meaning:"How many times you can halve n before reaching 1. About 20 for a million, 30 for a billion."},{term:"O(n²)",meaning:"About n times n steps. A million items means about a trillion steps."},{term:"graph",meaning:"A set of nodes (the things) joined by edges (the connections)."},{term:"node",meaning:"One of the things in a graph, like a course. Also called a vertex."},{term:"vertices",meaning:"Plural of vertex, another word for nodes."},{term:"edge",meaning:"A connection between two nodes. Here usually an arrow meaning 'before'."},{term:"V",meaning:"The number of nodes in a graph."},{term:"E",meaning:"The number of edges in a graph."},{term:"undirected",meaning:"Describes an edge that works both ways, like a friendship."},{term:"directed",meaning:"Describes an edge that is a one-way arrow. A -> B here means A must come before B."},{term:"cycle",meaning:"A path of edges that returns to where it started, like A -> B -> A."},{term:"DAG",meaning:"Directed acyclic graph: one-way arrows and no cycles. Only a DAG has a topological order."},{term:"topological order",meaning:"A list of all nodes where every arrow points from earlier in the list to later."},{term:"O(V + E)",meaning:"Work in proportion to the number of nodes plus the number of edges: look at each once."},{term:"in-degree",meaning:"The number of arrows pointing into a node: how many prerequisites it still has."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"Kahn's algorithm",meaning:"A topological sort that repeatedly takes a node with in-degree 0 and lowers the in-degrees of the nodes it points to."},{term:"adjacency list",meaning:"A way to store a graph: each node with the list of nodes it points to."},{term:"dictionary",meaning:'A Python lookup table pairing each key with a value, like {"A": 0}.'},{term:"key",meaning:"The thing you look up in a dictionary, which leads to its value."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"dict comprehension",meaning:"A one-line way to build a dictionary, like {u: 0 for u in nodes}."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for each item."},{term:"tuple",meaning:'A small, fixed group of values in round brackets, like ("A", "B").'},{term:"append",meaning:"Add an item to the end of a list (or the back of a deque)."},{term:"+=",meaning:"Shorthand for 'add this to what is already there'."},{term:"return",meaning:"Inside a function, hands the answer back to whoever used it, and stops the function."},{term:"queue",meaning:"A first-in, first-out line: items join at the back and leave from the front."},{term:"deque",meaning:"Python's double-ended queue (said 'deck'): fast to add at the back and remove from the front."},{term:"popleft",meaning:"The deque tool that removes and returns the item at the front."},{term:"module",meaning:"A bundle of ready-made Python tools that you switch on with import."},{term:"while loop",meaning:"A loop that repeats its indented lines as long as a condition is true."},{term:"==",meaning:"Python's 'is equal to?' test."},{term:"-=",meaning:"Shorthand for 'take this away from what is already there'."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a condition is true."},{term:"len",meaning:"A Python tool that gives how many items a list holds."},{term:"None",meaning:"Python's word for 'nothing'. Here it means 'no valid order exists'."},{term:"self-loop",meaning:"An edge from a node to itself, like A -> A. It is a cycle of length one."},{term:"DFS",meaning:"Short for depth-first search."},{term:"depth-first search",meaning:"Exploring a graph by following edges as deep as possible before backing up."},{term:"recursion",meaning:"A function calling itself on a smaller piece of the problem."},{term:"call stack",meaning:"The computer's own pile of function calls that have started but not finished; the newest finishes first."},{term:"set",meaning:"A Python collection with no repeats that can quickly say whether it contains something."},{term:"white",meaning:"In three-colour DFS: a node not seen yet."},{term:"grey",meaning:"In three-colour DFS: a node whose exploration has started but not finished, so it is on the current path."},{term:"black",meaning:"In three-colour DFS: a node that is completely finished."},{term:"back edge",meaning:"An arrow from the current node to a node still on the current path (grey). It closes a cycle."},{term:"forward edge",meaning:"An arrow to an already-finished node further down the same route. Not a cycle."},{term:"cross edge",meaning:"An arrow to an already-finished node in a route explored earlier. Not a cycle."},{term:"True",meaning:"Python's word for yes."},{term:"False",meaning:"Python's word for no."},{term:"and",meaning:"A Python word joining two conditions; true only if both are true."},{term:"any",meaning:"A Python tool that gives True if at least one of the items it checks is true."},{term:"RecursionError",meaning:"The error Python raises when calls nest too deeply, by default about 1,000 levels."},{term:"parent",meaning:"In DFS, the node you arrived from. In union-find, the item a parent pointer points to."},{term:"continue",meaning:"A Python word that skips the rest of the current round of a loop and moves to the next round."},{term:"or",meaning:"A Python word joining two conditions; true if at least one is true."},{term:"merge",meaning:"Join two groups into one."},{term:"find",meaning:"The union-find operation that follows parent pointers from an item up to its group's root."},{term:"union",meaning:"The union-find operation that merges two groups by pointing one root at the other."},{term:"disjoint set union",meaning:"Another name for union-find. 'Disjoint' means the groups never overlap."},{term:"parent pointer",meaning:"In union-find, each item's stored note saying which item is its parent."},{term:"pointer",meaning:"A stored reference to another item, saying where to go next."},{term:"root",meaning:"In union-find, the one item that represents its group; it is its own parent."},{term:"tree",meaning:"An upside-down family tree shape: one root at the top, every other item linked upward to one parent."},{term:"chain",meaning:"A tree shaped like a single line, where every item has one child, making finds long."},{term:"height",meaning:"The number of steps from the bottom of a tree to its root."},{term:"union by rank",meaning:"Joining two groups by hanging the root with smaller rank under the root with larger rank, so trees stay short."},{term:"rank",meaning:"A number kept at each root that is an upper bound on its tree's height."},{term:"O(log n)",meaning:"Work that grows very slowly: one extra step each time n doubles."},{term:"union by size",meaning:"Like union by rank, but hanging the group with fewer items under the bigger group."},{term:"path compression",meaning:"During find, pointing every node on the path directly at the root, so later finds are one step."},{term:"class",meaning:"A blueprint for making objects: it bundles some data with the functions that work on it."},{term:"object",meaning:"One thing made from a class, holding its own data, like one UnionFind with its own parent list."},{term:"method",meaning:"A function that belongs to a class, used with a dot, like uf.find(3)."},{term:"__init__",meaning:"The setup method Python runs automatically when a new object is made from a class."},{term:"self",meaning:"Inside a class's methods, the name for 'this particular object'."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(4) gives 0, 1, 2, 3."},{term:"!=",meaning:"Python's 'is not equal to?' test."},{term:"recursive",meaning:"Using recursion: a recursive function is one that calls itself."},{term:"redundant connection",meaning:"An edge whose two ends are already connected, so adding it would close a cycle."},{term:"amortised",meaning:"Averaged over a long run of operations, even if a single one is occasionally slower."},{term:"inverse Ackermann function",meaning:"A function that grows so slowly it never exceeds 4 for any realistic n. Union-find with both fixes costs this per operation."}]};export{e as default};
