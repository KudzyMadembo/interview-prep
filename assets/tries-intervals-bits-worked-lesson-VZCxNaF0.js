const e={id:"tries-intervals-bits-worked-lesson",unitId:"tries-intervals-bits",order:1,title:"Choose a representation for prefixes, ranges, and flags",summary:"Three small data representations solve a surprising number of interview questions: a trie for questions about prefixes of words, a sorted list of intervals for questions about overlapping ranges, and the bits of an integer for questions about on/off flags. This lesson explains why the obvious choice (a set of words, an unsorted list, a list of booleans) falls short for each, builds each representation from scratch with hand traces and binary tables, and covers the edge cases interviewers probe: end-of-word flags, whether touching intervals overlap, and Python's unbounded integers.",keyPoints:['A hash set answers "is this exact word stored?" in O(L) for a word of length L, but "which words start with pre?" forces a scan of every word.',"A trie stores words as paths of characters from a shared root, so words with a common prefix share nodes. Walking one edge per character reaches the prefix's node in O(L), and a DFS below it lists every completion in time proportional to the output.",'Each trie node needs an end-of-word flag; it is the only thing that distinguishes a stored word ("car") from a mere prefix of one ("ca").',"Merging intervals: sort by start, then one pass comparing each start with the end of the last merged block, extending it if they overlap and starting a new block otherwise. O(n log n) for the sort plus O(n) for the pass.","Whether touching intervals such as [1, 3] and [3, 5] overlap is a specification question (closed versus half-open). It flips the comparison between <= and <, so ask before coding.","1 << k is a number with only bit k set; x & (1 << k) is non-zero exactly when bit k of x is set. Flags packed into one integer give O(1) set (|), clear (& ~) and test (&), and let a bitmask stand for a set in DP or backtracking states.","Python integers have no fixed width: shifts never overflow and negative numbers are not stored as 32-bit two's complement. When a problem assumes 32 bits, mask with & 0xFFFFFFFF and, if bit 31 is set, subtract 2^32 to get the negative value back."],body:"",resources:[],video:{youtubeId:"YG6iX28hmd0",title:"What is the Trie data structure and where do you use it?",channel:"Gaurav Sen"},check:[{q:"You have a set of words and need two operations: exact membership and 'list everything starting with pre'. Explain why a hash set handles one well but not the other, and what a trie changes.",rubric:["A hash set answers exact membership in O(L) by hashing the whole word, but prefix queries would require scanning every word.","A trie shares storage across common prefixes: walking one edge per character reaches the prefix node in O(L).","From the prefix node, a DFS enumerates all completions in time proportional to the output.","An end-of-word flag on nodes is what distinguishes stored words from mere prefixes."]},{q:"For merging intervals, explain why sorting by start is the key step and why the question 'do touching intervals overlap?' changes the code.",rubric:["After sorting by start, any interval that overlaps the current merged block must start before (or at) the block's end, so one pass suffices.","Compare each new start with the last merged end: extend the end if it overlaps, otherwise start a new block.","Touching intervals such as [1,3] and [3,5] are a specification question; it flips the comparison between < and <=.","Sorting dominates at O(n log n); the merge pass is O(n)."]},{q:"Explain how x & (1 << k) tests a flag, and why Python's unbounded integers need care when a problem assumes a 32-bit width with negative numbers.",rubric:["1 << k produces a number with only bit k set; ANDing with x is non-zero exactly when bit k of x is set.","Flags packed into one integer give O(1) set, clear and test, and let you use a bitmask as a set in DP or backtracking states.","Python integers have no fixed width, so negatives are not stored as 32-bit two's complement and shifts never overflow.","When a problem assumes 32 bits, mask with & 0xFFFFFFFF and convert back if the top bit is set to recover a negative value."]}],bites:[{emoji:"📱",title:"Three everyday puzzles",body:`Three everyday situations:

1. **Contacts.** 📱 You type "Ma" into your phone and it instantly shows Mark, Martha, Matthew.
2. **Calendar.** 📅 Your calendar refuses a booking because it clashes with a meeting, and shows your free time as a few tidy blocks.
3. **Permissions.** 🔐 A file on your computer has "read", "write" and "run" permissions, each simply on or off.

Each is easy to describe. And each has an **obvious first solution that turns out slow or clumsy** when things get big:

- **Contacts:** keep the names in a big bag. *"Is Martha a contact?"* is instant. But *"who starts with Ma?"* means checking **every** name, on **every** keystroke.
- **Calendar:** compare every meeting with every other meeting. Slow, and fiddly to get right.
- **Permissions:** a list of yes/no values works, but programs often need thousands of these, compared and combined millions of times.

The fix each time is a better **representation**: a smarter way of storing the same information, chosen to make the questions you'll ask cheap.

- A **trie** (said "try") for questions about the **beginnings of words**,
- a list of **ranges sorted by their start** for questions about **overlaps**,
- and the **bits** inside a single number for **on/off flags**.

**By the end of this lesson** you'll be able to build each one, explain why it beats the obvious choice, trace it by hand, and answer the tricky edge questions interviewers love. 🚀`,words:["representation"],quiz:{q:`Why does the 'big bag of names' struggle with "who starts with Ma?"`,options:["It can't store names","It has no idea which names share a beginning, so it must check every name","It only stores numbers"],answer:1,why:"A bag (set) is great for 'is this exact name here?', but it keeps no information about shared beginnings, so a starts-with question means looking at every single name."}},{emoji:"🧰",title:"The Python toolkit",explain:{what:"The Python basics for this lesson (strings, lists, functions, if, loops, True/False) and the idea of a prefix.",how:"Strings hold text you can read by index; lists hold items in order; functions return answers; a for loop visits items one by one. A prefix is any beginning of a word, including the whole word.",why:"Tries are built from characters and prefixes, interval merging from lists and loops, and flags from yes/no values, so these pieces underpin all three representations."},body:'**Code** is instructions for a computer, written in a **programming language**; we use **Python**.\n\n- A **string** is text in quotes: `"cat"`. Each letter is a **character**. We\'ll write **L** for the length of a word.\n- A **list** is items in order: `[1, 3]`. Each position is an **index**, counted from 0. `out[-1]` means "the last item".\n- A **function** is a named recipe made with **`def`**; **`return`** hands back its answer.\n- **`if`** runs lines only when a test is true. **`True`** and **`False`** are Python\'s yes and no; a yes/no value is called a **boolean**.\n- A **loop** repeats code; a **for loop** runs once per item: `for ch in "cat":` gives c, a, t.\n- **`print`** shows output; `#` starts a **comment** (a note for humans).\n\n```python\nword = "cart"\nprint(len(word), word[0], word.startswith("ca"))   # shows: 4 c True\nfor ch in word[:2]:\n    print(ch)                                       # shows: c, then a\n```\n\nLine by line: `len(word)` is 4 characters. `word[0]` is the first character, `c`. `word.startswith("ca")` asks *"does the word begin with ca?"*: `True`. `word[:2]` is the first 2 characters, `"ca"`, and the loop prints each on its own line.\n\nA word\'s **prefix** is any beginning of it: "c", "ca", "car" and "cart" are all prefixes of "cart" (a word counts as a prefix of itself). Prefixes are the heart of the contacts puzzle. 🔤',words:["code","programming language","Python","string","character","L","list","index","function","def","return","if","True","False","boolean","loop","for loop","print","comment","prefix"],quiz:{q:'Which of these is NOT a prefix of "cart"?',options:['"car"','"art"','"cart"'],answer:1,why:'A prefix must be a beginning. "art" is the end of "cart". "cart" itself counts, since a word is a prefix of itself.'}},{emoji:"📏",title:"Measuring work: Big-O",explain:{what:"Big-O describes how the work grows as the input grows: O(1) stays fixed, O(n) grows in step, O(n log n) is the cost of good sorting.",how:"Count the steps as a function of the input size and keep only the overall shape. O(L) depends only on one word's length; O(N × L) on every word.",why:"It lets you compare representations on paper and predict behaviour at a million items, which is exactly the argument interviewers want."},body:`To compare representations we need a way to talk about speed that doesn't depend on the computer. Programmers use **Big-O**: a label for **how the work grows** as the input grows, ignoring small fixed extras.

- **O(1)** ("O of one"): the work stays the **same**, whatever the size. Like pressing a light switch. 💡
- **O(n)** ("O of n"): the work grows **in step** with n, the number of items. Twice the items, twice the work.
- **O(L)**: grows with the length of one word. Checking a 5-letter word takes about 5 steps, whatever else is stored.
- **O(N × L)**: grows with the number of words N **times** their length. That's the cost of checking every word.

| Words stored (N) | O(L) for a 5-letter word | O(N × L) |
|---|---|---|
| 1,000 | 5 | 5,000 |
| 1 million | 5 | 5 million 😬 |

Notice: O(L) **doesn't care how many words are stored**. That's the whole appeal of the trie, as you'll see.

Two more you'll meet with sorting:
- **log n** is how many times you can halve n before reaching 1: about 10 for a thousand, 20 for a million.
- **O(n log n)**: about n × log n steps. Good sorting costs this. For a million items, roughly 20 million steps.

How a program's running time grows is called its **time complexity**. It's the number interviewers ask for on nearly every question. ⏱️`,words:["Big-O","O(1)","O(n)","N","log n","O(n log n)","time complexity"],quiz:{q:"A check costs O(L). You go from storing 1,000 words to 1 million. What happens to the cost of checking a 5-letter word?",options:["It goes up 1,000 times","It stays about the same: about 5 steps","It doubles"],answer:1,why:"O(L) depends only on the word's length, not on how many words are stored. That's what makes it so attractive."}},{emoji:"🎒",title:"The hash set: brilliant at one question",explain:{what:"A hash set stores each item at a spot given by its hash, so 'is this exact word here?' is O(L).",how:"Python computes the word's hash (one step per character) and jumps to that spot. But hashes of words with the same beginning are unrelated, so a starts-with question must scan all N words.",why:"It shows the trade-off: exact membership is cheap, prefix questions cost O(N × L), which is too slow for autocomplete on big word lists."},body:`Python's **set** is a collection with no repeats, written with curly brackets. Under the hood it's a **hash set**: it turns each item into a number called a **hash**, which says exactly where in memory to store it. **Memory** is where a computer keeps information while it works, like a long street of numbered boxes.

To check *"is cat stored?"*, Python works out the hash of "cat" (which takes about one step per character) and jumps **straight** to that spot. No searching. 🎯

\`\`\`python
words = {"car", "cart", "cat", "dog"}
print("cat" in words)                                # shows: True
print([w for w in words if w.startswith("ca")])      # checks every word
\`\`\`

- \`"cat" in words\` asks "is it in the set?": **O(L)**, however many words are stored.
- The second line builds a list of every word that starts with "ca". (A \`[w for w in words if ...]\` is a **list comprehension**: a one-line loop that builds a list.) Its results come out in no fixed order, because sets don't keep order.

**The problem:** a set has **no idea** which words share a beginning. The hash of "cat" and the hash of "car" are unrelated numbers, stored in unrelated places. So the starts-with question has to **loop over all N words** and check each: **O(N × L)**.

| Contacts | Work per keystroke |
|---|---|
| 1,000 names | fine ⚡ |
| 1 million product names (an autocomplete box) | millions of character checks per letter typed 🐌 |

Great at *"is this exact word here?"*, poor at *"what starts with this?"*. We need a structure that **groups words by their beginnings**. 🌳`,words:["set","hash set","hash","memory","list comprehension"],quiz:{q:`With 1 million words in a set, how expensive is "is 'cat' in the set?"`,options:["About 3 steps (hash the 3 characters)","About 1 million steps","About 3 million steps"],answer:0,why:"Exact membership hashes the word and jumps straight there: O(L). Only the starts-with question has to scan every word."}},{emoji:"🌳",title:"The trie: words as paths",explain:{what:"A trie stores words as paths of characters from a shared root, so words with a common beginning share nodes.",how:"Each edge is one character; walking from the root spells a prefix. A node's end-of-word flag says whether a stored word finishes there. To find words with a prefix, walk the prefix, then collect everything below.",why:"Reaching a prefix takes one step per character, O(L), regardless of how many words are stored; and the flag is what separates 'car' (a word) from 'ca' (just a prefix)."},body:`**The idea:** store words as **paths of characters** hanging from one shared starting point. Words with the same beginning **share** the same first steps.

Some words first:
- A **tree** is a structure of **nodes** (individual items) linked downward, like a family tree upside down.
- The top node is the **root**. The nodes directly below a node are its **children**.
- An **edge** is the link from a node to one of its children.
- A **trie** (said "try", from re**trie**val) is a tree where **each edge is a character**, so each path from the root spells a prefix.

Here's a trie holding "car", "cart", "cat" and "dog". A \`*\` marks nodes where a stored word **ends**:

\`\`\`text
(root)
 ├─ c
 │   └─ a
 │       ├─ r *            "car"
 │       │   └─ t *        "cart"
 │       └─ t *            "cat"
 └─ d
     └─ o
         └─ g *            "dog"
\`\`\`

- "car", "cart" and "cat" **share** the nodes c and a. They're stored once. ♻️
- There's a \`*\` on **r**: "car" is a word, even though the path carries on to "cart".
- There's **no** \`*\` on **a**: "ca" is only a prefix, not a stored word.

That \`*\` is the **end-of-word flag**: a yes/no on each node meaning *"a stored word finishes here"*. It's the **only** thing that tells a real word ("car") apart from a mere prefix of one ("ca"). Forget it and your trie will happily claim "ca" is a word. 🙈

To answer *"what starts with ca?"*: walk c → a (two steps), then everything hanging below that node is an answer. You never even look at "dog". 🐶`,words:["tree","node","root","children","edge","trie","end-of-word flag"],quiz:{q:"In the trie above, why does node 'a' have no `*`?",options:['Because "ca" is only a prefix, not a stored word',"Because it has two children","Because a is a vowel"],answer:0,why:`The flag marks where a stored word ends. "ca" was never inserted; it's just the shared beginning of car, cart and cat.`}},{emoji:"🏗️",title:"Python classes in two minutes",explain:{what:"A class is a blueprint for making objects; each object carries its own attributes and can use the class's methods.",how:"__init__ runs when an object is created and stores attributes on self. Methods are functions defined in the class that work on one object through self.",why:"A trie node is naturally an object holding a dictionary of children and an end-of-word flag, so classes are the cleanest way to build one."},body:'To build a trie we need our own kind of thing: a "node". Python lets you define new kinds of thing with a **class**: a blueprint. Each thing made from the blueprint is an **object**.\n\n```python\nclass Dog:\n    def __init__(self, name):\n        self.name = name            # each dog has its own name\n        self.tricks = {}            # and its own trick book\n\n    def learn(self, trick, level):\n        self.tricks[trick] = level\n\nrex = Dog("Rex")\nrex.learn("sit", 3)\nprint(rex.name, rex.tricks)          # shows: Rex {\'sit\': 3}\n```\n\nLine by line:\n- `class Dog:` starts the blueprint.\n- `def __init__(self, name):` is the special setup function, run automatically whenever a new Dog is made. **`self`** means "the particular object being set up (or used)".\n- `self.name = name` stores a value **on that object**. A value stored on an object is an **attribute**.\n- `self.tricks = {}` gives each dog its own empty **dictionary**: a lookup table of pairs, where each **key** (here a trick) is linked to a **value** (here a level). `{}` is an empty one.\n- `def learn(...)` is a **method**: a function that belongs to the class and works on one object. `self.tricks[trick] = level` adds a pair.\n- `rex = Dog("Rex")` makes an object; `rex.learn("sit", 3)` calls the method on it.\n\n**Why this matters for tries:** each trie node will be an object with two attributes: a dictionary of children (character → child node) and a yes/no end flag. 🌳',words:["class","object","self","attribute","dictionary","key","value","method"],quiz:{q:"In the Dog class, what is `self.tricks`?",options:["A method","An attribute: a dictionary stored on each dog object","The name of the class"],answer:1,why:"Anything stored as self.something is an attribute of that object. learn is the method; Dog is the class."}},{emoji:"🔨",title:"Building the trie: insert",explain:{what:"Inserting a word into a trie walks its characters from the root, creating any missing child nodes, then sets the end flag.",how:"For each character, step to the child for it, creating that child if it doesn't exist yet. After the last character, mark that node's end flag True.",why:"Shared beginnings are reused rather than copied, saving space, and each insert costs O(L) whatever the size of the trie."},body:`\`\`\`python
class TrieNode:
    def __init__(self):
        self.children = {}          # character -> TrieNode
        self.end = False            # does a stored word finish here?

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.end = True
\`\`\`

Line by line:
- \`TrieNode\` is the blueprint for one node: a dictionary \`children\` linking each character to the child node below it, and \`end\`, the end-of-word flag, starting as \`False\`.
- \`Trie\` holds just the root, an empty node.
- \`insert(word)\` starts at the root.
- \`for ch in word:\` walks one character at a time.
- \`if ch not in node.children:\` if there's no edge for this character yet, **create** a new child node for it.
- \`node = node.children[ch]\` steps down to that child.
- After the last character, \`node.end = True\`: a word finishes here.

**Insert "car" then "cart" into an empty trie:**

| Insert | Character | Edge exists? | Action |
|---|---|---|---|
| "car" | c | no | create c, step down |
| | a | no | create a, step down |
| | r | no | create r, step down; set r.end |
| "cart" | c | yes | step down |
| | a | yes | step down |
| | r | yes | step down |
| | t | no | create t, step down; set t.end |

"cart" only created **one** node: its first three characters were already there. That sharing is the trie's space saving. ♻️

**Cost of insert:** one step per character, **O(L)**, however many words are already stored.`,words:[],quiz:{q:'The trie holds "car" and "cart". You insert "cat". How many new nodes are created?',options:["3","1","0"],answer:1,why:"c and a already exist, so only the final t (a new child of a) is created, and its end flag is set."}},{emoji:"🔎",title:"Searching: find_node and contains",explain:{what:"find_node walks a prefix from the root without creating nodes; contains also requires the end flag.",how:"find_node returns None as soon as a character has no edge, otherwise the node reached. contains returns True only if that node exists and its end flag is set.",why:"Walking succeeds for any prefix of a stored word, so the end flag is what makes contains('ca') correctly False while contains('car') is True."},body:`\`\`\`python
def find_node(self, prefix):
    node = self.root
    for ch in prefix:
        if ch not in node.children:
            return None         # no stored word starts with this prefix
        node = node.children[ch]
    return node

def contains(self, word):
    node = self.find_node(word)
    return node is not None and node.end
\`\`\`

(These are two more methods of the \`Trie\` class. They're shown here on their own; in the real code they sit inside \`class Trie:\`, indented one level, as in the full listing coming up.)

Line by line:
- \`find_node(prefix)\` walks exactly like \`insert\`, but **never creates anything**.
- If a character has no edge, no stored word starts with this prefix: return **\`None\`**, Python's word for "nothing".
- If the walk finishes, return the node it reached.
- \`contains(word)\` asks: did the walk succeed (\`node is not None\`) **and** (\`and\` needs both to be true) is the end flag set?

**The two checks are both essential.** With "car", "cart", "cat", "dog" stored:

| Call | Walk succeeds? | end flag | Result |
|---|---|---|---|
| contains("car") | yes, reaches r | True | **True** ✅ |
| contains("ca") | yes, reaches a | False | **False** ✅ |
| contains("cab") | no b under a | | **False** ✅ |
| contains("carts") | no s under t | | **False** ✅ |

Look at "ca": the walk **succeeds** because "ca" is a prefix of real words. Without checking the end flag, \`contains("ca")\` would wrongly say \`True\`. 🙈 That flag is the only thing distinguishing a stored word from a mere prefix.

**Cost:** one step per character: **O(L)**.`,words:["None","and"],quiz:{q:'The trie holds only "cart". What does `contains("car")` return?',options:["True, because the path c-a-r exists","False, because r's end flag was never set","None"],answer:1,why:'"car" was never inserted, so r.end is still False. The walk succeeds, but the flag says no word ends there.'}},{emoji:"🌊",title:"Listing completions with a depth-first search",explain:{what:"with_prefix walks to the prefix's node, then a depth-first search below it collects every stored word.",how:"dfs(n, path) records path if n's end flag is set, then calls itself on each child (in alphabetical order) with that child's character added to path.",why:"Only the part of the trie below the prefix is visited, so the work beyond the O(L) walk is proportional to the matching words themselves."},body:"```python\ndef with_prefix(self, prefix):\n    node = self.find_node(prefix)\n    out = []\n    def dfs(n, path):\n        if n.end:\n            out.append(path)\n        for ch, child in sorted(n.children.items()):\n            dfs(child, path + ch)\n    if node is not None:\n        dfs(node, prefix)\n    return out\n```\n\n(Another method of `Trie`, again shown on its own.)\n\nNew ideas:\n- **Recursion** is a function calling itself on a smaller part of the problem. `dfs` calls itself on each child.\n- **DFS**, or **depth-first search**, visits everything below a node by going as deep as possible down one path before backing up to try the next. 🏊\n- `dfs` is an **inner function**: defined inside `with_prefix`, so it can use `out` directly.\n- `n.children.items()` gives the (character, child) pairs; **`sorted`** puts them in alphabetical order, so results come out alphabetically.\n- `path` carries the characters spelled so far; `path + ch` glues one more on.\n- **`append`** adds an item to the end of a list.\n\nLine by line: walk to the prefix's node. If it exists, run `dfs` from there. At each node: if a word ends here, record its spelling; then visit each child, adding that child's character to the path.\n\nWhat if nothing matches, say the prefix \"x\"? There's no x under the root, so `find_node` returns `None`, `dfs` never runs, and the result is an empty list `[]`. ✅",words:["recursion","DFS","depth-first search","inner function","sorted","append"],quiz:{q:"Why does `dfs` check `n.end` before visiting children?",options:["To record a word that ends at this node, even if longer words continue below it","To stop the search early","Because children have no flags"],answer:0,why:'"car" ends at r, and "cart" continues below. Checking the flag first records "car"; then the search carries on down to find "cart".'}},{emoji:"🔍",title:"Worked example: querying the trie",explain:{what:"A step-by-step trace of with_prefix('ca'), plus the costs of the trie's operations.",how:"Walk the 2 characters to node a, then search below it, recording car, cart and cat as their end flags are found. The dog part is never visited.",why:"Reaching a prefix is O(L) and listing is proportional to the output, while a set must scan all N words. But for exact-match-only questions, the simpler, smaller set wins."},body:`Here's the whole class assembled, with every method in its place, and a test run:

\`\`\`python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.end = True

    def find_node(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def contains(self, word):
        node = self.find_node(word)
        return node is not None and node.end

    def with_prefix(self, prefix):
        node = self.find_node(prefix)
        out = []
        def dfs(n, path):
            if n.end:
                out.append(path)
            for ch, child in sorted(n.children.items()):
                dfs(child, path + ch)
        if node is not None:
            dfs(node, prefix)
        return out

t = Trie()
for w in ["car", "cart", "cat", "dog"]:
    t.insert(w)
print(t.contains("car"), t.contains("ca"))   # shows: True False
print(t.with_prefix("ca"))                    # shows: ['car', 'cart', 'cat']
print(t.with_prefix("x"))                     # shows: []
\`\`\`

Now trace \`with_prefix("ca")\` by hand:

| Step | Where | path | Action | out |
|---|---|---|---|---|
| 1 | walk root → c → a | | reached node a | [] |
| 2 | dfs(a) | "ca" | a.end is False; children r, t | [] |
| 3 | dfs(r) | "car" | r.end is True: record | ["car"] |
| 4 | dfs(t under r) | "cart" | end True: record; no children | ["car", "cart"] |
| 5 | dfs(t under a) | "cat" | end True: record; no children | ["car", "cart", "cat"] |

The walk took **2** steps (the prefix length). The search then visited only the **4** nodes below a. The "dog" part of the trie was never touched. 🎯

**Cost:**
- Insert, \`contains\`, \`find_node\`: one step per character, **O(L)**, independent of how many words are stored.
- Listing completions: the walk, plus time **proportional to the output** (the characters of the matching words).

With 1 million product names and the prefix "ca", you walk 2 nodes and then touch **only** the products starting with "ca". Compare the set: 1 million words checked, every keystroke. 🏎️

**Space:** at most one node per character inserted, fewer where beginnings are shared. But each Python node (a dictionary plus a flag) costs real memory: typically a hundred or more **bytes** (a byte is one small storage box, enough for about one letter of text).

**When is the set the right answer?** If you only ever ask *"is this exact word stored?"*, a set is simpler, also O(L), and uses less memory. **Choose the trie because the question asks about prefixes**, and say so out loud. 🎤`,words:["byte"],quiz:{q:'You only need to answer "is this exact username taken?". Which representation?',options:["A trie, always","A set: simpler, also O(L), and uses less memory","A sorted list"],answer:1,why:"The trie's advantage is prefix questions. For exact membership only, a set is just as fast and much lighter."}},{emoji:"📅",title:"Intervals: the calendar problem",explain:{what:"Merging intervals means combining every group of overlapping ranges into one block.",how:"Two intervals overlap if they share a point. The naive approach compares every pair and repeats until nothing changes: about n × n ÷ 2 comparisons per round.",why:"That's O(n²) and error-prone, because each merge can create new overlaps. It sets up why sorting first is such a powerful trick."},body:`An **interval** is a range of numbers given by a start and an end, like \`[1, 3]\`: think "a meeting from 1 o'clock to 3 o'clock". Two intervals **overlap** if they share at least one point.

**Problem:** given intervals like \`[[8, 10], [1, 3], [2, 6], [15, 18]]\`, **merge** every group of overlapping intervals into one block (to **merge** is to combine several into one).

Answer: \`[[1, 6], [8, 10], [15, 18]]\`. ([1, 3] and [2, 6] overlap, so they become [1, 6]; the others stand alone.)

\`\`\`text
 1  2  3  4  5  6  7  8  9 10 11 ... 15 16 17 18
 [-----]                                         [1, 3]
    [-----------]                                [2, 6]
                      [-----]                    [8, 10]
                                      [--------] [15, 18]
 merged:
 [--------------]     [-----]         [--------]
\`\`\`

**The naive approach:** compare every interval with every other, merge pairs that overlap, and repeat until nothing changes.

How many comparisons? Each of n intervals against each of the others: about n × n ÷ 2 pairs. That's **O(n²)** ("O of n squared"): double the intervals, four times the work.

| intervals | pairs to compare |
|---|---|
| 1,000 | about 500,000 |
| 1 million | about 500 billion 🐌 |

And it's **messy**: merging two intervals can create a new overlap with one you've already checked, so you have to go round again. 😵‍💫

There's a much better way, and it starts with one simple step. 👇`,words:["interval","overlap","merge","O(n²)"],quiz:{q:"Do [1, 4] and [3, 7] overlap?",options:["No","Yes, they share 3 to 4","Only if sorted"],answer:1,why:"The first runs to 4 and the second starts at 3, so they share the stretch from 3 to 4. Merged, they'd be [1, 7]."}},{emoji:"📐",title:"Sort by start, then one pass",explain:{what:"After sorting intervals by start, one pass merges them: compare each start with the end of the last merged block.",how:"Loop over the sorted intervals. If the start is inside the last block (start <= its end), extend the block's end to the max of the two ends; otherwise begin a new block.",why:"Sorting guarantees every interval that could overlap the current block arrives while it's still the last block, so a single pass is enough. max protects against contained intervals."},body:"**The key step: sort by start.** Once intervals are in order of their start, any interval that overlaps the block you're currently building must start **before (or at) that block's end**. And every later interval starts even later. So **one left-to-right pass** is enough, comparing each interval only with the **last** merged block.\n\nAnalogy: tidying receipts by date before adding them up. Once they're in order, you just go through the pile once. 🧾\n\n```python\ndef merge(intervals, touching_overlaps=True):\n    out = []\n    for start, end in sorted(intervals):            # sorts by start first\n        if out and (start <= out[-1][1] if touching_overlaps else start < out[-1][1]):\n            out[-1][1] = max(out[-1][1], end)       # overlap: extend the block\n        else:\n            out.append([start, end])                # gap: start a new block\n    return out\n```\n\nLine by line:\n- `sorted(intervals)` returns the pairs in order of their first number (the start), breaking ties by the end. **Sorted** means arranged smallest to biggest.\n- `for start, end in ...` takes each pair apart into two names.\n- `out[-1]` is the **last merged block**, and `out[-1][1]` is its end.\n- The `if` asks: is there a block yet, and does this interval start inside it? (The `touching_overlaps` option chooses between `<=` and `<`; more on that soon.)\n- **Overlap:** extend the block's end with **`max`** (Python's \"the larger of these\").\n- **Gap:** start a new block.\n\n**Why `max`, not just `end`?** Try `merge([[1, 10], [2, 3]])`. `[2, 3]` lies entirely **inside** `[1, 10]`. Setting the end to 3 would **shrink** the block to `[1, 3]`! With `max(10, 3) = 10` it stays `[1, 10]`. ✅",words:["max"],quiz:{q:"Merging [[1, 10], [2, 3]] with `out[-1][1] = end` instead of `max(...)` gives what?",options:["[[1, 10]]","[[1, 3]]","[[2, 3]]"],answer:1,why:"The block [1, 10] would have its end overwritten by 3, shrinking it. max(10, 3) keeps 10 and gives the correct [[1, 10]]."}},{emoji:"🔍",title:"Worked example: merging, and what goes wrong without sorting",explain:{what:"A trace of the merge on sorted input, and the same pass on unsorted input to show why sorting is essential.",how:"Sorted: each interval is compared with the last block's end and extended or started afresh, giving [[1, 6], [8, 10], [15, 18]]. Unsorted: [1, 3] and [2, 6] are wrongly swallowed into [8, 10].",why:"The comparison start <= last_end only means overlap when intervals arrive in order of start, so sorting is what makes the single pass correct."},body:`**Trace** \`[[8, 10], [1, 3], [2, 6], [15, 18]]\`. After sorting: \`[1, 3], [2, 6], [8, 10], [15, 18]\`.

| Interval | Last block end | Compare | Action | out |
|---|---|---|---|---|
| [1, 3] | none | | new block | [[1, 3]] |
| [2, 6] | 3 | 2 <= 3 | extend end to max(3, 6) = 6 | [[1, 6]] |
| [8, 10] | 6 | 8 > 6 | new block | [[1, 6], [8, 10]] |
| [15, 18] | 10 | 15 > 10 | new block | [[1, 6], [8, 10], [15, 18]] |

Result: \`[[1, 6], [8, 10], [15, 18]]\`. ✅

**Now skip the sort** and run the same pass on the original order:

| Interval | Last block end | Compare | Action | out |
|---|---|---|---|---|
| [8, 10] | none | | new block | [[8, 10]] |
| [1, 3] | 10 | 1 <= 10 | "extend": max(10, 3) = 10 | [[8, 10]] |
| [2, 6] | 10 | 2 <= 10 | "extend": max(10, 6) = 10 | [[8, 10]] |
| [15, 18] | 10 | 15 > 10 | new block | [[8, 10], [15, 18]] |

Result: \`[[8, 10], [15, 18]]\`. 😱 It claims that 1 to 6 lies **inside** 8 to 10, which is nonsense. [1, 3] and [2, 6] have been swallowed.

**Why?** The test \`start <= last_end\` only means "overlaps" when every earlier interval started **no later** than this one. Without sorting, [1, 3] starts **before** the block [8, 10] even begins, so "1 ≤ 10" says nothing about overlap.

**So sorting isn't an optimisation here; it's what makes the one-pass logic correct.** Say that in an interview. 🎤`,words:[],quiz:{q:"Merge (with sorting) [[5, 7], [1, 2], [6, 9]]. What's the result?",options:["[[1, 2], [5, 9]]","[[1, 9]]","[[1, 2], [5, 7], [6, 9]]"],answer:0,why:"Sorted: [1, 2], [5, 7], [6, 9]. 5 > 2, so a new block; 6 <= 7, so extend to max(7, 9) = 9. Result [[1, 2], [5, 9]]."}},{emoji:"🤝",title:"Do touching intervals overlap? Ask!",explain:{what:"Whether touching intervals such as [1, 3] and [3, 5] overlap depends on whether intervals are closed or half-open.",how:"Closed intervals include both ends, so touching ones overlap: use start <= last_end. Half-open intervals exclude the end, so they don't: use start < last_end.",why:"It's a rule of the problem, not of the algorithm, and it flips the answer. Asking before coding avoids a solution that looks right but fails the tests."},body:'Do `[1, 3]` and `[3, 5]` overlap? They **touch** at 3. The honest answer: **it depends on what the intervals mean**. That makes it a **specification** question: a question about the exact rules of the problem, which only the person setting it can answer.\n\n**Closed intervals** `[1, 3]` include **both** ends. Then [1, 3] and [3, 5] share the point 3, so they **overlap** and merge into [1, 5]. The check is `start <= last_end`.\n\n**Half-open intervals** `[1, 3)` include the start but **not** the end. Like meetings: one from 1:00 to 3:00 and one from 3:00 to 5:00 **don\'t clash**, because the first finishes just as the second begins. 🕒 They don\'t overlap. The check is `start < last_end`.\n\n```python\nprint(merge([[1, 3], [3, 5], [7, 8]]))                            # shows: [[1, 5], [7, 8]]\nprint(merge([[1, 3], [3, 5], [7, 8]], touching_overlaps=False))   # shows: [[1, 3], [3, 5], [7, 8]]\n```\n\n| Rule | Check | [1, 3] and [3, 5] |\n|---|---|---|\n| closed | `3 <= 3` → True | merge into [1, 5] |\n| half-open | `3 < 3` → False | stay separate |\n\nThe algorithm (step-by-step recipe) is identical. **One character changes**: `<=` versus `<`. And the answer changes with it.\n\nSo before coding, ask: ***"Do intervals that touch count as overlapping?"*** It takes three seconds, and it shows the interviewer you think about the problem\'s rules, not just the code. Guessing wrong means a "correct-looking" solution that fails their tests. 🎯',words:["specification","closed interval","half-open interval","algorithm"],quiz:{q:"Meetings are half-open: [9, 10) and [10, 11). Should they merge?",options:["Yes, they touch at 10","No: the first ends just as the second starts, so 10 < 10 is False","Only if sorted"],answer:1,why:"With half-open intervals the end isn't included, so back-to-back meetings don't clash. The check start < last_end gives 10 < 10, which is False."}},{emoji:"⏱️",title:"The cost of merging",explain:{what:"Merging intervals costs O(n log n): sorting dominates, and the merge pass is only O(n).",how:"Sorting takes about n × log n comparisons; the pass looks at each interval once. Added together, the larger term decides the growth.",why:"Knowing which part dominates lets you state the complexity correctly and explain why this beats the O(n²) pairwise approach by a huge margin."},body:`Two parts:

1. **Sorting** n intervals: about **n × log n** comparisons, **O(n log n)**.
2. **The pass:** one look at each interval, a fixed amount of work each: **O(n)**.

Total: O(n log n) + O(n). The bigger part **dominates** (decides the overall growth), so we say **O(n log n)**. Sorting is the dominant cost.

| intervals | sorting (about n × log n) | the pass (n) |
|---|---|---|
| 1,000 | about 10,000 | 1,000 |
| 1 million | about 20 million | 1 million |
| 1 billion | about 30 billion, and the data won't fit in memory 💥 | |

For a billion intervals you'd have to sort on disk or split the work across many machines. Mention it if the interviewer pushes on scale.

**Compare the naive approach:** about 500 billion comparisons for a million intervals, versus about 21 million here. Roughly **20,000 times** less work. 🤯

**Test cases worth saying aloud:**
- a **contained** interval like \`[[1, 10], [2, 3]]\` (checks your \`max\`),
- a **single** interval (comes back unchanged),
- **all-identical** intervals like \`[[2, 4], [2, 4]]\` (merge into one),
- **touching** intervals (and which rule you chose).

A pattern worth remembering: **"sort first, then one pass"** solves a whole family of interval problems. When you see ranges, think: *what order would make this easy?* 🧠`,words:["dominates"],quiz:{q:"The merge pass alone is O(n). Why is the whole solution O(n log n)?",options:["The pass is secretly slower","Sorting first costs O(n log n), which is bigger and dominates","Because of the max"],answer:1,why:"O(n log n) + O(n) grows like n log n, the larger part. The pass itself really is linear."}},{emoji:"💡",title:"Bits: numbers as rows of switches",explain:{what:"An integer is a row of bits; bit k is worth 2^k. x & (1 << k) tests whether bit k is set.",how:"1 << k shifts a single 1 up k places, making a number with only bit k set. AND keeps a 1 only where both numbers have one, so the result is non-zero exactly when x has bit k.",why:"It turns 'is flag k on?' into one fast operation on the whole number, which is the foundation for packing many flags into one integer."},body:`Inside a computer, a whole number (an **integer**) is stored in **binary**: a row of **bits**, each a 0 or a 1, like a row of light switches. 💡

**Bit k** is worth **2^k** (2 multiplied by itself k times), counting from 0 on the **right**:

| bit | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| worth | 8 | 4 | 2 | 1 |
| 13 | 1 | 1 | 0 | 1 |
| 1 << 2 (= 4) | 0 | 1 | 0 | 0 |
| 13 & (1 << 2) | 0 | 1 | 0 | 0 |
| 1 << 1 (= 2) | 0 | 0 | 1 | 0 |
| 13 & (1 << 1) | 0 | 0 | 0 | 0 |

**13** is 8 + 4 + 1, so in binary it's \`1101\`: bits 3, 2 and 0 are on.

Two **bitwise operators** (operators that work on each bit separately):
- **\`<<\`** is **shift left**: slide the bits up. \`1 << k\` is a single 1 shifted up k places, i.e. a number with **only bit k set**. \`1 << 2\` is \`100\` in binary, which is 4.
- **\`&\`** is **AND**: the result has a 1 **only where both** numbers have a 1.

**Put them together:** \`x & (1 << k)\` keeps only bit k of x. It's **non-zero exactly when bit k of x is set**.

- \`13 & (1 << 2)\`: 13 has bit 2, so the result is 4 (non-zero): **set** ✅
- \`13 & (1 << 1)\`: 13 doesn't have bit 1, so the result is 0: **not set** ❌

That's the whole trick for testing a flag. It works on all bits at once, in a single step. ⚡`,words:["integer","binary","bit","2^k","bitwise operator","<<","&"],quiz:{q:"x is 10 (binary 1010). Is bit 1 set?",options:["Yes: 10 & 2 = 2, which is non-zero","No: 10 & 2 = 0","Bits don't apply to 10"],answer:0,why:"1010 has 1s at bits 3 and 1. 1 << 1 is 0010; ANDing keeps the 0010, which is 2: non-zero, so bit 1 is set."}},{emoji:"🔐",title:"Flags: set, clear, test, toggle",explain:{what:"Flags packed into one integer can be set with |, cleared with & ~, tested with & and toggled with ^.",how:"Each flag owns one bit; 1 << k is its mask. OR turns that bit on, AND with the flipped mask turns it off, AND alone tests it, and XOR flips it.",why:"Every operation is one step on the whole number, O(1), however many flags are packed in."},body:"A **flag** is a yes/no setting. Pack several into one integer by giving each its own bit: READ is bit 0, WRITE is bit 1, EXECUTE is bit 2. A number used with `&` or `|` to pick out or change particular bits is called a **mask**.\n\nThree more bitwise operators:\n- **`|`** is **OR**: 1 where **either** number has a 1. Used to **set** a bit.\n- **`^`** is **XOR**: 1 where the two numbers **differ**. Used to **toggle** (flip) a bit.\n- **`~`** is **NOT**: flips **every** bit. `& ~mask` **clears** the bits in the mask.\n\n```python\nREAD, WRITE, EXECUTE = 0, 1, 2\n\nperms = 0\nperms |= 1 << READ          # set READ\nperms |= 1 << EXECUTE       # set EXECUTE\nprint(bin(perms), bool(perms & (1 << WRITE)))   # shows: 0b101 False\nperms &= ~(1 << READ)       # clear READ\nprint(bin(perms))           # shows: 0b100\nperms ^= 1 << WRITE         # toggle WRITE\nprint(bin(perms))           # shows: 0b110\n```\n\n`perms |= x` means `perms = perms | x` (and likewise for `&=` and `^=`). `bin(...)` shows a number in binary, with `0b` in front. `bool(...)` turns a number into True (non-zero) or False (zero).\n\n| Operation | Mask | perms before | perms after |\n|---|---|---|---|\n| set READ (OR) | 001 | 000 | 001 |\n| set EXECUTE (OR) | 100 | 001 | 101 |\n| test WRITE (AND) | 010 | 101 | result 000, so not set |\n| clear READ (AND with ~mask) | ~001 = ...110 | 101 | 100 |\n| toggle WRITE (XOR) | 010 | 100 | 110 |\n\nEach operation is **O(1)**: a single step on the whole number. 🚀",words:["flag","mask","|","^","~","bin"],quiz:{q:"perms is 0b110. What is `perms & ~(1 << 2)`?",options:["0b010","0b110","0b100"],answer:0,why:"1 << 2 is 100; ~ flips it to ...011; ANDing with 110 clears bit 2, leaving 010. That's how to clear a flag."}},{emoji:"🎛️",title:"Why bitmasks show up everywhere",explain:{what:"A bitmask is an integer whose bits represent a set of yes/no flags, such as which items are used.",how:"Bit i is 1 if item i is in the set. Adding, removing and testing items are single bitwise operations, and the whole set is one number you can copy, compare or use as an index.",why:"In backtracking and DP, a bitmask stores 'which items are used' compactly; with n around 20 there are about a million masks, each usable as a list index."},body:`**Why pack flags into one integer at all?** Because a whole set of up to 64 flags then lives in **one number**:
- copy it in one step,
- compare two sets in one step (\`a == b\`),
- combine two sets in one step (\`a | b\` = everything in either),
- use it as a dictionary key.

An integer used as a set of yes/no flags is called a **bitmask**.

**Bitmasks as states.** In **backtracking** (building answers one choice at a time and undoing choices) and **DP** (dynamic programming: solving each smaller problem once and storing the answer), you often need to remember *"which of these n items have I used?"*. A bitmask is perfect: bit i is 1 if item i is used.

\`\`\`text
items:        3 2 1 0
used items 0 and 2:  mask = 0b0101 = 5
add item 1:          mask | (1 << 1) = 0b0111 = 7
is item 3 used?      7 & (1 << 3) = 0  -> no
\`\`\`

With n = 20 items, there are **2^20 ≈ 1 million** possible masks: every possible group of used items. And each mask is just an ordinary number from 0 to about a million, so you can use it directly as an **index into a list** of a million answers. 🤯

| n items | possible masks (2^n) |
|---|---|
| 10 | 1,024 |
| 20 | 1,048,576 |
| 30 | about 1 billion (usually too many) |

That's why "n ≤ 20" in a problem statement is a hint that a bitmask might be wanted. 🕵️`,words:["bitmask","backtracking","DP"],quiz:{q:"Mask 0b1010 represents which items as used (counting from item 0 on the right)?",options:["Items 1 and 3","Items 0 and 2","Items 2 and 4"],answer:0,why:"Reading from the right: bit 0 is 0, bit 1 is 1, bit 2 is 0, bit 3 is 1. So items 1 and 3 are used."}},{emoji:"♾️",title:"Python's integers never run out of bits",explain:{what:"Python integers have no fixed width, so they never overflow, and negatives are not stored as 32-bit two's complement.",how:"In 32-bit languages, values past the limit overflow and −1 is 32 ones. In Python, numbers grow as needed and negatives act as if they had endless 1s on the left, so -1 >> 1 stays -1.",why:"Problems that assume 32 bits (and loops that shift until zero) behave differently in Python, so you must mask to 32 bits deliberately."},body:"In many languages (like C or Java), a normal integer has exactly **32 bits**. That has consequences:\n- `1 << 40` doesn't fit: it **overflows** (goes past the largest value the fixed number of bits can hold) and gives garbage.\n- Negative numbers are stored using **two's complement**: the usual trick for storing negatives in a fixed number of bits. In 32 bits, −1 is all 32 bits set, and −5 is `11111111 11111111 11111111 11111011`.\n\n**Python is different:** 🐍\n- Integers **grow as needed**, so `1 << 40` is simply 1,099,511,627,776. Nothing ever overflows.\n- Negative numbers behave as if they had **infinitely many 1 bits** on the left. `bin(-5)` prints `-0b101`, not a 32-bit pattern.\n\n**Consequence: a sneaky never-ending loop.** **`>>`** is **shift right**: slide the bits down, dropping the lowest one. A loop like `while n: n >>= 1` (keep shifting right until n is zero) ends for positive n. But for negative n, the infinite 1s keep sliding in from the left, and `-1 >> 1` is still `-1`. **It never ends.** 😵\n\n| n | n >> 1 | Loop ends? |\n|---|---|---|\n| 6 | 3 → 1 → 0 | yes ✅ |\n| −1 | −1 → −1 → −1 ... | never ❌ |\n\nSo when a problem assumes 32-bit integers (reverse the bits, count the 1 bits of a negative number, add two numbers without `+`), code copied from Java won't behave the same in Python. You must **force** the 32-bit width yourself. Next step: how. 👇",words:["32-bit","overflow","two's complement",">>"],quiz:{q:"In Python, what happens with `n = -8` and `while n: n >>= 1`?",options:["It ends after 3 shifts","It never ends: -8 → -4 → -2 → -1 → -1 → ...","It raises an error"],answer:1,why:"Shifting a negative number right keeps it negative, and it settles at -1, which is never 0. That's why you mask to 32 bits first."}},{emoji:"🎭",title:"Faking 32 bits with a mask",explain:{what:"To mimic 32-bit integers in Python, mask with 0xFFFFFFFF and convert back to negative if bit 31 is set.",how:"x & 0xFFFFFFFF keeps the lowest 32 bits, giving the pattern a 32-bit language would store. If bit 31 (the sign bit) is set, subtract 2^32 to recover the negative value.",why:"It makes Python match the 32-bit behaviour a problem assumes, avoiding never-ending loops and wrong answers for negative numbers."},body:`\`\`\`python
MASK = 0xFFFFFFFF                     # 32 ones

x = -5 & MASK
print(x, hex(x))                      # shows: 4294967291 0xfffffffb
print(bin(-1 & MASK).count("1"))      # shows: 32

def to_signed32(x):
    return x - (1 << 32) if x & (1 << 31) else x

print(to_signed32(0xFFFFFFFB))        # shows: -5
\`\`\`

Line by line:
- \`0xFFFFFFFF\` is written in **hexadecimal** (base 16, digits 0-9 then A-F; \`0x\` marks it). Each F is four 1 bits, so eight Fs are **32 ones**.
- \`-5 & MASK\` keeps only the lowest 32 bits. The result is **the same bit pattern C would store for −5**, but Python reads it as a big positive number: 4,294,967,291. \`hex(...)\` shows it in hexadecimal.
- \`bin(-1 & MASK).count("1")\` counts the 1s: **32**. In 32 bits, −1 really is all ones. ✅
- \`to_signed32(x)\` converts back. Bit 31 (the top one) is the **sign bit** in 32-bit two's complement: if it's set, the pattern means a negative number. Subtracting 2^32 (\`1 << 32\`) recovers it. Otherwise x is already right.
- \`a if test else b\` is a one-line if: "a when the test holds, otherwise b".

**The recipe:** mask with \`& 0xFFFFFFFF\` while working, and at the end, if bit 31 is set, subtract 2^32 to get the negative value back.

Check: 0xFFFFFFFB is 4,294,967,291. Bit 31 is set. 4,294,967,291 − 4,294,967,296 = **−5**. ✅

**Say this in an interview before you're asked:** *"Python integers are unbounded, so I'll mask with 0xFFFFFFFF and convert back if bit 31 is set."* It shows you know exactly where Python differs from other languages. 🎤`,words:["hexadecimal","sign bit"],quiz:{q:"After masking, x = 0xFFFFFFFF. What does `to_signed32(x)` return?",options:["4294967295","-1","0"],answer:1,why:"Bit 31 is set, so subtract 2^32: 4,294,967,295 − 4,294,967,296 = −1. All 32 bits set means −1 in two's complement."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Forgetting the end-of-word flag.** *Why:* the paths seem to be enough. *Result:* `contains("ca")` returns `True` because the path exists. *Fix:* set the flag on insert, check it on search.\n2. **Using a trie when a set would do.** *Why:* tries feel clever. *Result:* more code and memory for nothing. *Fix:* only choose a trie when the question is about prefixes.\n3. **Merging without sorting.** *Why:* the input often *looks* sorted in examples. *Result:* intervals wrongly swallowed. *Fix:* sort by start first, always.\n4. **Setting the end instead of taking the max.** *Why:* "the new interval\'s end" sounds right. *Result:* a contained interval shrinks the block. *Fix:* `max(last_end, end)`.\n5. **Not asking about touching intervals.** *Why:* it seems obvious one way or the other. *Result:* `<=` versus `<` changes the answer for [1, 3], [3, 5]. *Fix:* ask.\n6. **Confusing bit k with the value k.** *Why:* both are "2" in your head. *Fix:* test bit 2 with `1 << 2` (which is 4), not with 2.\n7. **Shifting negative numbers in a loop.** *Why:* the code works in Java. *Result:* `n >>= 1` never reaches 0 for negative n in Python. *Fix:* mask to 32 bits first.\n\nThe common pattern: each representation has **one detail that carries all the meaning** (the flag, the sort, the bit position). Get that detail right and the rest is easy. 🎯',words:[],quiz:{q:"To test bit 2 of x, a beginner writes `x & 2`. What does that actually test?",options:["Bit 2","Bit 1, because 2 is binary 10","Nothing"],answer:1,why:"2 is 1 << 1, so x & 2 tests bit 1. To test bit 2 you need 1 << 2, which is 4."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Prefixes: lead with the comparison.**
> *"A set gives O(L) exact lookups, but a prefix question would scan all N words. A trie walks the prefix in O(L) and then only touches matching words."*

Mention the end flag **before** the interviewer asks *"what if one word is a prefix of another?"*

**Intervals:** say *"sort by start, then one pass"*, **ask** whether touching intervals overlap, and give **O(n log n)** with the sort as the dominant cost. Test a contained interval, a single interval and all-identical intervals.

**Bits:** state the identity you rely on: *"1 << k has only bit k set, so AND tests it"*, and the cost: *O(1) per operation*. If negatives or 32-bit behaviour appear: *"Python integers are unbounded, so I'll mask with 0xFFFFFFFF and convert back if bit 31 is set."*

**Follow-ups to expect:**
- *"How would you delete a word from a trie?"* → walk to it, clear its end flag, then remove nodes that no longer lead to any word (no flag, no children), working back up.
- *"Insert a new interval into an already merged list?"* → add it and re-run the merge (or, smarter, skip the blocks that end before it starts, merge the ones it overlaps, keep the rest).
- *"Count the set bits of a number?"* → loop \`x &= x - 1\` (each step clears the lowest 1 bit) and count the steps; for negatives, mask first.

The meta-skill interviewers are testing here: **choosing a representation to fit the question**. Say *why* you chose it, not just *what* you chose. 💪`,words:[],quiz:{q:"An interviewer asks why you chose a trie. Best answer?",options:['"Tries are faster than sets."','"The question asks for prefixes: a trie reaches a prefix in O(L) and then touches only matching words, whereas a set would scan all N."','"I always use tries for words."'],answer:1,why:"It ties the choice to the question being asked and backs it with costs. Tries aren't faster than sets for exact lookups, so the first answer is wrong."}},{emoji:"🏁",title:"Recap: three representations",body:"- 🎒 **Set:** O(L) exact membership, but **O(N × L)** for prefix questions (it must scan every word).\n- 🌳 **Trie:** words as paths of characters from a shared root. **O(L)** to reach a prefix, then time proportional to the output. Each node has a **children dictionary** and an **end-of-word flag**; the flag separates words (\"car\") from prefixes (\"ca\").\n- 📅 **Merge intervals:** **sort by start**, compare each start with the last block's end, **extend with `max`** or start a new block. **O(n log n)**, dominated by the sort. Sorting is what makes the one pass correct.\n- 🤝 **Touching intervals:** closed → overlap (`<=`); half-open → don't (`<`). **Ask.**\n- 💡 **Bits:** `1 << k` has only bit k set; `|` sets, `& ~` clears, `&` tests, `^` toggles: all **O(1)**. A bitmask can stand for a set in DP or backtracking states.\n- ♾️ **Python integers are unbounded:** no overflow, no 32-bit two's complement. Mask with `& 0xFFFFFFFF`, and subtract 2^32 if bit 31 is set to get negatives back.\n\nNext up: the **✅ Check**. Explain why each representation fits its question. You've got this! 🎉",words:[],quiz:{q:"Which pairing is correct?",options:["Prefix questions → set; overlaps → bitmask","Prefix questions → trie; overlaps → intervals sorted by start; on/off flags → bits in an integer","Everything → a list"],answer:1,why:"Each representation fits one kind of question: tries for prefixes, sorted intervals for overlaps, bits for flags."}}],glossary:[{term:"representation",meaning:"The way you choose to store information, picked so that the questions you will ask are cheap to answer."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"string",meaning:'How code stores text, written in quotes, like "cat".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"L",meaning:"The length of a word: how many characters it has."},{term:"list",meaning:"A collection of items kept in order, written with square brackets, like [1, 3]."},{term:"index",meaning:"An item's position number in a list or string, counting from 0. Index -1 means the last item."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"True",meaning:`Python's word for "yes".`},{term:"False",meaning:`Python's word for "no".`},{term:"boolean",meaning:"A yes/no value: True or False."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for ch in word:"},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"prefix",meaning:'Any beginning of a word. "c", "ca", "car" and "cart" are all prefixes of "cart".'},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, ignoring small fixed extras."},{term:"O(1)",meaning:"Work that stays the same however big the input is."},{term:"O(n)",meaning:"Work that grows in step with the number of items: twice the items, twice the work."},{term:"N",meaning:"The number of words stored."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 10 for a thousand, 20 for a million."},{term:"O(n log n)",meaning:"Work of about n × log n steps: the cost of good sorting. About 20 million steps for a million items."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"set",meaning:'A Python collection with no repeats, written with curly brackets, where checking "is this in it?" is fast.'},{term:"hash set",meaning:"A set that stores each item at a spot worked out from the item's hash, so it can jump straight there."},{term:"hash",meaning:"A number worked out from an item that says where to store it. Similar items can have completely unrelated hashes."},{term:"memory",meaning:"Where a computer keeps information while it works, like a long street of numbered storage boxes."},{term:"list comprehension",meaning:'A one-line loop that builds a list, like [w for w in words if w.startswith("ca")].'},{term:"tree",meaning:"A structure of nodes linked downward from one top node, like an upside-down family tree."},{term:"node",meaning:"One item in a tree, linked to the items directly below it."},{term:"root",meaning:"The top node of a tree, where every path starts."},{term:"children",meaning:"The nodes directly below a given node in a tree."},{term:"edge",meaning:"The link from a node to one of its children. In a trie, each edge stands for one character."},{term:"trie",meaning:'Said "try": a tree where each edge is a character, so each path from the root spells a prefix. Words with a shared beginning share nodes.'},{term:"end-of-word flag",meaning:'A yes/no on a trie node meaning "a stored word finishes here". It separates real words from mere prefixes.'},{term:"class",meaning:"A blueprint for making your own kind of thing in Python, written with class Name:"},{term:"object",meaning:"One thing made from a class, with its own attributes."},{term:"self",meaning:"Inside a class, the name for the particular object being set up or used."},{term:"attribute",meaning:"A value stored on an object, like self.end."},{term:"dictionary",meaning:"A Python lookup table of pairs, written with curly brackets: each key is linked to a value."},{term:"key",meaning:"The label you look things up by in a dictionary, such as a character."},{term:"value",meaning:"The information a dictionary stores next to a key, such as the child node for a character."},{term:"method",meaning:"A function that belongs to a class and works on one object, like insert or contains."},{term:"None",meaning:`Python's word for "nothing" or "no result".`},{term:"and",meaning:"Combines two tests; the result is True only if both are true."},{term:"recursion",meaning:"When a function calls itself on a smaller part of the problem."},{term:"DFS",meaning:"Short for depth-first search."},{term:"depth-first search",meaning:"Visiting everything below a node by going as deep as possible down one path before backing up to try the next."},{term:"inner function",meaning:"A function defined inside another function, which can use the outer function's values directly."},{term:"sorted",meaning:"Arranged in order, smallest to biggest. Python's sorted(x) returns a sorted copy."},{term:"append",meaning:"Add an item to the end of a list."},{term:"byte",meaning:"One small storage box in memory, enough for about one letter of text."},{term:"interval",meaning:"A range of numbers given by a start and an end, such as [1, 3]."},{term:"overlap",meaning:"When two intervals share at least one point."},{term:"merge",meaning:"Combine several overlapping intervals into one block."},{term:"O(n²)",meaning:'Said "O of n squared": work that grows like n × n. Double the input and the work goes up four times.'},{term:"max",meaning:`Python's "give me the largest": max(10, 3) is 10.`},{term:"specification",meaning:"The exact rules of a problem, which only the person setting it can confirm."},{term:"closed interval",meaning:"An interval that includes both ends: [1, 3] contains 1, 3 and everything between."},{term:"half-open interval",meaning:"An interval that includes its start but not its end, written [1, 3). Like a meeting that ends as the next one starts."},{term:"algorithm",meaning:"A step-by-step recipe for solving a problem."},{term:"dominates",meaning:"Is the larger part of a cost, and so decides how the total grows."},{term:"integer",meaning:"A whole number, like 13 or -5."},{term:"binary",meaning:"Writing numbers using only 0s and 1s. 13 in binary is 1101."},{term:"bit",meaning:"A binary digit: a single 0 or 1. Bit k of a number is worth 2^k, counting from 0 on the right."},{term:"2^k",meaning:"2 multiplied by itself k times. 2^3 is 8."},{term:"bitwise operator",meaning:"An operator that works on each bit of a number separately, such as & or |."},{term:"<<",meaning:"Shift left: slide the bits up. 1 << k is a number with only bit k set (equal to 2^k)."},{term:"&",meaning:"Bitwise AND: the result has a 1 only where both numbers have a 1."},{term:"flag",meaning:'A yes/no setting, such as "can write". Several can be stored as separate bits of one number.'},{term:"mask",meaning:"A number used with & or | to pick out or change particular bits."},{term:"|",meaning:"Bitwise OR: the result has a 1 where either number has a 1. Used to switch a bit on."},{term:"^",meaning:"Bitwise XOR: the result has a 1 where the two numbers differ. Used to flip a bit."},{term:"~",meaning:"Bitwise NOT: flips every bit. x & ~mask switches off the bits in the mask."},{term:"bin",meaning:"A Python tool that shows a number in binary: bin(5) is '0b101'."},{term:"bitmask",meaning:"An integer whose bits stand for a set of yes/no flags, such as which items are used."},{term:"backtracking",meaning:"Building answers one choice at a time, undoing a choice to try the next."},{term:"DP",meaning:"Short for dynamic programming: solving each smaller problem once and storing the answer to reuse."},{term:"32-bit",meaning:"Stored in exactly 32 bits, as normal integers are in languages like C and Java."},{term:"overflow",meaning:"When a value goes past the largest number a fixed number of bits can hold, giving a wrong result."},{term:"two's complement",meaning:"The usual way of storing negative numbers in a fixed number of bits. In 32 bits, -1 is all 32 bits set to 1."},{term:">>",meaning:"Shift right: slide the bits down, dropping the lowest one. 6 >> 1 is 3."},{term:"hexadecimal",meaning:"Writing numbers in base 16, with digits 0-9 then A-F, marked with 0x. Each digit stands for 4 bits, so 0xFFFFFFFF is 32 ones."},{term:"sign bit",meaning:"In 32-bit two's complement, bit 31 (the top bit). If it is 1, the number is negative."}]};export{e as default};
