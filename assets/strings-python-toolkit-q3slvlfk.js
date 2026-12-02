const e={id:"strings-python-toolkit",unitId:"arrays-strings",order:3,title:"Strings in Python: immutability, building and parsing",summary:"A Python string is an array of characters that can never be changed, and that one fact decides whether your string code is O(n) or O(n^2). This lesson shows how to build output with a list and join, how to count characters with a 26-slot array or Counter, how to check palindromes with two pointers instead of reversed copies, and how to approach parsing questions by listing edge cases first.",keyPoints:["Python strings are immutable: every apparent change makes a new string and copies the old characters, so s += c in a loop is O(n^2) in the worst case.",`Build output by appending pieces to a list and calling "".join(pieces) once: each character is copied once, O(n). Do not rely on CPython's occasional in-place optimisation.`,"For lowercase ASCII, a 26-slot count list indexed by ord(ch) - ord('a') gives O(n) time and O(1) space, because its size never depends on the input.","For arbitrary or Unicode text use collections.Counter, which needs O(k) space for k distinct characters. Ask 'ASCII or Unicode?' to decide.","s[::-1] costs O(n) extra memory; with filtering you need a cleaned copy too. Two pointers that skip junk from both ends check a palindrome in O(n) time and O(1) extra space.","Parsing questions are won by listing the inputs (spaces, signs, junk, empty, overflow) before coding."],body:"",resources:[{title:"Real Python: Strings and character data in Python",url:"https://realpython.com/python-strings/",type:"article",free:!0},{title:"Python docs: String methods",url:"https://docs.python.org/3/library/stdtypes.html#string-methods",type:"article",free:!0},{title:"Tech Interview Handbook: String cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/string/",type:"article",free:!0},{title:"NeetCode: Valid Anagram",url:"https://neetcode.io/problems/is-anagram",type:"practice",free:!0}],video:{youtubeId:"k9TUPpGqYTo",title:"Python Tutorial for Beginners 2: Strings - Working with Textual Data",channel:"Corey Schafer"},check:[{q:"Why does Python string immutability matter for the complexity of your solution, and how does it change the way you build an output string?",rubric:["Because a string cannot be modified, every apparent modification creates a brand new string and copies the old contents","Doing that in a loop can cost O(n^2) in the worst case","Build a list of pieces and join once so each character is copied a constant number of times, O(n)","You should not rely on CPython's occasional in-place optimisation; interviewers will not credit it"]},{q:"For checking whether two words are anagrams, explain when you would use a 26-element count array versus collections.Counter, and what the space complexity is in each case.",rubric:["A 26-slot array works when the alphabet is fixed lowercase ASCII, indexing by ord(ch) minus ord('a')","That gives O(n) time and O(1) space because the array size does not depend on input length","Counter handles arbitrary characters including Unicode, with O(k) space for k distinct characters","Asking 'ASCII or Unicode?' is the clarifying question that decides which to use"]},{q:"Why is the two-pointer approach preferred over s[::-1] for a palindrome check that must ignore non-alphanumeric characters? Mention cost and what breaks with the slice approach.",rubric:["s[::-1] allocates a full copy of the string, O(n) extra memory, and compares every position even junk ones","With filtering you would first need to build a cleaned copy, adding another O(n) pass and allocation","Two pointers from each end skip non-alphanumeric characters as they go and compare in place at O(1) extra space","Both are O(n) time, but the two-pointer version uses no extra memory and handles the filtering naturally"]}],bites:[{emoji:"🪪",title:"The laminated card problem",body:`You've written a sentence on a card and then **laminated** it: sealed it in plastic. You can read it any time, but you can't rub out a letter or squeeze one in.

Want to add a word? Take a fresh card, copy the whole sentence across, then write the new word. Once is fine. But imagine doing that after *every single word* of a long essay. You'd spend nearly all your time re-copying sentences you'd already written. ✍️😵

That laminated card is exactly how Python stores text. A piece of text in a program is called a **string** (as in "a string of letters"), like \`"hello"\` or \`"Taco cat!"\`. Strings can be *read* instantly, but never *changed*. Every "change" quietly makes a new card.

That one fact decides whether your text-handling code is fast or painfully slow. And text questions are among the most common in a job **interview** for programmers.

**By the end of this lesson you'll be able to:**
- explain why gluing text together the obvious way can be slow, and the one-line fix,
- count letters with a tiny fixed-size tally sheet, or with a ready-made counting tool, and say which to pick,
- check whether a phrase reads the same backwards (like *"Taco cat!"*) without making copies,
- and tackle "turn this messy text into a number" questions calmly, by listing the tricky inputs first.

Every word gets explained the first time it shows up. Let's go! 🚀`,words:["string","interview"],quiz:{q:"On a laminated card, what does 'adding a word' really involve?",options:["Writing the word in the margin","Copying the whole sentence onto a new card, plus the word","Rubbing out the last word first"],answer:1,why:"The card can't be changed, so the only way to 'add' is to make a new card and copy everything across. That hidden copying is the whole story of this lesson."}},{emoji:"🔡",title:"Strings are rows of characters",explain:{what:"A string is a row of characters stored side by side, each with an index starting at 0.",how:'You write it in quotes, like `s = "Hello"`. `s[i]` reads the character at index i, and `len(s)` gives the number of characters.',why:"Because the characters sit in one solid block, the computer can jump straight to any index. So reading is cheap; the trouble, coming next, is changing."},body:'First, the basics. **Code** is a set of instructions for a computer, written in a **programming language**: a set of words and rules the computer understands. This course uses **Python**, which reads almost like English.\n\nA string is a row of **characters**. A character is a single letter, digit, space or symbol. `"Hi!"` has three characters: `H`, `i` and `!`.\n\nEach character has a position number called its **index**, and computers count from **0**:\n\n```text\nindex:   0   1   2   3   4\ns:      "H   e   l   l   o"\n```\n\n```python\ns = "Hello"\nprint(s[0])      # shows: H\nprint(s[4])      # shows: o\nprint(len(s))    # shows: 5\n```\n\nLine by line: line 1 stores the text `"Hello"` under the name `s`. `s[0]` reads the character at index 0. `print(...)` means *"show this on the screen"*. **`len(s)`** gives the length: how many characters there are. Anything after `#` is a **comment**: a note for humans that the computer ignores.\n\nWe\'ll use **n** to mean *"how many characters"*. Here n = 5, so the indexes run 0 to 4.\n\nUnder the hood, the characters sit side by side in one solid block, like a row of lockers. That kind of side-by-side row is called an **array**. Because the computer knows where the block starts and every slot is the same size, it can work out where `s[3]` is with one quick sum and jump straight there. Reading any character is instant, whether the string is 5 characters or 5 million.',words:["code","programming language","Python","character","index","print","len","comment","n","array"],quiz:{q:'For `s = "Taco"`, what is `s[3]`?',options:["c","o","Nothing: it doesn't exist"],answer:1,why:"Counting from 0: T is 0, a is 1, c is 2, **o is 3**. A 4-character string has indexes 0 to 3, so index 3 exists and is the last one."}},{emoji:"🧊",title:"Immutable: frozen once made",explain:{what:"Immutable means 'cannot be changed after it's made'. Python strings are immutable.",how:'Any operation that seems to change a string, like `word + "s"`, actually allocates a new block of memory, copies every old character into it, adds the new part, and points the variable at the new string.',why:"Copying is invisible but not free: its cost grows with the length of the old string. Do it once and nobody notices; do it over and over and your code slows to a crawl."},body:'Here\'s the laminated-card rule in proper words. Python strings are **immutable**: they can **never be changed** after they\'re made. The opposite is **mutable**: changeable. Python lists (ordered collections, coming soon) are mutable; strings are not.\n\nTry to change one character directly, and Python refuses:\n\n```python\ns = "cat"\ns[0] = "b"     # stops with an error: strings can\'t be changed\n```\n\nSo what happens when you *seem* to change one?\n\n```python\nword = "cat"\nword = word + "s"\nprint(word)    # shows: cats\n```\n\n`word` is a **variable**: a name that holds a value, like a label on a jar. The `+` glues two strings together. It *looks* as if we stuck an `s` onto `"cat"`. What really happened:\n\n1. Python **allocated** a brand-new string: it reserved a fresh block of the computer\'s **memory** (the place it keeps information while working) big enough for 4 characters.\n2. It copied `c`, `a`, `t` into the new block.\n3. It wrote `s` at the end.\n4. It moved the label `word` onto the new string. The old `"cat"` is thrown away.\n\nFor one small word, that copying is nothing. But notice: the cost of the "change" depends on **how long the old string is**, because all of it gets copied. Keep that in your pocket. 🪤',words:["immutable","mutable","variable","allocate","memory"],quiz:{q:'`word = "hello"` and then `word = word + "!"`. How many old characters get copied into the new string?',options:["1","6","5"],answer:2,why:'All 5 characters of "hello" are copied into a new block, then the `!` is written after them. The new string has 6 characters, but only 5 of them were copies.'}},{emoji:"🐌",title:"The += trap, in code",explain:{what:"The `+=` trap: building a string one piece at a time with `out += piece` inside a loop.",how:"Each `+=` may allocate a new string one piece longer, copy everything built so far into it, then add the new piece. The next round copies all of that again, plus one.",why:"It reads naturally and is quick on tiny tests, so beginners use it everywhere. On long text the repeated copying grows much faster than the text does."},body:'A common task: clean up some text, keeping only letters and digits, all in lowercase. `"Hi, Bob!"` should become `"hibob"`.\n\nA **loop** repeats some lines of code. A **for loop** (it starts with the word `for`) runs the indented lines once for each item: `for ch in s:` means *"for each character in s, one at a time"*. Here\'s the obvious version:\n\n```python\ns = "Hi, Bob!"\nout = ""\nfor ch in s:\n    if ch.isalnum():\n        out += ch.lower()\nprint(out)       # hibob\n```\n\nLine by line:\n1. Store the messy text in `s`.\n2. `out = ""` starts with an empty string (nothing between the quotes).\n3. `for ch in s:` takes each character in turn and calls it `ch`.\n4. **`if`** runs the next indented line only when its condition is true. `ch.isalnum()` asks *"is ch **alphanumeric**?"*, meaning a letter or a digit. Commas, spaces and `!` fail the test.\n5. `ch.lower()` gives the lowercase version (`B` becomes `b`). **`+=`** means *"add this onto what I already have"*: `out = out + ch.lower()`.\n6. Show the result.\n\nThings like `.isalnum()` and `.lower()`, used with a dot after a value, are called **methods**: little tools that belong to that kind of value.\n\nIt works! But look at line 5 through laminated-card glasses. `out` can\'t grow, so every `+=` may build a *new* string one character longer and copy all of `out` into it. The longer `out` gets, the more each step copies. 😬',words:["loop","for loop","if","alphanumeric","+=","method"],quiz:{q:'Which characters of `"Hi, Bob!"` pass the `ch.isalnum()` test?',options:["H, i, B, o, b","All 8 characters","Only the lowercase letters"],answer:0,why:"Alphanumeric means letter or digit, of any case. The comma, the space and the `!` fail. Uppercase H and B pass; `.lower()` is what turns them into lowercase afterwards."}},{emoji:"📈",title:"Counting the copies: why it's O(n²)",explain:{what:"Big-O describes how work grows with input size. Building a string with `+=` in a loop is O(n²) in the worst case.",how:"Round k copies the k characters built so far, so the total is 1 + 2 + ... + n = n × (n + 1) ÷ 2, roughly n × n ÷ 2. Big-O drops the ÷ 2 and keeps the n × n shape.",why:"O(n²) means doubling the text quadruples the work. That's harmless at 1,000 characters and catastrophic at a million, which is exactly the size interviewers ask about."},body:`How bad is the trap? Let's count, not guess. To measure how work grows, programmers use **Big-O** (said "big oh"): a label for *how much more work a task takes as the input gets bigger*. Three labels for today:

- **O(1)**: the work stays the **same** however big the input is.
- **O(n)**: the work grows **in step** with n. Double the input, double the work.
- **O(n²)** ("O of n squared"): the work grows like **n × n**. Double the input, **four times** the work.

Now count the copies when \`+=\` builds an output of n characters, one at a time:

| Round | out becomes | characters copied |
|---|---|---|
| 1 | h | 1 |
| 2 | hi | 2 |
| 3 | hib | 3 |
| 4 | hibo | 4 |
| 5 | hibob | 5 |
| | **total** | **15** |

That's 1 + 2 + 3 + 4 + 5 = 15. For n characters the total is **1 + 2 + ... + n = n × (n + 1) ÷ 2**, which is roughly **n × n ÷ 2**. Big-O ignores the "÷ 2" (it only cares about the *shape* of the growth), so this is **O(n²)** in the worst case.

Scale it up:

| n characters | copies, about n × n ÷ 2 |
|---|---|
| 1,000 | 500,000 (unnoticeable) |
| 1 million | 500 billion (many minutes) |
| 1 billion | 500 billion billion (never finishes) |

Building a million-character string one letter at a time could take minutes, for a job that should take a blink. 🤯`,words:["Big-O","O(1)","O(n)","O(n²)"],quiz:{q:"Using `+=` one character at a time, roughly how many characters are copied to build a 10-character string?",options:["10","100","55"],answer:2,why:"1 + 2 + ... + 10 = 10 × 11 ÷ 2 = **55**. That's 'about n × n ÷ 2' (50) in action. 100 would be n × n without the halving."}},{emoji:"🎩",title:"But it was fast on my laptop!",explain:{what:"CPython, the main program that runs Python, sometimes stretches a string in place during `+=` instead of copying it.",how:"It only works when nothing else refers to the old string. If another variable holds it, or you run a different version of Python, every `+=` copies again.",why:"Because the shortcut isn't guaranteed, you can't rely on it, and interviewers won't give you credit for it. The safe habit is to build text in a way that's fast by design."},body:`Here's a twist that confuses lots of people. You might test the \`+=\` loop on your own computer with a long string and find it... fast. 🤔 Was the maths wrong?

No. The program that actually runs Python code on most computers is called **CPython** (the main, official version of Python). CPython has a sneaky shortcut: if **nothing else** is using the old string, it sometimes stretches it in place instead of copying. Like quietly peeling the lamination off, adding a word, and resealing it.

But this shortcut is **not guaranteed**:

- It **stops working** the moment another variable refers to the same string, because then the old string must stay exactly as it was.
- Other versions of Python (there are several) **don't have it** at all.
- It depends on internal details that can change between releases.

So the rule for interviews is simple:

> **Interviewers will not credit the shortcut. Treat \`+=\` in a loop as O(n²).**

Here's what breaking the shortcut looks like. Adding one innocent line keeps the old string alive, so CPython *must* copy:

\`\`\`python
out = ""
history = []
for ch in "hello":
    history.append(out)   # keeps a reference to the old string
    out += ch
print(out)                # hello
\`\`\`

Don't worry about \`.append\` yet (it's next). The point: code that was secretly fast becomes slow because of a line elsewhere. Code whose speed depends on luck is fragile. Write code that's fast by design. 🛡️`,words:["CPython"],quiz:{q:"Your `+=` loop runs fast on your laptop. What should you say in an interview?",options:[`"It's fine, CPython optimises it."`,`"It may be O(n²) because strings are immutable; I'll build a list and join once instead."`,'"Strings are mutable, so += is O(1)."'],answer:1,why:"The shortcut isn't guaranteed and isn't credited. Strings are immutable (not mutable), so the safe, correct claim is O(n²) worst case, fixed by collecting pieces and joining once."}},{emoji:"🧵",title:"The fix: collect, then join once",explain:{what:'The fast way to build a string: collect the pieces in a list, then call `"".join(pieces)` once.',how:"Appending to a list doesn't copy earlier items. Then `join` measures the total length, allocates one string of exactly that size, and copies each piece in once.",why:"Each character is copied a fixed number of times, so the total work is O(n) instead of O(n²). Saying 'join copies each character once' is the sentence interviewers want."},body:`The fix uses a **list**: an ordered collection of values, written with square brackets like \`["h", "i"]\`. Unlike strings, lists are **mutable**, and adding to the end of a list does **not** copy the earlier items. That's called **appending** (\`pieces.append(x)\` adds x to the end).

So: collect the pieces in a list, then glue them together **once** at the end.

\`\`\`python
s = "Hi, Bob!"
pieces = [ch.lower() for ch in s if ch.isalnum()]
out = "".join(pieces)
print(pieces)   # ['h', 'i', 'b', 'o', 'b']
print(out)      # hibob
\`\`\`

Line by line:
- Line 2 is a **list comprehension**: a one-line recipe for building a list. Read it as *"make a list of \`ch.lower()\` for each \`ch\` in \`s\`, but only if \`ch.isalnum()\`"*. It walks the string once.
- Line 3: **\`join\`** glues a list of strings into one string. The text before \`.join\` is the **separator**, placed *between* the pieces. Here it's \`""\` (nothing), so the pieces touch. \`"-".join(["a", "b"])\` would give \`"a-b"\`.

Why is \`join\` fast? It works in three moves:

1. **Measure**: add up the lengths of all pieces (here 1 + 1 + 1 + 1 + 1 = 5).
2. **Allocate once**: reserve one string of exactly 5 characters.
3. **Copy**: put each piece into its place, once.

Every character is copied **once** (or a small fixed number of times), never re-copied. So building the output is **O(n)** instead of O(n²). For a million characters: about a million copies instead of 500 billion. 🏎️`,words:["list","append","list comprehension","join","separator"],quiz:{q:'What does `", ".join(["red", "green", "blue"])` give?',options:['"red, green, blue"','"redgreenblue"','", red, green, blue"'],answer:0,why:'The separator `", "` goes *between* pieces only, not before the first one. `"".join` would give the second option.'}},{emoji:"🗜️",title:"Worked example: compress aaabb to a3b2",explain:{what:"String compression: replace each run of a repeated letter with the letter and its count, like aaabb to a3b2.",how:"Two markers find each run: i at its start, j moving forward while the letters match. Append letter + str(j − i) to a list, jump i to j, and join the list once at the end.",why:"It's a typical 'build a string' interview problem. Using a list and one join keeps it O(n); building with += could make it O(n²)."},body:'The collect-then-join habit applies whenever your answer is a string you build up: reversing the words in a sentence, inserting dashes into a licence key, or this classic: **compress** a string by writing each letter followed by how many times it repeats in a row. `"aaabb"` becomes `"a3b2"`.\n\n```python\ndef compress(s):\n    pieces = []\n    i = 0\n    while i < len(s):\n        j = i\n        while j < len(s) and s[j] == s[i]:\n            j += 1\n        pieces.append(s[i] + str(j - i))\n        i = j\n    return "".join(pieces)\n\nprint(compress("aaabb"))   # a3b2\n```\n\nNew words: a **function** is a named, reusable recipe. **`def`** starts one, and **`return`** hands its answer back. A **while loop** repeats its indented lines *as long as* its condition is true. `==` asks *"are these equal?"*, and `and` means both conditions must be true. The tool `str()` turns a number into text: `str(3)` turns 3 into `"3"` so it can be glued to a letter.\n\nHow it works: `i` marks the start of a run of equal letters. `j` walks forward while the letters match. The run length is `j - i`. We append letter + count, then jump `i` to `j`.\n\n| Step | i | j stops at | run | pieces after |\n|---|---|---|---|---|\n| 1 | 0 | 3 | "aaa", length 3 | `[\'a3\']` |\n| 2 | 3 | 5 | "bb", length 2 | `[\'a3\', \'b2\']` |\n| end | 5 | | loop stops | join gives `"a3b2"` |\n\nEach character is visited once by `j`, and `join` copies each output character once: **O(n)**. With `out += ...` instead, it could slip back to O(n²). 🧵',words:["function","def","return","while loop","str()"],quiz:{q:'What does `compress("abbbcc")` return?',options:['"ab3c2"','"a1b3c2"','"a1b1b1c2"'],answer:1,why:"Runs are a (1), bbb (3), cc (2), and every run gets its count, even a run of 1. So the answer is a1b3c2. The first option forgot the count for a."}},{emoji:"🔢",title:"Secretly, characters are numbers",explain:{what:"Every character is stored as a number called its code point. ASCII is a small set of 128 characters; Unicode is the huge modern set that Python uses.",how:'`ord(ch)` gives a character\'s code point and `chr(n)` turns it back. Lowercase a to z are consecutive (97 to 122), so `ord(ch) - ord("a")` maps them to 0 to 25.',why:"That 0-to-25 mapping lets you use a tiny 26-slot list as a tally sheet for letters. It only works for lowercase a to z, which is why you must know which character set you're dealing with."},body:`To a computer, every character is really a number. A **character set** is the agreed table that says which number means which character, like a codebook.

- **ASCII** (said "ASK-ee") is an old, small character set of 128 characters: English letters, digits and common symbols. Lowercase \`a\` to \`z\` are 26 numbers in a row: **97 to 122**.
- **Unicode** is the modern character set with well over a hundred thousand characters: accented letters like \`é\`, other alphabets, even emoji 🎉. Python strings are Unicode.

The number a character set gives a character is called its **code point**. Python has two tools to translate:

\`\`\`python
print(ord("a"))    # 97
print(ord("b"))    # 98
print(ord("z"))    # 122
print(chr(97))     # a
print(ord("é"))    # 233
\`\`\`

- **\`ord(ch)\`** gives the code point of a character.
- **\`chr(number)\`** goes the other way, from code point to character.

Here's the trick that powers the next bite. Because \`a\` to \`z\` are **consecutive** (no gaps), subtracting \`ord("a")\` turns each lowercase letter into a number from 0 to 25:

| letter | ord(letter) | ord(letter) − ord("a") |
|---|---|---|
| a | 97 | 0 |
| b | 98 | 1 |
| c | 99 | 2 |
| z | 122 | 25 |

Those 0-to-25 numbers are perfect indexes for a list of 26 tally counters, one per letter. 🎯 But notice \`é\` is 233: 233 − 97 = 136, way outside 0 to 25. Remember that.`,words:["character set","ASCII","Unicode","code point","ord","chr"],quiz:{q:'What is `ord("d") - ord("a")`?',options:["4","3","100"],answer:1,why:"d is 100 and a is 97, so the difference is **3**: a→0, b→1, c→2, d→3. Answering 4 is the counting-from-1 slip."}},{emoji:"🧩",title:"Anagrams with a 26-slot tally sheet",explain:{what:"A 26-slot count list: one counter per lowercase letter, indexed by `ord(ch) - ord('a')`.",how:"Walk both words together with `zip`. Add 1 for each letter of the first word and subtract 1 for each letter of the second. If every counter ends at 0, the words are anagrams.",why:"It answers 'same letters, same amounts?' in one pass, with a tally sheet whose size is fixed at 26 no matter how long the words are."},body:'Two words are **anagrams** if they use exactly the same letters, the same number of times, just in a different order: `listen` and `silent`. Many string questions boil down to *"how many of each character?"*, and anagrams are the classic.\n\nIf the input is guaranteed to be lowercase English letters, a list of 26 counters is all we need:\n\n```python\ndef is_anagram(a, b):\n    if len(a) != len(b):\n        return False\n    counts = [0] * 26\n    for x, y in zip(a, b):\n        counts[ord(x) - ord(\'a\')] += 1\n        counts[ord(y) - ord(\'a\')] -= 1\n    return all(c == 0 for c in counts)\n\nprint(is_anagram("listen", "silent"))  # True\nprint(is_anagram("aab", "abb"))        # False\n```\n\nLine by line:\n- `!=` means *"is not equal to"*. Words of different lengths can\'t be anagrams, so we stop early and return **`False`** (Python\'s word for "no"; **`True`** means "yes").\n- `[0] * 26` makes a list of 26 zeros: one tally counter per letter.\n- **`zip(a, b)`** walks both words together, pairing the characters at the same index: (l, s), (i, i), (s, l)...\n- Each character from `a` adds 1 to its letter\'s slot. Each character from `b` subtracts 1 (**`-=`** means *"take this away from what I have"*).\n- If the words are anagrams, every +1 is cancelled by a −1, so all 26 slots end at zero. The tool `all()` returns True only if *every* check inside it is true.\n\nThink of it as a see-saw for each letter: word `a` pushes it up, word `b` pushes it down. Anagrams leave every see-saw level. ⚖️',words:["anagram","False","True","zip","-=","all()"],quiz:{q:"Why does `is_anagram` check the lengths first?",options:["Because `zip` would crash on different lengths","Because words of different lengths can never be anagrams, so we can answer False immediately","Because `ord` needs words of equal length"],answer:1,why:"Different lengths means different letter totals, so the answer is already known. (`zip` actually stops quietly at the shorter word rather than crashing, which is another reason the length check matters.)"}},{emoji:"🧮",title:'Worked example: is "aab" an anagram of "abb"?',explain:{what:"A full trace of the 26-slot anagram check on 'aab' and 'abb', plus its time and space cost.",how:"Each step adds 1 for x's letter and subtracts 1 for y's letter. After three steps the a counter is 1 and the b counter is −1, so not every slot is zero and the answer is False.",why:"The trace proves the method, and the cost line (O(n) time, O(1) space because the list is always 26 slots) is exactly what an interviewer grades."},body:`Let's trace \`is_anagram("aab", "abb")\`. Both have length 3, so we get past the first check. We'll only show the \`a\` and \`b\` counters; the other 24 stay at 0.

| Step | x (from "aab") | y (from "abb") | count[a] | count[b] |
|---|---|---|---|---|
| start | | | 0 | 0 |
| 1 | a | a | 0 + 1 − 1 = 0 | 0 |
| 2 | a | b | 0 + 1 = 1 | 0 − 1 = −1 |
| 3 | b | b | 1 | −1 + 1 − 1 = −1 |

Final counts: \`a: 1, b: −1\`. Not all zero, so the answer is **False**. The tally even tells you *why*: \`aab\` has one more \`a\` and one fewer \`b\` than \`abb\`. 🕵️

**Cost, counted.**

- **Time:** one pass over n characters, with a couple of fixed steps each: **O(n)**.
- **Space:** how much *extra* memory does it need? **Space complexity** is the Big-O of extra memory as the input grows. Our tally list always has exactly **26 slots**, whether the words have 5 letters or 5 million. Its size doesn't depend on the input length, so the extra space is **O(1)**.

| word length n | slots in the tally list |
|---|---|
| 5 | 26 |
| 1,000 | 26 |
| 1 billion | 26 |

That's a clean, impressive sentence for an interview: *"O(n) time and O(1) extra space, because the count array is a fixed 26 slots regardless of input length."* 💪`,words:["space complexity"],quiz:{q:"Why is the 26-slot list O(1) space even for a word of a billion letters?",options:["Because it only stores the first 26 letters of the word","Because Python compresses long lists","Because it always has exactly 26 slots, however long the input is"],answer:2,why:"O(1) means the memory doesn't grow with the input. The list holds one counter per letter of the alphabet, never one per character of the input."}},{emoji:"🌍",title:"Counter: the tally tool for any text",explain:{what:"`Counter` is a ready-made Python tally tool that counts any characters, including Unicode, using O(k) space for k distinct characters.",how:"`Counter(text)` walks the text once and stores each distinct character with its count, like a dictionary. Two texts are anagrams if their Counters are equal.",why:"The 26-slot list only works for lowercase a to z. Asking 'ASCII or Unicode?' decides between O(1) space with the list and the more general Counter at O(k) space."},body:`What if the words might contain capitals, spaces, accented letters or emoji? The 26-slot trick breaks: \`ord("é") - ord("a")\` is 136, way past slot 25. 💥

Python has a ready-made tool for this. Python comes with a big **standard library**: a toolbox of extra features you can switch on with **\`import\`**. One of them is **\`Counter\`**, from the \`collections\` toolbox.

A \`Counter\` is a kind of **dictionary**: a collection that stores **key → value** pairs, like a real dictionary stores word → meaning. In a Counter, each key is a character and each value is how many times it appeared.

\`\`\`python
from collections import Counter

def is_anagram_any(a, b):
    return Counter(a) == Counter(b)

print(Counter("héllo"))                  # Counter({'l': 2, 'h': 1, 'é': 1, 'o': 1})
print(is_anagram_any("héllo", "olléh"))  # True
\`\`\`

Line by line: line 1 switches on \`Counter\`. \`Counter(a)\` walks the string once and builds the tally. Two Counters are \`==\` (equal) if they have the same characters with the same counts.

**Cost:** time is **O(n)**, one pass. Space is **O(k)**, where **k** is the number of **distinct** (different) characters. With Unicode text, k can keep growing as the input grows, so you **can't** call it O(1).

So which one? It all hangs on one **clarifying question** (a question you ask the interviewer to pin down the problem) asked out loud:

> **"Is the input lowercase ASCII, or could it be any Unicode?"**

| Answer | Use | Extra space |
|---|---|---|
| lowercase ASCII | 26-slot list | O(1) |
| any Unicode | Counter | O(k), k distinct characters |`,words:["standard library","import","Counter","dictionary","O(k)","distinct","clarifying question"],quiz:{q:"The interviewer says the input can include accented letters and emoji. Which choice, and what space?",options:["26-slot list, O(1) space","Counter, O(k) space for k distinct characters","Counter, O(1) space"],answer:1,why:"Accented letters and emoji have code points far outside 97 to 122, so the 26-slot list breaks. Counter handles them, but its size grows with the number of distinct characters, so it's O(k), not O(1)."}},{emoji:"🪞",title:"Palindromes: the mirror-copy way",explain:{what:"The slice approach to palindromes: build a cleaned copy, reverse it with `[::-1]`, and compare.",how:"Filter and lowercase the text into `cleaned` (one new string), then `cleaned[::-1]` builds a second, reversed string, and `==` compares them.",why:"It's O(n) time but allocates O(n) extra memory twice. Without the cleaning step, reversing the raw text compares junk characters like '!' against letters and gives wrong answers."},body:'A **palindrome** reads the same forwards and backwards: `racecar`, `noon`. The interview version adds a twist: *"ignore capitals and anything that isn\'t a letter or digit"*. So `"Taco cat!"` counts, because it cleans up to `tacocat`.\n\nThe tempting answer uses a **slice**: `s[a:b]` gives a *new* string of the characters from index a up to (not including) b. `s[::-1]` is a special slice that steps **backwards**, giving a reversed copy: `"abc"[::-1]` is `"cba"`.\n\n```python\ndef is_pal_slice(s):\n    cleaned = "".join(ch.lower() for ch in s if ch.isalnum())\n    return cleaned == cleaned[::-1]\n\nprint(is_pal_slice("Taco cat!"))   # True\n```\n\nLine by line: line 2 keeps only letters and digits, lowercased, and joins them into `cleaned` (`"tacocat"`). Line 3 compares it with its reversed copy.\n\nIt works, and it\'s O(n) time. But count the **memory**:\n\n1. `cleaned` is a new string of up to n characters: **O(n) extra memory**.\n2. `cleaned[::-1]` allocates a **second** full copy, reversed: another O(n).\n3. Then `==` compares them position by position.\n\nAnd why do we need `cleaned` at all? Because `s[::-1]` on the raw text compares **every** position, junk included. For `"Taco cat!"`, the first comparison would be `T` against `!`, so it would wrongly say *"not a palindrome"*. Filtering forces an extra pass and an extra copy before the reversing can even start.\n\nSo: correct, but it makes two copies of the text just to look at it. Can we check without copying anything? 🤔',words:["palindrome","slice"],quiz:{q:'Why can\'t you just check `s == s[::-1]` on `"Taco cat!"`?',options:["Because slices don't work on strings","Because it compares every position, including junk and capitals, so 'T' meets '!' and it says False","Because it's O(n²)"],answer:1,why:"The raw reverse is `!tac ocaT`, which doesn't match. You'd need a cleaned copy first, which is exactly the extra pass and memory the two-pointer method avoids."}},{emoji:"👉",title:"Two pointers: check from both ends",explain:{what:"Two pointers: one index starting at each end of the string, moving towards the middle, comparing as they go.",how:"Skip junk on the left or right by moving that pointer and continuing. When both point at letters or digits, compare them lowercased; any mismatch returns False. If they meet, return True.",why:"It filters and compares in a single pass directly on the original string, so no cleaned copy and no reversed copy are needed."},body:`Picture two friends checking a banner for symmetry: one starts at the left end, one at the right, and they walk towards each other comparing letters, stepping over any smudges. No copy of the banner needed.

That's the **two pointers** technique. A **pointer** here is just a variable holding an index. One starts at each end and they move inwards.

\`\`\`python
def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
            continue
        if not s[right].isalnum():
            right -= 1
            continue
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("Taco cat!"))   # True
print(is_palindrome("ab"))          # False
print(is_palindrome(""))            # True
\`\`\`

Line by line:
- \`left\` starts at the first index (0) and \`right\` at the last (\`len(s) - 1\`).
- \`while left < right:\` keeps going until the pointers meet or cross.
- **\`not\`** flips true and false. If the left character is junk, step \`left\` forward and **\`continue\`**: jump straight back to the top of the loop for a fresh check.
- Same for the right side, stepping backwards.
- Both now point at real characters. Compare them lowercased; a mismatch means *"not a palindrome"*, so return False.
- Otherwise both move one step inwards.
- If the loop ends with no mismatch, it's a palindrome: return True.

The empty string \`""\` never enters the loop (0 < −1 is false), so it counts as a palindrome. 🪞`,words:["two pointers","pointer","not","continue"],quiz:{q:"In `is_palindrome`, what happens when `s[right]` is a space?",options:["The function returns False","`right` moves one step left and the loop starts its next round","`left` moves one step right"],answer:1,why:"Junk on the right just moves `right` inwards, then `continue` restarts the loop. Junk never causes a False; only a real mismatch does."}},{emoji:"🔍",title:'Worked example: "Taco cat!"',explain:{what:"A step-by-step trace of the two-pointer palindrome check on 'Taco cat!', with its cost.",how:"The pointers start at 0 and 8, skip the '!' and the space, and compare T/t, a/a and c/c case-insensitively until they meet at index 3.",why:"Tracing it shows why both approaches are O(n) time, but only two pointers manage O(1) extra space while filtering junk in the same pass."},body:`Let's trace \`is_palindrome("Taco cat!")\`. First, the indexes:

\`\`\`text
index:  0  1  2  3  4  5  6  7  8
char:   T  a  c  o  _  c  a  t  !      (_ is the space)
\`\`\`

| Step | left | right | s[left] | s[right] | Action |
|---|---|---|---|---|---|
| 1 | 0 | 8 | T | ! | right is junk: right = 7 |
| 2 | 0 | 7 | T | t | t == t: left = 1, right = 6 |
| 3 | 1 | 6 | a | a | equal: left = 2, right = 5 |
| 4 | 2 | 5 | c | c | equal: left = 3, right = 4 |
| 5 | 3 | 4 | o | (space) | right is junk: right = 3 |
| 6 | 3 | 3 | | | left < right is false: stop, return **True** |

Notice step 2: \`T\` and \`t\` match because we compare *lowercased* versions. And the \`o\` in the middle never needs a partner; a lone middle letter always reads the same both ways.

**Cost, counted.** Each step moves at least one pointer one place inwards. They start n − 1 apart, so there are at most about n steps: **O(n) time**. We stored two integers, \`left\` and \`right\`, whatever the length: **O(1) extra space**.

| | slice method | two pointers |
|---|---|---|
| time | O(n) | O(n) |
| extra memory | O(n): cleaned copy + reversed copy | O(1): two indexes |
| junk handling | needs a cleaning pass first | skips junk as it goes |

Both are O(n) time. The two-pointer version wins on memory and handles the filtering naturally. 🏆`,words:[],quiz:{q:'Trace `is_palindrome("a,b")`. What does it return?',options:["True","False","It crashes on the comma"],answer:1,why:"left 0 ('a'), right 2 ('b'): both real characters, and a ≠ b, so it returns False straight away. The comma is never even reached."}},{emoji:"🧾",title:"Parsing questions: list the traps first",explain:{what:'Parsing means turning raw text into structured data, like the integer −42 from "-42". The skill is handling every awkward input.',how:"Before coding, list the edge cases (spaces, sign, junk, empty, only spaces, too big), decide the right result for each, then write code that handles them one phase at a time.",why:"Parsing questions are graded on completeness, not cleverness. Listing cases up front shows a careful mindset and stops you patching mistakes one by one."},body:`To **parse** text means to turn raw text into structured data, like turning \`"-42"\` into the number −42. Questions such as *"convert a string to an integer"*, *"compare version numbers like 1.10 and 1.9"* or *"is this a valid internet address?"* aren't about clever tricks. They're about handling **every** input the interviewer can throw at you.

So before writing any code, list the tricky inputs out loud. These unusual inputs at the boundaries are called **edge cases**. For "string to **integer**" (a whole number):

| Edge case | Example | What should happen? |
|---|---|---|
| leading spaces | \`"   42"\` | skip them |
| a sign | \`"-42"\`, \`"+7"\` | remember it |
| junk after the digits | \`"42abc"\` | stop at the junk |
| empty string | \`""\` | return 0 |
| only spaces | \`"    "\` | return 0 |
| too big | \`"99999999999"\` | clamp to the limit |

That last one needs explaining. Computers store numbers in **bits**: tiny on/off switches, each holding a 0 or a 1. Many languages store integers in a fixed 32 bits, which can only hold numbers from **−2,147,483,648 to 2,147,483,647** (that's −2 to the power 31 up to 2 to the power 31, minus 1). A number too big for that fixed size is called **overflow**: like a car's mileage counter rolling past 999999.

Python integers grow as needed, so they never overflow. But the interviewer wants to see that you **know** other languages would, so you **clamp** the answer (squash it to the nearest limit).

Listing cases first turns *"patch mistakes one by one"* into *"handle each case on purpose"*. 📋`,words:["parse","edge case","integer","bit","overflow","clamp"],quiz:{q:"Which input is an overflow case for 'string to 32-bit integer'?",options:['"   42"','"-7abc"','"5000000000"'],answer:2,why:"5 billion is bigger than 2,147,483,647, the largest 32-bit integer, so it must be clamped. The other two are the leading-spaces and junk-after-digits cases."}},{emoji:"🛠️",title:"The parser, one phase at a time",explain:{what:"A string-to-integer parser written as four phases: skip spaces, read a sign, read digits, clamp to the 32-bit range.",how:"A position i moves forward through the text. Each phase is a small loop or check. Digits build the number with val × 10 + digit; min and max clamp the result.",why:"Handling one phase at a time maps directly onto the edge-case list, so nothing is forgotten, and the whole thing stays a single O(n) pass."},body:`Here's "string to integer", handling one phase at a time:

\`\`\`python
def my_atoi(s):
    i, n, sign, val = 0, len(s), 1, 0
    while i < n and s[i] == ' ':
        i += 1
    if i < n and s[i] in '+-':
        sign = -1 if s[i] == '-' else 1
        i += 1
    while i < n and s[i].isdigit():
        val = val * 10 + (ord(s[i]) - ord('0'))
        i += 1
    return max(-2**31, min(2**31 - 1, sign * val))

print(my_atoi("   -42abc"))     # -42
print(my_atoi("99999999999"))   # 2147483647
print(my_atoi(""))              # 0
\`\`\`

Line by line:
- Line 2 sets four variables at once: position \`i = 0\`, length \`n\`, \`sign = 1\` (positive) and \`val = 0\`.
- **Phase 1:** skip spaces while there are any.
- **Phase 2:** **\`in\`** asks *"is this character one of these?"*. If it's \`+\` or \`-\`, record the sign and step past it.
- **Phase 3:** \`.isdigit()\` asks *"is this a digit?"*. \`ord(s[i]) - ord('0')\` turns \`'7'\` into 7 (digits are consecutive code points too). \`val * 10 + digit\` shifts the number one place left and adds the new digit. Any non-digit stops the loop, so \`abc\` is ignored.
- **Phase 4:** clamp. **\`**\`** means *"to the power of"*, so \`2**31\` is 2,147,483,648. **\`min\`** picks the smaller of two values, **\`max\`** the larger. Together they squash the answer into the 32-bit range.

Trace \`"   -42abc"\`:

| Phase | i after | sign | val |
|---|---|---|---|
| skip spaces | 3 | 1 | 0 |
| sign \`-\` | 4 | −1 | 0 |
| digit 4 | 5 | −1 | 0 × 10 + 4 = 4 |
| digit 2 | 6 | −1 | 4 × 10 + 2 = 42 |
| \`a\` stops loop | 6 | −1 | 42 |
| clamp | | | −1 × 42 = **−42** |

One pass over the string: **O(n)**. 🎯`,words:["in","isdigit","**","min","max"],quiz:{q:'What does `my_atoi("  +7x9")` return?',options:["79","0","7"],answer:2,why:"Skip two spaces, read the + sign, read the digit 7, then `x` isn't a digit, so the loop stops. The 9 after the junk is never read. Result: 7."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone trips on at least one of these:

1. **\`+=\` in a loop.** It reads naturally and is fast on small tests. *Fix:* list of pieces plus one \`join\`, and say *"join copies each character once"*.

2. **Assuming lowercase ASCII without saying so.** \`ord(ch) - ord('a')\` crashes or misbehaves on capitals, spaces and Unicode. *Fix:* ask, or lowercase and filter first, or use Counter.

3. **Calling Counter "O(1) space".** It's O(k) for k distinct characters. Only the fixed 26-slot list is O(1).

4. **Reversing with \`s[::-1]\` and calling it free.** It's an O(n) copy. Fine for a quick check, but say the cost, and use two pointers when memory matters or filtering is needed.

5. **Forgetting to lowercase both sides** in a case-insensitive comparison, or forgetting to skip junk on **both** pointers.

6. **Coding a parser before listing edge cases.** You end up patching mistakes one by one. *Fix:* write the case list first, then code phase by phase.

7. **Thinking string methods are free.** **\`split\`** (chop text into a list of words), **\`strip\`** (trim spaces off both ends), \`lower\`, \`isdigit\` on a whole string, \`replace\` and \`in\` each walk the string, so each is **O(n)**. Call one inside a loop over the same string and you're back to **O(n²)**.

\`\`\`python
s = "a b c"
print(s.split())        # ['a', 'b', 'c']
print("  hi  ".strip()) # hi
\`\`\`

Each of those lines quietly walks every character. Cheap once; expensive in a loop. 🐢`,words:["split","strip"],quiz:{q:"You call `s.lower()` on a whole n-character string inside a loop that runs n times. Roughly what's the cost?",options:["O(n²)","O(n)","O(1)"],answer:0,why:"Each `s.lower()` walks all n characters (O(n)), and you do it n times: n × n = O(n²). Do it once, before the loop, to keep it O(n)."}},{emoji:"🎤",title:"How this shows up in interviews",body:`String questions are a staple of the **online assessment** (a timed coding test on a website) and often the first problem in a **phone screen** (a short first interview, usually over video). The grader listens for three things: you avoid the \`+=\` trap, you ask about the character set, and you list edge cases before coding.

**Strong opening for counting questions:**
> *"I'll assume lowercase ASCII unless you tell me otherwise, which lets me use a 26-slot count array for O(1) extra space. If it could be Unicode, I'd use a Counter, which is O(k) space for k distinct characters."*

**For building output:**
> *"Strings are immutable in Python, so I'll collect pieces in a list and join once. That's O(n), rather than the O(n²) worst case of += in a loop."*

**For palindromes:**
> *"I could compare against a reversed copy, but that allocates O(n) extra memory plus a cleaned copy. Two pointers skip non-alphanumeric characters in place, so O(n) time and O(1) space."*

**Then test by hand:** an odd-length palindrome, an even-length one, the empty string, a single character, and a string of only punctuation.

**Follow-ups to expect:**
- *"What if the input is a **stream** too big to fit in memory?"* (A stream is data arriving a piece at a time, like water from a tap.) Counting still works one character at a time; reversing doesn't, because you'd need the whole thing.
- *"What about uppercase or accented letters?"* Lowercase first, or switch to Counter.

Say the *why* behind every choice. That's what earns the marks. 💪`,words:["online assessment","phone screen","stream"],quiz:{q:"Which sentence best answers 'why not just use `s[::-1]`?' for a palindrome that ignores punctuation?",options:[`"Slicing is slow because it's O(n²)."`,'"Both are O(n) time, but the slice needs a cleaned copy and a reversed copy, O(n) memory; two pointers skip junk in place with O(1) space."',`"Slices don't work on strings with punctuation."`],answer:1,why:"It names both costs correctly and explains what breaks: the slice is O(n) time, not O(n²), but it needs two O(n) copies, while two pointers need only two indexes."}},{emoji:"🏁",title:"Recap: strings without tears",body:`Here's what you now know:

- 🧊 Python strings are **immutable**: every apparent change creates a **new string** and copies the old characters.
- 🐌 \`+=\` in a loop copies about **n × n ÷ 2** characters in the worst case: **O(n²)**.
- 🎩 CPython's in-place shortcut is **not guaranteed**; interviewers won't credit it.
- 🧵 **Collect pieces in a list, then \`"".join\` once**: each character copied once, **O(n)**.
- 🔢 Lowercase ASCII: a **26-slot list** indexed by \`ord(ch) - ord('a')\` gives O(n) time and **O(1) space**, because its size never depends on the input.
- 🌍 Any Unicode: **Counter**, O(n) time and **O(k) space** for k distinct characters. Ask *"ASCII or Unicode?"* to decide.
- 🪞 \`s[::-1]\` allocates an **O(n) copy**, and filtering needs a cleaned copy too. **Two pointers** skip junk and compare in place: O(n) time, **O(1) space**.
- 🧾 **Parsing:** list the edge cases first (spaces, sign, junk, empty, overflow), then handle one phase at a time.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which pairing of tool and extra space is correct?",options:["Counter: O(1). 26-slot list: O(k)","26-slot list: O(1). Counter: O(k). Two-pointer palindrome: O(1)","`s[::-1]`: O(1). Two pointers: O(n)"],answer:1,why:"The 26-slot list never grows, Counter grows with the number of distinct characters, and two pointers store just two indexes. The slice is the one that costs O(n) memory."}}],glossary:[{term:"string",meaning:'A piece of text stored in a program, such as "hello": a row of characters.'},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"character",meaning:'A single letter, digit, space or symbol. "Hi!" has three characters.'},{term:"index",meaning:"A character's (or item's) position number, counting from 0."},{term:"print",meaning:'A Python instruction that shows something on the screen, like print("hi").'},{term:"len",meaning:'A Python tool that gives the length of a string or list: len("cat") is 3.'},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"n",meaning:"Shorthand for the size of the input, here how many characters the string has."},{term:"array",meaning:"A row of values stored side by side in memory, each slot the same size, so any position can be reached instantly."},{term:"immutable",meaning:"Can never be changed once made. Python strings are immutable."},{term:"mutable",meaning:"Able to be changed after being made. Python lists are mutable."},{term:"variable",meaning:"A name that holds a value, like a label on a jar."},{term:"allocate",meaning:"Reserve a fresh block of the computer's memory to hold something new."},{term:"memory",meaning:"Where a computer keeps information while it is working: a huge row of tiny numbered storage boxes."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for ch in s: that runs the indented lines once for each item, in order."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"alphanumeric",meaning:"A letter or a digit. In Python, ch.isalnum() tests for it."},{term:"+=",meaning:`Shorthand for 'add this onto what I already have'. out += "a" means out = out + "a".`},{term:"method",meaning:"A small tool that belongs to a kind of value and is used with a dot, like s.lower()."},{term:"Big-O",meaning:"A way of describing how much more work a task takes as the input grows, written like O(1) or O(n)."},{term:"O(1)",meaning:"Work or memory that stays the same no matter how big the input is."},{term:"O(n)",meaning:"Work that grows in step with the input: twice the input, twice the work."},{term:"O(n²)",meaning:"Work that grows like n times n: double the input and the work goes up four times."},{term:"CPython",meaning:"The main, official program that runs Python code. It has some shortcuts that other versions don't."},{term:"list",meaning:'An ordered collection of values written with square brackets, like ["h", "i"]. Lists can be changed.'},{term:"append",meaning:"Add an item to the end of a list: pieces.append(x). Cheap, because earlier items don't move."},{term:"list comprehension",meaning:"A one-line recipe for building a list, like [c for c in s if c.isalnum()]."},{term:"join",meaning:'A Python tool that glues a list of strings into one: "".join(["a", "b"]) gives "ab".'},{term:"separator",meaning:'The text placed between pieces by join. In "-".join(...) the separator is a dash.'},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def compress(s):"},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"while loop",meaning:"A loop that keeps repeating its indented lines as long as a condition is true."},{term:"str()",meaning:'A Python tool that turns a value into text: str(3) gives "3".'},{term:"character set",meaning:"An agreed table saying which number stands for which character."},{term:"ASCII",meaning:"An old, small character set of 128 characters: English letters, digits and common symbols. Lowercase a to z are 97 to 122."},{term:"Unicode",meaning:"The modern character set with well over a hundred thousand characters, including accents, other alphabets and emoji. Python strings use it."},{term:"code point",meaning:'The number a character set gives a character. The code point of "a" is 97.'},{term:"ord",meaning:`A Python tool that gives a character's code point: ord("a") is 97.`},{term:"chr",meaning:'A Python tool that turns a code point back into a character: chr(97) is "a".'},{term:"anagram",meaning:"Two words with exactly the same letters, the same number of times, in a different order, like listen and silent."},{term:"False",meaning:"Python's word for 'no' or 'not true'."},{term:"True",meaning:"Python's word for 'yes' or 'true'."},{term:"zip",meaning:"A Python tool that walks two sequences together, pairing items at the same position."},{term:"-=",meaning:"Shorthand for 'take this away from what I have'. x -= 1 means x = x - 1."},{term:"all()",meaning:"A Python tool that gives True only if every check inside it is true."},{term:"space complexity",meaning:"How much extra memory a solution needs as the input grows, written in Big-O."},{term:"standard library",meaning:"The big toolbox of extra features that comes with Python, switched on with import."},{term:"import",meaning:"The Python word that switches on a tool from a toolbox, as in from collections import Counter."},{term:"Counter",meaning:"A Python tool that counts how many times each item appears, such as each character in a string."},{term:"dictionary",meaning:"A collection of key-to-value pairs, like a real dictionary pairs each word with its meaning."},{term:"O(k)",meaning:"Memory or work that grows with k, a quantity defined where it is used, such as the number of distinct characters."},{term:"distinct",meaning:'Different from each other. "hello" has 4 distinct characters: h, e, l, o.'},{term:"clarifying question",meaning:"A question you ask the interviewer to pin down exactly what the problem allows, before you start."},{term:"palindrome",meaning:"Text that reads the same forwards and backwards, like racecar."},{term:"slice",meaning:"A copy of part of a string or list: s[1:3] is characters 1 and 2. s[::-1] is a reversed copy."},{term:"two pointers",meaning:"A technique using two index variables, often one at each end, moving towards each other."},{term:"pointer",meaning:"In these techniques, just a variable holding an index; it 'points' at a position."},{term:"not",meaning:"The Python word that flips true to false and false to true."},{term:"continue",meaning:"Inside a loop, jumps straight back to the top for the next round, skipping the rest."},{term:"parse",meaning:'Turn raw text into structured data, such as turning "-42" into the number -42.'},{term:"edge case",meaning:"An unusual input at the boundary, such as an empty string or a huge number. Mistakes often hide there."},{term:"integer",meaning:"A whole number, with no fractional part, such as 42 or -7."},{term:"bit",meaning:"The smallest unit of computer storage: a tiny switch holding 0 or 1."},{term:"overflow",meaning:"When a number is too big for the fixed amount of storage a language uses for it."},{term:"clamp",meaning:"Squash a value into a range: anything too big becomes the top limit, anything too small the bottom limit."},{term:"in",meaning:`The Python word that asks 'is this one of those?', as in ch in "+-".`},{term:"isdigit",meaning:"A string method that asks 'is this a digit (0 to 9)?'."},{term:"**",meaning:"Python's 'to the power of': 2**3 is 8."},{term:"min",meaning:"A Python tool that gives the smallest of its inputs: min(3, 7) is 3."},{term:"max",meaning:"A Python tool that gives the largest of its inputs: max(3, 7) is 7."},{term:"split",meaning:'A string method that chops text into a list of words: "a b".split() gives ["a", "b"].'},{term:"strip",meaning:'A string method that trims spaces off both ends: "  hi ".strip() gives "hi".'},{term:"online assessment",meaning:"A timed coding test taken on a website, often the first step of a job application."},{term:"phone screen",meaning:"A short first interview, usually over phone or video, before the main interviews."},{term:"stream",meaning:"Data that arrives a piece at a time, too big to hold all at once, like water from a tap."}]};export{e as default};
