const e={id:"bigo-amortised-recurrences-python-costs",unitId:"big-o-analysis",order:4,title:"Amortised cost, recurrences and what Python built-ins really cost",summary:"Three places trip up complexity analysis: operations that are usually cheap but occasionally expensive, recursive functions, and Python built-ins that look free but hide a loop. This lesson explains amortised cost using list.append, shows how to read a recursive function as a recurrence and solve it with a recursion tree, and lists what common Python operations really cost. Each idea is traced by hand on a small example.",keyPoints:["Amortised O(1): a single operation can be O(n), but any sequence of n operations costs O(n) in total. list.append is the standard example because capacity grows by a proportion, so full copies are rare.","Amortised is a guarantee over any sequence of operations; average case is an expectation over typical inputs. Dict lookup is average O(1); list.append is amortised O(1).","Recursive time = number of calls times work per call (excluding the recursive calls); recursive space = maximum depth times frame size, plus anything allocated.","T(n) = T(n/2) + O(1) is O(log n) (binary search); T(n) = 2T(n/2) + O(n) is O(n log n) (merge sort: log n levels, O(n) per level); T(n) = 2T(n-1) + O(1) is O(2^n).","Hidden O(n): x in list, list.pop(0), list.insert(0, x), slicing, min, max, sum, list.index, list.count, and string += in a loop.","Fixes: a set for membership (average O(1)) and collections.deque with popleft for O(1) removal from the front.","sorted() and list.sort() are O(n log n); heapq push and pop are O(log n); len() is O(1)."],body:"",resources:[{title:"Python wiki: Time complexity of built-in operations",url:"https://wiki.python.org/moin/TimeComplexity",type:"article",free:!0},{title:"MIT 6.006 Introduction to Algorithms (OpenCourseWare)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0},{title:"Big-O Cheat Sheet",url:"https://www.bigocheatsheet.com/",type:"article",free:!0},{title:"Real Python: Time and space complexity cheat sheet",url:"https://realpython.com/cheatsheets/time-complexity/",type:"article",free:!0}],video:{youtubeId:"MTl8djZFWE0",title:"What is Amortized Time Complexity? - Dynamic Array",channel:"Gaurav Sen"},check:[{q:"Explain why list.append is called amortised O(1) even though some appends copy the whole array, and how amortised differs from average case.",rubric:["When the array is full, append allocates a bigger block and copies everything, O(n) for that one call","Capacity grows geometrically so copies are rare and the total cost of n appends is O(n), giving O(1) per operation","Amortised is a guarantee over any sequence of operations; average is an expectation over input distributions","A hash map's O(1) is average case; a dynamic array's append is amortised"]},{q:"Given the recurrence T(n) = 2T(n/2) + O(n), explain how you recognise its solution and name an algorithm with that shape. Then contrast it with T(n) = T(n/2) + O(1).",rubric:["Splitting into two halves with linear work to combine gives O(n log n): log n levels each doing O(n) total work","Merge sort is the standard example","T(n/2) + O(1) halves the problem with constant work, so O(log n), as in binary search","Recursive time is calls times work per call; space is the maximum depth times frame size"]},{q:"Someone writes a loop over n items that calls x in some_list and nums.pop(0) each iteration and claims O(n). What is wrong, and what should they use?",rubric:["in on a list is a linear scan, O(n), so the loop is O(n^2)","pop(0) shifts every remaining element, also O(n) per call","Use a set for membership (average O(1)) and collections.deque with popleft for O(1) removal from the front","Other hidden O(n) costs include slicing, min, max, sum and string concatenation in a loop"]}],bites:[{emoji:"🏋️",title:"The gym with surprise bills",body:`Imagine a gym that charges **nothing** per visit. But every so often it sends you a big bill for new equipment. 💸

On the day a bill arrives, going to the gym feels expensive. But suppose the bills are spaced out so that, over **any** stretch of visits you pick, they never add up to more than £2 per visit. Then honestly, the gym costs at most £2 a visit. Judging it by the single worst day would be misleading.

That idea has a name, and it's the first of **three traps** where a confident-sounding speed estimate in a job **interview** turns out to be wrong:

1. **Operations that are usually cheap but occasionally expensive**, like adding an item to a list. (The gym bill.)
2. **Functions that call themselves.** There's no visible **loop** (code that repeats) inside a loop to count, so people guess.
3. **Ready-made Python tools** like \`5 in nums\` or \`nums.pop(0)\`. Each is one short line, but some secretly walk through the whole list. 🕵️

Interviewers poke at all three, because they separate people who memorised a table of speeds from people who can actually **count**.

**By the end of this lesson you'll be able to:**
- explain why adding to the end of a list is "cheap on average over time" even though some additions copy the whole list,
- turn a self-calling function into a little equation and solve it by drawing a picture of all its calls,
- and spot the slow hidden steps inside a loop, and replace them with fast ones.

We'll trace everything by hand on small examples. Every term gets explained. Let's go! 🚀`,words:["interview","loop"],quiz:{q:"A gym's bills never add up to more than £2 per visit over any stretch of visits. What's a fair description of its cost?",options:["At most £2 per visit, spread over the visits","Free, since most visits cost nothing","Very expensive, judged by the day a bill arrives"],answer:0,why:"Spreading the occasional big bill over all the visits gives a fair, guaranteed per-visit cost. Judging by the worst single day, or ignoring the bills, are both misleading."}},{emoji:"📏",title:"Big-O: a quick refresher",explain:{what:"Big-O labels how cost grows with the input size n: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), from gentlest to steepest.",how:"Count the steps the code does for n items and keep only the fastest-growing part. log n counts halvings; 2ⁿ is repeated doubling.",why:"The three traps in this lesson all produce wrong Big-O labels. You need the labels and their meaning at scale to see why the mistakes matter."},body:`We need one tool before anything else: **Big-O** (said "big oh"). It's a label for *how the cost of some code grows as its input grows*, keeping only the fastest-growing part. The input size is called **n**: usually how many items are in a list.

| Label | Meaning | n = 1,000 | n = 1 million |
|---|---|---|---|
| **O(1)** | constant: same cost whatever n is | 1 | 1 |
| **O(log n)** | goes up by one step each time n doubles | 10 | 20 |
| **O(n)** | grows in step with n | 1,000 | 1 million |
| **O(n log n)** | the typical cost of sorting | 10,000 | 20 million |
| **O(n²)** | grows like n × n | 1 million | 1 trillion |
| **O(2ⁿ)** | doubles with each extra item | 2¹⁰⁰⁰ (hopeless) | hopeless |

A few notes:

- **log n** is how many times you can halve n before reaching 1: about 10 for a thousand, 20 for a million, 30 for a billion.
- **2ⁿ** means 2 multiplied by itself n times. 2¹⁰ is 1,024; 2³⁰ is about a billion.
- **Sorting** means putting items in order.

A handy conversion: a computer does very roughly **a billion simple steps per second** (Python is slower). So a trillion steps is about 15 minutes, and 10¹⁸ steps (1 followed by 18 zeros) is about 30 years. ⏳

Everything in this lesson is about getting the label **right** in the three tricky situations, rather than guessing.`,words:["Big-O","n","O(1)","O(log n)","O(n)","O(n log n)","O(n²)","O(2ⁿ)","log n","2ⁿ","sorting"],quiz:{q:"Which grows more slowly as n gets huge?",options:["O(n)","O(log n)","O(n log n)"],answer:1,why:"log n only rises by one each time n doubles: about 30 for a billion. O(n) and O(n log n) both grow at least in step with n."}},{emoji:"📦",title:"What a Python list really is",explain:{what:"A Python list is a dynamic array: elements side by side in memory, with extra reserved slots so it can grow.",how:"Capacity is how many slots are reserved; length is how many are used. Appending writes into the next spare slot, which is O(1), as long as a spare slot exists.",why:"To understand when append is cheap and when it's expensive, you need to see the spare slots, because running out of them is where the cost hides."},body:`**Code** is instructions for a computer; we write ours in **Python**. Python's **list** keeps items in order, like \`[4, 8, 15]\`. Each item is an **element**.

Under the hood, a list is an **array**: a block of the computer's **memory** (its fast working storage) where elements sit side by side in numbered slots, like lockers in a corridor. Side by side is what makes reading any position instant.

But a fixed block has a problem: what happens when you want to add more? Python's list is a **dynamic array**: an array that grows automatically when it's full. To make that cheap, it reserves **spare slots** in advance.

Two words to keep apart:
- **Capacity**: how many slots the list has reserved.
- **Length**: how many slots are actually in use.

Capacity is always at least the length.

\`\`\`text
length 3, capacity 4:
[ 4 | 8 | 15 | _ ]      <- one spare slot ready
\`\`\`

Adding an element to the end is called **appending**:

\`\`\`python
nums = [4, 8, 15]
nums.append(16)       # fills the spare slot
print(nums)           # shows: [4, 8, 15, 16]
print(len(nums))      # shows: 4
\`\`\`

\`.append(16)\` is a **method**: a tool attached to the list with a dot. \`print\` shows something on screen, **\`len\`** gives the length, and text after \`#\` is a **comment** the computer ignores.

When there's a spare slot, appending just writes into it: **O(1)**. But in this example we've now used the last spare slot. What happens on the *next* append? 😬`,words:["code","Python","list","element","array","memory","dynamic array","capacity","length","append","method","print","len","comment"],quiz:{q:"A list has length 5 and capacity 8. How many more appends fit without needing more room?",options:["8","3","5"],answer:1,why:"8 reserved slots minus 5 used leaves 3 spare. Capacity is reserved room, length is used room; the difference is the space left."}},{emoji:"💥",title:"The expensive append",explain:{what:"When a full list is appended to, Python allocates a bigger block and copies every element: O(n) for that one append.",how:"If capacity grew by a fixed amount, copies would happen every few appends and add up to O(n²). Instead capacity grows geometrically (by a proportion, like doubling), so the copies get rarer as the list grows.",why:"How the capacity grows decides whether building a list is fast or O(n²). Geometric growth is the reason append is cheap over time."},body:`When the list is full and you append again, Python must:

1. **allocate** (reserve) a new, bigger block of memory,
2. **copy every existing element** across into it,
3. then write the new element.

\`\`\`text
full:      [ 4 | 8 | 15 | 16 ]          capacity 4
new block: [ 4 | 8 | 15 | 16 | 23 | _ | _ | _ ]   capacity 8
            ^^^^^^^^^^^^^^^^ 4 copies, then write 23
\`\`\`

With n elements, that single append does n copies: **O(n)** for that one call. 😱 So is \`append\` O(n)? Only for the unlucky call that triggers the move. What matters is **how much bigger** the new block is.

**Bad idea: grow by a fixed amount**, say 10 slots each time. Then you'd copy every 10 appends, and each copy gets longer:

| Move number | elements copied |
|---|---|
| 1 | 10 |
| 2 | 20 |
| 3 | 30 |
| ... | ... |
| n ÷ 10 | n |

That's 10 + 20 + 30 + ... + n, about **n × n ÷ 20** copies for n appends: **O(n²)** in total. 🐌

**Good idea: grow by a proportion** of the current size, for example doubling. That's called **geometric growth**. The bigger the list, the bigger the jump, so moves get **rarer** as the list grows. **CPython** (the main program that runs Python code) grows by roughly an eighth plus a few slots each time. To keep the arithmetic simple, we'll model it as **doubling**. The conclusion is the same for **any** growth factor above 1.

Next: a full hand count, to see how rare the expensive moves really are. 🧮`,words:["allocate","geometric growth","CPython"],quiz:{q:"Why is growing by a fixed 10 slots a bad plan for a list that ends up with n elements?",options:["Because 10 slots is too few for one element","Because you copy every 10 appends, and the copies add up to about n × n ÷ 20, which is O(n²)","Because Python doesn't allow it"],answer:1,why:"Each move copies everything so far: 10, 20, 30, ... up to n. Adding those up grows like n × n. Geometric growth avoids that by making the moves rarer as the list grows."}},{emoji:"🧮",title:"Worked example: 9 appends, counted",explain:{what:"Amortised cost: the total cost of a whole sequence of operations divided by how many there were, guaranteed for every sequence.",how:"With doubling, the copies are 1 + 2 + 4 + ..., which always adds up to less than 2n. Add n writes and n appends cost under 3n, so each costs O(1) amortised.",why:"It explains how one O(n) append and a cheap-on-average claim can both be true. Judging append by its single worst call would wildly overstate the cost."},body:`Let's append 9 items, starting with capacity 1 and doubling whenever the list is full. "Copies" counts elements moved into a new block.

| Append # | Length before | Capacity before | Full? | Copies this append | Capacity after | Total copies |
|---|---|---|---|---|---|---|
| 1 | 0 | 1 | no | 0 | 1 | 0 |
| 2 | 1 | 1 | yes | 1 | 2 | 1 |
| 3 | 2 | 2 | yes | 2 | 4 | 3 |
| 4 | 3 | 4 | no | 0 | 4 | 3 |
| 5 | 4 | 4 | yes | 4 | 8 | 7 |
| 6 | 5 | 8 | no | 0 | 8 | 7 |
| 7 | 6 | 8 | no | 0 | 8 | 7 |
| 8 | 7 | 8 | no | 0 | 8 | 7 |
| 9 | 8 | 8 | yes | 8 | 16 | 15 |

Append 9 copied 8 elements. Ouch! But look at the whole run: **15 copies + 9 writes = 24 units of work** for 9 appends. That's under **3 per append**.

Why does it stay small? The copies are 1 + 2 + 4 + 8, each a power of 2. A neat fact: **1 + 2 + 4 + ... + k is always less than 2 × k**. (Check: 1 + 2 + 4 + 8 = 15, less than 16.) The biggest copy is less than n, so all the copies together are **less than 2n**.

> n appends cost less than 2n copies + n writes = **under 3n** in total.

That's **O(n) for n appends**, so **O(1) per append**, when you spread the cost out.

This "total cost of a sequence of operations, divided by the number of operations" is called the **amortised cost**. Like the gym: the occasional big bill, spread over all the visits. And crucially it's **guaranteed** for every possible sequence of appends, not just typical ones. 🏋️

So we say: **append is amortised O(1)**.`,words:["amortised"],quiz:{q:"Continuing the table with doubling: how many copies happen at append 17?",options:["8","17","16"],answer:2,why:"Before append 17 the list holds 16 elements in 16 slots, so it's full: all 16 are copied into a new block of 32. Total copies by then: 1 + 2 + 4 + 8 + 16 = 31, still under 2 × 17."}},{emoji:"🐍",title:"Let the computer count the copies",explain:{what:"A small simulation that counts how many element copies doubling causes over n appends.",how:"Track capacity, length and copies. Whenever length equals capacity, add length to copies and double the capacity. Then divide copies by n.",why:"It shows the 'under 2 copies per append' bound holding at a million appends, which is the evidence behind the phrase 'amortised O(1)'."},body:`Let's simulate doubling for much bigger n:

\`\`\`python
def simulate_appends(n):
    capacity, length, copies = 1, 0, 0
    for _ in range(n):
        if length == capacity:
            copies += length        # move everything to the new block
            capacity *= 2
        length += 1                 # write the new element
    return copies

for n in [9, 1000, 1_000_000]:
    c = simulate_appends(n)
    print(n, c, round(c / n, 2))
\`\`\`

Line by line:
- A **function** is a named, reusable recipe; **\`def\`** starts one and **\`return\`** hands back the answer.
- Line 2 sets three **variables** (named boxes holding values) at once.
- A **for loop** repeats its indented lines; the tool \`range()\` counts, so \`range(n)\` makes it run n times, one per append. The **\`_\`** is a name for "I don't need this counter".
- **\`if\`** runs its lines only when the condition is true. \`==\` asks "equal?". If the list is full: count \`length\` copies, then double the capacity (**\`*=\`** means "multiply what's there", so \`capacity *= 2\` doubles it).
- **\`+=\`** means "add to what's there". Each pass writes one element.
- The last loop prints n, the total copies, and copies per append. **\`round(x, 2)\`** keeps two decimal places. \`1_000_000\` is a million; the underscores are just for readability.

The output:

\`\`\`text
9 15 1.67
1000 1023 1.02
1000000 1048575 1.05
\`\`\`

| n | total copies | copies per append |
|---|---|---|
| 9 | 15 | 1.67 |
| 1,000 | 1,023 | 1.02 |
| 1 million | 1,048,575 | 1.05 |

However big n gets, copies per append **stay below 2**. 🎉

The sentence to say in an interview:

> *"A single append can be O(n) when the list resizes, but capacity grows geometrically, so any sequence of n appends is O(n) in total. That makes append amortised O(1)."*`,words:["function","def","return","variable","for loop","range()","_","if","*=","+=","round"],quiz:{q:"In the simulation's output for n = 1,000, there were 1,023 copies. About how many copies per append is that?",options:["About 1","About 1,000","About 10"],answer:0,why:"1,023 ÷ 1,000 is about 1.02. However large n gets, the copies per append stay under 2: that's what amortised O(1) means here."}},{emoji:"⚖️",title:"Amortised is not the same as average",explain:{what:"Amortised is a guaranteed cost per operation over any sequence; average case is the expected cost over typical inputs, which unlucky inputs can beat.",how:"Append's occasional O(n) resize is always paid off by the cheap appends around it, for every sequence. A dictionary's O(1) relies on keys spreading out; if they all collide, lookups become O(n).",why:"Interviewers check that you don't use the words as synonyms. Saying which promise you mean shows you understand where the O(1) comes from."},body:`These two words sound similar. They're not.

**Amortised** is a **guarantee over any sequence**. No matter which appends you do, in whatever order, n of them cost O(n) in total. **No unlucky input can break it.** The gym's promise: *never more than £2 a visit, over any stretch*.

**Average case** is an **expectation over inputs**: the cost on typical inputs. Unlucky inputs *can* do worse.

The classic average-case example is the Python **dictionary**: a structure that stores **key → value** pairs (like a word and its meaning) and finds any key instantly. It's a kind of **hash map**: it runs a quick calculation on each key, called **hashing**, that turns the key into a slot number, then jumps straight there.

Usually keys spread out nicely over the slots, so lookup is **O(1) on average**. But if many keys happen to land in the **same** slot (called a **collision**), the dictionary has to check them one by one. An unlucky, or deliberately malicious (made by someone trying to cause harm), set of keys that all collide can make lookups **O(n)**.

| | list append | dictionary lookup |
|---|---|---|
| Typical cost | O(1) | O(1) |
| Worst single operation | O(n) (a resize) | O(n) (all keys collide) |
| Kind of promise | **amortised**: guaranteed over any sequence | **average**: expected over typical keys |
| Can bad inputs break it? | no | yes, in theory |

So the sentence is:

> **"A dictionary's O(1) is average case; a list's append is amortised O(1)."**

The same amortised reasoning covers a dictionary or **set** (a hash map storing only keys) growing when it's full, and any technique where each element is added once and removed once. 🔒`,words:["average case","dictionary","key","value","hash map","hashing","collision","set"],quiz:{q:"Which statement is correct?",options:["Dictionary lookup is amortised O(1); list append is average O(1)","They're the same thing","List append is amortised O(1); dictionary lookup is average-case O(1)"],answer:2,why:"Append's cost is guaranteed over any sequence: amortised. Dictionary lookup depends on keys spreading out, so it's an average that bad keys can break."}},{emoji:"🔁",title:"Recursion: counting calls and depth",explain:{what:"Recursion is a function calling itself on a smaller input until it reaches a base case. Its time is calls × work per call; its space is the maximum depth × frame size.",how:"Count how many calls happen in total and what each does apart from calling itself. For space, find the deepest chain of waiting calls on the call stack.",why:"Recursive code has no visible nested loop, so people guess. The two rules turn guessing into counting, and catch hidden work like slicing inside each call."},body:`**Recursion** is when a function calls **itself** on a smaller input; such a function is called **recursive**. The **base case** is an input small enough to answer directly, with no further call. Without it, the function would call itself forever.

\`\`\`python
def rec_sum(nums):
    if len(nums) == 0:
        return 0
    return nums[0] + rec_sum(nums[1:])

print(rec_sum([4, 2, 7]))   # shows: 13
\`\`\`

The base case is the empty list: its sum is 0. Otherwise, add the first element, \`nums[0]\` (positions are called **indexes** and start at 0), to the sum of the rest. \`nums[1:]\` is a **slice**: a new list copying everything from index 1 onwards.

Two rules for analysing any recursive function:

> **Time = number of calls × work per call** (not counting the recursive calls themselves; they're already counted as calls).
>
> **Space = maximum depth × size of one frame**, plus anything the function allocates.

What's a frame? While a call waits for an inner call to finish, Python keeps its notes on the **call stack**: the memory holding every unfinished call. Each unfinished call has a **stack frame** holding its variables. The most frames stacked at once is the **recursion depth**.

\`\`\`text
rec_sum([4, 2, 7])        waits, will add 4
  rec_sum([2, 7])         waits, will add 2
    rec_sum([7])          waits, will add 7
      rec_sum([])         base case: returns 0
\`\`\`

For n elements: n + 1 calls and depth n + 1. Space is **O(n)** for the stack. And careful with the time: each call's slice copies the rest of the list, so work per call isn't constant! The copies are (n − 1) + (n − 2) + ... + 0, about n × n ÷ 2, so this version is really **O(n²) time**. 😮 Passing an index instead of slicing would make it O(n).`,words:["recursion","recursive","base case","index","slice","call stack","stack frame","recursion depth"],quiz:{q:"Why is `rec_sum` above O(n²) time rather than O(n)?",options:["Because it makes n × n calls","Because each call slices the rest of the list, copying up to n elements, so work per call isn't constant","Because the base case is wrong"],answer:1,why:"There are only n + 1 calls, but `nums[1:]` copies the remainder each time: n − 1, then n − 2, ... about n × n ÷ 2 copies in all. Calls × work per call catches it."}},{emoji:"📝",title:"Recurrences: an equation for a recursive function",explain:{what:"A recurrence is an equation for a recursive function's cost in terms of smaller inputs, written with T(n) for the time on size n.",how:"Look at what one call does besides recursing (its own work) and how many recursive calls it makes on what sizes. Binary search does O(1) work and one call on half: T(n) = T(n/2) + O(1).",why:"Writing the recurrence turns a recursive function into something you can solve by pattern, instead of guessing. Halving with constant work gives O(log n)."},body:`A **recurrence** is an equation describing a recursive function's cost in terms of its cost on smaller inputs. We write **T(n)** for *"the time to solve a problem of size n"*.

So \`T(n) = 2T(n/2) + n\` reads: *"to solve size n, make two calls on half-size inputs, plus n work of its own"*.

Let's read one off real code. **Binary search** finds a value in a **sorted** list (in order, smallest to largest) by checking the middle and throwing away the half that can't contain it.

\`\`\`python
def binary_search(nums, target, low, high):
    if low > high:
        return -1
    mid = (low + high) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] < target:
        return binary_search(nums, target, mid + 1, high)
    return binary_search(nums, target, low, mid - 1)

print(binary_search([2, 5, 8, 12, 16, 23], 16, 0, 5))   # 4
\`\`\`

Line by line:
- \`low\` and \`high\` mark the part of the list still possible. If \`low > high\`, nothing's left: the target is absent, so return −1.
- **\`//\`** divides and drops the remainder, so \`mid\` is the middle index.
- If the middle element is the target, return its index.
- Otherwise call itself on just the half that could contain it.

Read off the recurrence: each call does a fixed handful of steps (**O(1)**) and makes **one** call on **half** the range:

> **T(n) = T(n/2) + O(1)**

Trace for our list of 6 (looking for 16):

| Call | low | high | mid | nums[mid] | decision |
|---|---|---|---|---|---|
| 1 | 0 | 5 | 2 | 8 | 8 < 16: search right |
| 2 | 3 | 5 | 4 | 16 | found! return 4 |

The calls form a single chain, halving each time, so about **log n calls**, each O(1): **O(log n) time**. The chain is log n deep, so **O(log n) stack space** (a loop version would use O(1)). 🎯`,words:["recurrence","T(n)","binary search","sorted","//"],quiz:{q:"A function does O(1) work and calls itself once on size n − 1. What's its recurrence and Big-O?",options:["T(n) = T(n − 1) + O(1), which is O(n)","T(n) = T(n/2) + O(1), which is O(log n)","T(n) = 2T(n − 1) + O(1), which is O(2ⁿ)"],answer:0,why:"Shrinking by one each call makes a chain of n calls, each O(1): O(n) time and O(n) stack depth. Halving (n/2) is what gives log n."}},{emoji:"🔀",title:"Merge sort: split, sort, merge",explain:{what:"Merge sort splits a list in half, sorts each half by calling itself, then merges the two sorted halves in O(n).",how:"Merging walks both halves with two markers, always taking the smaller front item; each element is taken once. So each call does O(n) work and makes two half-size calls: T(n) = 2T(n/2) + O(n).",why:"It's the classic example of the 'split in two, combine in linear time' shape, which is one of the recurrences interviewers most expect you to recognise."},body:`Now a recursive function with **two** calls. **Merge sort** is a sorting **algorithm** (a step-by-step method): split the list in half, sort each half by calling itself, then **merge** the two sorted halves, which means combining them into one sorted list by repeatedly taking the smaller front item.

\`\`\`python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])
    right = merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    out.extend(left[i:])
    out.extend(right[j:])
    return out

print(merge_sort([5, 2, 7, 1, 8, 3, 6, 4]))   # [1, 2, 3, 4, 5, 6, 7, 8]
\`\`\`

Line by line:
- Base case: a list of 0 or 1 items is already sorted (\`<=\` means "less than or equal to").
- Split at the middle; \`a[:mid]\` and \`a[mid:]\` are slices of the two halves. Sort each by calling \`merge_sort\`.
- Merge: \`i\` and \`j\` point at the front of \`left\` and \`right\`. A **while loop** repeats as long as its condition is true; **\`and\`** means both must be true, so it runs while neither half is used up. Each round takes the smaller front item. (\`;\` lets two short instructions share a line; **\`else\`** runs when the \`if\` wasn't true.)
- When one half runs out, **\`.extend\`** adds everything left over from the other.

Merging two sorted halves, \`[1, 2, 5, 7]\` and \`[3, 4, 6, 8]\`:

| compare | take | out so far |
|---|---|---|
| 1 vs 3 | 1 | 1 |
| 2 vs 3 | 2 | 1 2 |
| 5 vs 3 | 3 | 1 2 3 |
| 5 vs 4 | 4 | 1 2 3 4 |
| 5 vs 6 | 5 | 1 2 3 4 5 |
| 7 vs 6 | 6 | 1 2 3 4 5 6 |
| 7 vs 8 | 7 | 1 2 3 4 5 6 7 |
| left empty | extend 8 | 1 2 3 4 5 6 7 8 |

Every element is taken once: merging is **O(n)**. So: **two** half-size calls plus O(n) work:

> **T(n) = 2T(n/2) + O(n)**`,words:["merge sort","algorithm","merge","while loop","and","else","extend"],quiz:{q:"When merging `[2, 9]` and `[4, 5]`, what is the third element taken?",options:["9","5","4"],answer:1,why:"2 vs 4: take 2. 9 vs 4: take 4. 9 vs 5: take 5. Then extend with 9. The third element taken is 5."}},{emoji:"🌳",title:"Worked example: merge sort's recursion tree",explain:{what:"A recursion tree draws every call level by level with the work each does; total cost = work per level × number of levels.",how:"For merge sort, level k has 2ᵏ calls on pieces of size n ÷ 2ᵏ, so each level does n work in total, and there are log n levels: O(n log n).",why:"It solves recurrences by picture instead of formula, and makes the contrast clear: binary search's tree is a single chain (O(log n)), merge sort's fans out with O(n) per level (O(n log n))."},body:`How do you solve \`T(n) = 2T(n/2) + O(n)\`? Draw a **recursion tree**: a picture of every call, with the first call at level 0, the calls it makes at level 1, and so on, each labelled with the work it does itself.

For n = 8:

\`\`\`text
level 0:            [8 items]                    work 8
level 1:      [4]            [4]                 work 4 + 4 = 8
level 2:   [2]   [2]      [2]   [2]              work 2+2+2+2 = 8
level 3:  [1][1][1][1]  [1][1][1][1]             base cases, no merging
\`\`\`

Look at each level's total:

| Level | number of calls | size of each | work per level |
|---|---|---|---|
| 0 | 1 | 8 | 8 |
| 1 | 2 | 4 | 8 |
| 2 | 4 | 2 | 8 |
| 3 | 8 | 1 | 0 (base cases) |

**Every level does 8 units of work**, because the pieces at each level add up to the whole list. 🤯

How many levels do merging? As many as times 8 halves down to 1: log 8 = **3**. Total: about **8 × 3 = 24** units.

In general: **log n levels × O(n) work per level = O(n log n)**.

| n | levels (log n) | work per level | total |
|---|---|---|---|
| 8 | 3 | 8 | 24 |
| 1,024 | 10 | 1,024 | about 10,000 |
| 1 million | 20 | 1 million | about 20 million |

That's the **recursion-tree method**: *work per level × number of levels*.

Compare binary search, \`T(n) = T(n/2) + O(1)\`: its tree is a single chain, one call per level, O(1) each, log n levels: **O(log n)**. Same halving, but one call with constant work instead of two calls with linear work. That's the difference between 20 steps and 20 million at a million items.

Space for merge sort: the depth is log n, plus the merged lists it builds, which add up to O(n). 📦`,words:["recursion tree"],quiz:{q:"Merge sort on 16 items: how many merging levels, and roughly how much total work?",options:["4 levels, about 64","16 levels, about 256","2 levels, about 32"],answer:0,why:"16 halves to 1 in 4 steps (16, 8, 4, 2, 1), and each level does 16 units of work: 16 × 4 = 64. That's n log n."}},{emoji:"🗂️",title:"Recurrence shapes to recognise",explain:{what:"A table of the common recurrence shapes and their solutions, from T(n/2) + O(1) = O(log n) to n × T(n − 1) = O(n!).",how:"Read three things off the code: how many recursive calls, on what size (n/2 or n − 1), and the work per call. Match the row; if none fits, draw the recursion tree.",why:"Recognising the shape instantly is what interviewers want when they ask 'what does your recursion cost?'. Halving and shrinking-by-one give completely different answers."},body:`You'll meet the same few shapes again and again. Learn to spot them:

| Recurrence | In words | Result | Example |
|---|---|---|---|
| T(n) = T(n/2) + O(1) | halve, constant work | O(log n) | binary search |
| T(n) = 2T(n/2) + O(n) | two halves, linear combine | O(n log n) | merge sort |
| T(n) = 2T(n/2) + O(1) | two halves, constant work | O(n) | adding up a list by splitting it in halves |
| T(n) = T(n − 1) + O(1) | shrink by one | O(n) time, O(n) stack | recursive sum with an index |
| T(n) = 2T(n − 1) + O(1) | two calls, shrink by one | O(2ⁿ) | naive Fibonacci, all subsets |
| T(n) = n × T(n − 1) | n calls, shrink by one | O(n!) | all orderings |

Why is **2T(n/2) + O(1)** only O(n)? Draw the tree: level 0 has 1 call, level 1 has 2, level 2 has 4... down to n calls at the bottom. Each does O(1). The total number of calls is 1 + 2 + 4 + ... + n, which is less than 2n: **O(n)**. Constant work per call means the call count is everything.

Two new words from the table:
- A **subset** is any selection of items, from none to all. 3 items have 2³ = 8 subsets.
- **n!** ("n factorial") is 1 × 2 × 3 × ... × n, the number of ways to arrange n items in order (each arrangement is a **permutation**). 10! is 3,628,800. **O(n!)** is even worse than O(2ⁿ).

**How to use the table:** read off how many calls each call makes (1 or 2 or n), what size they're on (n/2 or n − 1), and the work done per call (O(1) or O(n)). Then match the row. If nothing matches, draw the tree and add up work per level. ✏️`,words:["subset","n!","permutation","O(n!)"],quiz:{q:"A function makes two calls on size n/2 and does O(n) work merging their results. What's its Big-O?",options:["O(n)","O(n log n)","O(2ⁿ)"],answer:1,why:"That's the merge sort shape: log n levels, O(n) work per level, O(n log n). O(n) would need only constant work per call."}},{emoji:"🐇",title:"Exponential trees and memoisation",explain:{what:"Two calls each shrinking by one, T(n) = 2T(n − 1) + O(1), gives an exponential call tree. Memoisation stores each answer so each distinct input is computed once.",how:"Naive Fibonacci recomputes the same values over and over: 2.7 million calls for fib(30). A dictionary of stored answers means each n is computed once, about n calls.",why:"Exponential recursion is unusable beyond tiny inputs. Spotting the repeated calls and memoising them is the step from 'hopeless' to 'instant', and the heart of dynamic programming."},body:`The scariest shape is **T(n) = 2T(n − 1) + O(1)**: two calls, each only one smaller. Its tree **doubles** at every level and has n levels:

> 1 + 2 + 4 + ... + 2ⁿ⁻¹ calls, roughly **2ⁿ**: **exponential** growth.

The famous example is the **Fibonacci** sequence: 0, 1, 1, 2, 3, 5, 8, 13... where each number is the sum of the two before it.

\`\`\`python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(10))   # shows: 55
\`\`\`

It's beautifully short, and horribly slow. Look at the calls for fib(5):

\`\`\`text
                 fib(5)
            /             \\
        fib(4)            fib(3)
       /      \\          /     \\
   fib(3)    fib(2)   fib(2)   fib(1)
   ...        ...      ...
\`\`\`

fib(3) is computed **twice**, fib(2) three times, and it gets worse as n grows. Counting every call:

| n | calls made by naive fib |
|---|---|
| 5 | 15 |
| 10 | 177 |
| 20 | 21,891 |
| 30 | 2,692,537 😱 |

(Strictly, two calls on n − 1 and n − 2 grow a little slower than 2ⁿ, but it's still exponential.)

The fix is **memoisation**: storing the result of each distinct call so it's never computed twice. Like writing answers on a sticky note instead of re-solving the same homework question.

\`\`\`python
memo = {}
def fib_memo(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print(fib_memo(30))   # shows: 832040
\`\`\`

\`memo\` is a dictionary from n to its answer. **\`not in\`** asks *"is this key missing?"*. Now each n from 2 to 30 is computed **once**: about n calls instead of 2.7 million. That's the core idea of **dynamic programming**: solve each smaller problem once, store it, reuse it. 🧠`,words:["exponential","Fibonacci","memoisation","not in","dynamic programming"],quiz:{q:"With memoisation, roughly how many distinct calculations does fib_memo(50) need?",options:["About 2⁵⁰","About 50","About 50 × 50"],answer:1,why:"Each n from 2 to 50 is computed once and then looked up, so about 50 calculations. 2⁵⁰ is what the naive version would need, roughly."}},{emoji:"🕵️",title:"Built-ins that hide a loop",explain:{what:"Some Python built-ins look like one step but loop over the whole list: `in` on a list, slicing, `insert(0, x)`, `pop(0)`, `min`, `max`, `sum`, `index`, `count`.",how:"Each one either scans every element or shifts every element to keep the list packed. `sorted` is a full O(n log n) sort. Only things like `len` just read a stored number.",why:"Inside a loop over n items, any of them turns an apparently O(n) solution into O(n²). Naming them before the interviewer does is a strong signal."},body:"Third trap. A **built-in** is a tool that comes ready-made with Python. Some look like one quick step but secretly walk through the whole list:\n\n```python\nnums = list(range(10))\nprint(5 in nums)        # O(n): scans the list from the start\nprint(nums[2:5])        # O(k): copies k = 3 elements into a new list\nnums.insert(0, -1)      # O(n): shifts every element right\nprint(nums.pop(0))      # O(n): shifts every element left; prints -1\nprint(min(nums), max(nums), sum(nums))   # O(n) each\nprint(nums.index(7), nums.count(7))      # O(n) each\nprint(sorted(nums, reverse=True)[:3])    # O(n log n) sort\nprint(len(nums))        # O(1): the length is stored\n```\n\n`list(range(10))` makes `[0, 1, ..., 9]`. Here's what each line really does:\n\n| Code | What it does | Why it costs that |\n|---|---|---|\n| `x in nums` | is x in the list? | compares items one by one: **O(n)** |\n| `nums[a:b]` | slice | builds a new list of the chosen elements: **O(b − a)** |\n| `nums.insert(0, x)` | put x at the front | every element shifts right: **O(n)** |\n| `nums.pop(0)` | remove the front | every element shifts left: **O(n)** |\n| `min`, `max`, `sum` | smallest, largest, total | look at every element: **O(n)** |\n| `nums.index(x)`, `nums.count(x)` | where is x / how many x | walk the list: **O(n)** |\n| `sorted(nums)` | the tool `sorted()` makes a sorted copy | a full sort: **O(n log n)** |\n| `len(nums)` | length | just reads a stored number: **O(1)** |\n\nOne more classic: **string** `+=` in a loop. A string is a piece of text, and Python strings can't be changed, so `text += piece` may build a whole new string and copy everything so far, every time: **O(n²)** in total.\n\nEach of these is harmless **once**. Put one inside a loop over n items, and the loop's cost **multiplies**: n × n = O(n²). That's where \"it's just one loop, so O(n)\" goes wrong. 🪤",words:["built-in","insert","pop","min","max","sum","sorted()","string"],quiz:{q:"Which of these is O(1)?",options:["`len(nums)`","`nums.pop(0)`","`max(nums)`"],answer:0,why:"The list stores its length, so `len` just reads it. `pop(0)` shifts every remaining element, and `max` must look at every element."}},{emoji:"🛠️",title:"The fast replacements",explain:{what:"The fixes for hidden O(n) costs: a set for membership checks and a deque for removing from the front.",how:"Build the set once (O(n)); then each `in` is O(1) on average thanks to hashing. A deque adds and removes at both ends in O(1) because it never shifts its elements.",why:"They turn the most common hidden-O(n²) loop patterns back into O(n). Knowing the honest costs of sorted, heapq and bisect stops you over- or under-claiming."},body:'For the two most common hidden costs, there are fast replacements.\n\n**1. Membership: use a set.** Building a set from a list takes O(n) **once**. After that, `x in my_set` is **O(1) on average**, because a set uses hashing to jump straight to where x would be.\n\n**2. Removing from the front: use a deque.** A **queue** is a line where you add at the back and remove from the front. A **deque** (said "deck", short for double-ended queue) from Python\'s `collections` toolbox adds and removes at **either end** in **O(1)**, with no shifting. Its **`popleft()`** removes the front item.\n\n```python\nfrom collections import deque\n\nnums = list(range(10))\nseen = set(nums)        # O(n) to build once\nprint(5 in seen)        # O(1) on average after that\nq = deque(nums)\nprint(q.popleft())      # O(1): removes from the front without shifting\n```\n\n`from collections import deque` switches on the deque tool (**`import`** brings in tools from a toolbox, called a **module**).\n\n| Slow | Cost | Fast replacement | Cost |\n|---|---|---|---|\n| `x in some_list` | O(n) | `x in some_set` | O(1) average |\n| `some_list.pop(0)` | O(n) | `some_deque.popleft()` | O(1) |\n| `text += piece` in a loop | O(n²) total | collect pieces in a list, then `"".join(pieces)` once | O(n) |\n\nAnd a few honest costs worth knowing:\n\n- `sorted()` and `list.sort()`: **O(n log n)**.\n- **`heapq`** (a module that always hands you the smallest item): adding or removing is **O(log n)**.\n- **`bisect`** (a module that does binary search on a sorted list): finds a position in **O(log n)**, but *inserting* there still shifts elements: **O(n)**.\n- `len()`: **O(1)**.\n\nThe pattern: pay a little once to build the right structure, then every operation inside your loop is cheap. 🏎️',words:["queue","deque","popleft","import","module","join","heapq","bisect"],quiz:{q:"You need 'is x allowed?' checks inside a loop over a million items, against a list of 10,000 allowed values. What should you do first?",options:["Sort the allowed list","Nothing; `in` on a list is O(1)","Build a set of the allowed values once"],answer:2,why:"Building the set costs 10,000 steps once; then each check is O(1) on average. `in` on a list scans up to 10,000 items per check: 10 billion steps over a million items."}},{emoji:"🔍",title:"Worked example: the hidden O(n²)",explain:{what:"A loop that looks O(n) but hides two O(n)-ish operations per pass: `pop(0)` and `in` on a list.",how:"Count each hidden operation over all n passes: pop(0) shifts n − 1, n − 2, ... items (about n × n ÷ 2 in total) and `in` scans b items each time (n × b). Add them.",why:"It's exactly the trap interviewers set: the claim 'O(n)' sounds right until you count the work per element. The real answer is O(n² + n × b)."},body:`Someone writes this and claims it's O(n):

\`\`\`python
def filter_items(items, banned_list):
    queue = list(items)
    kept = []
    while queue:
        x = queue.pop(0)            # hidden O(n)
        if x not in banned_list:    # hidden O(b), b = len(banned_list)
            kept.append(x)
    return kept

print(filter_items([1, 2, 3, 4], [2, 4]))   # [1, 3]
\`\`\`

\`while queue:\` keeps going as long as \`queue\` isn't empty. It takes items from the front one by one and keeps those that aren't banned.

**It looks like one loop. Let's count properly.** The loop runs n times. Inside:

**1. \`queue.pop(0)\`** shifts all remaining items left. Trace for n = 4:

| Round | items before | shifts |
|---|---|---|
| 1 | 4 | 3 |
| 2 | 3 | 2 |
| 3 | 2 | 1 |
| 4 | 1 | 0 |

Total 3 + 2 + 1 = 6. In general (n − 1) + (n − 2) + ... + 0, about **n × n ÷ 2** shifts.

**2. \`x not in banned_list\`** scans up to **b** items (b being the banned list's length), every round: about **n × b** checks.

Total: about n × n ÷ 2 + n × b, which is **O(n² + n × b)**. Not O(n)!

| n (with b = 1,000) | about n × n ÷ 2 + n × b |
|---|---|
| 1,000 | 1.5 million (fine) |
| 1 million | about 500 billion 😱 |

At a billion steps per second, 500 billion is over 8 minutes, and Python is slower still. For a job that should take a blink. 🐌`,words:[],quiz:{q:"In `filter_items`, about how many shifts do the `pop(0)` calls do in total for n = 10 items?",options:["10","45","100"],answer:1,why:"9 + 8 + ... + 1 + 0 = 45, which is about n × n ÷ 2. 100 would be n × n exactly; 10 is what you'd get if pop(0) were O(1)."}},{emoji:"✅",title:"The fix, and what it costs",explain:{what:"The fixed version: build a set of banned values and a deque of items once, then every loop round is O(1).",how:"`popleft` removes the front without shifting, `not in` on a set is O(1) on average, and `append` is amortised O(1). Total time becomes O(n + b), with O(n + b) extra space.",why:"It shows the usual repair for hidden-loop slowness and the trade-off to state: a little extra memory up front buys an instant check on every round."},body:`Swap in the right structures:

\`\`\`python
from collections import deque

def filter_items_fast(items, banned_list):
    banned = set(banned_list)       # O(b) once
    queue = deque(items)            # O(n) once
    kept = []
    while queue:
        x = queue.popleft()         # O(1)
        if x not in banned:         # O(1) average
            kept.append(x)          # amortised O(1)
    return kept

print(filter_items_fast([1, 2, 3, 4], [2, 4]))   # [1, 3]
\`\`\`

Line by line:
- Build the set of banned values once: b steps.
- Build the deque once: n steps.
- Each round now does only O(1) work: \`popleft\` doesn't shift, \`not in banned\` jumps straight to the slot, and \`append\` is amortised O(1) (our old friend from the start of the lesson!).

| Part | Slow version | Fast version |
|---|---|---|
| set-up | O(n) copy | O(n + b) to build deque and set |
| per round | O(n) shift + O(b) scan | O(1) |
| total time | **O(n² + n × b)** | **O(n + b)** |
| extra space | O(n) | **O(n + b)** for the deque and set |

At n = 1 million and b = 1,000: about **1 million** steps instead of 500 billion. 🚀

Notice the trade-off: we spent **O(b) extra memory** on the set to make every check instant. Always say that part out loud too.

The same answers come out (\`[1, 3]\` both times). Same behaviour, completely different cost. That's the lesson in one example: **correct code isn't automatically fast code; you have to count.**`,words:[],quiz:{q:"Why is `filter_items_fast` O(n + b) and not O(n × b)?",options:["Because `in` on a set doesn't scan; it jumps to where the value would be, O(1) on average","Because deques are sorted","Because the banned list is shorter"],answer:0,why:"Membership in a set uses hashing, so each check is O(1) on average instead of scanning b items. Deques aren't sorted; they just avoid shifting."}},{emoji:"📈",title:"Scale: what these labels mean in real life",explain:{what:"Converting Big-O to rough real times and memory at a thousand, a million and a billion items.",how:"Divide steps by about a billion per second: O(n²) at a million is about 15 minutes, at a billion about 30 years. For memory, multiply items by bytes each: a billion 8-byte integers is 8 gigabytes, more in Python.",why:"It shows why hidden O(n²) costs matter and that fast-but-huge data can still fail by not fitting in memory."},body:`Putting rough numbers on it (about a billion simple steps per second; Python is slower, so real times are worse):

| Big-O | n = 1 thousand | n = 1 million | n = 1 billion |
|---|---|---|---|
| O(n) | instant | a thousandth of a second | about a second |
| O(n log n) | instant | about 0.02 seconds | about 30 seconds |
| O(n²) | a million steps: a thousandth of a second | 10¹² steps: about 15 minutes | 10¹⁸ steps: about 30 years |

Where do those come from? 10¹² (a trillion) ÷ 1 billion per second = 1,000 seconds, about 17 minutes. 10¹⁸ ÷ 10⁹ = 10⁹ seconds, and a year is about 31.5 million seconds: about 30 years.

So fixing a hidden O(n²) at a million items turns "make a coffee and wait" into "instant". At a billion, it turns "never" into "seconds". 🤯

**But memory matters too.** O(n log n) at a billion items is under a minute, **provided the data fits in memory**. Computer memory is measured in **bytes** (one tiny storage box, roughly one letter of text); a **gigabyte** is about a billion bytes. A whole number (an **integer**) commonly takes 8 bytes as a raw number:

> a billion integers × 8 bytes = **8 gigabytes**

And Python adds its own bookkeeping to every number, so a Python list of a billion integers takes several times that. Many laptops have 8 to 16 gigabytes in total. So at that size, the question becomes *"does it even fit?"* before *"how fast is it?"*.

The good interview answer covers both: the time at scale **and** the memory at scale. 💾`,words:["10¹²","byte","gigabyte","integer"],quiz:{q:"Roughly how much memory do 500 million integers take at 8 bytes each (ignoring Python's extra bookkeeping)?",options:["About 500 megabytes","About 8 gigabytes","About 4 gigabytes"],answer:2,why:"500 million × 8 bytes = 4 billion bytes, about 4 gigabytes. Python's own bookkeeping would make the real figure several times larger."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Calling append "O(n)", or plain "O(1)" with no qualifier.** *Fix:* *"amortised O(1); an individual resize is O(n)."*

2. **Treating amortised and average as synonyms.** *Fix:* amortised is guaranteed over any sequence; average can be beaten by bad inputs.

3. **Counting only one level of recursion.** *Fix:* draw the tree, count the work per level and the number of levels.

4. **Forgetting recursion uses stack space.** *Fix:* state the depth as space: O(log n) for binary search, O(n) for shrink-by-one recursion.

5. **Missing that slicing copies.** \`merge_sort\` slices, which adds O(n) per level: still O(n log n) overall. But slicing inside a loop over n items is O(n²).

6. **\`x in some_list\` inside a loop.** *Fix:* build a set once.

7. **\`pop(0)\` as a queue.** *Fix:* \`deque.popleft()\`.

Spot the trap in this one:

\`\`\`python
def has_seen_twice(items):
    seen = []
    for x in items:
        if x in seen:
            return True
        seen.append(x)
    return False
\`\`\`

The list \`seen\` grows up to n items, and \`x in seen\` scans it every round: 0 + 1 + 2 + ... about n × n ÷ 2 checks, **O(n²)**. Change \`seen = []\` to \`seen = set()\` and \`.append\` to \`.add\`, and it's **O(n)** time with O(n) space. One word changed, a million-fold speed-up at scale. ✨`,words:[],quiz:{q:"A recursive function halves its input each call and does O(1) work. A candidate says 'O(log n) time, O(1) space'. What's wrong?",options:["Nothing","The space: log n calls are waiting on the call stack, so it's O(log n) space","The time should be O(n)"],answer:1,why:"The time is right, but each waiting call keeps a stack frame. The chain is log n deep, so the space is O(log n). A loop version would be O(1)."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Expect three probes. Answer each with **the Big-O label, a one-sentence reason, and the consequence at scale**.

**1. When you append: "Is that O(1)?"**

> *"Amortised O(1). Resizing copies everything, but capacity grows geometrically, so the total cost over n appends is O(n). A dictionary's O(1), by contrast, is average case."*

**2. "What's the complexity of your recursion?"** (**Complexity** here just means its Big-O cost.)

> *"Each call does O(n) merging and makes two half-size calls, so T(n) = 2T(n/2) + O(n): log n levels of O(n) work, O(n log n) in total, with O(log n) stack depth."*

**3. When you write \`in\`, \`pop(0)\` or a slice inside a loop: "What does that line cost?"**

Name the hidden O(n) **before** they ask, and offer the fix:

> *"\`in\` on a list is a linear scan, so inside this loop it's O(n²). I'll build a set once so each check is O(1) on average. And \`pop(0)\` shifts everything, so I'll use a deque with \`popleft\`."*

(**Linear** means O(n): growing in step with n.)

**Follow-ups to expect:**
- *"What if an attacker chose the dictionary keys?"* Average case can break: lookups could degrade to O(n).
- *"Can you avoid the recursion depth?"* Rewrite it as a loop, for O(1) stack space.
- *"What's the space of your memoised version?"* O(n) for the stored answers, plus the stack depth.

The interviewer is checking that you can **count**, not recite. Show the counting. 💪`,words:["complexity","linear"],quiz:{q:"The interviewer asks 'is append O(1)?'. Which answer is best?",options:['"Yes, always."',`"No, it's O(n)."`,'"Amortised O(1): an occasional resize copies everything, but geometric growth makes n appends O(n) in total."'],answer:2,why:"Append isn't O(1) every time (resizes are O(n)), and it isn't O(n) overall either. 'Amortised O(1)' with the reason is the precise, complete answer."}},{emoji:"🏁",title:"Recap: counting the tricky cases",body:"You can now handle the three traps:\n\n- 💥 **One append can be O(n)** (a resize copies everything), but **geometric growth** makes n appends O(n) in total: **amortised O(1)**.\n- ⚖️ **Amortised** is a guarantee over any sequence; **average case** is an expectation over inputs. A dictionary's lookup is **average** O(1); a list's append is **amortised** O(1).\n- 🔁 Recursive **time = calls × work per call**; recursive **space = maximum depth × frame size**.\n- 📝 **T(n/2) + O(1) → O(log n)** (binary search). **2T(n/2) + O(n) → O(n log n)** (merge sort: log n levels, O(n) each). **2T(n − 1) + O(1) → O(2ⁿ)** (naive Fibonacci; fix with memoisation).\n- 🕵️ **Hidden O(n):** `in` on a list, `pop(0)`, `insert(0, x)`, slicing, `min`, `max`, `sum`, `index`, `count`, and string `+=` in a loop.\n- 🛠️ **Fixes:** a **set** for membership (O(1) average) and a **deque** with `popleft` for the front (O(1)).\n- 📏 Honest costs: `sorted` O(n log n), heapq push and pop O(log n), `len` O(1).\n\nNext up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉",words:[],quiz:{q:"Last one! Match: (a) T(n) = 2T(n/2) + O(n), (b) T(n) = T(n/2) + O(1).",options:["(a) O(log n), (b) O(n log n)","(a) O(n log n), merge sort; (b) O(log n), binary search","Both O(n)"],answer:1,why:"Two half-size calls with linear merging give log n levels of O(n) work: O(n log n). One half-size call with constant work is a chain of log n calls: O(log n)."}}],glossary:[{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"Big-O",meaning:"A label for how the cost of code grows as its input grows, keeping only the fastest-growing part. Written like O(n)."},{term:"n",meaning:"The size of the input, usually how many items are in a list."},{term:"O(1)",meaning:"Constant cost: the same however big the input is."},{term:"O(log n)",meaning:"Cost that rises by one step each time the input doubles: about 20 steps for a million items."},{term:"O(n)",meaning:"Cost that grows in step with the input."},{term:"O(n log n)",meaning:"n times log n: the typical cost of sorting. About 20 million steps for a million items."},{term:"O(n²)",meaning:"Cost that grows like n times n: doubling the input quadruples the work."},{term:"O(2ⁿ)",meaning:"Cost that doubles with each extra item. Hopeless beyond small inputs."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 20 for a million, 30 for a billion."},{term:"2ⁿ",meaning:"2 multiplied by itself n times. 2¹⁰ is 1,024."},{term:"sorting",meaning:"Putting items in order, smallest to largest."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"Python's ordered collection of items, written like [4, 8, 15]. It grows automatically."},{term:"element",meaning:"One item stored in a list."},{term:"array",meaning:"A block of memory where elements sit side by side in numbered slots, so any position can be read instantly."},{term:"memory",meaning:"The computer's fast working storage, where it keeps information while a program runs."},{term:"dynamic array",meaning:"An array that grows automatically when full by moving to a bigger block. Python's list is one."},{term:"capacity",meaning:"How many slots a dynamic array has reserved. Always at least its length."},{term:"length",meaning:"How many slots of a list are actually in use: how many elements it holds."},{term:"append",meaning:"Add an element to the end of a list: nums.append(16)."},{term:"method",meaning:"A tool attached to a value and used with a dot, like nums.append(16)."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"len",meaning:"A Python tool that gives a list's length. It's O(1) because the length is stored."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"allocate",meaning:"Reserve a block of memory for something new."},{term:"geometric growth",meaning:"Growing by a proportion of the current size, like doubling, rather than by a fixed number of slots."},{term:"CPython",meaning:"The main, official program that runs Python code."},{term:"amortised",meaning:"Describes cost averaged over a whole sequence of operations, guaranteed for every possible sequence. Append is amortised O(1)."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def fib(n):"},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"variable",meaning:"A named box that holds a value, like copies = 0."},{term:"for loop",meaning:"Code written like for x in items: that repeats its indented lines once for each item."},{term:"range()",meaning:"A Python tool that counts: range(n) gives 0, 1, ... up to n − 1."},{term:"_",meaning:"A variable name meaning 'I don't need this value', used when a loop just needs to repeat."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"*=",meaning:"Shorthand for 'multiply what's there': x *= 2 doubles x."},{term:"+=",meaning:"Shorthand for 'add to what's there': x += 1 adds one to x."},{term:"round",meaning:"A Python tool that rounds a number: round(1.666, 2) gives 1.67."},{term:"average case",meaning:"The expected cost on typical inputs. Unlucky inputs can do worse."},{term:"dictionary",meaning:"Python's structure that pairs each key with a value and finds keys fast, on average."},{term:"key",meaning:"What you look something up by in a dictionary, like a word whose meaning you want."},{term:"value",meaning:"What a dictionary gives back for a key."},{term:"hash map",meaning:"A structure that turns each key into a slot number with a quick calculation and jumps straight there. Python's dictionary is one."},{term:"hashing",meaning:"The quick calculation that turns a key into a slot number."},{term:"collision",meaning:"When two different keys land in the same slot of a hash map, so extra checking is needed."},{term:"set",meaning:"A Python collection of unique items, using hashing, so checking 'is x in here?' is O(1) on average."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"recursive",meaning:"Describes a function that calls itself."},{term:"complexity",meaning:"How much time or memory code needs as its input grows, described with Big-O."},{term:"recursion",meaning:"When a function calls itself on a smaller input."},{term:"base case",meaning:"The input small enough to answer directly, without another recursive call. It stops the recursion."},{term:"index",meaning:"An element's position number in a list, counting from 0."},{term:"slice",meaning:"A copy of part of a list: nums[1:] is a new list of everything from index 1 on. Copying costs time."},{term:"call stack",meaning:"The memory where Python keeps every function call that has started but not finished."},{term:"stack frame",meaning:"One unfinished call's entry on the call stack, holding its variables."},{term:"recursion depth",meaning:"The largest number of unfinished calls stacked up at once."},{term:"recurrence",meaning:"An equation giving a recursive function's cost in terms of its cost on smaller inputs."},{term:"T(n)",meaning:"Shorthand for 'the time to solve a problem of size n', used in recurrences."},{term:"binary search",meaning:"Finding a value in a sorted list by checking the middle and discarding the half it can't be in."},{term:"sorted",meaning:"Arranged in order, smallest to largest."},{term:"//",meaning:"Python's whole-number division: divide and drop the remainder, so 7 // 2 is 3."},{term:"merge sort",meaning:"A sorting algorithm that splits a list in half, sorts each half by calling itself, and merges the sorted halves."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"merge",meaning:"Combine two sorted lists into one sorted list by repeatedly taking the smaller front item."},{term:"while loop",meaning:"A loop that keeps repeating its indented lines as long as a condition is true."},{term:"and",meaning:"The Python word meaning both conditions must be true."},{term:"else",meaning:"The Python word for 'otherwise': runs when the if above it wasn't true."},{term:"extend",meaning:"A list method that adds every item of another list to the end."},{term:"recursion tree",meaning:"A drawing of every call of a recursive function, level by level, labelled with the work each does."},{term:"subset",meaning:"Any selection of items from a collection, from none to all. 3 items have 8 subsets."},{term:"n!",meaning:"n factorial: 1 × 2 × 3 × ... × n, the number of ways to arrange n items in order."},{term:"permutation",meaning:"One particular ordering of a set of items. 3 items have 6 permutations."},{term:"O(n!)",meaning:"Factorial cost: the cost of trying every ordering. Even worse than O(2ⁿ)."},{term:"exponential",meaning:"Growth by repeated multiplication, like O(2ⁿ): each extra item multiplies the work."},{term:"Fibonacci",meaning:"The sequence 0, 1, 1, 2, 3, 5, 8, ... where each number is the sum of the two before it."},{term:"memoisation",meaning:"Storing the result of each distinct call so it is never computed twice."},{term:"not in",meaning:"Python's way of asking 'is this missing?', as in n not in memo."},{term:"dynamic programming",meaning:"Solving a problem by solving each smaller problem once, storing the answers and reusing them."},{term:"built-in",meaning:"A tool that comes ready-made with Python, like len, min or sorted."},{term:"insert",meaning:"A list method that puts an item at a chosen position, shifting later items right."},{term:"pop",meaning:"A list method that removes and returns an item. pop() takes the last; pop(0) takes the first and shifts the rest."},{term:"min",meaning:"A Python tool that finds the smallest item, by looking at every one."},{term:"max",meaning:"A Python tool that finds the largest item, by looking at every one."},{term:"sum",meaning:"A Python tool that adds up every number in a list."},{term:"sorted()",meaning:"A Python tool that returns a sorted copy of a list, in O(n log n)."},{term:"string",meaning:`A piece of text in a program, such as "hello". Python strings can't be changed once made.`},{term:"queue",meaning:"A line where you add at the back and remove from the front: first in, first out."},{term:"deque",meaning:"Short for double-ended queue, said 'deck'. Adds and removes at either end in O(1)."},{term:"popleft",meaning:"The deque method that removes and returns the front item in O(1)."},{term:"import",meaning:"The Python word that brings in tools from a module."},{term:"module",meaning:"A toolbox of extra Python code, like collections or heapq."},{term:"join",meaning:'A string tool that glues a list of strings into one in a single pass: "".join(["a", "b"]) gives "ab".'},{term:"heapq",meaning:"A Python module that keeps a list arranged so the smallest item comes out first. Adding or removing is O(log n)."},{term:"bisect",meaning:"A Python module that does binary search on a sorted list."},{term:"10¹²",meaning:"1 followed by 12 zeros: a trillion."},{term:"byte",meaning:"One tiny storage box in memory, roughly enough for one letter of text."},{term:"gigabyte",meaning:"About a billion bytes."},{term:"integer",meaning:"A whole number, such as 7 or -3."},{term:"linear",meaning:"Another word for O(n): the cost grows in step with the input."}]};export{e as default};
