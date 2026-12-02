const e={id:"sorting-algorithms-and-keys",unitId:"binary-search-sorting",order:3,title:"Sorting algorithms, stability, custom keys and sorting as preprocessing",summary:"You will rarely write a sorting algorithm in an interview, but you will be asked how merge sort and quicksort work, what they cost, and why stability matters. This lesson traces both by hand, explains counting sort for small integer ranges, shows how Python's key functions give you multi-level sorts in one call, and teaches the sort-then-scan habit that turns many O(n^2) problems into O(n log n).",keyPoints:["Merge sort is O(n log n) in every case, uses O(n) extra space and is stable; quicksort is O(n log n) on average, O(n^2) in the worst case, sorts in place with about O(log n) stack, and is not stable.","Random pivots make quicksort's worst case extremely unlikely; pick merge sort for linked lists, data too big for memory, or when stability matters.","A stable sort keeps items with equal keys in their original order, so sorting by a secondary key and then the primary key gives a correct multi-level order.","Python's sorted and list.sort are stable and take a key function; a tuple key such as (dept, name) does both levels in one call.","Counting sort is O(n + k) for integers in the range 0 to k, beating comparison sorts when k is small; always say what k is.","Sort-then-scan: pay O(n log n) once (for example, sort intervals by start) and a single linear pass replaces an O(n^2) all-pairs check.","Quickselect uses quicksort's partition to find the kth smallest item in O(n) average time."],body:"",resources:[{title:"Python docs: Sorting techniques",url:"https://docs.python.org/3/howto/sorting.html",type:"article",free:!0},{title:"Real Python: Sorting algorithms in Python",url:"https://realpython.com/sorting-algorithms-python/",type:"article",free:!0},{title:"MIT 6.006 Introduction to Algorithms (sorting lectures)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0},{title:"Big-O Cheat Sheet: sorting table",url:"https://www.bigocheatsheet.com/",type:"article",free:!0}],video:{youtubeId:"es2T6KY45cA",title:"Merge Sort vs Quick Sort",channel:"udiprod"},check:[{q:"Compare merge sort and quicksort on worst-case time, extra space and stability, and say when you would pick each.",rubric:["Merge sort is O(n log n) in every case, uses O(n) extra space and is stable","Quicksort is O(n log n) on average but O(n^2) in the worst case, is in place with O(log n) stack, and is not stable","Random pivots make quicksort's worst case extremely unlikely","Pick merge sort for linked lists, external sorting or when stability matters; quicksort for in-memory arrays when space is tight"]},{q:"Explain what sort stability means and show with a tiny example why it lets you sort by a secondary key and then the primary key.",rubric:["Stable means items with equal keys keep their original relative order","Example: sort records by name, then stably sort by department; within each department names remain alphabetical","An unstable sort could scramble the secondary order","Python's sort is stable and accepts a key function, so a tuple key does both levels in one call"]},{q:"Describe the sort-then-scan pattern with an interval problem, and explain when counting sort would beat a comparison sort.",rubric:["Sort intervals by start in O(n log n); then one linear pass merges or detects overlaps by comparing each with the previous","Paying O(n log n) once makes the rest linear instead of checking all pairs at O(n^2)","Counting sort is O(n + k) when values are small integers bounded by k, avoiding the n log n comparison lower bound","Say what k is, because large k makes counting sort worse than comparison sorting"]}],bites:[{emoji:"📝",title:"Three ways to sort 500 exam papers",body:`You've got a stack of **500 exam papers** to sort by surname. Three friends offer to help, each with a different plan:

- 🐢 **Friend 1** goes through the whole pile pulling out every "A", then goes through again for every "B", then "C"... passing through the entire pile again and again.
- ✂️ **Friend 2** splits the pile in half, gets two helpers to sort one half each, then **merges** the two sorted halves by repeatedly taking whichever top sheet comes first alphabetically.
- 🎯 **Friend 3** picks one paper, say "Moyo", and throws every paper before M to the left and every paper after M to the right. Then does the same on each side.

These are real **sorting** strategies (sorting means putting things in order). Friend 2's plan is called **merge sort**; Friend 3's is **quicksort**. Each is an **algorithm**: a step-by-step recipe for solving a problem.

In a coding **interview** (a job interview where you solve programming puzzles out loud), you'll usually just call Python's ready-made sort. But the moment you do, a good interviewer asks: *"What does that cost? Is it stable? Could you do better?"* And many problems that look hard become easy once the data is sorted.

**By the end you'll be able to:**
- trace merge sort and quicksort by hand, and compare their time, memory and stability,
- explain stability with a concrete example, and sort by several levels in one line,
- know when **counting sort** beats them both,
- and use the **sort-then-scan** habit to turn slow problems into fast ones. 🚀`,words:["sorting","merge sort","quicksort","algorithm","interview"],quiz:{q:"Which friend's plan matches merge sort?",options:["Pull out all the A's, then all the B's, and so on","Split the pile, sort each half, then merge the two sorted halves","Pick one paper and throw others left or right of it"],answer:1,why:"Merge sort splits in half, sorts each half the same way, and merges. Picking one paper and splitting around it is quicksort."}},{emoji:"🔢",title:"Lists, positions and Python",explain:{what:"A list stores items at numbered positions (indexes) from 0; `sorted` returns a new list in order.",how:"`a[i]` reads the item at index i in one step, `len(a)` gives n, and `sorted(a)` (or `a.sort()`) puts the items in order using Timsort.",why:'These are the tools every sorting example uses, and knowing that the built-in sort is Timsort lets you answer "what does that cost?" later.'},body:"**Code** is a set of instructions for a computer, written in a programming language. We use **Python**, which reads almost like English.\n\nA **list** holds items in order, written with square brackets. Each item has a position number, its **index**, counting from **0**. Under the hood a Python list is an **array**: items stored side by side in the computer's memory, so jumping to any index is instant.\n\n```python\na = [5, 2, 4, 1, 3]\nprint(a[0], len(a))   # shows: 5 5\nprint(sorted(a))      # shows: [1, 2, 3, 4, 5]\n```\n\n- `a = [...]` makes a list and labels it `a`. A label like `a` is a **variable**: a name for a piece of data.\n- `a[0]` is the item at index 0 (the first one).\n- **`len(a)`** gives the length: how many items. We call this **n**, so here n = 5.\n- **`sorted(a)`** is Python's built-in sort: it hands back a **new** list in order. There's also `a.sort()`, which rearranges `a` itself.\n- `print(...)` shows things on the screen; anything after `#` is a **comment**, a note for humans the computer ignores.\n\nPython's sort uses an algorithm called **Timsort**, which is built on the merge idea from Friend 2. You'll understand exactly what that means, and what it costs, by the end of this lesson. 🧠",words:["code","Python","list","index","array","variable","len","n","sorted","print","comment","Timsort"],quiz:{q:"For `a = [5, 2, 4, 1, 3]`, what is `a[0]` and what does `sorted(a)` give?",options:["1 and [1, 2, 3, 4, 5]","5 and [1, 2, 3, 4, 5]","5 and [5, 2, 4, 1, 3]"],answer:1,why:"`a[0]` is the first item, 5. `sorted` returns a new ordered list without changing `a`, so `a[0]` is still 5."}},{emoji:"📈",title:"Big-O, and the magic of log n",explain:{what:"Big-O describes how an algorithm's work grows with n. For sorting we count comparisons.",how:"Count the comparisons on a small example, see how they grow: O(n log n) is about n × log n, where log n is the number of halvings from n down to 1; O(n²) grows like n × n.",why:"At a million items, n log n is 20 million but n² is a million million, so the label tells you whether a sort finishes in a blink or never."},body:`To compare sorting algorithms we count work and ask how it **grows** as n grows. That's **Big-O** (said "big oh").

What do we count? Mostly **comparisons**: one check of *"is this item smaller than that one?"*. A **comparison sort** is any sort that learns about the items only by comparing two at a time. Merge sort, quicksort and Python's sort are all comparison sorts.

You need three labels:
- **O(n)**: work grows in step with n.
- **O(n²)** ("n squared"): work grows like n × n. Double the items, **four times** the work.
- **O(n log n)**: about n × log n.

**log n** (short for the **logarithm** of n, base 2) is how many times you can halve n before reaching 1. Halving 8: 8 → 4 → 2 → 1, three times, so log 8 = 3. About 10 for a thousand, 20 for a million, 30 for a billion.

| n | O(n log n) | O(n²) |
|---|---|---|
| 1,000 | 10,000 | 1 million |
| 1 million | 20 million | 1 million million 😱 |
| 1 billion | 30 billion | a billion billion |

Two more phrases: the **worst case** is the most work an algorithm can ever do on n items; the **average case** is the typical work over random inputs. Some sorts have very different worst and average cases, and interviewers love asking about that gap. 🎯`,words:["Big-O","comparison","comparison sort","O(n)","O(n²)","O(n log n)","logarithm","log n","worst case","average case"],quiz:{q:"A sort is O(n²). The input grows from 1,000 to 2,000 items. The work grows by about...",options:["2 times","It stays the same","4 times"],answer:2,why:"n² means (2n) × (2n) = 4 × n². Doubling the input quadruples the work. An O(n) algorithm would only double."}},{emoji:"🪆",title:"Recursion and divide and conquer",explain:{what:"Recursion is a function calling itself on a smaller piece; divide and conquer splits a problem, solves the parts, and combines them.",how:"Each call handles one small step and hands the rest to a smaller call, until a base case answers directly. Unfinished calls wait on the call stack.",why:"Merge sort and quicksort are both recursive divide-and-conquer algorithms, and the call stack explains part of what they cost in memory."},body:"Both merge sort and quicksort use **divide and conquer**: split the problem into parts, solve each part, combine the results. And they solve each part the same way they solved the whole, using **recursion**: a **function** (a named, reusable recipe) that calls **itself** on a smaller piece. A function that does this is called **recursive**.\n\nThink of Russian dolls 🪆: to open the set, open the outer doll, then do the same to the doll inside, until you reach the tiny one that doesn't open. That smallest case, answered directly without calling itself again, is the **base case**.\n\n```python\ndef total(a):\n    if len(a) == 0:\n        return 0\n    return a[0] + total(a[1:])\n\nprint(total([4, 2, 3]))   # shows: 9\n```\n\n- `def` creates the function `total`.\n- **`if`** runs its line only when the condition is true. `==` asks \"equal?\". So: if the list is empty (the base case), **`return`** 0, handing that answer back.\n- Otherwise: the first item plus the total of **the rest**. `a[1:]` is a **slice**: a new list holding the items from index 1 to the end.\n\nTrace: `total([4, 2, 3])` = 4 + `total([2, 3])` = 4 + 2 + `total([3])` = 4 + 2 + 3 + `total([])` = 4 + 2 + 3 + 0 = **9**.\n\nWhile all those calls are waiting for answers, Python keeps a record of every unfinished call, called the **call stack**. Deep recursion means a tall call stack, which uses memory. Keep that in mind: it's part of quicksort's memory cost. 📚",words:["divide and conquer","recursion","function","recursive","base case","def","if","==","return","slice","call stack"],quiz:{q:"In `total`, what is the base case?",options:["An empty list, which returns 0","A list with one item","When a[0] is 4"],answer:0,why:"`if len(a) == 0: return 0` answers the smallest case directly. Every other call shrinks the list by one until it reaches that."}},{emoji:"🃏",title:"The merge step: two sorted piles into one",explain:{what:"Merging combines two already-sorted lists into one sorted list by repeatedly taking the smaller front item.",how:"Compare the two front items, move the smaller to the output, advance in that list; when one list runs out, copy the rest of the other.",why:"Each item is placed once, so merging n items costs O(n). It works because the smallest remaining item is always at one of the two fronts."},body:`Merge sort's clever part is the **merge**: combining two lists that are **already sorted** into one sorted list, in a single pass.

Back to the exam papers: you have two sorted piles face up. Look at the **top sheet** of each, take whichever comes first, put it on the output pile, and repeat. When one pile runs out, put the rest of the other pile on top in one go. It's already in order. 🃏

Merge \`[2, 5]\` with \`[1, 3, 4]\`:

| step | left pile front | right pile front | compare | take | output |
|---|---|---|---|---|---|
| 1 | 2 | 1 | 2 vs 1 | 1 (right) | [1] |
| 2 | 2 | 3 | 2 vs 3 | 2 (left) | [1, 2] |
| 3 | 5 | 3 | 5 vs 3 | 3 (right) | [1, 2, 3] |
| 4 | 5 | 4 | 5 vs 4 | 4 (right) | [1, 2, 3, 4] |
| 5 | 5 | (empty) | - | copy the rest: 5 | [1, 2, 3, 4, 5] |

Count the work: every item is placed into the output **exactly once**. Merging two piles with n items in total costs about **n** steps. That's O(n): cheap.

Why does this work? Because each pile is sorted, the smallest remaining item **must** be at the top of one of the two piles. You never need to look deeper. 🧠

This tiny routine is the heart of merge sort, of Python's Timsort, and of sorting data too big to fit in memory. Next: the code.`,words:["merge"],quiz:{q:"Merging `[1, 4]` with `[2, 3]`: what is taken in step 2?",options:["2 (right)","4 (left)","3 (right)"],answer:0,why:"Step 1 takes 1 from the left. Step 2 compares 4 with 2, and 2 is smaller, so it comes from the right pile."}},{emoji:"✂️",title:"Merge sort: the code",explain:{what:"The merge sort code: base case, split in half, sort each half recursively, then merge with two positions i and j.",how:"Return lists of 0–1 items unchanged. Otherwise sort a[:mid] and a[mid:], then repeatedly append the smaller front item (taking from the left on ties), and finally extend with whatever is left.",why:"It turns the merge idea into a complete sort, and the `<=` on ties is what makes it keep equal items in their original order."},body:`To sort a list: split it in half, sort each half (by calling merge sort on it), then merge the two sorted halves. A list of 0 or 1 items is already sorted: the base case.

\`\`\`python
def merge_sort(a):
    if len(a) <= 1:
        return a                          # base case: already sorted
    mid = len(a) // 2
    left = merge_sort(a[:mid])            # sort the first half
    right = merge_sort(a[mid:])           # sort the second half
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:           # <= takes from the left on ties: stable
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    out.extend(left[i:])                  # one of these is empty
    out.extend(right[j:])
    return out

print(merge_sort([5, 2, 4, 1, 3]))   # shows: [1, 2, 3, 4, 5]
\`\`\`

Line by line:
- **\`<=\`** means "less than or equal to". \`if len(a) <= 1: return a\` is the base case. Without it, the recursion would never stop.
- **\`//\`** divides and rounds down, so \`mid\` is a whole number. \`a[:mid]\` and \`a[mid:]\` are slices: the first half and the second half.
- The two recursive calls hand back **sorted** halves.
- \`out, i, j = [], 0, 0\`: an empty output list, and a position in each half.
- A **while loop** repeats while its condition is true. **\`and\`** means both must be true: keep going while **both** halves have items left.
- Compare the fronts and **\`append\`** (add to the end of a list) the smaller. **\`i += 1\`** means "add 1 to i": step forward in that half. **\`else\`** handles the other case.
- **\`extend\`** adds a whole list's items to the end. After the loop, one half still has leftovers; these two lines copy them over (the other adds nothing).

Notice the \`<=\` in the comparison. On a **tie**, we take from the **left** half. That tiny choice turns out to matter a lot, as you'll see in the stability bite. 👀`,words:["<=","//","while loop","and","append","+=","else","extend"],quiz:{q:"What would happen without the `if len(a) <= 1: return a` line?",options:["It would sort faster","The recursion would never stop, because it would keep splitting forever","It would return an empty list"],answer:1,why:"The base case is what ends the chain of calls. Without it, even a one-item list would be split and passed on again and again until Python gives up with an error."}},{emoji:"🌳",title:"Watch merge sort run",explain:{what:"A full trace of merge sort on [5, 2, 4, 1, 3], showing every split and merge.",how:"Each call splits its list in half until single items remain, then the merges combine sorted pieces back up: [2, 5] and [1, 3, 4] become [1, 2, 3, 4, 5].",why:"Seeing the whole call picture shows that the sorting happens in the merges and sets up counting the levels for the cost."},body:"Here's `merge_sort([5, 2, 4, 1, 3])` as a picture of every call. Each line is one call; indentation shows which call made it.\n\n```text\nmerge_sort([5, 2, 4, 1, 3])\n  merge_sort([5, 2])\n    merge_sort([5])          -> [5]\n    merge_sort([2])          -> [2]\n    merge [5] and [2]        -> [2, 5]\n  merge_sort([4, 1, 3])\n    merge_sort([4])          -> [4]\n    merge_sort([1, 3])\n      merge_sort([1])        -> [1]\n      merge_sort([3])        -> [3]\n      merge [1] and [3]      -> [1, 3]\n    merge [4] and [1, 3]     -> [1, 3, 4]\n  merge [2, 5] and [1, 3, 4] -> [1, 2, 3, 4, 5]\n```\n\nRead it top to bottom:\n1. The list of 5 splits into `[5, 2]` (first `5 // 2 = 2` items) and `[4, 1, 3]`.\n2. `[5, 2]` splits into `[5]` and `[2]`. Both are base cases. Merging them gives `[2, 5]`.\n3. `[4, 1, 3]` splits into `[4]` and `[1, 3]`. `[1, 3]` splits into `[1]` and `[3]`, which merge into `[1, 3]`. Then `[4]` and `[1, 3]` merge into `[1, 3, 4]`.\n4. Finally `[2, 5]` and `[1, 3, 4]` merge, exactly as in the merge-step table earlier, into `[1, 2, 3, 4, 5]`. 🎉\n\nNotice the shape: the list is chopped all the way down to single items (which are trivially sorted), and then everything is **built back up** by merges. All the real sorting work happens on the way **up**, in the merges.",quiz:{q:"In the trace, which two lists are merged last?",options:["[5] and [2]","[4] and [1, 3]","[2, 5] and [1, 3, 4]"],answer:2,why:"The top-level call merges its two sorted halves at the very end: [2, 5] from the first half and [1, 3, 4] from the second."}},{emoji:"🧮",title:"Merge sort's cost, derived",explain:{what:"Merge sort costs O(n log n) time in every case and O(n) extra space.",how:"There are about log n levels of halving, and the merges on each level touch all n items once, so the total is n × log n. Each merge writes into a new list, which needs space proportional to n.",why:"Its time never degrades, whatever the input order, which makes it predictable. The O(n) memory is the trade-off you mention when comparing it with quicksort."},body:`What do we count? Comparisons and item copies during merging.

**Levels.** Each level of calls halves the piece size: n, n/2, n/4, ... down to 1. That takes about **log n** levels. (For our 5 items: 5 → 2 or 3 → 1 or 2 → 1, so 3 levels below the top.)

**Work per level.** Across one whole level, every item is copied into exactly one merged output. So each level costs about **n**.

**Total:** log n levels × n work = about **n × log n**. That's **O(n log n)**.

\`\`\`text
level 0:  [5 2 4 1 3]                     merges touch 5 items
level 1:  [5 2]        [4 1 3]            merges touch 5 items
level 2:  [5] [2]      [4]  [1 3]         merges touch 2 items
level 3:                    [1] [3]
\`\`\`

And here's merge sort's superpower: the split is **always down the middle**, no matter what the data looks like. Sorted, reversed or random, the levels are the same. So merge sort is **O(n log n) in every case**: its worst case is the same as its average case. 💪

| n | about n × log n steps |
|---|---|
| 1,000 | 10,000 |
| 1 million | 20 million |
| 1 billion | 30 billion |

**The price: memory.** Each merge builds a brand-new \`out\` list as big as the two halves combined. **Extra space** (also called **auxiliary space**) is memory used beyond the input itself, and merge sort needs **O(n)** of it. For a billion items, that's room for another billion items. That's merge sort's main cost. 🧳`,words:["extra space","auxiliary space"],quiz:{q:"Merge sort on an already-sorted list of 1 million items takes roughly how many steps?",options:["About 1 million","About 20 million","About 1 million million"],answer:1,why:"Merge sort always splits down the middle, so sorted input costs the same as random input: n × log n = 1,000,000 × 20 = 20 million."}},{emoji:"🎯",title:"Quicksort: the idea",explain:{what:"Quicksort picks a pivot, partitions the list into smaller items (left) and the rest (right), then sorts each side.",how:"After partitioning, the pivot sits in its final position. Recursing on the left and right parts finishes the job without any merge step, all inside the original list.",why:"It sorts in place (little extra memory) and is very fast on average, which is why it's a classic, but its speed depends on picking good pivots."},body:`Quicksort is also divide and conquer, but it does the hard work **before** recursing instead of after. Friend 3's plan:

1. Pick one item as the **pivot** (the item everything else is compared against).
2. **Partition**: rearrange the list so everything **smaller** than the pivot is on its left and everything else is on its right.
3. Now the pivot is in its **final position**! It never needs to move again.
4. Recursively sort the left part and the right part. **No merge needed**: once both sides are sorted, the whole thing is sorted.

\`\`\`text
[4, 7, 2, 9, 1, 5]     pivot = 5
partition ->  [4, 2, 1]  5  [7, 9]
                smaller  ^   bigger
                     final spot
sort left -> [1, 2, 4]   sort right -> [7, 9]
result:  [1, 2, 4, 5, 7, 9]
\`\`\`

A big plus: quicksort sorts **in place**. That means it rearranges the items inside the original list, using only a small amount of extra memory, instead of building new lists like merge sort does. 📦

Merge sort: easy split (just cut in the middle), hard combine (merging). Quicksort: hard split (partitioning), no combine at all. Two mirror-image strategies for the same job.`,words:["pivot","partition","in place"],quiz:{q:"After one partition around pivot 5, why does 5 never need to move again?",options:["Everything smaller is left of it and everything bigger is right of it, so it's already where it belongs","Because 5 is the biggest item","Because quicksort stops after one partition"],answer:0,why:`In the final sorted list, the pivot's position is exactly "after all smaller items, before all bigger ones". Partition puts it there directly.`}},{emoji:"✍️",title:"Quicksort: the code",explain:{what:"The quicksort code: pick a random pivot, partition by swapping smaller items into a growing left zone, place the pivot, and recurse on both sides.",how:"Move the random pivot to the end. Scan j from lo to hi − 1; whenever a[j] < pivot, swap it to position i and grow i. Finally swap the pivot to i and sort lo..i−1 and i+1..hi.",why:"All the work is swaps inside the original list (in place), and the random pivot is the defence against quicksort's worst case."},body:"```python\nimport random\n\ndef quicksort(a, lo=0, hi=None):\n    if hi is None:\n        hi = len(a) - 1\n    if lo >= hi:\n        return                                    # 0 or 1 items: sorted\n    r = random.randint(lo, hi)                    # random pivot position\n    a[r], a[hi] = a[hi], a[r]                     # move pivot to the end\n    pivot = a[hi]\n    i = lo                                        # a[lo:i] holds items < pivot\n    for j in range(lo, hi):\n        if a[j] < pivot:\n            a[i], a[j] = a[j], a[i]\n            i += 1\n    a[i], a[hi] = a[hi], a[i]                     # pivot into its final place\n    quicksort(a, lo, i - 1)\n    quicksort(a, i + 1, hi)\n\nnums = [4, 7, 2, 9, 1, 5]\nquicksort(nums)\nprint(nums)   # shows: [1, 2, 4, 5, 7, 9]\n```\n\nLine by line:\n- **`import random`** brings in Python's **`random`** **module** (a toolbox of ready-made code) for picking random numbers.\n- `lo=0, hi=None` are **default values**: used when the caller doesn't give them. **`None`** is Python's \"nothing\". The first call works out `hi` as the last index.\n- `lo` and `hi` are the **inclusive** ends of the part being sorted. `if lo >= hi: return` is the base case: 0 or 1 items.\n- `random.randint(lo, hi)` picks a random index. The next line is a **swap** (exchanging two items' positions): Python can swap in one line, `a[r], a[hi] = a[hi], a[r]`. This moves the random pivot to the end.\n- `i` marks the end of the **\"smaller than pivot\" zone**: everything from `lo` up to (not including) `i` is smaller.\n- A **for loop** runs once for each `j` in **`range(lo, hi)`** (the numbers lo, lo + 1, ... up to hi − 1). Each item smaller than the pivot is swapped into the zone, and the zone grows by one.\n- After the loop, swap the pivot into position `i`: right between the two zones, its final home.\n- The two recursive calls sort each side, leaving the pivot alone.\n\nNotice: no new lists are created. Everything happens by swapping **inside** `a`. ✅",words:["import","module","random","default value","None","inclusive","swap","for loop","range"],quiz:{q:"What is true about everything from index lo up to (not including) i during the loop?",options:["It's all bigger than the pivot","It's all smaller than the pivot","It's already in final sorted order"],answer:1,why:`i marks the end of the "smaller than pivot" zone. Each time a smaller item is found, it's swapped to position i and i grows. The zone isn't necessarily sorted yet, just smaller.`}},{emoji:"🎬",title:"Watch a partition happen",explain:{what:"A step-by-step trace of quicksort's partition on [4, 7, 2, 9, 1, 5] with pivot 5.",how:"j scans each item; smaller ones are swapped into position i, growing the left zone. At the end, the pivot swaps into position i, landing between the zones.",why:"Tracing partition by hand is a common interview request, and it shows that the pivot's final position is fixed after a single pass."},body:`Partition \`[4, 7, 2, 9, 1, 5]\` with pivot **5** (suppose the random choice picked the last item, so no initial swap is needed). \`j\` scans the items; \`i\` marks where the next "smaller" item goes.

| j | a[j] | a[j] < 5? | action | list after | i after |
|---|---|---|---|---|---|
| start | - | - | - | [4, 7, 2, 9, 1, 5] | 0 |
| 0 | 4 | yes | swap a[0], a[0] | [4, 7, 2, 9, 1, 5] | 1 |
| 1 | 7 | no | nothing | [4, 7, 2, 9, 1, 5] | 1 |
| 2 | 2 | yes | swap a[1], a[2] | [4, 2, 7, 9, 1, 5] | 2 |
| 3 | 9 | no | nothing | [4, 2, 7, 9, 1, 5] | 2 |
| 4 | 1 | yes | swap a[2], a[4] | [4, 2, 1, 9, 7, 5] | 3 |
| end | - | - | swap a[3], a[5] (pivot) | [4, 2, 1, 5, 7, 9] | 3 |

What happened:
- 4 is smaller than 5: it "swaps with itself" (it's already in the zone) and the zone grows to 1 item.
- 7 is bigger: skipped.
- 2 is smaller: swapped into position 1, pushing 7 to position 2. Zone: 4, 2.
- 9: skipped. 1 is smaller: swapped into position 2. Zone: 4, 2, 1.
- Finally the pivot 5 swaps into position 3.

Result: **5 sits at index 3**, with 4, 2, 1 (all smaller) on its left and 7, 9 (both bigger) on its right. 🎉 Quicksort now recurses on \`[4, 2, 1]\` and \`[7, 9]\`, and 5 never moves again.

Notice the left side \`[4, 2, 1]\` isn't sorted yet. Partition only promises *smaller on the left, bigger on the right*. The recursive calls do the rest.`,quiz:{q:"Partition `[6, 3, 8, 1, 4]` with pivot 4 (the last item). Where does 4 end up?",options:["Index 2","Index 0","Index 4"],answer:0,why:"3 and 1 are the only items smaller than 4, so the zone grows to 2 (list becomes [3, 1, 8, 6, 4]). The pivot swaps into index 2: [3, 1, 4, 6, 8]."}},{emoji:"🎲",title:"Quicksort's cost: lucky and unlucky pivots",explain:{what:"Quicksort is O(n log n) on average but O(n²) in the worst case, when every pivot is the smallest or largest item.",how:"Good pivots halve the work each level (log n levels of n). Bad pivots remove one item per round: (n−1) + (n−2) + ... + 1, about n × n ÷ 2. Choosing pivots at random makes the bad pattern astronomically unlikely.",why:"Knowing the worst case, what triggers it (sorted input with an end pivot), and the random-pivot fix is a classic interview question."},body:`What do we count? Comparisons with the pivot. Partitioning m items costs about m comparisons.

**Lucky case.** If the pivot lands near the middle, each side is about half the size. That's about log n levels of n work each, just like merge sort: **O(n log n)**. With random pivots, this is what happens **on average**.

**Unlucky case.** If the pivot is always the **smallest or largest** item, one side is empty and the other has everything except the pivot. Each round only gets rid of one item. Example: always picking the **last** item as pivot on an **already sorted** list. Count it for 5 items:

| round | items being partitioned | comparisons |
|---|---|---|
| 1 | 5 | 4 |
| 2 | 4 | 3 |
| 3 | 3 | 2 |
| 4 | 2 | 1 |
| **total** | | **10** |

That's 4 + 3 + 2 + 1 = n × (n − 1) ÷ 2 = 5 × 4 ÷ 2 = 10. In general about n × n ÷ 2, which is **O(n²)**:

| n | worst-case comparisons |
|---|---|
| 1,000 | about 500,000 |
| 1 million | about 500 billion |
| 1 billion | about 500 million billion: it would never finish 💀 |

**The fix: random pivots.** If the pivot is chosen at random, getting a terrible pivot at **every** level is astronomically unlikely, like flipping a coin and getting heads a million times in a row. So in practice quicksort runs in O(n log n), and is often faster than merge sort because swapping inside one list is very efficient.

In an interview, never say *"quicksort is O(n log n)"* without the qualifier: *"O(n log n) on average, O(n²) worst case; random pivots make the worst case extremely unlikely."* 🗣️`,words:["random pivot"],quiz:{q:"Quicksort always picks the last item as pivot. Which input of 1,000 items is the slowest?",options:["A random list","A list of 1,000 different random numbers","An already-sorted list"],answer:2,why:"On sorted input, the last item is always the largest, so each partition removes just the pivot: about 1,000 × 999 ÷ 2 ≈ 500,000 comparisons instead of about 10,000."}},{emoji:"🔀",title:"Quicksort's memory, and why it isn't stable",explain:{what:"Quicksort uses O(log n) extra space (its call stack) and is not stable; merge sort is stable thanks to `<=` in its merge.",how:"Quicksort's calls nest about log n deep with decent pivots. Its long-distance swaps can move one equal item past another. Merge sort takes the left item on ties, preserving original order.",why:"These two facts, plus the time costs, are exactly what you compare when choosing between the algorithms."},body:'**Memory.** Quicksort rearranges items inside the list, so it\'s in place. Its only extra memory is the **call stack**: the record of unfinished recursive calls. With good pivots, the calls nest about log n deep, so the extra space is **O(log n)**: about 20 waiting calls for a million items. Tiny! (With terrible pivots the stack could grow to n deep; a common trick of always recursing into the **smaller** side first, and looping on the larger, caps it at O(log n).)\n\n**Stability.** A sort is **stable** if items that are equal on what you\'re sorting by keep their original order. Quicksort is **not** stable, because partition swaps items across long distances, so equal items can leapfrog each other.\n\nWatch it happen. Sort these pairs by their number: `[(2, "a"), (2, "b"), (1, "c")]`. Suppose `(1, "c")` is the pivot. Neither `(2, "a")` nor `(2, "b")` is smaller than 1, so the loop does nothing, and the final pivot swap exchanges positions 0 and 2:\n\n```text\nbefore:  (2,"a")  (2,"b")  (1,"c")\nafter:   (1,"c")  (2,"b")  (2,"a")\n```\n\nThe two items with number 2 started as **a then b** and ended as **b then a**. Their original order was lost. 😬\n\nCompare merge sort: on a tie, the `<=` takes from the **left** half, and left-half items came earlier in the original list. So equal items keep their order: merge sort is **stable**. That one character, `<=` rather than `<`, is the difference. ✨',words:["O(log n)","stable"],quiz:{q:"Why is merge sort stable?",options:["It never compares equal items","On a tie, the `<=` takes the item from the left half, which came earlier in the original list","It sorts in place"],answer:1,why:"Equal items keep their relative order because the earlier one (from the left half) always goes first. With `<` the right one would go first and stability would break."}},{emoji:"⚖️",title:"Choosing between them",explain:{what:"A comparison of merge sort and quicksort on worst-case time, average time, extra space and stability, plus when to use each and the quickselect bonus.",how:"Merge sort: always O(n log n), O(n) space, stable; best for stability, linked lists and data bigger than memory. Quicksort: O(n log n) average, O(n²) worst, O(log n) space, unstable; best in memory when space is tight.",why:"Interviewers rarely ask you to write a sort, but they often ask you to compare these two and justify a choice. Quickselect shows partition is useful beyond sorting."},body:`| | merge sort | quicksort |
|---|---|---|
| worst-case time | O(n log n) | O(n²), very unlikely with random pivots |
| average time | O(n log n) | O(n log n), often faster in practice |
| extra space | O(n) | O(log n) call stack, in place |
| stable? | yes | no |

**Pick merge sort when:**
- **Stability matters** (more on why in the next bite).
- You're sorting a **linked list**: a chain of items where each one points to the next, with no instant jumping to a position. Merging only ever walks forwards and can just re-point the links, so it fits perfectly; quicksort's jumping around doesn't.
- The data is **too big for memory**. This is **external sorting**: sort chunks that do fit, save each sorted chunk to **disk** (the computer's large, slower long-term storage), then merge the chunks, which is exactly merge sort's merge step.

**Pick quicksort when:** sorting an in-memory array where memory is tight and stability doesn't matter.

**Bonus: quickselect.** Want the k-th smallest item, without sorting everything? Partition once: the pivot lands at its final index p. If p is the position you want, done! Otherwise, recurse into **only** the side containing it. Because you throw away one side each time, the work is about n + n/2 + n/4 + ..., which adds up to about **2n**: O(n) on average. That's **quickselect**, a great answer to *"find the k-th largest element"*. 🎯`,words:["linked list","external sorting","disk","quickselect"],quiz:{q:"You must sort 500 GB of data on a computer with 16 GB of memory. Which approach?",options:["Merge-based external sorting: sort chunks that fit, save them, then merge","Quicksort, because it's in place","Counting sort"],answer:0,why:"The data can't all be in memory at once. Sorting chunks and then merging sorted chunks only ever needs the fronts of each chunk, which is merge sort's merge step."}},{emoji:"🏢",title:"Stability in action: multi-level sorting",explain:{what:"Stability means equal keys keep their original order, which lets two stable sorts build a multi-level order.",how:"Sort by the secondary key first (name), then by the primary key (department). Items tying on department keep the name order from the first pass.",why:'Real data is full of ties, and stable sorting is how spreadsheets do "sort by A, then B". An unstable sort would scramble the secondary order.'},body:`Python's \`sorted\` and \`.sort()\` use **Timsort**, a merge-based algorithm: O(n log n) time, O(n) extra space, and **stable**.

Here's why stability matters. Staff records: group by department, and alphabetical by name within each department.

\`\`\`python
staff = [("Tendai", "Sales"), ("Anesu", "Eng"), ("Rudo", "Sales"), ("Chipo", "Eng")]

step1 = sorted(staff, key=lambda p: p[0])     # by name: Anesu, Chipo, Rudo, Tendai
step2 = sorted(step1, key=lambda p: p[1])     # then by department, stably
print(step2)
# shows: [('Anesu', 'Eng'), ('Chipo', 'Eng'), ('Rudo', 'Sales'), ('Tendai', 'Sales')]
\`\`\`

- Each record is a **tuple**: a small fixed group of values in round brackets. \`p[0]\` is the name, \`p[1]\` the department.
- The **key** is what a sort compares. \`key=lambda p: p[0]\` means "compare by name". A **\`lambda\`** is a tiny unnamed function written in one line.
- The second sort compares **only departments**. Anesu and Chipo tie on "Eng". A stable sort leaves them in the order they arrived: alphabetical, from step 1. Same for Rudo and Tendai.

| after | order |
|---|---|
| start | Tendai/Sales, Anesu/Eng, Rudo/Sales, Chipo/Eng |
| step 1 (name) | Anesu/Eng, Chipo/Eng, Rudo/Sales, Tendai/Sales |
| step 2 (department) | **Anesu, Chipo** (Eng), **Rudo, Tendai** (Sales) |

An **unstable** sort (like quicksort) could output Chipo before Anesu, scrambling the alphabetical order step 1 created.

The rule: sort by the **secondary key** (the tie-breaking level, name) **first**, then by the **primary key** (the main grouping, department) **last**. The last sort decides the main grouping; stability preserves the earlier order inside each group. 🧷`,words:["tuple","key","lambda","secondary key","primary key"],quiz:{q:"To list students by grade, alphabetical within each grade, using two stable sorts, which comes first?",options:["Sort by grade first, then by name","Sort by name first, then by grade","Either order works"],answer:1,why:"The secondary key (name) goes first, the primary key (grade) last. The last sort sets the grouping; stability keeps names alphabetical within each grade."}},{emoji:"🔑",title:"Key tricks: one call, many levels",explain:{what:"A tuple key like (department, name) sorts by several levels in a single call, because tuples compare item by item.",how:"Build the key as a tuple in priority order. Negate a number to flip its direction, or pass reverse=True to flip the whole sort (which stays stable).",why:"It's the cleanest way to do multi-level sorts in Python, and knowing when you still need two stable passes (non-numeric descending levels) shows real understanding."},body:`Two passes work, but Python has a shortcut: a **tuple key**. Python compares tuples **item by item**: first the first items; only if they tie, the second items; and so on.

\`\`\`python
staff = [("Tendai", "Sales"), ("Anesu", "Eng"), ("Rudo", "Sales"), ("Chipo", "Eng")]
one_call = sorted(staff, key=lambda p: (p[1], p[0]))
print(one_call)
# shows: [('Anesu', 'Eng'), ('Chipo', 'Eng'), ('Rudo', 'Sales'), ('Tendai', 'Sales')]
\`\`\`

The key \`(department, name)\` compares departments first, and names only on a tie. **One call does both levels.** 🎉

More key tricks:
- **Biggest first:** \`reverse=True\` flips the order (and stays stable). For numbers you can also negate: \`key=lambda s: -s[1]\`.
- **Mixed directions in one call:** grade high-to-low, name A-to-Z:

\`\`\`python
students = [("Rumbi", 70), ("Farai", 85), ("Kuda", 70), ("Ana", 85)]
print(sorted(students, key=lambda s: (-s[1], s[0])))
# shows: [('Ana', 85), ('Farai', 85), ('Kuda', 70), ('Rumbi', 70)]
\`\`\`

Negating the grade makes 85 become −85, which is *smaller* than −70, so higher grades come first. The name then breaks ties alphabetically.
- **By length:** \`sorted(words, key=len)\` sorts words from shortest to longest.

When can't you negate? You can't put a minus sign in front of a name. So *"names Z-to-A, then something A-to-Z"* is easiest as **two stable passes**, adding \`reverse=True\` to just one of them. That's where understanding stability still pays off. 💡`,words:["reverse"],quiz:{q:'What does `sorted([("Bo", 3), ("Al", 5), ("Cy", 5)], key=lambda s: (-s[1], s[0]))` give?',options:["[('Bo', 3), ('Al', 5), ('Cy', 5)]","[('Cy', 5), ('Al', 5), ('Bo', 3)]","[('Al', 5), ('Cy', 5), ('Bo', 3)]"],answer:2,why:"The key negates the number, so 5s come before 3. Among the 5s, names break the tie A-to-Z: Al then Cy. Bo (3) comes last."}},{emoji:"🧱",title:"The n log n wall, and how to climb over it",explain:{what:"Comparison sorts can't beat about n × log n comparisons in the worst case; counting sort escapes that by not comparing.",how:"There are n! possible orderings, and each yes/no comparison can at best halve them, so about log(n!) ≈ n log n comparisons are needed. Counting sort instead tallies how many times each small integer appears.",why:"It explains why O(n log n) is the best a comparison sort can promise, and when (small integer ranges) a different approach can be faster."},body:`Can any comparison sort beat O(n log n)? In general, **no**. Here's why, in plain words.

The number of possible orderings of n items is **n factorial**, written n!: n × (n − 1) × ... × 2 × 1. Three items have 3 × 2 × 1 = **6** possible orderings. A sort's job is to figure out which ordering is the right one.

Each comparison is a yes/no question, so at best it rules out **half** of the remaining possibilities. How many halvings does it take to narrow n! possibilities down to one? About log of n!, which works out to roughly **n × log n**. 🧱 That's the wall: no comparison sort can do better in the worst case.

| items | possible orderings (n!) |
|---|---|
| 3 | 6 |
| 10 | 3,628,800 |
| 20 | about 2.4 billion billion |

**How to climb over it: don't compare at all.** If the values are **integers** (whole numbers) in a small range, from 0 up to some maximum **k**, you can simply **count** how many of each value there are, and write them out in order. That's **counting sort**.

Think of sorting a whole year group's exam marks, which are whole numbers from 0 to 100. Instead of comparing papers, you put out 101 trays labelled 0 to 100 and drop each paper in its tray. Then you collect the trays in order. 🗃️ No comparisons, ever.

The catch is k. With 101 trays that's fine. If the marks could be any number up to a billion, you'd need a billion trays. So always ask: **how big is k?**`,words:["factorial","integer","k","counting sort"],quiz:{q:"How many possible orderings do 4 items have?",options:["24","16","8"],answer:0,why:"4! = 4 × 3 × 2 × 1 = 24. A sort must narrow those 24 possibilities down to the single correct one."}},{emoji:"🗃️",title:"Counting sort: code and cost",explain:{what:"Counting sort sorts small whole numbers (0 to k) by tallying each value and writing them out in order. It costs O(n + k).",how:"Make k + 1 counters, add 1 to counters[x] for each item, then for each value from 0 to k write it out as many times as it was counted.",why:"It beats O(n log n) when k is small, but becomes useless when k is huge, so stating k is part of every correct answer."},body:`\`\`\`python
def counting_sort(a, k):
    counts = [0] * (k + 1)             # counts[v] = how many times v appears
    for x in a:
        counts[x] += 1
    out = []
    for v in range(k + 1):
        out.extend([v] * counts[v])    # write v out counts[v] times
    return out

print(counting_sort([3, 1, 0, 3, 2, 1], 3))   # shows: [0, 1, 1, 2, 3, 3]
\`\`\`

Line by line:
- \`[0] * (k + 1)\` makes a list of k + 1 zeros: one counter ("tray") for each value 0 to k.
- The first loop reads each item \`x\` and adds 1 to its counter.
- The second loop goes through values 0 to k in order. \`[v] * counts[v]\` makes a list with \`v\` repeated that many times, and \`extend\` adds them to the output.

Trace on \`[3, 1, 0, 3, 2, 1]\` with k = 3:

| after reading | counts[0] | counts[1] | counts[2] | counts[3] |
|---|---|---|---|---|
| 3 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 3 | 1 | 1 | 0 | 2 |
| 2 | 1 | 1 | 1 | 2 |
| 1 | 1 | 2 | 1 | 2 |

Write out one 0, two 1s, one 2, two 3s: \`[0, 1, 1, 2, 3, 3]\`. ✅

**Cost:** one pass over the n items, plus one pass over the k + 1 counters: **O(n + k)** time and O(k) extra space.

| situation | n | k | counting sort | O(n log n) sort |
|---|---|---|---|---|
| 10 million exam marks 0–100 | 10 million | 100 | about 10 million steps 🚀 | about 230 million |
| 10 numbers up to 1 billion | 10 | 1 billion | about 1 billion steps 🐌 | about 35 |

When k is small (ages 0–120, letters a–z, colours 0–2), it wins. When k is huge compared with n, it's terrible. That's why you must **always say what k is**.`,words:["O(n + k)"],quiz:{q:"You must sort 1 million ages, each a whole number from 0 to 120. Roughly how many steps does counting sort take?",options:["About 1 million (n + k ≈ 1,000,121)","About 20 million","About 120 million"],answer:0,why:"O(n + k) = 1,000,000 + 121 ≈ 1 million. A comparison sort would need about n log n = 20 million comparisons."}},{emoji:"📅",title:"Sort-then-scan: merging intervals",explain:{what:"Sort-then-scan: sort the data once, then solve the problem in one simple pass. Here: sort intervals by start, then merge overlaps.",how:"After sorting by start, compare each interval only with the last merged block: if it starts at or before that block's end, extend the block; otherwise begin a new block.",why:"Sorting makes overlapping intervals sit next to each other, so one pass replaces checking every pair (O(n²))."},body:`Many problems become a single easy pass once the data is sorted. The classic: **merging overlapping intervals**. An **interval** is a pair \`[start, end]\`, like a meeting from 1 to 3. Two intervals **overlap** if they share any time. Given:

\`[[1, 3], [8, 10], [2, 6], [15, 18], [9, 11]]\`

combine any that overlap into one block.

**The naive approach** (the first obvious idea): compare every pair to see whether they overlap: about n × (n − 1) ÷ 2 comparisons, **O(n²)**. Worse, merging can create new overlaps, so you might have to repeat. 😩

**The fix: sort by start time first.** After sorting, any interval that overlaps the current block must come **right after** it. So you only ever compare each interval with the **previous** block. One pass.

\`\`\`python
def merge_intervals(intervals):
    out = []
    for start, end in sorted(intervals):          # sorts by start, then end
        if out and start <= out[-1][1]:           # overlaps the last block
            out[-1][1] = max(out[-1][1], end)     # extend it
        else:
            out.append([start, end])              # start a new block
    return out

print(merge_intervals([[1, 3], [8, 10], [2, 6], [15, 18], [9, 11]]))
# shows: [[1, 6], [8, 11], [15, 18]]
\`\`\`

Line by line:
- \`sorted(intervals)\` orders the pairs by their first item (start), using the second to break ties.
- \`for start, end in ...\` unpacks each pair into two names.
- \`out[-1]\` is the **last** block so far (negative indexes count from the end), and \`out[-1][1]\` is its end.
- \`if out and start <= out[-1][1]\`: if there **is** a last block, and this interval starts before (or exactly when) that block ends, they overlap. Extend the block's end to whichever is later. **\`max\`** gives the bigger of two numbers.
- Otherwise there's a gap: start a new block.

This habit is called **sort-then-scan**: pay for one sort, then one simple pass does the rest. 🧹`,words:["interval","overlap","naive approach","max","sort-then-scan"],quiz:{q:"After sorting, the last block is [1, 6] and the next interval is [6, 9]. What happens?",options:["They overlap (6 <= 6), so the block becomes [1, 9]","A new block [6, 9] starts","The interval is thrown away"],answer:0,why:"The test is start <= end of the last block: 6 <= 6 is true, so they touch and merge. The block's end becomes max(6, 9) = 9."}},{emoji:"🎬",title:"Watch the intervals merge, and count the savings",explain:{what:"A trace of merging intervals after sorting, and why sort-then-scan costs O(n log n) in total.",how:"Each sorted interval is compared once with the last block, so the scan is O(n). The sort is O(n log n), which dominates the total.",why:"It turns an O(n²) pairwise check into O(n log n), the difference between 500 billion and 20 million steps for a million intervals, and the same pattern solves many other problems."},body:`Sorted order: \`[1, 3], [2, 6], [8, 10], [9, 11], [15, 18]\`.

| interval | last block before | overlap? | out after |
|---|---|---|---|
| [1, 3] | none | - | [[1, 3]] |
| [2, 6] | [1, 3] | 2 <= 3, yes | [[1, 6]] |
| [8, 10] | [1, 6] | 8 <= 6, no | [[1, 6], [8, 10]] |
| [9, 11] | [8, 10] | 9 <= 10, yes | [[1, 6], [8, 11]] |
| [15, 18] | [8, 11] | 15 <= 11, no | [[1, 6], [8, 11], [15, 18]] |

Result: \`[[1, 6], [8, 11], [15, 18]]\`. ✅

**The cost.** O(n log n) for the sort, plus O(n) for the scan. The total is the bigger one: **O(n log n)**. Don't forget to include the sort! Saying "it's O(n)" because the loop is O(n) is a classic slip.

| intervals | sort-then-scan (about n log n) | all pairs (about n × n ÷ 2) |
|---|---|---|
| 1,000 | 10,000 | 500,000 |
| 1 million | 20 million | 500 billion 😱 |

**The same move solves lots of problems:**
- **Meeting rooms:** can one person attend all meetings? Sort by start, check whether any meeting starts before the previous one ends.
- **Duplicates:** sort, then compare each item with its neighbour. Equal neighbours = duplicates.
- **Pair sums:** sort, then use **two pointers**: one marker at each end, moving inwards, instead of trying every pair.

When stuck, ask yourself: *"What would this look like if the input were sorted?"* And ask the interviewer: *"May I sort the input, or must I keep its original order?"* 🗣️`,words:["two pointers"],quiz:{q:"A sort-then-scan solution sorts n items and then makes one pass. What is its total cost?",options:["O(n), because the pass is O(n)","O(n²)","O(n log n), because the sort dominates"],answer:2,why:"Total = O(n log n) for the sort + O(n) for the scan. The larger term wins, so it's O(n log n). Leaving the sort out is a common slip."}},{emoji:"🪤",title:"Traps beginners fall into",body:"1. **Saying quicksort is O(n log n) without qualification.** That's the average. The worst case is **O(n²)**; mention random pivots as the fix.\n2. **Writing `<` instead of `<=` in merge sort's merge.** That takes from the right half on ties and breaks stability. Use `<=`.\n3. **Getting the two-pass order backwards.** Secondary key **first**, primary key **last**. Better still, use a tuple key.\n4. **Forgetting merge sort's O(n) extra space.** It's not in place. Say so when comparing it with quicksort.\n5. **Using counting sort without stating k.** Its cost is O(n + k), not O(n). If k is huge, it's the wrong tool.\n6. **Forgetting the sort's cost in a sort-then-scan answer.** The scan is O(n), but the total is O(n log n).\n7. **Sorting when the original order must be kept.** Some problems need the answer in input order. Ask before you sort.\n8. **Forgetting the base case in a recursive sort.** Without `if len(a) <= 1`, the calls never stop.",quiz:{q:`A candidate says: "Counting sort is O(n), so it's always the fastest." What's wrong?`,options:["Nothing, it's correct","Counting sort only works on lists of 10 items","It's O(n + k); when k (the value range) is huge, it's far slower than an O(n log n) sort"],answer:2,why:"Counting sort walks all k + 1 counters. Sorting 10 numbers up to a billion means a billion counters, versus about 35 comparisons for a normal sort."}},{emoji:"🎤",title:"How this shows up in interviews",body:`After you call \`sorted\`, expect *"How does that work?"* or *"Can you do better than sorting?"*. Have this ready: **Python uses Timsort, which is O(n log n) time, O(n) extra space, and stable.**

Know merge sort's cost in words: *"two half-size problems plus a merge that touches every item once, giving log n levels of n work each."*

**What to say out loud:**
- *"Sorting first costs O(n log n), then one pass is O(n), so the total is O(n log n), compared with O(n²) for checking all pairs."*
- *"Merge sort is O(n log n) in every case and stable, but needs O(n) extra space. Quicksort is in place with an O(log n) stack, but O(n²) in the worst case; random pivots make that very unlikely."*
- *"I'd pick merge sort for linked lists, data bigger than memory, or when stability matters; quicksort for in-memory arrays when memory is tight."*
- *"The values are bounded by k, so counting sort gives O(n + k). Here k is 100, so that's a win."*

**Follow-up questions to expect:**
- *"Sort data that doesn't fit in memory."* Sort chunks that fit, save them, then merge the chunks, as merge sort does.
- *"Which input breaks a naive quicksort?"* Sorted input with a first- or last-item pivot; also lists where every value is equal, if the partition doesn't handle ties well.
- *"Show me why stability matters."* The department-then-name example.

Test these **edge cases** (extreme or unusual inputs): an empty list, one item, already sorted, reverse sorted, and all values equal. 🧪`,words:["edge case"],quiz:{q:'The interviewer asks: "Why not just use quicksort everywhere?" Strongest answer?',options:['"Quicksort is always the fastest."','"Merge sort is newer."',`"Quicksort has an O(n²) worst case and isn't stable; merge sort guarantees O(n log n), is stable, and suits linked lists and data bigger than memory."`],answer:2,why:"It names quicksort's two real weaknesses and the concrete situations where merge sort wins, which is exactly the trade-off the question is probing."}},{emoji:"🏁",title:"Recap: sorted!",body:`Here's what you now know:

- ✂️ **Merge sort:** split, sort halves, merge. **O(n log n) always**, **O(n) extra space**, **stable** (thanks to \`<=\`).
- 🎯 **Quicksort:** partition around a pivot, recurse. **O(n log n) average**, **O(n²) worst**, **in place** with an O(log n) stack, **not stable**.
- 🎲 **Random pivots** make quicksort's worst case extremely unlikely.
- ⚖️ Pick merge sort for **stability**, **linked lists** and **external sorting**; quicksort for in-memory arrays when memory is tight.
- 🧷 **Stable** means equal keys keep their original order, which makes *"secondary key first, primary key last"* work.
- 🔑 Python's sort (**Timsort**) is stable and takes a **key**; a **tuple key** like \`(dept, name)\` sorts by several levels in one call.
- 🗃️ **Counting sort** is **O(n + k)** for whole numbers up to k. Always say what k is.
- 📅 **Sort-then-scan** turns O(n²) pair checks into O(n log n), as in merging intervals.

Next up: the **✅ Check**. Explain these in your own words and see what you've nailed. 🎉`,quiz:{q:"Last one! Which sort is stable AND guaranteed O(n log n) in the worst case?",options:["Merge sort","Quicksort","Counting sort with a huge k"],answer:0,why:"Merge sort always splits in the middle (O(n log n) every time) and its `<=` merge keeps ties in order. Quicksort is neither guaranteed nor stable."}}],glossary:[{term:"sorting",meaning:"Putting items into order, such as smallest to largest or A to Z."},{term:"merge sort",meaning:"A sort that splits the list in half, sorts each half the same way, then merges the sorted halves. O(n log n) always, stable."},{term:"quicksort",meaning:"A sort that picks a pivot, moves smaller items left and larger right, then sorts each side. Fast on average, not stable."},{term:"algorithm",meaning:"A step-by-step recipe for solving a problem."},{term:"interview",meaning:"Here: a technical job interview, where you solve programming puzzles out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"A collection of items kept in order, written in Python with square brackets like [5, 2, 4]."},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"array",meaning:"Items stored side by side in memory so any position can be reached in one step. Python lists are arrays underneath."},{term:"variable",meaning:"A name that labels a piece of data, like a or nums."},{term:"len",meaning:"A Python tool that gives how many items a list holds."},{term:"n",meaning:"Shorthand for the number of items being sorted."},{term:"sorted",meaning:"Python's built-in sorting tool: sorted(a) returns a new list in order. a.sort() sorts a itself."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code, starting with #. The computer ignores it."},{term:"Timsort",meaning:"The algorithm behind Python's sorted and .sort(): merge-based, O(n log n) time, O(n) extra space, stable."},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, written like O(n) or O(n log n)."},{term:"comparison",meaning:"One check of whether one item is smaller than another."},{term:"comparison sort",meaning:"A sort that learns about the items only by comparing two at a time. Merge sort and quicksort are comparison sorts."},{term:"O(n)",meaning:"Work that grows in step with n. Twice the items, twice the work."},{term:"O(n²)",meaning:"Work that grows like n × n. Double the items and the work goes up four times."},{term:"O(n log n)",meaning:"Work of about n times log n: about 20 million steps for a million items. The cost of a good comparison sort."},{term:"logarithm",meaning:"How many times you can halve a number before reaching 1. Base 2 is used here."},{term:"log n",meaning:"Short for the logarithm of n: about 10 for a thousand, 20 for a million, 30 for a billion."},{term:"worst case",meaning:"The most work an algorithm can ever do on an input of size n."},{term:"average case",meaning:"The typical amount of work over random inputs of size n."},{term:"divide and conquer",meaning:"Solving a problem by splitting it into parts, solving each part, and combining the results."},{term:"recursion",meaning:"A function solving a problem by calling itself on smaller pieces of the same problem."},{term:"function",meaning:"A named, reusable recipe of instructions, run by writing its name with brackets, like merge_sort(a)."},{term:"recursive",meaning:"Describes a function that uses recursion, meaning it calls itself."},{term:"base case",meaning:"The smallest version of a problem, answered directly so the recursion stops."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"if",meaning:`Python's "only do this when the condition is true".`},{term:"==",meaning:`Python's "are these equal?" check.`},{term:"return",meaning:"Hands a result back from a function and stops the function."},{term:"slice",meaning:"A new list made from part of another, like a[1:] (from index 1 to the end) or a[:mid] (up to, not including, mid)."},{term:"call stack",meaning:"Python's record of every function call that has started but not finished. Deep recursion makes it tall."},{term:"merge",meaning:"Combine two sorted lists into one sorted list by repeatedly taking the smaller front item."},{term:"<=",meaning:'"Less than or equal to". 3 <= 3 is true.'},{term:"//",meaning:"Python's divide-and-round-down: 5 // 2 is 2."},{term:"while loop",meaning:"A loop that keeps repeating as long as its condition stays true."},{term:"and",meaning:`Python's "both must be true".`},{term:"append",meaning:"Add one item to the end of a list."},{term:"+=",meaning:`Shorthand for "add this to what's already there": i += 1 means i = i + 1.`},{term:"else",meaning:"The part after an if that runs when the condition is false."},{term:"extend",meaning:"Add every item of another list to the end of a list."},{term:"extra space",meaning:"Memory an algorithm needs on top of the input itself."},{term:"auxiliary space",meaning:"Another name for extra space: memory used beyond the input."},{term:"pivot",meaning:"In quicksort, the item chosen to split the others into smaller and larger groups."},{term:"partition",meaning:"Quicksort's step that rearranges the list so items smaller than the pivot come before it and the rest after it."},{term:"in place",meaning:"Sorting by rearranging items inside the original list, using only a small amount of extra memory."},{term:"import",meaning:"The Python word that loads a module, like import random."},{term:"module",meaning:"A toolbox of ready-made code you can load into your program."},{term:"random",meaning:"Python's module for random choices; random.randint(lo, hi) picks a random whole number from lo to hi."},{term:"default value",meaning:"The value an input takes if the caller doesn't give one, like lo=0."},{term:"None",meaning:`Python's word for "nothing here".`},{term:"inclusive",meaning:"Counted in. With inclusive ends lo and hi, both a[lo] and a[hi] are part of the range."},{term:"swap",meaning:"Exchange the positions of two items. In Python: a[i], a[j] = a[j], a[i]."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for j in range(lo, hi):"},{term:"range",meaning:"A Python tool that counts: range(2, 5) gives 2, 3, 4, stopping just before 5."},{term:"random pivot",meaning:"Choosing quicksort's pivot at random, which makes the O(n²) worst case astronomically unlikely."},{term:"O(log n)",meaning:"Work or memory that grows with the number of halvings of n: about 20 for a million."},{term:"stable",meaning:"A sort is stable if items with equal keys keep the order they had before sorting."},{term:"linked list",meaning:"A chain of items where each one points to the next, with no instant jumping to a position."},{term:"external sorting",meaning:"Sorting data too big for memory: sort chunks that fit, save them to disk, then merge the sorted chunks."},{term:"disk",meaning:"A computer's large, slower long-term storage, as opposed to its fast working memory."},{term:"quickselect",meaning:"Using quicksort's partition to find the k-th smallest item, recursing into only one side: O(n) on average."},{term:"tuple",meaning:'A small fixed group of values in round brackets, like ("Rudo", "Sales"). Tuples compare item by item.'},{term:"key",meaning:"What a sort compares. Python's key= takes a function that turns each item into its key."},{term:"lambda",meaning:"A way to write a tiny unnamed function in one line, like lambda p: p[0]."},{term:"secondary key",meaning:"In a multi-level sort, the key that only decides order among items tying on the primary key."},{term:"primary key",meaning:"In a multi-level sort, the key that decides the main grouping."},{term:"reverse",meaning:"reverse=True tells sorted to put items in the opposite order (biggest first). It stays stable."},{term:"factorial",meaning:"n! means n × (n − 1) × ... × 1: the number of possible orderings of n items. 3! is 6."},{term:"integer",meaning:"A whole number, like 0, 7 or 100."},{term:"k",meaning:"In counting sort, the largest possible value; values run from 0 to k."},{term:"counting sort",meaning:"Sorting small whole numbers by counting how many of each value appear, then writing them out in order. O(n + k)."},{term:"O(n + k)",meaning:"Work that grows with the number of items plus the size of the value range."},{term:"interval",meaning:"A pair [start, end], such as a meeting from 9 to 11."},{term:"overlap",meaning:"Two intervals overlap if they share any time: one starts before (or when) the other ends."},{term:"naive approach",meaning:"The first, obvious way to solve a problem, usually correct but slow."},{term:"max",meaning:"A Python tool that gives the biggest of its inputs: max(6, 9) is 9."},{term:"sort-then-scan",meaning:"Sorting the data once, then solving the problem with one simple pass through it."},{term:"two pointers",meaning:"A trick for sorted lists: keep one marker at each end and move them inwards instead of checking every pair."},{term:"edge case",meaning:"An extreme or unusual input, such as an empty list, one item, or all values equal."}]};export{e as default};
