const e={id:"graphs-grids-and-components",unitId:"graphs",order:2,title:"Grids as graphs, connected components and multi-source BFS",summary:"Many interview graph questions are really grids: a map of land and water, a maze, a box of oranges. This lesson shows how to treat every cell as a vertex and generate its neighbours on the fly with a list of directions, how to count connected components (number of islands) with DFS or BFS, and how one multi-source BFS finds every cell's distance to the nearest source. It traces each algorithm by hand and covers the in-place versus visited-set trade-off and Python's recursion limit.",keyPoints:["A grid is a graph: each cell (r, c) is a vertex, and its neighbours are the 4 (or 8) adjacent cells. You never build an adjacency list; a DIRS list of offsets plus a bounds check and a cell-type check generate neighbours on the fly.","V = rows * cols and each cell has at most 4 neighbours, so E is about 4V and O(V + E) is just O(rows * cols).","Number of islands: scan every cell; each unvisited land cell starts a new island, and a flood (DFS or BFS) marks its whole component. The answer is the number of floods you started.","Mark visited either in place (change '1' to '0': no extra memory, but it changes the input) or in a set of (r, c) pairs (input preserved, O(rows * cols) extra memory). Say which and why.","Recursive DFS can go as deep as the number of land cells in one island; on a 1000 by 1000 grid that blows Python's limit of about 1,000 calls. Use an explicit stack or BFS.","Multi-source BFS: put every source in the queue at distance 0 and run one BFS. It behaves like a BFS from one imaginary super-source, so the first time a cell is reached is its distance to the nearest source.","One multi-source BFS costs O(rows * cols); a separate BFS per source costs O(sources * rows * cols). Rotting oranges and walls-and-gates are the classic examples."],body:"",resources:[{title:"NeetCode: Number of Islands",url:"https://neetcode.io/problems/count-number-of-islands",type:"practice",free:!0},{title:"Tech Interview Handbook: Graph cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/graph/",type:"article",free:!0},{title:"GeeksforGeeks: Breadth first search",url:"https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/",type:"article",free:!0},{title:"NeetCode roadmap: Graphs",url:"https://neetcode.io/roadmap",type:"practice",free:!0}],video:{youtubeId:"pV2kpPD66nE",title:"NUMBER OF ISLANDS - Leetcode 200 - Python",channel:"NeetCode"},check:[{q:"Explain how you treat a 2D grid as a graph without ever building an adjacency list. What replaces the neighbour list, and what are V and E?",rubric:["Each cell (r, c) is a node, and its neighbours are the four (or eight) adjacent cells, generated on the fly from a DIRS list of offsets.","A bounds check and a cell-type check replace the neighbour lookup, so there is no stored adjacency structure.","V is rows x cols and E is about 4V, so O(V + E) is the same as O(rows x cols).","Using a direction list instead of copy-pasted if statements avoids bugs and reads cleanly in an interview."]},{q:"Why does seeding the BFS queue with every source cell at once give correct nearest-source distances, and how would the result differ if you ran a separate BFS from each source?",rubric:["Multi-source BFS behaves like a BFS from one virtual super-source connected to every real source, so it expands in distance order from the nearest source.","The first time a cell is dequeued is therefore its shortest distance to any source, with no extra comparison needed.","Running a BFS per source and taking the minimum is correct but costs O(sources x cells) instead of O(cells).","Rotting oranges and walls-and-gates are the standard examples; the queue starts with all rotten or all gate cells at distance 0."]},{q:"Compare marking visited cells in place with keeping a set of (r, c) coordinates. What would make you choose one over the other, and when does recursive DFS become risky on a grid?",rubric:["In-place marking is O(1) extra space and fast, but it mutates the input, which may not be allowed or may be needed later.","A visited set preserves the input at the cost of O(rows x cols) extra space; say which trade-off you are making.","Recursive DFS depth can equal the number of land cells in one component; a 1000 x 1000 grid can exceed Python's recursion limit of about 1,000.","Iterative DFS with an explicit stack or BFS with a deque avoids the recursion-depth problem entirely."]}],bites:[{emoji:"🏝️",title:"How many islands?",body:`Picture an aerial photo of a coastline, chopped into a chessboard of squares. Each square is either **land** or **water**. Someone asks: *"How many separate islands are there?"*

Your eyes do it instantly. 👀 A computer sees only a table of 1s and 0s. It needs a rule, something like:

1. Scan the squares, row by row.
2. When you find land you haven't counted yet, add one to the count...
3. ...then **paint the whole island** it belongs to, so none of its squares gets counted again.
4. Keep scanning.

That "paint the whole island" step is secretly a **graph** exploration (a graph is a set of things plus the connections between them), even though nobody handed you a graph. 🤯

Most graph questions in early-career job interviews look exactly like this. The input is a **grid**: a maze, a map, a box of oranges, a building plan with doors. The trick is to see that the grid already *is* a graph: each square is a point, and squares that touch are connected.

**By the end you'll be able to:**
- treat any grid as a graph without building one,
- count islands (and any other separate regions),
- choose between two ways of remembering where you've been,
- explain why one popular way of writing this crashes on big grids,
- find every square's distance to its **nearest** starting point in a single sweep.

Every term gets explained as it appears. Let's set sail! ⛵`,words:["graph","grid"],quiz:{q:"Why must the program 'paint' the whole island after counting it?",options:["So the island's other squares aren't counted as new islands later in the scan","To make the picture prettier","Because water must be painted too"],answer:0,why:"The scan visits every square. Without marking the island's squares, each one would look like fresh, uncounted land and start a new count."}},{emoji:"📏",title:"Code, lists and counting work",explain:{what:"A list is a numbered row of items; Big-O is a label for how a job's work grows as its input grows.",how:"Count the steps a job takes for an input of a given size and keep only the overall shape: O(1) means fixed work; work in step with the number of squares is written O(R × C).",why:"Seconds depend on the machine, but growth doesn't. Big-O lets you predict whether your island counter copes with a million-square map, and interviewers ask for it every time."},body:`**Code** is instructions for a computer, written in a **programming language** (words and rules a computer understands). We use **Python**, which reads almost like English.

A **list** is a row of items in order, in square brackets. Each item's position is its **index**, counting from 0:

\`\`\`python
row = ["1", "0", "1"]
print(row[2])   # shows: 1
\`\`\`

\`print\` shows something on screen. Text after \`#\` is a **comment**: a note the computer ignores. The quote marks around "1" make it a **string**: a piece of text. Here "1" means land and "0" water; they're labels, not numbers to do maths with.

To compare ideas we ask: **as the input grows, how much more work is there?** The answer is written in **Big-O** (said "big oh"), and a job's Big-O is its **complexity**.

- **O(1)**: the same work whatever the size, like reading \`row[2]\`.
- Work that grows in step with the number of squares is written in terms of the grid's size, like **O(R × C)**, which you'll meet shortly.

| Squares | 1 step each | Time (very roughly) |
|---|---|---|
| 1,000 | 1,000 | instant |
| 1 million | 1 million | a blink |
| 1 billion | 1 billion | minutes, and probably won't fit in memory |

The goal in this lesson: touch each square only a handful of times. Then even a million-square map is instant. ⚡`,words:["code","programming language","Python","list","index","print","comment","string","Big-O","complexity","O(1)"],quiz:{q:'In `row = ["1", "0", "1"]`, what is `row[1]`?',options:['"1"','"0"',"An error"],answer:1,why:'Indexes start at 0: row[0] is "1", row[1] is "0", row[2] is "1".'}},{emoji:"🗺️",title:"A grid is a list of lists",explain:{what:"A grid is a list of lists: one inner list per row. grid[r][c] is the cell in row r (from the top) and column c (from the left).",how:"First index picks the row, second picks the position within it. len(grid) counts rows; len(grid[0]) counts columns.",why:"Every grid problem starts by reading cells by (r, c) and knowing R and C, because the grid's size, R × C, sets the cost of everything you'll do to it."},body:`A **grid** in Python is a **list of lists**: a list whose items are themselves lists, one per row.

\`\`\`python
grid = [["1", "1", "0", "0"],
        ["1", "1", "0", "1"],
        ["0", "0", "0", "1"]]
print(grid[1][3])            # shows: 1
print(len(grid), len(grid[0]))   # shows: 3 4
\`\`\`

To find a square, give two numbers:
- **r**, the **row**, counted from the **top**, starting at 0;
- **c**, the **column**, counted from the **left**, starting at 0.

\`grid[r][c]\` means "go to row r, then to position c in that row". So \`grid[1][3]\` is row 1 (the middle row), column 3 (the last one): a "1".

**len** tells you how many items a list holds. \`len(grid)\` is the number of rows (3). \`len(grid[0])\` is the length of the first row, which is the number of columns (4).

\`\`\`text
        c=0  c=1  c=2  c=3
r=0      1    1    0    0
r=1      1    1    0    1
r=2      0    0    0    1
\`\`\`

We write **R** for the number of rows and **C** for the number of columns, so the grid has R × C squares. We'll call each square a **cell**, and write its position as a pair **(r, c)**, like (1, 3).

Squint at the picture: you can see two islands, a 2-by-2 block at the top left and a 2-cell strip on the right. By the end of the lesson your code will see them too. 🏝️🏝️`,words:["list of lists","row","column","len","R","C","cell"],quiz:{q:"In the example grid, what is `grid[2][0]`?",options:['"1"',"There's no row 2",'"0"'],answer:2,why:'Row 2 is the bottom row, ["0", "0", "0", "1"], and column 0 is its first item: "0" (water).'}},{emoji:"🔵",title:"Graph refresher: dots, lines, neighbours",explain:{what:"A grid is a graph where each cell is a vertex and each pair of touching cells is joined by an edge.",how:"With 4-directional movement, cell (r, c) connects to (r - 1, c), (r + 1, c), (r, c - 1) and (r, c + 1); 8-directional adds the diagonals. An island is a connected component of land cells.",why:"Seeing the grid as a graph lets you reuse the whole graph toolkit: exploring costs O(V + E), and counting islands becomes counting connected components."},body:`A **graph** has two ingredients:
- **Vertices** (singular **vertex**), also called **nodes**: the things, like stations.
- **Edges**: the connections between them, like train lines.

A **neighbour** of a vertex is one reachable along **one** edge. We write **V** for the number of vertices and **E** for the number of edges.

In a normal graph question you store an **adjacency list**: a **dictionary** (Python's lookup table, which pairs each key with a value) mapping each vertex to the list of its neighbours, like \`{"A": ["B", "C"]}\`.

**Now the grid.** Each **cell is a vertex**. Two cells are joined by an edge if they **touch**: directly up, down, left or right. That's **4-directional**. Some problems also count the four diagonals, making it **8-directional**.

\`\`\`text
        (r-1, c)
           |
(r, c-1) -(r, c)- (r, c+1)
           |
        (r+1, c)
\`\`\`

A cell in the middle has 4 neighbours; a cell on the border has 3; a corner cell has only 2.

A **connected component** is a group of vertices where you can walk from any one to any other along edges, and nothing outside the group connects to it. **An island is just a connected component of land cells.** Water cells break the connections.

So *"how many islands?"* means *"how many connected components of land?"* Same question, graph words. 🔄

Exploring a graph costs **O(V + E)**: look at each vertex once and each edge a fixed number of times. Hold on to that; we'll translate it into grid terms soon.`,words:["vertex","vertices","node","edge","neighbour","V","E","adjacency list","dictionary","4-directional","8-directional","connected component","O(V + E)"],quiz:{q:"With 4-directional movement, how many neighbours does a corner cell have?",options:["2","4","3"],answer:0,why:"A corner cell is missing two of its four directions (for the top-left: up and left fall off the grid), leaving just 2."}},{emoji:"🎨",title:"Traversal refresher: flood the region",explain:{what:"A traversal (on grids, a flood fill) visits every cell reachable from a start cell, using a to-do pile and a visited set.",how:"Take an item from the pile, and add each unvisited neighbour, marking it as you add it. A stack (last in, first out) gives DFS; a queue (first in, first out) gives BFS.",why:"This one loop is the engine for counting islands, measuring regions and finding distances. The visited set keeps it finite and O(V + E)."},body:`A **traversal** visits everything reachable from a start vertex. On grids it's called a **flood fill**: like spilling paint on one square and watching it spread to every touching square of the same kind. 🎨

The recipe, for any graph:
1. Put the start in a to-do pile and mark it visited.
2. Repeatedly take one item out of the pile.
3. Look at its neighbours. Add every neighbour **not yet visited** to the pile, **marking it as you add it**.
4. Stop when the pile is empty.

Which pile you use decides the style:

- A **stack** is last in, first out, like a pile of plates: you add and take from the top. In Python a plain list does this: \`append\` adds to the top, \`pop\` takes the top. Using a stack gives **DFS** (**depth-first search**): it dives deep down one route before backing up.
- A **queue** is first in, first out, like a queue at a shop. In Python use a **deque** (said "deck") with \`append\` (add at the back) and **popleft** (take from the front). Using a queue gives **BFS** (**breadth-first search**): it spreads in rings, everything 1 step away, then 2 steps, and so on.

The **visited set** is a **set** (a Python collection with no repeats that can answer "is this inside?" almost instantly) of everything already discovered. It's what stops you going round in circles: on a grid, A's neighbour B has A as *its* neighbour, so without it you'd bounce between them forever. 🔁

Both styles touch each vertex once and each edge a fixed number of times: **O(V + E)**. For counting islands, either works. For "fewest steps", only BFS.`,words:["traversal","flood fill","stack","pop","DFS","depth-first search","queue","deque","popleft","BFS","breadth-first search","visited set","set"],quiz:{q:"You need the FEWEST steps from one cell to another. Which pile should the traversal use?",options:["A stack (DFS)","A queue (BFS)","Either, they give the same distances"],answer:1,why:"BFS's queue spreads out in rings of distance, so the first time it reaches a cell is along a shortest route. DFS can wander the long way first."}},{emoji:"🧭",title:"Neighbours on the fly: the DIRS trick",explain:{what:"DIRS is a list of (row change, column change) offsets used to calculate a cell's neighbours instead of storing them.",how:"For each offset, add it to (r, c) to get a candidate cell, then keep it only if the bounds check says it's inside the grid.",why:"It replaces the adjacency list entirely, uses one bounds check instead of four, and switches to 8-directional by adding four entries."},body:`Here's the big idea: for a grid you **don't need an adjacency list**, because you can **calculate** neighbours. The neighbours of (r, c) are (r + 1, c), (r - 1, c), (r, c + 1) and (r, c - 1), as long as they're inside the grid.

Write the four moves once, as a list called **DIRS** ("directions"), and loop over it:

\`\`\`python
DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]

def neighbours(grid, r, c):
    rows, cols = len(grid), len(grid[0])
    result = []
    for dr, dc in DIRS:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols:
            result.append((nr, nc))
    return result

print(neighbours([[0, 0, 0], [0, 0, 0]], 0, 0))   # shows: [(1, 0), (0, 1)]
\`\`\`

Line by line:
- \`DIRS\` holds four **offsets**: (row change, column change) pairs for down, up, right, left. Each pair is a **tuple**, a small fixed group of values in round brackets.
- \`def neighbours(...)\` creates a **function** (a named, reusable recipe). \`def\` starts it.
- \`for dr, dc in DIRS:\` is a **for loop**: it runs once per direction, unpacking the pair into \`dr\` and \`dc\`.
- \`nr, nc = r + dr, c + dc\` is the candidate neighbour.
- \`0 <= nr < rows and 0 <= nc < cols\` is the **bounds check**: "is the row between 0 and rows − 1, **and** the column between 0 and cols − 1?" (\`and\` needs both parts true.) It throws away cells that would fall off the grid.
- **append** adds a surviving cell to the result; **return** hands the list back.

For the top-left corner (0, 0), "up" gives row −1 and "left" gives column −1. Both fail the bounds check, so only down and right survive, exactly as printed. ✅

Want 8-directional? Add \`(1, 1), (1, -1), (-1, 1), (-1, -1)\` to DIRS. Nothing else changes. 🎉`,words:["DIRS","offset","tuple","function","def","loop","for loop","bounds check","and","append","return"],quiz:{q:"Using neighbours() on a 3-by-3 grid, how many neighbours does the centre cell (1, 1) have?",options:["2","8","4"],answer:2,why:"All four candidates, (2, 1), (0, 1), (1, 2) and (1, 0), are inside the grid, so all pass the bounds check. 8 would need the diagonals added to DIRS."}},{emoji:"🧮",title:"Why DIRS wins, and what V and E are",explain:{what:"For a grid, V is R × C cells and E is about 4V, so O(V + E) becomes O(R × C).",how:"Each cell is one vertex; each has at most 4 neighbours, so edges are at most about 4 per cell. Adding them gives about 5 × R × C steps, which is O(R × C).",why:"It connects grid costs to graph costs in one sentence, and the DIRS loop plus bounds and cell-type checks keep the code short and bug-resistant."},body:`**Why not just write four \`if\` blocks?** You could: one for up, one for down, one for left, one for right. Interviewers watch for this, because four near-identical blocks are where typos hide: a \`c - 1\` where you meant \`c + 1\`, or one block missing its bounds check. The DIRS loop is shorter, and there's only **one** bounds check to get right. A **bug** (a mistake that makes code misbehave) in one place is easier to spot than in four.

**The cell-type check.** The bounds check asks "is it on the map?". The **cell-type check** asks "is it the kind of cell I'm allowed to step on?": land, not water; open floor, not a wall. Together these two checks completely replace the adjacency list's job. No stored neighbours at all. ✨

**Counting V and E.** A grid with R rows and C columns has:
- **V = R × C** cells.
- Each cell has at most 4 neighbours, so there are at most 4V neighbour checks. E is about 4V (or 2V if you count each two-way edge once; Big-O ignores fixed multipliers anyway).

So **O(V + E) = O(V + 4V) = O(R × C)**: work in proportion to the number of cells.

| Grid | Cells | Steps (about 5 per cell) |
|---|---|---|
| 30 × 33 | about 1,000 | 5,000: instant |
| 1000 × 1000 | 1 million | 5 million: well under a second |
| a billion cells | 1 billion | wouldn't even fit in memory as Python lists |

So when you say *"this is O(R × C)"*, you're really saying *"O(V + E), and for a grid those are the same thing"*.`,words:["bug","cell-type check","O(R × C)"],quiz:{q:"A grid has 200 rows and 50 columns. What is V, and roughly how big is E (4-directional)?",options:["V = 10,000, E about 40,000","V = 250, E about 1,000","V = 10,000, E about 10,000 × 10,000"],answer:0,why:"V = R × C = 200 × 50 = 10,000 cells. Each has at most 4 neighbours, so E is about 4 × 10,000 = 40,000 (or half that counting each edge once)."}},{emoji:"🏝️",title:"Counting islands: the plan",explain:{what:"Counting islands means scanning all cells and starting a flood at each unvisited land cell; the number of floods is the number of islands.",how:"The first unvisited land cell of an island triggers a count and a flood; the flood marks the whole island, so later cells of it are skipped.",why:"Each island is counted exactly once, and the same pattern counts any kind of separate region (connected components) in O(R × C)."},body:`**The plan, in plain words:**

1. Scan every cell, top-left to bottom-right, like reading a page.
2. When you find **land that hasn't been visited**, it must belong to an island you **haven't counted yet**. (If it were part of an earlier island, that island's flood would already have marked it.)
3. Add one to the count.
4. **Flood** that whole island, marking every cell in it as visited.
5. Keep scanning. Cells from flooded islands get skipped.

**The answer is the number of floods you started.** 🌊

Why does this give exactly one count per island?
- **At least one:** every island has a first cell in reading order. When the scan reaches it, nothing has flooded it yet (no earlier flood could reach it, since floods stay within their own island). So a count happens.
- **At most one:** that flood marks every cell of the island, because a flood reaches everything connected. So no other cell of the island can trigger a second count.

This works for any "count the separate regions" problem: count rooms in a floor plan, count groups of friends, count blobs of the same colour in an image. 🖼️

In graph words: you're counting **connected components**, and each flood is one traversal. The flood can be DFS (stack) or BFS (queue); both mark the same cells, just in a different order. We'll use a stack.`,words:[],quiz:{q:"During the scan you reach a land cell that is already in the visited set. What should happen?",options:["Start a new flood and add one to the count","Skip it: an earlier flood already counted its island","Remove it from the visited set"],answer:1,why:"Being visited means some earlier flood reached it, so its whole island has already been counted. Counting it again would double-count."}},{emoji:"🧑‍💻",title:"Counting islands in code",explain:{what:"A num_islands function: two nested loops scan every cell, and each unseen land cell starts a stack-based flood that marks its island.",how:"If a cell is land and not in seen, add one to count, push it, and loop: pop a cell and push its land, unseen neighbours, marking each as it's pushed.",why:"Every line maps to the plan (scan, count, flood), and marking on push guarantees each cell enters the stack at most once, keeping the cost O(R × C)."},body:`\`\`\`python
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in seen:
                count += 1
                stack = [(r, c)]
                seen.add((r, c))
                while stack:
                    cr, cc = stack.pop()
                    for nr, nc in neighbours(grid, cr, cc):
                        if grid[nr][nc] == "1" and (nr, nc) not in seen:
                            seen.add((nr, nc))
                            stack.append((nr, nc))
    return count

grid = [["1", "1", "0", "0"],
        ["1", "1", "0", "1"],
        ["0", "0", "0", "1"]]
print(num_islands(grid))   # shows: 2
\`\`\`

(It uses the \`neighbours\` function from the DIRS card.)

Line by line:
- \`seen = set()\` is the visited set, holding (r, c) pairs. \`count = 0\` starts the island count.
- \`for r in range(rows):\` loops over rows; **range**(rows) gives 0, 1, ..., rows − 1. The inner loop does the same for columns. A loop inside a loop is called **nested**: together they visit every cell.
- \`if grid[r][c] == "1" and (r, c) not in seen:\` (\`if\` runs its lines only when the condition is true; \`==\` asks "is it equal?"; \`not in\` asks "is it missing from?") finds land no earlier flood reached.
- \`count += 1\` adds one (\`+=\` means "add to what's there").
- The flood: put the cell on the stack and mark it. \`while stack:\` is a **while loop**: it repeats while the stack isn't empty.
- Pop a cell, look at its neighbours, and push each one that is **land** (the cell-type check) and **unseen**, marking it as it goes in.

Cells are added to \`seen\` when **pushed**, not when popped, so no cell can ever be on the stack twice. 🛡️`,words:["range","nested","if","==","not in","+=","while loop"],quiz:{q:"Why is a cell added to `seen` when it is pushed, rather than when it is popped?",options:["It's faster to type","Because popped cells are water","So another neighbour can't push the same cell again while it's waiting on the stack"],answer:2,why:"If marking waited until popping, a cell sitting on the stack would still look unseen to its other neighbours, and they'd push it again."}},{emoji:"🔍",title:"Trace it: the first island",explain:{what:"A step-by-step trace of the first flood in num_islands, from cell (0, 0).",how:"Each step pops the top cell and checks its four neighbours in DIRS order: off-grid cells fail the bounds check, water fails the cell-type check, seen cells are skipped, and new land is marked and pushed.",why:"Seeing each check fire once makes the code's logic concrete, and shows why marking on push prevents a cell being stacked twice."},body:`\`\`\`text
        c=0  c=1  c=2  c=3
r=0      1    1    0    0
r=1      1    1    0    1
r=2      0    0    0    1
\`\`\`

The scan starts at (0, 0): land, unseen. **Count becomes 1** and the flood starts. DIRS order is down, up, right, left.

| Step | Pop | Neighbours (in DIRS order) | Pushed | Stack after (top on right) | Seen after |
|---|---|---|---|---|---|
| 0 | | | (0,0) | [(0,0)] | {(0,0)} |
| 1 | (0,0) | down (1,0) land; up off grid; right (0,1) land; left off grid | (1,0), (0,1) | [(1,0), (0,1)] | + (1,0), (0,1) |
| 2 | (0,1) | down (1,1) land; up off; right (0,2) water; left (0,0) seen | (1,1) | [(1,0), (1,1)] | + (1,1) |
| 3 | (1,1) | down (2,1) water; up (0,1) seen; right (1,2) water; left (1,0) seen | none | [(1,0)] | same |
| 4 | (1,0) | down (2,0) water; up (0,0) seen; right (1,1) seen; left off | none | [] | same |

The stack is empty: the first island is {(0,0), (0,1), (1,0), (1,1)}, all marked. 🏝️

Things to notice:
- **"off grid"** is the bounds check at work: from row 0, "up" would be row −1.
- **Step 3:** (1,1) sees (1,0) as a neighbour. (1,0) is still waiting on the stack, but it was marked **when pushed** in step 1, so it isn't pushed again. That's the mark-on-push rule paying off.
- **Stack order:** (0,1) was pushed after (1,0), so it was popped first (last in, first out). The flood went right before it went down. Different order, same island.`,words:[],quiz:{q:"At step 2 the popped cell is (0,1). Why isn't (0,2) pushed?",options:["It's water, so it fails the cell-type check","It's off the grid","It was already seen"],answer:0,why:'(0,2) is inside the grid (column 2 of 4), but grid[0][2] is "0", water. The flood only spreads to land.'}},{emoji:"🔍",title:"Trace it: the second island, and the cost",explain:{what:"The trace of the second flood, and the total cost of num_islands: O(R × C) time and O(R × C) extra memory.",how:"The scan skips seen cells and water, finds (1,3), and floods it with (2,3). Overall, each cell is scanned once and pushed and popped at most once, with 4 neighbour checks per pop.",why:"Counting the steps on the example shows where O(R × C) comes from, and the same skeleton answers variations like 'size of the biggest island'."},body:`The scan carries on from (0,1). Cells (0,1), (1,0) and (1,1) are in \`seen\`, so they're skipped. Water cells are skipped. At **(1,3)** it finds unseen land: **count becomes 2**.

| Step | Pop | Neighbours | Pushed | Stack after |
|---|---|---|---|---|
| 0 | | | (1,3) | [(1,3)] |
| 1 | (1,3) | down (2,3) land; up (0,3) water; right off; left (1,2) water | (2,3) | [(2,3)] |
| 2 | (2,3) | down off; up (1,3) seen; right off; left (2,2) water | none | [] |

The rest of the scan finds nothing new: (2,3) is already seen when the scan reaches it. **Answer: 2.** ✅

**Cost, counted:**
- The scan looks at each of the R × C cells once.
- Each cell is pushed and popped at most once (mark on push), and each pop does 4 neighbour checks, each a fixed amount of work.

Total: about R × C (scan) + 4 × R × C (neighbour checks) = **O(R × C)**.

On our 3 × 4 grid that's 12 scan steps plus 6 pops × 4 checks = 24 checks: 36 small steps.

Extra memory: the \`seen\` set can hold every land cell, and the stack can, in the worst case, hold a large share of them too. Both are at most **O(R × C)**.

What if the question asked for the **size of the biggest island** instead? Same code: keep a \`size\` counter inside each flood (start at 1, add 1 per push), and remember the largest. Here: 4. The cost doesn't change. 📐`,words:[],quiz:{q:"A 1000 × 1000 grid is entirely land. How many floods does num_islands start?",options:["1,000","1","1 million"],answer:1,why:"All the land is connected, so the first flood marks every cell. Every later land cell is already seen, so no other flood starts: one island."}},{emoji:"🖌️",title:"Visited set, or paint the map?",explain:{what:"Two ways to remember visited cells: a separate set of (r, c) pairs, or overwriting land with water in the grid itself (in place).",how:'In place, each land cell is changed to "0" when pushed, so the land check doubles as the visited check and no set is needed.',why:"In-place saves O(R × C) memory but destroys the input; the set keeps the input intact. Asking which is allowed, and naming the trade-off, is what interviewers listen for."},body:`Instead of a \`seen\` set, you can **change the grid itself**: overwrite each land cell with "0" (water) the moment you push it. "Sink the island as you go." 🌊 Then "is it land?" and "have I seen it?" become the **same** check.

\`\`\`python
def num_islands_in_place(grid):
    rows, cols = len(grid), len(grid[0])
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                grid[r][c] = "0"
                stack = [(r, c)]
                while stack:
                    cr, cc = stack.pop()
                    for nr, nc in neighbours(grid, cr, cc):
                        if grid[nr][nc] == "1":
                            grid[nr][nc] = "0"
                            stack.append((nr, nc))
    return count

print(num_islands_in_place([row[:] for row in grid]))   # shows: 2
\`\`\`

The only changes: \`seen\` is gone, and each \`seen.add(...)\` became \`grid[...] = "0"\`. Changing the original data directly like this is called working **in place**.

The call passes a **copy**: \`row[:]\` is a **slice** (a piece of a list by position) covering the whole row, so it copies it, and the **list comprehension** \`[... for row in grid]\` (a one-line way to build a list) copies every row. That way our original \`grid\` survives.

| | Visited set | In-place marking |
|---|---|---|
| Extra **memory** | O(R × C) for the set | O(1) apart from the stack |
| Input afterwards | unchanged | destroyed: all land becomes water |
| Choose when | the input must be kept, is read-only, or is needed later | you're allowed to change it and memory matters |

(**Memory** is the computer's working storage; O(1) extra means "no extra that grows with the grid".)

In an interview, **ask**: *"May I modify the grid?"* Then say the trade-off out loud, whichever you pick. Silently destroying someone's map is rude. 😅`,words:["in place","copy","slice","list comprehension","memory"],quiz:{q:"The interviewer says the grid is shared with other code that needs it afterwards. Which approach do you choose?",options:["In-place marking, to save memory","Either; it makes no difference","A visited set, so the grid stays unchanged"],answer:2,why:"In-place marking turns all the land into water, which would break the other code. A visited set costs O(R × C) memory but leaves the input untouched."}},{emoji:"💥",title:"When recursive flooding crashes",explain:{what:"A recursive flood calls itself for each neighbour; on a big island its depth can exceed Python's limit of about 1,000 calls.",how:"Each unfinished call waits on the call stack, and the chain of calls can be as long as the number of land cells in one island, up to a million on a 1000 × 1000 grid.",why:"Small tests pass and big inputs crash with RecursionError. An explicit stack or a BFS deque stores pending cells in an ordinary list, which has no such limit."},body:`The flood is often written with **recursion** (a function calling itself), because it's so short:

\`\`\`python
def sink(grid, r, c):
    if not (0 <= r < len(grid) and 0 <= c < len(grid[0])) or grid[r][c] != "1":
        return
    grid[r][c] = "0"
    for dr, dc in DIRS:
        sink(grid, r + dr, c + dc)
\`\`\`

Line by line: if the cell is off the grid (\`not (...)\` flips the bounds check) **or** isn't land (\`!=\` means "is not equal"), stop. Otherwise sink it and call \`sink\` again in all four directions. (\`or\` is true if either part is true.)

**The danger is depth.** Every call that hasn't finished waits on the **call stack**: the computer's own stack of unfinished calls. Picture a 1000 × 1000 grid that's entirely land. The recursion can wind through cell after cell before any call returns, so the depth can reach the number of land cells in one island: up to a **million** waiting calls. 😱

Python refuses to go deeper than about **1,000** nested calls. Past that it stops with a **RecursionError**. Raising the limit (with \`sys.setrecursionlimit\`) is risky: it can crash Python itself instead of giving a tidy error.

| Island size | Recursive depth (worst case) | Result |
|---|---|---|
| 100 cells | up to 100 | fine |
| 1,000 cells | up to 1,000 | right at the limit |
| 1 million cells | up to 1 million | 💥 RecursionError |

**The fix:** use the **iterative** version (an explicit stack in a loop, like our \`num_islands\`) or BFS with a deque. Their pending cells live in an ordinary Python list or deque, which can hold millions of items with no limit.

It passes every small test and crashes on the big one, which is why interviewers ask. Saying *"I'll use an explicit stack because recursion could go a million deep"* shows you know **why**.`,words:["recursion","recursive","or","call stack","RecursionError","iterative"],quiz:{q:"Recursive sink() runs on a 2000 × 2000 grid that is all land. What's the likely outcome?",options:["RecursionError, because the call depth can reach millions, far beyond about 1,000","It works but slowly","It counts 4 million islands"],answer:0,why:"One giant island means the recursion can go as deep as millions of calls. Python stops around 1,000. The iterative stack version handles it fine."}},{emoji:"🍊",title:"Many starting points: the problem",explain:{what:"Multi-source BFS finds every cell's distance to its nearest source by starting one BFS from all sources at once.",how:"Put every source cell in the queue at distance 0 before the loop starts, then run an ordinary BFS.",why:"It costs one BFS, O(R × C), instead of one BFS per source, O(k × R × C): a thousand times less work with 1,000 sources."},body:`A different kind of question: 🍊 *"A box of oranges. Every minute, each rotten orange rots the fresh oranges touching it. How many minutes until all are rotten?"* Or: *"For every room in a building, how far is the **nearest** door?"*

Now there are **several** starting cells, called **sources** (the rotten oranges, the doors), and each cell cares about its **closest** source.

**Naive approach:** run a separate BFS from each source, and for each cell keep the smallest distance found. It's correct. But count the cost: one BFS is O(R × C), so with k sources it's **O(k × R × C)**.

| Grid | Sources (k) | Separate BFS each | One combined BFS |
|---|---|---|---|
| 3 × 4 = 12 cells | 2 | 24 cell visits | 12 |
| 1000 × 1000 | 10 | 10 million | 1 million |
| 1000 × 1000 | 1,000 | **1 billion** 😱 | 1 million |

**Better:** put **every** source into the queue at distance 0, all at once, then run **one** BFS. This is called **multi-source BFS**. Its cost is one ordinary BFS: **O(R × C)**, however many sources there are.

Picture several stones dropped into a pond at the same moment. 🪨🪨 Each makes ripples spreading at the same speed. Every point on the water is first touched by a ripple from its **nearest** stone. Where ripples meet, they stop: the water's already been claimed.

But *why* is it correct to just throw them all in together? That deserves a proper argument, coming next.`,words:["source","multi-source BFS","O(k × R × C)"],quiz:{q:"A 500 × 500 grid has 100 gates. Roughly how many cell visits does 'one BFS per gate' need, compared with multi-source BFS?",options:["About the same","About 25 million versus about 250,000","About 250,000 versus 25 million"],answer:1,why:"The grid has 250,000 cells. One BFS per gate visits them all 100 times: about 25 million. Multi-source BFS visits each cell once: about 250,000."}},{emoji:"👻",title:"Why it works: the invisible super-source",explain:{what:"Multi-source BFS is a normal BFS from an imaginary super-source joined to every real source.",how:"A BFS from the super-source reaches all real sources first, then expands ring by ring; seeding the queue with all sources at distance 0 is the same BFS with the first step done.",why:"Because BFS reaches each cell first along a shortest route, the first distance a cell receives is to its nearest source, so one pass gives correct answers with no minimum-taking."},body:`Here's the argument that multi-source BFS gives correct nearest-source distances.

**Step 1: imagine an extra cell.** Picture an invisible **super-source**: a pretend vertex joined by an edge to **every** real source. 👻

\`\`\`text
              (super-source)
              /      |      \\
        source1   source2   source3
          ...       ...       ...    (the real grid)
\`\`\`

**Step 2: run a normal, single-source BFS from it.** BFS explores in rings:
- ring 1: all the real sources (each one edge from the super-source),
- ring 2: the cells next to any source,
- ring 3: cells two steps from the nearest source... and so on.

A cell's distance from the super-source is 1 + its distance to its **nearest** real source, because every route from the super-source goes through some real source, and the shortest one goes through the closest.

**Step 3: notice it's what we're doing.** Seeding the queue with all real sources at distance 0 is exactly that BFS with the first step already done, and every distance shifted down by 1.

**Step 4: BFS's guarantee does the rest.** BFS reaches cells in order of distance, so **the first time a cell is reached is along a shortest route**. That route starts at the nearest source. So the first distance a cell gets is its nearest-source distance: no comparing, no taking a minimum, no second visit needed. ✅

That's the whole trick: many sources become **one** source in disguise. 🎭`,words:["super-source"],quiz:{q:"Why does multi-source BFS never need to compare distances from different sources?",options:["It only works with two sources","It compares them at the end","BFS reaches each cell first along a shortest route, which comes from the nearest source"],answer:2,why:"The queue expands in distance order from all sources together, so whichever source's ripple arrives first is the nearest. Later arrivals find the cell already claimed."}},{emoji:"🧑‍💻",title:"Multi-source BFS in code",explain:{what:"A distance_to_nearest function: a distance grid starting at -1, a deque seeded with every source at 0, and an ordinary BFS loop.",how:"Each popped cell gives its unreached in-bounds neighbours its own distance plus one and appends them. -1 means unreached, so the distance grid also serves as the visited marker.",why:"It shows multi-source BFS is single-source BFS plus one seeding loop, so you can write it from memory and adapt it with a cell-type check."},body:`\`\`\`python
from collections import deque

def distance_to_nearest(rows, cols, sources):
    dist = [[-1] * cols for _ in range(rows)]
    queue = deque()
    for r, c in sources:
        dist[r][c] = 0
        queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return dist

for row in distance_to_nearest(3, 4, [(0, 0), (2, 3)]):
    print(row)
# shows: [0, 1, 2, 2]
# shows: [1, 2, 2, 1]
# shows: [2, 2, 1, 0]
\`\`\`

Line by line:
- \`from collections import deque\` switches on the deque tool from Python's collections **module** (a module is a bundle of ready-made tools).
- \`[[-1] * cols for _ in range(rows)]\` builds the distance grid. \`[-1] * cols\` is a row of \`cols\` copies of −1, and the list comprehension makes one fresh row per grid row. The \`_\` is a name meaning "I don't need this number". −1 means "not reached yet", so \`dist\` **doubles as the visited marker**.
- The \`for\` loop gives **every** source distance 0 and puts it in the queue **before** the main loop starts. That's the **only** difference from single-source BFS.
- \`while queue:\` repeats until the queue is empty. \`popleft\` takes the cell that has waited longest.
- For each in-bounds neighbour still at −1, set its distance to one more than the current cell, and add it to the back of the queue.

Notice there's no cell-type check here because every cell is open. With walls, you'd add \`and grid[nr][nc] != WALL\` (or similar) to the \`if\`. 🧱`,words:["module","_"],quiz:{q:"What's the ONLY difference between this function and an ordinary single-source BFS?",options:["Every source is placed in the queue at distance 0 before the loop starts","It uses a stack","It never marks cells visited"],answer:0,why:"The loop is plain BFS. Seeding the queue with all sources at once is what makes it multi-source."}},{emoji:"🔍",title:"Trace it: two sources, one sweep",explain:{what:"A hand trace of multi-source BFS on a 3 × 4 grid with sources at (0,0) and (2,3).",how:"Both sources start at distance 0. The queue alternates between cells spreading from each source, and each new cell gets its finder's distance plus one.",why:"It shows each cell being claimed by its nearer source on first arrival, with every cell visited once: the super-source argument in action."},body:`A 3 × 4 open grid with sources at (0,0) and (2,3).

| Pop | Its distance | New cells (distance) | Queue after |
|---|---|---|---|
| (start) | | (0,0) 0, (2,3) 0 | (0,0) (2,3) |
| (0,0) | 0 | (1,0) 1, (0,1) 1 | (2,3) (1,0) (0,1) |
| (2,3) | 0 | (1,3) 1, (2,2) 1 | (1,0) (0,1) (1,3) (2,2) |
| (1,0) | 1 | (2,0) 2, (1,1) 2 | (0,1) (1,3) (2,2) (2,0) (1,1) |
| (0,1) | 1 | (0,2) 2 | (1,3) (2,2) (2,0) (1,1) (0,2) |
| (1,3) | 1 | (0,3) 2, (1,2) 2 | (2,2) (2,0) (1,1) (0,2) (0,3) (1,2) |
| (2,2) | 1 | (2,1) 2 | (2,0) (1,1) (0,2) (0,3) (1,2) (2,1) |
| (2,0) ... (2,1) | 2 | none: every neighbour already reached | empty |

Final distances:

\`\`\`text
0 1 2 2
1 2 2 1
2 2 1 0
\`\`\`

**Look at (1,2).** It's 3 steps from (0,0) but only 2 from (2,3). It was reached first from the (2,3) side, at distance 2, which is correct. 🎯 The two ripples grew at the same speed, alternating in the queue (one from the left source, one from the right), and each cell was claimed by whichever arrived first: the nearer source.

Each of the 12 cells entered the queue exactly once. Two separate BFS runs would have visited all 12 cells twice: 24 visits, and then needed a minimum taken for each cell.`,words:[],quiz:{q:"In the trace, which source 'claims' cell (0,3)?",options:["(0,0), at distance 3","(2,3), at distance 2","Both, and the minimum is taken"],answer:1,why:"(0,3) is 2 steps from (2,3) and 3 from (0,0). It's reached when (1,3), a distance-1 cell from the (2,3) side, is popped, so it gets distance 2. No minimum is ever needed."}},{emoji:"🍊",title:"Rotting oranges",explain:{what:"Rotting oranges is multi-source BFS where the sources are all rotten oranges and the answer is the largest time reached.",how:"Seed the queue with every rotten orange at time 0 and count fresh ones. BFS rots fresh neighbours in place, decrements the fresh count and queues them at t + 1. Leftover fresh oranges mean -1.",why:"It's the classic multi-source example: one O(R × C) sweep gives the time for the whole box, and the fresh counter catches oranges no rot can reach."},body:`Cells hold **0** (empty), **1** (fresh orange) or **2** (rotten). Each minute, every rotten orange rots its four neighbours. How many minutes until no fresh orange remains, or −1 if some never rot?

The **sources** are all the rotten oranges. The answer is the biggest distance reached.

\`\`\`python
from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c, 0))
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue:
        r, c, t = queue.popleft()
        minutes = max(minutes, t)
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh -= 1
                queue.append((nr, nc, t + 1))
    return minutes if fresh == 0 else -1

print(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))   # shows: 4
print(oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]))   # shows: -1
\`\`\`

Line by line:
- The first scan seeds the queue with **every** rotten orange at time 0, and counts the fresh ones. (\`elif\` means "else, if": checked only when the \`if\` above was false.)
- In the BFS, a fresh neighbour is rotted **in place** (changing 1 to 2 is the visited mark), \`fresh\` goes down by 1 (\`-=\`), and it joins the queue with time t + 1.
- **max** gives the bigger of two numbers, so \`minutes\` tracks the latest time seen.
- \`return minutes if fresh == 0 else -1\`: if any fresh orange is left, it was **cut off**, so the answer is −1.

Trace of example 1: minute 0: (0,0). Minute 1: (1,0) and (0,1). Minute 2: (1,1) and (0,2). Minute 3: (2,1). Minute 4: (2,2). **4 minutes.** ✅

Example 2: the orange at (2,0) is boxed in by empty cells at (1,0) and (2,1). No rot can reach it, \`fresh\` ends at 1, so **−1**.`,words:["elif","-=","max"],quiz:{q:"Why does the function count fresh oranges before the BFS?",options:["To decide the grid size","Because BFS needs it to start","To detect oranges that can never be reached: if any are left at the end, the answer is -1"],answer:2,why:"An orange walled off by empty cells never enters the queue. Counting fresh ones and checking the count reaches 0 is how you catch that unreachable case."}},{emoji:"🚪",title:"Same pattern, new costumes",explain:{what:"Many grid questions are the same few patterns: flood-and-count for regions, BFS for fewest steps, multi-source BFS for nearest-source distances.",how:"Match the question's wording to a pattern, then build it from one skeleton: DIRS with bounds and cell-type checks, a visited marker, a stack or queue, and marking on add.",why:"Recognising the pattern in the first minute is half the interview; the skeleton means you only have to memorise one shape of code."},body:`Once you see multi-source BFS, you spot it everywhere. 👓

**Walls and gates.** A building plan has walls, gates and empty rooms. Fill each room with its distance to the nearest gate. Same code: sources are the **gates**, and walls fail the cell-type check, so the ripples flow around them.

**Shortest path from a start to a goal.** That's the same BFS with **one** source. You can even stop early: return as soon as the goal is popped, because BFS reaches it first along a shortest route.

**"Distance to the nearest water" or "nearest zero".** Sources are all the water (or zero) cells.

Here's how to recognise which tool a grid question wants:

| The question asks... | Tool |
|---|---|
| "How many separate regions / islands?" | scan + flood (DFS or BFS), count the floods |
| "How big is the biggest region?" | scan + flood, count cells per flood |
| "Fewest steps from A to B?" | BFS from A |
| "Distance to the **nearest** X?" | multi-source BFS from every X |
| "Time until **everything** is reached?" | multi-source BFS, answer = largest distance |

And the shared skeleton behind all of them:
1. DIRS + bounds check + cell-type check to find neighbours.
2. A visited marker (a set, a changed cell, or a −1 distance).
3. A stack (DFS) or queue (BFS) to hold pending cells.
4. Mark when you add, never when you remove.

Four ingredients, a dozen interview questions. 🧑‍🍳`,words:["walls and gates"],quiz:{q:"'Fill each empty room with the distance to its nearest gate.' Which tool?",options:["Multi-source BFS starting from every gate at distance 0","Count islands with DFS","A separate DFS from each room"],answer:0,why:"'Distance to the nearest X' is the multi-source BFS signal: seed the queue with every gate and run one BFS, O(R × C)."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Four copy-pasted neighbour blocks.** They invite sign errors and a forgotten bounds check. Use DIRS and one bounds check.
2. **Checking bounds after indexing.** In Python, \`grid[-1]\` doesn't crash: a **negative index** counts from the end, so it silently reads the **last** row. A sneaky wrong answer! Always check bounds **first**. Since \`and\` stops at the first false part, put the bounds check on the **left**: \`0 <= nr < rows and ... and grid[nr][nc] == "1"\`.
3. **Marking visited when popping.** The same cell gets pushed by several neighbours and handled many times. Mark when you push.
4. **Recursive flood on a big grid.** It passes small tests and crashes on a large all-land grid with RecursionError. Use an explicit stack or BFS, and say why.
5. **Changing the input without asking.** In-place marking is clever but destroys the caller's data. Ask first, or use a visited set.
6. **One BFS per source.** Correct, but O(k × R × C). Seed one queue with all sources.
7. **Forgetting the unreachable case.** In rotting oranges, a fresh orange walled off by empty cells means −1. Count the fresh cells and check the count at the end.

Most of these come from code that works on the tiny example in the question and breaks on the edges of the map, the biggest inputs, or the awkward case. Test those on purpose. 🧪`,words:["negative index"],quiz:{q:"Why must the bounds check come BEFORE `grid[nr][nc]` in the condition?",options:["Because Python reads conditions right to left","Because a row of -1 silently reads the last row instead of failing, and `and` stops early only if the bounds check comes first","It doesn't matter where it goes"],answer:1,why:"Python treats -1 as 'last item', so an unchecked grid[-1][c] gives a wrong answer instead of an error. Putting the bounds check on the left means the cell is never read when it's out of bounds."}},{emoji:"🎤",title:"How grids show up in interviews",body:`**In the first minute, say:**
> *"I'll treat the grid as a graph: each cell is a vertex and its four neighbours are edges, generated with a direction list and a bounds check, so I don't need an adjacency list."*

**Then choose the tool and say why:**
- "Count or measure regions": flood with DFS or BFS. Either works; say you'll use an **explicit stack** to avoid the recursion limit.
- "Fewest steps": BFS.
- "Distance to the nearest" or "time until everything is reached": **multi-source BFS**.

**State the cost in grid terms, and link it to graph terms:**
> *"O(R × C) time, because V is R times C and E is about 4V, so O(V + E) is O(R × C). Extra space is O(R × C) for the visited set, or nothing beyond the stack if I may modify the grid."*

**Follow-ups to expect:**
- *"What if diagonals count?"* Add four entries to DIRS.
- *"What if the grid is 1000 × 1000 and all land?"* Recursion depth: use an explicit stack.
- *"Why not BFS from each gate?"* That's k times the cost.
- *"Can you do it without extra memory?"* In-place marking, with the caveat that it changes the input.

**Test on:** a 1 × 1 grid, all water, all land, and a target nobody can reach. 💪`,words:[],quiz:{q:"An interviewer asks for the cost of your island counter. What's the strongest answer?",options:[`"It's fast."`,'"O(1), because each cell is checked once."','"O(R × C): V is R times C and E is about 4V, so O(V + E) is O(R × C); extra space O(R × C) for the visited set."'],answer:2,why:"It gives the cost, explains where it comes from in graph terms, and mentions the space trade-off. That's the full answer interviewers listen for."}},{emoji:"🏁",title:"Recap: grids are graphs in disguise",body:`Look what you can do now:

- 🗺️ A grid **cell** is a vertex. **DIRS** plus a **bounds check** and a **cell-type check** generate its neighbours, so no adjacency list is needed.
- 🧮 **V = R × C** and **E** is about 4V, so traversals cost **O(R × C)**.
- 🏝️ **Number of islands:** scan every cell, start a flood at each unvisited land cell, and count the floods. Each island is a **connected component**.
- 🖌️ A **visited set** keeps the input intact at O(R × C) extra memory; **in-place** marking saves memory but changes the input. Ask, then say the trade-off.
- 💥 A **recursive** flood can go as deep as an island is big, crashing past Python's limit of about 1,000. Use an explicit stack or BFS on big grids.
- 👻 **Multi-source BFS** seeds every source at distance 0, acts like BFS from one **super-source**, and gives nearest-source distances in one O(R × C) pass instead of **O(k × R × C)**.
- 🍊 **Rotting oranges** and **walls and gates** are multi-source BFS in costume.

Next up: the **✅ Check**. Explain these in your own words and see what the coach says. You've got this! 🎉`,words:[],quiz:{q:"Last one! Why is one multi-source BFS better than one BFS per source?",options:["Same answers, but O(R × C) instead of O(k × R × C)","It gives different answers","It uses recursion"],answer:0,why:"Both give each cell's nearest-source distance. Seeding all sources into one queue does it in a single sweep instead of k sweeps."}}],glossary:[{term:"graph",meaning:"A collection of things plus the connections between them."},{term:"grid",meaning:"A table of cells in rows and columns, stored in Python as a list of lists."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A row of items kept in order, written in Python with square brackets."},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"string",meaning:'A piece of text in quote marks, like "1". Here used as a label for land or water.'},{term:"Big-O",meaning:"A way of describing how much more work a job takes as its input grows, written like O(1) or O(R × C)."},{term:"complexity",meaning:"How the work (or storage) a job needs grows with the size of its input, usually given in Big-O."},{term:"O(1)",meaning:"Constant: the same work (or storage) however big the input is."},{term:"list of lists",meaning:"A list whose items are themselves lists, one per row: the usual way to store a grid."},{term:"row",meaning:"A horizontal line of cells, counted from the top starting at 0."},{term:"column",meaning:"A vertical line of cells, counted from the left starting at 0."},{term:"len",meaning:"A Python tool that gives how many items a list holds."},{term:"R",meaning:"The number of rows in a grid."},{term:"C",meaning:"The number of columns in a grid."},{term:"cell",meaning:"One square of a grid, identified by its (row, column) position."},{term:"vertex",meaning:"One of the things in a graph. In a grid, each cell is a vertex."},{term:"vertices",meaning:"The plural of vertex."},{term:"node",meaning:"Another word for a vertex."},{term:"edge",meaning:"A connection between two vertices. In a grid, two touching cells share an edge."},{term:"neighbour",meaning:"A vertex one edge away. For a cell, a touching cell."},{term:"V",meaning:"The number of vertices. For a grid, R × C."},{term:"E",meaning:"The number of edges. For a 4-directional grid, about 4 per cell or fewer."},{term:"adjacency list",meaning:"The usual way to store a graph: each vertex with a list of its neighbours. Grids don't need one."},{term:"dictionary",meaning:'A Python lookup table pairing each key with a value, like {"A": ["B"]}.'},{term:"4-directional",meaning:"Moving only up, down, left and right, so each cell has at most 4 neighbours."},{term:"8-directional",meaning:"Moving in the four straight directions plus the four diagonals, so up to 8 neighbours."},{term:"connected component",meaning:"A group of vertices you can walk between along edges, with nothing outside the group connected to it. An island is one."},{term:"O(V + E)",meaning:"Work in proportion to vertices plus edges: look at everything a fixed number of times."},{term:"traversal",meaning:"Visiting everything reachable from a starting vertex."},{term:"flood fill",meaning:"The grid name for a traversal: marking every cell connected to a start cell, like paint spreading."},{term:"stack",meaning:"A last-in, first-out pile: you add and remove at the top, like plates."},{term:"pop",meaning:"The list tool that removes and returns the last item (the top of a stack)."},{term:"DFS",meaning:"Short for depth-first search."},{term:"depth-first search",meaning:"Exploring by diving down one route as far as possible before backing up, using a stack or recursion."},{term:"queue",meaning:"A first-in, first-out line: items join at the back and leave from the front."},{term:"deque",meaning:"Python's double-ended queue (said 'deck'): fast to add at the back and remove from the front."},{term:"popleft",meaning:"The deque tool that removes and returns the item at the front."},{term:"BFS",meaning:"Short for breadth-first search."},{term:"breadth-first search",meaning:"Exploring in rings, everything 1 step away, then 2 steps, using a queue. Finds fewest-step routes."},{term:"visited set",meaning:"A set of the cells already discovered, so none is handled twice."},{term:"set",meaning:"A Python collection with no repeats that can quickly say whether it contains something."},{term:"DIRS",meaning:"A list of (row change, column change) pairs, one per direction, used to calculate a cell's neighbours."},{term:"offset",meaning:"How far to move: a (row change, column change) pair like (1, 0) for 'one row down'."},{term:"tuple",meaning:"A small, fixed group of values in round brackets, like (1, 0)."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"loop",meaning:"Code that repeats the same instructions, usually once per item."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for each item."},{term:"bounds check",meaning:"A test that a calculated cell is inside the grid: 0 <= r < rows and 0 <= c < cols."},{term:"and",meaning:"A Python word joining two conditions; true only if both are true. It stops checking at the first false part."},{term:"append",meaning:"Add an item to the end of a list (or the back of a deque)."},{term:"return",meaning:"Inside a function, hands the answer back to whoever used it, and stops the function."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"cell-type check",meaning:"A test that a neighbour is a cell you may step on, such as land rather than water, or floor rather than wall."},{term:"O(R × C)",meaning:"Work in proportion to the number of cells in the grid: rows times columns."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(3) gives 0, 1, 2."},{term:"nested",meaning:"Placed inside another, like a loop inside a loop."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a condition is true."},{term:"==",meaning:"Python's 'is equal to?' test. (A single = means 'store this value'.)"},{term:"not in",meaning:"Python words asking 'is this missing from?'"},{term:"+=",meaning:"Shorthand for 'add this to what is already there'."},{term:"while loop",meaning:"A loop that repeats its indented lines as long as a condition is true."},{term:"in place",meaning:"Changing the original data directly instead of working on a separate copy."},{term:"copy",meaning:"A separate duplicate of some data, so changing one doesn't change the other."},{term:"slice",meaning:"A piece of a list taken by positions; row[:] is a slice of the whole row, which makes a copy."},{term:"list comprehension",meaning:"A one-line way to build a list, like [row[:] for row in grid]."},{term:"memory",meaning:"The computer's working storage, where data lives while a program runs."},{term:"recursion",meaning:"A function calling itself on a smaller piece of the problem."},{term:"recursive",meaning:"Using recursion: a recursive function is one that calls itself."},{term:"or",meaning:"A Python word joining two conditions; true if at least one is true."},{term:"call stack",meaning:"The computer's own stack of function calls that have started but not finished."},{term:"RecursionError",meaning:"The error Python raises when calls nest too deeply, by default about 1,000 levels."},{term:"iterative",meaning:"Done with a repeating loop and an explicit stack or queue, rather than by a function calling itself."},{term:"source",meaning:"A starting cell for a search, such as a rotten orange or a gate."},{term:"multi-source BFS",meaning:"One BFS that starts with every source in the queue at distance 0, giving each cell its distance to the nearest source."},{term:"O(k × R × C)",meaning:"The cost of running a separate BFS from each of k sources: k times a whole-grid sweep."},{term:"super-source",meaning:"An imaginary extra vertex joined to every real source; multi-source BFS behaves like a BFS from it."},{term:"module",meaning:"A bundle of ready-made Python tools that you switch on with import."},{term:"_",meaning:"A name used for a value you don't need."},{term:"elif",meaning:"Python's 'else, if': a condition checked only when the if above it was false."},{term:"-=",meaning:"Shorthand for 'take this away from what is already there'."},{term:"max",meaning:"A Python tool that gives the largest of its inputs: max(3, 5) is 5."},{term:"walls and gates",meaning:"A classic grid question: fill each room with its distance to the nearest gate, flowing around walls."},{term:"negative index",meaning:"A list position below zero, which Python counts from the end: items[-1] is the last item."}]};export{e as default};
