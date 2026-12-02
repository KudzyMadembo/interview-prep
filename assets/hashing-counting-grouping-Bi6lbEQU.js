const e={id:"hashing-counting-grouping",unitId:"hashing",order:2,title:"Counting, grouping and canonical keys",summary:"Beyond 'have I seen this?', hash maps answer 'how many times?' and 'which items belong together?'. This lesson covers counting with Counter, the two-pass shape behind first-unique, majority and top-k questions, and grouping by a canonical key: a value that is identical for everything in the same group, which lets you group anagrams in one pass instead of comparing every pair. It also shows how to state the memory cost honestly as the number of distinct keys.",keyPoints:["collections.Counter builds a frequency map in one line and has most_common(k); collections.defaultdict(list) creates a missing key's empty list automatically.","Two-pass shape: pass 1 builds counts in O(n); pass 2 scans the original input (or the counts) to answer. Used for first non-repeating character, majority element and top-k frequent.","A canonical key is a value that is the same for everything that belongs together and different for everything else; grouping becomes one dictionary insert per item.","For anagrams, tuple(sorted(word)) costs O(k log k) per word; a tuple of 26 letter counts costs O(k) but assumes lowercase a to z.","Grouping n words of length k by key is O(n * k log k) or O(n * k), instead of O(n^2 * k) for comparing every pair.","Keys must be immutable: convert a list to a tuple and a set to a frozenset before using it as a key.","A frequency map's space is O(number of distinct keys): O(1) for a fixed alphabet, up to O(n) for things like user IDs. Say which."],body:"",resources:[{title:"Real Python: Python's Counter",url:"https://realpython.com/python-counter/",type:"article",free:!0},{title:"Python docs: collections",url:"https://docs.python.org/3/library/collections.html",type:"article",free:!0},{title:"NeetCode: Group Anagrams",url:"https://neetcode.io/problems/anagram-groups",type:"practice",free:!0},{title:"Tech Interview Handbook: Hash table cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/hash-table/",type:"article",free:!0}],video:{youtubeId:"vzdNOK2oB2E",title:"Group Anagrams - Categorize Strings by Count - Leetcode 49",channel:"NeetCode"},check:[{q:"Explain the idea of a canonical key and why it lets you group anagrams in one pass instead of comparing every pair of words.",rubric:["A canonical key is a value that is identical for everything that belongs together and different for everything else","For anagrams, the sorted characters or a tuple of 26 letter counts works as that key","Each word is inserted into a dictionary under its key, so grouping is one dictionary operation per word","This replaces O(n^2 * k) pairwise comparison with roughly O(n * k) or O(n * k log k)"]},{q:"Compare using tuple(sorted(word)) versus a 26-count tuple as the grouping key. What does each cost per word and when does the difference matter?",rubric:["Sorting each word costs O(k log k) for word length k","Counting characters into a 26-slot tuple costs O(k) but assumes a fixed lowercase alphabet","For short words the difference is negligible; for long strings or many words the count tuple wins","Say which you chose and why, and note that the key must be immutable, so a tuple not a list"]},{q:"Describe the two-pass shape used for 'first non-repeating character' and explain why the space complexity is not simply O(n).",rubric:["First pass builds a frequency map of the string in O(n)","Second pass scans the original string in order and returns the first character whose count is 1","Space is O(number of distinct keys), which for a fixed alphabet is O(1), not O(n)","The same shape solves majority element and top-k frequent"]}],bites:[{emoji:"📚",title:"The teacher and the trays",body:`A teacher collects a pile of 300 homework sheets and needs to hand them back sorted by subject: maths, history, biology...

**The slow way:** pick up each sheet and compare it with every other sheet. *"Same subject as this one? And this one? And this one?"* With 300 sheets, that's tens of thousands of comparisons. 😩

**The sensible way:** set out labelled trays, one per subject, and drop each sheet into the tray matching the subject written at the top. **One look per sheet.** 📥 The label on the tray is doing all the work.

In code, a structure called a **hash map** can play the role of those trays. You may know it as a lookup table for *"have I seen this before?"*. This lesson covers its two other big jobs in programming job **interviews**:

- **Counting**: *"how many times does each thing appear?"*
- **Grouping**: *"which things belong together?"*

Counting is mostly about using Python's ready-made tools well. Grouping hinges on one idea: choosing the right **label for each tray**. We'll call that label a **canonical key**, and once you get it, a whole family of puzzles becomes six lines of code.

**By the end of this lesson you'll be able to:**
- build "how many of each?" tables in one line,
- use the "count first, then answer" pattern for questions like *"first letter that appears only once"*,
- group words that are rearrangements of each other in one pass, and explain why that beats comparing pairs,
- compare two kinds of label and what each costs,
- and state memory use honestly.

Every term gets explained as it appears. Let's go! 🚀`,words:["hash map","interview"],quiz:{q:"Why are labelled trays faster than comparing every sheet with every other?",options:["Each sheet needs just one look at its label to find its tray","Trays hold more sheets","The teacher reads faster with trays"],answer:0,why:"The label tells you the destination directly, so each sheet costs one step. Comparing pairs costs a step for every pair of sheets, which grows like n × n."}},{emoji:"📋",title:"Lists, strings and the letters n and k",explain:{what:"A list holds elements in order; a string is text made of characters. n is the number of items; k is the length of one word.",how:"`words[1]` reads by index from 0, and `len` gives a length. Costs in this lesson are written using both n and k.",why:"Counting and grouping costs depend on how many items there are and how long each is. Separate letters stop those two sizes getting confused."},body:`**Code** is a set of instructions for a computer. We'll write ours in **Python**, which reads almost like English.

A **list** keeps items in order, in square brackets. A **string** is a piece of text, in quotes. A string is made of **characters**: single letters, digits or symbols.

\`\`\`python
words = ["eat", "tea", "tan"]
print(words[1])     # shows: tea
word = "banana"
print(word[0])      # shows: b
print(len(word))    # shows: 6
\`\`\`

Each item in a list is an **element**, and its position number is its **index**, counting from **0**: \`words[1]\` is the second element. \`print\` shows something on screen; text after \`#\` is a **comment**, a note the computer ignores. **\`len\`** gives the length: how many items or characters.

Two letters we'll use all lesson:

- **n**: usually *how many items* there are (words in a list, or characters in a string).
- **k**: *the length of one word*.

So for \`["eat", "tea", "tan"]\`, n = 3 words and k = 3 letters each.

Why two letters? Because some of our costs depend on **both**: how many words, **and** how long each word is. Grouping a million 3-letter words is very different from grouping three million-letter strings. Keeping n and k separate stops us mixing them up. 🔤`,words:["code","Python","list","string","character","element","index","print","comment","len","n","k"],quiz:{q:'For `["apple", "pear", "fig", "plum"]`, what are n and the k of "apple"?',options:["n = 5, k = 4","n = 4, k = 5","n = 4, k = 4"],answer:1,why:'There are 4 words, so n = 4. "apple" has 5 letters, so its k is 5. Each word can have its own length.'}},{emoji:"🔑",title:"Hash maps in one minute",explain:{what:"A hash map (Python dictionary) stores key → value pairs and finds a key by calculating where it lives, so lookups are O(1) on average.",how:"`d[key]` reads a value, `d[key] = v` stores one, and `key in d` checks presence, each without scanning, because the dictionary computes the key's location.",why:"Counting and grouping both need 'find this key's entry and update it' over and over. Doing that in O(1) instead of O(n) is the whole speed-up."},body:`A **hash map** stores **key → value** pairs. The **key** is what you look up by; the **value** is what's stored with it. In Python, a hash map is called a **dictionary**, written with curly brackets:

\`\`\`python
stock = {"apple": 5, "pear": 2}
print(stock["apple"])     # shows: 5
stock["fig"] = 9          # add a new key and value
print("pear" in stock)    # shows: True
\`\`\`

\`stock["apple"]\` reads the value for a key; \`stock["fig"] = 9\` stores one. **\`in\`** asks *"is this key here?"*, and **\`True\`** is Python's "yes".

Why a dictionary instead of a list? Speed. To describe speed we use **Big-O**: a label for *how the work grows as the input grows*.

- **O(1)**: the same work whatever the size.
- **O(n)**: work grows in step with n.

| Question | With a list | With a dictionary |
|---|---|---|
| "Is x here?" | scan every element: **O(n)** | jump straight to it: **O(1)** on average |

How does the dictionary jump? It runs a quick calculation on the key that works out **where** the key is stored, like a cloakroom ticket telling the attendant which hook to go to. No searching. (Occasionally two keys want the same spot and it needs a few extra steps, which is why it's "**on average**".)

**Rule of thumb:** any time you'd loop over a list to *find* something, ask: *"would a dictionary keyed on that thing let me jump straight to it?"* 🎟️`,words:["dictionary","key","value","in","True","Big-O","O(1)","O(n)","on average"],quiz:{q:"Checking 'is x here?' 1,000 times in a list of 1,000 items takes about how many comparisons, worst case?",options:["1,000","1 million","About 2,000"],answer:1,why:"Each check scans up to 1,000 items: 1,000 × 1,000 = 1 million. With a dictionary, each check is O(1), so about 1,000 steps in total."}},{emoji:"🧮",title:"Counting by hand",explain:{what:"A frequency map is a dictionary from each item to how many times it appears.",how:"Loop over the items; if an item isn't a key yet, set its count to 0; then add 1. One pass, O(1) work per item, O(n) in total.",why:"Many interview questions start by counting. Seeing the manual version shows exactly what the ready-made tools in the next section do for you."},body:`A **frequency map** (or count map) is a dictionary from each item to **how many times it appears**. Let's build one for the letters of "banana", the long way:

\`\`\`python
counts = {}
for ch in "banana":
    if ch not in counts:
        counts[ch] = 0
    counts[ch] += 1
print(counts)   # {'b': 1, 'a': 3, 'n': 2}
\`\`\`

Line by line:
- \`counts = {}\` makes an empty dictionary.
- A **loop** repeats code. A **for loop**, \`for ch in "banana":\`, runs the indented lines once for each character, calling it \`ch\`.
- **\`if\`** runs its lines only when its condition is true. **\`not in\`** asks *"is this key missing?"*. If so, create it with a count of 0.
- **\`+=\`** means *"add to what's there"*: add 1 to this character's count.

| Step | ch | counts after |
|---|---|---|
| 1 | b | b:1 |
| 2 | a | b:1, a:1 |
| 3 | n | b:1, a:1, n:1 |
| 4 | a | b:1, a:2, n:1 |
| 5 | n | b:1, a:2, n:2 |
| 6 | a | b:1, a:3, n:2 |

One pass over n characters, O(1) work each: **O(n) time**.

It works perfectly. But those two \`if\` lines are **noise**: every counting job needs them, and they add nothing to the idea. Python has ready-made tools that make them disappear. 🧹`,words:["frequency map","loop","for loop","if","not in","+="],quiz:{q:`After counting the letters of "hello" this way, what is the count for 'l'?`,options:["1","2","3"],answer:1,why:"h, e, l, l, o: the letter l appears twice, so its count is 2. Each appearance adds 1 to its entry."}},{emoji:"🧰",title:"Counter and defaultdict: no more boilerplate",explain:{what:"Counter builds a frequency map in one line; defaultdict creates a default value (like an empty list) for any missing key.",how:"`Counter(items)` counts in one O(n) pass, reads missing keys as 0, and `most_common(k)` ranks the top k. `defaultdict(list)` lets you append to a key's list without creating it first.",why:"They remove the 'if key not in the dictionary' noise so your interview code is short and clear, leaving room to talk about the idea instead of the plumbing."},body:`Python comes with a **standard library**: a big toolbox of extras you switch on with **\`import\`**. Two tools in its \`collections\` toolbox (called a **module**) are perfect here.

\`\`\`python
from collections import Counter, defaultdict

counts = Counter("banana")
print(counts)                  # Counter({'a': 3, 'n': 2, 'b': 1})
print(counts["z"])             # 0, no error
print(counts.most_common(2))   # [('a', 3), ('n', 2)]

groups = defaultdict(list)
groups["fruit"].append("apple")
groups["fruit"].append("pear")
print(dict(groups))            # {'fruit': ['apple', 'pear']}
\`\`\`

Line by line:
- **\`Counter("banana")\`** walks the string once and builds the whole frequency map: **O(n)**, in one line.
- Reading a missing key like \`"z"\` gives **0**. A plain dictionary would stop with an **error** (Python's way of saying "I can't do that"), called a \`KeyError\`.
- **\`.most_common(2)\`** returns the 2 highest counts, biggest first. (A tool used with a dot like this is a **method**.) It isn't free: it has to rank the counts, so mention that it costs extra work over the distinct keys.
- **\`defaultdict(list)\`** is a dictionary that **creates a default value** the first time you touch a missing key. With \`list\`, the default is an empty list \`[]\`, so \`groups["fruit"].append("apple")\` just works, even though "fruit" wasn't there yet. **\`.append\`** adds an item to the end of a list.
- \`dict(groups)\` turns it back into a plain dictionary for printing.

| Tool | Missing key gives | Perfect for |
|---|---|---|
| \`Counter\` | 0 | counting |
| \`defaultdict(list)\` | a fresh empty list | grouping |

Counting and grouping, without a single \`if key not in\` line. ✨`,words:["standard library","import","module","Counter","error","method","most_common","defaultdict","append"],quiz:{q:'What does `Counter("mississippi")["s"]` give?',options:["2","4","0"],answer:1,why:"m-i-s-s-i-s-s-i-p-p-i has four s's. Counter counts each character, and reading 's' gives its count, 4. 0 is only for letters that never appear."}},{emoji:"✌️",title:"The two-pass shape",explain:{what:"The two-pass shape: pass 1 builds a frequency map; pass 2 uses it to answer the question.",how:"Count everything in one O(n) pass, then scan either the original input (when order matters) or the counts (for majority or top k). Two O(n) passes are still O(n).",why:"It's one reusable pattern behind first non-repeating character, majority element and top k frequent, so recognising it solves a whole family of questions."},body:`Many counting questions follow the same pattern:

> **Pass 1: build the counts. Pass 2: answer the question using them.**

Going through the data twice like this is called **two-pass**. Think of a tally: first you mark every vote, then you read the results.

Three classic questions with this shape:

| Question | Pass 1 | Pass 2 |
|---|---|---|
| **First non-repeating character** | count every character | walk the **original string in order**; return the first character with count 1 |
| **Majority element** (appears more than n ÷ 2 times) | count every element | look for a count above n ÷ 2 |
| **Top k most frequent** | count every element | pick the k biggest counts |

Here's majority element:

\`\`\`python
from collections import Counter

def majority(nums):
    counts = Counter(nums)
    for value, c in counts.items():
        if c > len(nums) // 2:
            return value
    return None

print(majority([2, 2, 1, 2, 3]))   # 2
print(majority([1, 2]))            # None
\`\`\`

A **function** is a named, reusable recipe: **\`def\`** starts one and **\`return\`** hands back its answer. **\`.items()\`** gives each key with its value. **\`//\`** divides and drops the remainder, so \`5 // 2\` is 2. **\`None\`** is Python's "nothing".

For \`[2, 2, 1, 2, 3]\`: pass 1 gives \`{2: 3, 1: 1, 3: 1}\`. Pass 2: is 3 > 5 // 2 = 2? Yes, so the answer is 2. 🗳️

Cost: pass 1 is O(n); pass 2 checks at most n distinct keys. **O(n) time** in total. Two passes is still O(n): 2 × n, and Big-O drops the 2.`,words:["two-pass","majority element","function","def","return","items","//","None"],quiz:{q:"Using the two-pass shape, what's the majority element of `[4, 4, 5, 4]`?",options:["4, because its count 3 is more than 4 // 2 = 2","5","None"],answer:0,why:"Counts are {4: 3, 5: 1}. 3 > 2, so 4 is the majority. 5 appears once, which isn't more than half."}},{emoji:"🐍",title:"First non-repeating character, in code",explain:{what:"The first non-repeating character: count every character, then walk the original string in order and return the first one with a count of 1.",how:"Pass 1: `Counter(s)`. Pass 2: `enumerate(s)` gives each index and character in order; return the index of the first whose count is 1, or −1 if none.",why:"The second pass must follow the original order, because 'first' is about position. Scanning the counts instead could return a unique character that isn't the first."},body:'**The question:** return the index of the first character that appears **exactly once** in a string, or −1 if there isn\'t one.\n\n```python\nfrom collections import Counter\n\ndef first_unique_index(s):\n    counts = Counter(s)            # pass 1\n    for i, ch in enumerate(s):     # pass 2, in original order\n        if counts[ch] == 1:\n            return i\n    return -1\n\nprint(first_unique_index("swiss"))     # 1  (\'w\')\nprint(first_unique_index("aabb"))      # -1\n```\n\nLine by line:\n- `counts = Counter(s)`: pass 1, count every character.\n- **`enumerate(s)`** walks the string from the start, handing the loop each index `i` together with its character `ch`.\n- `==` asks *"equal?"*. The first character whose count is exactly 1 is the answer, so return its index.\n- If the loop finishes without finding one, return −1, meaning *"none"*.\n\n**Why walk the string in pass 2, not the counts?** Because the question is about **order of appearance**: *first* non-repeating. The string holds that order. The counts only tell you *how many*, not *which came first*.\n\n```text\nstring:  s  w  i  s  s\nindex:   0  1  2  3  4\ncounts:  s:3  w:1  i:1\n```\n\nBoth `w` and `i` appear once. Walking the string, we meet `w` (index 1) before `i` (index 2), so the answer is 1. Scanning the counts instead could hand back `i`, or `w`, depending on how the dictionary happens to be stored, which is relying on luck. 🎲 Always do pass 2 over the original input when order matters.',words:["enumerate"],quiz:{q:'What does `first_unique_index("aabcb")` return?',options:["2","3","-1"],answer:1,why:"Counts: a:2, b:2, c:1. Walking in order: a (2), a (2), b (2), c (1) at index 3. So the answer is 3."}},{emoji:"🔍",title:'Worked example: first_unique_index("swiss")',explain:{what:"A full trace of both passes of first_unique_index on 'swiss', plus its cost compared with the brute force.",how:"Pass 1 fills counts s:3, w:1, i:1. Pass 2 checks s (3, skip) then w (1, return 1). About 2n steps in total, O(n).",why:"Tracing shows why pass 2 can stop early and why the two-pass approach beats re-counting each character (n × n) by a huge margin at scale."},body:`Let's trace both passes completely.

**Pass 1, counting:**

| Step | ch | counts after |
|---|---|---|
| 1 | s | s:1 |
| 2 | w | s:1, w:1 |
| 3 | i | s:1, w:1, i:1 |
| 4 | s | s:2, w:1, i:1 |
| 5 | s | s:3, w:1, i:1 |

**Pass 2, scanning the original string in order:**

| i | ch | counts[ch] | Result |
|---|---|---|---|
| 0 | s | 3 | not unique, keep going |
| 1 | w | 1 | **return 1** 🎉 |

Pass 2 stopped early, at the second character. In the worst case (no unique character, like "aabb"), it walks the whole string and returns −1.

**Time:** pass 1 touches all n characters, pass 2 at most n more, O(1) work each: about 2n steps, **O(n)**.

Compare the brute force: for each character, scan the whole string to count it. That's n characters × n steps each = **n × n**:

| String length n | brute force (n × n) | two-pass (about 2n) |
|---|---|---|
| 100 | 10,000 | 200 |
| 1 million | 1 trillion | 2 million |

At a million characters, that's the difference between about a quarter of an hour and a blink. ⚡

And the memory? You might say "O(n), for the counts". But that's not the honest answer... next. 🕵️`,words:[],quiz:{q:'Trace `first_unique_index("leetcode")`. What\'s the answer?',options:["0","2","-1"],answer:0,why:"Counts: l:1, e:3, t:1, c:1, o:1, d:1. Pass 2 starts at index 0, 'l', whose count is 1, so the answer is 0 immediately."}},{emoji:"📦",title:"Memory honesty: count the distinct keys",explain:{what:"A frequency map's memory is O(number of distinct keys), d, not O(number of items).",how:"Each distinct key gets one entry, however often it appears. For lowercase letters d is at most 26, so space is O(1); for Unicode text O(d); for user IDs up to O(n).",why:"Claiming O(n) space for a fixed alphabet overstates the cost. Interviewers notice when you state it precisely and say which case applies."},body:`How much memory does the Counter in \`first_unique_index\` use? It holds **one entry per distinct character**, not one per character.

**Distinct** means different from each other. In "banana", n = 6 characters, but there are only **3 distinct** letters: b, a, n. We'll write **d** for *the number of distinct keys*.

**Space complexity** is the Big-O of the extra memory a solution needs. For a frequency map, it's **O(d)**: one entry per distinct key.

Now the key question: how big can d get?

- If the input is **lowercase English letters** (a to z, part of a small, old set of characters called **ASCII**), there can **never** be more than 26 distinct keys, however long the string. A string of a billion letters still has at most 26 entries. That's a fixed size, so the space is **O(1)**!
- If the input could be any **Unicode** text (the modern character set covering every alphabet, accents and emoji), d can keep growing: **O(d)**.
- If you're counting **user IDs** in a log of n visits, nearly every ID might be different: d is close to n, so **O(n)**.

| Input | Max distinct keys d | Space |
|---|---|---|
| lowercase a to z | 26 | O(1) |
| any Unicode text | grows with the text | O(d) |
| user IDs | up to n | O(n) |

So saying *"O(n) space"* for first-unique on lowercase letters is an **overstatement**. The honest answer is **O(number of distinct keys)**, then say which case applies. 🎯

And if the keys are **billions** of distinct IDs, the map won't fit in memory at all. Then you'd sort the data on the **disk** (the computer's large, slower, permanent storage) so equal keys sit next to each other, or use a **database** (a system that stores data on disk and answers questions about it).`,words:["distinct","d","space complexity","ASCII","Unicode","disk","database"],quiz:{q:"You count the letters of a 10-million-character string of lowercase a to z. What's the space for the counts?",options:["O(n), 10 million entries","O(1), at most 26 entries","O(log n)"],answer:1,why:"There are only 26 possible letters, so the map can never exceed 26 entries, however long the string. That fixed size is O(1)."}},{emoji:"🧺",title:"Grouping anagrams: the slow way",explain:{what:"The naive way to group anagrams compares every pair of words, costing O(n² × k) for n words of length k.",how:"There are about n × n ÷ 2 pairs, and checking whether two words are anagrams costs about k each, so the total grows like n × n × k.",why:"Seeing the cost explode (500 million operations for 10,000 short words) shows why a one-pass approach with a dictionary is worth learning."},body:`New puzzle. An **anagram** is a word made by rearranging another word's letters exactly: \`eat\`, \`tea\` and \`ate\` are anagrams of each other.

> **"Given a list of words, group the anagrams together."**

For \`["eat", "tea", "tan", "ate", "nat", "bat"]\`, the answer is:

\`\`\`text
[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
\`\`\`

**The naive approach:** compare **every pair** of words to see whether they're anagrams, and combine their groups. That's the teacher comparing every sheet with every other.

How many pairs? For n words, the first is compared with n − 1 others, the second with n − 2 more, and so on: (n − 1) + (n − 2) + ... + 1 = n × (n − 1) ÷ 2, about **n × n ÷ 2**.

Each anagram check compares letters, costing about k (the word length). So:

> about n × n ÷ 2 pairs × k per check = **O(n² × k)**

(**O(n² × k)** means the work grows like n × n × k.)

| n words, k = 10 | pairs (about n × n ÷ 2) | letter operations (× 10) |
|---|---|---|
| 100 | 5,000 | 50,000 |
| 10,000 | 50 million | 500 million |
| 1 million | 500 billion | 5 trillion 😱 |

Ten thousand words, a modest dictionary, already needs half a billion operations. A million words would take hours.

We need trays. 📥`,words:["anagram","O(n² × k)"],quiz:{q:"Comparing every pair among 1,000 words: about how many pairs is that?",options:["About 1,000","About 500,000","About 1 million"],answer:1,why:"n × (n − 1) ÷ 2 = 1,000 × 999 ÷ 2 ≈ 500,000 pairs. 1 million would count each pair twice."}},{emoji:"🏷️",title:"The canonical key: one label per group",explain:{what:"A canonical key is a value computed from an item that is identical for everything that belongs together and different for everything else.",how:"For anagrams, sort each word's letters: every anagram of a word gives the same sorted letters, and non-anagrams don't. Convert to a tuple so it can be a dictionary key.",why:"With the right key, grouping becomes 'put each item in its labelled tray': one dictionary operation per item, with no pairwise comparisons at all."},body:`Here's the idea. Find a value that is:

> **the same for everything that belongs together, and different for everything else.**

That value is called a **canonical key** (canonical means "the one official form"). Use it as the dictionary key: the label on the tray. Then drop each word into its tray. **No word is ever compared with another directly.**

What do all anagrams of \`eat\` have in common? The same letters, just in a different order. So if we put the letters **in order**, every anagram becomes the same:

| Word | letters in alphabetical order |
|---|---|
| eat | a, e, t |
| tea | a, e, t |
| ate | a, e, t |
| tan | a, n, t |
| bat | a, b, t |

All three anagrams of \`eat\` give \`a, e, t\`. Words that **aren't** anagrams of each other give something different. That's exactly what a canonical key needs. 🎯

In Python, **\`sorted()\`** takes the letters of a word and returns them as a list in order: \`sorted("tea")\` gives \`['a', 'e', 't']\`.

But there's one snag: a list can't be a dictionary key (we'll see why soon). So we convert it into a **tuple**: an unchangeable group of values written in round brackets, like \`('a', 'e', 't')\`. \`tuple(...)\` does the conversion.

\`\`\`python
print(sorted("tea"))          # ['a', 'e', 't']
print(tuple(sorted("tea")))   # ('a', 'e', 't')
print(tuple(sorted("ate")) == tuple(sorted("eat")))   # True
\`\`\`

So \`tuple(sorted(word))\` is our tray label. Same letters, same label, same tray. 📥`,words:["canonical key","sorted()","tuple"],quiz:{q:"Which pair of words gets the same canonical key `tuple(sorted(w))`?",options:['"listen" and "silent"','"listen" and "lists"','"tea" and "tee"'],answer:0,why:"listen and silent both sort to e, i, l, n, s, t. lists has a different length; tee has two e's and no a, so both sort differently."}},{emoji:"🐍",title:"group_anagrams in six lines",explain:{what:"group_anagrams: for each word, compute tuple(sorted(word)) and append the word to that key's list in a defaultdict.",how:"One pass over the words; for each, build the canonical key and do one dictionary append. At the end, the dictionary's values are the groups.",why:"The same six-line shape solves every grouping problem; only the key changes. The real thinking is choosing the key."},body:`Here's the whole thing:

\`\`\`python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = tuple(sorted(w))      # canonical key
        groups[key].append(w)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
\`\`\`

Line by line:
- \`groups = defaultdict(list)\`: a dictionary where each new key starts with an empty list. Each key is a tray label; each list is a tray.
- \`for w in words:\` visits each word once.
- \`key = tuple(sorted(w))\`: compute the tray label.
- \`groups[key].append(w)\`: drop the word into its tray. If the tray didn't exist, \`defaultdict\` creates it automatically.
- **\`.values()\`** gives all the trays' contents, and \`list(...)\` turns them into a list of groups.

That's it. The hard part was never the code; it was answering **"what makes two items the same?"**. Once you know the key, the code is always this same shape:

\`\`\`text
for each item:
    key = canonical_key(item)
    groups[key].append(item)
\`\`\`

**Sorting** costs something, though. Sorting k letters takes about **k × log k** steps, written **O(k log k)**, where **log k** is how many times you can halve k before reaching 1 (about 3 for k = 8, about 10 for k = 1,000). So computing each key costs O(k log k). 🔤`,words:["values","sorting","O(k log k)","log k"],quiz:{q:'What does `group_anagrams(["ab", "ba", "abc"])` return?',options:["[['ab', 'ba', 'abc']]","[['ab'], ['ba'], ['abc']]","[['ab', 'ba'], ['abc']]"],answer:2,why:"ab and ba both sort to ('a', 'b'), so they share a tray. abc sorts to ('a', 'b', 'c'), a different key, so it's alone."}},{emoji:"🔍",title:"Worked example: grouping six words",explain:{what:"A full trace of grouping six words by sorted-letter keys, plus the cost compared with pairwise checking.",how:"Each word's key is its sorted letters; words with the same key land in the same list. Cost per word: O(k log k) to sort plus O(1) to insert, so O(n × k log k) overall.",why:"The trace shows grouping without a single comparison between words, and the table shows why that beats O(n² × k) by orders of magnitude at scale."},body:`Let's trace \`group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])\`. We'll write the keys short (\`aet\` for \`('a', 'e', 't')\`).

| Word | key (sorted letters) | groups after |
|---|---|---|
| eat | aet | aet: [eat] |
| tea | aet | aet: [eat, tea] |
| tan | ant | aet: [eat, tea]; ant: [tan] |
| ate | aet | aet: [eat, tea, ate]; ant: [tan] |
| nat | ant | aet: [eat, tea, ate]; ant: [tan, nat] |
| bat | abt | aet: [...]; ant: [...]; abt: [bat] |

**Six words, six dictionary inserts, zero pairwise comparisons.** 🎉

**Time, counted:** for each of n words:
- sort its k letters: O(k log k),
- then one dictionary insert, O(1) on average. (Working out where a tuple of k letters lives costs O(k), but the sort already costs more.)

> Total: **O(n × k log k)**

Compare with comparing pairs, for words of length k = 10:

| n words | pairwise, about n × n ÷ 2 × 10 | canonical key, about n × 10 × log 10 |
|---|---|---|
| 100 | 50,000 | about 3,300 |
| 10,000 | 500 million | about 330,000 |
| 1 million | 5 trillion | about 33 million |

At a million words: hours versus a fraction of a second. 🤯

The trays won because each word needs **one look at its own label**, never a comparison with every other word.`,words:[],quiz:{q:'Add "tab" to the end of the list. Which group does it join?',options:["The aet group","The abt group, with bat","A new group of its own"],answer:1,why:"tab sorts to a, b, t, the same key as bat, so it lands in bat's tray. Same letters, same label."}},{emoji:"🔢",title:"A cheaper key: letter counts",explain:{what:"A 26-count tuple: count how many times each letter a to z appears in a word, and use the tuple of counts as the anagram key.",how:"Start with 26 zeros; for each character add 1 to slot ord(ch) − ord('a'); convert to a tuple. That's one pass over the word, O(k).",why:"It avoids sorting, cutting each key from O(k log k) to O(k), at the price of assuming the words only contain lowercase a to z."},body:`If the words are guaranteed to be **lowercase a to z**, there's a key that avoids sorting: **count each letter** into 26 slots, and use the counts as the key.

Two anagrams have exactly the same count of every letter. Non-anagrams differ in at least one count. So the counts are a canonical key too!

Every character has a number code: Python's **\`ord\`** gives it. \`ord("a")\` is 97, \`ord("b")\` is 98, up to \`ord("z")\` = 122, all in a row. So \`ord(ch) - ord("a")\` turns a into 0, b into 1, ..., z into 25: a slot number.

\`\`\`python
def count_key(w):
    counts = [0] * 26
    for ch in w:
        counts[ord(ch) - ord('a')] += 1
    return tuple(counts)

print(count_key("tea") == count_key("eat"))   # True
print(count_key("tea") == count_key("tan"))   # False
print(count_key("tea")[:5])                   # (1, 0, 0, 0, 1)
\`\`\`

Line by line:
- \`[0] * 26\` makes a list of 26 zeros, one slot per letter.
- For each character, add 1 to its slot.
- Return a **tuple**, because a list can't be a dictionary key.
- \`[:5]\` shows just the first five slots: one \`a\` (slot 0) and one \`e\` (slot 4).

| Letter of "tea" | ord − 97 | slot after |
|---|---|---|
| t | 19 | slot 19 = 1 |
| e | 4 | slot 4 = 1 |
| a | 0 | slot 0 = 1 |

Building the key walks the word **once**: **O(k)** (plus a fixed 26 to build the tuple). So grouping becomes **O(n × k)** instead of O(n × k log k). Swap one line in \`group_anagrams\` (\`key = count_key(w)\`) and you're done. 🔁`,words:["ord","O(k)","O(n × k)"],quiz:{q:'What is slot 2 of `count_key("cocoa")`? (a = slot 0, b = 1, c = 2)',options:["2","1","0"],answer:0,why:"c-o-c-o-a contains two c's, so slot 2 (for c) holds 2. Slot 0 (a) would be 1."}},{emoji:"⚖️",title:"Sorted key or count key? When it matters",explain:{what:"Comparing the two anagram keys: sorted letters cost O(k log k) per word and work for any text; a 26-count tuple costs O(k) but needs lowercase a to z.",how:"Work out k × log k versus about k + 26 for different word lengths. For short words the costs are close; for long words the count key is far cheaper.",why:"Interviewers want you to know both, choose deliberately, and say why. Knowing the difference only matters for long strings stops you over-optimising."},body:`So we have two canonical keys for anagrams. Which should you use?

| Key | Cost per word | Assumption | When it wins |
|---|---|---|---|
| \`tuple(sorted(w))\` | O(k log k) | none: works for any characters | short words, mixed case, Unicode text |
| 26-count tuple | O(k) (plus a fixed 26) | lowercase a to z only | long words, or very many words |

Let's put numbers on the per-word cost (k × log k versus k):

| Word length k | sorted key, about k × log k | count key, about k + 26 |
|---|---|---|
| 5 | about 12 | about 31 |
| 10 | about 33 | about 36 |
| 1,000 | about 10,000 | about 1,026 |
| 1 million | about 20 million | about 1 million |

**For typical short words** (k around 5 to 10), the difference is **negligible**; the count key can even be slightly slower because building 26 slots is a fixed cost. And the sorted key is simpler and handles **any** characters: capitals, accents, emoji.

**For long strings**, the count key wins clearly: at k = 1,000, roughly 10 times less work.

So in an interview, **say which you chose and why**:

> *"I'll use sorted letters as the key for simplicity. If the words are long and guaranteed lowercase, a 26-count tuple brings each key down from O(k log k) to O(k)."*

And mention that **either way, the key is a tuple, not a list**, because dictionary keys must be unchangeable. Why exactly? That's next. 🔒`,words:[],quiz:{q:"Words are about 6 letters long and may contain capitals and accents. Which key is the sensible choice?",options:["The 26-count tuple, because it's always faster","The sorted-letters tuple: simple, handles any characters, and the cost difference is negligible for short words","A list of sorted letters"],answer:1,why:"The count key assumes lowercase a to z, which this input breaks, and for short words it saves nothing. A list can't be a key at all."}},{emoji:"🔒",title:"Keys must be immutable",explain:{what:"Dictionary keys must be hashable, which in Python means immutable: numbers, strings, tuples and frozensets. Lists and sets are mutable, so they can't be keys.",how:"A key is filed using a calculation done when it's inserted. If the key changed later, lookups would search the wrong place and lose the entry. Convert a list with tuple() and a set with frozenset().",why:"`groups[sorted(w)]` is one of the most common errors in grouping code. Knowing why it fails, and the one-word fix, keeps you moving in an interview."},body:`Both our keys are **tuples**, not lists. Here's why that matters.

A dictionary decides where to file a key using a quick calculation on the key, done **at the moment it's inserted**. If the key could **change** afterwards, that calculation would give a different answer later, and the dictionary would look in the wrong place. The entry would be **lost** inside it. Like changing the label on a tray after filing sheets in it: nobody can find them again. 📥❓

So Python only accepts keys that can never change. Such keys are called **hashable**.

- **Immutable** means *can never be changed after it's made*: numbers, strings, tuples, and **frozensets** (an unchangeable version of a **set**, Python's collection of unique items).
- **Mutable** means *can be changed*: lists, sets and dictionaries. These are **not** hashable.

Try using a list as a key:

\`\`\`python
groups = {}
try:
    groups[sorted("tea")] = ["tea"]
except TypeError as e:
    print(e)                          # unhashable type: 'list'
groups[tuple(sorted("tea"))] = ["tea"]
print(groups)                         # {('a', 'e', 't'): ['tea']}
\`\`\`

\`sorted(...)\` returns a **list**, so using it directly as a key causes a **\`TypeError\`** with the message *"unhashable type: 'list'"*. **\`try:\`** means *"attempt this"*, and **\`except TypeError as e:\`** means *"if that kind of error happens, run these lines instead of stopping"*. Wrapping it in \`tuple(...)\` fixes it.

| You have | Convert with | Result |
|---|---|---|
| a list | \`tuple(the_list)\` | hashable ✅ |
| a set | \`frozenset(the_set)\` | hashable ✅ |

**Rule:** before using something as a key, ask *"could this change?"*. If yes, freeze it first. 🧊`,words:["hashable","immutable","frozenset","set","mutable","TypeError","try","except"],quiz:{q:"Which of these can be used as a dictionary key?",options:["`[1, 2]`","`{1, 2}`","`(1, 2)`"],answer:2,why:"The tuple is immutable, so it's hashable. The list and the set are mutable, so Python refuses them as keys; you'd convert them with tuple() or frozenset()."}},{emoji:"🌈",title:"The canonical-key idea, everywhere",explain:{what:"The canonical-key idea applies to any grouping problem: find a value all members of a group share and nothing else does.",how:"Shifted strings use letter-to-letter differences modulo 26; emails use the cleaned-up address; points use their direction in lowest terms. Then the usual one-pass dictionary grouping does the rest.",why:"Interviewers change the surface of grouping questions, but the method stays the same. Asking 'what makes two items the same?' transfers to all of them."},body:"The hard part of any grouping question is answering: **\"what makes two items the same?\"** Once you know, the code is the same six lines. Some examples:\n\n**1. Shifted strings.** `abc`, `bcd` and `xyz` belong together, because each letter is shifted by the same amount. Key: the **differences between consecutive letters**, taken **modulo 26** (the remainder after dividing by 26, written `% 26`), so that z → a counts as a step of 1.\n\n| Word | consecutive differences | key |\n|---|---|---|\n| abc | b−a = 1, c−b = 1 | (1, 1) |\n| bcd | 1, 1 | (1, 1) |\n| xyz | 1, 1 | (1, 1) |\n| az | z−a = 25 | (25,) |\n| ba | a−b = −1, and −1 % 26 = 25 | (25,) |\n\nSo `az` and `ba` are grouped together: shift `az` by one and you get `ba` (z wraps round to a). 🔄\n\n**2. Email addresses.** Some email services ignore dots and anything after a `+` in the part before the `@`. So `jo.smith+news@mail.com` and `josmith@mail.com` reach the same inbox. Key: the **cleaned-up address**, `josmith@mail.com`.\n\n**3. Points on the same line through the origin** (the point (0, 0)). `(2, 4)` and `(3, 6)` point in the same direction. Key: the direction **reduced to lowest terms**, dividing both numbers by their largest common factor: (2, 4) → (1, 2) and (3, 6) → (1, 2).\n\n**Test every key** on a pair that **should** match and a pair that **shouldn't**. A key that's **too loose** lumps different things together; a key that's **too strict** splits things that belong together. 🧪",words:["modulo"],quiz:{q:`What's the shifted-strings key for "ace"?`,options:["(2, 2)","(1, 1)","(0, 2, 4)"],answer:0,why:'c − a = 2 and e − c = 2, so the key is (2, 2). Any word with letters 2 apart, like "bdf", would share it.'}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Using a list as a key.** \`groups[sorted(w)]\` fails. *Fix:* \`tuple(sorted(w))\`.

2. **In first-unique, scanning the counts instead of the string.** That can return a unique character that isn't the *first* in the original order. *Fix:* pass 2 over the original input.

3. **Claiming O(n) space for a fixed alphabet.** *Fix:* O(number of distinct keys), which is O(1) for 26 letters.

4. **Treating \`most_common\` as free.** *Fix:* mention that it ranks the counts.

5. **A key that is too loose or too strict.** Using \`frozenset(w)\` (just *which* letters appear) as an anagram key wrongly groups \`aab\` with \`ab\`, because sets drop repeats:

\`\`\`python
print(frozenset("aab") == frozenset("ab"))      # True  <- too loose!
print(sorted("aab") == sorted("ab"))            # False <- correct
\`\`\`

*Fix:* test the key on a pair that should match and a pair that shouldn't.

6. **Comparing every pair when a canonical key exists.** *Fix:* ask *"what single value would all members of a group share?"*

A quick test plan for any grouping solution, said out loud:

| Test | Example | Why |
|---|---|---|
| empty list | \`[]\` | should return no groups |
| one word | \`["a"]\` | one group of one |
| all identical | \`["ab", "ab"]\` | one group |
| no anagrams at all | \`["ab", "cd"]\` | every word alone |
| near miss | \`"aab"\` vs \`"abb"\` | same letters, different counts: must NOT group |`,words:[],quiz:{q:"Why is `frozenset(w)` a wrong anagram key?",options:["It's mutable",'It drops repeated letters, so "aab" and "ab" get the same key',"It's too slow"],answer:1,why:"A set only records which letters appear, not how many times. frozenset is immutable, so it can be a key; it's just too loose for anagrams."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Counting and grouping questions are popular because they fit in fifteen minutes yet show real judgement.

**Open with the brute force in one sentence, then the key:**

> *"Comparing all pairs is O(n² × k). Instead I'll map each word to a canonical key, its sorted letters, and group in one pass with a dictionary: O(n × k log k)."*

**Then state the space honestly:**

> *"O(distinct keys) for the dictionary, plus the words it holds, which is O(n × k) in total."*

**Be ready for these follow-ups:**

| Follow-up | Your answer |
|---|---|
| "Can you make the key cheaper?" | A 26-count tuple: O(k) per word, if the input is lowercase a to z. |
| "Why a tuple?" | Keys must be immutable; a list could change, so it isn't hashable. |
| "What if the input is Unicode?" | The sorted key still works. Or use a frozenset of (character, count) pairs. |
| "What's the space for first-unique?" | O(distinct characters): O(1) for 26 letters, not O(n). |
| "Why scan the string in pass 2?" | 'First' is about order, and the string holds the order. |

**Test out loud:** the empty list, one word, all words identical, no two words anagrams, and a near miss like \`aab\` versus \`abb\`.

The pattern interviewers love: you name the slow way, explain the **one idea** that removes it (the canonical key), and state **both** costs precisely. 💪`,words:[],quiz:{q:"The interviewer asks: 'What's the space complexity of counting letters in a lowercase string of length n?' Best answer?",options:['"O(n), because the string has n characters."','"O(1): the counts hold at most 26 distinct keys, however long the string."','"O(n log n)."'],answer:1,why:"Space depends on distinct keys, not total characters. With only 26 possible letters, the map can't grow past 26 entries."}},{emoji:"🏁",title:"Recap: counting and grouping",body:`Here's what you can now do:

- 🧰 **\`Counter\`** builds a frequency map in one pass; **\`defaultdict(list)\`** removes all the *"if key not in the dictionary"* code.
- ✌️ **Two-pass shape:** count in O(n), then scan the **original input** (first unique) or the **counts** (majority, top k).
- 📦 Space is **O(distinct keys)**: O(1) for a fixed alphabet like a to z, up to O(n) for things like user IDs. Say which.
- 🏷️ A **canonical key** is identical for everything that belongs together and different otherwise. Grouping becomes **one dictionary insert per item**.
- 🔤 Anagram keys: **\`tuple(sorted(w))\`** at O(k log k), or a **26-count tuple** at O(k) for lowercase a to z. Say which you chose and why.
- ⚡ Grouping is **O(n × k log k)** or **O(n × k)**, instead of **O(n² × k)** for comparing every pair.
- 🔒 Keys must be **immutable**: tuple instead of list, frozenset instead of set.
- 🧪 Test every key on a pair that should match and a pair that shouldn't.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Why does a canonical key let you group anagrams in one pass?",options:["Because each word only needs its own key computed and one dictionary insert, with no comparisons between words","Because sorting the whole list puts anagrams next to each other","Because dictionaries compare every pair automatically"],answer:0,why:"All anagrams share the key, so they land in the same tray automatically. No word is ever compared with another, which is what removes the n × n pairs."}}],glossary:[{term:"hash map",meaning:"A structure that stores key-value pairs and finds a key by calculating where it lives, so lookups are O(1) on average. Python's dictionary is one."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:'Items kept in order, written with square brackets like ["eat", "tea"]. Lists can be changed.'},{term:"string",meaning:'A piece of text in quotes, such as "banana".'},{term:"character",meaning:"A single letter, digit or symbol in a string."},{term:"element",meaning:"One item in a list."},{term:"index",meaning:"An item's position number, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"len",meaning:"A Python tool that gives how many items or characters something has."},{term:"n",meaning:"Usually how many items there are: words in a list or characters in a string."},{term:"k",meaning:"In this lesson, the length of one word."},{term:"dictionary",meaning:`Python's hash map, written with curly brackets like {"apple": 5}.`},{term:"key",meaning:"What you look something up by in a dictionary, like a word or a tray label."},{term:"value",meaning:"What's stored with a key, like a count or a list of items."},{term:"in",meaning:"The Python word that asks 'is this here?'. On a dictionary it's O(1) on average."},{term:"True",meaning:"Python's word for 'yes' or 'true'."},{term:"Big-O",meaning:"A label for how work or memory grows as the input grows, written like O(1) or O(n)."},{term:"O(1)",meaning:"Work or memory that stays the same however big the input is."},{term:"O(n)",meaning:"Work or memory that grows in step with the number of items."},{term:"on average",meaning:"Typically, over many operations: rare unlucky cases can cost more."},{term:"frequency map",meaning:"A dictionary from each item to how many times it appears. Also called a count map."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for ch in word: that runs its indented lines once per item."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"not in",meaning:"Python's way of asking 'is this missing?'."},{term:"+=",meaning:"Shorthand for 'add to what's there': counts[ch] += 1 adds one."},{term:"standard library",meaning:"The big toolbox of extra features that comes with Python, switched on with import."},{term:"import",meaning:"The Python word that switches on tools from a module, as in from collections import Counter."},{term:"module",meaning:"A toolbox of extra Python code, such as collections."},{term:"Counter",meaning:"A Python tool that builds a frequency map in one line. Missing keys read as 0."},{term:"error",meaning:"A message the computer gives when it can't carry out an instruction. The program stops unless the error is handled."},{term:"method",meaning:"A tool attached to a value and used with a dot, like counts.most_common(2)."},{term:"most_common",meaning:"A Counter method that returns the k biggest counts, largest first. It has to rank the counts, so it isn't free."},{term:"defaultdict",meaning:"A dictionary that creates a default value the first time a missing key is used. defaultdict(list) creates an empty list."},{term:"append",meaning:"A list method that adds an item to the end."},{term:"two-pass",meaning:"Going through the data twice: first to build a summary such as counts, then to use it."},{term:"majority element",meaning:"The value that appears more than half the time in a list, if there is one."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def majority(nums):"},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"items",meaning:"A dictionary method that gives each key together with its value."},{term:"//",meaning:"Python's whole-number division: divide and drop the remainder, so 5 // 2 is 2."},{term:"None",meaning:"Python's word for 'nothing' or 'no value'."},{term:"enumerate",meaning:"A Python tool that gives a loop each index together with its item, in order."},{term:"distinct",meaning:'Different from each other. "banana" has 3 distinct letters: b, a, n.'},{term:"d",meaning:"In this lesson, the number of distinct keys."},{term:"space complexity",meaning:"The Big-O of how much extra memory a solution needs as the input grows."},{term:"ASCII",meaning:"A small, old set of 128 characters including the English letters. Lowercase a to z are 26 codes in a row."},{term:"Unicode",meaning:"The modern character set covering every alphabet, accents and emoji. Python strings use it."},{term:"disk",meaning:"The computer's large, slower, permanent storage, which keeps files even when the power is off."},{term:"database",meaning:"A system that stores data on disk and answers questions about it."},{term:"anagram",meaning:"A word made by rearranging another word's letters exactly, like eat, tea and ate."},{term:"O(n² × k)",meaning:"Work that grows like n × n × k: for example, comparing every pair of n words of length k."},{term:"canonical key",meaning:"A value computed from an item that is identical for everything that belongs together and different for everything else."},{term:"sorted()",meaning:`A Python tool that returns the items in order as a new list: sorted("tea") gives ['a', 'e', 't'].`},{term:"tuple",meaning:"An unchangeable group of values in round brackets, like ('a', 'e', 't'). It can be a dictionary key."},{term:"values",meaning:"A dictionary method that gives all the stored values, without their keys."},{term:"sorting",meaning:"Putting items in order. Sorting k items takes about k × log k steps."},{term:"O(k log k)",meaning:"The cost of sorting k items: k multiplied by log k."},{term:"log k",meaning:"How many times you can halve k before reaching 1: about 3 for 8, about 10 for 1,000."},{term:"ord",meaning:`A Python tool that gives a character's number code: ord("a") is 97.`},{term:"O(k)",meaning:"Work that grows in step with the word length k."},{term:"O(n × k)",meaning:"Work that grows like the number of words times the word length: one step per letter of every word."},{term:"hashable",meaning:"Usable as a dictionary key, because it can never change. In Python, immutable values are hashable."},{term:"immutable",meaning:"Can never be changed after it's made: numbers, strings, tuples and frozensets."},{term:"frozenset",meaning:"An unchangeable version of a set, so it can be a dictionary key."},{term:"set",meaning:"Python's collection of unique items, written like {1, 2}. Sets can be changed."},{term:"mutable",meaning:"Can be changed after it's made: lists, sets and dictionaries."},{term:"TypeError",meaning:"The kind of error Python gives when a value is the wrong type for a job, such as a list used as a key."},{term:"try",meaning:"The Python word that starts lines to attempt, paired with except."},{term:"except",meaning:"The Python word that names an error to catch, and the lines to run if it happens instead of stopping."},{term:"modulo",meaning:"The remainder after division, written % in Python: 27 % 26 is 1, and -1 % 26 is 25."}]};export{e as default};
