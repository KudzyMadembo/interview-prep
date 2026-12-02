const e={id:"ds-arrays",unitId:"arrays-strings",order:1,title:"Arrays and strings",summary:"An array keeps its items side by side in one block of memory, which makes reading any position instant but makes inserting in the middle slow because everything after it has to shift. This lesson explains why, step by step, and applies the same reasoning to strings, where building text with += in a loop can quietly become quadratic. It finishes with what sorting buys you: one up-front cost that turns every later search from a full scan into binary search.",keyPoints:["An array stores its elements in one contiguous block, so the address of index i is base + i * element_size: one calculation, O(1), no matter how long the array is.","Inserting or deleting at index i must shift every element after i by one slot; at the front that is n moves, so O(n).","Appending at the end needs no shifting, which is why list.append is cheap (amortised O(1)).","Python strings are immutable, so result += piece can copy the whole string built so far; over n pieces that is about n * n / 2 character copies, O(n^2).",'Collect pieces in a list and call "".join(pieces) once: it measures the total length, allocates once and copies each character once, O(total output length).',"Searching an unsorted array is a linear scan, O(n), every time.","Sorting once costs O(n log n) and then each search is binary search at O(log n); it also enables two-pointer techniques. It pays off only when there are many searches."],body:"",resources:[{title:"NeetCode roadmap: Arrays & Hashing",url:"https://neetcode.io/roadmap",type:"practice",free:!0,note:"Start here. Videos plus problems in the order to learn them."},{title:"Tech Interview Handbook: Array cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/array/",type:"article",free:!0},{title:"Problem Solving with Algorithms and Data Structures using Python",url:"https://runestone.academy/ns/books/published/pythonds3/index.html",type:"book",free:!0,note:"Free interactive textbook. Good if Python is your main language."}],video:{youtubeId:"B2KusJcbVIg",title:"Array Data Structure Tutorial - Array Time Complexity",channel:"Tech With Tim"},check:[{q:"Why is reading the element at index i of an array O(1) while inserting a new element at index i is O(n)? Explain what the computer actually has to do in each case.",rubric:["Elements sit in one contiguous block, so the address of index i is base plus i times the element size, a single arithmetic step","Inserting in the middle has to shift every element after position i one slot to the right to make room","In the worst case (inserting at the front) that is n moves, hence O(n)","Appending at the end avoids the shift, which is why append is cheap"]},{q:"A colleague builds a string by writing result += piece inside a loop over n pieces. Explain why this can be quadratic and what you would do instead.",rubric:["Strings are immutable, so each += may allocate a new string and copy the whole prefix built so far","Copying prefixes of length 1, 2, ..., n sums to roughly n squared over 2 characters, so O(n^2) in the worst case","Collect the pieces in a list and call join once, which computes the total length and copies each character once","The join approach is O(total output length)"]},{q:"You are given an unsorted array and asked to find a value, then told the array will be queried thousands of times. How does sorting change your options, and what does it cost?",rubric:["On unsorted data each search is a linear scan, O(n), and there is no way around it with a single pass","Sorting once costs O(n log n) but then every query can use binary search in O(log n)","Sorted data also enables two-pointer techniques that would otherwise need nested loops","The trade-off only pays off when there are many queries relative to the one-time sort"]}],bites:[{emoji:"🏫",title:"Welcome to the locker corridor",body:`Picture a long school corridor with a row of lockers. They are all the same width, they all touch, and each one has a number painted on it: 0, 1, 2, 3 and so on.

If a teacher says *"fetch whatever is in locker 37"*, you don't open lockers 0 to 36 first. You just walk straight to 37. Easy.

Now imagine the head teacher says: *"A new student needs locker 3. Everyone from locker 3 onwards, move your stuff one locker to the right."* Suddenly one small request means dozens of people emptying and refilling lockers. Chaos. 😩

That corridor is how a computer stores a **list** of things. Computer people call it an **array**, and it's the single most important idea in this whole course: almost everything else gets explained by comparing it to an array.

**In this lesson you'll find out:**
- why a computer can jump to *any* item in a list instantly,
- why squeezing something into the middle is slow,
- why gluing words together the obvious way can be painfully slow (and the one-line fix),
- and a clever guessing-game trick for finding things fast.

No **computer science** (the study of how computers store and handle information) needed. Every word gets explained the first time it shows up. Let's go! 🚀`,quiz:{q:"In the locker story, which job is slow?",options:["Opening locker 37","Making room for a new student at locker 3","Reading the number on a locker"],answer:1,why:"Going to one locker is quick because you can walk straight there. Making room at locker 3 means *everyone after it* has to move, and that's lots of work."},words:["array","list","computer science"]},{emoji:"🧠",title:"What is computer memory, really?",body:`Before arrays make sense, we need to know where a computer keeps things.

A computer's **memory** is like an incredibly long street of tiny storage boxes. Billions of them. Each box holds a very small amount of information, called a **byte** (enough for roughly one letter of text).

Every box has a number, like a house number on a street. That number is called its **address**. The first box is address 0, the next is address 1, and so on into the billions.

Here's the magic part ✨: the computer can go to **any** address instantly. It doesn't walk down the street checking each house. It's more like a lift with a button for every floor: press 5,000,000 and you're there, just as fast as pressing 3.

\`\`\`text
address:  0     1     2     3     4     5   ...  5,000,000
         [  ]  [  ]  [  ]  [  ]  [  ]  [  ] ...  [  ]
          ↑ the computer can jump to ANY of these in one step
\`\`\`

Keep that lift in your head. It's the secret behind why arrays are so fast at some things.`,quiz:{q:"To reach the memory box at address 5,000,000, the computer...",options:["Checks every box from 0 up to 5,000,000","Jumps straight there in one step","Has to start from the end and work backwards"],answer:1,why:"Memory works like a lift with a button for every floor. Knowing the address is enough to go straight there."},words:["memory","byte","address"],explain:{what:"The place a computer keeps information while it works: billions of tiny numbered boxes called bytes.",how:"Each box has a number called its address. To read or write a box, the computer goes straight to that address, without passing the boxes before it.",why:"Because jumping to any address takes one step, anything that can *work out* an address with a quick sum becomes instant. That's the secret behind fast arrays."}},{emoji:"📦",title:"So... what's an array?",body:`An **array** is a list of things stored in memory boxes that sit **right next to each other**, with no gaps, and where every item takes up the same amount of space. Just like the lockers: same width, all touching.

A few words you'll hear constantly:

- **Element**: one item in the array (one locker's contents).
- **Index**: an item's position number (the number painted on the locker).
- **n**: shorthand for *"how many items there are"*. A list of 8 things has n = 8.

One quirk: computers start counting at **0**, not 1. So the first item is at index 0, the second at index 1, and the last at index n − 1.

Why 0? Think of the index as *"how many steps from the start"*. The first item is zero steps from the start, so it's index 0.

**Code** is a set of instructions written for a computer, in a **programming language**: a set of words and rules the computer understands. This course uses one called **Python**, which reads almost like English. In Python you write a list with square brackets, and you read an item by putting its index in square brackets too:

\`\`\`python
pets = ["cat", "dog", "fish"]
print(pets[0])   # shows: cat
print(pets[2])   # shows: fish
\`\`\`

Line 1 makes a list of three words and names it \`pets\`. Line 2 asks for the item at index 0 and displays it. Line 3 asks for index 2. \`print(...)\` means *"show this on the screen"*. Anything after a \`#\` is a **comment**: a note for humans that the computer ignores. Python's lists are built on arrays under the hood.`,quiz:{q:'In `pets = ["cat", "dog", "fish"]`, what is the index of `"fish"`?',options:["2","3","1"],answer:0,why:'Counting starts at 0: "cat" is 0, "dog" is 1, "fish" is 2. The last item in a list of 3 is always at index 3 − 1 = 2.'},words:["element","index","n","Python","programming language","code","print","comment"],explain:{what:"A list of items kept in neighbouring memory boxes: no gaps between them, and every item the same size.",how:"Items are numbered from 0 (their index). You ask for an item by its index, like `pets[2]`, and the computer fetches it.",why:"Almost every other way of storing data is described by comparing it to an array, so knowing what arrays are good and bad at is the foundation for everything else."}},{emoji:"⚡",title:"The instant-jump trick",body:`Here's why reading any item in an array is lightning fast.

The computer remembers just two facts about the array:
1. where it **starts** (the address of the first box), and
2. how much space **each item** takes.

To find item number *i*, it does one tiny sum:

> **address of item i = start + i × size of one item**

Let's try it. Say the array starts at address 1,000 and each item takes 8 boxes.

| Item index | Sum | Address |
|---|---|---|
| 0 | 1,000 + 0 × 8 | 1,000 |
| 1 | 1,000 + 1 × 8 | 1,008 |
| 3 | 1,000 + 3 × 8 | 1,024 |
| 500 | 1,000 + 500 × 8 | 5,000 |

One multiplication, one addition, then the lift goes straight to that address. 🛗

The best part: it's the **same amount of work** whether the list has 10 items or 10 billion. The computer never has to look at the other items. This only works *because* the items sit side by side with no gaps and all have the same size. If they were scattered around, the sum would be useless.`,quiz:{q:"An array starts at address 2,000 and each item takes 4 boxes. Where is the item at index 5?",options:["2,005","2,024","2,020"],answer:2,why:"start + index × size = 2,000 + 5 × 4 = 2,000 + 20 = **2,020**."},explain:{what:"The reason reading any item of an array, by its index, is instant.",how:"The computer knows where the array starts and how big each item is, so it calculates: **address = start + index × item size**. One multiplication, one addition, then it jumps straight there.",why:"The sum takes the same time for item 3 or item 3 billion, so reading by index never gets slower as the list grows. It only works *because* the items are packed side by side and all the same size."}},{emoji:"📈",title:"Meet Big-O: how work grows",body:`In a programming job **interview**, an engineer gives you problems and watches how you solve them. Interviewers love asking *"how fast is that?"* But "fast" depends on the computer, so programmers use a different question instead:

> **When the list gets bigger, how much more work does this take?**

The way to write the answer is called **Big-O** (said "big oh"). It's just a label for how the work grows as n, the number of items, grows. Two labels you need today:

- **O(1)**, said "O of one": the work **stays the same** no matter how big the list is. Like the lift: pressing floor 3 or floor 3,000 is one press.
- **O(n)**, said "O of n": the work **grows in step with the list**. Double the items, double the work. Like checking every single locker one by one.

See the difference at scale (pretend each step takes one millionth of a second):

| Items (n) | O(1) steps | O(n) steps |
|---|---|---|
| 1,000 | 1 | 1,000 (instant) |
| 1 million | 1 | 1 million (1 second) |
| 1 billion | 1 | 1 billion (about 17 minutes!) |

So reading array item *i* with the instant-jump sum is **O(1)**. 🎉`,quiz:{q:"A job is O(n). The list grows from 1,000 items to 2,000 items. What happens to the work?",options:["It roughly doubles","It stays the same","It becomes a million times bigger"],answer:0,why:"O(n) means the work grows in step with the number of items: twice the items, roughly twice the work."},words:["Big-O","O(1)","O(n)","interview"],explain:{what:"Big-O is a label for how the amount of work grows when the input (n items) grows.",how:"You count the steps a task needs for n items and keep only the overall shape: O(1) means the steps don't change with n; O(n) means the steps grow in step with n.",why:"Seconds depend on the computer, but growth doesn't. Big-O lets you compare ideas on paper and predict what happens with a billion items, and interviewers ask for it on almost every question."}},{emoji:"🚚",title:"The trouble with squeezing in",body:`Remember the new student who needs locker 3? Let's watch it happen in an array.

We have 5 items, and we want to put **X** at index 1. Because the items must stay side by side with no gaps, everything from index 1 onwards has to shuffle one place right first.

The computer moves them **starting from the end** (if it started at the front, it would overwrite items before moving them):

| Step | Array | What happened |
|---|---|---|
| start | A B C D E _ | empty space at the end |
| 1 | A B C D _ E | E moves right |
| 2 | A B C _ D E | D moves right |
| 3 | A B _ C D E | C moves right |
| 4 | A _ B C D E | B moves right |
| 5 | A X B C D E | X goes into the gap |

That took **4 moves** just to make room. Inserting at the very front would move **all n** items. A list of a million items? A million moves for one insert. 😬

So inserting in the middle (or front) of an array is **O(n)**. Programmers call putting an item into a position **inserting**. To **delete** an item (remove it) is the same story in reverse: everything after the gap shuffles left to close it.`,quiz:{q:"An array has 1,000 items. You insert a new item at index 0 (the very front). How many items have to move?",options:["1","500","1,000"],answer:2,why:"Every existing item has to shift one place right to make room at the front: all 1,000 of them. That's why inserting at the front is O(n)."},words:["insert","delete"],explain:{what:"What happens when you put a new item into the middle (or front) of an array.",how:"To keep the items packed with no gaps, every item after the chosen position moves one box to the right, starting from the end, and then the new item drops into the gap. Deleting does the same in reverse.",why:"The number of moves grows with the list: inserting at the front of n items moves all n. So it's O(n), and doing it often can make a program very slow."}},{emoji:"➕",title:"Why adding to the end is cheap",body:`Good news: adding a new item at the **end** of the list needs **no shuffling at all**. Nobody is behind the last item, so nothing has to move. In Python this is called **append**:

\`\`\`python
pets = ["cat", "dog"]
pets.append("fish")
print(pets)   # shows: ['cat', 'dog', 'fish']
\`\`\`

Line 2 says *"add fish to the end of pets"*.

There's one small catch. The array needs free boxes right after its last item. Python is clever: it quietly reserves some **spare lockers** at the end. When they run out, it books a bigger corridor somewhere else and moves *everything* over in one go. That one move is slow, but it happens rarely, and each time Python reserves *lots* more spare room.

Think of it like moving house: a big effort, but you only do it every few years, so spread over all those years it's tiny. Programmers call this **amortised O(1)**: *"on average, appending costs about the same tiny amount every time."*

**Lesson:** if you're building a list, add to the end, not the front.`,quiz:{q:"Why is `append` (adding to the end) cheap?",options:["Because nothing after the last item needs to move","Because Python sorts the list first","Because the list gets shorter"],answer:0,why:"There's nothing behind the last item, so no shuffling is needed. The occasional move to a bigger space is rare enough that, on average, appending is instant."},words:["append","amortised O(1)"],explain:{what:"Adding a new item to the end of a list (`append`).",how:"Nothing sits after the last item, so nothing has to move: the item goes into the next free box. Python keeps spare boxes reserved; when they run out it moves the whole list to a bigger space once, with lots more spare room.",why:"Because the big move is rare, the average cost per append stays tiny (amortised O(1)). That's why building a list by adding to the end is the fast, normal way to do it."}},{emoji:"🧊",title:"Strings: words frozen in ice",body:`A **string** is how a computer stores text: "hello", "Kudzai", "I love pizza". Under the hood it's just like an array: a row of letters (called **characters**) side by side, each with an index.

\`\`\`python
word = "pizza"
print(word[0])   # shows: p
\`\`\`

But Python strings have a special rule: they're **immutable**, which means *they can never be changed once created*. They're frozen in ice. 🧊

So what happens when you "change" one?

\`\`\`python
animal = "cat"
animal = animal + "s"
print(animal)    # shows: cats
\`\`\`

It *looks* like we added an "s" to "cat". What really happened: Python made a **brand-new string**, copied c, a, t into it, added s, and then pointed the name \`animal\` at the new one. The old "cat" is thrown away.

For one small word, that copying is nothing. But copying hides a nasty trap, coming up next... 🪤`,quiz:{q:'What does "immutable" mean for a Python string?',options:["It can be changed letter by letter",`Once made, it can't be changed; any "change" builds a new string`,"It can only hold numbers"],answer:1,why:"Immutable means frozen. Adding to a string actually builds a new string and copies the old letters into it."},words:["string","character","immutable"],explain:{what:`A string is text (like "cat"), stored as a row of characters. In Python, strings are *immutable*: they can never be changed after they're made.`,how:'Any "change", like `animal + "s"`, quietly builds a brand-new string, copies the old characters into it, adds the new part, and points the name at the new string.',why:"Copying is invisible but not free. Copying a few letters is nothing; copying a growing string again and again is how code gets slow without you noticing."}},{emoji:"🐌",title:"The += trap",body:`Say you have lots of small pieces of text and you glue them together in a **loop**. A loop is code that repeats the same instructions for every item in a list. The most common kind is a **for loop**: in Python, \`for piece in pieces:\` means *"for each piece, one at a time, do the indented lines below"*.

\`\`\`python
result = ""
for piece in pieces:
    result += piece
\`\`\`

Line 1 starts with empty text. Line 2 repeats for each piece. Line 3, \`result += piece\`, means *"result = result + piece"*.

Remember the frozen ice? Every \`+=\` makes a **new string** and copies **everything built so far**. Let's count the copying for 5 one-letter pieces:

| Round | result becomes | letters copied |
|---|---|---|
| 1 | a | 1 |
| 2 | ab | 2 |
| 3 | abc | 3 |
| 4 | abcd | 4 |
| 5 | abcde | 5 |
| | **total** | **15** |

That's 1 + 2 + 3 + 4 + 5. For n pieces the total is about **n × n ÷ 2**. With 100,000 pieces that's around **5 billion** letter copies. 🐌

Work that grows like n × n is called **O(n²)** ("O of n squared"): double the pieces and the work goes up **four** times. It's like rewriting your whole diary from page one every time you add a sentence.`,quiz:{q:"Using `+=` in a loop, you glue 10 one-letter pieces together. Roughly how many letters get copied in total?",options:["10","1,000","55"],answer:2,why:"1 + 2 + 3 + ... + 10 = 55. Each round copies everything built so far. That growing total (about n × n ÷ 2) is what makes it O(n²)."},words:["loop","for loop","+=","O(n²)"],explain:{what:"A slow way of building text: gluing pieces on with `+=` inside a loop.",how:"Each `+=` builds a new string and copies everything built so far. With n pieces, the copies are 1 + 2 + 3 + ... + n, which is about n × n ÷ 2.",why:"That's O(n²): double the pieces and the work goes up four times. With 100,000 pieces it's about 5 billion copies, enough to freeze a program."}},{emoji:"🧵",title:"The join fix",body:'The fix is beautifully simple: **collect the pieces in a list first, then glue them together once at the end.**\n\n```python\nparts = []\nfor piece in pieces:\n    parts.append(piece)\nresult = "".join(parts)\n```\n\nLine by line:\n1. `parts = []` makes an empty list.\n2. `for piece in pieces:` goes through each piece one at a time.\n3. `parts.append(piece)` adds the piece to the end of the list. Remember: adding to the end is cheap!\n4. `"".join(parts)` glues every piece in the list together into one string. The `""` in front means *"put nothing between the pieces"*. (`", ".join(parts)` would put a comma and space between them.)\n\nWhy is `join` so fast? It first **measures** the total length of all the pieces, makes **one** string of exactly that size, then copies each letter in **once**. No re-copying.\n\nSo the work grows only with the total length of the final text. That\'s **O(total length)**, instead of O(n²). For 100,000 pieces: about 100,000 copies instead of 5 billion. 🏎️',quiz:{q:'Why is `"".join(parts)` faster than `+=` in a loop?',options:["It makes one string of the right size and copies each letter once","It skips some of the letters","It uses a faster computer"],answer:0,why:"join measures the total length first, builds one string, and copies every letter exactly once. Nothing gets copied twice."},words:["join"],explain:{what:'The fast way to build text: collect the pieces in a list, then glue them together once with `"".join(pieces)`.',how:"Appending each piece to a list is cheap. Then join measures the total length, makes one string of exactly that size, and copies every character in once.",why:"Each character is copied exactly once, so the work is O(total length) instead of O(n²). 100,000 pieces take about 100,000 copies instead of 5 billion."}},{emoji:"🔎",title:"Finding things: the slow walk",body:`New challenge: *is the number 23 somewhere in this list?*

\`\`\`text
[38, 5, 91, 23, 12, 72, 2]
\`\`\`

The numbers are in no particular order. We say the list is **unsorted**. So the only honest way to answer is to check them **one by one** from the start:

- Is 38 the number 23? No.
- Is 5? No.
- Is 91? No.
- Is 23? **Yes!** Found it after 4 checks.

This is called a **linear search** (or a linear scan): walking along the line, checking each item.

If the number isn't there at all, you have to check **every** item before you can say "no". With n items that's up to n checks, so linear search is **O(n)**.

And here's the painful part: if you have to search the same unsorted list again tomorrow, you start the slow walk all over again. Every search, every time. 🚶`,quiz:{q:"Searching an unsorted list of 1 million numbers for a value that ISN'T there takes how many checks?",options:["About 20","About 1,000","1 million"],answer:2,why:"With no order to guide you, you can't rule anything out until you've looked. To be sure it's missing, you check all 1 million: O(n)."},words:["linear search","unsorted"],explain:{what:"Linear search: finding a value by checking items one by one from the start.",how:"Look at item 0, then item 1, then item 2... stop when you find it. If it isn't there, you only know that after checking every item.",why:"On an unsorted list there's no shortcut: nothing tells you where to look, so each search costs up to n checks (O(n)), and you pay that again every time you search."}},{emoji:"🎯",title:"The guessing-game trick",body:`Play a game with me. I'm thinking of a number from 1 to 100. You guess, and I say *"higher"* or *"lower"*.

The smart move: **always guess the middle.**

- Guess 50: *"lower"*. Now it's 1 to 49. Half the options gone!
- Guess 25: *"higher"*. Now 26 to 49.
- Guess 37: and so on...

Every guess **cuts the possibilities in half**. You'll always win in **7 guesses or fewer**, even though there are 100 numbers.

This trick is called **binary search** (*binary* means "two": each step splits things in two). On a list, it works like this: look at the middle item; if it's too big, throw away the right half; if it's too small, throw away the left half; repeat.

The catch ⚠️: it only works if the list is **sorted** (in order, smallest to biggest). Otherwise "too big, so look left" means nothing.

How many halvings? Count how many times you can halve n before you reach 1. Programmers call that **log n**, so binary search is **O(log n)**:

| Items | Linear search (worst) | Binary search (worst) |
|---|---|---|
| 100 | 100 | 7 |
| 1 million | 1 million | 20 |
| 1 billion | 1 billion | 30 |

30 checks to search a billion items. 🤯`,quiz:{q:"Binary search only works if the list is...",options:["Short","Sorted","Full of even numbers"],answer:1,why:"Throwing away half the list only makes sense if order tells you which half your value can't be in. That needs sorted data."},words:["binary search","sorted","log n","O(log n)"],explain:{what:"Binary search: finding a value in a **sorted** list by checking the middle and throwing away half each time.",how:"Look at the middle item. If it's too small, the value can only be in the right half; if too big, only in the left half. Repeat on the remaining half until you find it or nothing is left.",why:"Each step halves what's left, so a billion items need only about 30 checks (O(log n)). It only works on sorted data, because the order is what tells you which half to throw away."}},{emoji:"🧭",title:"Watch binary search find 23",body:`Let's find **23** in this **sorted** list, step by step. We keep two markers: **low** (the leftmost index still possible) and **high** (the rightmost). Each round we check the item in the **middle**: \`middle = (low + high) // 2\`. The \`//\` means *"divide and drop any remainder"*, so (0 + 9) // 2 = 4.

\`\`\`text
index:  0  1  2   3   4   5   6   7   8   9
value:  2  5  8  12  16  23  38  56  72  91
\`\`\`

| Round | low | high | middle | value there | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 9 | 4 | 16 | 16 < 23, so 23 must be to the right: low = 5 |
| 2 | 5 | 9 | 7 | 56 | 56 > 23, so 23 must be to the left: high = 6 |
| 3 | 5 | 6 | 5 | 23 | **Found it at index 5!** 🎉 |

Three checks instead of six. Here's the same thing as code:

\`\`\`python
def find(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        middle = (low + high) // 2
        if items[middle] == target:
            return middle
        if items[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1
\`\`\`

- \`def find(items, target):\` creates a reusable recipe (a **function**) called \`find\`.
- Line 2 sets low to the first index and high to the last (\`len(items)\` is the list's length).
- \`while low <= high:\` is a **while loop**: it keeps repeating as long as the condition is true, here as long as there's somewhere left to look.
- \`//\` divides and drops the remainder, so we always land on a whole-number index.
- If the middle item is the target, we hand back its index (\`return\`).
- If it's too small, everything up to \`middle\` is out, so \`low\` moves past it. If it's too big, \`high\` moves before it.
- If the markers cross, the target isn't there, so we return −1 to mean *"not found"*.`,quiz:{q:"In round 1, the middle value was 16 and we wanted 23. Why did we move `low` to 5?",options:["Because 16 is too small, so 23 can only be to its right","Because 16 is too big","Because we always move low by 5"],answer:0,why:"The list is sorted. 16 is smaller than 23, so 16 and everything to its left are too small. 23 can only be to the right of index 4."},words:["function","def","return","len","while loop","//"],explain:{what:"A step-by-step run of binary search, plus the Python code that does it.",how:"Two markers, low and high, mark the part of the list still possible. Each round: middle = (low + high) // 2, compare, then move low just past the middle or high just before it.",why:"Seeing every step once makes the code make sense, and tracing a small example like this out loud is exactly what interviewers want to see."}},{emoji:"⚖️",title:"Is sorting worth it?",body:`Binary search needs a sorted list. But **sorting** (putting a list in order) isn't free. A good way of sorting costs about **n × log n** steps, written **O(n log n)**. For a million items that's roughly 20 million steps.

So should you sort first? It depends on **how many searches** you'll do.

**Just one search?** Don't bother sorting. A single linear search (1 million checks) beats sorting (20 million steps) plus a binary search.

**Thousands of searches?** Sort once, then enjoy cheap searches forever. Say 1 million items and 10,000 searches:

| Plan | Work |
|---|---|
| Linear search every time | 10,000 × 1,000,000 = **10 billion** checks 😱 |
| Sort once, then binary search | 20 million + 10,000 × 20 = about **20.2 million** steps 😎 |

That's around 500 times less work.

**Bonus superpower:** sorted lists also unlock a trick called **two pointers**. Example: *"find a **pair** of numbers (two numbers) that add up to 50"*. Put one finger on the smallest number and one on the biggest. Too small a total? Move the left finger right. Too big? Move the right finger left. One sweep instead of checking every possible pair. You'll meet this trick properly in a later unit.

**Rule of thumb:** sorting is an investment. It pays off when you'll search many times.`,quiz:{q:"You must search a 1-million-item unsorted list exactly ONCE. Best plan?",options:["Sort it, then binary search","Just do one linear search","Search it twice to be sure"],answer:1,why:"Sorting costs about 20 million steps. One linear search costs at most 1 million. Sorting only pays off when you'll search many times."},words:["sorting","O(n log n)","two pointers","pair"],explain:{what:"Sorting means putting a list in order. It costs about n × log n steps (O(n log n)), once.",how:"Pay the sorting cost once, and every search after that can use binary search (log n steps) instead of a linear scan (n steps). Sorted lists also unlock the two-pointers trick.",why:"Sorting is an investment: for one search it's a waste, but for thousands of searches it can cut the work by hundreds of times. Knowing when to pay it is a classic interview judgement call."}},{emoji:"🪤",title:"Traps beginners fall into",body:"Watch out for these. Everyone falls in at least once:\n\n1. **Counting from 1.** The first item is `items[0]` and the last is `items[n - 1]`. Asking for `items[n]` stops the program with an **error** (the computer's way of saying *\"I can't do that\"*) called *\"index out of range\"*, because that locker doesn't exist.\n2. **Inserting at the front over and over.** Each insert at the front shifts everything: O(n) each time. Do it n times and you've got O(n²). Add to the end and flip the list once at the end, or use Python's `deque` (a special line that's cheap to add to at *both* ends).\n3. **`+=` on strings inside a loop.** Collect the pieces in a list and `join` once.\n4. **Binary search on an unsorted list.** It won't crash. It just quietly gives wrong answers. Make sure the list is sorted first.\n5. **Off-by-one mistakes** (being one position too far or too short) **in binary search.** Forgetting the `+ 1` in `low = middle + 1` or the `- 1` in `high = middle - 1` can make the loop run forever, checking the same middle again and again.\n6. **Thinking Python lists are magic.** They're arrays. Reading by index is instant; inserting in the middle is not.",quiz:{q:"A list has 5 items. Which of these crashes?",options:["`items[0]`","`items[4]`","`items[5]`"],answer:2,why:'With 5 items the indexes run 0 to 4. There\'s no locker 5, so `items[5]` raises an "index out of range" error.'},words:["error","index out of range","deque","off-by-one"]},{emoji:"🎤",title:"How this shows up in interviews",body:`Arrays and strings are the **most common interview topic of all**. Here's how to sound like you really get it.

**Say the cost out loud.** Whenever you use a list, mention what each action costs:
> *"Reading by index is O(1) because it's one address calculation. Inserting at the front would be O(n) because everything shifts, so I'll append instead."*

**Spot the string trap.** If your solution builds text in a loop, say:
> *"Strings are immutable, so I'll collect pieces in a list and join once. That keeps it linear instead of quadratic."*
(*Linear* = O(n). *Quadratic* = O(n²).)

**Ask about sorting.** Before searching, ask: *"Is the input sorted? Will we search it many times?"* If yes, mention binary search or two pointers.

**Follow-up questions to expect:**
- *"What if the list had a billion items?"* Use the scale tables from this lesson.
- *"Can you do it without extra memory?"* Means: change the list in place rather than building a new one.
- *"Why not sort first?"* Explain the one-search versus many-searches trade-off.

Interviewers don't just want working code. They want to hear that you *know why* it's fast or slow. 💪`,quiz:{q:"Which is the strongest thing to say in an interview?",options:['"Python lists are fast."',`"Reading by index is O(1) because it's one address sum; inserting at the front is O(n) because everything shifts."`,`"I'd just use a faster computer."`],answer:1,why:"It names the cost and explains *why*. That shows real understanding, which is exactly what interviewers are listening for."},words:["linear","quadratic","in place"]},{emoji:"🏁",title:"Recap: you made it!",body:`Look at everything you now understand:

- 🧠 **Memory** is a long street of numbered boxes, and the computer can jump to any address in one step.
- 📦 An **array** keeps items side by side, all the same size, counted from index 0.
- ⚡ Reading item *i* is one sum, **start + i × size**, so it's **O(1)** at any size.
- 🚚 **Inserting or deleting** in the middle shifts everything after it: **O(n)**. At the front, that's every item.
- ➕ **Appending** to the end shifts nothing: cheap (amortised O(1)).
- 🧊 Python **strings are immutable**. \`+=\` in a loop re-copies everything: about n × n ÷ 2 copies, **O(n²)**.
- 🧵 **Collect in a list, then \`"".join\`** once: each letter copied once, O(total length).
- 🔎 Searching an **unsorted** list is a **linear scan**, O(n), every single time.
- 🎯 **Binary search** halves the options each step: **O(log n)**, but only on **sorted** data.
- ⚖️ **Sorting** costs O(n log n) once. Worth it when you'll search **many** times. It also unlocks two pointers.

Next up: the **✅ Check** step. You'll explain three of these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,quiz:{q:"Last one! Which pairing is correct?",options:["Read by index: O(n). Insert at front: O(1)","Read by index: O(1). Insert at front: O(n)","Both are O(1)"],answer:1,why:"Reading uses the instant address sum, O(1). Inserting at the front shifts every item, O(n). That one sentence is the heart of this lesson."}}],glossary:[{term:"array",meaning:"A list of items stored in memory boxes that sit right next to each other, with no gaps, where every item takes the same amount of space. Like a row of numbered lockers."},{term:"list",meaning:'A collection of things kept in order: first, second, third. In Python you write one with square brackets, like ["cat", "dog"].'},{term:"computer science",meaning:"The study of how computers store information and solve problems step by step. Interviews for programming jobs test the basics of it."},{term:"memory",meaning:"Where a computer keeps information while it is working: a very long street of tiny numbered storage boxes."},{term:"byte",meaning:"One tiny storage box in memory, big enough for roughly one letter of text."},{term:"address",meaning:"The number of a box in memory, like a house number on a street. The computer can jump to any address in one step."},{term:"element",meaning:"One item stored in an array or list (the contents of one locker)."},{term:"index",meaning:"An item's position number in a list, counting from 0. The first item is index 0, the second is index 1."},{term:"n",meaning:'Shorthand for "how many items there are". A list of 8 things has n = 8.'},{term:"Python",meaning:"The programming language this course uses. It reads almost like English, which makes it popular for interviews."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one; others include JavaScript and Java."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"print",meaning:'A Python instruction that shows something on the screen, like print("hi").'},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"Big-O",meaning:"A way of describing how much more work a task takes as the input grows. Written like O(1) or O(n)."},{term:"O(1)",meaning:'"Constant time": the work stays the same no matter how many items there are, like pressing a lift button.'},{term:"O(n)",meaning:'"Linear time": the work grows in step with the number of items. Twice the items, twice the work.'},{term:"insert",meaning:"Put a new item into a list at a chosen position, pushing the items after it along."},{term:"delete",meaning:"Remove an item from a list. In an array, the items after it then shuffle back to close the gap."},{term:"append",meaning:"Add a new item to the end of a list. In Python: my_list.append(item). Cheap, because nothing has to move."},{term:"amortised O(1)",meaning:'"On average, a tiny fixed cost each time". An occasional big job (like moving to a bigger space) is shared out over many cheap ones.'},{term:"string",meaning:'How a computer stores text, such as "hello": a row of characters side by side, each with an index.'},{term:"character",meaning:'A single letter, digit, space or symbol inside a string. "cat" has three characters.'},{term:"immutable",meaning:'Can never be changed once created. Python strings are immutable, so "changing" one actually builds a new string.'},{term:"loop",meaning:"Code that repeats the same instructions over and over, usually once for each item in a list."},{term:"for loop",meaning:"A loop written as for item in items: that runs the indented lines once for every item, in order."},{term:"+=",meaning:'Shorthand for "add this to what I already have". result += piece means result = result + piece.'},{term:"O(n²)",meaning:'"Quadratic time": the work grows like n × n. Double the items and the work goes up four times.'},{term:"join",meaning:'A Python tool that glues a list of strings into one string: "".join(["a", "b"]) gives "ab". The text before .join goes between the pieces.'},{term:"linear search",meaning:"Finding something by checking items one by one from the start. Also called a linear scan. O(n)."},{term:"unsorted",meaning:"In no particular order."},{term:"sorted",meaning:"Arranged in order, usually smallest to biggest (or A to Z)."},{term:"binary search",meaning:"Finding something in a sorted list by checking the middle and throwing away the half it can't be in, again and again. Like the higher/lower guessing game."},{term:"log n",meaning:"How many times you can halve n before you reach 1. For a million, about 20. For a billion, about 30."},{term:"O(log n)",meaning:`"Logarithmic time": the work grows very slowly, because each step halves what's left. Binary search is O(log n).`},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets, like find(items, 23)."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"len",meaning:'A Python tool that tells you how many items are in a list (its length): len(["a", "b"]) is 2.'},{term:"while loop",meaning:"A loop that keeps repeating as long as a condition is true, like while low <= high:"},{term:"//",meaning:`Python's "divide and drop the remainder": 9 // 2 is 4.`},{term:"sorting",meaning:"Putting a list into order. A good sorting method takes about n × log n steps."},{term:"O(n log n)",meaning:"The cost of good sorting: a bit more than O(n), far less than O(n²). About 20 million steps for a million items."},{term:"two pointers",meaning:"A trick for sorted lists: keep two markers (often one at each end) and move them towards each other instead of checking every pair."},{term:"pair",meaning:"Two items considered together, like two numbers that might add up to a target."},{term:"error",meaning:`A message the computer gives when an instruction can't be carried out. The program stops ("crashes") unless the error is handled.`},{term:"index out of range",meaning:"The error you get when you ask for a position that doesn't exist, like items[5] in a list of 5 items."},{term:"deque",meaning:'Short for "double-ended queue" (said "deck"). A special Python list that is cheap to add to or remove from at both ends.'},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few, like stopping at n instead of n − 1."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"linear",meaning:"Another word for O(n): the work grows in step with the input."},{term:"quadratic",meaning:"Another word for O(n²): the work grows like the input times itself."},{term:"in place",meaning:"Changing the original list directly instead of building a new copy, so no extra memory is needed."}]};export{e as default};
