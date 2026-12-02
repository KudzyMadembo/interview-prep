const e={id:"ds-graphs",unitId:"graphs",order:1,title:"Graphs",summary:"A graph is a set of things (vertices) joined by connections (edges), and most interview graph questions come down to storing it as an adjacency list and walking it with breadth-first search (BFS) or depth-first search (DFS). This lesson builds every term from scratch, traces BFS and DFS by hand with the queue and stack shown at each step, and explains why BFS finds shortest paths and why a visited set is not optional. By the end you can write both traversals from memory and defend your choice of representation.",keyPoints:["A graph is vertices (the things) plus edges (the connections). In interviews, store it as an adjacency list: a dict mapping each vertex to a list or set of its neighbours, built in O(V + E).",`An adjacency list uses O(V + E) space and loops over only a vertex's real neighbours. An adjacency matrix uses O(V * V) space and costs O(V) to list one vertex's neighbours, but answers "is there an edge between u and v?" in O(1), so it suits dense graphs.`,"BFS uses a queue and explores every vertex at distance d before any at distance d + 1, so the first time it reaches a vertex is along a shortest path (in an unweighted graph).","DFS uses a stack (or recursion) and follows one branch as deep as possible before backing up. It can reach a vertex by a long route first, so it does not give shortest paths, but it is the natural tool for connectivity, cycles and whole paths.","Both BFS and DFS cost O(V + E) time: every vertex is processed once and every edge is looked at a constant number of times.","Always keep a visited set. Without it, cycles make the traversal loop forever and shared vertices get processed many times. Trees are the exception because they have exactly one path between any two nodes.","In BFS, mark a vertex visited when you put it in the queue, not when you take it out, or the same vertex can sit in the queue several times."],body:"",resources:[{title:"NeetCode roadmap: Graphs section",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Tech Interview Handbook: Graph cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/graph/",type:"article",free:!0},{title:"VisuAlgo: Graph traversal",url:"https://visualgo.net/en/dfsbfs",type:"tool",free:!0}],video:{youtubeId:"eQA-m22wjTQ",title:"Graph Theory Introduction",channel:"WilliamFiset"},check:[{q:"Why do interviewers expect an adjacency list rather than an adjacency matrix for most graph questions, and when would the matrix be the better choice?",rubric:["An adjacency list uses O(V + E) space and lets you iterate only over a node's real neighbours, which matches how BFS and DFS work.","A matrix costs O(V^2) space even for sparse graphs and makes neighbour iteration O(V) per node.","The matrix is the better choice for dense graphs or when you need O(1) 'is there an edge between u and v' checks.","In Python the list is a dict mapping node to list (or set) of neighbours, built in O(V + E)."]},{q:"Explain why BFS finds shortest paths in an unweighted graph but DFS does not, using a small example.",rubric:["BFS explores all nodes at distance d before any node at distance d + 1, so the first time a node is reached is along a shortest path.","DFS commits to one branch and may reach a node by a long route first; for example in a triangle A-B, B-C, A-C, DFS from A might reach C through B at distance 2 before trying the direct edge.","Both are O(V + E) time, so the difference is correctness for shortest paths, not cost.","DFS is still the natural tool for exploring connectivity, detecting cycles, and problems that need the full path."]},{q:"What goes wrong if you forget the visited set in a graph traversal, and why is the same mistake harmless on a tree?",rubric:["Graphs can have cycles, so without a visited set the traversal revisits nodes forever (or until recursion overflows).","Even without cycles, shared ancestors in a DAG cause the same node to be processed many times, blowing up the running time past O(V + E).","A tree has exactly one path between any two nodes and no cycles, so each node is reached exactly once without extra bookkeeping.","Mark a node visited when you enqueue it in BFS, not when you dequeue it, to avoid duplicate entries in the queue."]}],bites:[{emoji:"🚆",title:"The fewest-changes puzzle",body:`You want to get from your flat to the airport with the **fewest train changes**. You have a map of stations and the lines between them.

Trying every possible route is hopeless. 😵 The number of routes explodes, and lots of them go round in circles (A to B to C and back to A, forever).

What you need is a **system**: look at every station one stop away, then every station two stops away, then three... and never visit the same station twice. The first time you reach the airport, you've found the fewest stops.

Stations joined by lines are an example of a **graph**: a collection of things plus the connections between them. Graphs are everywhere:

- people and friendships,
- web pages and links,
- tasks and "must happen before" rules,
- squares on a map and which ones touch.

Interviewers *love* graphs, because one small toolkit solves questions from *"how many islands are on this map?"* to *"can I finish all my courses?"*. In an **interview** (a technical job interview where you solve problems out loud), recognising "this is secretly a graph" is half the battle.

**By the end of this lesson you'll be able to:**
- store a graph in Python,
- explore it two ways, called **BFS** and **DFS**, and trace both by hand,
- explain why BFS finds shortest routes and DFS doesn't,
- explain exactly what goes wrong when you forget to remember where you've been.

Every term gets explained as it appears. All aboard! 🚂`,words:["graph","interview"],quiz:{q:"What's the key rule that stops the station search going round in circles forever?",options:["Never visit the same station twice","Always take the longest line first","Only look one stop away"],answer:0,why:"Routes can loop back on themselves. Remembering where you've been, and refusing to visit a station again, is what keeps the search finite."}},{emoji:"📏",title:"Code, lists and counting work",explain:{what:"A list is a numbered row of items; Big-O is a label for how a job's work grows as its input grows.",how:"Count the steps a job takes for an input of a given size and keep only the overall shape: O(1) means fixed work, O(n) means work that grows in step with the size.",why:"Seconds depend on the computer, but growth doesn't. Big-O lets you compare graph techniques on paper and predict what happens on a map with a billion connections."},body:`**Code** is instructions for a computer, written in a **programming language** (words and rules the computer understands). We use **Python**, which reads almost like English.

A **list** is a row of items in order, written with square brackets. Each item's position is its **index**, counting from 0:

\`\`\`python
stops = ["Home", "Central", "Airport"]
print(stops[2])   # shows: Airport
\`\`\`

\`print\` shows something on screen. Text after \`#\` is a **comment**: a note for humans that the computer ignores.

To compare ideas we ask: **as the input grows, how much more work is there?** The answer is written in **Big-O** (said "big oh"), and a job's Big-O is its **complexity**. If n is the number of items:

- **O(1)**: the same work whatever the size, like reading \`stops[2]\`.
- **O(n)**: work grows in step with n, like checking every item once.

| Items | O(1) | O(n) |
|---|---|---|
| 1,000 | 1 step | 1,000 steps |
| 1 million | 1 step | 1 million steps |

For graphs we count two things instead of one: how many points there are and how many connections. You'll meet the labels for those in the next card, and the star of this lesson, **O(V + E)**, soon after.`,words:["code","programming language","Python","list","index","print","comment","Big-O","complexity","O(1)","O(n)"],quiz:{q:"A job is O(1). The input grows from 1,000 to 1 million items. What happens to the work?",options:["It grows 1,000 times","It stays about the same","It grows a million times"],answer:1,why:"O(1) means the work doesn't depend on the size of the input at all. Reading one item by its index is the classic example."}},{emoji:"🔵",title:"Dots and lines: the words of graphs",explain:{what:"A graph is vertices (the things, also called nodes) joined by edges (the connections). V counts vertices and E counts edges.",how:"Undirected edges work both ways; directed edges are one-way arrows. A vertex's neighbours are the vertices one edge away.",why:"Every graph question starts by naming the vertices and edges. And costs are stated in V and E, like O(V + E): touch everything once."},body:`A graph has two ingredients:

- **Vertex** (plural **vertices**), also called a **node**: one of the things, like a station. We label them A, B, C...
- **Edge**: a connection between two vertices, like a train line.

Edges come in two flavours:

- **Undirected** edges go both ways. If Ana is friends with Ben, Ben is friends with Ana.
- **Directed** edges are one-way arrows. "Take Maths 1 before Maths 2" doesn't work backwards.

A **neighbour** of a vertex is any vertex you can reach by following **one** edge.

We write **V** for the number of vertices and **E** for the number of edges.

Here's the graph we'll use all lesson. It's undirected:

\`\`\`text
    A --- B
    |     |
    C --- D --- E

Edges: A-B, A-C, B-D, C-D, D-E      V = 5, E = 5
\`\`\`

Read it out: A's neighbours are B and C. D's neighbours are B, C and E. E has only one neighbour, D.

Big-O for graphs uses both counts. **O(V + E)** means "work in proportion to the number of vertices **plus** the number of edges": touch every station once and every line a fixed number of times. On our little map that's about 5 + 5 = 10 units of work. This is the best you can hope for when you need to look at the whole graph, since you must at least glance at everything once.`,words:["vertex","vertices","node","edge","undirected","directed","neighbour","V","E","O(V + E)"],quiz:{q:"In the lesson's graph (A-B, A-C, B-D, C-D, D-E), what are B's neighbours?",options:["A, C and D","Only D","A and D"],answer:2,why:"B has two edges: B-A and B-D. Neighbours are exactly the vertices one edge away, so A and D. C is two edges away."}},{emoji:"🔄",title:"Paths, cycles, trees and DAGs",explain:{what:"A path is a chain of vertices joined by edges; a cycle is a path that returns to its start; a tree is connected with no cycles; a DAG has arrows and no cycles.",how:"Count a path's length in edges. A shortest path has the fewest edges when the graph is unweighted. In a tree each pair of nodes has exactly one path between them.",why:"Cycles and shared vertices are what make graph exploration dangerous, and trees have neither. Knowing the difference explains why graph code needs extra care."},body:`More words you'll hear constantly:

- A **path** is a sequence of vertices joined by edges, like A → B → D. Its **length** is the number of edges: here 2.
- A **shortest path** has the fewest edges. In this lesson every edge counts as one step; a graph like that is **unweighted**. (Later lessons give edges costs, like distances.)
- A **cycle** is a path that comes back to where it started. Our graph has one: A → B → D → C → A. 🔁
- A **tree** is a connected graph with **no cycles**, like the folders on a computer. Between any two nodes there is **exactly one** path. (*Connected* means you can get from any vertex to any other.)
- A **DAG** (directed acyclic graph, said "dag") has one-way arrows and no cycles. *Acyclic* just means "no cycles". Course prerequisites usually form one: you can't have Maths 2 required for Maths 1 *and* Maths 1 required for Maths 2.

\`\`\`text
   tree (no cycles)        cycle                DAG (arrows, no cycles)
        A                 A --- B                 S --> a --> m
       / \\                |     |                 |           ^
      B   C               C --- D                 +--> b -----+
\`\`\`

Why do these words matter so much? Because the one thing that makes graph code tricky is **cycles** (you can go round and round) and **shared vertices** (two routes reaching the same place, like m in the DAG above). Trees have neither problem, which is why code that works perfectly on trees can break on graphs. Keep that in your back pocket for later. 🎒`,words:["path","length","shortest path","unweighted","cycle","tree","connected","DAG"],quiz:{q:"In a tree, how many different paths are there between two given nodes?",options:["Exactly one","At least two","It depends on the number of edges"],answer:0,why:"A tree is connected (so at least one path) and has no cycles (so no second route). Exactly one path between any two nodes is what defines a tree."}},{emoji:"📒",title:"Dictionaries and sets: Python's fast lookups",explain:{what:"A dictionary maps keys to values; a set holds unique items. Both answer lookups almost instantly.",how:"They use hashing: the item is turned into a number that points straight to its storage slot, so Python goes directly there instead of scanning.",why:"Graph code asks 'what are this vertex's neighbours?' and 'have I seen this vertex?' constantly. O(1) answers keep the whole exploration at O(V + E)."},body:`Before storing graphs we need two Python tools.

A **dictionary** (Python calls it a **dict**) is a lookup table. Each **key** points to a **value**, like a word pointing to its definition, or a name pointing to a phone number:

\`\`\`python
ages = {"Ana": 20, "Ben": 22}
print(ages["Ben"])   # shows: 22
\`\`\`

Line 1 makes a dictionary with two keys. Line 2 looks up the value for the key "Ben".

A **set** is a bag of items with no repeats, which can answer *"is this item in here?"* instantly:

\`\`\`python
visited = {"A", "C"}
print("C" in visited)   # shows: True
print("B" in visited)   # shows: False
\`\`\`

\`in\` asks "is this inside?". **True** and **False** are Python's words for yes and no.

**Why are these lookups so fast?** Both use **hashing**: Python turns the item into a number, and that number says exactly which storage slot to look in. It's like a cloakroom ticket. 🎟️ You don't search every coat; the ticket number sends you straight to the right hook. So checking \`"C" in visited\` takes about the same time whether the set holds 5 items or 5 million: **O(1)** on average.

Compare a list: to answer \`"C" in some_list\`, Python checks item after item, O(n).

You'll use a dictionary to store "who are each vertex's neighbours?" and a set to remember "which vertices have I already found?". Those two tools are the backbone of every graph solution.`,words:["dictionary","dict","key","value","set","in","True","False","hashing"],quiz:{q:"Why is `x in my_set` usually much faster than `x in my_list`?",options:["Sets are always smaller","A set uses hashing to jump to the right slot; a list checks items one by one","Lists can't hold text"],answer:1,why:"Hashing turns x into a slot number, so the set looks in one place: O(1) on average. A list has no such shortcut and may have to check every item, O(n)."}},{emoji:"📇",title:"Storing a graph: the adjacency list",explain:{what:"An adjacency list stores each vertex with a list (or set) of its neighbours; in Python, a dictionary of lists.",how:"Loop over the edges and, for each edge u-v, append v to u's list and u to v's list (only the first for a directed graph). defaultdict creates missing lists automatically.",why:"It takes O(V + E) time and space, and it answers 'who are u's neighbours?' with exactly the real neighbours, which is the question every traversal asks."},body:`The usual way to store a graph is an **adjacency list**: each vertex stored with a list of its neighbours. (*Adjacent* means "next to".) In Python, that's a dictionary from vertex to list.

\`\`\`python
from collections import defaultdict

def build_graph(edges):
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return adj

edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")]
adj = build_graph(edges)
print(dict(adj))
# shows: {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C', 'E'], 'E': ['D']}
\`\`\`

Line by line:
- \`from collections import defaultdict\` switches on a ready-made tool from Python's **collections** **module** (a module is a bundle of ready-made tools).
- \`def build_graph(edges):\` creates a **function**: a named, reusable recipe. \`def\` starts it; \`edges\` is its input.
- **defaultdict**(list) is a dictionary that creates an empty list the first time you touch a missing key. So \`adj[u].append(v)\` works without first checking whether \`u\` exists yet.
- \`for u, v in edges:\` is a **for loop**: it runs the indented lines once for each edge. Each edge is a **tuple** (a small fixed pair in round brackets), unpacked into its two ends, \`u\` and \`v\`.
- **append** adds an item to the end of a list. We record v as u's neighbour **and** u as v's neighbour, because the edge is undirected. For a directed graph, keep only the first line.
- \`return adj\` hands the finished dictionary back.

Each edge lands in two lists, so the lists hold 2 × 5 = 10 entries.

**Cost:** one quick step per edge, plus one dictionary entry per vertex: **O(V + E)** time and storage.

Need fast *"is v a neighbour of u?"* checks? Use \`defaultdict(set)\` and \`.add\` instead of \`.append\`, so each neighbour collection is a set.`,words:["adjacency list","collections","module","function","def","defaultdict","loop","for loop","tuple","append","return"],quiz:{q:"You build an adjacency list for an undirected graph with 7 edges. How many neighbour entries do the lists hold in total?",options:["7","49","14"],answer:2,why:"Each undirected edge is recorded twice: once in each end's list. So 7 edges give 2 × 7 = 14 entries."}},{emoji:"🔲",title:"The other way: the adjacency matrix",explain:{what:"An adjacency matrix is a V-by-V grid where the cell at row u, column v is 1 if there's an edge from u to v.",how:"Checking one pair is a single cell read, O(1). Listing u's neighbours means scanning its whole row, O(V). The grid always has V × V cells.",why:"It costs O(V²) space even when there are almost no edges, so it suits dense graphs or problems needing many instant 'are u and v connected?' checks."},body:`An **adjacency matrix** is a square grid (a *matrix*) with one row and one column per vertex. The cell at row u, column v holds **1** if there's an edge from u to v, and **0** if not.

Our graph as a matrix:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **A** | 0 | 1 | 1 | 0 | 0 |
| **B** | 1 | 0 | 0 | 1 | 0 |
| **C** | 1 | 0 | 0 | 1 | 0 |
| **D** | 0 | 1 | 1 | 0 | 1 |
| **E** | 0 | 0 | 0 | 1 | 0 |

25 cells, and only 10 of them are 1. The rest are 0s: storage spent on saying "no edge here".

The matrix always has V × V cells, however few edges there are. We write that **O(V²)** ("V squared"): double the vertices and the grid gets **four** times bigger.

Its superpower: *"is there an edge between u and v?"* is answered by reading **one cell**: O(1).

Its weakness: *"who are u's neighbours?"* means scanning u's **whole row**, V cells, even if u has just one neighbour: O(V) per vertex.

Two words describe how full a graph is:
- **Sparse**: few edges compared with the maximum possible. You have hundreds of friends, not billions. Most real graphs are sparse.
- **Dense**: nearly every pair of vertices is connected.

A sparse graph in a matrix is mostly zeros, which is a lot of wasted space. A dense graph fills the matrix up, so nothing much is wasted. 🧮`,words:["adjacency matrix","O(V²)","sparse","dense"],quiz:{q:"A graph has 10,000 vertices. How many cells does its adjacency matrix have?",options:["100 million","20,000","10,000"],answer:0,why:"The matrix is V × V = 10,000 × 10,000 = 100 million cells, however many edges there are. That's the O(V²) cost."}},{emoji:"⚖️",title:"List or matrix? Do the maths",explain:{what:"The choice between an adjacency list and an adjacency matrix, made by comparing storage and speed.",how:"The list costs O(V + E) space and hands over only real neighbours. The matrix costs O(V²) space and needs O(V) to list neighbours, but checks any single pair in O(1).",why:"Most interview graphs are sparse, where the list is vastly smaller and makes exploration O(V + E). The matrix only pays off for dense graphs or constant-time pair checks."},body:`| | Adjacency list | Adjacency matrix |
|---|---|---|
| Storage | O(V + E) | O(V²), even with almost no edges |
| List u's neighbours | only u's real neighbours | O(V): scan the whole row |
| Is there an edge u-v? | O(1) if neighbours are kept in sets | O(1): read one cell |

**Scale it up.** A social network where each person has about 10 friends:

| People | Adjacency list (about) | Adjacency matrix |
|---|---|---|
| 1,000 | 20,000 entries | 1 million cells |
| 1 million | 20 million entries (fine on a laptop) | 1 trillion cells, about a **terabyte** (a million million storage units) 😱 |
| 1 billion | big, but can be split across many machines | impossible |

**The second reason** is speed. Exploring a graph means asking *"what are this vertex's neighbours?"* over and over. The list answers with exactly the real neighbours. The matrix makes you scan V cells to find maybe 10 ones. Over a whole exploration that's V × V work instead of V + E.

**When does the matrix win?**
- The graph is **dense** (E close to V × V), so little is wasted.
- You need many instant *"are u and v connected?"* checks on a small graph.

**Say the trade-off out loud** in an interview: *"I'll use an adjacency list because the graph is sparse; a matrix would cost O(V squared) space."* That sentence shows you chose, rather than guessed. 🎯`,words:["terabyte"],quiz:{q:"A graph has 50 vertices and nearly every pair is connected, and you'll check 'is u connected to v?' thousands of times. Which storage fits best?",options:["An adjacency list with plain lists","An adjacency matrix","Neither: graphs can't be stored"],answer:1,why:"The graph is small and dense, so the matrix wastes almost nothing (2,500 cells), and each pair check is a single cell read."}},{emoji:"🥞",title:"Queues and stacks",explain:{what:"A queue is first in, first out; a stack is last in, first out.",how:"In Python, a deque is a queue (append at the back, popleft from the front), and a plain list is a stack (append and pop at the top). All four operations are O(1).",why:"Taking the oldest item spreads an exploration outwards evenly; taking the newest dives deep. That's the whole difference between BFS and DFS."},body:`Exploring a graph means keeping a to-do list of vertices to look at next. **Which** one you take next changes everything. Two kinds of to-do list:

**Queue: first in, first out.** Like a queue at a shop: you join at the back, and the person who has waited longest is served first. 🛒

In Python use a **deque** (said "deck", short for double-ended queue) from the collections module. \`append\` adds at the back; **popleft** removes from the front. Both are O(1).

**Stack: last in, first out.** Like a pile of plates: you add to the top, and you take from the top, so the newest plate leaves first. 🥞

A plain Python list works as a stack. \`append\` pushes onto the top; **pop** takes the top item off.

\`\`\`python
from collections import deque

q = deque(["A", "B"])
q.append("C")
print(q.popleft())   # shows: A

s = ["A", "B"]
s.append("C")
print(s.pop())       # shows: C
\`\`\`

Same three items, added in the same order. The queue hands back the **oldest** (A); the stack hands back the **newest** (C).

⚠️ Why not use a plain list as a queue? Removing the front item of a list with \`pop(0)\` makes every remaining item **shift** one place forward to close the gap. With n items that's n moves, O(n), every single time. A deque is built so both ends are O(1).

This one choice, queue or stack, is the entire difference between the two big graph explorations you're about to meet.`,words:["queue","deque","popleft","stack","pop","shift"],quiz:{q:"You add X, then Y, then Z to a stack. What comes out first?",options:["X","Y","Z"],answer:2,why:"A stack is last in, first out, like a pile of plates. Z went on last, so it comes off first. A queue would give X."}},{emoji:"🌊",title:"BFS: explore in rings",explain:{what:"Breadth-first search (BFS) explores a graph ring by ring, nearest vertices first, using a queue.",how:"Start with the start vertex in the queue and the visited set. Repeatedly take the front vertex, and add each undiscovered neighbour to the back, marking it visited and one step further away.",why:"The queue guarantees all distance-d vertices are handled before any at distance d + 1, which is what makes BFS find shortest paths. Marking on entry keeps each vertex in the queue once."},body:`**Breadth-first search** (**BFS**) explores a graph in rings, like ripples spreading from a stone dropped in a pond. 🌊 First everything 1 step from the start, then everything 2 steps away, then 3...

**How:**
1. Put the start vertex in a **queue**.
2. Repeatedly take the vertex at the **front** of the queue.
3. Put each of its neighbours that you **haven't discovered yet** at the **back**.

Because the queue is first in, first out, every vertex at distance 1 leaves the queue before any vertex at distance 2. The rings never mix.

**The visited set.** To avoid looking at a vertex twice, keep a **visited set**: a set of every vertex already discovered. Checking \`nb in visited\` is O(1) thanks to hashing.

**The golden rule: mark a vertex visited the moment you ADD it to the queue**, not when you take it out. Then a vertex can never sit in the queue twice, even if several neighbours find it. (Later you'll see exactly what goes wrong otherwise.)

**Distance** here means the number of edges on the shortest path from the start. BFS can record it for free: a newly found vertex is one step further than the vertex that found it.

Think of it as a phone tree for a school closure: the head calls her direct contacts first, they each call theirs, and nobody gets called twice because everyone ticks names off a shared list the moment they're contacted. ☎️`,words:["breadth-first search","BFS","visited set","distance"],quiz:{q:"When should BFS mark a vertex as visited?",options:["When it is added to the queue","When it is taken out of the queue","Only at the very end"],answer:0,why:"Marking on entry means a second neighbour that finds the same vertex sees it's already visited and doesn't add it again, so each vertex is queued at most once."}},{emoji:"🧑‍💻",title:"BFS in code",explain:{what:"A Python bfs function that returns the order vertices were reached and each vertex's distance from the start.",how:"Seed the visited set, distance dictionary and queue with the start. Loop: popleft a vertex, and for each unvisited neighbour mark it, set its distance to one more, and append it to the queue.",why:"Every line maps to a rule you can say out loud (FIFO order, mark on entry, distance plus one), which is exactly how interviewers want to hear BFS explained."},body:`\`\`\`python
from collections import deque

def bfs(adj, start):
    visited = {start}
    dist = {start: 0}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nb in adj[node]:
            if nb not in visited:
                visited.add(nb)
                dist[nb] = dist[node] + 1
                queue.append(nb)
    return order, dist

order, dist = bfs(adj, "A")
print(order)   # shows: ['A', 'B', 'C', 'D', 'E']
print(dist)    # shows: {'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 3}
\`\`\`

(This uses the \`adj\` built two cards ago.)

Line by line:
- **Setup.** \`visited = {start}\` marks the start straight away, because it's about to enter the queue. \`dist = {start: 0}\` is a dictionary saying the start is 0 steps from itself. The queue begins holding just the start. \`order\` records the order BFS handled vertices, just so we can see it.
- \`while queue:\` is a **while loop**: it repeats as long as the queue isn't empty. (An empty deque counts as "false", so the loop stops.)
- \`node = queue.popleft()\` takes the vertex that has waited longest. \`node\` is a **variable**: a name holding a value.
- \`for nb in adj[node]:\` loops over that vertex's neighbours (\`nb\` for short).
- \`if nb not in visited:\` (\`if\` runs its lines only when the condition is true; \`not in\` means "isn't inside") skips anything already discovered. **This single check is what prevents infinite loops.**
- A new neighbour is marked visited (\`.add\` puts it in the set), given a distance one more than the vertex that found it, and appended to the back of the queue.
- \`return order, dist\` hands back both results.

Notice that the distance line is the only "clever" line. Everything else is bookkeeping: take from the front, add to the back, never twice. 📋`,words:["while loop","variable","if","not in"],quiz:{q:"In the BFS code, which line stops the search from looping forever around a cycle?",options:["`node = queue.popleft()`","`if nb not in visited:`","`order.append(node)`"],answer:1,why:"Without that check, a cycle like A-B-D-C-A would keep re-adding vertices. The visited check lets each vertex into the queue only once."}},{emoji:"🔍",title:"Trace it: BFS from A",explain:{what:"A step-by-step trace of BFS from A on the lesson's five-vertex graph.",how:"Each row takes the front of the queue, checks its neighbours against the visited set, and appends the new ones with distance one more than the current vertex.",why:"Watching the queue shows the ring-by-ring order directly and shows the visited set blocking repeats, which is the evidence behind the shortest-path claim."},body:`Adjacency lists: A: [B, C], B: [A, D], C: [A, D], D: [B, C, E], E: [D].

| Step | Take from front | Neighbours checked | Added (distance) | Queue after (front on left) | Visited after |
|---|---|---|---|---|---|
| 0 | (start) | | A (0) | [A] | {A} |
| 1 | A | B, C | B (1), C (1) | [B, C] | {A, B, C} |
| 2 | B | A seen, D | D (2) | [C, D] | {A, B, C, D} |
| 3 | C | A seen, D seen | none | [D] | {A, B, C, D} |
| 4 | D | B seen, C seen, E | E (3) | [E] | {A, B, C, D, E} |
| 5 | E | D seen | none | [] | {A, B, C, D, E} |

The queue is empty, so BFS stops. Order: A, B, C, D, E.

Things to notice:
- **Rings stay in order.** Both distance-1 vertices (B and C) leave the queue before the distance-2 vertex (D), which leaves before the distance-3 vertex (E).
- **Step 3**: C also has D as a neighbour, but D was already marked when B found it in step 2. So D isn't added twice. That's the mark-on-entry rule paying off.
- **Step 2**: B's neighbour A is skipped. Without the visited set, A would go back in the queue, then B again, then A... forever. 🔁

\`\`\`text
distance:   0        1         2        3
            A  --->  B, C ---> D  --->  E
\`\`\`

The distances match what you'd count by eye on the map: D is two lines from A (via B or C), and E is three.`,words:[],quiz:{q:"In the trace, why wasn't D added to the queue in step 3?",options:["C isn't connected to D","The queue was full","D was already marked visited when B added it in step 2"],answer:2,why:"C is connected to D, but BFS marks vertices on entry. B already added and marked D in step 2, so C's check `nb not in visited` fails for D."}},{emoji:"🏆",title:"Why BFS finds shortest paths",explain:{what:"In an unweighted graph, the first time BFS reaches a vertex is along a shortest path.",how:"The queue makes BFS finish all vertices at distance d before any at distance d + 1, so a vertex is always first found from the nearest possible vertex. Any shorter route would have found it earlier.",why:"This is why 'fewest steps' questions mean BFS. With weighted edges the guarantee breaks, and Dijkstra's algorithm (BFS with a heap) is needed instead."},body:`**Claim:** in an unweighted graph, the first time BFS reaches a vertex, it has reached it along a shortest path.

**Why:** BFS finishes **every** vertex at distance d before touching **any** vertex at distance d + 1 (that's the queue's first-in, first-out order at work). So when vertex X is first discovered, it's discovered from the **closest possible** vertex. Could a shorter route exist? It would have to pass through some vertex nearer to the start, and that vertex was handled *earlier*, so it would already have found X first. Contradiction. ✅

Think of the ripples in a pond again: the first ripple to touch a leaf is the one that travelled the shortest distance.

**The fine print: every edge must cost the same.** On a map where edges have different costs (roads with different lengths, called **weighted** edges), a route with **more** edges can be **cheaper**:

\`\`\`text
   A ----10---- C          A to C direct: 1 edge, cost 10
    \\          /           A to B to C:   2 edges, cost 1 + 1 = 2
     1        1
      \\      /
         B
\`\`\`

BFS would happily report the direct road, because it has fewest edges, but the two-edge route is far cheaper. For weighted graphs you need **Dijkstra's algorithm** (an **algorithm** is a step-by-step recipe for solving a problem). It's BFS with the queue swapped for a **priority queue**, built from a **heap**: a structure that always hands over the item with the smallest value, here the nearest unfinished vertex. You'll meet it properly elsewhere; for now, just know it exists and when to reach for it. 🗺️`,words:["weighted","algorithm","Dijkstra's algorithm","priority queue","heap"],quiz:{q:"A road map has roads of different lengths. You want the shortest total distance. Is plain BFS right?",options:["No: BFS counts edges, not lengths; use Dijkstra's algorithm with a heap","Yes, BFS always finds shortest paths","Only if you start from the end"],answer:0,why:"BFS's guarantee is about the number of edges, which only matches distance when every edge costs the same. With different lengths, a longer chain of short roads can win."}},{emoji:"⏱️",title:"What BFS costs: O(V + E)",explain:{what:"BFS costs O(V + E) time and O(V) extra space.",how:"Each vertex is taken from the queue at most once (V steps), and each neighbour list is scanned once, 2E entries in total for an undirected graph. Add them and drop the constant.",why:"You can't explore a whole graph faster than looking at everything once, so O(V + E) is the best possible, and stating it with V and E defined is expected in interviews."},body:`**What are we counting?** Two kinds of work: taking vertices out of the queue, and checking neighbours.

1. Each vertex enters the queue **at most once** (the visited set guarantees it), so there are at most **V** popleft calls.
2. Each vertex's neighbour list is scanned once, when that vertex is taken out. Across all vertices, the lists hold **2E** entries in total (each undirected edge appears in two lists).

Total: about V + 2E steps. Big-O drops fixed multipliers like that 2, so BFS is **O(V + E)**.

On our example: 5 poplefts + 10 neighbour checks = 15 steps.

Storage: the visited set, the distance dictionary and the queue each hold at most V items, so the extra space is **O(V)**.

Now scale it, with 10 edges per vertex:

| Vertices | Steps (about) | Time (very roughly) |
|---|---|---|
| 1,000 | 21,000 | instant |
| 1 million | 21 million | under a second |
| 1 billion | 21 billion | too much for one machine; huge graphs get split across many |

The visited set is what makes this bound true. Without it, the same vertex could be handled again and again, and the step count has no limit at all (more on that soon).

Why is O(V + E) so good? To answer almost any question about a whole graph, you must at least glance at every vertex and every edge once. BFS does essentially that and nothing more. 🎯`,words:[],quiz:{q:"An undirected graph has 100 vertices and 400 edges. About how many neighbour checks does BFS make in total?",options:["400","800","40,000"],answer:1,why:"Each undirected edge appears in two neighbour lists, so there are 2 × 400 = 800 entries, and BFS scans each list once."}},{emoji:"🤿",title:"DFS: dive deep first",explain:{what:"Depth-first search (DFS) explores by diving down one route as far as possible before backing up, using a stack.",how:"It's BFS with the queue swapped for a stack: pop the newest vertex, push its unvisited neighbours (marking them), repeat until the stack is empty.",why:"DFS is the natural tool for exploring everything reachable, finding cycles and building whole paths. Seeing it as 'BFS with a stack' means you only need to memorise one shape."},body:`**Depth-first search** (**DFS**) is BFS with one change: use a **stack** instead of a queue. \`stack.pop()\` takes the **newest** vertex, so the search dives down one route as far as it can before coming back. Like exploring a maze by always taking the newest unexplored corridor, and only backing up at a dead end. 🧭

\`\`\`python
def dfs_iterative(adj, start):
    visited = {start}
    stack = [start]
    order = []
    while stack:
        node = stack.pop()
        order.append(node)
        for nb in adj[node]:
            if nb not in visited:
                visited.add(nb)
                stack.append(nb)
    return order

print(dfs_iterative(adj, "A"))   # shows: ['A', 'C', 'D', 'E', 'B']
\`\`\`

Compare it line by line with BFS: \`deque\` became a plain list, and \`popleft()\` became \`pop()\`. That's it. This version is called **iterative** because it repeats a loop (as opposed to the recursive version coming next).

| Step | Pop from top | Neighbours checked | Pushed | Stack after (top on right) |
|---|---|---|---|---|
| 0 | (start) | | A | [A] |
| 1 | A | B, C | B, C | [B, C] |
| 2 | C | A seen, D | D | [B, D] |
| 3 | D | B seen, C seen, E | E | [B, E] |
| 4 | E | D seen | none | [B] |
| 5 | B | A seen, D seen | none | [] |

DFS went C → D → E, all the way to a dead end, before coming back for B, which had been waiting at the bottom of the stack since step 1.

**Cost:** exactly the same counting as BFS. Each vertex is pushed once, each neighbour list scanned once: **O(V + E)**.`,words:["depth-first search","DFS","iterative"],quiz:{q:"What single change turns the BFS code into iterative DFS?",options:["Remove the visited set","Sort the neighbours","Take the newest item (stack pop) instead of the oldest (queue popleft)"],answer:2,why:"Everything else stays the same. Taking the oldest item spreads out in rings (BFS); taking the newest dives deep (DFS)."}},{emoji:"🪆",title:"Recursive DFS and the call stack",explain:{what:"Recursive DFS is a function that visits a vertex and then calls itself on each unvisited neighbour.",how:"Each call waits on the call stack while its child calls finish, so the computer's own stack does the 'newest first' job. A call returns only when everything reachable through it is explored.",why:"It's often the shortest DFS to write, but Python limits the call stack to about 1,000 calls, so on deep graphs you switch to the iterative stack."},body:`**Recursion** is a function calling **itself** on a smaller piece of the problem. Like Russian dolls: to open the big doll, open it, then do the same to the doll inside. 🪆

Recursion gives DFS a stack for free. When a function calls another, the computer remembers where it was on the **call stack**: a stack of calls that have started but not finished. The newest call finishes first.

\`\`\`python
def dfs_recursive(adj, node, visited, order):
    visited.add(node)
    order.append(node)
    for nb in adj[node]:
        if nb not in visited:
            dfs_recursive(adj, nb, visited, order)
    return order

print(dfs_recursive(adj, "A", set(), []))   # shows: ['A', 'B', 'D', 'C', 'E']
\`\`\`

The function marks and records the current vertex, then calls itself on each unseen neighbour. Each call finishes exploring **everything** reachable through that neighbour before the loop moves on: "go deep first". \`set()\` makes an empty set.

| Moment | Call stack (bottom to top) | What happens |
|---|---|---|
| 1 | dfs(A) | visit A; B is unseen |
| 2 | dfs(A), dfs(B) | visit B; A seen; D unseen |
| 3 | dfs(A), dfs(B), dfs(D) | visit D; B seen; C unseen |
| 4 | dfs(A), dfs(B), dfs(D), dfs(C) | visit C; A, D seen; return |
| 5 | dfs(A), dfs(B), dfs(D) | back in D: E unseen |
| 6 | dfs(A), dfs(B), dfs(D), dfs(E) | visit E; return |
| 7 | dfs(A) | D and B return in turn; C already seen; done |

This order (A, B, D, C, E) differs from the iterative one (A, C, D, E, B). Both are valid DFS orders; they just try neighbours in a different order.

⚠️ On a long chain the call stack can grow to V calls deep, and Python stops at about **1,000** by default with a **RecursionError**. For big inputs, use the iterative version.`,words:["recursion","recursive","call stack","RecursionError"],quiz:{q:"Recursive DFS on a chain of 50,000 vertices crashes. Why?",options:["The call stack grows about 50,000 calls deep, past Python's limit of about 1,000","The visited set is too big","DFS can't handle chains"],answer:0,why:"Each step down the chain adds a waiting call. Python stops with a RecursionError around 1,000 deep, so use the explicit-stack version for long chains."}},{emoji:"🔺",title:"Why DFS can't be trusted for shortest paths",explain:{what:"On the triangle A-B, B-C, A-C, DFS from A can reach C at depth 2 even though the direct edge gives 1.",how:"DFS dives from A into B and then straight into C, marking it at depth 2; when it later reaches A's direct edge, C is already marked. BFS finds B and C together in the first ring.",why:"Both cost O(V + E), so the choice is about correctness: only BFS guarantees fewest steps. DFS remains ideal for reachability, cycles and whole paths."},body:`Take a triangle: A-B, B-C, A-C, with A's neighbours listed as [B, C]. The shortest path from A to C is obviously the direct edge: length **1**.

\`\`\`python
def dfs_depths(adj, start):
    depth = {start: 0}
    def visit(node):
        for nb in adj[node]:
            if nb not in depth:
                depth[nb] = depth[node] + 1
                visit(nb)
    visit(start)
    return depth

triangle = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}
print(dfs_depths(triangle, "A"))    # shows: {'A': 0, 'B': 1, 'C': 2}
print(bfs(triangle, "A")[1])        # shows: {'A': 0, 'B': 1, 'C': 1}
\`\`\`

\`visit\` is recursive DFS that records the depth at which each vertex is **first** reached. (A function defined inside another function, like \`visit\`, can use the outer one's \`depth\` dictionary.) The second print reuses the \`bfs\` from earlier, taking item \`[1]\` of its answer: the distances.

What happens:
1. DFS starts at A and picks B first: B gets depth 1.
2. From B, it dives straight to C: C gets depth **2**. 😬
3. Back at A, it moves on to C, but C is already marked. The direct edge never gets a chance to improve it.

BFS discovers B **and** C together from A (both in ring 1), so C correctly gets **1**.

DFS **committed to one route** and reached C the long way round.

**The lesson:** the difference between BFS and DFS is **not cost** (both are O(V + E)). It's **what the order guarantees**.
- Use **BFS** for "fewest steps".
- Use **DFS** to explore everything reachable (like counting separate pieces of a map), to detect cycles, or to build whole paths. It's often shorter to write.`,words:[],quiz:{q:"BFS and DFS both cost O(V + E). So what is the real reason to pick BFS for 'fewest steps'?",options:["BFS is faster","BFS's ring order guarantees the first discovery is along a shortest path; DFS's dive order doesn't","DFS uses more memory"],answer:1,why:"The cost is the same. What differs is the guarantee: BFS reaches each vertex first by a shortest route, while DFS can reach it the long way and never revisit."}},{emoji:"♾️",title:"Forget the visited set: infinite loops",explain:{what:"Without a visited set, a traversal on a graph with a cycle never finishes.",how:"Following edges around a cycle (even the two-step A-B-A of an undirected edge) leads back to vertices already seen, which get added again and again; recursive DFS hits the recursion limit.",why:"This is the single most common graph mistake. Starting every traversal with visited = {start} and checking before adding prevents it."},body:`What actually breaks without a visited set? Let's watch.

Our graph has the **cycle** A → B → D → C → A. Run BFS with no visited check at all:

| Step | Take | Adds (no check!) | Queue after |
|---|---|---|---|
| 1 | A | B, C | [B, C] |
| 2 | B | A, D | [C, A, D] |
| 3 | C | A, D | [A, D, A, D] |
| 4 | A | B, C | [D, A, D, B, C] |
| ... | ... | ... | keeps growing forever |

A finds B, B finds A again, A finds B again... The queue **never empties**. The program runs until you stop it or the computer runs out of memory. 🔁💀

Recursive DFS fails even faster: A calls B, B calls A, A calls B... After about 1,000 nested calls Python gives up with a **RecursionError**.

**Why does it happen?** Because a **cycle** means there's a way back. Every edge in an undirected graph is itself a tiny two-step loop (A → B → A). Without memory of where it's been, the search can't tell "new place" from "been here".

**The fix** is the first line of every traversal you'll ever write:

\`\`\`python
visited = {start}
\`\`\`

And before adding any neighbour, check \`if nb not in visited\`. That's it. One set and one check turn an endless loop into a tidy O(V + E) walk. ✅`,words:[],quiz:{q:"Why does BFS with no visited set never finish on an undirected graph with at least one edge?",options:["Undirected graphs are infinite","The queue is too slow","Every undirected edge lets you go A to B and straight back to A, so vertices keep being re-added"],answer:2,why:"An undirected edge works both ways, so each vertex re-adds the one that found it. Without a record of what's been seen, the queue keeps refilling."}},{emoji:"💎",title:"No cycles? Still trouble: the diamond chain",explain:{what:"Even with no cycles, a traversal without a visited set re-explores shared vertices once per route that reaches them.",how:"In a chain of k diamonds, the number of routes to the last vertex doubles with each diamond, so calls grow like 2 multiplied by itself k times, while vertices grow only like 3k.",why:"It shows the visited set is what guarantees O(V + E): 61 vertices can cost over 4 million calls without it, and exactly 61 with it."},body:`"Fine," you say, "my graph has no cycles, so I don't need a visited set." Not so fast. 🛑

In a **DAG** (arrows, no cycles) the search *does* finish, but a **shared** vertex is handled once **per route** that reaches it. Build a chain of diamonds: S points to a1 and b1, both point to m1; m1 points to a2 and b2, both point to m2; and so on.

\`\`\`text
      a1          a2
    /    \\      /    \\
  S       m1 --      m2 ...
    \\    /      \\    /
      b1          b2
\`\`\`

There are 2 routes to m1, 4 to m2, 8 to m3: doubling each time, so 2 multiplied by itself k times to reach the kth.

\`\`\`python
from collections import defaultdict

def count_visits_without_visited(k):
    adj = defaultdict(list)
    prev = "S"
    for i in range(1, k + 1):
        a, b, m = f"a{i}", f"b{i}", f"m{i}"
        adj[prev] += [a, b]
        adj[a].append(m)
        adj[b].append(m)
        prev = m
    visits = 0
    def go(node):
        nonlocal visits
        visits += 1
        for nb in adj[node]:
            go(nb)
    go("S")
    return visits

print(count_visits_without_visited(3))    # shows: 29
print(count_visits_without_visited(20))   # shows: 4194301
\`\`\`

Line by line:
- **range**(1, k + 1) counts 1, 2, ..., k. Each round builds one diamond.
- \`f"a{i}"\` is an **f-string**: text with a value dropped in, so with i = 1 it makes "a1".
- \`adj[prev] += [a, b]\` adds both a and b to prev's list (\`+=\` means "add to what's there").
- \`go\` is DFS with **no** visited set, counting calls. **nonlocal** lets \`go\` change the \`visits\` counter that belongs to the outer function.

The graph has 3 × k + 1 vertices. With k = 3: **10** vertices, **29** calls. With k = 20: **61** vertices, over **4 million** calls. 🤯 With a visited set it would be exactly 61.

So the visited set isn't just about cycles. It's what makes the O(V + E) bound **true**.`,words:["range","f-string","+=","nonlocal"],quiz:{q:"A chain of 10 diamonds has 31 vertices. Roughly how many routes reach the final vertex m10?",options:["About 1,000 (2 doubled 10 times = 1,024)","10","31"],answer:0,why:"Each diamond doubles the number of routes: 2, 4, 8, ..., up to 2 × 2 × ... (10 twos) = 1,024. Without a visited set, the final vertex is handled about that many times."}},{emoji:"🌲",title:"Why trees get a free pass",explain:{what:"Tree traversals don't need a visited set, because a tree has no cycles and only one path to each node.",how:"Walking down from the root, each node is reached through its single parent, exactly once. Neither looping (needs a cycle) nor repeated work (needs two routes) can happen.",why:"It explains why tree habits break on graphs, and why you should write visited = {start} by reflex whenever the input might not be a tree."},body:`If the visited set is so important, why does code that walks a tree never have one?

Because a tree has **no cycles** and **exactly one path** between any two nodes. Start at the top and walk downwards: each node can be reached in only one way, so you meet it exactly **once**. There's no route back up to cause a loop, and no second route to cause repeats.

\`\`\`text
         root
        /    \\
       L      R          each node has ONE way in
      / \\      \\         so it's reached exactly once
     a   b      c
\`\`\`

Compare the two dangers from the last two cards:

| Danger | Needs | Tree? | General graph? |
|---|---|---|---|
| Infinite loop | a cycle | none | possible |
| Repeated work | two routes to one vertex | impossible | possible |

That's why people who learned trees first **forget** the visited set when they move to graphs: their tree code never needed it, and it worked perfectly. Then they hit a graph with a cycle and the program never ends. 🙃

**Habit to build:** the moment a problem says "graph", "network", "connected", "map" or "grid", write \`visited = {start}\` before anything else. If it turns out to be a tree, the set costs you almost nothing. If it isn't, it saves you.`,words:[],quiz:{q:"Why is forgetting the visited set harmless when walking down a tree from its root?",options:["Trees are always small","A tree has no cycles and exactly one path to each node, so each node is reached exactly once","Python adds a visited set automatically for trees"],answer:1,why:"No cycles means no way to loop back, and one path per node means no repeated arrivals. Graphs can have both, so they need the set."}},{emoji:"🚪",title:"Mark on the way IN, not on the way out",explain:{what:"In BFS, mark a vertex visited when you add it to the queue, not when you take it out.",how:"If marking waits until removal, a second neighbour can find the vertex while it's still waiting unmarked and add it again; marking on entry makes that second check fail.",why:"It keeps every vertex in the queue at most once, so the queue stays O(V) and the work stays O(V + E), even on dense graphs."},body:`In BFS, there are two moments you could mark a vertex visited: when it **enters** the queue, or when it **leaves**. Only one is right.

Suppose BFS marks a vertex only when it's taken **out**. On our graph:

| Step | Take and mark | Unmarked neighbours added | Queue after |
|---|---|---|---|
| 1 | A | B, C | [B, C] |
| 2 | B | D | [C, D] |
| 3 | C | D (not marked yet!) | [D, D] |

**D is now in the queue twice.** 😬 When C looked at D, D was waiting in the queue but hadn't been taken out yet, so it wasn't marked, so C added it again.

On this small graph that's one wasted entry. On a **dense** graph, a vertex can be queued once for **every** neighbour that finds it before its turn comes. The queue grows towards E entries instead of V, and every duplicate gets its neighbours re-checked.

**Mark on entry** and the problem vanishes: the moment B adds D, D is in \`visited\`, so C's check \`if nb not in visited\` fails, and D is queued exactly once.

Think of a nightclub stamping hands at the **door**, not when people leave the dance floor. Stamp at the door and nobody gets let in twice. 🎟️

**Where all this leads.** This toolkit (adjacency list, visited set, queue, stack) is reused everywhere. **Topological sort** (ordering a DAG so every arrow points forward, like a valid order to take your courses) is a BFS starting from vertices with no incoming arrows. Grid puzzles treat each square as a vertex. Same tools, new costumes. 🎭`,words:["topological sort"],quiz:{q:"BFS marks vertices only when they leave the queue. On a dense graph, what goes wrong?",options:["Vertices get skipped entirely","The order becomes depth-first","The same vertex can be added to the queue many times, once per neighbour that finds it early"],answer:2,why:"A waiting but unmarked vertex looks new to every neighbour that checks it, so it piles into the queue repeatedly. Marking on entry blocks those duplicates."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **No visited set.** Tree code never needed one, so it gets forgotten. Result: an infinite loop on cycles and huge repeated work on DAGs. Make \`visited = {start}\` the first line of every traversal.
2. **Marking on dequeue.** It feels natural to mark a vertex "when you visit it", but it lets duplicates into the queue. Mark when it goes **in**.
3. **Using a list as a queue.** \`list.pop(0)\` shifts every remaining item: O(n) per call, making BFS roughly O(V²). Use \`deque.popleft()\`.
4. **Storing only one direction of an undirected edge.** Half the graph becomes unreachable from some starts. "Friends" and "connected" are two-way; "depends on" is one-way. Ask yourself which you have.
5. **Using DFS for "fewest steps".** It can find the long route first and never fix it. Shortest in an unweighted graph means BFS.
6. **Forgetting isolated vertices.** A vertex with **no** edges never appears in an adjacency list built from edges. If the problem says there are n vertices numbered 0 to n − 1, loop over \`range(n)\` to make sure you include them all.
7. **Deep recursion.** Recursive DFS on a 10,000-vertex chain blows past Python's limit of about 1,000 calls. Switch to the explicit stack.

Why do these happen? Mostly habits carried over from lists and trees, where there are no cycles, no shared vertices and no direction to worry about. Graphs have all three. 🧠`,words:[],quiz:{q:"A graph has 6 vertices numbered 0 to 5, and vertex 5 has no edges. You build the adjacency list from the edge list. What's the risk?",options:["Vertex 5 never appears in the dictionary, so a loop over its keys misses it","Vertex 5 appears twice","BFS will loop forever"],answer:0,why:"The dictionary only gets keys for vertices that appear in some edge. Loop over range(6) when the problem needs every vertex, including lonely ones."}},{emoji:"🎤",title:"How graphs show up in interviews",body:`Graphs often **hide**. *"Accounts that share an email address"*, *"words one letter apart"*, *"which cities can reach which"*: all graphs in disguise.

**In the first minute, say what the vertices and edges are and how you'll store them:**
> *"Each person is a vertex and each friendship is an undirected edge. I'll store it as an adjacency list, built in O(V + E); a matrix would be O(V squared) space on a sparse graph."*

**Then choose and justify the traversal:**
> *"The question asks for the fewest moves, so BFS: it reaches each vertex first along a shortest path when all edges cost the same."*

or

> *"I only need to know what's reachable, so DFS is enough."*

**State the cost, and say what V and E mean in this problem:** *"O(V + E) time and O(V) extra space, where V is the number of accounts and E the number of shared emails."*

**Follow-ups to expect:**
- *"What if there's a cycle?"* The visited set.
- *"What if the recursion is too deep?"* Use an explicit stack.
- *"What if edges have weights?"* Dijkstra's algorithm with a heap.
- *"When would you use a matrix?"* A dense graph, or many constant-time edge checks.
- *"Why mark on enqueue?"* So no vertex sits in the queue twice. (*Enqueue* just means "add to the queue".)

**Test on:** a single vertex, a graph in separate pieces, a cycle, and a target you can't reach at all. 💪`,words:["enqueue"],quiz:{q:"An interviewer says: 'Find the minimum number of moves for a knight to reach a square.' What should you say first?",options:[`"I'll use DFS because it's shorter to write."`,'"Each square is a vertex and each knight move an edge; all moves cost one, so BFS finds the fewest moves in O(V + E)."',`"I'll try every possible sequence of moves."`],answer:1,why:"It names the vertices and edges, picks BFS for a fewest-steps question on an unweighted graph, and gives the cost. DFS could find a long route first."}},{emoji:"🏁",title:"Recap: your graph toolkit",body:`Look what you can do now:

- 🔵 A **graph** is **vertices** plus **edges**. Store it as an **adjacency list**: a dictionary of neighbour lists (or sets), built in **O(V + E)**.
- 🔲 An **adjacency matrix** costs **O(V²)** space and O(V) to list a vertex's neighbours. It only wins for **dense** graphs or instant "are u and v connected?" checks.
- 🌊 **BFS** uses a **queue** and explores in rings of distance, so in an **unweighted** graph its first discovery of a vertex is along a **shortest path**.
- 🤿 **DFS** uses a **stack** (or recursion) and can reach a vertex the long way. Use it for reachability, cycles and whole paths.
- ⏱️ Both cost **O(V + E)** time. The difference is the **guarantee**, not the cost.
- ✅ The **visited set** prevents infinite loops on cycles and repeated work on shared vertices. **Trees** skip it because each node has exactly one path to it.
- 🚪 In BFS, **mark on enqueue** and use \`deque.popleft()\`.

Next up: the **✅ Check**. Explain these in your own words, and the coach will tell you what you nailed. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which pairing is right?",options:["BFS: stack, finds shortest paths. DFS: queue.","Both use a queue and both find shortest paths.","BFS: queue, finds shortest paths in unweighted graphs. DFS: stack, may take the long way."],answer:2,why:"The queue's first-in, first-out order gives BFS its ring-by-ring guarantee. DFS's stack dives deep, so it can reach a vertex by a longer route first."}}],glossary:[{term:"graph",meaning:"A collection of things plus the connections between them, like stations and train lines."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A row of items kept in order, written in Python with square brackets."},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"Big-O",meaning:"A way of describing how much more work a job takes as its input grows, written like O(1) or O(V + E)."},{term:"complexity",meaning:"How the work (or storage) a job needs grows with the size of its input, usually given in Big-O."},{term:"O(1)",meaning:"Constant time: the same work however big the input is."},{term:"O(n)",meaning:"Linear time: work that grows in step with the number of items, n."},{term:"vertex",meaning:"One of the things in a graph, like a station. Also called a node."},{term:"vertices",meaning:"The plural of vertex."},{term:"node",meaning:"Another word for a vertex: one point in a graph or tree."},{term:"edge",meaning:"A connection between two vertices, like a train line between two stations."},{term:"undirected",meaning:"Describes an edge that works both ways, like a friendship."},{term:"directed",meaning:"Describes an edge that is a one-way arrow, like 'take course A before course B'."},{term:"neighbour",meaning:"A vertex you can reach by following exactly one edge."},{term:"V",meaning:"The number of vertices in a graph."},{term:"E",meaning:"The number of edges in a graph."},{term:"O(V + E)",meaning:"Work in proportion to the number of vertices plus the number of edges: look at everything a fixed number of times."},{term:"path",meaning:"A sequence of vertices joined by edges, like A, B, D."},{term:"length",meaning:"The number of edges on a path."},{term:"shortest path",meaning:"A path between two vertices with the fewest edges (or, with costs, the smallest total cost)."},{term:"unweighted",meaning:"Describes a graph where every edge counts as one step."},{term:"cycle",meaning:"A path that comes back to where it started, like A, B, D, C, A."},{term:"tree",meaning:"A connected graph with no cycles, so there is exactly one path between any two nodes. Like computer folders."},{term:"connected",meaning:"Describes a graph where you can get from any vertex to any other by following edges."},{term:"DAG",meaning:"Directed acyclic graph: one-way arrows and no cycles. Course prerequisites usually form one."},{term:"dictionary",meaning:'A lookup table where each key points to a value, like {"Ana": 20}.'},{term:"dict",meaning:"Python's short name for a dictionary."},{term:"key",meaning:"The thing you look up in a dictionary, like a name in a phone book."},{term:"value",meaning:"What a dictionary key points to, like the phone number next to a name."},{term:"set",meaning:'A collection of items with no repeats that can quickly tell you whether it contains something, like {"A", "C"}.'},{term:"in",meaning:`Python word asking 'is this inside?': "C" in visited gives True or False.`},{term:"True",meaning:"Python's word for yes."},{term:"False",meaning:"Python's word for no."},{term:"hashing",meaning:"Turning an item into a number that says exactly which storage slot to look in, so lookups skip searching."},{term:"adjacency list",meaning:"A way to store a graph: each vertex with a list (or set) of its neighbours. In Python, a dictionary."},{term:"collections",meaning:"A Python module of extra ways to hold data, including defaultdict and deque."},{term:"module",meaning:"A bundle of ready-made Python tools that you switch on with import."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"defaultdict",meaning:"A dictionary that creates a starting value (such as an empty list) the first time you use a missing key."},{term:"loop",meaning:"Code that repeats the same instructions over and over, usually once for each item."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for each item."},{term:"tuple",meaning:'A small, fixed group of values in round brackets, like ("A", "B").'},{term:"append",meaning:"Add an item to the end of a list (or the back of a deque)."},{term:"return",meaning:"Inside a function, hands the answer back to whoever used it, and stops the function."},{term:"adjacency matrix",meaning:"A way to store a graph as a V-by-V grid where the cell at row u, column v is 1 if there is an edge from u to v."},{term:"O(V²)",meaning:"Work or storage of about V times V: double the vertices and it grows four times."},{term:"sparse",meaning:"Describes a graph with few edges compared with the most it could have."},{term:"dense",meaning:"Describes a graph where nearly every pair of vertices is connected."},{term:"terabyte",meaning:"A huge amount of storage: about a million million single storage units (bytes)."},{term:"queue",meaning:"A first-in, first-out line: items join at the back and leave from the front, like a shop queue."},{term:"deque",meaning:"Python's double-ended queue (said 'deck'): adding at the back and removing from the front are both O(1)."},{term:"popleft",meaning:"The deque tool that removes and returns the item at the front."},{term:"stack",meaning:"A last-in, first-out pile: you add and remove at the top, like a pile of plates."},{term:"pop",meaning:"The list tool that removes and returns the last item (the top of a stack)."},{term:"shift",meaning:"Move every remaining item one place along to close a gap. Costs one move per item."},{term:"breadth-first search",meaning:"A way to explore a graph ring by ring, nearest vertices first, using a queue."},{term:"BFS",meaning:"Short for breadth-first search."},{term:"visited set",meaning:"A set of the vertices already discovered, checked before adding any vertex so none is handled twice."},{term:"distance",meaning:"Here: the number of edges on the shortest path from the start vertex."},{term:"while loop",meaning:"A loop that repeats its indented lines as long as a condition is true."},{term:"variable",meaning:"A name that holds a value, like node."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a condition is true."},{term:"not in",meaning:"Python words asking 'is this NOT inside?', the opposite of in."},{term:"weighted",meaning:"Describes edges that carry costs, like roads with different lengths."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"Dijkstra's algorithm",meaning:"A method for finding the cheapest routes when edges have different costs: BFS with the queue replaced by a priority queue."},{term:"priority queue",meaning:"A to-do list that always hands over the item with the smallest (or most important) value next."},{term:"heap",meaning:"A structure that always keeps its smallest item ready at the front; the usual way to build a priority queue."},{term:"depth-first search",meaning:"A way to explore a graph by diving down one route as far as possible before backing up, using a stack or recursion."},{term:"DFS",meaning:"Short for depth-first search."},{term:"iterative",meaning:"Done with a repeating loop, rather than by a function calling itself."},{term:"recursion",meaning:"A function calling itself on a smaller piece of the problem."},{term:"recursive",meaning:"Using recursion: a recursive function is one that calls itself."},{term:"call stack",meaning:"The computer's stack of function calls that have started but not finished; the newest finishes first."},{term:"RecursionError",meaning:"The error Python raises when functions call each other too deeply, by default about 1,000 calls."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(1, 4) gives 1, 2, 3."},{term:"f-string",meaning:'Text with values dropped in, written with an f before the quotes: f"a{i}" with i = 1 gives "a1".'},{term:"+=",meaning:"Shorthand for 'add this to what is already there'."},{term:"nonlocal",meaning:"A Python word letting an inner function change a name that belongs to the function around it."},{term:"topological sort",meaning:"Putting the vertices of a DAG in an order where every arrow points forward, like a valid course order."},{term:"enqueue",meaning:"Add an item to the back of a queue."}]};export{e as default};
