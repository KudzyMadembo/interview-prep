const e={id:"trees-bfs-dfs-templates",unitId:"trees",order:2,title:"BFS and DFS traversals, recursion templates",summary:"Almost every binary tree question is a traversal plus a small calculation at each node, so the skill is choosing the right traversal and writing it without thinking. This lesson gives you the recursive depth-first template, the iterative stack versions interviewers ask for when recursion is not allowed, and the breadth-first level-by-level template. It also explains why the space cost is O(height) rather than O(log n), and how to pick the traversal from the wording of the question.",keyPoints:["Recursive DFS template: if node is None return a base value; recurse left; recurse right; combine. Pre-, in- and post-order differ only in where the work happens.","Subtree properties such as height, balance and diameter need post-order: compute both children first, then combine (max depth is 1 + max(left, right)).","BFS uses a deque; taking a snapshot of the queue length at the start of each round processes exactly one level per round.","Choose by wording: 'per level', 'nearest' or 'minimum depth' suggests BFS; 'height', 'path', 'balanced' or 'subtree' suggests DFS. Both are O(n) time.","Iterative pre-order pops a node, records it, then pushes right then left; iterative in-order must push the whole left spine first, pop, record, then move to the right child.","DFS space is O(h) for tree height h: O(log n) only if balanced, O(n) if skewed. Python's recursion limit of about 1,000 makes iterative versions matter.","When the answer is a best value anywhere in the tree (like diameter), return what the parent needs and track the best separately."],body:"",resources:[{title:"NeetCode: Binary Tree Level Order Traversal",url:"https://neetcode.io/problems/level-order-traversal-of-binary-tree",type:"practice",free:!0},{title:"Tech Interview Handbook: Tree cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/tree/",type:"article",free:!0},{title:"Real Python: Recursion in Python",url:"https://realpython.com/python-recursion/",type:"article",free:!0},{title:"GeeksforGeeks: Tree traversals",url:"https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/",type:"article",free:!0}],video:{youtubeId:"gm8DUJJhmY4",title:"Binary tree traversal: Preorder, Inorder, Postorder",channel:"mycodeschool"},check:[{q:"You are asked for the maximum depth of a binary tree and, separately, for the values at each level. Explain which traversal you would reach for in each case and why the order matters.",rubric:["Depth is a subtree property, so post-order DFS: compute left and right depths first, then combine with 1 + max.","Per-level output means BFS with a deque, snapshotting the queue length so each loop iteration handles exactly one level.","The choice is driven by the question's wording ('per level' or 'nearest' versus 'height', 'path', 'subtree').","Both visit every node once, so time is O(n); the difference is in what state you carry, not in cost."]},{q:"An interviewer says 'now do it without recursion'. Walk through how the iterative in-order traversal works and why it needs a different shape from the iterative pre-order version.",rubric:["Pre-order can push the node and then its children because the node is processed immediately on pop.","In-order must defer the node until its whole left spine has been visited, so you push all left children first, pop, process, then move to the right child.","The explicit stack replaces the call stack, so space is still O(h) for tree height h.","Knowing both shows the interviewer you understand what the recursion was doing, not just the template."]},{q:"Why is it misleading to say the space complexity of a recursive tree DFS is O(log n), and what should you say instead?",rubric:["Recursion depth equals the height of the tree, not log of the node count in general.","O(log n) only holds for a balanced tree; a skewed tree degenerates to a linked list and depth becomes O(n).","State it as O(h) and then name both cases explicitly so the interviewer hears you know the worst case.","Deep recursion can also hit Python's recursion limit around 1,000, which is why iterative versions matter."]}],bites:[{emoji:"🏢",title:"Corridor by corridor, or floor by floor?",body:`You have to inspect **every room** in a big office building. Two ways to do it:

- 🚶 **Corridor by corridor.** Pick a corridor and follow it all the way to the end, checking every room on the way. Then back up to the last junction and take the next corridor.
- 🛗 **Floor by floor.** Check every room on the ground floor, then every room on the first floor, then the second.

Both visit every room exactly once. But if your boss asks *"how many rooms are on each floor?"*, floor by floor answers it naturally, while the corridor approach leaves you counting across floors. And if your boss asks *"what's the longest corridor?"*, following corridors to their ends is exactly what you need.

**Trees** (data arranged like a family tree: one item at the top, branching into more items below) work the same way. Almost every tree question in a coding **interview** (a job interview where you solve programming puzzles out loud), like *"maximum depth"*, *"values on each level"*, *"is this tree balanced?"*, *"longest path"*, is really a **traversal** (a way of visiting every item once) plus a small piece of extra work at each item.

People who struggle with tree questions usually struggle with the *visiting* part: they reinvent it every time and trip over details. People who do well have **two or three templates** memorised and only think about the extra work. 🧠

**By the end you'll be able to:**
- write the "corridor" template (depth-first) and adapt it by changing two lines,
- write the "floor" template (breadth-first),
- rewrite them without recursion when an interviewer asks,
- pick the right one from the wording of the question,
- and state the time and memory costs correctly.`,words:["tree","interview","traversal"],quiz:{q:"Your boss asks for the number of rooms on each floor. Which approach fits naturally?",options:["Corridor by corridor","Floor by floor","Neither can answer it"],answer:1,why:"Floor by floor finishes one whole floor before starting the next, so counting per floor is automatic. Corridor-following jumps between floors."}},{emoji:"🌳",title:"Tree words you need",explain:{what:"The vocabulary of trees: nodes linked from parent to child, starting at a root and ending at leaves; height is the number of levels.",how:"Each node holds a value and left/right links (None when missing). Follow links down from the root to reach everything; count the nodes on the longest root-to-leaf path to get the height.",why:"Every template in this lesson is described in these words, and height in particular decides the memory cost."},body:`- **Node**: one item in the tree. It holds a **value** (the data, like 5) and links to up to two other nodes, called \`left\` and \`right\`.
- **Child** and **parent**: if a node links down to another, the lower one is its **child** and the upper one is its **parent**.
- **Root**: the top node, with no parent. All other nodes are reached from it.
- **Leaf**: a node with no children.
- **\`None\`**: Python's word for *"nothing here"*. A missing child is \`None\`, and so is an empty tree.
- **Binary tree**: a tree where each node has at most two children (left and right).
- **Subtree**: a node plus everything below it.
- **Level**: how far down a node is. The root is level 1, its children level 2, and so on.
- **Height**, written **h**: the number of levels, which is the number of nodes on the longest path from the root down to a leaf. An empty tree has height 0.

Our example tree for the whole lesson:

\`\`\`text
level 1:        1
               / \\
level 2:      2   3
             / \\    \\
level 3:    4   5    6
\`\`\`

The root is 1. Node 2 is the parent of 4 and 5. Node 3 has **no left child** and a right child, 6. The leaves are 4, 5 and 6. The subtree at 2 is {2, 4, 5}. The height is 3.

Keep this picture handy; every trace in this lesson uses it. 📌`,words:["node","value","child","parent","root","leaf","None","binary tree","subtree","level","height"],quiz:{q:"In the example tree, what is node 3's left child?",options:["6","None","2"],answer:1,why:'3 has only a right child, 6. Its left link is None, which is how Python says "nothing here". That one missing child matters in several traces.'}},{emoji:"🧱",title:"Building the example tree in Python",explain:{what:"A Node class with val, left and right attributes, and the example tree built from it in one line.",how:"Node(val, left, right) runs __init__, which stores the value and the two children (None by default). Nesting calls builds the tree from the leaves up.",why:"Every function in this lesson takes the root of this tree and follows its left and right attributes."},body:'**Code** is a set of instructions for a computer. We write ours in **Python**, which reads almost like English.\n\nA node is an **object** (a piece of data Python keeps in memory) made from a **class**: a blueprint for making objects of one kind.\n\n```python\nclass Node:\n    def __init__(self, val, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\nroot = Node(1, Node(2, Node(4), Node(5)), Node(3, None, Node(6)))\nprint(root.left.right.val)   # shows: 5\n```\n\nLine by line:\n- `class Node:` starts a blueprint called `Node`.\n- `def` creates a **function**: a named, reusable recipe. `__init__` is a special one that Python runs automatically whenever you write `Node(...)`, to set up the new node.\n- `self` means *"the node being made right now"*.\n- `left=None, right=None` are **default values**: if you don\'t give a child, it\'s `None`.\n- `self.val = val` and friends store the inputs. A named slot inside an object, like `val` or `left`, is an **attribute**, read with a dot.\n- `root = ...` builds the whole tree in one line, from the inside out: `Node(4)` and `Node(5)` become the children of `Node(2, ...)`, and so on. A label like `root` is a **variable**: a name for a piece of data.\n- `root.left.right.val`: go to the root (1), then its left child (2), then that node\'s right child (5), and read the value. `print(...)` shows it. Anything after `#` is a **comment**, a note for humans the computer ignores.\n\nNotice `Node(3, None, Node(6))`: we pass `None` on purpose to say *"3 has no left child"*. 🌱',words:["code","Python","object","class","def","function","__init__","self","default value","attribute","variable","print","comment"],quiz:{q:"What does `root.right.right.val` give?",options:["6","3","None"],answer:0,why:"root.right is node 3, and node 3's right child is 6. So the value is 6. root.right.left would be None."}},{emoji:"📈",title:"Big-O, height and shape",explain:{what:"Big-O measures how work grows; for trees, the height h depends on shape: about log n when balanced, n when skewed.",how:"Each level of a balanced tree doubles in size, so n nodes fit in about log n levels. A skewed tree puts one node per level, so h = n, like a linked list.",why:"Traversal memory grows with h, so knowing h can be anywhere from log n to n is what lets you state the cost correctly."},body:`To compare approaches, programmers count steps and ask how they **grow** with the input. That's **Big-O** (said "big oh"). **n** means the number of nodes.

- **O(n)**: work grows in step with n. Visiting every node once is O(n).
- **O(h)**: work or memory that grows with the tree's **height**.
- **O(log n)**: grows with **log n**, short for the **logarithm** of n: how many times you can halve n before reaching 1 (about 10 for a thousand, 20 for a million).

How big is h? It depends on the tree's **shape**:

- A **balanced** tree is bushy: its height is close to the smallest possible. Each level holds twice as many nodes as the one above (1, 2, 4, 8 ...), so h is about **log n**.
- A **skewed** tree (also called **degenerate**) has one child per node: a straight line. Its height is **n**.

\`\`\`text
balanced (7 nodes, h = 3)        skewed (4 nodes, h = 4)
        4                        1
      /   \\                       \\
     2     6                       2
    / \\   / \\                       \\
   1   3 5   7                       3
                                      \\
                                       4
\`\`\`

A skewed tree is really just a **linked list** in disguise: a chain of items where each one points to the next. 🐍

| n | h if balanced | h if skewed |
|---|---|---|
| 1,000 | about 10 | 1,000 |
| 1 million | about 20 | 1 million |
| 1 billion | about 30 | 1 billion |

Remember this table. It's the key to answering *"how much memory does your traversal use?"* correctly, which most candidates get wrong.`,words:["Big-O","n","O(n)","O(h)","O(log n)","log n","logarithm","balanced","skewed","degenerate","linked list"],quiz:{q:"A skewed tree has 1 million nodes. What is its height?",options:["About 20","About 1,000","1 million"],answer:2,why:"Skewed means one node per level, a straight chain, so the height equals n. About 20 would be a balanced tree of the same size."}},{emoji:"🧭",title:"Two ways to visit: DFS and BFS",explain:{what:"DFS goes as deep as possible down one path before backing up; BFS visits all nodes on one level before the next.",how:"On the example tree, DFS can visit 1, 2, 4, 5, 3, 6, while BFS visits 1, 2, 3, 4, 5, 6. Both touch every node once.",why:"Both cost O(n) time, but DFS finishes subtrees first (good for heights and paths) and BFS finishes levels first (good for per-level and nearest questions)."},body:`The two families of traversal are the two building inspections:

**Depth-first search (DFS)** 🚶: go as **deep** as possible down one path before backing up and trying the next. Corridor by corridor. On our tree, DFS might visit 1, then 2, then 4 (bottom!), back up to 5, then back up and over to 3, then 6.

**Breadth-first search (BFS)** 🛗: visit **all** nodes on one level before moving to the next. Floor by floor. On our tree: 1, then 2 and 3, then 4, 5 and 6.

\`\`\`text
        1             DFS order:  1 2 4 5 3 6   (dives down first)
       / \\            BFS order:  1 2 3 4 5 6   (level by level)
      2   3
     / \\    \\
    4   5    6
\`\`\`

("Search" is a slightly misleading name: here both mean "visit every node in a particular order".)

Both visit every node **exactly once**, so both take **O(n) time**. The difference isn't speed. It's:
- **what order** the answers become available in, and
- **what you have to remember** along the way.

DFS naturally answers questions about **paths and subtrees** (height, longest path, is it balanced?), because it finishes a whole subtree before moving on. BFS naturally answers questions about **levels and nearness** (values per level, the nearest leaf), because it finishes a whole level before moving on.

Next: DFS, the most common template, built on recursion. 🪆`,words:["depth-first search","DFS","breadth-first search","BFS"],quiz:{q:"Which order is breadth-first on the example tree?",options:["1 2 4 5 3 6","4 5 2 6 3 1","1 2 3 4 5 6"],answer:2,why:"BFS visits level 1 (1), then level 2 (2, 3), then level 3 (4, 5, 6). The first option is a depth-first order."}},{emoji:"🪆",title:"Recursion in one minute",explain:{what:"Recursion: a function calling itself on smaller pieces, stopping at a base case; Python remembers paused calls on the call stack.",how:"count(node) returns 0 for None, otherwise 1 plus count of the left subtree plus count of the right. Each paused call waits on the call stack until its children answer.",why:"Trees are made of smaller trees, so recursion fits them naturally, and the call stack's height (at most h) is what DFS costs in memory."},body:`DFS is most naturally written with **recursion**: a function that solves a problem by calling **itself** on a smaller part of it. A function that does this is called **recursive**. The smallest part, answered directly without calling itself again, is the **base case**. 🪆 (Think Russian dolls: open one, find a smaller one inside, repeat until the tiny solid one.)

For trees this fits perfectly: a tree is a node plus two smaller trees (its subtrees).

\`\`\`python
def count(node):
    if node is None:
        return 0
    return 1 + count(node.left) + count(node.right)

print(count(root))   # shows: 6
\`\`\`

- **\`if\`** runs its indented line only when the condition is true. **\`is\`** asks "is this the very same thing?", so \`node is None\` means "this is an empty tree".
- Base case: an empty tree has 0 nodes, so **\`return\`** 0 (hand back 0 and stop this call).
- Otherwise: this node (1), plus however many are in the left subtree, plus however many are in the right.

While a call waits for its children's answers, it's **paused**. Python keeps a record of all paused, unfinished calls in its **call stack**. At any moment, the paused calls form the path from the root down to wherever we are. So the call stack is at most **h** calls tall. Hold on to that: it's the whole story of DFS memory. 📚`,words:["recursion","recursive","base case","if","is","return","call stack"],quiz:{q:"What does `count(Node(9))` (a single node with no children) return?",options:["0","2","1"],answer:2,why:"Both children are None, so both calls return 0. The node returns 1 + 0 + 0 = 1."}},{emoji:"🧩",title:"The DFS template",explain:{what:"The recursive DFS template: return a base value for None, recurse left, recurse right, combine.",how:"Pick BASE as the answer for an empty tree and write combine to build a node's answer from its value and its subtrees' answers. Everything else stays fixed.",why:"It turns most tree questions into two small decisions, and handling None first removes special cases for leaves and empty trees."},body:`Almost every recursive tree function has the **same skeleton**. It's a **template**: a fixed shape you fill in.

\`\`\`python
def dfs(node):
    if node is None:
        return BASE                 # answer for an empty tree
    left = dfs(node.left)           # answer for the left subtree
    right = dfs(node.right)         # answer for the right subtree
    return combine(node, left, right)
\`\`\`

(This is a shape, not finished code: you replace \`BASE\` and \`combine\` for each problem.)

Line by line:
- **\`if node is None: return BASE\`**. Every path down the tree eventually hits \`None\`, so this is where recursion stops. \`BASE\` is the correct answer for an empty tree. Bonus: you never need a separate *"is this a leaf?"* check, because a leaf just calls \`dfs\` on two \`None\` children.
- **The two recursive calls** *trust* that \`dfs\` correctly answers the question for each subtree. This trust is the heart of recursion: you only write what to do at **one** node. 🤝
- **\`combine\`** builds this node's answer from its value and the two subtree answers.

Fill in two blanks, get a classic answer:

| question | BASE | combine |
|---|---|---|
| maximum depth | 0 | 1 + max(left, right) |
| sum of values | 0 | node.val + left + right |
| count of nodes | 0 | 1 + left + right |
| count of leaves | 0 | 1 if the node has no children, else left + right |

**\`max\`** gives the larger of its inputs, so \`max(2, 1)\` is 2.

So when you see a new tree question, ask just two things: *"What's the answer for an empty tree?"* and *"How do I combine my children's answers with my own value?"* 🎯`,words:["template","combine","max"],quiz:{q:"To compute the sum of all values, what should BASE be?",options:["0","1","None"],answer:0,why:"An empty tree contributes nothing to a sum, so 0. combine is then node.val + left + right."}},{emoji:"🔀",title:"Where the work goes: pre-, in- and post-order",explain:{what:"Pre-order, in-order and post-order are the same DFS with the work placed before, between or after the two recursive calls.",how:"Pre-order: node, left, right. In-order: left, node, right. Post-order: left, right, node. On the example: 1 2 4 5 3 6, 4 2 5 1 3 6, 4 5 2 6 3 1.",why:"Choosing correctly matters: post-order for answers built from subtrees, pre-order for passing information down, in-order for sorted BST values."},body:`The template does its work **after** both recursive calls. That's called **post-order**: left, right, then the node. But you can also do the work **before** the calls, or **between** them:

- **Pre-order**: node, then left, then right.
- **In-order**: left, then node, then right.
- **Post-order**: left, then right, then node.

On our tree, if the "work" is writing down the value:

\`\`\`text
pre-order:   1 2 4 5 3 6
in-order:    4 2 5 1 3 6
post-order:  4 5 2 6 3 1
\`\`\`

Check post-order: node 2 is written only after 4 and 5; node 1 only after **everything** else. ✅

**Which do you want?**
- **Post-order** when a node's answer **depends on its subtrees' answers**: height, balance, diameter, subtree sums. You can't know a node's height until you know its children's heights. ⬆️
- **Pre-order** when you pass information **down** or build something top-down: copying a tree, carrying a running total from the root, or when you **serialise** a tree (write it out as text to save or send). ⬇️
- **In-order** when the tree is a **binary search tree**, or **BST** (every node's left subtree holds smaller values and its right subtree larger ones), and you need the values **in sorted order**. ↔️

Same three lines of recursion; the only difference is **where** the work line sits. 🎉`,words:["post-order","pre-order","in-order","serialise","binary search tree","BST"],quiz:{q:"You need each node's height, which depends on its children's heights. Which order?",options:["Pre-order","In-order","Post-order"],answer:2,why:"A node's height needs both children's heights first, so the work must happen after both recursive calls: post-order."}},{emoji:"🎬",title:"Worked example: max depth (post-order)",explain:{what:"A step-by-step trace of max depth on the example tree, showing answers flowing up from the leaves.",how:"Leaves return 1 + max(0, 0) = 1; node 2 returns 1 + max(1, 1) = 2; node 3 returns 1 + max(0, 1) = 2; the root returns 1 + max(2, 2) = 3.",why:"It shows why depth needs post-order (children first), and how the None base case quietly handles one-child nodes."},body:`\`\`\`python
def max_depth(node):
    if node is None:
        return 0
    left = max_depth(node.left)
    right = max_depth(node.right)
    return 1 + max(left, right)

print(max_depth(root))   # shows: 3
\`\`\`

It's the template with BASE = 0 and combine = 1 + max(left, right). Each call finishes only **after** both its children finish, so results arrive **bottom-up**:

| order finished | call | left | right | returns |
|---|---|---|---|---|
| 1 | max_depth(4) | 0 (None) | 0 (None) | 1 |
| 2 | max_depth(5) | 0 | 0 | 1 |
| 3 | max_depth(2) | 1 | 1 | 2 |
| 4 | max_depth(6) | 0 | 0 | 1 |
| 5 | max_depth(3) | 0 (no left child) | 1 | 2 |
| 6 | max_depth(1) | 2 | 2 | 3 |

The answer is **3**: three levels. ✅

Notice row 5. Node 3's left child is \`None\`, which returns 0. No special code for "only one child" was needed; the \`None\` base case handled it.

This is post-order because node 2's answer needs both 4's and 5's answers first, and node 1's answer needs 2's and 3's. Depth is a **subtree property**: it's built from the answers below.

**Cost.** Each node is visited once: **O(n) time**. The paused calls never exceed the height (here 3): **O(h) space**. 💡`,quiz:{q:"In the trace, what does max_depth(3) return, and why?",options:["1, because it has one child","3, because it's on level 2","2: its left is 0 (None), its right is 1 (node 6), and 1 + max(0, 1) = 2"],answer:2,why:"The missing left child returns 0 and the leaf 6 returns 1, so node 3 returns 1 + 1 = 2."}},{emoji:"🧍",title:"Queues and deques: the BFS tool",explain:{what:"A queue is first in, first out; Python's deque adds at the back with append and removes from the front with popleft, each in one quick step.",how:"BFS keeps waiting nodes in a deque: take from the front, add children at the back. Children always wait behind the rest of the current level.",why:"That ordering is what makes BFS go level by level, and deque avoids the slow shifting a plain list's pop(0) would cause."},body:`BFS needs a different tool from recursion: a **queue**. A queue is a line where the **first** item added is the **first** removed, like a queue at a shop. 🧍🧍🧍 New arrivals join at the **back**; the next person served leaves from the **front**.

Why a queue for BFS? Because children of level-2 nodes join the back of the line **behind** every level-2 node still waiting. So a whole level is served before the next level starts. That's exactly "floor by floor".

Python's best queue is the **\`deque\`** (said "deck", short for *double-ended queue*). It lives in a **module** (a toolbox of ready-made code) called \`collections\`, which you bring in with **\`import\`**:

\`\`\`python
from collections import deque

q = deque([1])
q.append(2)
q.append(3)
print(q.popleft(), list(q))   # shows: 1 [2, 3]
\`\`\`

- \`deque([1])\` makes a queue holding 1.
- **\`append\`** adds an item at the **back**.
- **\`popleft\`** removes and returns the item at the **front**.

Both take a single quick step, however long the queue is.

⚠️ Don't use an ordinary Python list as a queue! A list's \`pop(0)\` removes the front item but then has to **shift every other item** one place forward. With n items that's n shifts for every removal, which makes BFS painfully slow on big trees. \`deque.popleft()\` has no shifting at all. 🏎️`,words:["queue","deque","module","import","append","popleft"],quiz:{q:"A deque holds [2, 3]. You append 4, then call popleft. What is returned?",options:["4","3","2"],answer:2,why:"popleft removes from the front, and 2 has been waiting longest. 4 joined at the back, so it comes out last."}},{emoji:"📸",title:"Level-order BFS with the snapshot trick",explain:{what:"Level-order BFS: a while loop over levels, and inside it a for loop that takes exactly len(q) nodes, the size of the queue at the start of the level.",how:"Measure len(q) once at the start of each pass (the snapshot), pop that many nodes, record their values into one list, and append their children for the next pass.",why:'The snapshot is what separates the levels, turning a plain BFS into one that answers "per level" questions directly.'},body:`Goal: return the values **on each level**, as a list of lists: \`[[1], [2, 3], [4, 5, 6]]\`.

\`\`\`python
from collections import deque

def level_order(root):
    out = []
    q = deque([root] if root else [])
    while q:
        level = []
        for _ in range(len(q)):          # snapshot: exactly the nodes on this level
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        out.append(level)
    return out

print(level_order(root))   # shows: [[1], [2, 3], [4, 5, 6]]
\`\`\`

Line by line:
- \`deque([root] if root else [])\`: start with the root in the queue, or an empty queue if there's no tree.
- A **while loop** repeats while its condition is true. \`while q:\` means "while the queue isn't empty". Each pass handles **one level**.
- A **for loop** runs its indented lines once per item. **\`range(len(q))\`** produces 0, 1, ... up to the queue's length minus 1. **\`len\`** gives how many items are in the queue. \`_\` is a name meaning *"I don't need this counter"*.
- **The key trick: the snapshot.** At the start of a pass, the queue holds **exactly** the nodes on the current level. \`len(q)\` is worked out **once**, before the inner loop starts. So even though we add children during the loop, we only take out the nodes that were there at the start. That length is the **snapshot**. 📸
- Each taken node is recorded in \`level\`, and its children join the back for the next pass. \`if node.left:\` is true for a real node, false for \`None\`.
- After the inner loop, the whole level goes into \`out\`.

Without the snapshot, you'd just get one long line of values with no idea where each level ends.`,words:["while loop","for loop","range","len","snapshot"],quiz:{q:"Why is `len(q)` taken before the inner loop instead of checked as the loop runs?",options:["Because children are being added during the loop; the snapshot stops us from taking next-level nodes too early","It makes the code shorter","Python requires it"],answer:0,why:"At the start of the pass, the queue holds exactly the current level. Children appended during the loop belong to the next level, so we only take the original count."}},{emoji:"🎬",title:"Watch BFS run, and its many uses",explain:{what:"A trace of level-order BFS on the example tree, plus small variations that answer related questions.",how:"Each pass takes exactly the snapshot count of nodes, records them as one level, and queues their children. Keeping only the last value of each level gives the right side view; stopping at the first leaf gives minimum depth.",why:"One template answers a whole family of per-level and nearest questions, and BFS's level-by-level order lets nearest-leaf questions stop early."},body:`| pass | queue at start | len snapshot | taken in order | children added | level recorded |
|---|---|---|---|---|---|
| 1 | [1] | 1 | 1 | 2, 3 | [1] |
| 2 | [2, 3] | 2 | 2, then 3 | 4, 5, then 6 | [2, 3] |
| 3 | [4, 5, 6] | 3 | 4, 5, 6 | none | [4, 5, 6] |
| 4 | [] | - | loop ends | - | - |

Result: \`[[1], [2, 3], [4, 5, 6]]\`. ✅ In pass 2, the queue grows to [3, 4, 5] after taking 2, but the snapshot said 2, so we take only 2 and 3 and leave 4, 5, 6 for pass 3.

**Small changes to this loop answer many questions:**
- **Right side view** (what you'd see standing to the right of the tree): the **last** value of each level. Change \`out.append(level)\` to \`out.append(level[-1])\` (\`[-1]\` means "the last item"). For our tree: \`[1, 3, 6]\`.
- **Level averages**: \`sum(level) / len(level)\` for each level.
- **Minimum depth** (how many levels down the **nearest** leaf is): the pass number when you first take out a leaf. BFS reaches the nearest leaf first, so you can **stop early**. For our tree, the first leaf (4) appears in pass 3.
- **Zigzag order**: reverse every other level.

**Cost.** Every node is added and taken out once: **O(n) time**. Memory is the most nodes in the queue at once, which is the width of the widest level. 📐`,words:["right side view","minimum depth"],quiz:{q:"What does the right side view return for the example tree?",options:["[1, 2, 4]","[6, 3, 1]","[1, 3, 6]"],answer:2,why:"Take the last value on each level: level 1 is [1], level 2 is [2, 3], level 3 is [4, 5, 6]. Last values: 1, 3, 6."}},{emoji:"🗺️",title:"Choosing DFS or BFS from the wording",explain:{what:"A guide for picking DFS or BFS (and which DFS order) from the words in a tree question.",how:"Level and nearness words point to BFS; height, path, balance and subtree words point to post-order DFS; sorted-BST points to in-order; build or pass-down points to pre-order.",why:"Both cost O(n) time, so the right choice is about the order answers arrive in. Naming the choice and the reason before coding shows the interviewer clear thinking."},body:`Both visit every node once, so both are **O(n) time**. The choice is about **what state you carry** and **in what order answers become available**, not about cost. So read the question's wording for clues:

| the question mentions... | reach for... | why |
|---|---|---|
| "per level", "level by level", "right side view" | **BFS** | finishes one level before the next |
| "nearest", "minimum depth", "shortest" | **BFS** | reaches the closest nodes first, can stop early |
| "height", "depth", "balanced", "diameter" | **DFS, post-order** | the answer is built from both subtrees' answers |
| "path sum", "same tree", "subtree" | **DFS** | follows whole paths and subtrees |
| "sorted" on a BST | **in-order DFS** | left-node-right gives sorted order |
| "serialise", "copy", "pass a value down from the root" | **pre-order DFS** | handles each node before its children |

Example: *"Return the maximum depth"* → depth is a subtree property → post-order DFS: get left and right depths, return 1 + the larger. *"Return the values on each level"* → BFS with a deque and the length snapshot.

Saying your choice out loud **before** writing code is itself a signal of skill: 🗣️

> *"This asks for something per level, so I'll use BFS with a deque, snapshotting the queue length so each pass is exactly one level."*

> *"Depth is a property of subtrees, so post-order DFS."*`,quiz:{q:'"Find the minimum depth: the number of levels down to the nearest leaf." Which traversal fits best?',options:["BFS, because it reaches the nearest leaf first and can stop there","Post-order DFS, always","In-order DFS"],answer:0,why:"BFS goes level by level, so the first leaf it meets is the nearest one, and it can stop immediately. DFS would have to explore everything to be sure."}},{emoji:"🏆",title:"Global answers: return one thing, track another",explain:{what:"For best-anywhere answers like the diameter, the recursive function returns what the parent needs (height) and updates a separate best-so-far.",how:"At each node, compute left and right heights, update best with left + right (the longest path bending here), then return 1 + max(left, right).",why:"The parent needs a height, not a diameter, so mixing the two up gives wrong answers. Separating them is the trick behind many hard tree questions."},body:"Some questions want the best value found **anywhere** in the tree, not just at the root. The **diameter** is the number of **edges** (parent-child links) on the longest path between **any** two nodes.\n\nThink about one node. The longest path that **bends** at that node goes down its left side and down its right side, so its length is **left height + right height**. But the node's **parent** doesn't want the diameter; it needs the node's **height** to do its own calculation. 🤔\n\nSo the function must **return one thing** (height, for the parent) while **remembering another** (the best diameter so far):\n\n```python\ndef diameter(root):\n    best = 0\n    def height(node):\n        nonlocal best\n        if node is None:\n            return 0\n        l = height(node.left)\n        r = height(node.right)\n        best = max(best, l + r)       # longest path bending at this node\n        return 1 + max(l, r)          # what the parent needs\n    height(root)\n    return best\n\nprint(diameter(root))   # shows: 4\n```\n\nLine by line:\n- `best = 0` lives in the outer function.\n- `height` is a function **inside** `diameter`. **`nonlocal best`** lets it update the outer function's `best` (without it, `best = ...` would create a separate new variable inside `height`).\n- The body is the post-order max-depth template, plus one extra line: `best = max(best, l + r)` checks the path bending here.\n- It returns `1 + max(l, r)`: the height, for the parent.\n- Finally `diameter` returns `best`, not the root's height.\n\nThe most common bug: returning `best` (or `l + r`) up the tree instead of the height. Say it out loud: *\"the function returns what the parent needs, and the best is tracked separately.\"* 🗣️",words:["diameter","edge","nonlocal"],quiz:{q:"In `height`, why return `1 + max(l, r)` rather than `l + r`?",options:["Because the parent needs this node's height to compute its own, not the path bending here","Because l + r is always 0","It doesn't matter which is returned"],answer:0,why:"The parent's own calculation uses its children's heights. l + r is a path length through this node, which is recorded in best instead."}},{emoji:"🎬",title:"Watch the diameter being found",explain:{what:"A trace of the diameter function on the example tree, finding the 4-edge path 4-2-1-3-6.",how:"Each node computes l + r (the longest path bending there), updates best, and returns its height. The root's l + r = 2 + 2 = 4 is the largest.",why:"It shows the return-one-track-another pattern working, and why every node's bend must be checked, not just the root's."},body:`Post-order again: each node finishes after its children.

| node finished | l | r | l + r | best after | returns (height) |
|---|---|---|---|---|---|
| 4 | 0 | 0 | 0 | 0 | 1 |
| 5 | 0 | 0 | 0 | 0 | 1 |
| 2 | 1 | 1 | 2 | 2 | 2 |
| 6 | 0 | 0 | 0 | 2 | 1 |
| 3 | 0 | 1 | 1 | 2 | 2 |
| 1 | 2 | 2 | **4** | **4** | 3 |

The diameter is **4**. Which path is that?

\`\`\`text
        1
       / \\
      2   3
     /     \\
    4       6
path: 4 - 2 - 1 - 3 - 6   (4 edges)
\`\`\`

It bends at the root: 2 edges down the left (1→2→4) and 2 edges down the right (1→3→6). At node 2, the best bend was only 4-2-5, which is 2 edges.

Notice that the longest path doesn't always go through the root. In a tree where one subtree is very deep and bushy, the best bend might be deep inside it, which is exactly why we check \`l + r\` at **every** node rather than only at the root. 🔍

**Cost:** every node is visited once, **O(n) time**, and the call stack is at most the height, **O(h) space**. The \`best\` variable adds only a fixed tiny amount.`,quiz:{q:"At node 2, l = 1 and r = 1. What is the longest path bending at node 2?",options:["1 edge","3 edges","2 edges (4-2-5)"],answer:2,why:"l + r = 1 + 1 = 2 edges: from 4 up to 2 and down to 5. The overall best, 4, bends at the root."}},{emoji:"🍽️",title:"Stacks: doing DFS without recursion",explain:{what:"A stack is last in, first out; with your own stack you can do DFS iteratively (with a loop) instead of recursively.",how:"Python lists act as stacks: append puts an item on top, pop takes the top item off. Your stack holds the waiting nodes, just as the call stack held paused calls.",why:"Iterative versions avoid Python's recursion limit of about 1,000 and show you understand what recursion was doing behind the scenes."},body:`Interviewers sometimes say: *"Now do it without recursion."* Two good reasons:
1. A very deep tree can exceed Python's **recursion limit**: by default Python refuses to nest more than about **1,000** calls.
2. It tests whether you understand **what recursion was doing for you**.

Recursion keeps paused calls on the **call stack**. The non-recursive version keeps waiting **nodes** on a **stack you manage yourself**. A **stack** is a pile where the **last** item added is the **first** removed, like a stack of plates: 🍽️ you put plates on top and take them from the top.

A plain Python list works as a stack:

\`\`\`python
stack = []
stack.append("a")
stack.append("b")
print(stack.pop(), stack)   # shows: b ['a']
\`\`\`

- \`append\` puts an item on the **top** (the end of the list).
- **\`pop\`** removes and returns the **top** item. "b" went on last, so it comes off first.

Compare with a queue: a **queue** serves the oldest item (first in, first out); a **stack** serves the newest (last in, first out). That one difference is exactly the difference between BFS and DFS! Use a queue and you explore level by level; use a stack and you keep diving into the most recently found node, going deep first.

A solution that uses a loop instead of a function calling itself is called **iterative**. Next: iterative pre-order and in-order. They need **different shapes**, and explaining why is the interview gold. ✨`,words:["recursion limit","stack","pop","iterative"],quiz:{q:"You append 1, 2, 3 to an empty stack, then pop twice. What do you get?",options:["1, then 2","3, then 2","3, then 1"],answer:1,why:"A stack gives back the most recent item first: 3 was added last, so it comes off first, then 2."}},{emoji:"⬇️",title:"Iterative pre-order",explain:{what:"Iterative pre-order: pop a node, record it at once, then push its right child and then its left child.",how:"Because a stack returns the last item pushed, pushing right before left makes the left child come off next, giving node, left, right order.",why:"Pre-order can record on pop because a node comes before its children, so this simple shape works; nodes waiting on the stack play the role of paused calls."},body:`Pre-order records a node as soon as it's reached, so a node can be handled **the moment it comes off the stack**:

\`\`\`python
def preorder(root):
    out = []
    stack = [root] if root else []
    while stack:
        node = stack.pop()
        out.append(node.val)            # record immediately
        if node.right:
            stack.append(node.right)    # pushed first, so popped later
        if node.left:
            stack.append(node.left)     # pushed last, so popped next
    return out

print(preorder(root))   # shows: [1, 2, 4, 5, 3, 6]
\`\`\`

- Start with the root on the stack.
- Each round: pop the top node and record it straight away.
- Then push its children. A stack gives back the **last** item pushed, so we push the **right** child **first** and the **left** child **last**. The left comes off next, matching "node, left, right". 🔄

| step | stack before (top at right) | pop | out | push |
|---|---|---|---|---|
| 1 | [1] | 1 | [1] | 3, 2 |
| 2 | [3, 2] | 2 | [1, 2] | 5, 4 |
| 3 | [3, 5, 4] | 4 | [1, 2, 4] | none |
| 4 | [3, 5] | 5 | [1, 2, 4, 5] | none |
| 5 | [3] | 3 | [1, 2, 4, 5, 3] | 6 |
| 6 | [6] | 6 | [1, 2, 4, 5, 3, 6] | none |

Look at step 3: node 3 is still waiting at the bottom while we finish 2's whole subtree. That waiting node is exactly what a paused recursive call would have remembered. 🧠`,quiz:{q:"In iterative pre-order, what goes wrong if you push the left child before the right?",options:["Nothing","The right subtree comes out before the left, giving node, right, left order","It loops forever"],answer:1,why:"The stack reverses order: whatever is pushed last comes off first. Pushing left first means right is on top and is handled first."}},{emoji:"↙️",title:"Iterative in-order: the left spine",explain:{what:"Iterative in-order pushes the whole left spine, pops and records the deepest node, then moves to its right child and repeats.",how:"While standing on a node, push it and go left. When you hit None, pop, record (its left side is finished), and step right. Stop when the stack is empty and you're on None.",why:"In-order must delay each node until its left subtree is done, so it needs this different shape from pre-order, which can record immediately."},body:`In-order **can't** record a node when it first reaches it. It must first finish the node's **entire left subtree**. So the shape is different:

1. Walk **left** as far as possible, pushing every node on the way. This chain of left children is called the **left spine**. 🦴
2. When you can't go further left, **pop** the most recent node. Its left side is now done, so **record** it.
3. Move to its **right child** and repeat from step 1.

\`\`\`python
def inorder(root):
    out, stack, node = [], [], root
    while stack or node:
        while node:                     # push the whole left spine
            stack.append(node)
            node = node.left
        node = stack.pop()              # deepest unfinished node
        out.append(node.val)            # its left side is done: record it
        node = node.right               # now handle its right subtree
    return out

print(inorder(root))   # shows: [4, 2, 5, 1, 3, 6]
\`\`\`

Line by line:
- \`node\` is where we're currently standing; it starts at the root.
- **\`or\`** means "at least one must be true": keep going while there are waiting nodes **or** we're standing on a real node.
- The inner \`while node:\` pushes the whole left spine, ending when \`node\` becomes \`None\`.
- \`stack.pop()\` takes the deepest node whose left side is finished. Record it.
- \`node = node.right\` moves into its right subtree, which may have its own left spine to push.

**Why can't pre-order's simple shape work here?** Pre-order records a node the instant it's popped, which is fine because a node comes **before** its children. In-order needs the node to wait until its left subtree is done, so it must sit on the stack **while** we go left. Hence: push the spine first, record on the way back. 🔁`,words:["left spine","or"],quiz:{q:"In iterative in-order, why is a node pushed instead of recorded when first reached?",options:["Stacks can't record values","To save memory","Its whole left subtree must be recorded first, so it waits on the stack"],answer:2,why:"In-order is left, node, right. The node has to wait until everything on its left is done, and the stack is where it waits."}},{emoji:"🎬",title:"Watch iterative in-order, and the big insight",explain:{what:"A full trace of iterative in-order on the example tree, and the insight that the explicit stack mirrors the call stack.",how:"Push the left spine (1, 2, 4), pop and record 4 and 2, push 5 and record it, record 1, then handle 3 and 6 the same way. The stack always holds nodes waiting for their left side to finish.",why:"It proves the iterative version does what recursion did, with the same O(h) memory, and the same loop solves k-th smallest and BST iterator questions."},body:`| step | action | stack after (top at right) | out | node after |
|---|---|---|---|---|
| 1 | push 1, 2, 4 (left spine) | [1, 2, 4] | [] | None |
| 2 | pop 4, record, go right (None) | [1, 2] | [4] | None |
| 3 | pop 2, record, go right | [1] | [4, 2] | 5 |
| 4 | push 5 (its left is None) | [1, 5] | [4, 2] | None |
| 5 | pop 5, record, go right (None) | [1] | [4, 2, 5] | None |
| 6 | pop 1, record, go right | [] | [4, 2, 5, 1] | 3 |
| 7 | push 3 (its left is None) | [3] | [4, 2, 5, 1] | None |
| 8 | pop 3, record, go right | [] | [4, 2, 5, 1, 3] | 6 |
| 9 | push 6 | [6] | [4, 2, 5, 1, 3] | None |
| 10 | pop 6, record, go right (None) | [] | [4, 2, 5, 1, 3, 6] | None |

The loop ends when the stack is empty **and** \`node\` is \`None\`. Result: 4, 2, 5, 1, 3, 6. ✅

**The big insight** 💡: at every moment, the stack holds **exactly** the nodes whose left side is in progress but which haven't been recorded yet. That's precisely what the paused recursive calls held! **The explicit stack replaces the call stack.**

So the memory cost hasn't changed: the stack can be as tall as the height, still **O(h)**. We haven't saved memory; we've just taken control of it, and dodged Python's recursion limit.

This exact loop is also the engine behind two classic questions:
- **"k-th smallest in a BST"**: in-order gives sorted order, so stop after k pops.
- **"BST iterator"**: hand out the next smallest value each time someone asks, by doing one pop at a time.

Knowing both iterative shapes, and why they differ, shows the interviewer you understand what recursion was doing, not just the template. 🏅`,quiz:{q:"Does iterative in-order use less memory than recursive in-order?",options:["Yes, it uses O(1) memory","No, its explicit stack can grow to the height, so it's still O(h)","Yes, it uses O(log n) always"],answer:1,why:"The stack holds the same nodes the paused recursive calls would have held. The benefit is avoiding the recursion limit, not saving memory."}},{emoji:"📦",title:"Space: say O(h), not O(log n)",explain:{what:"DFS space is O(h), the height; it's O(log n) only for balanced trees and O(n) for skewed ones. BFS space is the width of the widest level.",how:"Paused calls (or stacked nodes) form one root-to-node path, at most h long. A 5,000-node chain needs 5,000 nested calls, which exceeds Python's limit of about 1,000. BFS holds at most one level at a time.",why:'Saying "O(h)" and naming both cases shows you know the worst case, and the recursion limit is why iterative versions matter in Python.'},body:`**Time** is easy: every node is visited once, so all these traversals are **O(n)**.

**Space** is where people slip. In recursive DFS, the paused calls at any moment form the path from the root to the current node. The longest such path is the height h, so the space is **O(h)**. The iterative stacks are the same.

It's tempting to say *"O(log n)"*, but that's only true for a **balanced** tree. For a **skewed** tree, h = n and the space is **O(n)**. So say: **"O(h), where h is the height: O(log n) if balanced, O(n) if skewed."**

And there's a practical limit. Python stops nesting at about 1,000 calls and raises a **\`RecursionError\`**, an **error** (a message saying an instruction couldn't be carried out; the program stops unless it's handled):

\`\`\`python
import sys

chain = None
for v in range(5000):                  # build a 5,000-node straight line
    chain = Node(v, chain)
print(sys.getrecursionlimit())         # shows: 1000
try:
    max_depth(chain)
except RecursionError:
    print("RecursionError on a skewed tree")   # this is what shows
\`\`\`

Each new node's left child is the previous one, so the height is 5,000. \`sys.getrecursionlimit()\` reports the limit. **\`try\`** means *"attempt these lines"*, and \`except RecursionError:\` means *"if that error happens, run this instead of stopping"*. Recursive \`max_depth\` needs 5,000 nested calls, so it crashes. An iterative BFS or explicit-stack DFS handles it fine. 💪

**BFS space** is different: it's the **width**, the most nodes on any one level. In a full balanced tree the bottom level holds about **half** the nodes, so BFS can need **O(n)** memory even when DFS needs only O(log n). In a skewed tree it's the opposite: BFS holds one node at a time. ⚖️`,words:["RecursionError","error","try","width"],quiz:{q:'Why is "DFS uses O(log n) space" misleading?',options:["It's only true for balanced trees; a skewed tree makes it O(n)","DFS always uses O(1) space","DFS uses no memory at all"],answer:0,why:"Space follows the height. Balanced trees have height about log n, but a skewed tree's height is n, so the honest answer is O(h) with both cases named."}},{emoji:"🪤",title:"Traps beginners fall into",body:"A **bug** is a mistake in code that makes it do the wrong thing. The classics for this lesson:\n\n1. **Doing BFS without the length snapshot.** Without `for _ in range(len(q))` you can't tell where one level ends. Take the length **before** the inner loop.\n2. **Using a list's `pop(0)` as a queue.** It shifts every item along each time, making BFS painfully slow. Use `deque.popleft()`.\n3. **Pushing left before right in iterative pre-order.** The stack reverses order, so the right subtree comes out first. Push **right, then left**.\n4. **Recording a node too early in iterative in-order.** In-order needs the left subtree finished first: push the whole left spine before popping.\n5. **Returning the global answer up the tree.** For diameter-style problems, **return the height** and track the best in a separate variable.\n6. **Stating DFS space as O(log n) or \"no extra space\".** It's **O(h)**; name both the balanced and skewed cases.\n7. **Checking for leaves instead of `None`.** It adds special cases and misses the empty tree. Let `None` be the base case.",words:["bug"],quiz:{q:"Your level-order output comes out as one flat list instead of one list per level. Most likely cause?",options:["You didn't snapshot len(q) before the inner loop, so levels aren't separated","You used a deque","You used post-order"],answer:0,why:"The snapshot is what marks where one level ends. Without it, nodes from different levels flow together into one sequence."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Tree traversal questions are very common warm-ups, and frequent main questions. Interviewers listen for three things: **the traversal choice**, **the base case**, and **correct costs**.

**What to say out loud:**
- *"Depth is a property of subtrees, so post-order DFS: get the left and right depths, then return one plus the larger."*
- *"This asks for values per level, so BFS with a deque, snapshotting the queue length so each pass is one level."*
- *"Both are O(n) time. DFS uses O(h) stack space: O(log n) balanced, O(n) skewed. BFS uses O(width)."*
- On *"no recursion"*: *"I'll use an explicit stack in place of the call stack. Pre-order can record on pop; in-order has to push the left spine first."*

**Follow-up questions to expect:**
- *"What if the tree is a million nodes in a line?"* Recursion would hit Python's limit; switch to an iterative version.
- *"Can you stop early?"* Yes, for minimum depth: BFS stops at the first leaf.
- *"Now return the right side view."* The last value of each level.

**Test cases to mention:** an empty tree, a single node, a left-leaning chain, a right-leaning chain, and a node with only one child. 🧪`,quiz:{q:"The interviewer asks for each level's values AND the tree's height. Which pairing is right?",options:["BFS for both","Post-order DFS for both","BFS with a length snapshot for the levels; post-order DFS for the height"],answer:2,why:"Per-level output matches BFS's level-by-level order; height is built from subtree answers, which is post-order DFS. Both are O(n) time."}},{emoji:"🏁",title:"Recap: templates you can write in your sleep",body:`Here's what you can now do:

- 🧩 **DFS template:** \`None\` base case, recurse left, recurse right, combine. Change only the base value and the combine step.
- 🔀 **Post-order** for subtree properties (height, balance, diameter); **pre-order** for top-down work (copying, serialising, passing values down); **in-order** for sorted BST order.
- 📸 **BFS** uses a **deque** and a **\`len(q)\` snapshot** to handle exactly one level per pass.
- 🗺️ **Pick by wording:** per level or nearest → BFS; height, path or subtree → DFS. Both are **O(n) time**.
- ⬇️ **Iterative pre-order:** pop, record, push **right then left**.
- ↙️ **Iterative in-order:** push the **left spine**, pop, record, go right.
- 🍽️ The **explicit stack replaces the call stack**, so space is still **O(h)**.
- 📦 **O(h)** is O(log n) only when balanced; skewed trees give **O(n)** and can hit Python's **recursion limit** of about 1,000.
- 🏆 For best-anywhere answers, **return what the parent needs** and **track the best separately**.

Next up: the **✅ Check**. Explain these in your own words and see what you've nailed. 🎉`,quiz:{q:"Last one! What does the explicit stack in iterative in-order replace?",options:["The deque in BFS","The call stack that held paused recursive calls","The tree's root"],answer:1,why:"It holds exactly the nodes that paused recursive calls would have remembered, which is why the space cost stays O(h)."}}],glossary:[{term:"tree",meaning:"A way of storing data as a hierarchy: one item at the top branching into more items below, like a family tree."},{term:"interview",meaning:"Here: a technical job interview, where you solve programming puzzles out loud while an engineer watches and asks questions."},{term:"traversal",meaning:"A procedure that visits every node of a tree exactly once, in some order."},{term:"node",meaning:"One item in a tree, holding a value and links to up to two children."},{term:"value",meaning:"The data a node holds, such as the number 5."},{term:"child",meaning:"A node directly below another and linked from it."},{term:"parent",meaning:"The node directly above another, linking down to it."},{term:"root",meaning:"The top node of a tree, with no parent. Every other node is reached from it."},{term:"leaf",meaning:"A node with no children."},{term:"None",meaning:`Python's word for "nothing here". A missing child, or an empty tree, is None.`},{term:"binary tree",meaning:"A tree where every node has at most two children, called left and right."},{term:"subtree",meaning:"A node plus everything below it."},{term:"level",meaning:"How far down a node is: the root is level 1, its children level 2, and so on."},{term:"height",meaning:"The number of levels in a tree: the number of nodes on the longest root-to-leaf path. Written h. An empty tree has height 0."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"object",meaning:"A piece of data Python keeps in memory, such as a node."},{term:"class",meaning:"A blueprint for making objects of one kind. class Node describes what every node holds."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"function",meaning:"A named, reusable recipe of instructions, run by writing its name with brackets, like max_depth(root)."},{term:"__init__",meaning:"The special set-up function inside a class. Python runs it automatically when a new object is made."},{term:"self",meaning:"Inside a class, the name for the particular object being made or used right now."},{term:"default value",meaning:"The value an input takes if you don't give one, like left=None."},{term:"attribute",meaning:"A named slot inside an object, read with a dot, like node.val or node.left."},{term:"variable",meaning:"A name that labels a piece of data, like root or best."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"Big-O",meaning:"A way of describing how work or memory grows as the input grows, written like O(n) or O(h)."},{term:"n",meaning:"Shorthand for the number of nodes in the tree."},{term:"O(n)",meaning:"Work or memory that grows in step with the number of nodes."},{term:"O(h)",meaning:"Work or memory that grows with the tree's height h."},{term:"O(log n)",meaning:"Growth with the number of times you can halve n: about 20 for a million."},{term:"log n",meaning:"Short for the logarithm of n: how many halvings take n down to 1."},{term:"logarithm",meaning:"How many times you can halve (or divide) a number before reaching 1. Base 2 is used here."},{term:"balanced",meaning:"A tree whose height is close to the smallest possible, about log n for n nodes."},{term:"skewed",meaning:"A tree where every node has one child, forming a straight line of height n."},{term:"degenerate",meaning:"Another word for skewed: a tree that has collapsed into a single chain."},{term:"linked list",meaning:"A chain of items where each one points to the next. A skewed tree behaves like one."},{term:"depth-first search",meaning:"A traversal that goes as deep as possible down one path before backing up, like following a corridor to its end."},{term:"DFS",meaning:"Short for depth-first search."},{term:"breadth-first search",meaning:"A traversal that visits all nodes on one level before moving to the next, like inspecting a building floor by floor."},{term:"BFS",meaning:"Short for breadth-first search."},{term:"recursion",meaning:"A function solving a problem by calling itself on a smaller part of it."},{term:"recursive",meaning:"Describes a function that uses recursion, meaning it calls itself."},{term:"base case",meaning:"The smallest version of the problem, answered directly so the recursion stops. For trees, node is None."},{term:"if",meaning:`Python's "only do this when the condition is true".`},{term:"is",meaning:`Python's check for "the very same thing". node is None means the tree here is empty.`},{term:"return",meaning:"Hands a result back from a function and stops the function."},{term:"call stack",meaning:"Python's record of every function call that has started but not finished."},{term:"template",meaning:"A fixed code shape you reuse, filling in only a couple of problem-specific parts."},{term:"combine",meaning:"In the DFS template, the step that builds a node's answer from its own value and its subtrees' answers."},{term:"max",meaning:"A Python tool that gives the largest of its inputs: max(2, 1) is 2."},{term:"post-order",meaning:"Traversal order: left subtree, right subtree, then the node. Used when a node's answer depends on its subtrees."},{term:"pre-order",meaning:"Traversal order: the node, then its left subtree, then its right subtree. Used for top-down work."},{term:"in-order",meaning:"Traversal order: left subtree, the node, then the right subtree. Gives sorted order on a BST."},{term:"serialise",meaning:"Write a data structure out as text so it can be saved or sent and rebuilt later."},{term:"binary search tree",meaning:"A binary tree where every node's left subtree holds smaller values and its right subtree larger values."},{term:"BST",meaning:"Short for binary search tree."},{term:"queue",meaning:"A line where the first item added is the first removed (first in, first out), like a shop queue."},{term:"deque",meaning:`Short for "double-ended queue" (said "deck"). Python's quick queue: append adds at the back, popleft removes from the front.`},{term:"module",meaning:"A toolbox of ready-made code you can load into your program."},{term:"import",meaning:"The Python word that loads tools from a module, like from collections import deque."},{term:"append",meaning:"Add an item at the end: the back of a queue, or the top of a stack."},{term:"popleft",meaning:"Remove and return the item at the front of a deque."},{term:"while loop",meaning:"A loop that keeps repeating as long as its condition stays true."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for _ in range(3):"},{term:"range",meaning:"A Python tool that counts: range(3) gives 0, 1, 2."},{term:"len",meaning:"A Python tool that gives how many items a collection holds."},{term:"snapshot",meaning:"In BFS, recording len(q) at the start of a pass so the loop takes exactly the nodes on the current level."},{term:"right side view",meaning:"The values you would see standing to the right of a tree: the last value on each level."},{term:"minimum depth",meaning:"The number of levels from the root down to the nearest leaf."},{term:"diameter",meaning:"The number of edges on the longest path between any two nodes of a tree."},{term:"edge",meaning:"The link between a parent and a child."},{term:"nonlocal",meaning:"A Python word that lets an inner function change a variable belonging to the function around it."},{term:"recursion limit",meaning:"The deepest Python lets function calls nest, about 1,000 by default."},{term:"stack",meaning:"A pile where the last item added is the first removed (last in, first out), like a stack of plates."},{term:"pop",meaning:"Remove and return the top item of a stack (the end of a Python list)."},{term:"iterative",meaning:"Solved with loops rather than by a function calling itself."},{term:"left spine",meaning:"The chain of left children you get by starting at a node and repeatedly going left until there is none."},{term:"or",meaning:`Python's "at least one must be true".`},{term:"RecursionError",meaning:"The error Python raises when function calls nest deeper than the recursion limit."},{term:"error",meaning:"A message the computer gives when an instruction can't be carried out. The program stops unless the error is handled."},{term:"try",meaning:"Python's way of attempting some lines; a matching except part says what to do if a particular error happens instead of stopping."},{term:"width",meaning:"The largest number of nodes on any one level of a tree. BFS memory grows with it."},{term:"bug",meaning:"A mistake in code that makes it do the wrong thing."}]};export{e as default};
