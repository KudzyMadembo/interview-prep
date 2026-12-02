const e={id:"trees-bst-patterns",unitId:"trees",order:3,title:"Binary search trees and common tree interview patterns",summary:"Most tree interview problems are a traversal plus one extra idea. This lesson covers the ones that come up again and again: validating a binary search tree with a range passed down, searching, inserting and deleting in one path, finding the lowest common ancestor in a BST and in a general tree, counting path sums, serialising a tree to a string and back, and rebuilding a tree from two traversals. Each is traced by hand so you can see exactly why it works.",keyPoints:["Validate a BST by passing an allowed (low, high) range down the recursion; checking a node only against its children misses grandchildren on the wrong side of an ancestor.","BST search, insert and delete follow one root-to-leaf path, so they cost O(h); deleting a node with two children copies in its in-order successor (the smallest value in its right subtree).","LCA in a BST: walk down while both targets are on the same side; the first node where they split (or that equals one of them) is the answer, in O(h) time and O(1) space.","LCA in a general tree: post-order; a subtree returns the target it found (or None); the first node where both sides report a find is the LCA, in O(n) time.","Path sums: carry the remaining target down for root-to-leaf paths; for any downward path, keep a map of prefix sums on the current path and remove each one when you return.","Serialise with pre-order plus a null marker so the reader always knows the next token is a subtree root and where each subtree ends; without markers the shape is ambiguous.","Build from pre-order and in-order: the first pre-order value is the root, and its position in in-order splits left from right; a value-to-index dict makes the build O(n) instead of O(n^2)."],body:"",resources:[{title:"NeetCode: Validate Binary Search Tree",url:"https://neetcode.io/problems/valid-binary-search-tree",type:"practice",free:!0},{title:"NeetCode: Lowest Common Ancestor of a BST",url:"https://neetcode.io/problems/lowest-common-ancestor-in-binary-search-tree",type:"practice",free:!0},{title:"MIT 6.006 Introduction to Algorithms (binary trees and BSTs)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0},{title:"GeeksforGeeks: Binary search tree",url:"https://www.geeksforgeeks.org/binary-search-tree-data-structure/",type:"article",free:!0}],video:{youtubeId:"s6ATEkipzow",title:"Validate Binary Search Tree - Depth First Search - Leetcode 98",channel:"NeetCode"},check:[{q:"A candidate validates a BST by checking that each node is greater than its left child and less than its right child. Give a tiny tree where this passes but the tree is not a valid BST, and explain the fix.",rubric:["Example: root 10, left child 5, and 5's right child 12. Each local check passes, but 12 sits in the left subtree of 10, violating the BST rule.","The BST property is about the whole subtree, not just immediate children, so a node must respect every ancestor's bound.","Fix: pass a (low, high) range down the recursion and tighten one side at each step; a node must lie strictly inside its range.","Alternative fix: an in-order traversal must produce a strictly increasing sequence."]},{q:"Explain how finding the lowest common ancestor differs between a BST and a general binary tree, and why the BST version is cheaper.",rubric:["In a BST you walk down from the root: if both targets are smaller go left, if both are larger go right, otherwise the current node is the LCA.","That is a single path, so O(h) time and O(1) extra space with no recursion needed.","In a general tree you have no ordering, so you use post-order DFS: each subtree reports whether it found a target, and the first node where both sides (or the node itself plus one side) report a match is the LCA.","The general version visits every node, so it is O(n)."]},{q:"Why does serialising a tree with pre-order plus an explicit null marker make deserialisation unambiguous, and what breaks if you drop the null markers?",rubric:["Pre-order writes the root first, so the deserialiser always knows the next token is the root of the current subtree.","Null markers tell the reader exactly where a subtree ends, so recursion can rebuild left then right from a single token stream.","Without nulls the same value sequence could describe many different tree shapes, so you would need a second traversal (such as in-order) to disambiguate.","Deserialising with an iterator over tokens mirrors the recursion exactly and runs in O(n)."]}],bites:[{emoji:"📚",title:"The misfiled library book",body:`Picture a giant library with one simple filing rule. You stand in front of a book. Every book with a **lower** number is somewhere to your **left**; every book with a **higher** number is somewhere to your **right**. Looking for book 412? Compare it with the book in front of you, step left or right, compare again, and in a handful of steps you're there. 🏃

That rule is only useful if **every** book obeys it. One misfiled book can send you down the wrong aisle forever.

Here's the sneaky part. Checking that the library is filed correctly is harder than it looks. It is **not** enough that each book sits in the right order next to its neighbours. A book must also be on the correct side of **every sign you passed on the way to it**. Keep that sentence in your pocket; it's the key to the most famous question in this lesson. 🔑

In programming, that library is called a **binary search tree**, and "check whether this tree is filed correctly" is one of the most common **interview** questions (a job interview where you solve programming puzzles out loud). Many other tree questions have the same flavour: an ordinary way of walking through the tree, plus **one extra idea**. Your job is to recognise which extra idea a question needs.

**By the end you'll be able to:**
- check that a binary search tree is valid, and explain why the obvious check fails,
- search for, add and remove values,
- find the "lowest common ancestor" of two items, two different ways,
- count paths that add up to a target number,
- turn a tree into a line of text and back again,
- rebuild a tree from two lists,
- and say how much work each one takes. 💪`,words:["interview"],quiz:{q:"In the library, why isn't it enough for each book to be in order with its immediate neighbours?",options:["Because books are always shelved randomly","Because a book must also be on the correct side of every sign passed on the way to it","Because neighbours are never compared"],answer:1,why:"Being right next to your neighbours is a local check. A book can pass it and still be on the wrong side of a sign further up the path, which sends searchers the wrong way."}},{emoji:"🌳",title:"Tree words, from zero",explain:{what:"The vocabulary of trees: nodes linked from parent to child, starting at one root and ending at leaves.",how:"Follow links down from the root. Anything you can reach below a node is its descendant, and that node is their ancestor. Count levels on the longest path for the height.",why:"Every technique in this lesson is described with these words, and the height h decides how fast most of them run."},body:`A **tree** in programming is data arranged like an upside-down family tree: one item at the top, splitting into more items below.

- **Node**: one item in the tree. It holds a **value** (the data, like 10) and links to up to two nodes below it, called \`left\` and \`right\`.
- **Parent** and **child**: if node A links down to node B, A is B's **parent** and B is A's **child**.
- **Root**: the top node, the only one with no parent. **Leaf**: a node with no children.
- **None**: Python's word for *"nothing here"*. A missing child is \`None\`, and so is an empty tree.
- **Binary tree**: a tree where each node has at most two children.
- **Ancestor** and **descendant**: A is an **ancestor** of B if you can walk *down* from A to B (parent, grandparent, great-grandparent...). B is then a **descendant** of A. In this lesson a node counts as its own ancestor; that tiny rule matters later. 👀
- **Subtree**: a node plus all its descendants, like one grandparent together with all their children, grandchildren and so on.
- **Height**, written **h**: the number of levels, which is the number of nodes on the longest path from the root down to a leaf.

\`\`\`text
        10            root: 10
       /  \\           leaves: 12 and 15
      5    15         5 is the parent of 12
       \\              10 is an ancestor of 12
        12            height h = 3
\`\`\`

Node 5 has no left child (that link is \`None\`) and a right child, 12. The subtree at 5 is {5, 12}.`,words:["tree","node","value","parent","child","root","leaf","None","binary tree","ancestor","descendant","subtree","height","h"],quiz:{q:"In the picture, which nodes are ancestors of 12?",options:["Only 5","15 and 10","10, 5 and 12 itself"],answer:2,why:"You can walk down from 10 to 5 to 12, so 10 and 5 are ancestors. In this lesson a node also counts as its own ancestor, so 12 is included."}},{emoji:"🔎",title:"What makes a binary search tree",explain:{what:"A binary tree where, at every node, the whole left subtree is smaller and the whole right subtree is larger; plus three orders for visiting every node.",how:"Pre-order writes the node before its subtrees, in-order between them, post-order after them. Each order then repeats the same pattern inside every subtree.",why:"The BST rule is what lets you steer left or right, and the traversal orders are the walking patterns every later technique is built on."},body:`A **binary search tree**, or **BST**, is a binary tree with the library rule built in:

> At **every** node, **every** value in its left subtree is smaller, and **every** value in its right subtree is larger.

Notice the word *every*, three times. It's not just *"the left child is smaller"*; it's the whole left subtree, all the way down. 📏

\`\`\`text
          20
        /    \\
      10      30
     /  \\       \\
    5    15      40
        /
      12
\`\`\`

Check node 20: its left subtree {10, 5, 15, 12} is all smaller than 20, and its right subtree {30, 40} is all larger. Check node 10: {5} smaller, {15, 12} larger. Check 15: {12} smaller. It's a valid BST. ✅

**Visiting every node: three orders.** A **traversal** is a way of visiting every node exactly once. Three classic orders differ only in *when* you write down the node itself:
- **Pre-order**: the node first, then its left subtree, then its right subtree. (*"Me first."*)
- **In-order**: left subtree, then the node, then the right subtree. (*"Me in the middle."*)
- **Post-order**: left subtree, right subtree, then the node. (*"Me last."*)

Here's the magic: in-order on a BST gives the values in **sorted** (smallest to largest) order. On the tree above it gives 5, 10, 12, 15, 20, 30, 40. That's because everything smaller sits to the left and gets written before the node, and everything larger sits to the right and gets written after. 🪄`,words:["binary search tree","BST","traversal","pre-order","in-order","post-order","sorted"],quiz:{q:"What does an in-order traversal of a valid BST produce?",options:["The values in sorted order, smallest to largest","The root first, then everything else","The leaves only"],answer:0,why:"In-order writes the left subtree (all smaller) first, then the node, then the right subtree (all larger), so a valid BST comes out sorted."}},{emoji:"🧱",title:"Building trees in Python",explain:{what:"A Node class with val, left and right attributes, and two small example trees built from it.",how:"Calling Node(val, left, right) runs __init__, which stores the value and the two children (None by default). Nesting calls builds a tree from the leaves up.",why:"Every function in this lesson receives a node like this and follows its left and right attributes."},body:"**Code** is a set of instructions for a computer, and we write ours in **Python**. A node is an **object** (a piece of data Python keeps in memory) made from a **class**, which is a blueprint for objects of one kind.\n\n```python\nclass Node:\n    def __init__(self, val, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\nbad = Node(10, Node(5, None, Node(12)), Node(15))\ngood = Node(10, Node(5, None, Node(7)), Node(15))\nprint(bad.left.right.val)   # shows: 12\n```\n\nLine by line:\n- `class Node:` starts a blueprint called `Node`.\n- `def` creates a **function**: a named, reusable recipe of steps. `__init__` is a special one Python runs automatically whenever you write `Node(...)`, to set up the new node.\n- `self` means *\"the node being made right now\"*.\n- `left=None, right=None` are **default values**: leave a child out and it is `None`.\n- `self.val = val` stores the value. A named slot inside an object, like `val` or `left`, is an **attribute**, read with a dot.\n- `bad = ...` builds a whole tree in one line, from the inside out. A name like `bad` is a **variable**: a label for a piece of data.\n- `bad.left.right.val` goes root (10), then its left child (5), then 5's right child (12), and reads the value. `print(...)` shows it on screen. Anything after `#` is a **comment**, a note for humans that the computer ignores.\n\n`bad` is the tree from the first picture: 12 hides in the left subtree of 10. `good` swaps the 12 for a 7. Keep both; we'll test them soon. 🧪",words:["code","Python","object","class","def","function","__init__","self","default value","attribute","variable","print","comment"],quiz:{q:"In `good`, what is `good.left.right.val`?",options:["12","15","7"],answer:2,why:"good.left is node 5, and its right child is 7 (that is the one change from bad). So the value is 7."}},{emoji:"📈",title:"Big-O: one path or every node?",explain:{what:"Big-O describes how work and memory grow; for trees the key sizes are n (nodes) and h (height).",how:"Count how many nodes a technique touches: one path means O(h), every node means O(n). Recursion also keeps up to h waiting calls, so it uses O(h) memory.",why:"Interviewers expect you to state time and memory for every tree answer, and the gap between O(h) and O(n) is often the whole point of the question."},body:`To compare techniques, programmers ask how the work **grows** as the input grows. That's **Big-O** (said "big oh"). Here **n** is the number of nodes and **h** is the height.

- **O(1)**: a fixed amount of work or memory, however big the tree.
- **O(h)**: grows with the height. Anything that walks **one path** from the root downwards visits at most one node per level, so it is O(h).
- **O(n)**: grows with the number of nodes. Anything that must look at **every node** is O(n).
- **O(log n)**: grows with **log n**, short for the **logarithm**: how many times you can halve n before reaching 1. A million halves down to 1 in about 20 steps. 🤯

**The shape decides h.** A **balanced** tree is bushy, with each level about full, so h is about log n: around 20 levels for a million nodes. A **skewed** tree has one child per node, a straight chain, so h equals n. Same values, very different speed:

\`\`\`text
balanced (h = 3)        skewed (h = 4)
      20                 5
     /  \\                 \\
   10    30                10
   /                         \\
  5                           20
                                \\
                                 30
\`\`\`

**Memory too.** Many tree functions use **recursion**: a function that solves a problem by calling itself on a smaller piece (a subtree). Such a function is **recursive**. Python remembers every call that has started but not finished in the **call stack**, and at most one call per level is waiting at once, so recursion uses O(h) memory: O(log n) when balanced, O(n) for a chain.

🎯 Interview habit: always say which you mean, and define h out loud.`,words:["Big-O","n","O(1)","O(h)","O(n)","O(log n)","logarithm","balanced","skewed","recursion","recursive","call stack"],quiz:{q:"A technique walks from the root down one path of a balanced tree with a million nodes. Roughly how many nodes does it visit?",options:["About a million","About 20","About 1,000"],answer:1,why:"One path visits one node per level, and a balanced tree of a million nodes has about log2 of a million, roughly 20, levels."}},{emoji:"🚨",title:"Validating a BST: the tempting wrong answer",explain:{what:"The child-only check: comparing each node with its immediate children and nothing more.",how:"At each node it asks 'is left child smaller, is right child larger?', and passes the tree if every node says yes.",why:"It misses a grandchild on the wrong side of an ancestor, such as 12 under 5 under 10, so the tree passes while being broken."},body:`The interview question: *"Given a tree, is it a valid BST?"* 🤔

The tempting check, which many candidates write: *at each node, make sure the left child is smaller and the right child is larger.* That's a **local check**: it only looks at a node and its immediate children. Let's try it on our \`bad\` tree:

\`\`\`text
        10
       /  \\
      5    15
       \\
        12
\`\`\`

- At 10: left child 5 is smaller ✅, right child 15 is larger ✅.
- At 5: no left child, right child 12 is larger ✅.
- 15 and 12 have no children ✅.

Every local check passes. And yet **this is not a valid BST**. ❌

Why? Node 12 sits in the **left subtree of 10**. The BST rule says *everything* in 10's left subtree must be smaller than 10, and 12 is not. Try using the tree: to look for 12, you start at 10, see that 12 is larger, go right to 15... and never find it. A tree that hides values from its own search is broken. 🙈

**The real rule is about whole subtrees, not just immediate children.** So a node must respect a bound from **every ancestor** above it, not just its parent. Node 12 has two bosses:
- it is in 5's right subtree, so it must be **bigger than 5** (true),
- it is in 10's left subtree, so it must be **smaller than 10** (false!).

The local check only ever asked the first boss. That's exactly the library sign from the start: right next to its neighbour, wrong side of a sign further up. 📚`,words:["local check"],quiz:{q:"Root 10, left child 5, and 5's right child 12. Why is this not a valid BST?",options:["5 is smaller than 10","12 is larger than 5","12 is in 10's left subtree but larger than 10","A BST cannot have a node with only one child"],answer:2,why:"Everything in 10's left subtree must be smaller than 10. 12 breaks that ancestor's rule even though it is correctly larger than its own parent 5."}},{emoji:"📏",title:"The fix: pass an allowed range down",explain:{what:"A recursive check that carries a (low, high) range down from the root, tightening one side at each step.",how:"Start with minus to plus infinity. Going left, the node's value becomes the new high; going right, it becomes the new low. Each node must lie strictly inside its range.",why:"The range holds the bounds from every ancestor, so a node is checked against all of them at once, which is exactly what the BST rule requires."},body:'Give each node an **allowed range** `(low, high)`: the node\'s value must sit **strictly inside** it (bigger than low, smaller than high, never equal). The root may be anything. Going **left**, the parent\'s value becomes the new **upper** bound. Going **right**, it becomes the new **lower** bound. Each step tightens one side. 🗜️\n\n```python\ndef is_valid_bst(root):\n    def ok(node, low, high):\n        if node is None:\n            return True                        # an empty tree is valid\n        if not (low < node.val < high):\n            return False                       # breaks an ancestor\'s bound\n        return (ok(node.left, low, node.val) and      # left: tighten the top\n                ok(node.right, node.val, high))       # right: tighten the bottom\n    return ok(root, float("-inf"), float("inf"))\n\nprint(is_valid_bst(bad), is_valid_bst(good))   # shows: False True\n```\n\nLine by line:\n- `ok` is a helper function *inside* `is_valid_bst`. It is recursive: it calls itself on the children.\n- `if node is None: return True` is the **base case**: the smallest version of the problem, answered directly so the calling-itself stops. An empty subtree breaks no rule. `return` hands a result back and ends the function.\n- `low < node.val < high` checks this node against **every ancestor at once**, because the range already carries all their bounds. 🎒\n- The left call keeps `low` and swaps `high` for this node\'s value; the right call does the opposite.\n- `float("-inf")` and `float("inf")` are minus and plus **infinity** in Python, so the root\'s range lets any number in.\n- `and` means *"both must be true"*, and Python stops early: if the left side is already `False`, it never checks the right side.\n\n**Why it\'s right:** every time you step down, you add exactly the bound that step promises. By the time you reach a node, its range is the combined rule from every ancestor above it.',words:["allowed range","base case","return","infinity","and"],quiz:{q:"When the check goes from a node with value 10 to its RIGHT child, what range does the child get?",options:["(10, the old high)","(the old low, 10)","(minus infinity, plus infinity)"],answer:0,why:"Going right means everything must be bigger than 10, so 10 becomes the new low bound. The old high bound is kept."}},{emoji:"🧮",title:"Tracing the range check",explain:{what:"A step-by-step run of the range check on the broken tree and the fixed tree.",how:"Each node gets the range built by its ancestors and is tested against it. The first failure returns False, which passes up through every and, skipping unvisited nodes.",why:"Tracing by hand proves the fix catches the grandchild that the local check missed, and shows where the O(n) time and O(h) memory come from."},body:"Let's watch `is_valid_bst(bad)` run, one row per node it visits. 🎬\n\n| node | low | high | low < val < high? | result |\n|---|---|---|---|---|\n| 10 | -inf | inf | yes | check children |\n| 5 | -inf | 10 | yes | check children |\n| 5's left (None) | - | - | - | True |\n| 12 | 5 | 10 | 12 < 10 fails ❌ | False |\n\nThe `False` travels back up: 5's check gets `True and False`, which is `False`, and 10's check gets `False` from its left side. Because `and` stops early, **15 is never even visited**. 🛑\n\nNow `good`, where 12 is replaced by 7: node 7 arrives with range (5, 10), and 5 < 7 < 10 is true. Then 15 arrives with range (10, inf), also fine. Result: `True`. ✅\n\n**How much work?** Each node is checked once, so the time is **O(n)**. The waiting recursive calls form one path, so the memory is **O(h)**.\n\n**Ask about duplicates first! 🗣️** Our code says a node must be *strictly* inside its range, so two equal values make the tree invalid. Some interviewers allow equal values on one side, say the left. Then you'd change the left-side test from `<` to `<=` (*\"smaller than or equal\"*). Asking this before you write a line of code is a small move that impresses interviewers, because it shows you know the rule has a tricky corner. A **duplicate** is simply a value that appears more than once.",words:["duplicate"],quiz:{q:"Which range does node 12 receive in the bad tree?",options:["(-inf, 10)","(10, inf)","(5, 15)","(5, 10)"],answer:3,why:"12 is the right child of 5, so the low is 5, and it is inside 10's left subtree, so the high is 10. 12 is not below 10, so the check fails."}},{emoji:"🔢",title:"Another fix: in-order must be strictly increasing",explain:{what:"A second validator: list the values in-order and confirm each one is larger than the one before.",how:"Recursively collect left subtree, node, right subtree into a list, then scan neighbouring pairs; any drop or tie means the tree is not a valid BST.",why:"A valid BST must come out sorted in-order, so any out-of-order pair proves a value is on the wrong side of some ancestor."},body:"Remember the in-order magic? A valid BST, walked in-order, gives its values in sorted order. So here's a second way to validate: **walk in-order and check every value is larger than the one before it**. Not equal, *larger*: that's what **strictly increasing** means. 📈\n\n```python\ndef inorder(node, out):\n    if node:\n        inorder(node.left, out)     # everything smaller first\n        out.append(node.val)        # then this node\n        inorder(node.right, out)    # then everything larger\n    return out\n\ndef is_valid_bst2(root):\n    vals = inorder(root, [])\n    for i in range(1, len(vals)):\n        if vals[i - 1] >= vals[i]:\n            return False            # a drop or a tie: not a BST\n    return True\n\nprint(inorder(bad, []))                          # shows: [5, 12, 10, 15]\nprint(is_valid_bst2(bad), is_valid_bst2(good))   # shows: False True\n```\n\nNew pieces:\n- `[]` is an empty **list**: an ordered collection of items. `out.append(x)` adds `x` to its end.\n- `if node:` is true when there *is* a node (not `None`).\n- A **for loop** repeats its indented lines once per item. `range(1, len(vals))` counts 1, 2, 3... up to one less than `len(vals)`, which is how many items the list holds. `vals[i]` is the item at position `i`, counting from 0.\n\nOn `bad`, the in-order sequence is 5, 12, **10**, 15. The 10 comes right after 12, a drop, so the tree is invalid. On `good` it is 5, 7, 10, 15, all rising. ✅\n\nAlso O(n) time. Both fixes are perfectly good answers; the range version can stop at the first problem without building the full list, which is why it's usually shown first.",words:["strictly increasing","list","append","for loop","range","len"],quiz:{q:"The in-order sequence of a tree is 3, 8, 8, 11. Using the strict rule, is it a valid BST?",options:["Yes, it never goes down","No, the two 8s are a tie, which is not strictly increasing"],answer:1,why:"Strictly increasing means each value is larger than the last. A tie breaks that, unless the interviewer has said duplicates are allowed on one side."}},{emoji:"🧭",title:"Search and insert: one path down",explain:{what:"Search and insert both walk one path from the root, choosing left or right by comparing values.",how:"Search repeats its steps until it finds the value or reaches None. Insert recurses down to the empty spot, creates a node there, and each parent stores the returned subtree.",why:"Following one path instead of visiting everything is what makes a BST fast: O(h) work, which is about log n when the tree is balanced."},body:`Now let's *use* a BST. Searching is the library walk: compare with the current node, go left if smaller, right if larger, stop when you find it or fall off the bottom. 🚶

\`\`\`python
def search(node, val):
    while node and node.val != val:
        node = node.left if val < node.val else node.right
    return node                     # the node, or None if not there

def insert(node, val):
    if node is None:
        return Node(val)            # found the empty spot: put it here
    if val < node.val:
        node.left = insert(node.left, val)
    elif val > node.val:
        node.right = insert(node.right, val)
    return node                     # equal: already there, change nothing

root = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, v)
print(inorder(root, []))            # shows: [20, 30, 40, 50, 60, 70, 80]
print(search(root, 60).val, search(root, 65))   # shows: 60 None
\`\`\`

- A **while loop** keeps repeating while its condition is true. Here: *while there is a node and it isn't the value we want, step left or right*.
- \`!=\` means *"is not equal to"*. \`a if test else b\` picks \`a\` when the test is true, otherwise \`b\`.
- \`insert\` walks down the same way. When it reaches an empty spot (\`None\`), it creates the new node and **returns** it. Each parent stores what comes back in its \`left\` or \`right\`, and that's how the new node gets **wired into** the tree. 🔌
- \`elif\` means *"else, if"*: checked only when the earlier test failed.

The values went in as 50, 30, 70, 20, 40, 60, 80, and in-order gives them back sorted. 🎉

**Cost:** both walk one root-to-leaf path, so **O(h)**: about 20 steps for a balanced million-node tree. Searching for 65 compared with 50, 70 and 60, then fell off the bottom: three comparisons, not seven.`,words:["while loop","elif"],quiz:{q:"Searching the tree for 65, which nodes are compared?",options:["All seven nodes","50, 70, 60","50, 30, 40"],answer:1,why:"65 > 50 so go right to 70; 65 < 70 so go left to 60; 65 > 60 so go right, which is None. Three comparisons on one path."}},{emoji:"✂️",title:"Delete: the three cases",explain:{what:"Deleting from a BST: leaf, one child, or two children, with the in-order successor filling the gap in the hardest case.",how:"Walk down to the value. No left child: return the right one. No right child: return the left one. Two children: copy in the smallest value from the right subtree, then delete that copy's original.",why:"The successor is bigger than everything on the left and smaller than everything else on the right, so the BST rule survives the deletion."},body:`Removing a value is the interesting one, because the tree must still obey the BST rule afterwards. There are three cases. 🎭

1. **The node is a leaf.** Easy: just remove it.
2. **The node has one child.** Replace the node with that child; the whole subtree slides up one level.
3. **The node has two children.** You can't just pull it out, or two subtrees would be left dangling. Instead, find its **in-order successor**: the next value after it in sorted order, which is the **smallest value in its right subtree** (go right once, then left as far as you can). Copy that value into the node, then delete the original successor from the right subtree.

Why does the successor fit? It's larger than everything on the left (it came from the right side) and smaller than everything else on the right (it was the smallest there). So it can sit in the node's place without breaking any rule. 🧩 And the successor has no left child (otherwise *that* child would be smaller), so removing it is always case 1 or case 2.

\`\`\`python
def delete(node, val):
    if node is None:
        return None                           # value not found
    if val < node.val:
        node.left = delete(node.left, val)
    elif val > node.val:
        node.right = delete(node.right, val)
    else:                                     # this is the node to delete
        if node.left is None:
            return node.right                 # cases 1 and 2
        if node.right is None:
            return node.left                  # case 2
        succ = node.right                     # case 3: find the successor
        while succ.left:
            succ = succ.left
        node.val = succ.val                   # copy it up
        node.right = delete(node.right, succ.val)   # remove the original
    return node
\`\`\`

Like \`insert\`, \`delete\` returns the (possibly new) top of the subtree, and each parent stores it back. Returning \`node.right\` for a leaf returns \`None\`, which neatly covers case 1 too. One path down, so **O(h)**.`,words:["in-order successor"],quiz:{q:"A node with two children is deleted. Which value replaces it?",options:["The largest value in its left subtree, always","Its parent's value","The root's value","The smallest value in its right subtree (the in-order successor)"],answer:3,why:"The in-order successor, found by going right once then left as far as possible, is bigger than the whole left side and smaller than the rest of the right side."}},{emoji:"🧪",title:"Delete in action: removing 50",explain:{what:"A worked deletion of a node with two children, checked by running the code.",how:"Find the successor (right once, then left to the end), copy its value up, then delete the original successor, which has at most one child.",why:"Watching the copy-then-delete steps makes it clear why skipping the second step leaves a duplicate in the tree."},body:`Let's delete 50 from the tree we just built. 50 is the root and has two children: case 3.

\`\`\`text
before:            50                  after:            60
                 /    \\                                /    \\
               30      70                            30      70
              /  \\    /  \\                          /  \\       \\
            20   40  60   80                      20   40       80
\`\`\`

Step by step:
1. 50 has two children, so find the successor: go **right** to 70, then **left** as far as possible: 60. 60 has no left child, so stop. 🛑
2. **Copy** 60 into the root. For a moment the tree holds 60 twice.
3. **Delete** the original 60 from the right subtree. It's a leaf, so case 1: 70's left becomes \`None\`.

\`\`\`python
root = delete(root, 50)
print(root.val, root.right.left)   # shows: 60 None
print(inorder(root, []))           # shows: [20, 30, 40, 60, 70, 80]
\`\`\`

In-order is still sorted, so the tree is still a valid BST. ✅ Forget step 3 and 60 stays in the tree twice, which is a classic slip.

**Cost:** search, insert and delete all walk one path, so they're **O(h)**: O(log n) when balanced, but O(n) if the tree has become a chain. Insert sorted values (1, 2, 3, ...) into a plain BST and that's exactly what you get. 😬

**In real Python work**, you'd rarely write your own balanced tree. A sorted list plus the **bisect** module (a built-in toolbox for finding positions in sorted lists) or the third-party sortedcontainers package usually does the job. A **module** is just a toolbox of ready-made code you bring into your program.`,words:["bisect","module"],quiz:{q:"Values 1, 2, 3, 4, 5 are inserted in that order into an empty plain BST. What is its height?",options:["5, a straight chain","3, nicely balanced","1"],answer:0,why:"Each new value is larger than everything so far, so it always goes right, forming a chain of height 5. Search then costs O(n), not O(log n)."}},{emoji:"👪",title:"Lowest common ancestor in a BST",explain:{what:"The deepest node that is an ancestor of both targets, found in a BST by steering down from the root.",how:"While both targets are smaller go left, while both are larger go right; the first node where they split, or that equals one of them, is the LCA.",why:"Ordering tells you which side both targets are on, so you never search the other side: O(h) time and O(1) memory."},body:`The **lowest common ancestor (LCA)** of two nodes p and q is the **deepest** node that is an ancestor of both. Think of two cousins: their common ancestors include their great-grandparents, but the *lowest* one is their shared grandparent. And because a node counts as its own ancestor, if p is an ancestor of q, the LCA is p itself. 👨‍👩‍👧

Our tree:

\`\`\`text
             20
           /    \\
         10      30
        /  \\       \\
       5    15      40
           /
         12
\`\`\`

In a BST you can **steer**. Stand at the root. If both targets are smaller, the LCA must be in the left subtree; if both are larger, it's on the right. Otherwise they **split** here (one each side), or one of them *is* this node, and either way this node is the LCA.

\`\`\`python
t = Node(20, Node(10, Node(5), Node(15, Node(12))), Node(30, None, Node(40)))

def lca_bst(root, p, q):            # p and q are values in the tree
    node = root
    while node:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node
    return None

print(lca_bst(t, 12, 5).val, lca_bst(t, 12, 15).val)   # shows: 10 15
\`\`\`

LCA of 12 and 5:

| node | 12 vs node | 5 vs node | action |
|---|---|---|---|
| 20 | smaller | smaller | go left |
| 10 | larger | smaller | split: return 10 |

LCA of 12 and 15 (15 is an ancestor of 12):

| node | 12 vs node | 15 vs node | action |
|---|---|---|---|
| 20 | smaller | smaller | go left |
| 10 | larger | larger | go right |
| 15 | smaller | equal | not both on one side: return 15 |

It walks **one path**, so **O(h) time**, and it uses a plain loop with one variable, so **O(1) extra memory** and no recursion at all. ⚡`,words:["lowest common ancestor","LCA"],quiz:{q:"In the tree above, what is the LCA of 5 and 15 using the BST walk?",options:["20","15","10","5"],answer:2,why:"At 20 both are smaller, so go left to 10. At 10, 5 is smaller and 15 is larger, so they split and 10 is the LCA."}},{emoji:"🕵️",title:"LCA in a general tree: post-order reporting",explain:{what:"Finding the LCA when values are unordered: every subtree reports what it found, and the first node with finds on both sides wins.",how:"Post-order recursion: return the node if it is p or q, otherwise ask both children. Both report something: return this node. One reports: pass that up.",why:"Without ordering you cannot know which side to skip, so information must be gathered from below, and post-order is the order where children answer first."},body:`In a **general binary tree** the values are in no particular order, so *"both smaller, go left"* means nothing. You can't steer, so you must search **both** sides. And the useful information flows **upward** (a subtree has to tell its parent what it found), so use **post-order**: children first, then the node. 📬

Each call answers one question: *"Did you find p or q in your subtree? If so, return what you found; if not, return None."*

\`\`\`python
def lca(root, p, q):            # p and q are Node objects in the tree
    if root is None or root is p or root is q:
        return root             # found a target (or hit an empty spot)
    left = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right:
        return root             # one target on each side: this is the LCA
    return left or right        # pass up whichever side found something

n12 = t.left.right.left         # the node holding 12
n5 = t.left.left                # the node holding 5
print(lca(t, n12, n5).val)      # shows: 10
\`\`\`

Line by line:
- \`is\` checks for *the very same node*, not just an equal value. \`or\` means *"at least one is true"*.
- If \`root\` is \`None\`, there's nothing here: return \`None\`. If \`root\` **is** p or q, return it straight away. Even if the other target is somewhere below, this node is then the LCA: that's the *"node itself plus one side"* case. 🎯
- Otherwise ask both subtrees.
- If **both** sides report a find, p is on one side and q on the other, so this node is the deepest one above both: the LCA.
- If only one side found something, pass it up. It's either a target, or an LCA already found lower down.

\`left or right\` returns whichever one isn't \`None\` (or \`None\` if both are).

**Cost:** with no ordering to steer by, it may visit **every node**: **O(n)** time, plus O(h) memory for the recursion.`,words:["general binary tree","is","or"],quiz:{q:"In the general LCA, a node's left call returns p and its right call returns None. What does the node return?",options:["None","Itself","p, passing the find upward"],answer:2,why:"Only one side found something, so the node passes that result up with left or right. It becomes the answer only when both sides report a find."}},{emoji:"📋",title:"Tracing the general LCA, and why the BST is cheaper",explain:{what:"A full post-order trace of the general LCA and a side-by-side cost comparison with the BST walk.",how:"Calls finish children-first; targets report themselves, empty sides report None, and node 10 is the first with finds on both sides, which then travels up to the root.",why:"It shows concretely that the general version wastes work on nodes the BST version skips, which is the O(h) versus O(n) answer interviewers want."},body:`Let's trace \`lca\` for p = node 12 and q = node 5 on the same tree, pretending we can't use the ordering. Rows are in the order calls **finish** (post-order). 🎞️

| call finished | is p or q? | left result | right result | returns |
|---|---|---|---|---|
| 5 | yes (q) | not explored | not explored | 5 |
| 12 | yes (p) | not explored | not explored | 12 |
| 15 | no | 12 | None | 12 |
| 10 | no | 5 | 12 | **10** (both sides) |
| 40 | no | None | None | None |
| 30 | no | None | None | None |
| 20 | no | 10 | None | 10 |

The answer is 10, the same as the BST walk. But look at the work. The general version explored **30 and 40** too, because it had no way to know they were useless. 🐌

**Why the BST version is cheaper:**
- In a BST, comparing the targets with the current node tells you which side both are on, so you **throw away a whole side** at every step and follow **one path**: **O(h)** time, O(1) extra memory, no recursion.
- In a general tree there's no ordering, so you can't throw anything away. You use post-order DFS, where every subtree reports whether it found a target, and that may visit **every node**: **O(n)** time.

**DFS** (depth-first search) means exploring by going as deep as possible down one side before backing up; the post-order recursion above is exactly that.

🚫 Trap: don't use the BST walk on a general tree. *"Both smaller, so go left"* is meaningless without the BST rule, and the walk will confidently return the wrong node.`,words:["DFS","depth-first search"],quiz:{q:"Why can the BST version of LCA skip whole subtrees while the general version cannot?",options:["The BST version uses recursion","The BST ordering tells you which side both targets are on","General trees are always smaller"],answer:1,why:"Comparing values with the current node tells a BST walk where both targets live. Without ordering, any subtree might hold a target, so all must be searched."}},{emoji:"➕",title:"Path sums: root to leaf",explain:{what:"Carrying the remaining target down each path and checking for exactly zero at the leaves.",how:"Subtract each node's value as you go down, return remaining == 0 at a leaf, and combine the left and right answers with or.",why:"It shows the simplest way to pass information down a tree, and the leaf-only check avoids counting paths that stop halfway."},body:`New puzzle: *"Is there a path from the root down to a leaf whose values add up to a target?"* 🎯

The trick is to carry **how much is still needed** down the tree. At each node, subtract its value. When you reach a leaf, check whether exactly zero is left. Information flows **down**, so this is pre-order: deal with the node, then its children.

\`\`\`python
def has_path_sum(node, target):
    if node is None:
        return False
    remaining = target - node.val
    if node.left is None and node.right is None:
        return remaining == 0              # at a leaf: did we hit it exactly?
    return (has_path_sum(node.left, remaining) or
            has_path_sum(node.right, remaining))

print(has_path_sum(t, 57), has_path_sum(t, 50))   # shows: True False
\`\`\`

On our LCA tree (20, 10, 30, 5, 15, 12, 40), the root-to-leaf paths are:
- 20 → 10 → 5, total 35
- 20 → 10 → 15 → 12, total 57 ✅
- 20 → 30 → 40, total 90

Trace for target 57: at 20, remaining 37. At 10, remaining 27. Left to 5: it's a leaf, 27 − 5 = 22, not zero, \`False\`. Right to 15: remaining 12. At 12, a leaf, 12 − 12 = 0, \`True\`! 🎉 The \`or\` stops early, so the 30 side is never visited.

Details that catch people:
- \`==\` asks *"are these equal?"* (one \`=\` would store a value instead).
- Only check at a **leaf**. A node with one child is not the end of a path; checking there would accept a path that stops halfway.
- Values can be negative, so you can't stop early just because the running total passed the target.

**Cost:** O(n) time in the worst case (every node), O(h) memory.`,words:["=="],quiz:{q:"Why must the check `remaining == 0` happen only at a leaf?",options:["Because leaves always hold zero","Because the question asks for root-to-leaf paths, and stopping at an inner node would count a path that ends halfway","Because Python cannot compare at inner nodes"],answer:1,why:"A root-to-leaf path must end at a leaf. Reaching zero at an inner node does not count, because the path has not finished."}},{emoji:"🧾",title:"Any downward path: prefix sums",explain:{what:"Counting every downward path with a target sum using running totals from the root and a dict of totals seen on the current path.",how:"At each node add its value to the running total, look up how many earlier totals equal running minus target, record the new total, recurse, then remove it.",why:"One lookup per node replaces restarting a search from every node, cutting the work from O(n × h) to O(n)."},body:`Harder version: *"Count the paths that go **downward** (parent to child), start and end **anywhere**, and add up to the target."* 😮

Slow idea: start a fresh search from every node. That's O(n × h) time. The fast idea uses **prefix sums**. A **prefix sum** is a running total from the root down to the current node.

Here's the insight. A downward path ending at the current node adds to the target exactly when some earlier point on the current root path had running total **current − target**. (The path is the stretch between those two points, and its sum is the difference.) So keep a **dictionary**, Python's **dict**, which maps keys to values with very fast lookup, counting the running totals seen on the current path.

\`\`\`python
def count_paths(root, target):
    seen = {0: 1}                  # an empty start, so paths from the root count
    def go(node, running):
        if node is None:
            return 0
        running += node.val
        found = seen.get(running - target, 0)
        seen[running] = seen.get(running, 0) + 1   # add this total for descendants
        found += go(node.left, running) + go(node.right, running)
        seen[running] -= 1                         # remove it on the way back up
        return found
    return go(root, 0)

tree = Node(1, Node(2, Node(1)), Node(-1, None, Node(3)))
print(count_paths(tree, 3))   # shows: 4
\`\`\`

- \`{0: 1}\` creates a dict saying *"total 0 seen once"*: the empty start before the root.
- \`seen.get(k, 0)\` reads the count for \`k\`, or 0 if \`k\` isn't there yet.
- \`running += node.val\` means *"add node.val to running"*; \`-=\` subtracts.

\`\`\`text
        1
       / \\
      2   -1
     /      \\
    1        3
\`\`\`

The four paths adding to 3 are: 1→2, 2→1, 1→(−1)→3, and just 3 on its own. Each node does a fixed amount of dict work, so this is **O(n)** time and O(h) memory. 🚀`,words:["prefix sum","dictionary","dict"],quiz:{q:"The running total at a node is 10 and the target is 3. Which earlier running total would mark a path ending here that adds to 3?",options:["3","13","7","10"],answer:2,why:"The path between an earlier point and here adds to current minus earlier. 10 minus 7 is 3, so an earlier total of 7 means a matching path."}},{emoji:"↩️",title:"The step everyone forgets: remove on the way back",explain:{what:"Undoing each running total when its node is finished, so the dict only describes the current root-to-node path.",how:"After both recursive calls return, subtract one from seen[running]. Siblings explored later never see totals from a different side of the tree.",why:"Leaving stale totals in the dict counts sideways 'paths' between sibling subtrees, giving too large an answer."},body:`Look again at the line \`seen[running] -= 1\` after the two recursive calls. It **undoes** the record of this node's total once both its subtrees are finished. This undo-on-return move is called **backtracking**. 🔙

Trace with target 3:

| node | running | look for running − 3 | found | seen after adding |
|---|---|---|---|---|
| 1 (root) | 1 | −2 | 0 | {0:1, 1:1} |
| 2 | 3 | 0 | 1 (path 1→2) | {0:1, 1:1, 3:1} |
| 1 (leaf) | 4 | 1 | 1 (path 2→1) | {0:1, 1:1, 3:1, 4:1} |
| back up: remove 4, then 3 | | | | {0:1, 1:1, 3:0, 4:0} |
| −1 | 0 | −3 | 0 | {0:2, 1:1, ...} |
| 3 | 3 | 0 | 2 (paths 1→(−1)→3 and just 3) | ... |

Total: 0 + 1 + 1 + 0 + 2 = **4**. ✅

At the last row, total 0 has been seen **twice**: once as the empty start, and once at node −1 (1 + (−1) = 0). Each one marks the start of a different matching path, which is why that row finds 2.

**Why the removal matters:** without it, the totals 3 and 4 from the left side would still be in \`seen\` while exploring the right side. Then the right side could count *"paths"* that jump sideways from one sibling's subtree into the other's. That's not a downward path at all, it's teleportation. 🛸 The dict must only ever describe the **current root path**, so whatever you add on the way down, you take away on the way back up.

Negative values are allowed here, which is another reason the prefix-sum approach is used: you can't stop early just because the total went over the target.`,words:["backtracking"],quiz:{q:"What goes wrong if you forget `seen[running] -= 1`?",options:["The code crashes","Paths are counted that jump between sibling subtrees, which are not downward paths","Paths from the root are never counted"],answer:1,why:"Totals from one side stay in the dict while the other side is explored, so the code counts combinations that are not on a single downward path."}},{emoji:"📦",title:"Serialise: a tree as one line of text",explain:{what:"Flattening a tree into a comma-separated pre-order string with # for every missing child, and rebuilding it with an iterator.",how:"serialize writes the node's value, then its left subtree, then its right, writing # for None. deserialize reads one token at a time in the same order and builds left then right.",why:"Saving and sending trees is a real task, and the mirror-image code shows how a traversal order plus markers can carry the full shape."},body:`To save a tree in a file or send it over the internet, you must flatten it into text. Turning a structure into a **string** (a piece of text) is called **serialising**; rebuilding the structure from the string is **deserialising**. 📮

The recipe: write the tree in **pre-order**, and write a **null marker**, here \`#\`, wherever a child is missing. *Null* is a general programming word for *"nothing here"*, like Python's \`None\`.

\`\`\`python
def serialize(root):
    out = []
    def go(node):
        if node is None:
            out.append("#")
            return
        out.append(str(node.val))      # root first (pre-order)
        go(node.left)
        go(node.right)
    go(root)
    return ",".join(out)

def deserialize(s):
    tokens = iter(s.split(","))
    def build():
        tok = next(tokens)             # the next token is always a subtree root
        if tok == "#":
            return None
        node = Node(int(tok))
        node.left = build()            # the left subtree's tokens come next
        node.right = build()           # then the right subtree's
        return node
    return build()

small = Node(1, Node(2), Node(3, Node(4)))
s = serialize(small)
print(s)                               # shows: 1,2,#,#,3,4,#,#,#
print(serialize(deserialize(s)) == s)  # shows: True
\`\`\`

New pieces:
- \`str(5)\` turns the number 5 into the text "5"; \`int("5")\` turns text back into a number.
- \`",".join(out)\` glues the list's pieces into one string with commas between them; \`s.split(",")\` cuts a string back into pieces at each comma. Each piece is a **token**: one meaningful chunk of the text.
- \`iter(...)\` makes an **iterator**: a dispenser that hands out items one at a time with \`next(...)\` and remembers where it's up to. 🍬

\`serialize\` is the pre-order template with one extra line for \`None\`. \`deserialize\` mirrors it exactly: read a token, make the node, build its left, build its right. Each token is written once and read once, so both directions are **O(n)**.

The last line round-trips: serialise, deserialise, serialise again, and get the identical string. ✅`,words:["string","serialise","deserialise","null marker","token","iterator"],quiz:{q:"The tree is just a single node holding 7. What does serialize produce?",options:["7","7,#,#","#,7,#"],answer:1,why:"Pre-order writes the node first (7), then its left subtree (missing, so #), then its right subtree (missing, so #)."}},{emoji:"🧩",title:"Why the markers make it unambiguous",explain:{what:"Deserialising token by token, and showing that markers are what make the shape recoverable.",how:"Pre-order guarantees each token read is a subtree root, and each # closes off one missing child, so the reader always knows when to switch from left to right.",why:"Without null markers many different trees share the same value list, so the string alone could not be turned back into the right tree."},body:`Watch \`deserialize\` read \`1,2,#,#,3,4,#,#,#\`, one token per row: 🎬

| token | meaning | what build does next |
|---|---|---|
| 1 | root of the whole tree | build 1's left |
| 2 | root of 1's left subtree | build 2's left |
| # | 2 has no left child | build 2's right |
| # | 2 has no right child | 2 done; build 1's right |
| 3 | root of 1's right subtree | build 3's left |
| 4 | root of 3's left subtree | build 4's left |
| # | 4 has no left | build 4's right |
| # | 4 has no right | 4 done; build 3's right |
| # | 3 has no right | 3 done; 1 done |

\`\`\`text
      1
     / \\
    2   3
       /
      4
\`\`\`

**Two reasons it never gets confused:**
1. **Pre-order puts the root first.** Whenever \`build\` reads a token, it is the root of the subtree currently being built. No guessing. 🎯
2. **The \`#\` markers say exactly where each subtree ends.** After 2's two \`#\`s, the reader *knows* 2 is finished and the next token starts 1's right side.

And the iterator mirrors the recursion exactly: each \`build\` takes the next token and its children take the ones after, with no position counting.

**Drop the markers and it breaks. 💥** The values alone, \`1, 2, 3\`, fit all of these trees:

\`\`\`text
    1            1             1
   / \\          /               \\
  2   3        2                 2
              /                   \\
             3                     3
\`\`\`

Every one has pre-order 1, 2, 3. Without markers you'd need a **second traversal**, such as in-order, to pin down the shape. That's exactly the next technique.`,quiz:{q:"Without null markers, why is the pre-order list 1, 2, 3 not enough to rebuild the tree?",options:["Because 3 could be a child of 1 or of 2, on either side, so several shapes fit","Because pre-order lists are always sorted","Because the root is written last"],answer:0,why:"Pre-order tells you 1 is the root, but nothing says where each subtree ends, so 2 and 3 could be arranged in several shapes with the same pre-order."}},{emoji:"🏗️",title:"Rebuilding a tree from pre-order and in-order",explain:{what:"Rebuilding a unique tree from its pre-order and in-order lists, using a dict of in-order positions.",how:"Take the next pre-order value as the root, look up its in-order index, then build the left part from the stretch before that index and the right part from the stretch after it.",why:"The dict turns each root lookup from a scan into a single step, making the build O(n) instead of O(n²)."},body:`Given pre-order \`[3, 9, 20, 15, 7]\` and in-order \`[9, 3, 15, 20, 7]\`, rebuild the tree. 🧱

- The **first pre-order value is the root**: 3.
- Find 3 in in-order. Everything to its **left** (\`[9]\`) is the left subtree; everything to its **right** (\`[15, 20, 7]\`) is the right subtree.
- The next pre-order values belong first to the left subtree, then to the right. Repeat inside each part.

\`\`\`python
def build_tree(preorder, inorder):
    index = {v: i for i, v in enumerate(inorder)}   # value -> in-order position
    pre = iter(preorder)
    def build(lo, hi):                 # build from inorder[lo..hi] inclusive
        if lo > hi:
            return None
        val = next(pre)                # next pre-order value is this subtree's root
        node = Node(val)
        mid = index[val]               # fast lookup instead of searching the list
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node
    return build(0, len(inorder) - 1)

r = build_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])
print(r.val, r.left.val, r.right.val, r.right.left.val)   # shows: 3 9 20 15
\`\`\`

\`enumerate\` pairs each item with its position, so \`index\` maps each value to its **index** (its position number, counting from 0). Each \`build(lo, hi)\` handles one stretch of the in-order list.

| pre-order value | in-order range | index in in-order | left range | right range |
|---|---|---|---|---|
| 3 | 0..4 | 1 | 0..0 | 2..4 |
| 9 | 0..0 | 0 | empty | empty |
| 20 | 2..4 | 3 | 2..2 | 4..4 |
| 15 | 2..2 | 2 | empty | empty |
| 7 | 4..4 | 4 | empty | empty |

\`\`\`text
      3
     / \\
    9   20
       /  \\
      15   7
\`\`\`

**The speed-up interviewers ask about:** without the dict, finding each root means a **linear scan** (checking the list one item at a time), up to n steps for each of n nodes: **O(n²)**, about a trillion steps for a million nodes. 🐢 With the dict, each lookup is **O(1)** on average, so the whole build is **O(n)**. 🚀`,words:["index","enumerate","linear scan","O(n²)"],quiz:{q:"Why build the value-to-index dict before starting?",options:["To sort the values","So finding each root's position takes one step, making the build O(n) instead of O(n²)","Because pre-order needs it to find the root"],answer:1,why:"Scanning the in-order list for every root costs up to n steps each, O(n²) overall. A dict lookup is O(1), so the whole build becomes O(n)."}},{emoji:"⚠️",title:"Traps to dodge",body:`The slips that cost people these questions, and the fix for each: 🪤

- **Validating against children only.** A grandchild can sit on the wrong side of an ancestor (12 under 5 under 10). Fix: pass a \`(low, high)\` range down, or check that in-order is strictly increasing.
- **Forgetting to ask about duplicates.** It decides \`<\` versus \`<=\`. Ask before you write.
- **In delete, copying the successor but not removing it.** The value then appears twice. Copy, *then* delete the original from the right subtree.
- **Using the BST walk on a general tree.** *"Both smaller, go left"* means nothing without the BST rule. Use the post-order version.
- **Forgetting "p is an ancestor of q".** Both LCA versions handle it, but only because they return the node as soon as it equals a target. Drop that check and you'd keep searching below p for no reason.
- **Not removing a prefix sum on the way back up.** Sibling subtrees then see totals that are not on their path, and the count comes out too big.
- **Checking a root-to-leaf sum at a non-leaf.** A path that stops halfway is not root-to-leaf.
- **Serialising without null markers.** Many trees share the same values in pre-order, so the string can't be turned back into one unique tree.
- **Scanning the in-order list for every root.** That's O(n²). Build the value-to-index dict first.
- **Saying "O(log n)" for BST operations without saying "if balanced".** A chain-shaped BST makes search, insert and delete O(n).

Notice the pattern: almost every trap is forgetting the **one extra idea** that sits on top of an ordinary traversal. Name the extra idea out loud and the trap usually disappears. 🧠`,quiz:{q:"A candidate says BST search is always O(log n). What's the correction?",options:["It's always O(1)","It's O(h): O(log n) only if the tree is balanced, O(n) if it's a chain","It's always O(n²)"],answer:1,why:"Search walks one path, costing the height h. A balanced tree has h about log n, but a chain-shaped tree has h equal to n."}},{emoji:"🎤",title:"What to say in the interview",body:`These questions are often the **main event** of an interview round, not a warm-up. A great answer names the traversal and the extra idea in one breath, then states the costs. Lines worth practising out loud: 🗣️

- **Validate:** *"It's pre-order with a range passed down, because the BST rule is about every ancestor, not just the parent. O(n) time, O(h) space. Should equal values be allowed?"*
- **BST LCA:** *"A single walk down: go left while both are smaller, right while both are larger, and stop where they split. O(h) time, O(1) space, no recursion."*
- **General LCA:** *"Post-order: each subtree reports whether it found a target, and the first node where both sides report a find is the LCA. O(n), because without ordering I can't skip anything."*
- **Path sums:** *"Running totals in a dict for the current path, removed on the way back up. O(n)."*
- **Serialise:** *"Pre-order with a null marker, so the reader always knows the next token is a subtree root and where each subtree ends. Deserialise with an iterator. O(n) both ways."*
- **Build from two traversals:** *"First pre-order value is the root, its in-order index splits left from right, and a value-to-index dict makes it O(n) instead of O(n²)."*

Always define h (*"the height: about log n if balanced, up to n if it's a chain"*).

**Test cases to mention** (interviewers love these): 🧪
- a grandchild that breaks an ancestor's range,
- p equal to q, and p an ancestor of q,
- a single-node tree and an empty tree,
- negative values in path sums.

Saying these before you're asked signals that you think about where code breaks, not just where it works.`,quiz:{q:"The interviewer asks for the LCA in a BST with O(1) extra space. What do you describe?",options:["A post-order recursion that visits every node","Serialising the tree first","A loop that walks down, going left or right while both targets are on the same side, and stops at the split"],answer:2,why:"The BST walk uses one variable in a loop, so it needs no recursion and only O(1) extra space, in O(h) time."}},{emoji:"🏁",title:"Recap: BSTs and the one-extra-idea patterns",body:`You can now handle the tree questions that come up again and again. Here's the whole lesson in one screen: 🎉

- **BST rule:** at every node, the *whole* left subtree is smaller and the *whole* right subtree is larger. In-order visits it in sorted order.
- **Validate:** pass a \`(low, high)\` range down, tightening one side per step; a node must lie strictly inside. Or check that in-order is strictly increasing. A child-only check misses grandchildren like 12 under 5 under 10. Ask about duplicates.
- **Search, insert, delete:** one path, **O(h)**. Delete with two children copies in the in-order successor (smallest in the right subtree), then deletes the original.
- **LCA in a BST:** walk down until the targets split, or one equals the node. **O(h)** time, **O(1)** memory.
- **LCA in a general tree:** post-order; each subtree reports a find; the first node with finds on both sides (or that is a target) is the LCA. **O(n)**, because nothing can be skipped.
- **Root-to-leaf sum:** carry the remaining amount down; check for zero only at leaves.
- **Any downward path sum:** running totals in a dict for the current path; look up running − target; remove each total on the way back up. **O(n)**.
- **Serialise:** pre-order plus \`#\` for missing children; deserialise with an iterator. Unambiguous because each token read is a subtree root and the markers say where subtrees end. **O(n)**.
- **Build from pre-order + in-order:** the first pre-order value is the root, its in-order index splits left from right; a value-to-index dict makes it **O(n)**, not O(n²).
- **Always** state time and memory, and say what h is: about log n if balanced, up to n if it's a chain.

The big idea: **most tree questions are an ordinary traversal plus one extra idea.** Spot the extra idea, and the code nearly writes itself. 🌳✨`}],glossary:[{term:"interview",meaning:"A job interview, here one where you solve programming puzzles out loud."},{term:"tree",meaning:"Data arranged like an upside-down family tree: one item at the top, splitting into more items below."},{term:"node",meaning:"One item in a tree: a value plus links to up to two nodes below it."},{term:"value",meaning:"The piece of data a node holds, such as the number 10."},{term:"parent",meaning:"A node that links down to another node; the lower node is its child."},{term:"child",meaning:"A node directly below another node, reached by its left or right link."},{term:"root",meaning:"The top node of a tree, the only one with no parent."},{term:"leaf",meaning:"A node with no children."},{term:"None",meaning:`Python's word for "nothing here"; a missing child or an empty tree.`},{term:"binary tree",meaning:"A tree where each node has at most two children, called left and right."},{term:"ancestor",meaning:"A node you can walk down from to reach another node. Here a node counts as its own ancestor."},{term:"descendant",meaning:"A node you can reach by walking down from another node."},{term:"subtree",meaning:"A node together with all of its descendants."},{term:"height",meaning:"The number of levels in a tree: the nodes on the longest path from the root to a leaf."},{term:"h",meaning:"Short for the height of a tree. About log n when balanced, up to n for a chain."},{term:"binary search tree",meaning:"A binary tree where, at every node, the whole left subtree is smaller and the whole right subtree is larger."},{term:"BST",meaning:"Short for binary search tree."},{term:"traversal",meaning:"A way of visiting every node of a tree exactly once."},{term:"pre-order",meaning:"Traversal order: the node, then its left subtree, then its right subtree."},{term:"in-order",meaning:"Traversal order: left subtree, then the node, then the right subtree. Gives sorted order on a BST."},{term:"post-order",meaning:"Traversal order: left subtree, right subtree, then the node. Used when answers flow up from children."},{term:"sorted",meaning:"Arranged in order, from smallest to largest."},{term:"code",meaning:"Instructions written for a computer to follow."},{term:"Python",meaning:"The programming language used in this lesson, designed to read almost like English."},{term:"object",meaning:"A piece of data Python keeps in memory, made from a class."},{term:"class",meaning:"A blueprint for making objects of one kind, such as Node."},{term:"def",meaning:"The Python word that starts a function definition."},{term:"function",meaning:"A named, reusable recipe of steps that can take inputs and give back a result."},{term:"__init__",meaning:"The special function Python runs automatically to set up a new object."},{term:"self",meaning:"Inside a class, the name for the object currently being made or used."},{term:"default value",meaning:"The value an input takes when you leave it out, such as left=None."},{term:"attribute",meaning:"A named slot inside an object, such as val or left, read with a dot."},{term:"variable",meaning:"A name that labels a piece of data so you can use it later."},{term:"print",meaning:"The Python tool that shows a value on the screen."},{term:"comment",meaning:"Text after # in Python code: a note for humans that the computer ignores."},{term:"Big-O",meaning:"A way of describing how work or memory grows as the input grows, ignoring small details."},{term:"n",meaning:"The number of nodes in the tree."},{term:"O(1)",meaning:"A fixed amount of work or memory, whatever the size of the input."},{term:"O(h)",meaning:"Work or memory that grows with the height of the tree."},{term:"O(n)",meaning:"Work or memory that grows in step with the number of nodes."},{term:"O(log n)",meaning:"Work that grows with log n: about 20 steps for a million items."},{term:"logarithm",meaning:"How many times you can halve a number before reaching 1; log2 of a million is about 20."},{term:"balanced",meaning:"A bushy tree with each level about full, so its height is about log n."},{term:"skewed",meaning:"A tree where each node has one child, forming a chain whose height equals n."},{term:"recursion",meaning:"A function solving a problem by calling itself on a smaller part, such as a subtree."},{term:"recursive",meaning:"Describes a function that uses recursion, meaning it calls itself."},{term:"call stack",meaning:"Python's record of every function call that has started but not yet finished."},{term:"local check",meaning:"Comparing a node only with its immediate children, which misses ancestors' rules."},{term:"allowed range",meaning:"The (low, high) bounds a node's value must sit strictly inside, built from its ancestors."},{term:"base case",meaning:"The smallest version of a problem, answered directly so recursion stops, such as node is None."},{term:"return",meaning:"Hands a result back from a function and ends that function."},{term:"infinity",meaning:'A value bigger than any number; Python writes it float("inf"), and minus infinity float("-inf").'},{term:"and",meaning:`Python's "both must be true"; it stops early if the first part is already False.`},{term:"duplicate",meaning:"A value that appears more than once in the same tree or list."},{term:"strictly increasing",meaning:"Each value is larger than the one before it, with no ties allowed."},{term:"list",meaning:"Python's ordered collection of items, written with square brackets like [5, 10]."},{term:"append",meaning:"Add an item to the end of a list."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item in a collection."},{term:"range",meaning:"A Python tool that counts: range(1, 4) gives 1, 2, 3."},{term:"len",meaning:"A Python tool that gives how many items a collection holds."},{term:"while loop",meaning:"A loop that keeps repeating as long as its condition stays true."},{term:"elif",meaning:`Python's "else, if": a test checked only when the earlier tests failed.`},{term:"in-order successor",meaning:"The next value after a node in sorted order; the smallest value in its right subtree."},{term:"bisect",meaning:"A built-in Python module for finding where a value belongs in a sorted list."},{term:"module",meaning:"A toolbox of ready-made code you can load into a Python program."},{term:"lowest common ancestor",meaning:"The deepest node that is an ancestor of both of two given nodes."},{term:"LCA",meaning:"Short for lowest common ancestor."},{term:"general binary tree",meaning:"A binary tree whose values follow no ordering rule, unlike a BST."},{term:"is",meaning:`Python's check for "the very same object", not just an equal value.`},{term:"or",meaning:`Python's "at least one is true"; a or b also gives back whichever of them is not empty.`},{term:"DFS",meaning:"Short for depth-first search."},{term:"depth-first search",meaning:"Exploring a tree by going as deep as possible down one side before backing up."},{term:"==",meaning:`Python's test for "are these equal?". A single = stores a value instead.`},{term:"prefix sum",meaning:"A running total of values from the start of a path, here the root, up to the current point."},{term:"dictionary",meaning:"A Python collection that maps keys to values, with very fast lookup by key."},{term:"dict",meaning:"Short for dictionary, written like {0: 1}."},{term:"backtracking",meaning:"Undoing a change when you return from exploring a choice, so later choices start clean."},{term:"string",meaning:'A piece of text, such as "1,2,#".'},{term:"serialise",meaning:"Turn a structure such as a tree into a string so it can be saved or sent."},{term:"deserialise",meaning:"Rebuild a structure such as a tree from its string form."},{term:"null marker",meaning:'A symbol, here #, written where a child is missing. Null means "nothing here".'},{term:"token",meaning:'One meaningful chunk of a string after cutting it up, such as "3" or "#".'},{term:"iterator",meaning:"A dispenser that hands out items one at a time with next() and remembers its place."},{term:"index",meaning:"The position number of an item in a list, counting from 0."},{term:"enumerate",meaning:"A Python tool that pairs each item of a list with its index."},{term:"linear scan",meaning:"Checking the items of a list one by one from the start until you find what you need."},{term:"O(n²)",meaning:"Work that grows with n times n: a thousand items means about a million steps."}]};export{e as default};
