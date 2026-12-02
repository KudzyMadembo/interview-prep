const e={id:"ds-hash",unitId:"hashing",order:1,title:"Hash maps and sets",summary:"A hash map stores each key in a slot computed from the key itself, so it can find the key again without searching, giving O(1) lookups on average. This lesson builds a tiny hash table by hand to show how hashing, buckets and collisions work and why a bad hash makes lookups O(n). It then uses a map to turn the O(n^2) Two Sum brute force into a single O(n) pass, and explains when to use a set instead of a map and why lists cannot be keys.",keyPoints:["A hash function turns a key into a number; taking it modulo the number of buckets gives the bucket index, so lookup jumps straight to one bucket instead of scanning everything.","Different keys can land in the same bucket (a collision); tables handle this by chaining (a small list per bucket) or probing (try the next slot).","With a good hash and a low load factor (items per bucket), each bucket holds a constant number of items, so insert, lookup and delete are O(1) on average.","If many keys land in one bucket (bad hash or deliberately chosen keys), lookups scan a long chain and degrade to O(n). Interviewers accept average O(1) but expect you to know why.","Two Sum: for each number check whether target minus it is already in the map, then store it. One pass, O(n) time, paid for with O(n) extra memory.","Use a set when you only need 'have I seen this?'; use a map when each key needs a value such as a count or an index.","Keys must be hashable, meaning immutable, so their hash cannot change while stored. Lists are mutable and cannot be keys; convert to a tuple."],body:"",resources:[{title:"NeetCode: Two Sum (the canonical hash map problem)",url:"https://neetcode.io/problems/two-integer-sum",type:"practice",free:!0},{title:"Tech Interview Handbook: Hash table cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/hash-table/",type:"article",free:!0},{title:"VisuAlgo: Hash table visualisation",url:"https://visualgo.net/en/hashtable",type:"tool",free:!0}],video:{youtubeId:"KyUTuwz_b7Q",title:"Hash Tables and Hash Functions",channel:"Computer Science Lessons"},check:[{q:"Explain how a hash table achieves O(1) average lookup and under what conditions it degrades to O(n).",rubric:["A hash function maps the key to a bucket index so lookup jumps straight to the slot instead of scanning","Collisions are handled by chaining or probing, and with a good hash and load factor each bucket holds a constant number of items","If many keys hash to the same bucket, such as with a bad hash function or adversarial keys, lookups scan a long chain and become O(n)","Interviewers accept average O(1) but expect you to know why the worst case exists"]},{q:"Walk through how a hash map turns the brute-force Two Sum from O(n^2) into O(n), and state the trade-off you pay.",rubric:["Brute force checks every pair, O(n^2)","Scan once; for each number check whether target minus number is already in the map, then insert the current number","Each lookup and insert is average O(1), so the whole pass is O(n)","The cost is O(n) extra memory for the map"]},{q:"When would you choose a set over a map, and why can a Python list not be used as a key in either?",rubric:["Use a set when you only need to know whether something has been seen, with no associated value","Use a map when each key needs a value such as a count or an index","Keys must be hashable, meaning immutable, so the hash cannot change while the key is stored","Lists are mutable so they are not hashable; convert to a tuple instead"]}],bites:[{emoji:"🧥",title:"The cloakroom with tickets",body:`Picture a cloakroom at a concert. A thousand coats on a thousand numbered hooks. You hand over your coat; the attendant gives you **ticket 417** and hangs it on **hook 417**. At the end of the night, you hand back the ticket and they walk **straight** to hook 417. No searching. 🎟️

Now imagine a cloakroom **with no tickets**: coats hung wherever there was room. To find yours, the attendant checks coats one by one. With a thousand coats, that's a long wait, for every single guest. 😩

A **hash map** is the cloakroom with tickets, with one clever twist: **the ticket is calculated from the thing you're storing.** Give it the name \`"alice"\` and it works out a hook number from the letters of "alice". Later, when you ask for "alice", it does the same calculation, gets the same hook, and looks only there.

That one trick is the most common speed-up in programming job **interviews**. Lots of problems that are slow when you search through a list (*"have I seen this before?"*, *"what was paired with this?"*) become instant with a hash map.

**By the end of this lesson you'll be able to:**
- explain how a hash map finds things instantly on average, and when that breaks down,
- build a tiny one by hand and watch two items crash into the same hook,
- solve a classic interview puzzle, Two Sum, in a single pass and say what it costs,
- choose between a hash map and its simpler sibling, the hash set,
- and explain why some things (like Python lists) can't be used as tickets.

Every word gets explained as it appears. Let's go! 🚀`,words:["hash map","interview"],quiz:{q:"What makes the ticket cloakroom fast?",options:["The attendant runs faster","The ticket tells them exactly which hook to go to, so there's no searching","There are fewer coats"],answer:1,why:"The ticket turns 'find my coat' into 'go to hook 417'. A hash map does the same by calculating the hook from the item itself."}},{emoji:"📋",title:"Keys, values and lists",explain:{what:"A list stores elements in order by index. A key is what you look something up by; a value is what's stored with it.",how:'`names[2]` reads by position; `"zara" in names` asks whether a value is present. A hash map instead stores key → value pairs and finds a value from its key.',why:"Hash maps are all about looking things up by key. You need these words to see what problem they solve and how."},body:`First, some basics. **Code** is a set of instructions for a computer, and we'll write ours in **Python**, a language that reads almost like English.

A **list** keeps items in order, written in square brackets:

\`\`\`python
names = ["alice", "bob", "zara"]
print(names[2])          # shows: zara
print("zara" in names)   # shows: True
\`\`\`

Each item is an **element**. Its position number is its **index**, counting from **0**, so \`names[2]\` is the third element. \`print\` shows something on screen, and anything after \`#\` is a **comment**: a note for humans the computer ignores. **\`in\`** asks *"is this somewhere in there?"*, and **\`True\`** is Python's "yes" (**\`False\`** is "no"). Text in quotes, like \`"zara"\`, is called a **string**.

We'll use **n** for *how many elements* there are.

Two words that matter all lesson:

- A **key** is what you look something up by: a username, a word, a ticket number.
- A **value** is what's stored with it: their score, the word's meaning, your coat.

| Key | Value |
|---|---|
| "alice" | 90 |
| "bob" | 75 |
| "zara" | 88 |

A hash map stores **key → value** pairs, and its whole job is to answer *"what's the value for this key?"* (or *"is this key here at all?"*) without searching. 🔑`,words:["code","Python","list","element","index","print","comment","in","True","False","string","n","key","value"],quiz:{q:"In a table of usernames and scores, which is the key?",options:["The score","The username you look up by","The position in the list"],answer:1,why:"You look up by username, so it's the key; the score is the value stored with it. The position is a list index, a different idea."}},{emoji:"🐢",title:"The problem: searching a list is slow",explain:{what:"Checking 'is x in this list?' compares against each element in turn, which is O(n). Inside a loop over n items it becomes O(n²).",how:"Count the comparisons: up to n per check, and n checks, gives n × n. Big-O labels this growth: O(1) flat, O(n) in step, O(n²) like n × n.",why:"This is the exact slowness hash maps remove. At a million items, n × n is a trillion comparisons, about a quarter of an hour of computing."},body:`You keep a list of usernames and need to check whether \`"zara"\` is taken. \`"zara" in names\` compares against **each name in turn**: is it "alice"? no. "bob"? no...

With n names, that's up to n comparisons. To describe that, programmers use **Big-O** (said "big oh"): a label for *how the work grows as n grows*.

- **O(1)**: the work stays the **same**, however big n gets.
- **O(n)**: the work grows **in step** with n. \`in\` on a list is O(n).
- **O(n²)**: the work grows like **n × n**. Double n, four times the work.

Once is fine. But many problems ask *"is it there?"* **inside a loop**. A **loop** is code that repeats; a **for loop** (\`for x in items:\`) repeats its indented lines once for each item:

\`\`\`python
def count_taken(requests, names):
    taken = 0
    for r in requests:        # n times...
        if r in names:        # ...each one scans up to n names
            taken += 1
    return taken
\`\`\`

(A **function** is a named, reusable recipe; \`def\` starts one and \`return\` hands back the answer. \`if\` runs a line only when its condition is true, and \`+=\` adds to what's there.)

n requests × up to n comparisons each = **n × n: O(n²)**.

| n | comparisons (n × n) | at a billion per second |
|---|---|---|
| 1,000 | 1 million | instant |
| 1 million | 10¹² (a trillion) | about a quarter of an hour 😬 |

We want a way to answer *"is it there?"* **without looking at everything**. Like the ticket cloakroom. 🎟️`,words:["Big-O","O(1)","O(n)","O(n²)","loop","for loop","function","if","+="],quiz:{q:"You check 10,000 requests against a list of 10,000 names using `in`. Roughly how many comparisons, worst case?",options:["20,000","10,000","100 million"],answer:2,why:"Each check scans up to 10,000 names, and there are 10,000 checks: 10,000 × 10,000 = 100 million. That's the O(n²) trap."}},{emoji:"🔢",title:"The hash function: turning keys into numbers",explain:{what:"A hash function turns a key into a whole number, called its hash. The same key must always produce the same hash.",how:"Python's built-in `hash(key)` does it: whole numbers hash to themselves, strings to big scrambled numbers. A good hash is consistent, fast, and spreads similar keys far apart.",why:"The hash is the 'ticket' that lets the structure go straight to the right place. If it weren't consistent, lookups would search the wrong spot; if it didn't spread keys out, too many would share a spot."},body:`The heart of a hash map is a **hash function**: a recipe that turns a key into a whole number, called its **hash**.

One rule is non-negotiable: **the same key must always give the same hash.** If "alice" gave 417 today and 902 tomorrow, you'd never find her coat again.

Python has one built in, called \`hash\`:

\`\`\`python
print(hash(42))     # shows: 42   (small whole numbers hash to themselves)
print(hash("alice") == hash("alice"))   # shows: True
\`\`\`

For whole numbers, Python's hash is simply the number itself. For strings, the number is big and scrambled-looking, like −3,742,915,188,621,047,512. And here's a twist: Python deliberately **changes** its string hashes each time a program starts (we'll see why later). But within one run, "alice" always hashes to the same number, which is all the rule needs.

What makes a hash function **good**?

| Property | Why it matters |
|---|---|
| **Consistent**: same key, same hash | otherwise you look in the wrong place |
| **Fast**: a handful of steps for a short key | otherwise the "instant" lookup isn't instant |
| **Spreads keys out**: similar keys get very different hashes | otherwise many keys pile onto the same hook |

Think of it as a machine that reads the key and stamps out a ticket number. 🎫 Next: how a huge number like −3,742,915,188,621,047,512 becomes a hook number between 0 and 7.`,words:["hash function","hash"],quiz:{q:"Why must a hash function always give the same number for the same key?",options:["So the map can recompute it later and look in the same place","So the numbers stay small","So keys are stored in alphabetical order"],answer:0,why:"Lookup works by recomputing the hash and going to that spot. If the hash changed, the map would look in the wrong place and lose the item."}},{emoji:"🪣",title:"Buckets and the remainder trick",explain:{what:"A hash map keeps an array of buckets. The bucket for a key is its hash modulo the number of buckets: the remainder after dividing.",how:"To store or look up: compute the hash, take it % the bucket count to get an index from 0 to buckets − 1, then go only to that bucket.",why:"Computing a hash and checking one short bucket takes the same few steps whether the table holds ten keys or ten million. That's where O(1) lookup comes from."},body:`Inside, a hash map keeps an **array**: a row of slots side by side in the computer's memory, like a row of numbered hooks. Each slot is called a **bucket**. At any moment the table has a fixed number of buckets, say 8.

The hash might be a huge number, but we only have buckets 0 to 7. So we squeeze it down with **modulo**: the remainder after division, written **\`%\`** in Python.

\`\`\`python
print(13 % 8)    # shows: 5   (13 = 1 × 8 + 5)
print(312 % 8)   # shows: 0   (312 = 39 × 8 + 0)
print(338 % 8)   # shows: 2   (338 = 42 × 8 + 2)
\`\`\`

Any whole number \`% 8\` lands between 0 and 7: a valid bucket index. 🎯

**To store a key:**
1. Compute \`h = hash(key)\`.
2. Compute the bucket index \`i = h % number_of_buckets\`.
3. Put the key and its value in bucket \`i\`.

**To look a key up:** repeat steps 1 and 2, and look **only** in bucket \`i\`.

\`\`\`text
"owl" --hash--> 338 --% 8--> 2 --> go straight to bucket 2

buckets:  [0] [1] [2] [3] [4] [5] [6] [7]
                   ^ only this one is checked
\`\`\`

Count the work: computing the hash of a short key is a handful of steps. Checking one bucket holding one or two entries is a handful more. **That doesn't depend on n at all.** Ten keys or ten million: same handful of steps. That's **O(1)**. 🚀

Compare \`in\` on a list: up to n comparisons, every time.`,words:["array","bucket","modulo","%"],quiz:{q:"A table has 8 buckets. A key's hash is 21. Which bucket does it go in?",options:["5","21","2"],answer:0,why:"21 ÷ 8 is 2 remainder 5, so 21 % 8 = 5. 2 is the number of whole 8s, not the remainder."}},{emoji:"🔍",title:"Worked example: a toy table with 8 buckets",explain:{what:"A hand-built hash table: the toy hash adds up character codes, and % 8 picks one of 8 buckets.",how:"Compute each key's sum of codes, take % 8, and add the key to that bucket's list. To look up, recompute the bucket and compare only against the entries in it.",why:"Doing it by hand shows that a lookup touches one bucket instead of every key, and it reveals collisions: different keys landing in the same bucket."},body:`Real hash functions are complicated, so let's use a deliberately simple one we can do by hand: **add up the character codes**, then take \`% 8\`.

A **character** is one letter, digit or symbol. Every character has a number code; Python's **\`ord\`** tool gives it: \`ord("c")\` is 99, \`ord("a")\` is 97, \`ord("t")\` is 116.

| Key | Character codes | Sum | Sum % 8 = bucket |
|---|---|---|---|
| cat | 99 + 97 + 116 | 312 | 0 |
| dog | 100 + 111 + 103 | 314 | 2 |
| emu | 101 + 109 + 117 | 327 | 7 |
| act | 97 + 99 + 116 | 312 | 0 |
| owl | 111 + 119 + 108 | 338 | 2 |

Insert them in that order. Each bucket holds a small list of entries:

\`\`\`text
after cat:  0:[cat]       1:[] 2:[]          3:[] 4:[] 5:[] 6:[] 7:[]
after dog:  0:[cat]       1:[] 2:[dog]       3:[] 4:[] 5:[] 6:[] 7:[]
after emu:  0:[cat]       1:[] 2:[dog]       3:[] 4:[] 5:[] 6:[] 7:[emu]
after act:  0:[cat, act]  1:[] 2:[dog]       3:[] 4:[] 5:[] 6:[] 7:[emu]
after owl:  0:[cat, act]  1:[] 2:[dog, owl]  3:[] 4:[] 5:[] 6:[] 7:[emu]
\`\`\`

**Look up "owl":** 338 % 8 = 2. Go to bucket 2. Compare with \`dog\`: no. Compare with \`owl\`: yes! **Two comparisons, not five.** ✅

**Look up "bee":** 98 + 101 + 101 = 300, and 300 % 8 = 4. Bucket 4 is empty, so "bee" isn't here, after **zero** comparisons. 🤯

Notice that we never looked at buckets we didn't need. With a thousand keys spread over a thousand buckets, we'd still check just one bucket.

But did you spot something odd? **cat** and **act** ended up in the same bucket. So did dog and owl. That's next. 💥`,words:["character","ord"],quiz:{q:'Using the toy hash, which bucket does "bat" go in? (b = 98, a = 97, t = 116)',options:["Bucket 7, alongside emu","Bucket 0, alongside cat","Bucket 3"],answer:0,why:"98 + 97 + 116 = 311, and 311 % 8 = 7 (311 = 38 × 8 + 7). So bat shares bucket 7 with emu."}},{emoji:"💥",title:"Collisions: when two keys share a bucket",explain:{what:"A collision is when two different keys land in the same bucket. Tables handle it by chaining (a short list per bucket) or probing (trying another bucket).",how:"With chaining, a collision adds to that bucket's list and lookups walk the list. With probing, a taken bucket sends the key to the next free one, and lookups keep checking until they find it or hit an empty bucket.",why:"Collisions are unavoidable, so every hash table needs a plan. The plan only stays fast if collisions are rare, which is what a good hash function and enough buckets ensure."},body:`When two **different** keys land in the **same** bucket, that's a **collision**. In our toy table, \`cat\` and \`act\` collided in bucket 0.

Why? They're **anagrams**: the same letters in a different order. Adding up letters ignores order, so every anagram gets the same sum. That's a weakness of our toy hash. **Real hash functions mix the characters and their positions**, so even very similar keys scatter far apart.

But collisions can never be avoided entirely: there are endless possible keys and only so many buckets. So every hash table needs a plan. There are two common ones:

**1. Chaining:** each bucket holds a small list (a "chain") of entries. A collision just adds to the chain. That's what our toy table did.

\`\`\`text
bucket 0: [cat] -> [act]
\`\`\`

To look up "act", go to bucket 0 and walk the short chain.

**2. Probing** (also called **open addressing**): each bucket holds at most one entry. If a key's bucket is taken, try **another** bucket, for example the next one, until a free one turns up.

\`\`\`text
cat wants 0: free, store it        [cat][   ][dog]...
act wants 0: taken! try 1: free    [cat][act][dog]...
\`\`\`

To look up "act", start at 0 and keep checking the next bucket until you find it (or hit an empty one, meaning it's not there). Python's dictionary uses a cleverer form of probing.

| | Chaining | Probing |
|---|---|---|
| Bucket holds | a short list | one entry |
| On collision | add to the list | try another bucket |
| Lookup | walk one short list | check a few buckets |

Either way, as long as collisions are **rare**, each lookup checks only a handful of entries. 🎯`,words:["collision","anagram","chaining","probing"],quiz:{q:"Using probing (try the next bucket), `cat` is in bucket 0. `act` also hashes to 0. Where does `act` go if bucket 1 is free?",options:["It replaces cat in bucket 0","Bucket 1","It isn't stored"],answer:1,why:"With probing, a taken bucket sends the key on to the next one; bucket 1 is free, so act goes there. Replacing cat would lose data."}},{emoji:"🐍",title:"The toy hash map in code",explain:{what:"A working toy hash map in about 20 lines: 8 buckets, the letter-sum hash, and put/get functions using chaining.",how:"`index` computes the bucket. `put` walks that bucket's chain to update an existing key or append a new [key, value] pair. `get` walks only that bucket's chain to find the key, or returns None.",why:"Seeing the code shows there's no magic: every operation computes one bucket and only looks there, which is why it doesn't slow down as the table grows (as long as chains stay short)."},body:'Here\'s our toy table as Python code, using chaining:\n\n```python\nbuckets = [[] for _ in range(8)]\n\ndef index(key):\n    return sum(ord(c) for c in key) % len(buckets)\n\ndef put(key, value):\n    bucket = buckets[index(key)]\n    for pair in bucket:\n        if pair[0] == key:\n            pair[1] = value          # key exists: update\n            return\n    bucket.append([key, value])      # new key: add to the chain\n\ndef get(key):\n    for k, v in buckets[index(key)]:\n        if k == key:\n            return v\n    return None\n\nfor word in ["cat", "dog", "emu", "act", "owl"]:\n    put(word, len(word))\nprint(buckets[0])                    # [[\'cat\', 3], [\'act\', 3]]\nprint(get("owl"), get("bee"))        # 3 None\n```\n\nLine by line:\n- Line 1 makes 8 empty buckets, each an empty list. `[[] for _ in range(8)]` is a **list comprehension**: a one-line recipe meaning *"an empty list, 8 times"*. the tool `range()` counts, so `range(8)` gives 0 to 7, and `_` means "I don\'t need the counter".\n- `index` is the toy hash: **`sum`** adds up the character codes, `% len(buckets)` squeezes it to 0 to 7. (**`len`** gives how many items a list has.)\n- `put` finds the right bucket and walks its short chain. Each entry is a `[key, value]` pair, so `pair[0]` is the key and `pair[1]` the value. If the key is already there (`==` asks "equal?"), update its value. Otherwise **`.append`** adds a new pair to the end of the chain. Tools used with a dot like this are called **methods**.\n- `get` recomputes the same bucket and walks **only** that chain. `for k, v in ...` unpacks each pair into the key `k` and value `v`. If nothing matches, it returns **`None`**: Python\'s word for "nothing".\n- The last lines store each word with its length as the value, then look some up.\n\n**Every operation touches one bucket, never the whole table.** That\'s the whole trick, in about 20 lines. 🎉',words:["list comprehension","range()","_","sum","len","method","None"],quiz:{q:'After the code runs, what does `put("cat", 99)` do?',options:["Adds a second 'cat' entry to bucket 0","Updates cat's value to 99 in bucket 0","Puts cat in a new bucket"],answer:1,why:"put walks bucket 0's chain, finds a pair whose key is 'cat', and updates its value. Keys are unique: a map never stores the same key twice."}},{emoji:"📊",title:"Load factor: keeping the chains short",explain:{what:"The load factor is items stored ÷ number of buckets: roughly how many entries share each bucket.",how:"When it gets too high (about two-thirds full for Python's dictionary), the table resizes to more buckets and re-inserts everything. Growing by a multiple keeps resizes rare.",why:"A good hash plus a low load factor means each bucket holds a constant handful of entries, so insert, lookup and delete are O(1) on average."},body:`The speed depends on one thing: **how many entries share a bucket**. One or two per bucket? Instant. Hundreds? Slow.

The **load factor** measures this:

> **load factor = items stored ÷ number of buckets**

| Items | Buckets | Load factor | Typical entries per bucket |
|---|---|---|---|
| 4 | 8 | 0.5 | about half |
| 8 | 8 | 1 | about one |
| 80 | 8 | 10 | about ten 😬 |

If the table never grew, the load factor would keep climbing as you added items, and chains would get longer and longer. So when the load factor gets too high, the table **resizes**: it reserves more buckets (typically about double) and **re-inserts every entry** into the bigger table, each in its new bucket.

\`\`\`text
before: 8 buckets, 6 items  (load factor 0.75: too full!)
after:  16 buckets, 6 items (load factor 0.375)
\`\`\`

Python's dictionary grows when it's about **two-thirds full**.

Isn't re-inserting everything slow? That one resize is O(n). But because the table grows by a **multiple** each time, resizes get rarer as it grows. Spread across all the inserts, the resize cost works out to O(1) per insert over time.

So with a **good hash** (keys spread evenly) and a **low load factor** (resizing keeps it low), each bucket holds a small, constant number of entries, about the load factor. That makes insert, lookup and delete all **O(1) on average**.

**Average case** means the cost on typical inputs, as opposed to the **worst case**: the cost on the unluckiest possible inputs. Which raises the question: what does the unluckiest input look like? 😈`,words:["load factor","resize","average case","worst case"],quiz:{q:"A table has 16 buckets and 4 items. What's its load factor?",options:["4","0.25","16"],answer:1,why:"4 items ÷ 16 buckets = 0.25: on average a quarter of an entry per bucket, so lookups are very fast."}},{emoji:"😈",title:"When hashing degrades to O(n)",explain:{what:"Hash map lookups degrade from O(1) to O(n) when many keys collide into the same bucket.",how:"A poor hash (like summing letters, which collides all anagrams) or adversarial keys chosen to collide make one chain hold up to n entries, and every lookup scans it. Python randomises string hashes to stop attackers predicting buckets.",why:"Interviewers accept 'O(1) average' but expect you to know where the worst case comes from. Explaining collisions shows you understand the mechanism, not just the slogan."},body:`What if **many keys land in the same bucket**? That bucket's chain gets long, and every lookup walks it.

In the extreme, **all n keys collide**. The table is effectively one long list, and every lookup scans it:

\`\`\`text
bucket 0: [k1] -> [k2] -> [k3] -> ... -> [k1000000]
bucket 1: (empty)
...
\`\`\`

That's **O(n)** per lookup: no better than a plain list. 💀

How can that happen?

1. **A poor hash function.** Our letter-sum hash sends every anagram to the same bucket. Store a dictionary of English words and all the anagrams pile up together.
2. **Adversarial keys**: keys chosen *on purpose* to collide, by someone trying to cause harm. If an attacker knows exactly how a website hashes text, they can send thousands of keys that all land in one bucket, making every lookup slow and grinding the website to a halt. This is a real kind of attack.

Python defends against the second one by **randomising string hashes** each time a program starts. An attacker can't predict which bucket a key lands in, so can't aim for one.

| Situation | Entries per bucket | Lookup cost |
|---|---|---|
| good hash, low load factor | a handful | O(1) average |
| poor hash or adversarial keys | up to n | O(n) worst case |

**In interviews**, everyone quotes hash map operations as **O(1)**, meaning the average case, and interviewers accept it. What they want to know is that you understand **why** it's only average, and what causes the O(n) worst case. 🧠`,words:["adversarial keys"],quiz:{q:"Why does Python randomise string hashes each time a program starts?",options:["To make dictionaries sorted","So attackers can't predict buckets and send keys that all collide","To save memory"],answer:1,why:"If an attacker could predict the buckets, they could pick keys that all collide, making lookups O(n). Randomising the hash takes away that knowledge."}},{emoji:"🎯",title:"Two Sum: the brute force",explain:{what:"The brute force solution to Two Sum: check every pair of elements to see if they add up to the target.",how:"Two nested loops pick each pair (i, j) with j after i. That's (n − 1) + (n − 2) + ... + 1 = n × (n − 1) ÷ 2 pairs, which is O(n²).",why:"It's the honest starting point in an interview, and its O(n²) cost at a million items (about 500 billion pairs) is what motivates the hash map version."},body:`Now a famous interview puzzle. **Two Sum:** given a list \`nums\` and a number \`target\`, return the indexes of two different elements that add up to \`target\`. Assume exactly one answer exists.

Example: \`nums = [3, 8, 4, 6]\`, \`target = 10\`. The answer is \`[2, 3]\`, because 4 + 6 = 10.

The most direct, try-everything solution is called **brute force**: try **every pair**.

\`\`\`python
def two_sum_brute(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []
\`\`\`

A loop inside a loop is called a **nested loop**. For each index \`i\`, the inner loop checks every **later** index \`j\` (\`range(i + 1, len(nums))\` counts from i + 1 up to the end). If the pair adds up to target, return their indexes; \`[]\` (an empty list) means "none found".

Count the pairs tried for n = 4 in the worst case:

| i | j values | pairs |
|---|---|---|
| 0 | 1, 2, 3 | 3 |
| 1 | 2, 3 | 2 |
| 2 | 3 | 1 |
| 3 | none | 0 |

3 + 2 + 1 = 6. In general (n − 1) + (n − 2) + ... + 1 = **n × (n − 1) ÷ 2** pairs: **O(n²)**.

| n | pairs, about n × n ÷ 2 |
|---|---|
| 1,000 | about 500,000: fine ✅ |
| 1 million | about 500 billion: far too slow ❌ |
| 1 billion | never 💀 |

Correct, but hopeless at scale. Can a hash map help? 🤔`,words:["nested loop","brute force"],quiz:{q:"For nums = [1, 5, 9, 2, 7], how many pairs does the brute force check in the worst case?",options:["10","25","5"],answer:0,why:"4 + 3 + 2 + 1 = 10, which matches 5 × 4 ÷ 2. 25 would be pairing every element with every element, including itself and each pair twice."}},{emoji:"💡",title:"Two Sum: turn the question around",explain:{what:"The one-pass Two Sum: for each number x, look up its partner target − x in a dictionary of numbers already seen, then store x.",how:"Walk the list once with enumerate. Compute need = target − x. If need is a key in the dictionary, return its stored index and the current one; otherwise store x → i.",why:"Turning 'search for a partner' into 'look up a known partner' replaces the inner loop with an O(1) lookup. Checking before storing stops a number pairing with itself."},body:"Here's the insight. When you're standing at number `x`, you don't need to **search** for a partner. You know **exactly** what the partner must be:\n\n> **partner = target − x**\n\nAt 4 with target 10, the partner must be 6. So the only question is: *\"Have I already seen a 6, and at which index?\"* That's a lookup by key, which is exactly what a hash map does. 🔑\n\nIn Python, a hash map is called a **dictionary**, written with curly brackets. `index_of = {}` is an empty one. `index_of[x] = i` stores value `i` under key `x`. `index_of[need]` reads the value for key `need`. And `need in index_of` asks *\"is this key present?\"* in O(1) on average.\n\n```python\ndef two_sum(nums, target):\n    index_of = {}                       # number -> index where we saw it\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in index_of:\n            return [index_of[need], i]\n        index_of[x] = i\n    return []\n\nprint(two_sum([3, 8, 4, 6], 10))   # [2, 3]\nprint(two_sum([5, 5], 10))         # [0, 1]\n```\n\nLine by line:\n- `index_of` remembers each number seen so far and its index.\n- **`enumerate(nums)`** hands the loop each index together with its element: `i` is the index, `x` the number.\n- `need` is the partner `x` would need.\n- If the partner is already in the dictionary, we're done: return the partner's stored index and the current index.\n- Otherwise, store `x` so that a **later** number can find it.\n\n**Check before you store!** That order stops a number pairing with itself. In `[5, 5]` with target 10: the first 5 looks for a 5, finds nothing yet, and is stored. The second 5 looks for a 5 and finds the first one at index 0. Answer `[0, 1]`. ✅ If we stored first, a lone 5 would find *itself*. 🙃",words:["dictionary","enumerate"],quiz:{q:"In `two_sum`, why do we check for the partner BEFORE storing x?",options:["It's faster that way","So a number can't pair with itself, like a single 5 with target 10","Because dictionaries must be read before written"],answer:1,why:"If x were stored first, a number equal to half the target would find itself as its own partner. Checking first guarantees the partner came from an earlier index."}},{emoji:"🔍",title:"Worked example: tracing Two Sum",explain:{what:"Step-by-step traces of the one-pass Two Sum on two inputs, showing the dictionary growing.",how:"At each index, compute need, ask the dictionary whether need has been seen, and either return the pair or store the current number with its index.",why:"Tracing shows the map answering 'have I seen the partner?' with one lookup per element, which is why the pass is O(n) instead of O(n²)."},body:`Let's trace \`two_sum([3, 8, 4, 6], 10)\` step by step.

| i | x | need = 10 − x | need in map? | map after |
|---|---|---|---|---|
| 0 | 3 | 7 | no | {3: 0} |
| 1 | 8 | 2 | no | {3: 0, 8: 1} |
| 2 | 4 | 6 | no | {3: 0, 8: 1, 4: 2} |
| 3 | 6 | 4 | **yes, at index 2** | return [2, 3] 🎉 |

Read the "map after" column as *"number: index where I saw it"*. At step 3, we need a 4, and the map says *"I saw a 4 at index 2"*. Done.

Notice what didn't happen: we never compared 6 against 3, or 8, or 4 one by one. We asked the map one question and it answered instantly.

Now one with the answer further apart: \`two_sum([2, 7, 11, 15], 9)\`.

| i | x | need = 9 − x | need in map? | map after |
|---|---|---|---|---|
| 0 | 2 | 7 | no | {2: 0} |
| 1 | 7 | 2 | **yes, at index 0** | return [0, 1] 🎉 |

Found at the second element. The brute force would also find this quickly, but in the worst case (answer at the very end), the brute force checks about n × n ÷ 2 pairs while the map version still does just **one lookup per element**.

| | Pairs or lookups for n = 1 million (worst case) |
|---|---|
| brute force | about 500 billion pairs |
| hash map | about 1 million lookups |

That's a **500,000-fold** difference. 🤯`,words:[],quiz:{q:"Trace `two_sum([1, 4, 5, 3], 8)`. What does it return?",options:["[1, 3]","[0, 2]","[2, 3]"],answer:2,why:"i=0: need 7, no; store 1. i=1: need 4, no; store 4. i=2: need 3, no; store 5. i=3: x=3, need 5, found at index 2: return [2, 3]."}},{emoji:"⚖️",title:"The cost, and the trade-off",explain:{what:"Two Sum with a hash map costs O(n) time but O(n) extra memory: a trade-off of memory for speed.",how:"One pass of O(1)-average lookups and inserts gives O(n) time. The dictionary can hold up to n − 1 numbers, so O(n) memory. At a billion entries that's around 100 gigabytes.",why:"Saying both halves ('O(n) memory to go from O(n²) to O(n)') shows you saw the cost. Knowing when the memory won't fit, and the alternatives, shows real-world judgement."},body:`**Time.** One pass over n numbers. Each step does one lookup and at most one insert, each O(1) on average. So: **O(n) time**.

**Memory.** The dictionary can hold up to n − 1 numbers before the answer turns up (if the pair is at the very end). So: **O(n) extra memory**. (The computer's **memory** is its fast working storage, where it keeps data while a program runs.)

| | Brute force | Hash map |
|---|---|---|
| Time | O(n²) | O(n) average |
| Extra memory | O(1): two counters | O(n): the dictionary |

That's a **trade-off**: giving up some of one thing to gain another. Here, memory for speed. Always say it out loud, both halves:

> **"I spent O(n) memory to bring time from O(n²) to O(n)."**

If you only say *"it's O(n) now"*, the interviewer can't tell whether you noticed the memory cost.

**And at huge scale?** Memory is measured in **bytes** (one byte is a tiny storage box, roughly one letter of text); a **gigabyte** is about a billion bytes. A Python dictionary entry, with its key and value, takes on the order of a hundred bytes. So:

> a billion entries × about 100 bytes ≈ **100 gigabytes**

Most machines don't have that much memory. At that scale, the time is fine but the memory isn't, so you'd switch approach:

- **Sort** the numbers, then use **two pointers**: one marker at each end, moving inwards (too small a sum? move the left one right; too big? move the right one left). about n × log n steps for the sort, and little extra memory if you may sort in place.
- Or split the data into **chunks** that each fit in memory.

Naming the trade-off, and when it breaks, is what turns a good answer into a great one. 🎤`,words:["memory","trade-off","byte","gigabyte","two pointers","chunk"],quiz:{q:"Which sentence best states the hash map Two Sum trade-off?",options:[`"It's O(n)."`,'"I spent O(n) extra memory to bring time from O(n²) to O(n)."','"Hash maps are free."'],answer:1,why:"It names what was spent (memory) and what was gained (time), compared with the brute force. 'It's O(n)' hides the memory cost."}},{emoji:"🤔",title:"Set or map?",explain:{what:"A hash set (Python set) stores only keys; a hash map (dictionary) stores keys with values. Both use the same hashing.",how:"Use a set when the only question is 'have I seen this?'. Use a map when each key needs a value attached, such as a count, an index or a group.",why:"Picking the simpler structure makes code clearer and lighter. Storing True for every key in a dictionary is a sign you wanted a set."},body:`A **hash set** uses exactly the same machinery (**hashing**: computing each key's bucket from its hash), but stores **only keys**, no values. In Python it's called a **set**:

\`\`\`python
seen = set()
seen.add("alice")
print("alice" in seen)   # True
print("bob" in seen)     # False
\`\`\`

\`set()\` makes an empty set, **\`.add\`** puts a key in, and \`in\` checks for it in O(1) on average.

So which do you use? Ask: **does each key need something attached?**

**Set: you only care whether something has been seen.**
- *"Does this list contain a duplicate?"* (a **duplicate** is a repeated value)
- *"Which users visited both pages?"*
- *"Have I already visited this square of the maze?"*

**Map (dictionary): each key needs a value.**
- **Counting**: *"how many times did each word appear?"*: key = word, value = count.
- **Remembering positions**: Two Sum: key = number, value = index.
- **Grouping**: key = category, value = list of items.

\`\`\`python
def has_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

print(has_duplicate([1, 2, 3, 1]))   # True
\`\`\`

A set is right here: we only need *"seen or not?"*. O(n) time on average, O(n) extra space.

| Question | Structure |
|---|---|
| "Have I seen x?" | set |
| "How many x?" | map: x → count |
| "Where was x?" | map: x → index |

**Smell test:** if you find yourself storing \`True\` as **every** value in a dictionary, you wanted a set. If you need an index or a count, a set isn't enough. 👃`,words:["hash set","hashing","set","add","duplicate"],quiz:{q:"You need 'how many times does each colour appear?'. Set or map?",options:["A set, since colours are unique","A map from colour to count","Neither; use a list"],answer:1,why:"Each colour needs a number attached (its count), so a map. A set could only tell you which colours appeared, not how often."}},{emoji:"🔒",title:"Why a list can't be a key",explain:{what:"Keys must be hashable: their hash can never change. In Python, the built-in hashable types are the immutable ones (numbers, strings, tuples).",how:"A key is filed in the bucket its hash picks at insert time. If the key changed later, its hash would change and lookups would search the wrong bucket, losing the entry.",why:"It explains a common error (lists as keys) from first principles: mutable things like lists could change after being stored, so Python refuses them."},body:`Remember: a key goes in the bucket chosen by its hash **at the moment it was inserted**. Now imagine the key could change afterwards. 😬

\`\`\`text
store [1, 2]:  hash -> bucket 5. Entry placed in bucket 5.
change the list to [1, 2, 3]
look up [1, 2, 3]:  hash -> bucket 2. Look in bucket 2... nothing there!
\`\`\`

The entry is still sitting in bucket 5, but nobody will ever look there again. It's **lost inside the table**. Like changing the number on your cloakroom ticket after handing over your coat. 🧥❓

So Python only allows keys whose hash can **never change**. Such keys are called **hashable**.

Two words decide which things qualify:

- **Immutable**: can **never** be changed after it's made. Numbers, strings and tuples (coming next) are immutable.
- **Mutable**: **can** be changed after it's made. Lists, dictionaries and sets are mutable: you can append, add, remove.

Python's built-in hashable types are the **immutable** ones. If it can't change, its hash can't change, so it's safe as a key.

| Type | Example | Changeable? | Can be a key? |
|---|---|---|---|
| number | \`42\` | no | ✅ |
| string | \`"alice"\` | no | ✅ |
| tuple | \`(1, 2)\` | no | ✅ |
| list | \`[1, 2]\` | yes | ❌ |
| dictionary | \`{"a": 1}\` | yes | ❌ |
| set | \`{1, 2}\` | yes | ❌ |

The same rule applies to items stored in a **set**: they must be hashable too, because a set puts them in buckets the same way. 🪣`,words:["hashable","immutable","mutable"],quiz:{q:"Why can't a Python list be a dictionary key?",options:["Lists are too long","Lists are mutable, so their hash could change after storing and the entry would be lost","Lists can't be hashed because they contain numbers"],answer:1,why:"A key must keep the same hash forever so lookups find the same bucket. Lists can change, so Python marks them unhashable. Length and contents aren't the issue."}},{emoji:"🧪",title:"Tuples to the rescue",explain:{what:"A tuple is an unchangeable group of values like (1, 2). Converting a list to a tuple gives a hashable key with the same contents.",how:"Using a list as a key raises TypeError: unhashable type: 'list'. `tuple(the_list)` makes an equal, immutable version that works. For sets, frozenset does the same job.",why:"Many real problems have list-like keys (coordinates, pairs). Knowing the tuple fix, and why it works, turns a confusing error into a one-line change."},body:`So what do you do when your key naturally *is* a list, like a pair of coordinates \`[1, 2]\`? Convert it to a **tuple**: a fixed group of values in round brackets, like \`(1, 2)\`. Tuples look like lists but are **immutable**, so they're hashable.

\`\`\`python
d = {}
d[(1, 2)] = "tuple key works"
try:
    d[[1, 2]] = "list key"
except TypeError as e:
    print(e)                     # unhashable type: 'list'
print(d[(1, 2)])                 # tuple key works
print(d[tuple([1, 2])])          # tuple key works
\`\`\`

Line by line:
- A tuple \`(1, 2)\` is immutable, so it works as a key.
- Using the list \`[1, 2]\` as a key causes an **error** (the computer's way of saying "I can't do that"), of the kind called a **\`TypeError\`**, with the message *"unhashable type: 'list'"*.
- **\`try:\`** means *"attempt these lines"*, and **\`except TypeError as e:\`** means *"if that kind of error happens, don't stop the program; run these lines instead"*. Here we just print the message.
- **\`tuple(...)\`** converts a list into a tuple with the same contents. \`tuple([1, 2])\` equals \`(1, 2)\`, so it finds the same entry.

**Worked example:** count how often each point appears in \`[[1, 2], [3, 4], [1, 2]]\`.

\`\`\`python
points = [[1, 2], [3, 4], [1, 2]]
counts = {}
for p in points:
    key = tuple(p)
    counts[key] = counts.get(key, 0) + 1
print(counts)   # {(1, 2): 2, (3, 4): 1}
\`\`\`

**\`.get(key, 0)\`** reads the count for \`key\`, or 0 if it isn't there yet. Then we store one more.

| p | key | counts after |
|---|---|---|
| [1, 2] | (1, 2) | {(1, 2): 1} |
| [3, 4] | (3, 4) | {(1, 2): 1, (3, 4): 1} |
| [1, 2] | (1, 2) | {(1, 2): 2, (3, 4): 1} |

For a set you'd like to use as a key, the same trick uses a **frozenset**: an unchangeable version of a set. 🧊`,words:["tuple","error","TypeError","try","except","get","frozenset"],quiz:{q:"You want to count how often each list `[x, y]` appears. What's the fix for the TypeError?",options:["Use `str(p)` and hope","Use `tuple(p)` as the key","Sort the list first"],answer:1,why:"A tuple has the same contents but can't change, so it's hashable. Sorting doesn't change the fact that a list is mutable."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Saying O(1) "always".** It's the average case. *Fix:* *"O(1) on average; O(n) worst case if keys collide heavily."*

2. **Storing before checking in Two Sum.** Then a number can pair with itself (5 with target 10). *Fix:* look up \`target - x\` first, then store \`x\`.

3. **Using a list for membership inside a loop.** \`x in some_list\` is O(n). *Fix:* a set.

4. **Using a list as a key.** \`TypeError: unhashable type: 'list'\`. *Fix:* \`tuple(the_list)\`.

5. **Forgetting the memory.** A map of n items is O(n) space. *Fix:* always say the trade-off.

6. **Expecting order.** A hash map's buckets have no meaningful order. (Python's dictionary remembers the order you **inserted** things, but not **sorted** order.) *Fix:* if you need sorted keys, sort them, or use an ordered structure.

Spot the trap:

\`\`\`python
def two_sum_buggy(nums, target):
    index_of = {}
    for i, x in enumerate(nums):
        index_of[x] = i                  # stored first...
        if target - x in index_of:       # ...then checked
            return [index_of[target - x], i]
    return []

print(two_sum_buggy([5, 1, 9], 10))   # [0, 0]  <- the same element twice!
\`\`\`

The 5 is stored, then finds *itself* as its own partner. The right answer is \`[1, 2]\` (1 + 9). Swap the two steps and it works. 🔁`,words:[],quiz:{q:"A friend says 'hash map lookup is always O(1)'. What's the precise correction?",options:["It's O(log n)","It's O(1) on average; heavy collisions (a bad hash or adversarial keys) can make it O(n)","It's always O(n)"],answer:1,why:"Average O(1) is what everyone quotes, but the worst case, with many keys in one bucket, scans a long chain: O(n)."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Hash maps turn up in a huge share of coding questions, usually as the **improvement** after a brute force. Here's the script:

1. **State the brute force and its cost:** *"Checking every pair is O(n²)."*
2. **Name the insight:** *"For each number I know exactly which partner I need, so I can look it up instead of searching."*
3. **State the result and trade-off:** *"One pass with a hash map: O(n) time on average, O(n) extra memory."*

**Follow-ups to expect:**

| Question | Your answer in one breath |
|---|---|
| "How does a hash map get O(1)?" | The hash picks one bucket; a good hash and resizing keep buckets short. |
| "What's the worst case?" | All keys collide into one bucket: O(n). |
| "Why can't you use a list as a key?" | It's mutable, so its hash could change and the entry would be lost; use a tuple. |
| "Set or map here?" | Set if I only need 'seen or not'; map if I need a count or index. |
| "What if the data doesn't fit in memory?" | Sort and use two pointers, or split into chunks. |

A tip: when you're stuck on a problem, ask yourself *"is there something I keep searching for that I could look up instead?"* That question unlocks a remarkable number of interview problems. 🗝️

Interviewers aren't impressed by "use a hash map" alone. They're impressed when you explain **why** it's fast, **when** it isn't, and **what** it costs. 💪`,words:[],quiz:{q:"The interviewer asks: 'What's the worst case for your hash map solution?' Best answer?",options:[`"There isn't one."`,'"If many keys collide into one bucket, lookups scan a long chain and become O(n), making the whole pass O(n²) in theory."','"O(log n)."'],answer:1,why:"It names the mechanism (collisions into one bucket) and the consequence. Claiming there's no worst case is exactly what the question is probing."}},{emoji:"🏁",title:"Recap: hashing in your pocket",body:`Here's what you now know:

- 🔢 A **hash function** turns a key into a number; **modulo** the bucket count gives the **bucket**, so lookup goes **straight there**.
- 💥 **Collisions** (two keys, one bucket) are handled by **chaining** (a short list per bucket) or **probing** (try another bucket).
- 📊 A **good hash** and a low **load factor** keep buckets short, so insert, lookup and delete are **O(1) on average**.
- 😈 **Heavy collisions** (a bad hash, or adversarial keys) make buckets long and operations **O(n)**. Quote average case, and know why.
- 🎯 **Two Sum:** check whether \`target − x\` is already in the map, **then** store \`x\`. **O(n) time, O(n) extra memory**, instead of O(n²) time.
- 🤔 **Set** for "seen or not"; **map** when each key needs a value, like a count or an index.
- 🔒 Keys must be **hashable** (immutable) so their hash never changes. **Lists can't be keys**: convert to a **tuple**.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which is the correct pairing?",options:["Set: key → count. Map: seen or not","Set: seen or not. Map: key → value such as a count or index","Both store values"],answer:1,why:"A set stores only keys, answering 'seen or not?'. A map attaches a value to each key. The first option has them backwards."}}],glossary:[{term:"hash map",meaning:"A structure that stores key-value pairs in buckets chosen by calculating a number from each key, so it can find keys without searching."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:'Items kept in order, written with square brackets like ["alice", "bob"].'},{term:"element",meaning:"One item stored in a list."},{term:"index",meaning:"An element's position number in a list, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"in",meaning:"The Python word that asks 'is this in there?'. On a list it checks items one by one; on a set or dictionary it's O(1) on average."},{term:"True",meaning:"Python's word for 'yes' or 'true'."},{term:"False",meaning:"Python's word for 'no' or 'not true'."},{term:"string",meaning:'A piece of text in quotes, such as "alice".'},{term:"n",meaning:"How many items there are."},{term:"key",meaning:"What you look something up by, such as a username."},{term:"value",meaning:"What's stored with a key, such as that user's score."},{term:"Big-O",meaning:"A label for how work grows as the number of items grows, written like O(1) or O(n)."},{term:"O(1)",meaning:"Work that stays the same however many items there are."},{term:"O(n)",meaning:"Work that grows in step with the number of items."},{term:"O(n²)",meaning:"Work that grows like n times n: doubling the items quadruples the work."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for x in items: that runs its indented lines once per item."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer. def starts one; return hands back the answer."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"+=",meaning:"Shorthand for 'add to what's there': taken += 1 adds one."},{term:"hash function",meaning:"A recipe that turns a key into a whole number. The same key must always give the same number."},{term:"hash",meaning:"The whole number a hash function produces for a key. Python's built-in hash(key) gives it."},{term:"array",meaning:"A row of slots side by side in memory, so any slot can be reached instantly by its number."},{term:"bucket",meaning:"One slot in a hash table's array. A key's bucket is its hash modulo the number of buckets."},{term:"modulo",meaning:"The remainder after division. 13 modulo 8 is 5."},{term:"%",meaning:"Python's modulo sign: 13 % 8 is 5."},{term:"character",meaning:"One letter, digit or symbol in a string."},{term:"ord",meaning:`A Python tool that gives a character's number code: ord("a") is 97.`},{term:"collision",meaning:"Two different keys landing in the same bucket."},{term:"anagram",meaning:"A word made of the same letters as another in a different order, like cat and act."},{term:"chaining",meaning:"Handling collisions by keeping a short list of entries in each bucket."},{term:"probing",meaning:"Handling collisions by trying another bucket, such as the next one, until a free one is found. Also called open addressing."},{term:"list comprehension",meaning:"A one-line recipe for building a list, like [[] for _ in range(8)]."},{term:"range()",meaning:"A Python tool that counts: range(8) gives 0 to 7; range(a, b) gives a up to b − 1."},{term:"_",meaning:"A variable name meaning 'I don't need this value'."},{term:"sum",meaning:"A Python tool that adds up a collection of numbers."},{term:"len",meaning:"A Python tool that gives how many items something has."},{term:"method",meaning:"A tool attached to a value and used with a dot, like bucket.append(x) or seen.add(x)."},{term:"None",meaning:"Python's word for 'nothing' or 'no value'."},{term:"load factor",meaning:"Items stored divided by number of buckets: roughly how many entries share each bucket."},{term:"resize",meaning:"Give a hash table more buckets and re-insert every entry, done when the load factor gets too high."},{term:"average case",meaning:"The cost on typical inputs."},{term:"worst case",meaning:"The cost on the unluckiest possible inputs."},{term:"adversarial keys",meaning:"Keys chosen on purpose, by someone trying to cause harm, so that they all collide and slow a hash table down."},{term:"nested loop",meaning:"A loop written inside another loop. Their step counts multiply."},{term:"brute force",meaning:"The straightforward solution that tries every possibility. Correct, often slow."},{term:"dictionary",meaning:"Python's hash map, written with curly brackets like {3: 0, 8: 1}."},{term:"enumerate",meaning:"A Python tool that gives a loop each index together with its element."},{term:"memory",meaning:"The computer's fast working storage, where it keeps data while a program runs."},{term:"trade-off",meaning:"Giving up some of one thing to gain another, here extra memory for speed."},{term:"byte",meaning:"One tiny storage box in memory, roughly enough for one letter of text."},{term:"gigabyte",meaning:"About a billion bytes."},{term:"two pointers",meaning:"A technique with two position markers, often one at each end of a sorted list, moving towards each other."},{term:"chunk",meaning:"A piece of a large dataset small enough to fit in memory."},{term:"hash set",meaning:"Like a hash map but storing only keys, no values. Python's set."},{term:"hashing",meaning:"Computing which bucket a key belongs in from its hash, so it can be found without searching."},{term:"set",meaning:"Python's hash set: a collection of unique keys with O(1) average membership checks."},{term:"add",meaning:"The set method that puts a key into a set: seen.add(x)."},{term:"duplicate",meaning:"A value that appears more than once."},{term:"hashable",meaning:"Usable as a key, because its hash can never change. In Python, immutable built-in types are hashable."},{term:"immutable",meaning:"Can never be changed after it's made, like numbers, strings and tuples."},{term:"mutable",meaning:"Can be changed after it's made, like lists, dictionaries and sets."},{term:"tuple",meaning:"A fixed group of values in round brackets, like (1, 2). Immutable, so it can be a key."},{term:"error",meaning:"A message the computer gives when it can't carry out an instruction. The program stops unless the error is handled."},{term:"TypeError",meaning:"The kind of error Python gives when a value is the wrong type for the job, such as a list used as a key."},{term:"try",meaning:"The Python word that starts lines to attempt, paired with except to handle an error if one happens."},{term:"except",meaning:"The Python word that names an error to catch and the lines to run if it happens, instead of stopping the program."},{term:"get",meaning:"The dictionary method that reads a key's value, or a default if the key isn't there: counts.get(key, 0)."},{term:"frozenset",meaning:"An unchangeable version of a set, so it can be used as a key."}]};export{e as default};
