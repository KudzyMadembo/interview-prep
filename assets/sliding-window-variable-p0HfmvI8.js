const e={id:"sliding-window-variable",unitId:"two-pointers-sliding-window",order:3,title:"Variable-size sliding windows with a condition",summary:"Many medium and hard string and array questions use a window whose size is not given: it grows until a condition breaks and shrinks until the condition holds again. One template covers longest-with-a-rule and shortest-with-a-rule problems, and it stays O(n) despite the nested loop because each pointer only moves forward. Counting 'exactly k' windows uses the trick at_most(k) - at_most(k - 1).",keyPoints:["Template: for each right, add the new item to the state; while the window is invalid, remove the left item and advance left; then use the window.","O(n) despite the nested while: right moves n times, left moves at most n times and never passes right + 1, so at most 2n moves, provided each state update is O(1).","Longest problems record after the shrink loop, when the window is guaranteed valid.","Shortest problems record inside the shrink loop, just before removing the left item, because the window is valid there and may be invalid after.","The window state is usually a count map (dict) plus a number such as a running sum or distinct count.","The template needs a monotonic condition: shrinking must never make a valid window invalid. 'At most k distinct' is monotonic; 'exactly k distinct' is not.","Exactly k = at_most(k) - at_most(k - 1); the number of valid windows ending at right is right - left + 1.","Pick inclusive [left, right] and keep it: length is right - left + 1."],body:"",resources:[{title:"NeetCode roadmap: Sliding Window",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"GeeksforGeeks: Window sliding technique",url:"https://www.geeksforgeeks.org/window-sliding-technique/",type:"article",free:!0},{title:"NeetCode: Longest Substring Without Repeating Characters",url:"https://neetcode.io/problems/longest-substring-without-duplicates",type:"practice",free:!0}],video:{youtubeId:"wiGpQwVHdE0",title:"Longest Substring Without Repeating Characters - Leetcode 3 - Python",channel:"NeetCode"},check:[{q:"The variable-window template has a while loop inside a for loop. Explain why it is still O(n).",rubric:["right advances once per iteration, so each element is added exactly once","left only moves rightward and never passes right + 1, so each element is removed at most once","Total pointer movement is bounded by 2n, giving O(n) regardless of the nesting","The state updates per step must themselves be O(1) for this to hold"]},{q:"Why do 'longest' problems record the answer after the shrink loop while 'shortest' problems record inside it?",rubric:["After shrinking, the window is guaranteed valid, so that is the moment a longest-valid window can be measured","For shortest problems the window is valid before you shrink and becomes invalid when you shrink too far","So you record each valid window size inside the loop just before removing the left element","Getting this placement wrong gives off-by-one or wrong answers even with correct state tracking"]},{q:"How would you solve 'exactly k distinct characters' using the 'at most k' template, and why does that work?",rubric:["The direct template handles at most k because the condition is monotonic: shrinking never increases distinct count","Exactly k is not monotonic, so a single window does not work","Count windows with at most k and subtract windows with at most k minus 1","The difference is exactly the windows with precisely k distinct values"]}],bites:[{emoji:"🎵",title:"The playlist with too many artists",body:`You're reading a playlist from top to bottom. Your challenge: find the **longest run of songs in a row** that uses **at most two different artists**. 🎧

The slow way: start at every song and read forward until a third artist turns up. Then start at the next song and do it all again. You'd be rereading the same songs over and over.

The smart way: hold the "current run" between **two fingers**.
- Move your **right finger** down one song at a time, adding songs to the run.
- Whenever a **third artist** sneaks in, slide your **left finger** down, dropping songs from the top of the run, until you're back to two artists.

Every song is touched by the right finger once and by the left finger at most once. And at every moment, you know the run between your fingers is **legal**. ✌️

That's a **variable-size sliding window**. A fixed-size window (*"every 5 songs in a row"*) just slides along. A variable window **grows** until some rule is broken, then **shrinks** until the rule holds again.

It's the pattern behind some of the most commonly asked medium and hard interview questions: *longest substring without repeating characters*, *longest substring with at most k distinct characters*, *smallest subarray with sum at least target*, *minimum window substring*. (Don't worry, every one of those words gets explained.)

**By the end you'll be able to:**
- write the **one template** that covers all of them,
- explain why it's fast even with a loop inside a loop,
- know exactly **where** to record the answer for "longest" versus "shortest" problems,
- and use a neat subtraction trick to count windows with **exactly** k different values. ✨`,words:["variable-size sliding window"],quiz:{q:"In the playlist trick, when does the left finger move?",options:["After every song","Only when the run between the fingers breaks the rule (a third artist appears)","Never"],answer:1,why:"The right finger always moves on. The left finger only moves to repair the run, dropping songs from the top until the rule (at most two artists) holds again."}},{emoji:"📦",title:"Lists, strings, indexes and pointers",explain:{what:"The building blocks: lists and strings hold items in order, each item has an index from 0, and a pointer is a whole-number variable holding an index.",how:"s[left] reads the item at the pointer's index; left = left + 1 moves the pointer on; len(s) tells you how many items there are.",why:"Variable windows are nothing more than two pointers, left and right, moving through a list or string, so these words are used in every line that follows."},body:'A few words before we start.\n\n**Code** is instructions for a computer, written in a **programming language**. We use **Python**, which reads almost like English.\n\n- A **list** is an ordered row of items in square brackets: `[2, 3, 1]`.\n- A **string** is text in quote marks: `"eceba"`. Each letter in it is a **character**.\n- Both have an **index** for each item: its position number, counting from **0**.\n\n```python\ns = "eceba"\nleft = 1\nprint(s[left])   # shows: c\nprint(len(s))    # shows: 5\n```\n\n- `s = "eceba"` stores a string in a **variable** called `s`: a name that holds a value, like a labelled box.\n- `left = 1` makes another variable holding 1. Used like this, it\'s a **pointer**: an **integer** (whole number) that holds an index, so it *points at* a position. ☝️ Moving it means adding 1.\n- `s[left]` reads the character at index 1, which is `c` (e is index 0).\n- `len(s)` counts the characters: 5.\n- `print(...)` shows something on screen. Anything after `#` is a **comment**: a note for humans that the computer ignores.\n\nIn this lesson we\'ll always have two pointers, `left` and `right`: the two fingers from the playlist. 👆👆',words:["code","programming language","Python","list","string","character","index","variable","pointer","integer","len","print","comment"],quiz:{q:'`s = "window"` and `right = 3`. What is `s[right]`?',options:["d","n","o"],answer:0,why:"Counting from 0: w(0), i(1), n(2), d(3). So s[3] is d. 'n' is the counting-from-1 trap."}},{emoji:"🧱",title:"Windows: contiguous stretches with two ends",explain:{what:"A window is a contiguous stretch from index left to index right. With both ends inclusive, its length is right − left + 1.",how:"Two pointers mark the ends. Moving right adds an item to the window; moving left removes one. Count items inclusively: right − left + 1.",why:"A contiguous stretch is fully described by its two ends, so the window changes by moving one number at a time, which is what makes the technique fast."},body:'**Contiguous** means *touching, with no gaps*. A contiguous stretch of a list is a **subarray**; of a string, a **substring**.\n- `[2, 3]` is a subarray of `[1, 2, 3]`. `[1, 3]` is **not**: it skips the 2.\n- `"ece"` is a substring of `"eceba"`. `"eea"` is not.\n\nA **window** is the current contiguous stretch, given by two indexes: `left` (start) and `right` (end). These two ends are the window\'s **edges**. In this lesson both ends are **inclusive**: both end items count as inside. So the window is `nums[left]` to `nums[right]`.\n\nHow long is it? Count on an example:\n\n```text\nindex:  0  1  2  3  4\nchar:   e  c  e  b  a\n              ↑     ↑\n           left=2  right=4     window = "eba"\n```\n\nThat\'s indexes 2, 3, 4: **3** items. But 4 − 2 = 2. So:\n\n> **length = right − left + 1**\n\n(Like counting fence posts from post 2 to post 4: three posts.)\n\n**Why two ends are enough:** because the stretch has no gaps, knowing where it starts and ends tells you *everything* about which items are in it. That\'s what makes windows so cheap: moving the window means changing one number.\n\n⚠️ Pick inclusive `[left, right]` at the start and **stick to it**. Some people use *half-open* windows, where the right end is excluded (length right − left). Either works, but mixing them halfway through a solution is a classic source of off-by-one mistakes (being one position too far or too short).',words:["contiguous","subarray","substring","window","edge","inclusive","off-by-one"],quiz:{q:"Inclusive window with `left = 4` and `right = 9`. How many items?",options:["5","9","6"],answer:2,why:"right − left + 1 = 9 − 4 + 1 = 6 (indexes 4, 5, 6, 7, 8, 9). Forgetting the +1 gives 5, the classic off-by-one."}},{emoji:"📈",title:"Big-O: why 'check every substring' hurts",explain:{what:"Big-O labels how work grows with input size n. Checking every substring is O(n²); the variable window will be O(n).",how:"Count the steps for n items: there are n × (n + 1) ÷ 2 substrings (4 + 3 + 2 + 1 = 10 for n = 4), which grows like n × n.",why:"At a million characters, O(n²) takes days while O(n) takes a fraction of a second. That gap is the reason this pattern exists."},body:`Interviewers ask *"how fast is that?"*, but seconds depend on the computer. Programmers instead ask: **when the input grows, how does the work grow?** The answer is written in **Big-O**, with **n** meaning *"how many items in the input"*:

- **O(1)**: a fixed number of steps, whatever n is.
- **O(n)**: about n steps. Double the input, double the work.
- **O(n²)**: about n × n steps. Double the input, four times the work.

The slow way to find "the longest substring with some rule" checks **every** substring. How many are there? Count for \`"abcd"\` (n = 4):

| Length | Substrings | Count |
|---|---|---|
| 1 | \`a\`, \`b\`, \`c\`, \`d\` | 4 |
| 2 | \`ab\`, \`bc\`, \`cd\` | 3 |
| 3 | \`abc\`, \`bcd\` | 2 |
| 4 | \`abcd\` | 1 |
| | **total** | **10** |

That's 4 + 3 + 2 + 1. In general it's n × (n + 1) ÷ 2: 4 × 5 ÷ 2 = 10 ✅. That grows like n × n, so it's **O(n²)**, and that's before counting the work to check each substring.

| n | substrings, n × (n + 1) ÷ 2 | variable window, at most 2 × n moves |
|---|---|---|
| 1,000 | about 500,000 | 2,000 |
| 1 million | about 500 billion (days) | 2 million (a fraction of a second) |
| 1 billion | about 5 × 10¹⁷ (never finishes) | 2 billion (minutes) |

That right-hand column is what we're about to build. 🚀`,words:["Big-O","n","O(1)","O(n)","O(n²)"],quiz:{q:"How many substrings does a 5-character string have?",options:["10","25","15"],answer:2,why:"n × (n + 1) ÷ 2 = 5 × 6 ÷ 2 = 15 (that's 5 + 4 + 3 + 2 + 1). 25 counts like n × n, which overcounts."}},{emoji:"🧠",title:"The window's memory: state and count maps",explain:{what:"The window's state is what you remember about it; a count map (a dictionary from item to how many times it's in the window) is the most common kind.",how:"Adding an item: counts[x] = counts.get(x, 0) + 1. The number of distinct items is len(counts). Each of these is a single step.",why:"With the state kept up to date, you can check whether the window is valid instantly, instead of re-reading the whole window every time."},body:`As the window moves, you don't want to re-read everything inside it. So you keep a **state**: what you remember about the current window. It might be a running sum, or a count of each character.

The most common state is a **count map**: a **dictionary** from each item to how many times it appears in the window. A dictionary stores labelled values in curly brackets; each label is a **key**:

\`\`\`python
counts = {}
counts["e"] = counts.get("e", 0) + 1
counts["c"] = counts.get("c", 0) + 1
counts["e"] = counts.get("e", 0) + 1
print(counts)        # shows: {'e': 2, 'c': 1}
print(len(counts))   # shows: 2
\`\`\`

- \`counts = {}\` starts an empty dictionary.
- \`counts.get("e", 0)\` looks up the key \`"e"\`, but gives **0** if it isn't there yet (instead of crashing). Then we add 1 and store it back. **Adding one item is a single step.**
- After adding e, c, e, the map says: two e's, one c.
- \`len(counts)\` counts the **keys**: 2. That's the number of **distinct** (different) characters in the window, available in one step! 🎯

\`"eceb"\` has 3 distinct characters: e, c and b.

Finally, every problem has a rule. The window is **valid** if it obeys the rule (*"at most 2 distinct characters"*) and **invalid** if it breaks it.

**Why a count map rather than just a list of what's inside?** Because asking *"how many different characters?"* of a list means scanning the whole window, while the count map answers instantly. Keeping the state cheap to update is what keeps the whole technique fast.`,words:["state","count map","dictionary","key","get","distinct","valid"],quiz:{q:"A count map is `{'a': 3, 'b': 1, 'z': 2}`. How many distinct characters are in the window?",options:["6","3","1"],answer:1,why:"Distinct means different: a, b and z, so 3 (that's len(counts), the number of keys). 6 is the total number of characters, counting repeats."}},{emoji:"🦴",title:"The one template",explain:{what:"The template: a for loop moves right to grow the window; an inner while loop moves left to shrink it until valid; then the valid window is used.",how:"Each round: add items[right] to the state; while the rule is broken, remove items[left] from the state and add 1 to left; then record the window if it's the best.",why:"One skeleton covers a whole family of problems. You only change the state and the rule, which makes these questions far less scary."},body:`Every variable-window solution has the same skeleton:

\`\`\`python
def variable_window(items):
    state = {}
    left = 0
    best = 0
    for right in range(len(items)):
        # 1. add items[right] to the state
        # 2. while the window is invalid:
        #        remove items[left] from the state
        #        left += 1
        # 3. the window [left, right] is now valid: record it if it is the best
        pass
    return best
\`\`\`

The words:
- \`def variable_window(items):\` creates a **function**: a named, reusable recipe that takes \`items\` as input.
- A **loop** repeats instructions. \`for right in range(len(items)):\` is a **for loop**: it runs the indented lines once for each value of \`right\`. \`range(n)\` produces 0, 1, ..., n − 1, so \`right\` visits every index.
- \`pass\` means *"do nothing"*; it's a placeholder here, because the comments describe what real code would do.
- \`return best\` hands the answer back.

The three numbered steps are the heart:

1. **Grow** 🌱: each round, the for loop admits one new item on the right. Add it to the state.
2. **Shrink** ✂️: a **while loop** (a loop that repeats *as long as* a condition is true) ejects items from the left until the rule holds again. It must be a \`while\`, not a single \`if\`, because one removal may not be enough.
3. **Use** 📏: the window is valid now, so measure it.

Like a caterpillar 🐛: the head stretches forward every step, and when it's stretched too far, the tail catches up.

Every problem in this lesson is this template with a different **state** (what you track) and **rule** (what makes the window invalid). Learn the skeleton once; fill it in many times.`,words:["template","def","function","loop","for loop","range","pass","return","while loop"],quiz:{q:"Why must the shrink step be a `while` loop rather than a single `if`?",options:["Because one removal may not be enough to make the window valid again","Because while loops are faster","Because if can't change left"],answer:0,why:"Sometimes the window must drop several items before the rule holds (like dropping 'e' and then 'c'). An if would remove only one and leave the window invalid."}},{emoji:"🐍",title:"Example: longest with at most k distinct",explain:{what:"The template filled in for 'longest substring with at most k distinct characters', using a count map as the state.",how:"Add s[right] to counts. While len(counts) > k, lower the count of s[left], delete it if it hits 0, and move left. Then compare right − left + 1 with best.",why:"len(counts) gives the distinct count in one step, and deleting zero counts keeps it truthful, so every check and update is a single step."},body:'Problem: **the longest substring with at most k distinct characters.**\n\n```python\ndef longest_at_most_k(s, k):\n    counts = {}\n    left = 0\n    best = 0\n    for right in range(len(s)):\n        ch = s[right]\n        counts[ch] = counts.get(ch, 0) + 1\n        while len(counts) > k:\n            out = s[left]\n            counts[out] -= 1\n            if counts[out] == 0:\n                del counts[out]\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n\nprint(longest_at_most_k("eceba", 2))   # shows: 3\n```\n\nThe answer 3 is the substring `"ece"`. Line by line:\n\n- `counts = {}` is the state. `len(counts)` will be the number of distinct characters.\n- `for right in range(len(s)):` grows the window one character at a time. `ch = s[right]` is the newcomer.\n- `counts[ch] = counts.get(ch, 0) + 1` adds it to the count map.\n- `while len(counts) > k:` checks the rule. `>` means "is greater than": more than k distinct means **invalid**.\n- Inside: `out = s[left]` is the leftmost character. `counts[out] -= 1` lowers its count (`-=` subtracts).\n- `if counts[out] == 0:` (`if` means "only when this is true"; `==` means "is equal to") then `del counts[out]` **deletes** the key. ⚠️ This matters: otherwise the map would still list a character with count 0, and `len(counts)` would count a character that\'s no longer in the window.\n- `left += 1` moves the left edge on (`+=` adds).\n- After the loop, the window is valid, so `right - left + 1` is a legal length. `max` keeps the bigger of the two.',words:[">","-=","if","==","del","+=","max"],quiz:{q:"What goes wrong if you forget `del counts[out]` when a count reaches 0?",options:["len(counts) counts characters that have left the window, so the window shrinks too much","Nothing","The program prints the map"],answer:0,why:"A key with count 0 still counts towards len(counts). The code would think the window has more distinct characters than it really does and shrink needlessly."}},{emoji:"🧭",title:"Trace: 'eceba' with at most 2 distinct",explain:{what:"A full trace of longest_at_most_k on 'eceba' with k = 2, showing the state, every shrink step and the best length.",how:"Each row adds the new character, then removes from the left while there are more than 2 distinct (deleting zero counts), then records the valid length.",why:"It shows why the shrink must be a loop (row 3 needs two removals) and that recording after shrinking only ever measures valid windows."},body:`\`longest_at_most_k("eceba", 2)\`, every step:

\`\`\`text
index: 0 1 2 3 4
char:  e c e b a
\`\`\`

| right (char) | state after adding | shrink steps | left | window | length | best |
|---|---|---|---|---|---|---|
| 0 (e) | {e:1} | none | 0 | "e" | 1 | 1 |
| 1 (c) | {e:1, c:1} | none | 0 | "ec" | 2 | 2 |
| 2 (e) | {e:2, c:1} | none | 0 | "ece" | 3 | **3** |
| 3 (b) | {e:2, c:1, b:1} (3 distinct!) | remove e → {e:1, c:1, b:1}, left 1; still 3: remove c → 0, delete → {e:1, b:1}, left 2 | 2 | "eb" | 2 | 3 |
| 4 (a) | {e:1, b:1, a:1} (3 distinct!) | remove e → 0, delete → {b:1, a:1}, left 3 | 3 | "ba" | 2 | 3 |

Answer: **3** ("ece"). 🎉

Two things to notice:

1. **Row 3 needed two removals.** Removing the first \`e\` only lowered its count from 2 to 1; e was still in the window, so still 3 distinct. Only when \`c\` left (count 0, deleted) did the rule hold. This is exactly why the shrink is a \`while\`.
2. **The length was always recorded *after* the shrink**, when the window had at most 2 distinct characters. We never measured an illegal window.

Count the pointer moves: \`right\` moved **5** times; \`left\` moved **3** times (twice in row 3, once in row 4). Total **8**. Remember that number for the next bite.`,words:[],quiz:{q:'Trace `longest_at_most_k("aabcc", 1)`. What does it return?',options:["1","3","2"],answer:2,why:"'aa' gives length 2. At 'b', both a's are removed. At the first 'c', the b is removed. Then 'cc' gives length 2 again. Best is 2."}},{emoji:"⏱️",title:"Why a loop inside a loop is still O(n)",explain:{what:"The argument that the template is O(n) despite its nested loop: right adds each item once, left removes each item at most once.",how:"Right moves n times. Left only moves forward and never passes right + 1, so it moves at most n times in total. That's at most 2 × n moves, each with O(1) state work.",why:"It lets you confidently claim O(n), and it reveals the hidden requirement: every state update must be a single step, or the bound collapses."},body:`A while loop inside a for loop *looks* like O(n²). But don't count the loops; **count the pointer moves**:

- **\`right\`** advances exactly once per round of the for loop. So **each item is added to the state exactly once**: n additions.
- **\`left\`** only ever moves to the **right**, and it can never pass \`right + 1\` (at worst, the window becomes empty). So across the *whole run*, left moves at most n times: **each item is removed at most once**.
- **Total pointer movement is at most 2 × n**, however the moves are spread out. One round might shrink by 5, another by 0, but the total is capped.

On \`"eceba"\`: right moved 5 times, left moved 3 times: **8 moves**, below 2 × 5 = 10. ✅

This style of reasoning is called **amortised**: averaged over the whole run. A single step might do a lot of work, but the *total* over all steps is small. Like a monthly phone bill: one day you make ten calls, another day none, but the month's total is what matters. 📱

\`\`\`text
A truly O(n²) nested loop: the inner pointer RESTARTS each round
   round 1: ■ ■ ■ ■ ■
   round 2: ■ ■ ■ ■ ■     ... n rounds × n steps

Sliding window: left only creeps forward, never back
   left: ■ → → ■ ■ → ■    at most n moves in TOTAL
\`\`\`

**There's one condition:** each state update must itself be **O(1)**, a single step. Adding to a dictionary, subtracting a count and \`len(counts)\` all are. If any update secretly cost n steps, 2 × n moves would become 2 × n × n work. More on that trap next.`,words:["amortised"],quiz:{q:"On a string of 1,000 characters, what's the most the left pointer can move in total?",options:["About 1,000,000","About 1,000","About 500,000"],answer:1,why:"Left only moves forward and can't pass right + 1, so at most about n = 1,000 moves across the WHOLE run. A million would need it to restart every round, which it never does."}},{emoji:"🐌",title:"The trap: a slow check ruins everything",explain:{what:"The trap of checking the window by rebuilding it (for example len(set(s[left:right + 1]))) instead of updating the state.",how:"A rebuilt slice or set touches every item in the window, up to n steps per check. Over up to 2 × n checks that's O(n²). A count map updates in one step instead.",why:"The O(n) argument assumes O(1) updates. A slow check gives correct answers but silently turns the solution back into O(n²)."},body:`Imagine checking the rule by rebuilding the window's contents every time:

\`\`\`python
s = "eceba"
left, right = 0, 2
distinct = len(set(s[left:right + 1]))
print(distinct)   # shows: 2
\`\`\`

- \`s[left:right + 1]\` is a **slice**: a copy of the characters from left to right (the end number is excluded, hence the + 1). Here, \`"ece"\`.
- \`set(...)\` builds a **set**: a collection that keeps each item only once, so \`{'e', 'c'}\`.
- \`len\` counts it: 2 distinct.

It gives the right answer! But look at the cost: copying the slice and building the set touch **every character in the window**, up to n steps, and this happens on **every** check. So instead of 2 × n single steps, you do up to 2 × n checks costing up to n each: **O(n²)** again. 😱

| n | count map (O(1) per check) | rebuilt set (up to n per check) |
|---|---|---|
| 1,000 | about 2,000 steps | up to about 2 million |
| 1 million | about 2 million | up to about 2 × 10¹² (days) |

The same trap appears as \`sum(nums[left:right + 1])\` for a running sum. The cure is always the same: **keep the state up to date with one small change per move**, never rebuild it.

> **Rule:** the window is O(n) only if every state update is O(1).

That's why the count map, with \`len(counts)\` and deleted zero keys, is the usual state for "distinct" problems. 🗝️`,words:["slice","set"],quiz:{q:"Your window code is correct, but every round it runs `sum(nums[left:right + 1])`. What's the cost?",options:["Still O(n)","O(n²), because each sum re-adds up to n items","O(1)"],answer:1,why:"Each sum walks the whole window. Doing that every round brings back n × n work. Keep a running sum and adjust it by one add and one remove."}},{emoji:"📏",title:"Longest vs shortest: where to record",explain:{what:"Where to record the answer: after the shrink loop for longest problems, inside it (before each removal) for shortest problems.",how:"Longest: shrink while invalid, so the window is valid after the loop; record there. Shortest: shrink while valid, so the window is valid at the top of each loop round; record there, then remove.",why:"Recording must happen at a moment the window is guaranteed valid. In the wrong place you measure illegal windows and get wrong answers despite correct state."},body:`This is the detail that separates working solutions from *almost*-working ones. 🎯

**Longest problems** (*"longest window that obeys the rule"*), like the one we just traced:
- The rule is something like *"at most k distinct"*. The window becomes **invalid by growing**.
- The shrink loop runs **while the window is invalid**.
- So **after** the shrink loop, the window is **guaranteed valid**. That's the moment to measure a longest-valid candidate.
- Inside the loop the window is invalid, so measuring there would count illegal windows.

**Shortest problems** (*"shortest window that obeys the rule"*) are the mirror image:
- The rule is something like *"sum at least target"*. The window becomes **valid by growing**.
- So the shrink loop runs **while the window is valid**, trying to make it smaller.
- The window is valid **before** each removal, and becomes invalid when you shrink one step too far.
- So you record each valid size **inside the loop, just before removing the left item**. After the loop, you'd be measuring a window that has just become invalid.

| | Longest problem | Shortest problem |
|---|---|---|
| shrink while... | invalid | valid |
| window valid... | after the loop | inside the loop, before each removal |
| record... | **after** the shrink loop | **inside** it, first thing |

**The one-question check:** *"Is my window valid on the line where I record?"* If not, move the line. Getting this wrong gives off-by-one or plain wrong answers, **even when your state tracking is perfect**. 🧐`,words:[],quiz:{q:"In a 'shortest subarray with sum at least target' problem, when is the window guaranteed valid?",options:["Inside the shrink loop, just before removing the left item","After the shrink loop finishes","Before adding the right item"],answer:0,why:"The loop runs while the sum is at least the target, so at the top of each loop round the window is valid. After the loop, the last removal has just made it invalid."}},{emoji:"🐍",title:"Shortest subarray with sum at least target",explain:{what:"The template for a shortest problem: grow a running sum, and while it's at least the target, record the length, then shrink.",how:"best starts at infinity. For each right, add nums[right]; while window_sum >= target, set best = min(best, length), subtract nums[left] and move left. Return 0 if nothing worked.",why:"Recording before each removal measures only valid windows. It relies on all numbers being positive, so that shrinking always lowers the sum."},body:'```python\ndef shortest_sum_at_least(nums, target):\n    window_sum = 0\n    left = 0\n    best = float("inf")\n    for right in range(len(nums)):\n        window_sum += nums[right]\n        while window_sum >= target:\n            best = min(best, right - left + 1)\n            window_sum -= nums[left]\n            left += 1\n    return 0 if best == float("inf") else best\n\nprint(shortest_sum_at_least([2, 3, 1, 2, 4, 3], 7))   # shows: 2\n```\n\nThe answer 2 is the subarray `[4, 3]`. Line by line:\n\n- The state here is just a number, `window_sum`, the sum of the window.\n- `best = float("inf")` starts at **infinity**, a value bigger than any number, so any real length will beat it.\n- `window_sum += nums[right]` grows the window.\n- `while window_sum >= target:` (`>=` means "is at least") means *"while valid"*.\n- Inside, we **first record** the current length with `min` (keep the smaller), **then** remove `nums[left]` and move left.\n- `return 0 if best == float("inf") else best`: if best is still infinity, no window ever worked, so return 0.\n\n**One big condition:** this only works when all numbers are **positive** (above zero). Then adding an item always raises the sum and removing one always lowers it, so the rule behaves predictably. With **negative** numbers, removing an item could *raise* the sum, and the template\'s logic breaks.\n\n**Minimum window substring** (the shortest substring of `s` containing all the characters of `t`) is the same shortest-problem shape. The state is a count map of what\'s still needed, plus a number called `formed` counting how many required characters are fully satisfied. The window is valid when `formed` equals the number of distinct required characters, and you record inside the shrink loop, exactly as above. 🧩',words:["infinity",">=","min","positive","minimum window substring"],quiz:{q:"Why does shortest_sum_at_least need all numbers to be positive?",options:["Because Python can't add negative numbers","Because infinity is positive","So that adding always raises the sum and removing always lowers it, making shrink decisions reliable"],answer:2,why:"With negatives, removing an item could raise the sum, so 'shrink while valid' no longer means what we think. Positive numbers keep the rule predictable."}},{emoji:"🧭",title:"Trace: the shortest window by hand",explain:{what:"A full trace of shortest_sum_at_least on [2, 3, 1, 2, 4, 3] with target 7, plus what goes wrong if the record line is misplaced.",how:"Each row adds the new value; while the sum is at least 7, record the length, then remove from the left. A misplaced version records after the loop and measures invalid windows.",why:"Seeing the sum above 7 at each record and below 7 after the final removal makes the placement rule concrete, and the wrong version's answer of 1 shows the cost of getting it wrong."},body:`\`shortest_sum_at_least([2, 3, 1, 2, 4, 3], 7)\`, every step:

| right (value) | sum after adding | inside the while loop (record, then remove) | left after | best |
|---|---|---|---|---|
| 0 (2) | 2 | not valid, no loop | 0 | inf |
| 1 (3) | 5 | not valid | 0 | inf |
| 2 (1) | 6 | not valid | 0 | inf |
| 3 (2) | 8 | record 3 − 0 + 1 = 4; remove 2 → sum 6, stop | 1 | 4 |
| 4 (4) | 10 | record 4 − 1 + 1 = 4; remove 3 → sum 7; still valid: record 4 − 2 + 1 = 3; remove 1 → sum 6, stop | 3 | 3 |
| 5 (3) | 9 | record 5 − 3 + 1 = 3; remove 2 → sum 7; still valid: record 5 − 4 + 1 = 2; remove 4 → sum 3, stop | 5 | **2** |

Answer: **2** (\`[4, 3]\`). 🎉

Check every "record": at that moment the sum was **at least 7**. And right after the **last** removal in each row, it was **below 7** (6, 6, 3). If we recorded after the loop, we'd be measuring those invalid windows.

**What if a friend puts the record line after the while loop instead?** At right = 0, the window \`[2]\` has sum 2 (not valid), but they record length 1 anyway. Their version returns **1**, which is wrong. ❌ The correct answer is 2.

\`\`\`text
friend's version: records AFTER the loop
  right=0: sum 2, never valid, but records length 1  → best = 1  ✗
\`\`\`

Same state tracking, same pointers, one line in the wrong place, wrong answer. That's why the placement rule matters so much.`,words:[],quiz:{q:"In row right = 4, why is length 4 recorded before length 3?",options:["Because shorter windows are always recorded last","Because left starts at 4","Because the window [3, 1, 2, 4] (sum 10) is valid first; after removing 3 it's still valid at length 3"],answer:2,why:"Inside the loop we record, then shrink, then check again. The window shrinks from 4 items to 3 while staying valid, recording each, until removing the 1 drops the sum to 6."}},{emoji:"🔒",title:"The hidden requirement: a monotonic rule",explain:{what:"A monotonic rule only changes in one direction as the window changes: for 'at most k distinct', every smaller window inside a valid window is also valid.",how:"Check: does removing items always move the window towards valid (or, for shortest problems, does adding always move it towards valid)? If yes, the template works.",why:"The shrink loop assumes moving left pushes the window towards valid. Only a monotonic rule guarantees that, so the template is only correct for monotonic rules."},body:`The template quietly assumes something about the rule. It must be **monotonic**: a rule that only ever changes in **one direction** as the window changes.

For longest problems, that means: **if a window is valid, every smaller window inside it is valid too.** Then shrinking can only *fix* an invalid window, never break a valid one.

- ✅ *"At most 2 distinct"* is monotonic: removing items can **never add** a new distinct value. If \`"ece"\` has at most 2, so does \`"ec"\` or \`"e"\`.
- ✅ *"Sum at least 7, all numbers positive"* is monotonic the **other** way: if a window is valid, every **bigger** window around it is valid too (adding positives only raises the sum). That's why it's a shortest problem: grow to become valid, shrink while still valid.
- ❌ *"Sum at least 7"* with **negative** numbers: removing an item might raise or lower the sum. No direction is guaranteed.

**Why does this matter?** The shrink loop's whole logic is *"keep moving left until things are fine"*. That only makes sense if moving left pushes the window **towards** valid. With a monotonic rule, it does, every time. Without one, the window can't tell which way to go.

\`\`\`text
"at most 2 distinct" (monotonic):
  too many distinct → shrink → fewer or same distinct → eventually valid ✅

some non-monotonic rule:
  invalid → shrink → still invalid? now valid? invalid the OTHER way? 🤷
\`\`\`

Next, a famous rule that is **not** monotonic, and the clever trick that rescues it. 🦸`,words:["monotonic","negative"],quiz:{q:"Which rule is monotonic (shrinking never breaks a valid window)?",options:["Exactly 3 distinct characters","At most 3 distinct characters","Sum equals 10, with negative numbers allowed"],answer:1,why:"Removing characters can never add a distinct one, so 'at most 3' stays true as you shrink. 'Exactly 3' can be broken by shrinking (dropping to 2)."}},{emoji:"🎯",title:"Why 'exactly k' breaks the template",explain:{what:"Why a single sliding window can't directly handle 'exactly k distinct': the rule can be broken in two directions (too many or too few).",how:"Too many distinct means shrink; but shrinking can drop below k, where the fix would be to grow. The window can't tell which way to move.",why:"Recognising a non-monotonic rule stops you writing a template that silently fails, and points you to the subtraction trick instead."},body:`New question: **how many subarrays have exactly k distinct values?**

Try the template with the rule *"exactly k distinct"* and watch it get confused:

- If a window has **too many** distinct values, you must shrink. ✂️
- But shrinking can **overshoot** to **fewer than k**.
- And from "fewer than k", the fix is to **grow**, not shrink. 🌱

So when the window is invalid, it can't tell whether to shrink or grow. "Exactly k" is **not monotonic**: a valid window can contain smaller windows that are invalid (too few distinct values).

Concrete example with k = 2 on \`[1, 2, 1, 2, 3]\`:

\`\`\`text
window [1, 2, 1, 2, 3]: 3 distinct → too many → must shrink
shrink to [2, 3]:        2 distinct → valid ✅
shrink to [3]:           1 distinct → too few → now it needs to GROW ❌
\`\`\`

A single window, moving its two edges only forward, can't handle a rule that's broken in **both** directions.

But "at most k" *is* monotonic, and we already have a perfect template for it. The trick in the next bite: describe "exactly k" using two "at most" questions. 🪄`,words:[],quiz:{q:"Why can't one window solve 'exactly k distinct' directly?",options:["Because the rule isn't monotonic: shrinking can overshoot to fewer than k, where the fix is to grow, not shrink","Because k must be 1","Because count maps can't count to k"],answer:0,why:"A window that's too big must shrink, but shrinking can make it too small, which needs growing. The template only knows how to shrink until valid."}},{emoji:"➖",title:"The subtraction trick",explain:{what:"Exactly k = at_most(k) − at_most(k − 1), where at_most counts windows with at most that many distinct values.",how:"Count with the template: after shrinking, every window ending at right and starting from left to right is valid, so add right − left + 1 to a total. Do it for k and k − 1 and subtract.",why:"Windows with at most k distinct split into 'exactly k' and 'at most k − 1', so subtracting leaves exactly the windows wanted, using only the monotonic template."},body:`Here's the clever idea. Every window with **at most k** distinct values falls into exactly one of two groups:
- it has **exactly k** distinct values, or
- it has **at most k − 1** distinct values.

\`\`\`text
windows with at most k distinct
  = windows with exactly k distinct + windows with at most k - 1 distinct
so
exactly(k) = at_most(k) - at_most(k - 1)
\`\`\`

Like counting students: *(students aged 18 or under) − (students aged 17 or under) = students aged exactly 18*. 🎂

Both "at most" counts use the monotonic template, so both work perfectly. The difference is **exactly** the windows with precisely k distinct values.

**But how do you *count* windows with the template?** Here's the key fact: once the window \`[left, right]\` is valid, **every window that ends at \`right\` and starts anywhere from \`left\` to \`right\` is also valid**. They're smaller windows inside a valid one, and the rule is monotonic.

How many are there? One for each start position from left to right: **right − left + 1**.

\`\`\`text
valid window ending at right=4, left=2:   [ . . X X X ]
windows ending at 4: start 2 → [X X X]
                     start 3 →   [X X]
                     start 4 →     [X]          → 4 − 2 + 1 = 3 windows
\`\`\`

So at every step, instead of taking a maximum, you **add right − left + 1** to a running total. Every window ends somewhere, so this counts each valid window exactly once. ✅`,words:["at_most"],quiz:{q:"A list has 20 subarrays with at most 3 distinct values and 14 with at most 2. How many have exactly 3?",options:["6","34","14"],answer:0,why:"exactly(3) = at_most(3) − at_most(2) = 20 − 14 = 6. Adding them (34) double-counts; 14 is the at-most-2 group itself."}},{emoji:"🐍",title:"Code: counting exactly k",explain:{what:"Code for counting subarrays with exactly k distinct values: count_at_most uses the template and adds right − left + 1 each step; count_exactly subtracts two calls.",how:"count_at_most grows, shrinks while more than k distinct, then adds the number of valid windows ending at right. count_exactly returns count_at_most(k) − count_at_most(k − 1).",why:"It reuses the proven O(n) template twice, so counting 'exactly k' stays O(n) instead of checking every subarray in O(n²)."},body:`\`\`\`python
def count_at_most(nums, k):
    counts = {}
    left = 0
    total = 0
    for right in range(len(nums)):
        counts[nums[right]] = counts.get(nums[right], 0) + 1
        while len(counts) > k:
            counts[nums[left]] -= 1
            if counts[nums[left]] == 0:
                del counts[nums[left]]
            left += 1
        total += right - left + 1
    return total

def count_exactly(nums, k):
    return count_at_most(nums, k) - count_at_most(nums, k - 1)

print(count_at_most([1, 2, 1, 2, 3], 2), count_at_most([1, 2, 1, 2, 3], 1))   # shows: 12 5
print(count_exactly([1, 2, 1, 2, 3], 2))                                     # shows: 7
\`\`\`

- \`count_at_most\` is the **same template** as \`longest_at_most_k\`: add the newcomer to the count map, shrink while there are more than k distinct (deleting zero counts), then use the valid window.
- The only change is step 3: \`total += right - left + 1\` **adds the number of valid windows ending at right**, instead of taking a maximum.
- \`count_exactly\` calls it twice and subtracts.

**Cost:** each call is O(n) (the same 2 × n pointer-move argument), and two calls is still O(n). 🎉 Compare with checking all n × (n + 1) ÷ 2 subarrays one by one: O(n²).

Try it on a tiny case in your head: \`[1, 1, 2]\` with k = 2.
- at_most(2): every subarray has at most 2 distinct, and there are 3 × 4 ÷ 2 = **6**.
- at_most(1): \`[1]\`, \`[1]\`, \`[1, 1]\`, \`[2]\` = **4**.
- exactly 2: 6 − 4 = **2**. They are \`[1, 2]\` and \`[1, 1, 2]\`. ✅`,words:[],quiz:{q:"How many subarrays of `[5, 5, 5]` have exactly 1 distinct value?",options:["3","0","6"],answer:2,why:"at_most(1) = all 3 × 4 ÷ 2 = 6 subarrays (they're all made of 5s); at_most(0) = 0. So exactly 1 = 6 − 0 = 6. Answering 3 counts only single items."}},{emoji:"🧭",title:"Trace: count_at_most([1, 2, 1, 2, 3], 2)",explain:{what:"A full trace of count_at_most on [1, 2, 1, 2, 3] with k = 2 (total 12), combined with at_most(1) = 5 to get exactly 2 = 7.",how:"Each row adds the value, shrinks while more than 2 distinct, then adds right − left + 1 to the total. Subtract the k = 1 count and check by listing.",why:"Listing the 7 windows by hand confirms the subtraction trick, so you can trust it in an interview and explain it with a concrete example."},body:'| right (value) | state | shrink | left | windows ending here, right − left + 1 | running total |\n|---|---|---|---|---|---|\n| 0 (1) | {1:1} | none | 0 | 1 | 1 |\n| 1 (2) | {1:1, 2:1} | none | 0 | 2 | 3 |\n| 2 (1) | {1:2, 2:1} | none | 0 | 3 | 6 |\n| 3 (2) | {1:2, 2:2} | none | 0 | 4 | 10 |\n| 4 (3) | {1:2, 2:2, 3:1} | remove 1 (left 1), remove 2 (left 2), remove 1 → 0, delete (left 3): {2:1, 3:1} | 3 | 2 | **12** |\n\nSo `count_at_most(..., 2)` = **12**.\n\nLook at the last row: three removals before the window `[2, 3]` was valid. Then the windows ending at index 4 are `[2, 3]` and `[3]`: right − left + 1 = 4 − 3 + 1 = 2. ✅\n\n`count_at_most(..., 1)` works out to **5**: only single-value runs count, which here are just the five single items `[1]`, `[2]`, `[1]`, `[2]`, `[3]` (no two neighbours are equal).\n\nSo **exactly 2 distinct = 12 − 5 = 7**. Let\'s check by listing them all:\n\n```text\n[1,2]  [2,1]  [1,2]  [2,3]  [1,2,1]  [2,1,2]  [1,2,1,2]   → 7 ✅\n```\n\nThe trick and the hand-made list agree. 🎉 And we never had to handle the confusing "exactly" rule directly; we only ever ran the friendly, monotonic "at most" template.',words:[],quiz:{q:"In the trace, why is 4 added at right = 3?",options:["Because the value is 2","Because the valid window is indexes 0 to 3, so 4 windows end at index 3: right − left + 1 = 3 − 0 + 1","Because there are 4 distinct values"],answer:1,why:"left is still 0, so windows ending at 3 can start at 0, 1, 2 or 3: four of them, all valid (only 1s and 2s)."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Recording in the wrong place.** Longest problems record **after** the shrink loop; shortest problems record **inside** it, before removing. **Fix:** ask *"is my window valid on this line?"*\n2. **Not deleting zero counts.** Leaving `{"e": 0}` in the map makes `len(counts)` overstate the distinct count, so the window shrinks too much. **Fix:** `if counts[x] == 0: del counts[x]`.\n3. **Off-by-one on length.** With an inclusive window, the length is `right - left + 1`. **Why it happens:** mixing inclusive `[left, right]` with half-open `[left, right)` halfway through. **Fix:** choose inclusive at the start and stick to it.\n4. **State updates that aren\'t O(1).** Rebuilding a set of the window or summing a slice inside the loop quietly makes it O(n²). **Fix:** update the state by one small change per move.\n5. **Using the template on a non-monotonic rule.** "Exactly k" and "sum equals target with negative numbers" can\'t be solved by one shrink-when-invalid window. **Fix:** use the subtraction trick, or **prefix sums** (a list of running totals from the start, so any stretch\'s sum is one subtraction).\n6. **Using `if` instead of `while` for the shrink.** One removal may not be enough. **Fix:** always a loop. 🔁',words:["prefix sum"],quiz:{q:"A teammate's shrink step uses `if len(counts) > k:` instead of `while`. What can go wrong?",options:["Nothing, it's equivalent","It removes only one item, so the window can stay invalid and invalid lengths get recorded","It runs forever"],answer:1,why:"Sometimes several removals are needed (like 'eceb' needing two). With if, the window may still have too many distinct values when you record it."}},{emoji:"🎤",title:"How this shows up in interviews",body:`You'll meet this as: **Longest Substring Without Repeating Characters**, **Longest Substring with At Most K Distinct Characters**, **Fruit Into Baskets** (at most 2 distinct, in disguise), **Minimum Size Subarray Sum**, **Minimum Window Substring**, **Longest Repeating Character Replacement**, and **Subarrays with K Different Integers** (the exactly-k trick).

**Say out loud:**

- *"The answer is a contiguous range and the rule is monotonic, so I'll grow with right and shrink with left while the window is invalid."*
- *"My state is a count map, and the number of distinct characters is the size of the map. Each update is O(1)."*
- *"It's O(n) even with the nested while, because each index is added once and removed at most once: at most 2n pointer moves."*
- *"This is a longest problem, so I record after shrinking, when the window is valid."* Or: *"This is a shortest problem, so I record inside the loop before each removal."*
- *"Exactly k isn't monotonic, so I'll compute at most k minus at most k − 1."*

**Follow-ups to expect:**

| They ask | You say |
|---|---|
| "What if the numbers can be negative?" | The sum-based window breaks; use prefix sums with a dictionary. |
| "How much extra memory?" | O(k), or O(size of the **alphabet**: the set of possible characters) for the count map. |
| "Can you return the window itself, not just its length?" | Store left and right whenever you update best. |

Saying *why* (monotonic, 2n moves, valid at the record line) is what turns a correct answer into a great one. 🌟`,words:["alphabet"],quiz:{q:"The interviewer asks how to return the actual best window, not just its length. Best answer?",options:["Whenever best improves, also save the current left and right","Run the whole thing again backwards","It's impossible with a sliding window"],answer:0,why:"At the moment best is updated, left and right describe exactly that window. Saving them costs O(1) and lets you slice out the answer at the end."}},{emoji:"🏁",title:"Recap: grow, shrink, record",body:`- 🦴 **Template:** for each right, **add** to the state; **while invalid**, remove \`items[left]\` and advance left; then **use** the valid window.
- ⏱️ **O(n) despite the nested loop:** right adds each item **once**; left only moves right and never passes right + 1, so each item is removed **at most once**. At most **2 × n** moves.
- ⚠️ That bound holds **only if each state update is O(1)**: count maps yes, rebuilt sets or slices no.
- 📏 **Longest** problems record **after** the shrink loop, when the window is guaranteed valid.
- ✂️ **Shortest** problems record **inside** the shrink loop, just **before** removing \`items[left]\`, because shrinking too far makes the window invalid.
- 🔒 The template needs a **monotonic** rule: "at most k distinct" works because shrinking never increases the distinct count.
- ➖ **"Exactly k" isn't monotonic**: compute **at_most(k) − at_most(k − 1)**, adding **right − left + 1** windows at each step.
- 📐 Use an **inclusive** window and length **right − left + 1**, consistently.

Next up: the **✅ Check** step. Slide in! 🛝`,words:[],quiz:{q:"Which statement is correct?",options:["Shortest problems record after the shrink loop","The template is O(n²) because of the nested loop","Exactly k = at_most(k) − at_most(k − 1), because 'exactly k' isn't monotonic"],answer:2,why:"That's the subtraction trick and its reason. Shortest problems record inside the loop, and the nested loop is still O(n) thanks to the 2 × n moves argument."}}],glossary:[{term:"variable-size sliding window",meaning:"A window over a list that grows until a rule is broken and shrinks until the rule holds again, instead of having a fixed length."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"An ordered row of items, written in Python with square brackets, like [2, 3, 1]."},{term:"string",meaning:'Text in a program, written in quote marks, like "eceba".'},{term:"character",meaning:"A single letter, digit, space or symbol inside a string."},{term:"index",meaning:"An item's position number in a list or string, counting from 0."},{term:"variable",meaning:"A name that holds a value, like a labelled box. In left = 1, the variable left holds 1."},{term:"pointer",meaning:"Here, a whole-number variable holding an index, like left or right."},{term:"integer",meaning:"A whole number with no decimal part, such as 0, 3 or -7."},{term:"len",meaning:'A Python tool that counts items: len("eceba") is 5, and len of a dictionary counts its keys.'},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"contiguous",meaning:"Touching, with no gaps. Items at positions 2, 3 and 4 are contiguous."},{term:"subarray",meaning:"A contiguous stretch of a list. [2, 3] is a subarray of [1, 2, 3]; [1, 3] is not."},{term:"substring",meaning:'A contiguous run of characters inside a string. "ece" is a substring of "eceba".'},{term:"window",meaning:"The current contiguous stretch being looked at, from index left to index right."},{term:"edge",meaning:"One end of a window: the left edge (where it starts) or the right edge (where it ends)."},{term:"inclusive",meaning:"Counting both end points as inside. A window from 2 to 4 inclusive holds positions 2, 3 and 4."},{term:"off-by-one",meaning:"A mistake where a count or position is one too many or one too few."},{term:"Big-O",meaning:"A short way of writing how work grows with input size, such as O(1), O(n) or O(n²)."},{term:"n",meaning:"Shorthand for 'how many items are in the input'."},{term:"O(1)",meaning:"'Constant': a fixed amount of work, however many items there are."},{term:"O(n)",meaning:"'Linear': the work grows in step with the number of items. Twice the items, twice the work."},{term:"O(n²)",meaning:"'Quadratic': the work grows like n × n. Twice the items, four times the work."},{term:"state",meaning:"What you remember about the current window, such as a running sum or a count of each item, so you don't re-read it."},{term:"count map",meaning:'A dictionary from each item to how many times it appears in the window, like {"e": 2, "c": 1}.'},{term:"dictionary",meaning:'A collection of labelled values in curly brackets, like {"e": 2}. You look a value up by its label.'},{term:"key",meaning:'The label in a dictionary that you use to look up a value. In {"e": 2}, the key is "e".'},{term:"get",meaning:'A dictionary tool that looks up a key but gives a fallback instead of failing: counts.get("x", 0) gives 0 if "x" is missing.'},{term:"distinct",meaning:'Different from each other. "eceb" has 3 distinct characters: e, c and b.'},{term:"valid",meaning:"Obeying the problem's rule. A window that breaks the rule is invalid."},{term:"template",meaning:"A reusable skeleton of code that you fill in differently for each problem."},{term:"def",meaning:"The Python word that starts creating a function, as in def longest_at_most_k(s, k):"},{term:"function",meaning:"A named, reusable recipe of instructions. It takes inputs and hands back a result."},{term:"loop",meaning:"Code that repeats the same instructions several times."},{term:"for loop",meaning:"A loop written for x in something: that runs the indented lines once for each value."},{term:"range",meaning:"A Python tool that produces whole numbers in order: range(3) gives 0, 1, 2."},{term:"pass",meaning:"Python's word for 'do nothing here', used as a placeholder."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"while loop",meaning:"A loop that keeps repeating as long as a condition is true."},{term:">",meaning:"Python's 'is greater than' check: 3 > 2 is true."},{term:"-=",meaning:"Shorthand for 'subtract this from what's already there'. x -= 1 means x = x - 1."},{term:"if",meaning:"Python's word for 'only do the indented lines below when this is true'."},{term:"==",meaning:"Python's 'is equal to' check. A single = stores a value instead."},{term:"del",meaning:`Python's word for deleting something, such as removing a key from a dictionary: del counts["e"].`},{term:"+=",meaning:"Shorthand for 'add this to what's already there'. left += 1 means left = left + 1."},{term:"max",meaning:"A Python tool that gives back the biggest of its inputs: max(2, 3) is 3."},{term:"amortised",meaning:"Averaged over the whole run: one step may do a lot of work, but the total over all steps stays small."},{term:"slice",meaning:"A copy of part of a list or string, written s[start:stop]; the stop position itself is left out."},{term:"set",meaning:"A collection that keeps each item only once, written like {'e', 'c'}."},{term:"infinity",meaning:'A value bigger than any number. In Python, float("inf").'},{term:">=",meaning:"Python's 'is at least' check: 7 >= 7 is true."},{term:"min",meaning:"A Python tool that gives back the smallest of its inputs: min(4, 3) is 3."},{term:"positive",meaning:"Greater than zero, like 2 or 7."},{term:"minimum window substring",meaning:"A classic problem: find the shortest substring of one string that contains all the characters of another."},{term:"monotonic",meaning:"Changing in only one direction. Here: if a window is valid, every smaller window inside it is valid too (or, for shortest problems, every bigger one)."},{term:"negative",meaning:"Less than zero, like -3."},{term:"at_most",meaning:"The helper that counts windows with at most k distinct values. exactly(k) = at_most(k) - at_most(k - 1)."},{term:"prefix sum",meaning:"A running total from the start of a list up to each position. Any stretch's sum is then one subtraction."},{term:"alphabet",meaning:"The set of all characters that could appear, such as the 26 lowercase letters."}]};export{e as default};
