const e={id:"tries-build-and-use",unitId:"tries-intervals-bits",order:2,title:"Build a trie and use it for prefix problems",summary:"A trie is a tree that stores words character by character so that words sharing a beginning share the same path. This lesson builds the standard twenty-line implementation (insert, search, starts_with), traces it by hand, and then uses it for autocomplete, Word Search II (finding many words on a letter board in one pass) and wildcard search. It finishes with an honest comparison against a hash set, so you can say when a trie is worth it and when it is not.",keyPoints:["A trie node holds a dict of children keyed by character plus an end-of-word flag. The root represents the empty prefix.","insert, search and starts_with each walk one edge per character, so they take O(L) steps for a string of length L, no matter how many words are stored.",'search must reach the last node and find the end flag set; starts_with only needs the walk not to fall off. That is how "app" can be a prefix without being a word.',"Space is O(total characters inserted) in the worst case, less when prefixes are shared, but every Python node is a dict with real memory overhead.","Autocomplete: walk to the prefix node in O(L), then DFS below it collecting words, stopping at a limit if one is given.","Word Search II: put every word in the trie and DFS the board once, moving down the trie in step with the board. Prune as soon as the next letter has no child; shared prefixes are explored once for all words; when you hit an end marker, record the word and clear the marker so it is not reported twice.","Wildcard search ('.' matches any letter) is a DFS over all children at each dot, exponential in the number of dots in the worst case.","A hash set also answers exact membership in O(L), with less code and memory. The trie wins only for prefix questions (starts_with, autocomplete, wildcards) and shared walks like Word Search II; if the problem only asks exact membership, use the set and say why."],body:"",resources:[{title:"NeetCode: Implement Trie (Prefix Tree)",url:"https://neetcode.io/problems/implement-prefix-tree",type:"practice",free:!0},{title:"GeeksforGeeks: Trie insert and search",url:"https://www.geeksforgeeks.org/trie-insert-and-search/",type:"article",free:!0},{title:"Tech Interview Handbook: Trie cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/trie/",type:"article",free:!0}],video:{youtubeId:"oobqoCJlHA0",title:"Implement Trie (Prefix Tree) - Leetcode 208",channel:"NeetCode"},check:[{q:"Describe the trie node you would write in an interview and explain why insert, search and starts_with are all O(L).",rubric:["Each node holds a dict of children keyed by character plus a boolean end-of-word flag.","All three operations walk one edge per character of the input, so they take O(L) steps for a word of length L, independent of how many words are stored.","search checks the end flag at the final node; starts_with only checks that the walk did not fall off.","Space is O(total characters) in the worst case, with real per-node dict overhead in Python."]},{q:"Explain how a trie makes Word Search II (many words on one board) faster than running word search once per word.",rubric:["Put every word in the trie, then DFS the board once, moving down the trie in step with the board walk.","Prune immediately when the current cell's letter has no child in the trie node, which cuts most branches early.","Shared prefixes are explored once across all words rather than once per word.","When you reach an end-of-word flag, record the word and clear the flag (or remove the leaf) so it is not reported twice."]},{q:"An interviewer asks why you did not just use a hash set. Give an honest comparison and say when the trie actually wins.",rubric:["A hash set gives O(L) exact membership too, with less code and lower memory overhead per entry.","The trie wins for prefix queries: autocomplete, starts_with, and wildcard matching, which a set cannot answer without scanning.","It also wins when many lookups share a walk, as in Word Search II, because the structure guides pruning.","If the problem only ever asks exact membership, the set is the right answer and saying so shows judgement."]}],bites:[{emoji:"📖",title:"How a paper dictionary finds 'apple'",body:`Think about finding "apple" in a paper dictionary. 📖 You don't read every page from the start. You flick to the **A** section, then the **AP** pages, then **APP**, narrowing down **one letter at a time**.

And notice something lovely: every word starting with "app" (app, apple, applause, apply...) sits **together in one place**. If a friend asks *"what words start with app?"*, you just point at that block.

Now think about how a beginner might store words in a program: a Python **set** (a bag of items with no repeats).

- *"Is 'apple' in the bag?"* **Instant.** ⚡ Sets are brilliant at this.
- *"Which words start with 'app'?"* **Slow.** 🐌 The set has no idea which words share a beginning, so it has to check **every single word**.

That second kind of question is everywhere:
- the **search box** that suggests completions as you type,
- the **spell-checker** suggesting what you meant,
- **word games** like Boggle, hunting for words on a board of letters.

The computer version of the dictionary's letter-by-letter organisation is called a **trie** (said "try", from re**trie**val). It's one of the most satisfying structures to build, and it's only about 20 lines of Python.

**By the end of this lesson you'll be able to:**
1. build a trie from memory and explain why it's fast,
2. use it for **autocomplete** (suggesting completions),
3. use it to find **many words on a letter board in one go** (a famous interview problem),
4. support a **wildcard** like \`.\` meaning "any letter",
5. and give an honest answer when an interviewer asks: ***"why not just use a set?"*** 🎤`,words:[],quiz:{q:"What does a paper dictionary do that a set doesn't?",options:["Stores more words","Keeps words with the same beginning together, so you can find them all at once","Checks exact words faster"],answer:1,why:"The dictionary groups words by their beginnings. A set is great at exact lookups but has no idea which words share a beginning."}},{emoji:"🧰",title:"The Python toolkit",explain:{what:"The Python basics for this lesson (strings, lists, functions, if, loops, True/False, None) and the idea of a prefix.",how:"Strings are text read character by character; lists hold items by index; functions return answers; a for loop visits items one at a time. A prefix is any beginning of a word.",why:"A trie is built by walking a word's characters one at a time, and every trie question is a question about prefixes."},body:'**Code** is instructions for a computer, written in a **programming language**; we use **Python**.\n\n- A **string** is text in quotes: `"apple"`. Each letter is a **character**. We\'ll write **L** for a word\'s length.\n- A **list** is items in order: `["app", "apt"]`. Each position is an **index**, counted from 0. `board[r][c]` means "row r, then position c within that row".\n- A **function** is a named recipe made with **`def`**; **`return`** hands back the answer (a bare `return` just stops).\n- **`if`** runs lines only when a test is true. **`True`** and **`False`** are Python\'s yes and no; a yes/no value is a **boolean**.\n- A **loop** repeats code; a **for loop** runs once per item: `for ch in "app":` gives a, p, p.\n- **`print`** shows output; `#` starts a **comment** (a note for humans).\n- **`None`** is Python\'s word for "nothing here".\n\n```python\nword = "apple"\nprint(len(word), word[:3], word.startswith("app"))   # shows: 5 app True\nfor ch in word[:2]:\n    print(ch)                                         # shows: a, then p\n```\n\nLine by line: `len(word)` counts 5 characters. `word[:3]` is the first 3 characters, `"app"`. `startswith("app")` asks *"does it begin with app?"*: `True`. The loop prints the first two characters, one per line.\n\nA **prefix** is any beginning of a word: "a", "ap", "app", "appl" and "apple" are all prefixes of "apple" (a word counts as a prefix of itself). Every question in this lesson is really about prefixes. 🔤',words:["code","programming language","Python","string","character","L","list","index","function","def","return","if","True","False","boolean","loop","for loop","print","comment","None","prefix"],quiz:{q:'Which is a prefix of "apple"?',options:['"ple"','"appl"','"pple"'],answer:1,why:'A prefix is a beginning. "appl" is the first four letters; the others are endings or middles.'}},{emoji:"📏",title:"Measuring speed, and the set's blind spot",explain:{what:"Big-O describes how work grows; a hash set answers exact membership in O(L) but must scan every word for prefix questions.",how:"The set hashes the word (one step per character) and jumps to its spot. But similar words get unrelated hashes, so finding words with a given beginning means checking all N of them.",why:"This is exactly the gap a trie fills, and the honest comparison interviewers ask about: equal for exact lookups, very different for prefixes."},body:`To compare ways of storing words we need a speed language. Programmers use **Big-O**: a label for **how the work grows** as the input grows, ignoring small fixed extras. How a program's running time grows is its **time complexity**.

- **O(1)**: the work stays the same whatever the size, like a light switch. 💡
- **O(n)**: work grows in step with n items. Twice the items, twice the work.
- **O(L)**: work grows with the **length of one word**. A 5-letter word takes about 5 steps, whatever else is stored.

Python's **set** is a **hash set**: it turns each word into a number called a **hash**, which says exactly where in **memory** (the computer's working storage, like numbered boxes) to keep it. Computing the hash takes about one step per character, then Python jumps **straight** there. So *"is apple stored?"* costs **O(L)**, whether the set holds 10 words or 10 million. 🎯

\`\`\`python
words = {"app", "apple", "apt", "bat"}
print("apple" in words)                        # shows: True
print(sorted(w for w in words if w.startswith("ap")))   # shows: ['app', 'apple', 'apt']
\`\`\`

The second line works, but look at **how**: it loops over **every** word and checks each. (**\`sorted\`** puts the results in alphabetical order, since a set keeps no order.)

| Words stored (N) | exact check, O(L) | "starts with ap?", checks every word |
|---|---|---|
| 1,000 | about 5 steps | 1,000 checks |
| 10 million | about 5 steps | 10 million checks 🐌 |

**Why?** The hashes of "app" and "apple" are unrelated numbers in unrelated boxes. The set has no idea they share a beginning. To answer prefix questions fast, we need a structure that **groups words by their beginnings**. 🌳`,words:["Big-O","time complexity","O(1)","O(n)","set","hash set","hash","memory","sorted","N"],quiz:{q:`A set holds 10 million words. Roughly how much work is "is 'apple' stored?"`,options:["About 10 million steps","About 50 million steps","About 5 steps (hash the 5 characters, jump there)"],answer:2,why:"Exact membership is O(L): it depends on the word's length, not on how many words are stored."}},{emoji:"🌳",title:"The shape of a trie",explain:{what:"A trie is a tree where each edge is one character, so paths from the root spell prefixes and shared beginnings share nodes.",how:"Each node has children (one per next character) and an end-of-word flag. Walk from the root one character at a time; the flag on the final node says whether a word ends there.",why:"Walking a prefix takes one step per character, and the flag is what distinguishes a stored word from a prefix of one."},body:`Some words first:
- A **tree** is a structure of **nodes** (individual boxes) linked downward from one top node, the **root**. Think of an upside-down family tree.
- The nodes directly below a node are its **children**. A node with no children is a **leaf**. 🍃
- An **edge** is the link from a node down to one of its children.
- A **trie** is a tree where **each edge stands for one character**, so each path down from the root spells a prefix. The root itself stands for the empty prefix (no letters yet).

Insert "app", "apple", "apt" and "bat". A \`*\` marks a node where a stored word **ends**:

\`\`\`text
(root)
 ├─ a
 │   └─ p
 │       ├─ p *            "app"
 │       │   └─ l
 │       │       └─ e *    "apple"
 │       └─ t *            "apt"
 └─ b
     └─ a
         └─ t *            "bat"
\`\`\`

What to notice:
- "app", "apple" and "apt" **share** the a and p nodes. Shared beginnings are stored **once**. ♻️
- The second p has a \`*\`: "app" is a word **in its own right**, even though the path carries on to "apple".
- The first p has **no** \`*\`: "ap" is only a prefix, never inserted.

That \`*\` is the **end-of-word flag**: a yes/no on every node meaning *"a stored word finishes here"*. It's the **only** thing separating real words ("app") from mere prefixes ("ap"). Without it, inserting "apple" would make the trie claim "a", "ap", "app" and "appl" were all words. 🙈

To find everything starting with "ap": walk a → p (two steps), and everything hanging below that node is an answer. You never look at "bat". 🎯`,words:["tree","node","root","children","leaf","edge","trie","end-of-word flag"],quiz:{q:"In the drawing, what does the `*` on the second p tell you?",options:['That "app" is a stored word',"That p is a leaf",'That "apple" is stored'],answer:0,why:'The flag marks where a stored word ends. The path continues to "apple", but the flag says "app" itself was inserted too.'}},{emoji:"📚",title:"Dictionaries, get and setdefault",explain:{what:"A dictionary links keys to values; get reads safely, while setdefault reads or, if missing, stores a default.",how:"get(key) returns the value or None and never changes anything. setdefault(key, default) returns the existing value, or stores default and returns it. Each lookup is O(1) on average.",why:"A trie uses setdefault when inserting (to create missing children) and get when searching (so failed searches don't add junk nodes)."},body:`Each trie node needs to look up *"which child goes with this character?"*. Python's tool for that is a **dictionary**: a lookup table of pairs, where each **key** (here, a character) is linked to a **value** (here, a child node). \`{}\` is an empty one.

\`\`\`python
kids = {}
kids["a"] = "node A"
print(kids.get("a"), kids.get("z"))          # shows: node A None
x = kids.setdefault("b", "node B")           # "b" missing: store it, return it
y = kids.setdefault("a", "something else")   # "a" present: return what's there
print(x, y, kids)                            # shows: node B node A {'a': 'node A', 'b': 'node B'}
\`\`\`

Line by line:
- \`kids["a"] = "node A"\` stores a pair: key "a", value "node A".
- **\`.get(key)\`** looks a key up **safely**: the value if present, \`None\` if not. It **never changes** the dictionary. 👀
- **\`.setdefault(key, default)\`** means *"give me the value for this key; if there isn't one, store \`default\` first and give me that"*. It **may change** the dictionary. ✍️
- The second \`setdefault\` found "a" already there, so it ignored "something else" and returned "node A".

**Why this matters:** both are used in the trie, and mixing them up is a real trap.
- **Inserting** a word should **create** missing children: use \`setdefault\`.
- **Searching** should **never** create anything: use \`get\`. If a search used \`setdefault\`, every failed search would quietly add useless empty nodes. One test inserted "cat" (3 nodes), then searched for "dog" and "cow" using \`setdefault\`: the trie grew to **8** nodes, all junk. 🗑️

Each dictionary lookup takes **O(1)** on average, a fixed amount of work. That's why a trie step costs one fixed step per character.`,words:["dictionary","key","value","get","setdefault"],quiz:{q:'`d = {}` then `d.setdefault("x", 5)`, then `d.setdefault("x", 9)`. What is `d["x"]`?',options:["9","5","None"],answer:1,why:'The first call stores 5. The second finds "x" already present, so it leaves 5 alone and returns it.'}},{emoji:"🏗️",title:"Classes: blueprints for nodes",explain:{what:"A class is a blueprint; TrieNode objects each carry a children dictionary and an end flag as attributes.",how:"__init__ runs whenever a node is created, storing an empty dictionary and end = False on self. Methods are functions inside the class that work on one object.",why:"A node is the building block of the trie; keeping it to two attributes keeps the code tiny, and __slots__ can trim its memory."},body:'A trie node is a **thing** with two parts: its children dictionary and its end flag. Python lets you design new kinds of thing with a **class**, a blueprint. Each thing made from it is an **object**.\n\n```python\nclass TrieNode:\n    def __init__(self):\n        self.children = {}            # character -> TrieNode\n        self.end = False              # a stored word ends here\n\nn = TrieNode()\nn.children["a"] = TrieNode()\nprint(n.end, list(n.children))        # shows: False [\'a\']\n```\n\nLine by line:\n- `class TrieNode:` starts the blueprint.\n- `def __init__(self):` is the setup function Python runs **automatically** whenever a new TrieNode is made. **`self`** means "the particular object being set up".\n- `self.children = {}` gives this node its **own** empty dictionary. A value stored on an object like this is an **attribute**.\n- `self.end = False`: a brand-new node isn\'t the end of any word yet.\n- `n = TrieNode()` makes one node; `n.children["a"] = TrieNode()` hangs a new child under the key "a". `list(n.children)` lists the keys: `[\'a\']`.\n\nA function defined inside a class (like `__init__`, or `insert` coming next) is a **method**: it belongs to the class and works on one object via `self`.\n\n**Optional trim:** each Python object normally carries a hidden dictionary of its attributes, which costs memory. Writing `__slots__ = ("children", "end")` inside the class tells Python *"these are the only two attributes"*, so it skips that hidden dictionary and saves memory per node. A nice point to mention as an optimisation. 💾',words:["class","object","self","attribute","method","__slots__"],quiz:{q:"What is the value of `end` on a freshly made TrieNode?",options:["True","None","False"],answer:2,why:"__init__ sets self.end = False. It only becomes True when a word is inserted that finishes at this node."}},{emoji:"🔨",title:"The Trie class: insert",explain:{what:"insert walks a word from the root, creating any missing children with setdefault, then sets the end flag on the last node.",how:"For each character, setdefault returns the existing child or creates and stores a new one, and node steps down to it. After the loop, node.end = True.",why:"Shared beginnings are reused, saving space, and the cost is O(L) per word no matter how many words the trie already holds."},body:`\`\`\`python
class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.end = True
\`\`\`

Line by line:
- A \`Trie\` holds just one thing: the root, an empty node standing for the empty prefix.
- \`insert(word)\` starts at the root: \`node = self.root\`.
- \`for ch in word:\` takes one character at a time.
- \`node = node.children.setdefault(ch, TrieNode())\` does two jobs in one line: if a child for \`ch\` exists, return it; if not, **create** an empty node, store it, and return it. Either way, \`node\` steps **down** to that child. 👇
- After the last character, \`node.end = True\`: a stored word finishes here. ✅

**Insert "app", then "apple", into an empty trie:**

| Word | Character | Child exists? | What happens |
|---|---|---|---|
| "app" | a | no | create a, step down |
| | p | no | create p, step down |
| | p | no | create p, step down; set end |
| "apple" | a | yes | step down |
| | p | yes | step down |
| | p | yes | step down |
| | l | no | create l, step down |
| | e | no | create e, step down; set end |

"apple" created only **2** new nodes: its first three characters were already there. ♻️

**Cost:** one dictionary step per character, so **O(L)** for a word of length L. And that cost **doesn't depend on how many words are already stored**: inserting into a trie of 10 words or 10 million takes the same number of steps. 🚀

(A small surprise: \`TrieNode()\` inside \`setdefault\` builds a new node every time, even when it's thrown away because the child exists. That's harmless here, just slightly wasteful.)`,words:[],quiz:{q:'The trie holds "app" and "apple". You insert "apt". How many new nodes are created?',options:["3","1","0"],answer:1,why:"a and p already exist, so only t (a new child of the first p) is created, and its end flag is set."}},{emoji:"🔎",title:"Searching: search and starts_with",explain:{what:"search and starts_with both use _walk, which follows characters with get and returns None if it falls off.",how:"_walk steps through children one character at a time, returning None at a missing child or the final node otherwise. search also needs that node's end flag; starts_with needs only a successful walk.",why:"The flag check is the whole difference between 'is this a stored word?' and 'does any word start with this?'."},body:`\`\`\`python
class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.end = True

    def _walk(self, s):
        node = self.root
        for ch in s:
            node = node.children.get(ch)
            if node is None:
                return None           # fell off: nothing stored starts with s
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.end

    def starts_with(self, prefix):
        return self._walk(prefix) is not None
\`\`\`

(This is the full Trie class, with \`insert\` repeated so it's all in one place.)

The three new methods:
- **\`_walk(s)\`** follows the characters of \`s\` from the root **without creating anything**: it uses \`get\`, so a missing child gives \`None\`. Missing child means the walk "**fell off**" the trie: no stored word starts with \`s\`, so return \`None\`. Otherwise return the node it reached. The leading underscore is a Python habit meaning *"a helper for inside the class, not for outside users"*.
- **\`search(word)\`**: is the word **stored**? The walk must succeed (\`node is not None\`) **and** (\`and\` needs both to be true) the end flag must be set.
- **\`starts_with(prefix)\`**: does **any** stored word begin with this? Only the walk needs to succeed.

**The difference in one line:** \`search\` checks the **flag**; \`starts_with\` only checks that the walk **didn't fall off**. That's how "app" can be a prefix of "apple" without being a word itself (until you insert it).

Sharing \`_walk\` means the loop is written once instead of twice. Fewer places for mistakes. ✂️`,words:["_walk","search","starts_with","and"],quiz:{q:'The trie holds only "apple". What do `search("app")` and `starts_with("app")` return?',options:["True, True","False, False","False, True"],answer:2,why:"The walk a-p-p succeeds, so starts_with is True. But the end flag on the second p was never set, so search is False."}},{emoji:"🔍",title:"Worked example: building and querying",explain:{what:"A full trace: inserting four words builds 9 nodes, then four questions show search and starts_with side by side.",how:"Each insert reuses existing nodes and creates only the missing ones. Each question walks the characters; search additionally checks the final node's end flag.",why:"Tracing by hand is how you prove to an interviewer that the flag distinguishes 'ap' (prefix) from 'app' (word)."},body:`\`\`\`python
t = Trie()
for w in ["app", "apple", "apt", "bat"]:
    t.insert(w)
print(t.search("app"), t.search("ap"), t.starts_with("ap"), t.search("apples"))
# shows: True False True False
\`\`\`

**Building it:**

| Operation | Characters walked | New nodes | Flag set on |
|---|---|---|---|
| insert "app" | a, p, p | a, p, p | second p |
| insert "apple" | a, p, p (existing), l, e | l, e | e |
| insert "apt" | a, p (existing), t | t | t |
| insert "bat" | b, a, t | b, a, t | t |

That's 9 nodes for 15 characters, thanks to sharing. ♻️

**Asking questions:**

| Question | Characters walked | What happens | Result |
|---|---|---|---|
| search "app" | a, p, p | node found, flag set | **True** |
| search "ap" | a, p | node found, flag **not** set | **False** |
| starts_with "ap" | a, p | node found | **True** |
| search "apples" | a, p, p, l, e, then **no s** | fell off | **False** |

Read those middle two rows together: the **same walk** to the same node gives \`False\` for \`search\` and \`True\` for \`starts_with\`. The only difference is the flag. 🏁

And "apples" shows the walk falling off **after** a real word: the path goes right through "apple", but there's no s child, so \`_walk\` returns \`None\`.`,words:[],quiz:{q:'After inserting the four words, what does `starts_with("ba")` return, and what does `search("ba")` return?',options:["True and False","True and True","False and False"],answer:0,why:`The walk b-a succeeds (it's on the way to "bat"), so starts_with is True. No word ends at a, so search is False.`}},{emoji:"⏱️",title:"Why everything is O(L), and what it costs in memory",explain:{what:"Every trie operation is O(L) regardless of how many words are stored, but Python nodes are memory-hungry.",how:"Each operation takes one O(1) dictionary step per character. Space is at most one node per character inserted, less with sharing, but each node is an object plus a dictionary costing roughly a hundred bytes or more.",why:"Stating both the O(L) speed and the real memory cost is the balanced answer interviewers look for, and it motivates the set-versus-trie discussion."},body:`**Time.** \`insert\`, \`search\` and \`starts_with\` each do **one dictionary step per character**, and each step is O(1) on average. So each costs **O(L)**.

The key sentence for interviews: ***the number of stored words doesn't appear in that cost.*** A trie with 10 words and a trie with 10 million words both answer \`search("apple")\` in **5 steps**. The walk only ever visits the nodes on that one path; the rest of the trie may as well not exist. 🎯

Compare a plain list of words, where finding one means checking each in turn: **O(N × L)** in the worst case.

**Space.** In the worst case, no two words share a beginning, so every character inserted gets its own node: space is **O(total characters inserted)**. Shared prefixes reduce that, often a lot (9 nodes for 15 characters in our example).

**But be honest about Python.** Each node is an object **plus** a dictionary. Even an empty dictionary takes about 64 **bytes** (a byte is one small storage box, about one letter of text), and a node with its object overhead typically costs a hundred bytes or more. So:

| Words | Rough trie size in Python |
|---|---|
| 1,000 | well under a megabyte |
| 1 million | **hundreds of megabytes** 😬 |

(A **megabyte** is about a million bytes.) The same million words in a set might take a few tens of megabytes.

**Trimming it:** \`__slots__ = ("children", "end")\` on the node class removes each object's hidden attribute dictionary. Mention it as an optimisation; it helps, but each node still has its children dictionary.

Saying both halves (*fast, but memory-hungry in Python*) shows the interviewer you see the trade-off, not just the trick. ⚖️`,words:["byte","megabyte"],quiz:{q:'Why does the number of stored words not affect the cost of search("apple")?',options:["Because Python remembers old answers","Because tries are sorted","Because the walk only visits the 5 nodes on that one path"],answer:2,why:"Each step follows one child. However large the trie, the walk touches only the nodes along that word's path."}},{emoji:"✍️",title:"Autocomplete: walk, then explore",explain:{what:"Autocomplete walks to the prefix's node, then a depth-first search below it collects stored words, stopping at a limit.",how:"dfs(node, path) returns early if enough words are found, records path if node's flag is set, then calls itself on each child in alphabetical order with that character added.",why:"The search only visits the part of the trie below the prefix, and the limit stops it early, so results come back fast even for huge word lists."},body:`**Goal:** given a prefix, list the stored words that start with it, like a search box suggesting completions. ✍️

**Plan:** walk to the prefix's node (O(L)), then explore **everything below it**, collecting words where the flag is set.

The exploring uses a **DFS** (depth-first search): visit everything below a node by going **as deep as possible down one path**, then backing up to try the next. Our DFS is written with **recursion**: a function that calls itself on a smaller part of the problem (here, on each child).

\`\`\`python
def words_with_prefix(trie, prefix, limit=10):
    start = trie._walk(prefix)
    out = []

    def dfs(node, path):
        if len(out) >= limit:
            return                                # enough results: stop exploring
        if node.end:
            out.append(path)
        for ch in sorted(node.children):          # alphabetical order
            dfs(node.children[ch], path + ch)

    if start is not None:
        dfs(start, prefix)
    return out
\`\`\`

Line by line:
- \`limit=10\` gives a **default**: if the caller doesn't say, stop after 10 results.
- \`start\` is the prefix's node, or \`None\` if nothing starts with the prefix.
- \`out = []\` collects answers. **\`append\`** adds an item to the end of a list.
- \`dfs(node, path)\` is an **inner function** (defined inside another, so it can use \`out\` directly). \`path\` is the full string spelled from the root down to \`node\`.
- If we already have \`limit\` results, \`return\` straight away.
- If a word ends here, record it.
- Then visit each child in alphabetical order (\`sorted\` on a dictionary gives its keys in order), adding that child's character to \`path\`.
- Only run the DFS if the prefix exists.

The \`limit\` is what a real search box wants: nobody needs 50,000 suggestions for "a". 🙂`,words:["DFS","depth-first search","recursion","default","append","inner function"],quiz:{q:"Why does dfs check `node.end` before looping over the children?",options:['So a word like "app" is recorded even though "apple" continues below it',"To skip leaves","Because children have no flags"],answer:0,why:'Words can end in the middle of a path. Checking the flag first records "app"; the loop then carries on down to "apple".'}},{emoji:"🔍",title:"Worked example: autocomplete in action",explain:{what:"Tracing autocomplete shows the walk to the prefix, the alphabetical depth-first exploration below it, and the limit stopping it early.",how:"Walk a-p, then visit the second p (record app), l, e (record apple), and stop at t because the limit of 2 is reached. For 'z' the walk falls off, so the answer is empty.",why:"It shows the cost is O(L) plus the visited part, not the whole word list, and that storing top completions per node can make it just the walk."},body:`\`\`\`python
print(words_with_prefix(t, "ap"))         # shows: ['app', 'apple', 'apt']
print(words_with_prefix(t, "ap", 2))      # shows: ['app', 'apple']
print(words_with_prefix(t, "z"))          # shows: []
\`\`\`

**Trace \`words_with_prefix(t, "ap", 2)\`:**

| Step | Node | path | Action | out |
|---|---|---|---|---|
| walk | root → a → p | | reached first p | [] |
| 1 | first p | "ap" | no flag; children p, t | [] |
| 2 | second p | "app" | flag set: record | ["app"] |
| 3 | l | "appl" | no flag | ["app"] |
| 4 | e | "apple" | flag set: record | ["app", "apple"] |
| 5 | t | "apt" | out already has 2: **stop** | ["app", "apple"] |

For "z": the root has no z child, \`_walk\` returns \`None\`, the DFS never runs, and we get \`[]\`.

**Cost:** O(L) for the walk, **plus** time for the part of the trie below the prefix that actually gets visited. With a limit, that's roughly proportional to the **output**, not to the total number of words. The "bat" side of the trie was never touched. 🎯

**How real search boxes go further:** they store the **top few completions at every node** (say, the 5 most popular). A question then becomes **just the walk**: reach the node, read its stored list, done. That trades **more memory** for **more speed**, a great sentence to drop if a conversation turns to designing a large system. 🏢`,words:[],quiz:{q:'With limit 10, what does `words_with_prefix(t, "a")` return for our trie (app, apple, apt, bat)?',options:["['app', 'apple', 'apt']","['app', 'apple', 'apt', 'bat']","['a']"],answer:0,why:`It walks to node a, then collects every word below it in alphabetical order. "bat" is under b, so it's never visited, and "a" itself isn't a stored word.`}},{emoji:"🔠",title:"Word Search II: the problem",explain:{what:"Word Search II asks for every word from a list that can be traced on a letter grid through neighbouring cells without reuse.",how:"The naive approach searches the board once per word: every start cell, up to 4 directions per letter. With W words that's W full board searches.",why:"It repeats the same work for words that share a beginning, which is exactly the waste a trie removes."},body:`Now a famous interview problem. 🧩

**Word Search II:** you get a **grid** (a rectangle of letters, in rows and columns) and a list of words. Return every word that can be spelled by moving between **neighbouring** cells (up, down, left, right; no diagonals), **without reusing a cell** within one word. Think of the game Boggle.

\`\`\`text
a b
c d        words: abd, acd, ca, dog
\`\`\`

Here "acd" works (a, down to c, right to d), "abd" works (a, right to b, down to d), and "ca" works (c, up to a). "dog" doesn't: there's no o anywhere.

**The naive approach:** solve each word separately. For one word, try every cell as a starting point, and from each letter explore up to 4 directions.

- For one word of length L, that's roughly (number of cells) × 4^L paths in the worst case. (4^L means 4 multiplied by itself L times: each letter can branch 4 ways.)
- With W words, multiply by W.

| Words | Board searches |
|---|---|
| 1 | 1 |
| 1,000 | **1,000** separate searches of the same board 😩 |

And it's wasteful in a second way: words with the **same beginning** ("ab", "abd", "abc") explore **the same paths** again and again, once per word.

That second waste is a hint. *Shared beginnings explored repeatedly...* that's exactly what a trie is designed to share. 💡`,words:["grid","4^L","W"],quiz:{q:`On the 2 by 2 board, why can't "bc" be spelled?`,options:["b and c aren't neighbours: they're diagonal","c isn't on the board","Words must be 3 letters"],answer:0,why:"b is top right and c is bottom left. Only up, down, left and right moves are allowed, so they aren't connected directly."}},{emoji:"🌳",title:"Word Search II: the trie idea",explain:{what:"Put every word in one trie, then search the board once, moving down the trie in step with each move on the board.",how:"Each step looks up the cell's letter among the current node's children; a missing child prunes the path immediately. Cells are marked while in use and unmarked afterwards, and found words have their end marker cleared.",why:"One search replaces W searches, shared prefixes are explored once for all words, most branches die after one lookup, and clearing stops duplicates."},body:`**The idea:** put **all** the words into one trie, then search the board **once**. 🧠

Each exploration on the board carries a **trie node** along with it, and the two move **in step**:
- Stepping onto a cell with letter \`x\` means moving to the current trie node's **child \`x\`**.
- If that child **doesn't exist**, then **no word in the list continues this way**. Stop immediately.

Stopping a search the moment it can't succeed is called **pruning** (like trimming dead branches off a plant ✂️). Here pruning costs just **one dictionary lookup**. A **branch** is one possible route the search could take.

**Why it's so much faster:**
1. **One board search** instead of W.
2. **Shared prefixes are walked once for all words.** "abc" and "abd" share the a-b part of the trie, so the board path a → b is explored once, serving both.
3. **Most branches die after one step.** On a real board, most letter sequences aren't the start of any word. The trie notices at once.

**Using cells only once per path.** The search marks a cell as "in use" while exploring from it, then **unmarks** it when backing out, so other paths can use it later. This mark-try-unmark pattern is **backtracking**: make a choice, explore, then undo the choice. 🔙

**One more twist: avoid reporting a word twice.** The same word might be spelled by two different paths. So when we find a word, we **clear its end marker** in the trie. Next time any path reaches that node, it's no longer "the end of a word", so it isn't recorded again.

How bad is it without clearing? On a board of four a's searching for "aa", there are **8** paths spelling "aa" (4 start cells × 2 neighbours each), so the word would be reported **8 times**. Clearing makes it once. ✅`,words:["pruning","branch","backtracking"],quiz:{q:'While searching, the path so far spells "qz" and the trie has no child z under q. What happens?',options:["Keep exploring in case a word appears later","Restart from the root","Stop this path immediately: no word starts with qz"],answer:2,why:"That's pruning: if the trie has no such child, no word in the list continues this way, so exploring further is pointless."}},{emoji:"💻",title:"Word Search II: the code",explain:{what:"find_words builds a trie of all words, then runs a board search from every cell that moves down the trie in step.",how:"dfs looks up the cell's letter in parent's children and returns if missing. It records and clears any end marker, marks the cell, explores in-bounds unused neighbours with the new node, then unmarks.",why:"Each piece has a job: get prunes, clearing prevents duplicates, marking prevents reuse within a path, and unmarking frees the cell for other paths."},body:`\`\`\`python
DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))     # down, up, right, left

def find_words(board, words):
    root = TrieNode()
    for w in words:
        node = root
        for ch in w:
            node = node.children.setdefault(ch, TrieNode())
        node.end = w                  # end marker holds the word itself
    rows, cols = len(board), len(board[0])
    found = []

    def dfs(r, c, parent):
        ch = board[r][c]
        node = parent.children.get(ch)
        if node is None:
            return                    # prune: no word continues with ch
        if node.end:
            found.append(node.end)
            node.end = False          # clear it so the word is reported once
        board[r][c] = "#"             # mark: used on this path
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != "#":
                dfs(nr, nc, node)
        board[r][c] = ch              # unmark: free for other paths

    for r in range(rows):
        for c in range(cols):
            dfs(r, c, root)
    return found

board = [list("ab"), list("cd")]
print(find_words(board, ["abd", "acd", "ca", "dog"]))   # shows: ['acd', 'abd', 'ca']
\`\`\`

Line by line:
- \`DIRS\` holds four (row change, column change) pairs: one for each direction.
- **Building the trie** is the same insert loop, with one twist: \`node.end = w\` stores **the word itself** instead of \`True\`. A non-empty string counts as true in an \`if\`, and it means we can record the word without rebuilding it from the path.
- \`dfs(r, c, parent)\` asks: *does this cell's letter continue any word from \`parent\`?* If not, return at once. **That single \`get\` is the pruning.**
- If a word ends here, record it and set \`end = False\` so it's never recorded again.
- Mark the cell with \`"#"\`, then try each neighbour that's **on the board** (\`0 <= nr < rows\`, \`0 <= nc < cols\`) and **not already used** on this path, passing \`node\` as the new parent.
- Afterwards, put the letter back: **unmark**.
- Finally, start a search from **every** cell, with the root as parent. (\`range(rows)\` counts 0, 1, ... up to rows − 1.)`,words:["DIRS","range"],quiz:{q:"Why does the code store the word itself in `node.end` instead of `True`?",options:["So it can record the word directly when found, without rebuilding it from the path","Because True is not allowed","To save memory"],answer:0,why:"Storing the word means found.append(node.end) records it immediately. It still works as a yes/no, because a non-empty string counts as true."}},{emoji:"🔍",title:"Worked example: tracing the 2 by 2 board",explain:{what:"A hand trace of find_words on a 2 by 2 board, showing words recorded, markers cleared and branches pruned.",how:"From each start cell, follow neighbours while the trie has a matching child; record and clear end markers; prune the moment a letter has no child.",why:"It makes the pruning visible: impossible words like 'dog' and dead starts like 'b' cost one lookup, which is why one pass handles many words."},body:`\`\`\`text
a b
c d        words: abd, acd, ca, dog
\`\`\`

Directions are tried in the order down, up, right, left.

| Start | Path on board | Trie node | Event |
|---|---|---|---|
| a (top left) | a | "a" | no word ends; mark a |
| | a, down to c | "ac" | mark c |
| | a, c, right to d | "acd" | end marker: record **"acd"**, clear |
| | from d: up to b | "acd" has no child b | prune ✂️ |
| | back to a, right to b | "ab" | mark b |
| | a, b, down to d | "abd" | record **"abd"**, clear |
| | from d: left to c | "abd" has no child c | prune ✂️ |
| b (top right) | b | root has no child b | prune at once ✂️ |
| c (bottom left) | c, up to a | "ca" | record **"ca"**, clear |
| | c, right to d | "c" has no child d | prune ✂️ |
| d (bottom right) | d | root has child d (from "dog") | continue |
| | d's neighbours b and c | "d" has only child o | prune both ✂️ |

Result: \`['acd', 'abd', 'ca']\`, in the order they were found. ✅

**What to notice:**
- **"dog" is never found**, because no cell holds o. Every route towards it dies after **one** lookup.
- **The start at b dies instantly**: no word begins with b.
- In total the \`dfs\` function was called only **15 times** for this whole search.

On a real board with thousands of words, most branches end exactly like this, within a step or two. That's what makes searching for thousands of words in **one pass** practical. 🚀

**A further speed-up to mention if asked:** once a word is found and its node has no children left, **delete that leaf** from its parent. Later searches then stop even earlier, because the trie shrinks as words are found. ✂️🌳`,words:[],quiz:{q:"Why does the search starting at b end immediately?",options:["b is already marked","No word in the list starts with b, so the root has no child b","b is in the corner"],answer:1,why:'The first lookup is root.children.get("b"), which is None. One lookup and that whole start is pruned.'}},{emoji:"🃏",title:"Wildcard search: when '.' means any letter",explain:{what:"Wildcard search follows one child for a normal letter but tries every child at a dot, succeeding if any branch does.",how:"search_wild checks the end flag when the word is used up; at a dot it recurses into each child via any(), which stops at the first success; at a letter it follows that one child.",why:"Without dots it's O(L), but every dot can multiply the work by up to 26, so the honest worst case is exponential in the number of dots."},body:`**Problem:** support \`search(".ad")\`, where \`.\` matches **any one letter**. A character like \`.\` that stands for anything is a **wildcard**. 🃏

At a normal letter there's **one** child to follow. At a dot you must try **every** child.

\`\`\`python
def search_wild(node, word, i=0):
    if i == len(word):
        return node.end
    ch = word[i]
    if ch == ".":
        return any(search_wild(child, word, i + 1) for child in node.children.values())
    child = node.children.get(ch)
    return child is not None and search_wild(child, word, i + 1)

w = Trie()
for x in ["bad", "dad", "mad"]:
    w.insert(x)
print(search_wild(w.root, ".ad"), search_wild(w.root, "b.."), search_wild(w.root, "..x"))
# shows: True True False
\`\`\`

Line by line:
- \`i\` is the position in \`word\` we're matching next (starting at 0).
- **End of the word?** The answer is the end flag of the node we've reached.
- **A dot:** call \`search_wild\` on **each** child, moving to the next position. **\`any(...)\`** is True if at least one call returns True, and it **stops at the first success**. (\`.values()\` gives a dictionary's values: here, the child nodes.)
- **A normal letter:** follow its one child if it exists.

For ".ad": the dot tries b, d and m; the b branch matches a, then d, and ends on a flag: **True** (any stops there). For "..x": every branch fails at the x.

**Cost, honestly:** with no dots it's **O(L)**. But each dot can multiply the branches by up to **26** (one per letter). A pattern of all dots can visit **the whole trie**. That growth (multiplying with each dot) is **exponential** in the number of dots. Say that instead of claiming O(L). 🎤`,words:["wildcard","any","exponential"],quiz:{q:'With bad, dad and mad stored, what does `search_wild(w.root, "..d")` return?',options:["False","True","It depends on the order"],answer:1,why:"The two dots match any letters, e.g. b then a, and then d matches, ending on a flagged node. So it's True."}},{emoji:"⚖️",title:"Trie versus set versus sorted list",explain:{what:"An honest comparison: sets match tries for exact lookups with less memory; tries win for prefix questions and shared walks.",how:"A set is O(L) for exact membership but must scan for prefixes. A trie is O(L) for both and can guide a board search. A sorted list with binary search is a low-memory middle option.",why:"Interviewers ask 'why not a set?'. Naming exactly when the trie wins, and conceding when it doesn't, demonstrates judgement."},body:`Here's the honest comparison. 🤝

| Question | Hash set | Trie | Sorted list + binary search |
|---|---|---|---|
| Is this exact word stored? | O(L), simplest | O(L) | about L × log N |
| Does any word start with p? | scan all N words | O(L) | about L × log N |
| List words starting with p | scan all N words | O(L) + output | about L × log N + output |
| Memory | low | **high** (a dictionary per node) | low |
| Guides a board search | no | **yes**, prunes as it walks | awkward |

New idea in the last column: a **sorted list** is all the words in alphabetical order. **Binary search** finds a spot in it by repeatedly checking the middle and throwing away the wrong half, taking about **log N** checks (log N is how many times you can halve N: about 20 for a million). Python's **\`bisect\`** tool does this. In a sorted list, all words starting with "ap" sit **next to each other**, just like in a paper dictionary, so you find the first and read forward. 📖

**So when does the trie actually win?**
1. **Prefix questions:** starts_with, autocomplete, wildcards. A set can only answer these by scanning everything.
2. **Many lookups sharing a walk**, as in Word Search II, where the structure itself guides the pruning step by step.

**And when doesn't it?** If the problem **only ever asks exact membership**, a set gives the **same O(L)** with **less code** and **much less memory**. Choosing the set then, and saying why, **shows judgement**. Reaching for a trie by reflex shows the opposite. 🧠

A sorted list is a fair low-memory alternative for listing by prefix. And at truly huge scale (billions of words), none of these fit in memory; you'd use an index stored on disk.`,words:["sorted list","binary search","log N","bisect"],quiz:{q:'A problem only asks: "is this word in the dictionary?" thousands of times. Best choice?',options:["A trie, because it's O(L)","A sorted list","A set: also O(L), less code, much less memory"],answer:2,why:"With no prefix questions, the trie's extra memory and code buy nothing. Choose the set and explain why."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Treating "path exists" as "word exists".** *Why:* the walk succeeding feels like success. *Result:* inserting "apple" makes \`search("app")\` True. *Fix:* \`search\` must check the end flag.
2. **Creating nodes while searching.** *Why:* copying the insert loop with \`setdefault\`. *Result:* every failed search adds junk nodes (our test grew from 3 nodes to 8). *Fix:* use \`.get\` when reading.
3. **Not clearing the end marker in Word Search II.** *Result:* a word spelled by two paths is reported twice (eight times for "aa" on a board of a's). *Fix:* clear it when recording.
4. **Forgetting to unmark the board cell.** *Why:* the mark seems like enough. *Result:* a failed path leaves cells blocked forever, so later starts miss real words. *Fix:* restore the letter after exploring.
5. **Calling wildcard search O(L).** *Why:* it looks like the normal walk. *Fix:* dots branch; state the exponential worst case.
6. **Using a trie for exact lookups only.** *Result:* more memory and code than a set for no gain. *Fix:* only choose a trie for prefix questions or shared walks.
7. **Inserting a word twice and expecting a count.** *Why:* "I inserted it twice". *Result:* the flag is just True; duplicates vanish. *Fix:* store a counter on the node if duplicates matter.

Notice how many are about the **end flag**: what it means, when to check it, when to clear it. Master the flag and you've mastered tries. 🏁`,words:[],quiz:{q:'A search for "dog" uses `setdefault` instead of `get`. What\'s the damage?',options:["None, it returns the same answer","It adds empty nodes d, o, g to the trie even though dog was never inserted","It crashes"],answer:1,why:"setdefault creates missing children. The answer might still be False, but the trie now contains junk nodes that grow with every failed search."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Implement Trie** is a common question on its own, and a building block inside harder ones.

**Start with the node:** *"a dictionary of children plus an end flag."* Then: *"insert, search and starts_with each walk one edge per character, so they're O(L), and the number of stored words doesn't matter."* Then mention the **space cost** honestly: O(total characters), with real per-node overhead in Python.

**When you choose a trie, lead with the comparison:**
> *"A set would give O(L) exact lookups too, but this question asks about prefixes, which a set can only answer by scanning."*

**In Word Search II, say what the trie prunes:** *"any path that isn't a prefix of some word stops after one lookup"*, and **why you clear the end marker** (no duplicates).

**Follow-ups to expect:**
- **"Delete a word."** Walk to it (O(L)); if it's missing or not flagged, stop. Unset the flag. Then, going back up the path, remove each child that now has no children and no flag, stopping at the first node that still has other children or ends another word. **O(L).**
- **"Count words with a prefix."** Store a counter on each node, add 1 to it at every node passed during insert; then the answer is the counter at the prefix's node.
- **"What if memory is tight?"** A sorted list with binary search, or \`__slots__\` on the node.

**Tests to say aloud:** the empty string, a word that's a prefix of another ("app" and "apple"), a prefix with nothing below it, and the same word inserted twice. 🧪`,words:[],quiz:{q:"After unsetting the flag in delete, which nodes do you remove on the way back up?",options:["Every node on the path","Only the root","Nodes that now have no children and no end flag, stopping at the first one still in use"],answer:2,why:"Removing a node still needed by another word would delete that word. Only nodes with no children and no flag are useless."}},{emoji:"🏁",title:"Recap: tries in eight lines",body:"- 🌳 A trie node is a **children dictionary** plus an **end-of-word flag**. Paths from the root spell prefixes; shared prefixes share nodes.\n- ⚡ `insert`, `search` and `starts_with` walk **one edge per character**: **O(L)**, independent of how many words are stored.\n- 🏁 `search` checks the **end flag**; `starts_with` only checks that the walk **didn't fall off**. Read with `get`; create with `setdefault`.\n- 💾 Space is **O(total characters)** in the worst case, with real per-node overhead in Python (`__slots__` trims some).\n- ✍️ **Autocomplete:** walk to the prefix, DFS below it, stop at a limit.\n- 🔠 **Word Search II:** one trie, **one** board search moving down the trie in step; **prune** on a missing child; **clear** end markers when found; mark and unmark cells.\n- 🃏 **Wildcards** branch at every dot: exponential in the worst case.\n- ⚖️ A **set** is the right choice for exact membership only; the trie wins for **prefix questions** and **shared walks**.\n\nNext: the **✅ Check**. You can now build a trie from memory and defend it honestly. Brilliant work! 🎉",words:[],quiz:{q:"Which one-line summary is right?",options:["Tries are always better than sets","Tries win for prefix questions and shared walks; sets win for exact membership only","Tries are O(N) per lookup"],answer:1,why:"That's the honest comparison: same O(L) for exact lookups, but only the trie answers prefix questions without scanning."}}],glossary:[{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"string",meaning:'How code stores text, written in quotes, like "apple".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"L",meaning:"The length of a word: how many characters it has."},{term:"list",meaning:"A collection of items kept in order, written with square brackets."},{term:"index",meaning:"An item's position number in a list or string, counting from 0."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function. A bare return just stops."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"True",meaning:`Python's word for "yes".`},{term:"False",meaning:`Python's word for "no".`},{term:"boolean",meaning:"A yes/no value: True or False."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for ch in word:"},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"None",meaning:`Python's word for "nothing here" or "no result".`},{term:"prefix",meaning:'Any beginning of a word. "ap", "app" and "apple" are all prefixes of "apple".'},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, ignoring small fixed extras."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"O(1)",meaning:"Work that stays the same however big the input is."},{term:"O(n)",meaning:"Work that grows in step with the number of items: twice the items, twice the work."},{term:"set",meaning:'A Python collection with no repeats, written with curly brackets, where checking "is this in it?" is fast.'},{term:"hash set",meaning:"A set that stores each item at a spot worked out from the item's hash, so it can jump straight there."},{term:"hash",meaning:"A number worked out from an item that says where to store it. Similar items get unrelated hashes."},{term:"memory",meaning:"Where a computer keeps information while it works, like a long street of numbered storage boxes."},{term:"sorted",meaning:"Arranged in order, smallest to biggest or A to Z. Python's sorted(x) returns a sorted copy."},{term:"N",meaning:"The number of words stored."},{term:"tree",meaning:"A structure of nodes linked downward from one top node, like an upside-down family tree."},{term:"node",meaning:"One box in a tree, linked to the boxes directly below it."},{term:"root",meaning:"The top node of a tree, where every path starts. In a trie it stands for the empty prefix."},{term:"children",meaning:"The nodes directly below a given node in a tree."},{term:"leaf",meaning:"A node with no children, at the bottom of a tree."},{term:"edge",meaning:"The link from a node to one of its children. In a trie, each edge stands for one character."},{term:"trie",meaning:'Said "try": a tree where each edge is a character, so each path from the root spells a prefix. Shared beginnings share nodes.'},{term:"end-of-word flag",meaning:'A yes/no on a trie node meaning "a stored word finishes here". It separates real words from mere prefixes.'},{term:"dictionary",meaning:"A Python lookup table of pairs, written with curly brackets: each key is linked to a value."},{term:"key",meaning:"The label you look things up by in a dictionary, such as a character."},{term:"value",meaning:"The information a dictionary stores next to a key, such as a child node."},{term:"get",meaning:"A dictionary tool: d.get(key) gives the value, or None if the key is missing. It never changes the dictionary."},{term:"setdefault",meaning:"A dictionary tool: d.setdefault(key, default) gives the existing value, or stores default and gives that."},{term:"class",meaning:"A blueprint for making your own kind of thing in Python, written with class Name:"},{term:"object",meaning:"One thing made from a class, with its own attributes."},{term:"self",meaning:"Inside a class, the name for the particular object being set up or used."},{term:"attribute",meaning:"A value stored on an object, like self.end."},{term:"method",meaning:"A function that belongs to a class and works on one object, like insert or search."},{term:"__slots__",meaning:"A line in a class listing its only attributes, so Python skips each object's hidden attribute dictionary and saves memory."},{term:"_walk",meaning:"The trie helper that follows a string's characters from the root, returning the node reached or None if it falls off."},{term:"search",meaning:'The trie method that answers "is this exact word stored?": the walk must succeed and the end flag be set.'},{term:"starts_with",meaning:'The trie method that answers "does any stored word begin with this?": only the walk must succeed.'},{term:"and",meaning:"Combines two tests; the result is True only if both are true."},{term:"byte",meaning:"One small storage box in memory, enough for about one letter of text."},{term:"megabyte",meaning:"About a million bytes."},{term:"DFS",meaning:"Short for depth-first search."},{term:"depth-first search",meaning:"Visiting everything below a node by going as deep as possible down one path before backing up to try the next."},{term:"recursion",meaning:"When a function calls itself on a smaller part of the problem."},{term:"default",meaning:"A value used for an input when the caller doesn't give one, like limit=10."},{term:"append",meaning:"Add an item to the end of a list."},{term:"inner function",meaning:"A function defined inside another function, which can use the outer function's values directly."},{term:"grid",meaning:"A rectangle of cells arranged in rows and columns, like a board of letters."},{term:"4^L",meaning:"4 multiplied by itself L times: the number of paths when each of L letters can branch 4 ways."},{term:"W",meaning:"The number of words to search for."},{term:"pruning",meaning:"Abandoning a search route the moment it cannot succeed."},{term:"branch",meaning:"One possible route a search could take from a given point."},{term:"backtracking",meaning:"Making a choice, exploring from it, then undoing the choice so other routes can be tried."},{term:"DIRS",meaning:"In the Word Search code, the four (row change, column change) pairs for down, up, right and left."},{term:"range",meaning:"Python's counter: range(n) gives 0, 1, 2 and so on up to n - 1."},{term:"wildcard",meaning:"A character, such as a dot, that matches any single letter."},{term:"any",meaning:"A Python tool that is True if at least one item is true, stopping at the first one it finds."},{term:"exponential",meaning:"Growth that multiplies with each extra step, such as by 26 for every extra dot. It gets huge very fast."},{term:"sorted list",meaning:"A list kept in alphabetical (or number) order, so words with the same beginning sit next to each other."},{term:"binary search",meaning:"Finding a spot in a sorted list by checking the middle and throwing away the wrong half, again and again."},{term:"log N",meaning:"How many times you can halve N before reaching 1: about 20 for a million."},{term:"bisect",meaning:"Python's built-in tool for binary search in a sorted list."}]};export{e as default};
