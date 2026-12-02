const e={id:"ds-trees",unitId:"trees",order:1,title:"Trees and binary search trees",summary:"A tree stores data as a hierarchy: one root at the top, each node pointing to its children, down to leaves with no children. A binary search tree keeps smaller values to the left and larger to the right, so search, insert and delete follow one path and cost O(height), which is O(log n) only when the tree is balanced. This lesson builds trees from scratch, traces the four traversals, and shows why in-order traversal of a binary search tree comes out sorted.",keyPoints:["A binary tree is made of nodes; each node has a value and up to two children (left and right). The top node is the root; nodes with no children are leaves.","Binary search tree (BST) rule: every value in a node's left subtree is smaller than the node, and every value in its right subtree is larger.","In-order traversal (left subtree, node, right subtree) of a BST visits values in ascending order, because the BST rule holds at every node.","BST search, insert and delete walk one root-to-leaf path, so they cost O(height): about log2(n) when balanced, but n when the tree degenerates into a chain.","Inserting already-sorted data into a plain BST makes every node a right child, a chain of height n; AVL and red-black trees rebalance to keep height O(log n).","Write recursive tree functions with the None (empty tree) base case first; max depth is 0 for None, otherwise 1 + max(depth(left), depth(right)).","Visiting every node is O(n) time; recursion uses O(height) stack space, which is O(log n) balanced and O(n) degenerate."],body:"",resources:[{title:"NeetCode roadmap: Trees section",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Tech Interview Handbook: Tree cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/tree/",type:"article",free:!0},{title:"VisuAlgo: Binary search tree",url:"https://visualgo.net/en/bst",type:"tool",free:!0}],video:{youtubeId:"oSWTXtMglKE",title:"Data Structures: Trees",channel:"HackerRank"},check:[{q:"Explain why in-order traversal of a BST produces sorted output, referring to the BST property.",rubric:["In-order visits left subtree, then the node, then the right subtree","The BST property says everything in the left subtree is smaller than the node and everything in the right is larger","So every node is emitted after all smaller values and before all larger values","Applied recursively at every level this yields ascending order"]},{q:"Why can a BST degrade to O(n) per operation, what input causes it, and what do balanced trees change?",rubric:["Operations cost O(height); a balanced tree has height about log n","Inserting already sorted data makes every node a right child, forming a chain with height n, effectively a linked list","Balanced trees such as AVL or red-black rebalance on insert and delete to keep height O(log n)","This is why the O(log n) claim must be qualified with 'when balanced'"]},{q:"When writing a recursive tree function such as max depth, why define the base case for a null node first, and what are the time and space complexities?",rubric:["Null is where recursion stops and also represents the empty tree, so handling it first removes special cases for leaves","Max depth is 1 plus the larger of the two subtree depths, with null returning 0","Time is O(n) because each node is visited once","Space is O(height) for the call stack, which is O(log n) when balanced and O(n) when degenerate"]}],bites:[{emoji:"🌳",title:"From org charts to trees",body:`Think about a company's organisation chart. The chief executive sits at the top. Under them, a few directors. Under each director, a few managers. Under each manager, a team. 🏢

Want to know who reports to whom? You don't read a flat list of 5,000 names. You start at the top and follow the chart **down**, choosing one line of reports at each level. In a few hops you've found anyone.

That shape, **one item at the top branching into more items below**, is called a **tree** in programming (drawn upside down compared with a real tree: the "root" is at the top 🙃). Trees are everywhere: the folders on your computer form a tree, and so does a family tree.

Now a different puzzle. You have a list of a million customer IDs that changes all day: new customers arrive, old ones leave, and you're constantly asked *"is this ID present?"*. A plain list is slow to search. A sorted list is fast to search but slow to add to. A special tree, the **binary search tree**, gives you the best of both: search by going left or right at each step, *and* cheap inserts. When the tree is well shaped, a million items need only about **twenty** steps. 🤯

Trees are among the most common topics in the coding **interview** (a job interview where you solve programming puzzles out loud).

**By the end you'll be able to:**
- speak tree vocabulary fluently and build a tree in Python,
- trace the four classic ways of visiting every node,
- explain why one of them spits out a binary search tree in sorted order,
- explain when a binary search tree stops being fast, and what fixes it,
- and write recursive tree functions with the right base case and the right cost.`,words:["tree","binary search tree","interview"],quiz:{q:"What makes the org chart quick to search?",options:["You read every name from top to bottom","You start at the top and choose one path down at each level","Everyone is listed alphabetically"],answer:1,why:"Following one path per level skips everyone on the other paths. That's the same trick a binary search tree uses: choose left or right at each step."}},{emoji:"⚖️",title:"The problem a binary search tree solves",explain:{what:"A binary search tree keeps data so that both searching and adding are fast, unlike a plain list (slow search) or a sorted list (slow insert).",how:"Like binary search, each step compares and moves left or right, discarding part of the data. Adding just attaches a new box where the search ends, with nothing to shift.",why:"It gives about log n steps for both jobs (20 for a million) instead of n for one of them, as long as the tree stays well shaped."},body:`To compare ways of storing data, programmers count steps and ask how they **grow** as the data grows. That's **Big-O** (said "big oh"), and **n** means *"how many items there are"*.

- **O(n)**: steps grow in step with n. Twice the items, twice the steps.
- **O(log n)**: steps grow with **log n**, short for the **logarithm** of n: how many times you can halve n before reaching 1. About 10 for a thousand, 20 for a million, 30 for a billion.

Now our million customer IDs. Two obvious options, both flawed:

| storage | "is this ID here?" | add a new ID |
|---|---|---|
| plain **list** (no order) | check every item: O(n) 🐌 | stick it on the end: fast ✅ |
| **sorted** list (in order) | **binary search**: check the middle, throw away half, repeat: O(log n) ✅ | must shift everything after the new spot to make room: O(n) 🐌 |

A **list** here is Python's ordinary ordered collection. Binary search is the halving game from "guess my number": always guess the middle and learn which half to keep.

Each option is good at one job and bad at the other. 😩 A **binary search tree** gets both: it keeps items arranged so you can do the halving game by stepping **left or right**, but adding an item only means attaching one new box at the bottom. No shifting.

| n | O(n) | O(log n) |
|---|---|---|
| 1,000 | 1,000 | about 10 |
| 1 million | 1 million | about 20 |
| 1 billion | 1 billion | about 30 |

There's one important catch, hidden in *"when the tree is well shaped"*. We'll uncover it later. 🕵️`,words:["Big-O","n","O(n)","O(log n)","log n","logarithm","list","sorted","binary search"],quiz:{q:"Why is adding to a sorted list slow?",options:["Because the list must be searched from the start","Because sorted lists can't grow","Because everything after the new item's spot must shift along to make room"],answer:2,why:"Finding the spot is quick with binary search, but making room means moving every item after it one place along: up to n moves, O(n)."}},{emoji:"🔗",title:"Tree words, part 1: nodes and links",explain:{what:"A tree is made of nodes connected by edges: one root at the top, each node linking to its children, down to leaves that have no children.",how:"Each node stores a value and pointers to its children; a missing child is None. Starting at the root and following pointers downward reaches every node.",why:"These words appear in every tree question, and knowing that the root alone gives access to the whole tree explains why tree functions take just the root."},body:`Let's learn the vocabulary. These words build on each other, so take them in order.

- **Node**: one box in the tree. It holds a **value** (the data, like 50) and links to other nodes.
- **Pointer** (or **reference**): a link from one node to another. Think of an arrow.
- **Child** and **parent**: if node A links down to node B, then B is a **child** of A and A is the **parent** of B. Every node except the top one has exactly one parent.
- **Root**: the single node at the top, with no parent. You reach every other node by starting at the root and following links downward.
- **Leaf**: a node with no children. The bottom of the tree. 🍃
- **Edge**: the link between a parent and a child (one arrow in the drawing).
- **\`None\`**: Python's word for *"nothing here"*. A missing child is \`None\`.

\`\`\`text
            50          <- root (no parent)
          /    \\        <- each line is an edge
        30      70      <- children of 50
       /  \\    /  \\
     20   40  60   80   <- leaves (no children)
\`\`\`

Here 50 is the root. 30 and 70 are its children, and 50 is their parent. 20 and 40 are children of 30. The four bottom nodes are leaves: each has \`None\` for both children.

Notice there's no "list of all nodes" anywhere. The **whole tree is reachable from the root**: hold the root, and you can follow edges to everything. That's why tree code usually starts with *"given the root..."*. 🌱`,words:["node","value","pointer","reference","child","parent","root","leaf","edge","None"],quiz:{q:"In the drawing, which nodes are leaves?",options:["50 only","30 and 70","20, 40, 60 and 80"],answer:2,why:"Leaves have no children. 20, 40, 60 and 80 have nothing below them. 50 is the root, and 30 and 70 each have two children."}},{emoji:"📏",title:"Tree words, part 2: shape and size",explain:{what:"A binary tree gives each node at most a left and a right child. Depth measures how far down a node is; height is the number of levels.",how:"Count nodes on the path from the root to get a node's depth (root = 1). The tree's height is the depth of its deepest node. Each level can hold twice the nodes of the one above.",why:"Height decides the cost of walking down the tree, and the best possible height for n nodes is about log n."},body:`- **Binary tree**: a tree where every node has **at most two** children, called the **left child** and the **right child**. ("Binary" means "two".)
- **Subtree**: a node together with everything below it. The **left subtree** of 50 is 30 plus everything under 30: {30, 20, 40}.
- **Level**: how far down a node is. Here the root is on level 1, its children on level 2, and so on.
- **Depth of a node**: the number of nodes on the path from the root down to it, counting both ends. The root has depth 1; node 40 has depth 3 (50, 30, 40). (Some books count edges instead, giving the root depth 0. Either is fine if you **say which**.)
- **Height of a tree**: the number of levels, which is the depth of the deepest node. An empty tree has height 0; a single node has height 1. Interview problems often call this the **max depth** (maximum depth).

\`\`\`text
level 1:            50                 depth of 50 = 1
                  /    \\
level 2:        30      70             depth of 30 = 2
               /  \\    /  \\
level 3:     20   40  60   80          depth of 40 = 3
                                       height of tree = 3
\`\`\`

Why does height matter so much? Because, as you'll see, many tree operations walk **one path from the root down**. The longest such path is the height. So **height sets the cost**.

How small can the height be? Each level can hold twice as many nodes as the one above: 1, 2, 4, 8, ... So 7 nodes fit in 3 levels, a thousand in about 10, a million in about 20. With n nodes the best possible height is about **log n**. 🎯`,words:["binary tree","subtree","level","depth","height","max depth"],quiz:{q:"What is the left subtree of 50 in the drawing?",options:["30, 20 and 40","Just 30","20 only"],answer:0,why:"A subtree is a node plus everything below it. The left subtree of 50 starts at 30 and includes 30's children, 20 and 40."}},{emoji:"🧱",title:"Building a binary tree in Python",explain:{what:"A tree node in Python is an object made from a `Node` class, with three attributes: `val`, `left` and `right`.",how:"`Node(50)` runs `__init__`, storing 50 and setting both children to None. You link nodes by assigning to `left` and `right`, like `root.left = Node(30)`.",why:"Every tree technique reads and follows these `left` and `right` links, so this tiny class is the foundation of the whole lesson."},body:'**Code** is a set of instructions for a computer. We write ours in **Python**, which reads almost like English.\n\nA node is a small **object** (a piece of data Python keeps in memory) made from a **class**: a blueprint for making objects of one kind. 🍪\n\n```python\nclass Node:\n    def __init__(self, val):\n        self.val = val\n        self.left = None     # left child, or None\n        self.right = None    # right child, or None\n\nroot = Node(50)\nroot.left = Node(30)\nroot.right = Node(70)\nprint(root.val, root.left.val, root.right.val)   # shows: 50 30 70\nprint(root.left.left)                            # shows: None\n```\n\nLine by line:\n- `class Node:` starts a blueprint called `Node`.\n- `def` creates a **function**: a named, reusable recipe. `__init__` is a special one that Python runs automatically when you write `Node(50)`, to set up the new node.\n- `self` means *"the node being made right now"*.\n- `self.val = val` stores the value. `self.left = None` and `self.right = None` start both children as "nothing". A named slot inside an object, like `val` or `left`, is an **attribute**, read with a dot: `root.val`.\n- `root = Node(50)` makes a node and labels it `root`. A label like `root` is a **variable**.\n- `root.left = Node(30)` attaches a new node as 50\'s left child.\n- `print(...)` shows things on the screen; anything after `#` is a **comment**, a note for humans that the computer ignores.\n\n`root.left.left` means *"go to root, then its left child (30), then its left child"*. 30 has no left child yet, so that\'s `None`.',words:["code","Python","object","class","def","function","__init__","self","attribute","variable","print","comment"],quiz:{q:"After the code above, what is `root.right.val`?",options:["70","30","None"],answer:0,why:"`root.right` is the node made by `Node(70)`, and its `val` is 70. `root.right.left` would be None, since 70 has no children yet."}},{emoji:"📐",title:"The binary search tree rule",explain:{what:"A binary search tree (BST) is a binary tree where, at every node, the whole left subtree is smaller and the whole right subtree is larger.",how:"Check each node against everything below it, not just its children: every value on the left must be smaller, every value on the right larger.",why:"This order is what lets you search by going left or right, and the 'whole subtree' detail is a classic interview trap."},body:`A **binary search tree**, or **BST**, is a binary tree with one rule at **every** node:

> **Every value in the node's left subtree is smaller than the node's value, and every value in its right subtree is larger.**

We'll call this the **BST rule**.

(We assume no **duplicates**, meaning no value appears twice. How to handle duplicates is a choice to agree with the interviewer.)

Here's the BST you get by adding 50, 30, 70, 20, 40, 60, 80 in that order:

\`\`\`text
level 1:            50
                  /    \\
level 2:        30      70
               /  \\    /  \\
level 3:     20   40  60   80
\`\`\`

Check the rule:
- At **50**: the left subtree holds 30, 20, 40, all smaller than 50 ✅. The right holds 70, 60, 80, all larger ✅.
- At **30**: left has 20 (smaller) ✅, right has 40 (larger) ✅.
- At **70**: left has 60 ✅, right has 80 ✅.

⚠️ The rule is about the **whole subtree**, not just the immediate children. A value deep in the left subtree of 50 must still be less than 50. For example, this is **not** a BST, even though every parent-child pair looks fine:

\`\`\`text
        50
       /
     30
       \\
        60     <- 60 > 30 is fine for 30, but 60 is in 50's LEFT subtree!
\`\`\`

60 sits in 50's left subtree, yet it's bigger than 50. Rule broken. 🚫 This is the most common BST mistake in interviews.`,words:["BST","BST rule","duplicate"],quiz:{q:"Is this a valid BST: root 10, left child 5, and 5's right child is 12?",options:["No, 12 is in 10's left subtree but bigger than 10","Yes, 12 is bigger than 5","Yes, as long as there are no duplicates"],answer:0,why:"12 is fine relative to its parent 5, but it lives in 10's left subtree, where everything must be smaller than 10. The rule covers the whole subtree."}},{emoji:"🔍",title:"Searching a BST",explain:{what:"BST search: start at the root and repeatedly go left (target smaller) or right (target larger) until you find the value or reach None.",how:"Each loop compares the target with the current node's value: equal means found; otherwise step to node.left or node.right. Falling off the tree means it isn't there.",why:"Each step goes one level down, so a search costs at most the tree's height in comparisons: about 20 for a well-shaped million-node tree."},body:'To find a value: start at the root and compare. Smaller? The rule says it can only be in the **left** subtree, so go left. Larger? Go **right**. Stop when you find it, or when you hit `None` (an empty spot). It\'s the higher/lower guessing game, played on a tree. 🎯\n\n```python\ndef search(node, target):\n    while node is not None:\n        if target == node.val:\n            return True\n        node = node.left if target < node.val else node.right\n    return False\n```\n\nLine by line:\n- A **while loop** keeps repeating as long as its condition is true. **`is`** asks "is this the very same thing?", so `node is not None` means *"we\'re standing on a real node"*.\n- **`if`** runs its line only when its condition is true. **`==`** asks *"are these equal?"*. If they are, **`return`** hands back **`True`** (Python\'s "yes") and stops the function.\n- `node = node.left if target < node.val else node.right` reads: *"move to the left child if the target is smaller, **`else`** (otherwise) to the right child"*. One step down.\n- If we fall off the tree (`node` becomes `None`), the value would have been in that empty spot if it existed. It doesn\'t, so return **`False`** (Python\'s "no").\n\nSearch for **60** in our tree:\n\n| step | at node | compare | move |\n|---|---|---|---|\n| 1 | 50 | 60 > 50 | go right to 70 |\n| 2 | 70 | 60 < 70 | go left to 60 |\n| 3 | 60 | 60 == 60 | found: return True |\n\nThree comparisons, **one per level**. And search for 65: 50 → right to 70 → left to 60 → right is `None`: return False. Also three. The number of comparisons is at most the **height**. 📏',words:["while loop","is","if","==","return","True","else","False"],quiz:{q:"Searching for 20 in the tree (50, 30, 70, 20, 40, 60, 80), what path is followed?",options:["50 → 70 → 60","50 → 30 → 20","50 → 30 → 40"],answer:1,why:"20 < 50, so go left to 30. 20 < 30, so go left to 20. Found after three comparisons."}},{emoji:"🪆",title:"Inserting with recursion",explain:{what:"Recursive BST insert: walk down as in search, and when you reach None, create the new node there.",how:"If the spot is None, return a new node. Otherwise recurse into the left or right subtree and store the result back with node.left = ... or node.right = ..., then return the node.",why:"It adds a value without shifting anything, in one root-to-leaf path. Storing the result back is what actually attaches the new node."},body:`Inserting is a search that, on reaching an empty spot (\`None\`), puts the new node **there**. We'll write it with **recursion**: a function that solves a problem by calling **itself** on a smaller version of the problem. A function that does this is called **recursive**. The smallest version, answered directly without calling itself again, is the **base case**. 🪆

\`\`\`python
def insert(node, val):
    if node is None:
        return Node(val)                 # empty spot: the new node goes here
    if val < node.val:
        node.left = insert(node.left, val)
    else:
        node.right = insert(node.right, val)
    return node
\`\`\`

Line by line:
- **Base case:** if this spot is empty, the new node belongs right here: create it and return it.
- Otherwise, decide which side the value belongs on. *"Insert into the left subtree"* is the same problem, just smaller, so call \`insert\` on \`node.left\`.
- **\`node.left = insert(node.left, val)\`**: store the result back. This matters! If \`node.left\` was \`None\`, the call returns the brand-new node, and this line **attaches** it. Forget the \`node.left =\` part and the new node is created... then lost. 😱
- \`return node\`: hand this node back to its parent, which re-attaches it unchanged.

Insert **45** into our tree:

| call | node | decision | returns |
|---|---|---|---|
| insert(50, 45) | 50 | 45 < 50: left | 50 (unchanged) |
| insert(30, 45) | 30 | 45 > 30: right | 30, with 40 re-attached |
| insert(40, 45) | 40 | 45 > 40: right | 40, now with right child 45 |
| insert(None, 45) | None | base case | new node 45 |

45 becomes 40's right child. ✅ Like search, insert walks **one path** down, so it also costs at most the height.`,words:["recursion","recursive","base case"],quiz:{q:"Why does the code say `node.left = insert(node.left, val)` instead of just `insert(node.left, val)`?",options:["To make it faster","Python requires every call to be stored","When node.left was None, the call returns the new node, and the assignment is what attaches it to the tree"],answer:2,why:"Without the assignment, a newly created node is returned and then thrown away, so the tree never changes. That's a classic bug."}},{emoji:"🏗️",title:"Building the whole tree",explain:{what:"Building a BST by inserting values one at a time into an initially empty tree.",how:"Start with root = None and, in a for loop, set root = insert(root, v) for each value. Each value follows the comparison path from the root and is attached where that path ends.",why:"It shows the shape of a BST depends on the insertion order, and that search, insert and delete all cost one root-to-leaf path: at most the height."},body:`To build a tree from many values, start with an empty tree and insert them one by one with a **loop**: code that repeats instructions. A **for loop**, \`for v in ...:\`, runs its indented lines once for each item, naming the current one \`v\`.

\`\`\`python
root = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, v)
print(root.val, root.left.val, root.left.right.val)   # shows: 50 30 40
\`\`\`

- \`root = None\`: an empty tree.
- Each pass inserts one value and stores the (possibly new) root back into \`root\`. The first insert turns \`None\` into the node 50.

Watch it grow:

\`\`\`text
after 50:   50
after 30:   50          after 70:    50
           /                        /  \\
         30                       30    70
after 20, 40, 60, 80:
              50
            /    \\
          30      70
         /  \\    /  \\
       20   40  60   80
\`\`\`

Each value lands by the same walk: 20 goes left of 50 and left of 30; 40 goes left of 50 and right of 30; and so on.

**Deleting** works by the same walk, with extra cases: a leaf is simply removed; a node with one child is replaced by that child; a node with two children takes the **smallest value in its right subtree** (the next value up), which keeps the BST rule intact.

The big point: **search, insert and delete each follow one path from the root downward.** Their cost is the length of that path, at most the **height**. Remember that. It's the key to when BSTs are fast, and when they're not. 🔑`,words:["loop","for loop"],quiz:{q:"You insert 8, 3, 10 into an empty BST, then 6. Where does 6 go?",options:["Right child of 10","Left child of 3","Right child of 3"],answer:2,why:"6 < 8, so go left to 3. 6 > 3, so go right. 3's right spot is empty, so 6 lands there."}},{emoji:"🚶",title:"Four ways to visit every node",explain:{what:"A traversal visits every node once. Pre-order, in-order and post-order are depth-first and differ only in when the node is recorded; level-order goes level by level.",how:"Pre-order: node, left, right. In-order: left, node, right. Post-order: left, right, node. Level-order: all of level 1, then level 2, and so on, left to right.",why:"Many tree questions are a traversal plus a little extra work, and choosing the right order (like in-order for sorted output) is often the whole trick."},body:`A **traversal** visits every node in the tree exactly once, in some order. There are four classic orders.

Three of them are **depth-first**: they dive all the way down one path before coming back. They differ only in **when you record the node** compared with visiting its two subtrees:

- **Pre-order**: node, then left subtree, then right subtree. (*Pre* = node first.)
- **In-order**: left subtree, then node, then right subtree. (Node *in* the middle.)
- **Post-order**: left subtree, then right subtree, then node. (*Post* = node last.)

The fourth, **level-order**, goes level by level: level 1, then level 2, then level 3, left to right within each level.

For our BST:

\`\`\`text
              50
            /    \\
          30      70
         /  \\    /  \\
       20   40  60   80

pre-order:    50 30 20 40 70 60 80
in-order:     20 30 40 50 60 70 80
post-order:   20 40 30 60 80 70 50
level-order:  50 | 30 70 | 20 40 60 80
\`\`\`

Check pre-order by hand: record 50, then do the whole left subtree in pre-order (record 30, then 20, then 40), then the whole right subtree (70, 60, 80). ✅

Check post-order: left subtree first (20, 40, then 30), right subtree (60, 80, then 70), and the root **last**: 50. ✅

Now look at the in-order line: **20 30 40 50 60 70 80**. Sorted! 🤯 That's not luck, and explaining *why* is a favourite interview question. We'll get there in two steps.`,words:["traversal","depth-first","pre-order","in-order","post-order","level-order"],quiz:{q:"What is the pre-order traversal of: root 8, left child 3, right child 10?",options:["3 8 10","8 3 10","3 10 8"],answer:1,why:"Pre-order records the node first, then the left subtree, then the right: 8, 3, 10. 3 8 10 is in-order and 3 10 8 is post-order."}},{emoji:"🔁",title:"In-order traversal in code",explain:{what:"The recursive in-order function: handle None, visit the left subtree, record the node, visit the right subtree.",how:"Each call returns immediately on None; otherwise it recurses left, appends its own value to the shared list, then recurses right. Moving the append line gives pre-order or post-order.",why:"One small function shape covers three traversals, and in-order on a BST produces the values in sorted order."},body:`\`\`\`python
def inorder(node, out):
    if node is None:              # empty subtree: nothing to visit
        return
    inorder(node.left, out)       # 1. everything smaller
    out.append(node.val)          # 2. this node
    inorder(node.right, out)      # 3. everything larger

result = []
inorder(root, result)
print(result)   # shows: [20, 30, 40, 50, 60, 70, 80]
\`\`\`

Line by line:
- **Base case first:** if this subtree is empty, there's nothing to visit, so just \`return\` (with nothing).
- \`inorder(node.left, out)\`: visit the **whole** left subtree, in in-order, by calling itself.
- \`out.append(node.val)\`: record this node. **\`append\`** adds an item to the end of a list.
- \`inorder(node.right, out)\`: then the whole right subtree.

\`out\` is one list shared by every call, so each call adds its value to the same growing result.

**Pre-order and post-order are the same function with one line moved.** Put the \`append\` line **before** the two recursive calls and you get pre-order. Put it **after** both, and you get post-order. That's it. 🎉

\`\`\`python
def preorder(node, out):
    if node is None:
        return
    out.append(node.val)          # node first
    preorder(node.left, out)
    preorder(node.right, out)
\`\`\`

This is why learning traversals is cheap: one shape, three positions for the "record" line.`,words:["append"],quiz:{q:"You move `out.append(node.val)` to after both recursive calls. Which traversal do you get?",options:["Pre-order","In-order","Post-order"],answer:2,why:"Recording the node after both subtrees means children always come before their parent: left, right, node. That's post-order."}},{emoji:"🧍",title:"Level-order with a queue",explain:{what:"Level-order traversal visits nodes level by level using a queue (first in, first out).",how:"Put the root in a deque. Repeatedly take the front node, record it, and add its children to the back, until the queue is empty.",why:'Because children join behind every node already waiting, each level finishes before the next begins, which is exactly what "level by level" requires.'},body:`Level-order needs a different tool: a **queue**. A queue is a line where items join at the **back** and leave from the **front**, like a queue at a shop. First in, first out. 🧍🧍🧍

Python's **\`deque\`** (said "deck", short for *double-ended queue*) does both in a single quick step. It lives in a **module** (a toolbox of ready-made code) called \`collections\`, which you bring in with **\`import\`**.

\`\`\`python
from collections import deque

def level_order(root):
    out, queue = [], deque([root] if root else [])
    while queue:
        node = queue.popleft()            # oldest node waiting
        out.append(node.val)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return out

print(level_order(root))   # shows: [50, 30, 70, 20, 40, 60, 80]
\`\`\`

- Start with the root in the queue (or an empty queue if there's no tree).
- \`while queue:\` keeps going while anyone is waiting (an empty queue counts as false).
- \`popleft()\` takes the node at the **front**: the one that's waited longest. Record it.
- \`if node.left:\` (a real node counts as true, \`None\` as false): add its children to the **back**.

| step | take from front | record | queue after (front → back) |
|---|---|---|---|
| 1 | 50 | 50 | 30, 70 |
| 2 | 30 | 30 | 70, 20, 40 |
| 3 | 70 | 70 | 20, 40, 60, 80 |
| 4–7 | 20, 40, 60, 80 | ... | (empty) |

Why does it work? Children join **behind** everything already waiting. So all of level 2 is waiting before any of level 3 arrives. A whole level is processed before the next one starts. ✨`,words:["queue","deque","module","import"],quiz:{q:"After processing 50 and 30, what does the queue hold (front to back)?",options:["70, 20, 40","20, 40, 70","60, 80"],answer:0,why:"50's children 30 and 70 were added first. Processing 30 then added 20 and 40 behind 70. So the order is 70, 20, 40."}},{emoji:"🎬",title:"Tracing in-order step by step",explain:{what:"A step-by-step trace of in-order traversal on the seven-node BST, including which calls are paused.",how:"Each call goes as far left as possible, records itself only after its left subtree finishes, then handles its right subtree. Paused calls wait on the call stack.",why:"It makes the left-node-right order concrete, shows the call stack never exceeds the height, and shows the sorted output that the next bite explains."},body:`Let's watch \`inorder\` run on our BST. "Pending" shows calls that are **paused**, waiting for a child call to finish. Python keeps this record of unfinished calls in its **call stack** (oldest first here).

| step | what happens | pending calls | output so far |
|---|---|---|---|
| 1 | visit 50, go left first | 50 | [] |
| 2 | visit 30, go left first | 50, 30 | [] |
| 3 | visit 20, go left: None, return | 50, 30, 20 | [] |
| 4 | record 20, go right: None; 20 done | 50, 30 | [20] |
| 5 | back in 30: record 30, go right | 50, 30 | [20, 30] |
| 6 | visit 40: left None, record 40, right None; done | 50, 30 | [20, 30, 40] |
| 7 | 30 done; back in 50: record 50, go right | 50 | [20, 30, 40, 50] |
| 8 | visit 70, go left | 50, 70 | [20, 30, 40, 50] |
| 9 | visit 60: left None, record 60, right None | 50, 70 | [20, 30, 40, 50, 60] |
| 10 | back in 70: record 70, go right | 50, 70 | [20, 30, 40, 50, 60, 70] |
| 11 | visit 80: record 80; then 80, 70, 50 all finish | none | [20, ..., 80] |

Things to notice:
- 50 is the **first** node visited but only the **fourth** recorded: it waits until its entire left subtree is done.
- The pending list never grows longer than **3**, which is the tree's height. The paused calls always form one path from the root down to where we are. Keep that in mind for the memory cost later. 📚
- The output comes out **sorted**: 20, 30, 40, 50, 60, 70, 80.

Next: *why* it's sorted, in a way you can say out loud in an interview.`,words:["call stack"],quiz:{q:"In the trace, when is 50 recorded?",options:["After its whole left subtree (20, 30, 40) has been recorded","First, because it's the root","Last, after everything else"],answer:0,why:"In-order records a node only after finishing its entire left subtree. So 50 comes after 20, 30 and 40, and before its right subtree."}},{emoji:"🧠",title:"Why in-order of a BST comes out sorted",explain:{what:"The reason in-order traversal of a BST outputs values in ascending order.",how:"In-order emits the whole left subtree, then the node, then the whole right subtree. The BST rule makes the left all smaller and the right all larger, so each node lands between them; the same holds recursively at every node.",why:"It's a classic interview explanation, and it powers problems like finding the k-th smallest value and validating a BST."},body:`Take any node, say **50**. In-order does three things, in this order:

1. visit its **entire left subtree**,
2. record **50**,
3. visit its **entire right subtree**.

The BST rule says every value in 50's left subtree is **smaller** than 50, and every value in its right subtree is **larger**. So 50 is recorded **after every smaller value** below it and **before every larger value** below it. It lands exactly where it belongs in sorted order. 🎯

But the same argument works **inside** the left subtree too. At 30: everything in 30's left subtree (20) is smaller and comes first; everything in its right subtree (40) is larger and comes after. And at 70, and at every node, all the way down to the leaves, where a single value is trivially in order.

Because the BST rule holds **at every node**, and in-order respects it **at every node**, the whole output is in **ascending** order (smallest to largest). ✅

\`\`\`text
in-order(50) = in-order(left of 50)  +  [50]  +  in-order(right of 50)
             = [20, 30, 40]          +  [50]  +  [60, 70, 80]
               all smaller than 50              all larger than 50
\`\`\`

Why does this matter beyond being neat? It's the basis of classic questions:
- **"Find the k-th smallest value in a BST"**: do an in-order traversal and stop at the k-th value recorded.
- **"Is this tree a valid BST?"**: do an in-order traversal and check each value is bigger than the one before.

In an interview, say: *"In-order is left, node, right. The BST rule puts everything smaller on the left and larger on the right, at every node, so each node is emitted after all smaller values and before all larger ones. Applied recursively, that gives ascending order."* 🗣️`,words:["ascending"],quiz:{q:"Which fact, combined with left-node-right order, makes in-order output sorted?",options:["Every node has two children","The tree is balanced","At every node, the whole left subtree is smaller and the whole right subtree is larger"],answer:2,why:"That BST rule, applied at every node, guarantees each value is emitted after all smaller ones and before all larger ones. Balance and child counts don't matter."}},{emoji:"📏",title:"Max depth: a recursive one-liner",explain:{what:"Max depth is 0 for an empty tree, otherwise 1 plus the larger of the two subtree depths.",how:"Return 0 for None. Otherwise compute the left and right depths recursively and return 1 + max(left, right). Answers flow up from the leaves.",why:"It's the classic warm-up tree question and the cleanest example of writing a recursive tree function around the None base case."},body:`The **maximum depth** (height) has a beautifully natural recursive definition:
- An empty tree (\`None\`) has depth **0**.
- Otherwise: **1** (for this node) plus the **larger** of its two subtrees' depths.

\`\`\`python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def max_depth(node):
    if node is None:                 # base case first: the empty tree
        return 0
    left = max_depth(node.left)
    right = max_depth(node.right)
    return 1 + max(left, right)

tree = Node(3, Node(9), Node(20, Node(15), Node(7)))
print(max_depth(tree))   # shows: 3
\`\`\`

This version of \`Node\` accepts children when it's created (\`left=None\` means "no left child unless you say so"), so a whole tree fits in one line. **\`max\`** gives the larger of its inputs.

\`\`\`text
        3
       / \\
      9   20
         /  \\
        15   7
\`\`\`

A call can only return after **both** its children return, so the answers flow **bottom-up**:

| call | left result | right result | returns |
|---|---|---|---|
| max_depth(9) | max_depth(None) = 0 | max_depth(None) = 0 | 1 + max(0, 0) = 1 |
| max_depth(15) | 0 | 0 | 1 |
| max_depth(7) | 0 | 0 | 1 |
| max_depth(20) | 1 (from 15) | 1 (from 7) | 1 + max(1, 1) = 2 |
| max_depth(3) | 1 (from 9) | 2 (from 20) | 1 + max(1, 2) = **3** |

The tree has 3 levels (3 → 20 → 15), so the answer is 3. ✅`,words:["max"],quiz:{q:"What does `max_depth` return for a single node with no children?",options:["0","1","2"],answer:1,why:"Both children are None, each returning 0. The node returns 1 + max(0, 0) = 1. An empty tree (None) would return 0."}},{emoji:"🛑",title:"Why the None base case goes first",explain:{what:"Starting every recursive tree function with `if node is None:` handles both where recursion stops and the empty tree.",how:"Every downward path ends at None, so returning there ends each chain of calls. Its return value (0 for depth or count) is also the right answer for an empty tree, so leaves need no special case.",why:"It removes special cases for leaves and empty input, and putting it before any `node.val` access avoids AttributeError crashes."},body:'Notice that `max_depth` **never asks "is this a leaf?"**. A leaf like 9 simply calls `max_depth` on its two `None` children; each returns 0, and the leaf returns 1. Putting the `None` check first does **two jobs at once**:\n\n1. **It stops the recursion.** Every path down the tree eventually reaches `None`, so every chain of calls ends there.\n2. **It represents the empty tree.** `max_depth(None)` returning 0 is the correct answer for an empty input, so you don\'t need a separate check at the start.\n\nWithout it, you\'d need special cases: *"if the left child exists, recurse on it; if the right child exists, recurse on it; if neither, return 1"*, plus another check for an empty input. More cases, more places to slip. 😵\n\nAnd the order matters. If any line touches `node.val` (or `node.left`) **before** the `None` check, then when `node` is `None` Python stops with an **error** (a message saying an instruction couldn\'t be carried out). This one is **`AttributeError`**: *"None has no attribute called val"*.\n\n```python\ndef count_nodes(node):\n    if node is None:\n        return 0\n    return 1 + count_nodes(node.left) + count_nodes(node.right)\n\nprint(count_nodes(tree))   # shows: 5\n```\n\nSame pattern: an empty tree has 0 nodes; otherwise, count this node plus both subtrees. With the `None` base case first, leaves, one-child nodes and the empty tree are all handled by the **same three lines**. Make it the first line of every recursive tree function. 🛑',words:["error","AttributeError"],quiz:{q:"What happens if a recursive tree function reads `node.val` before checking for None?",options:["When node is None, Python stops with an AttributeError","It works the same","It returns 0 automatically"],answer:0,why:"None has no `val` attribute. Every path eventually reaches a None child, so the function will crash there unless the None check comes first."}},{emoji:"💸",title:"What recursive tree functions cost",explain:{what:"Recursive tree functions take O(n) time and O(h) space, where h is the tree's height.",how:"Each node is visited once (O(n)). The paused calls form one root-to-node path, so the call stack is at most h deep: about log n when balanced, n when degenerate.",why:`Saying "O(h)" and qualifying it is what interviewers want; it also warns you that deep chains can exceed Python's recursion limit of about 1,000.`},body:`**Time.** What do we count? Calls that do real work: one per node, plus a cheap call for each \`None\` link. Each node is visited exactly once, so **time is O(n)**.

**Space.** Recursion uses the call stack. At any moment, the paused calls form **one path** from the root down to the current node (remember: the pending list in the in-order trace never exceeded the height). So the deepest the stack gets is the **height**, h. **Space is O(h).** And h depends on the tree's shape:

- A **balanced** tree keeps its height close to the smallest possible, about **log n**; roughly, the left and right sides of every node are about the same height.
- A **degenerate** tree has only one child per node, so it's a straight chain with height **n**.

| nodes (n) | stack depth if balanced (about log n) | stack depth if degenerate (n) |
|---|---|---|
| 1,000 | about 10 | 1,000 |
| 1 million | about 20 | 1 million |
| 1 billion | about 30 | 1 billion |

And there's a practical trap: Python refuses to nest calls deeper than its **recursion limit**, about **1,000** by default, and stops with a **\`RecursionError\`**. So a degenerate tree with a few thousand nodes crashes a recursive function. 💥 (The fix: write it with a loop and your own list of pending nodes instead of recursion.)

The correct statement, word for word: **"O(n) time and O(h) space, where h is the height: O(log n) if balanced, O(n) if degenerate."**`,words:["O(h)","balanced","degenerate","recursion limit","RecursionError"],quiz:{q:"A degenerate tree (a chain) has 5,000 nodes. What happens if you run recursive max_depth on it in Python?",options:["It returns 5,000 quickly","It returns about 12","It likely crashes with RecursionError, because the call stack would need about 5,000 frames"],answer:2,why:"Space is O(h), and here h = 5,000. That's well past Python's default recursion limit of about 1,000, so it raises RecursionError."}},{emoji:"📉",title:"When a BST stops being fast",explain:{what:"A plain BST degrades to O(n) per operation when it becomes a chain, which happens when you insert already-sorted data.",how:"Each new sorted value is larger than everything before it, so it always goes right. Every node becomes a right child and the height equals n.",why:"Operations cost O(height), so the shape decides the speed, and sorted input (timestamps, counting-up IDs) is common in practice."},body:`BST search, insert and delete each follow one path from the root. What do we count? Comparisons, one per level visited. So each operation costs **O(height)**.

If the tree is balanced, height is about log n: about **20** comparisons for a million nodes. 🎉 But **nothing in plain BST insertion keeps the tree balanced**. Its shape depends entirely on the **order** of insertions.

Insert 10, 20, 30, 40, 50 in **sorted** order:

\`\`\`text
10
  \\
   20
     \\
      30
        \\
         40
           \\
            50
\`\`\`

Each new value is bigger than everything so far, so it goes right, right, right. **Every node is a right child.** The tree is a chain of height **n**. Searching for 50 visits all five nodes.

The tree has become, in effect, a **linked list**: a chain of items each pointing to the next. Every operation is now **O(n)**. That's its **worst case** (the most work it can ever take).

| n | balanced BST search | degenerate BST search |
|---|---|---|
| 1,000 | about 10 | 1,000 |
| 1 million | about 20 | 1 million 🐌 |

Is this just a theoretical worry? No! Sorted or nearly sorted input is **very** common in real life: timestamps, customer IDs that count up 1, 2, 3, ..., names already in alphabetical order. Feed any of those into a plain BST and you get the chain. 😬

(Inserting 5, 4, 3, 2, 1 does the mirror image: every node is a **left** child, also height n.)`,words:["linked list","worst case"],quiz:{q:"You insert 1, 2, 3, ..., 1,000 into an empty plain BST. How many comparisons might a search take?",options:["Up to 1,000","About 10","Exactly 1"],answer:0,why:"Sorted insertion makes a chain of height 1,000, so searching for the last value walks every node. A balanced tree would need about 10."}},{emoji:"🔄",title:"Self-balancing trees to the rescue",explain:{what:"Self-balancing BSTs such as AVL and red-black trees repair their shape after every change so the height stays O(log n).",how:"After an insert or delete, they check whether one side has become too tall and perform rotations, small rearrangements of a few nodes that keep the BST rule but even out the heights.",why:'They guarantee O(log n) operations regardless of insertion order, which is why the plain-BST O(log n) claim needs the words "when balanced".'},body:`The fix is a **self-balancing BST**: a BST that checks its own shape after every insert and delete, and repairs it when one side gets too tall.

The two famous ones:
- **AVL tree** (named after its inventors, Adelson-Velsky and Landis): keeps the heights of every node's left and right subtrees within 1 of each other.
- **Red-black tree**: colours each node red or black and follows colouring rules that keep the longest path at most about twice the shortest.

How do they repair the shape? With **rotations**: small local rearrangements of a few nodes that make one side shorter and the other taller, **while keeping the BST rule**. Here's one rotation fixing a 3-node chain:

\`\`\`text
before (height 3):        after a left rotation (height 2):
10                              20
  \\                            /  \\
   20             ->         10    30
     \\
      30
\`\`\`

Still a valid BST (10 < 20 < 30), but now balanced. 🎉 Applied as needed after each insert or delete, rotations **guarantee the height stays O(log n)**, so every operation stays O(log n), whatever order the data arrives in.

You usually won't be asked to code one in an interview (they're fiddly!), but you **should** know they exist and what they guarantee.

That's why the claim *"BST operations are O(log n)"* must always be **qualified**:

> **"O(h): that's O(log n) when balanced, but O(n) in the worst case for an unbalanced BST, for example after sorted inserts. Self-balancing trees like AVL or red-black guarantee O(log n)."** 🗣️`,words:["self-balancing BST","AVL tree","red-black tree","rotation"],quiz:{q:'Why should you say "O(log n) when balanced" rather than just "O(log n)" for BST search?',options:["Because a plain BST can become a chain (for example from sorted inserts), making search O(n)","Because BSTs are always slow","Because log n is the same as n"],answer:0,why:"Search costs O(height). Only a balanced tree has height about log n; a degenerate one has height n. Self-balancing trees are what guarantee the balanced case."}},{emoji:"🪤",title:"Traps beginners fall into",body:'A **bug** is a mistake in code that makes it do the wrong thing. These are the classic tree bugs:\n\n1. **Checking only immediate children for the BST rule.** The rule covers the **whole subtree**. A value deep in the left subtree must still be smaller than the root.\n2. **Forgetting the `None` base case, or putting it after code that uses `node.val`.** Reading `.val` on `None` raises `AttributeError`. Make the base case the **first line** of every recursive tree function.\n3. **Special-casing leaves instead of `None`.** It adds extra cases and misses the empty tree. Let `None` do the work.\n4. **Saying BST operations are O(log n) with no qualification.** Say *"O(h): O(log n) when balanced, O(n) when degenerate."*\n5. **Claiming recursive traversal needs no extra space, or always O(log n) space.** It uses **O(h)** stack space, which can be O(n).\n6. **Mixing up depth and height conventions.** Say whether you count **nodes** or **edges**.\n7. **Forgetting to re-attach the subtree in recursive insert.** Writing `insert(node.left, val)` without `node.left = ...` loses the new node when the child was `None`.',words:["bug"],quiz:{q:`A candidate's recursive function crashes with "AttributeError: 'NoneType' object has no attribute 'val'". Most likely cause?`,options:["The tree is too big","The None check is missing or comes after a line that reads node.val","They used in-order instead of pre-order"],answer:1,why:"The message means the code tried to read .val on None. Putting `if node is None:` as the first line prevents it."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Trees are among the most common interview topics. **Warm-ups:** maximum depth, **invert** a binary tree (swap every node's left and right children), "are these two trees the same?", and "is this a valid BST?". **Harder:** the **diameter** (the longest path between any two nodes) and the **lowest common ancestor** (the deepest node that has both of two given nodes somewhere below it).

**What to say out loud:**
- *"I'll handle the None case first: it's both where recursion stops and the answer for an empty tree."*
- *"In-order traversal of a BST gives sorted order, because the BST rule holds at every node."*
- *"This visits each node once, so O(n) time, and O(h) stack space where h is the height: O(log n) if balanced, O(n) if it's a chain."*
- *"BST search is O(h). If the data arrives in sorted order, a plain BST becomes a chain, so I'd use a self-balancing tree like AVL or red-black to guarantee O(log n)."*

**Follow-up questions to expect:**
- *"What happens with sorted input?"* The chain, O(n) per operation.
- *"Can you do it without recursion?"* Use a loop with your own list of pending nodes, or a queue for level-order.
- *"What if the tree is a million nodes in a line?"* Recursion would hit Python's limit of about 1,000; switch to a loop.

**Tests to mention:** an empty tree, a single node, a chain leaning left, a chain leaning right, and a full balanced tree. 🧪`,words:["invert","diameter","lowest common ancestor"],quiz:{q:"The interviewer asks for the space cost of your recursive max_depth. Best answer?",options:['"O(1), it only uses a few variables."','"O(n log n)."',`"O(h) for the call stack: O(log n) if the tree is balanced, O(n) if it's a chain."`],answer:2,why:"The paused calls form one root-to-node path, so the stack is as deep as the height. Qualifying it for balanced versus degenerate trees is exactly what's expected."}},{emoji:"🏁",title:"Recap: you can see the forest and the trees",body:`Here's what you now know:

- 🌳 A **tree** has a **root**, **parents** and **children** linked by **edges**, and **leaves** at the bottom. **Height** is the number of levels.
- 📐 A **BST** keeps every value in the **left subtree smaller** and every value in the **right subtree larger**, at **every** node.
- 🚶 **Pre-order**, **in-order** and **post-order** differ only in when the node is recorded; **level-order** uses a **queue**.
- 🧠 **In-order of a BST is sorted**: each node is recorded after all smaller values and before all larger ones, recursively at every level.
- 📉 BST operations cost **O(height)**: O(log n) when **balanced**, O(n) for a **chain**, such as one built from **sorted input**.
- 🔄 **AVL** and **red-black** trees rebalance with **rotations** to keep height O(log n).
- 🛑 Recursive tree functions start with the **\`None\` base case**. Max depth is \`0\` for \`None\`, else \`1 + max(left, right)\`.
- 💸 Visiting every node is **O(n) time** and **O(h) space**.

Next up: the **✅ Check**. Explain these ideas in your own words and see what you've nailed. 🎉`,quiz:{q:"Last one! What does a plain BST become if you insert 1, 2, 3, 4, 5 in that order?",options:["A chain of right children with height 5","A balanced tree of height 3","A tree with 1 at the root and everything on the left"],answer:0,why:"Each value is bigger than all before it, so it always goes right. The result is a chain of height n = 5, and operations become O(n)."}}],glossary:[{term:"tree",meaning:"A way of storing data as a hierarchy: one item at the top branching into more items below, like an org chart."},{term:"binary search tree",meaning:"A binary tree where, at every node, everything in the left subtree is smaller and everything in the right subtree is larger."},{term:"interview",meaning:"Here: a technical job interview, where you solve programming puzzles out loud while an engineer watches and asks questions."},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, written like O(n) or O(log n)."},{term:"n",meaning:"Shorthand for how many items (or nodes) there are."},{term:"O(n)",meaning:"Work that grows in step with n. Twice the items, twice the work."},{term:"O(log n)",meaning:"Work that grows with how many times you can halve n: about 20 for a million."},{term:"log n",meaning:"Short for the logarithm of n: the number of halvings to get from n down to 1."},{term:"logarithm",meaning:"How many times you can halve (or divide) a number before reaching 1. Base 2 is used here."},{term:"list",meaning:"Python's ordinary ordered collection, written with square brackets like [50, 30, 70]."},{term:"sorted",meaning:"In order, smallest to largest."},{term:"binary search",meaning:"Finding a value in a sorted list by checking the middle and keeping only the half it could be in."},{term:"node",meaning:"One box in a tree, holding a value and links to its children."},{term:"value",meaning:"The data a node holds, such as the number 50."},{term:"pointer",meaning:"A link from one node to another, like node.left. Drawn as an arrow or line."},{term:"reference",meaning:"Another word for a pointer: what an attribute like node.left actually holds, a link to another node."},{term:"child",meaning:"A node directly below another node and linked from it."},{term:"parent",meaning:"The node directly above another node, linking down to it. Every node except the root has exactly one."},{term:"root",meaning:"The single node at the top of a tree, with no parent. Every other node is reached from it."},{term:"leaf",meaning:"A node with no children."},{term:"edge",meaning:"The link between a parent and a child."},{term:"None",meaning:`Python's word for "nothing here". A missing child is None.`},{term:"binary tree",meaning:"A tree where every node has at most two children, called left and right."},{term:"subtree",meaning:"A node together with everything below it."},{term:"level",meaning:"How far down a node is. The root is on level 1, its children on level 2, and so on."},{term:"depth",meaning:"The number of nodes on the path from the root down to a node, counting both ends. The root has depth 1."},{term:"height",meaning:"The number of levels in a tree: the depth of its deepest node. An empty tree has height 0."},{term:"max depth",meaning:"Another name for a tree's height, common in interview problems."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"object",meaning:"A piece of data Python keeps in memory, such as a node."},{term:"class",meaning:"A blueprint for making objects of one kind. class Node describes what every node holds."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"function",meaning:"A named, reusable recipe of instructions, run by writing its name with brackets, like search(root, 60)."},{term:"__init__",meaning:"The special set-up function inside a class. Python runs it automatically when a new object is made."},{term:"self",meaning:"Inside a class, the name for the particular object being made or used right now."},{term:"attribute",meaning:"A named slot inside an object, read with a dot, like node.val or node.left."},{term:"variable",meaning:"A name that labels a piece of data, like root."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"BST",meaning:"Short for binary search tree."},{term:"BST rule",meaning:"At every node, every value in the left subtree is smaller and every value in the right subtree is larger."},{term:"duplicate",meaning:"A value that appears more than once."},{term:"while loop",meaning:"A loop that keeps repeating as long as its condition stays true."},{term:"is",meaning:`Python's check for "the very same thing". node is not None means node is a real node.`},{term:"if",meaning:`Python's "only do this when the condition is true".`},{term:"==",meaning:`Python's "are these equal?" check.`},{term:"return",meaning:"Hands a result back from a function and stops the function."},{term:"True",meaning:"Python's word for yes."},{term:"else",meaning:'The "otherwise" part: what to do when the if condition is false.'},{term:"False",meaning:"Python's word for no."},{term:"recursion",meaning:"A function solving a problem by calling itself on a smaller version of the same problem."},{term:"recursive",meaning:"Describes a function that uses recursion, meaning it calls itself."},{term:"base case",meaning:"The smallest version of the problem, answered directly so the recursion stops. For trees, usually node is None."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop written for v in items: that runs the indented lines once for each item."},{term:"traversal",meaning:"Visiting every node in a tree exactly once, in some order."},{term:"depth-first",meaning:"Traversals that dive all the way down one path before coming back: pre-order, in-order and post-order."},{term:"pre-order",meaning:"Traversal order: node, then left subtree, then right subtree."},{term:"in-order",meaning:"Traversal order: left subtree, then node, then right subtree. On a BST it gives sorted order."},{term:"post-order",meaning:"Traversal order: left subtree, then right subtree, then node."},{term:"level-order",meaning:"Traversal that visits level 1, then level 2, and so on, left to right within each level."},{term:"append",meaning:"Add an item to the end of a list (or the back of a deque)."},{term:"queue",meaning:"A line where items join at the back and leave from the front: first in, first out."},{term:"deque",meaning:'Short for "double-ended queue" (said "deck"). A Python collection that adds or removes at either end in one quick step.'},{term:"module",meaning:"A toolbox of ready-made code you can load into your program."},{term:"import",meaning:"The Python word that loads tools from a module, like from collections import deque."},{term:"call stack",meaning:"Python's record of every function call that has started but not finished."},{term:"ascending",meaning:"Going up: smallest first, largest last."},{term:"max",meaning:"A Python tool that gives the largest of its inputs: max(1, 2) is 2."},{term:"error",meaning:"A message the computer gives when an instruction can't be carried out. The program stops unless the error is handled."},{term:"AttributeError",meaning:"The error Python raises when you ask for an attribute something doesn't have, such as None.val."},{term:"O(h)",meaning:"Work or memory that grows with the tree's height h. For recursive tree functions, the call stack is O(h)."},{term:"balanced",meaning:"A tree whose height stays close to the smallest possible, about log n; left and right sides are roughly equal everywhere."},{term:"degenerate",meaning:"A tree where every node has only one child, so it is a straight chain with height n."},{term:"recursion limit",meaning:"The deepest Python lets calls nest, about 1,000 by default."},{term:"RecursionError",meaning:"The error Python raises when calls nest deeper than the recursion limit."},{term:"linked list",meaning:"A chain of items where each one points to the next. A degenerate tree behaves like one."},{term:"worst case",meaning:"The most work an operation can ever take on an input of size n."},{term:"self-balancing BST",meaning:"A BST that repairs its own shape after every insert and delete so its height stays O(log n)."},{term:"AVL tree",meaning:"A self-balancing BST that keeps every node's left and right subtree heights within 1 of each other."},{term:"red-black tree",meaning:"A self-balancing BST that colours nodes red or black and follows rules that keep it roughly balanced."},{term:"rotation",meaning:"A small local rearrangement of a few nodes that changes a tree's shape while keeping the BST rule."},{term:"bug",meaning:"A mistake in code that makes it do the wrong thing or crash."},{term:"invert",meaning:"Swap every node's left and right children, producing a mirror image of the tree."},{term:"diameter",meaning:"The number of edges on the longest path between any two nodes of a tree."},{term:"lowest common ancestor",meaning:"For two nodes, the deepest node that has both of them somewhere below it (a node counts as below itself)."}]};export{e as default};
