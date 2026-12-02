const e={id:"hashing-prefix-map-and-limits",unitId:"hashing",order:3,title:"Prefix sums with a map, sets for sequences, and when a hash map is wrong",summary:"This lesson covers two advanced hash-map techniques and the limits of hash maps. Pairing a running prefix sum with a map counts the subarrays that sum to k in one pass, and a set finds the longest run of consecutive numbers in unsorted data in O(n). It closes with when a hash map is the wrong tool (ordering, memory, worst-case guarantees, floating-point keys) and what to use instead.",keyPoints:["Every subarray sum is a difference of two prefix sums, so at each position look up how many earlier prefixes equal current_prefix - k.","Seed the map with {0: 1} for the empty prefix, so subarrays that start at index 0 are counted.","Look up before inserting the current prefix; otherwise, when k is 0, each position pairs with itself and the count is too high.","Prefix sum plus map is O(n) time and O(n) space, replacing the O(n^2) double loop.","Longest consecutive sequence: put everything in a set and only start counting upwards from numbers whose predecessor is absent; each number is walked at most once, so O(n) total, beating sorting at O(n log n).","A hash map has no useful order: for sorted output, min/max or 'next larger key', use a sorted structure, heap or balanced tree.","When data does not fit in memory, stream, sort externally or use a database; when worst-case guarantees matter, a balanced tree gives O(log n) guaranteed versus the map's average O(1)."],body:"",resources:[{title:"NeetCode: Longest Consecutive Sequence",url:"https://neetcode.io/problems/longest-consecutive-sequence",type:"practice",free:!0},{title:"GeeksforGeeks: Count subarrays with sum equal to k",url:"https://www.geeksforgeeks.org/number-subarrays-sum-exactly-equal-k/",type:"article",free:!0},{title:"Python wiki: Time complexity of built-in operations",url:"https://wiki.python.org/moin/TimeComplexity",type:"article",free:!0}],video:{youtubeId:"fFVZt-6sgyo",title:"Subarray Sum Equals K - Prefix Sums - Leetcode 560 - Python",channel:"NeetCode"},check:[{q:"In the prefix-sum-plus-map solution for counting subarrays that sum to k, why do you seed the map with {0: 1}, and what goes wrong if you insert the current prefix before looking it up?",rubric:["Every subarray sum is prefix[j] minus prefix[i], so you look up how many earlier prefixes equal current prefix minus k","The seed {0: 1} represents the empty prefix so subarrays starting at index 0 are counted","If you insert before looking up, an element pairs with itself when k is 0 and overcounts","The result is O(n) time and O(n) space, replacing the O(n^2) double loop"]},{q:"Explain why the set-based longest consecutive sequence algorithm is O(n) even though it contains a while loop inside a for loop.",rubric:["Only numbers with no predecessor in the set start a walk, so each run is counted from its start exactly once","Every number is visited by at most one upward walk","Total work across all walks is bounded by n set lookups, each average O(1)","This beats sorting first, which would be O(n log n)"]},{q:"Give two situations where a hash map is the wrong tool and say what you would use instead in each.",rubric:["When you need ordering, such as sorted output, min/max or next larger key, a map has no order; use a sorted structure, heap or balanced tree","When the data will not fit in memory, use streaming, external sorting or a database","When worst-case guarantees matter under adversarial keys, a balanced tree gives guaranteed O(log n) versus the map's average O(1)","Python dict insertion order since 3.7 is a feature to use deliberately, not a substitute for a sorted structure"]}],bites:[{emoji:"🚗",title:"The 50-mile mystery",body:`You're on a long car journey. The dashboard shows the **total distance driven** since you set off. Someone asks:

> *"Was there any stretch of this trip that was exactly 50 miles long?"*

You didn't record every stretch. There are thousands of possible start and end points! 😵 But you can answer from the dashboard readings alone: **a stretch is exactly 50 miles whenever two readings differ by 50.**

If the dashboard reads 173 now, a 50-mile stretch ends right here exactly when it once read **123**. So all you need is a record of **which readings you've passed**. Check the record, add the current reading, drive on. 🛣️

That's the whole trick behind the first technique in this lesson. It solves a classic programming job **interview** puzzle in one pass that most people solve with a slow loop inside a loop.

Then we'll see a second trick: finding the longest run of back-to-back numbers (like 1, 2, 3, 4) in a jumbled list, **without** putting it in order first. 🔗

And finally we'll turn around and ask a question strong candidates answer without being prompted: **when is the go-to lookup tool the wrong choice?**

**By the end you'll be able to:**
- count stretches of a list that add up to a target, in one pass, and explain two tiny details that make it correct,
- explain why a loop inside a loop can still be fast,
- and name situations where a lookup table is the wrong tool, and what to use instead.

Every term gets explained as it appears. Let's go! 🚀`,words:["interview"],quiz:{q:"The dashboard reads 230 now. A 50-mile stretch ends here exactly when it earlier read...",options:["280","50","180"],answer:2,why:"Distance between two readings is their difference: 230 − 180 = 50. 280 would be in the future, and 50 is the stretch length, not a reading."}},{emoji:"📋",title:"Lists, indexes and code",explain:{what:"A list (or array) holds elements in a row, each at an index from 0. n is the number of elements. Integers are whole numbers, possibly negative.",how:"`nums[3]` reads the element at index 3; `len(nums)` gives n. In this lesson elements can be negative.",why:"Every technique in this lesson walks a list by index and adds up elements. Negative numbers matter because they make running totals go down as well as up."},body:`**Code** is a set of instructions for a computer. We'll write ours in **Python**, a language that reads almost like English.

A **list** keeps numbers in a row, written in square brackets. Computer people also call a row of values like this an **array**.

\`\`\`python
nums = [1, 2, 1, -1, 2]
print(nums[0])     # shows: 1
print(nums[3])     # shows: -1
print(len(nums))   # shows: 5
\`\`\`

Each value is an **element**, and its position is its **index**, counting from **0**. So \`nums[3]\` is the fourth element, −1. **\`len\`** gives the number of elements. \`print\` shows something on screen, and text after \`#\` is a **comment**, a note the computer ignores.

We'll use **n** for *how many elements there are*. Here n = 5, with indexes 0 to 4:

\`\`\`text
index:   0   1   2   3   4
nums:  [ 1,  2,  1, -1,  2 ]
\`\`\`

Notice the −1. In this lesson numbers **can be negative**. That small detail will matter a lot later: it's exactly what breaks a popular shortcut. 👀

The numbers in our lists are **integers**: whole numbers like 4, 0 or −3, with no decimal part. (Numbers *with* a decimal point behave strangely as lookup keys, and we'll see why at the end.)`,words:["code","Python","list","array","element","index","len","print","comment","n","integer"],quiz:{q:"In `nums = [1, 2, 1, -1, 2]`, what is `nums[4]`?",options:["-1","2","Nothing: it doesn't exist"],answer:1,why:"Counting from 0, index 4 is the fifth and last element, 2. −1 is at index 3."}},{emoji:"📏",title:"Big-O: the cost labels",explain:{what:"Big-O labels how work grows with the input size n: O(1), O(log n), O(n), O(n log n), O(n²). Average case is the typical cost; worst case is the unluckiest.",how:"Count the steps for n items and keep the fastest-growing part. Compare labels at a thousand and a million to feel the difference.",why:"This lesson turns O(n²) solutions into O(n) ones, and its final part depends on the gap between average and worst case."},body:`To compare approaches we use **Big-O** (said "big oh"): a label for *how the work grows as the input grows*.

| Label | Meaning | n = 1,000 | n = 1 million |
|---|---|---|---|
| **O(1)** | constant: same work whatever n is | 1 | 1 |
| **O(log n)** | goes up one step each time n doubles | 10 | 20 |
| **O(n)** | grows in step with n | 1,000 | 1 million |
| **O(n log n)** | the usual cost of **sorting** (putting in order) | 10,000 | 20 million |
| **O(n²)** | grows like n × n | 1 million | 1 trillion |

At very roughly a billion simple steps per second, 1 trillion steps is about a quarter of an hour, while 1 million is a thousandth of a second. ⏱️

Two more terms:

- **Average case**: the typical cost over normal inputs.
- **Worst case**: the cost on the unluckiest possible input.

Some tools are fast in the average case but slow in the worst case. That difference will matter at the end of the lesson, when we ask when the usual fast tool is the wrong one. 🎲`,words:["Big-O","O(1)","O(log n)","O(n)","O(n log n)","sorting","O(n²)","average case","worst case"],quiz:{q:"An approach is O(n²). Roughly how many steps is that at n = 10,000?",options:["10,000","100 million","20,000"],answer:1,why:"10,000 × 10,000 = 100,000,000: a hundred million. 20,000 would be O(n) done twice."}},{emoji:"🧮",title:"Prefix sums: the dashboard readings",explain:{what:"A prefix sum is a running total: prefix[j] is the total of the first j elements, with prefix[0] = 0 for the empty prefix.",how:"Build it by adding each element to the previous total. The sum of the subarray from index i to j − 1 is prefix[j] − prefix[i]: everything up to the end minus everything before the start.",why:"It turns any subarray sum into the difference of two running totals, exactly like two dashboard readings. That's the foundation of the one-pass technique."},body:`A **subarray** is a stretch of **neighbouring** elements, with no gaps, such as indexes 1 to 3. Not any selection: the elements must sit next to each other (the word for that is **contiguous**).

A **prefix sum** is a running total: \`prefix[j]\` is **the total of the first j elements**. The total of **no** elements is 0, so \`prefix[0] = 0\`. That zero is called the **empty prefix**: the dashboard reading before you've driven anywhere. 🚗

For \`nums = [1, 2, 1, -1, 2]\`:

| j | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| prefix[j] | 0 | 1 | 3 | 4 | 3 | 5 |

Each is the previous plus the next element: 0, then 0 + 1 = 1, then 1 + 2 = 3, then 3 + 1 = 4, then 4 + (−1) = 3, then 3 + 2 = 5.

Here's the key fact:

> **The sum of the subarray covering indexes i to j − 1 is \`prefix[j] − prefix[i]\`.**

Why? \`prefix[j]\` is everything up to the end of the stretch; \`prefix[i]\` is everything before its start. Subtract, and only the stretch is left. Exactly like the two dashboard readings.

Example: indexes 1 to 2 (values 2 and 1) sum to prefix[3] − prefix[1] = 4 − 1 = **3**. Check: 2 + 1 = 3. ✅

Notice the readings went **down** at j = 4 (from 4 to 3), because of the −1. With negative numbers, running totals can go up and down. Like a car reversing. 🔙`,words:["subarray","contiguous","prefix sum","empty prefix"],quiz:{q:"Using the table, what's the sum of indexes 2 to 4 (values 1, −1, 2)?",options:["prefix[5] − prefix[2] = 5 − 3 = 2","prefix[4] − prefix[2] = 0","prefix[5] − prefix[1] = 4"],answer:0,why:"Indexes 2 to 4 means i = 2 and j − 1 = 4, so j = 5: prefix[5] − prefix[2] = 5 − 3 = 2. Check: 1 − 1 + 2 = 2."}},{emoji:"🎯",title:"The puzzle, and the slow way",explain:{what:"The brute force way to count subarrays with sum k: try every start, extend every end, and count when the running sum equals k.",how:"An outer loop picks the start i, an inner loop moves the end j forward while adding up. About n × n ÷ 2 pairs, so O(n²).",why:"It's the obvious first answer, and its O(n²) cost at a million elements is what we'll beat. Negative numbers rule out the sliding-window shortcut."},body:"**The puzzle:** given a list `nums` and a number `k`, **count** the subarrays whose sum is exactly k. Numbers may be negative.\n\nFor `nums = [1, 2, 1, -1, 2]` and `k = 3`, the answer is **3**.\n\nThe most direct, try-everything solution is called **brute force**: try every start and every end.\n\n```python\ndef count_brute(nums, k):\n    total = 0\n    for i in range(len(nums)):\n        s = 0\n        for j in range(i, len(nums)):\n            s += nums[j]\n            if s == k:\n                total += 1\n    return total\n\nprint(count_brute([1, 2, 1, -1, 2], 3))   # 3\n```\n\nThe words:\n- A **function** is a named, reusable recipe. **`def`** starts one; **`return`** hands back the answer.\n- A **loop** repeats code. A **for loop** runs its indented lines once for each value. The tool `range()` counts: `range(a, b)` gives a up to b − 1 (and `range(b)` starts from 0).\n- **`+=`** adds to what's there. **`if`** runs its line only when its condition is true; `==` asks \"equal?\".\n\nHow it works: the outer loop fixes the start `i`. The inner loop (a loop inside a loop, called a **nested loop**) extends the end `j` one step at a time, keeping a running sum `s`, and counts each time `s` hits k.\n\nThere are about **n × n ÷ 2** (start, end) pairs, so **O(n²)**:\n\n| n | pairs, about n × n ÷ 2 |\n|---|---|\n| 1,000 | half a million: fine ✅ |\n| 1 million | half a trillion: far too slow ❌ |\n\n**Why not a shortcut?** A popular trick, the **sliding window**, keeps a stretch and grows or shrinks it, assuming that adding an element always makes the sum **bigger**. With negative numbers that's false: the sum can go **down** as the stretch grows. So the window can't tell which way to move. We need something else. 🤔",words:["brute force","function","def","return","loop","for loop","range()","+=","if","nested loop","sliding window"],quiz:{q:"Why doesn't a sliding window work when numbers can be negative?",options:["Because windows can't hold negative numbers","Because adding an element can make the sum smaller, so the window can't tell whether to grow or shrink","Because sliding windows are always O(n²)"],answer:1,why:"A sliding window assumes growing the stretch increases the sum. Negative numbers break that, so its move-left-or-right decision stops making sense."}},{emoji:"💡",title:"The insight: look up the earlier reading",explain:{what:"At each position, a subarray ending there sums to k exactly when an earlier prefix equals current prefix − k. A dictionary counts how often each prefix has appeared.",how:"Walk the list keeping a running prefix. At each step, add the count of earlier prefixes equal to prefix − k (one dictionary lookup), then record the current prefix.",why:"It replaces the inner loop over all starts with a single O(1) lookup, turning O(n²) into O(n)."},body:`Combine the prefix fact with the dashboard trick.

A subarray **ending here** has sum k exactly when some **earlier** prefix equals:

> **current prefix − k**

because then *current prefix − earlier prefix = k*. That's the odometer: a 50-mile stretch ends here when an earlier reading was 50 less.

So as we walk through the list, we **don't** need to remember every subarray. We only need to remember **how many times each prefix value has appeared so far**. Then, at each position:

1. update the running prefix,
2. ask *"how many earlier prefixes equal prefix − k?"*, and add that many to the answer,
3. record the current prefix.

"How many times has each value appeared?" is a job for a **hash map**: a structure storing **key → value** pairs that finds any key in **O(1) on average**, by calculating where the key lives instead of searching. In Python it's a **dictionary**, written with curly brackets.

Here, the **key** is a prefix value and the **value** is how many times it's appeared:

\`\`\`python
seen = {0: 1}             # prefix 0 has appeared once
print(seen.get(0, 0))     # shows: 1
print(seen.get(7, 0))     # shows: 0  (7 hasn't appeared)
seen[3] = 1               # record that prefix 3 appeared once
\`\`\`

**\`.get(key, 0)\`** reads a key's value, or gives 0 if the key isn't there. A tool used with a dot like this is called a **method**.

The question "how many earlier prefixes equal prefix − k?" becomes **one** O(1) lookup. No inner loop. ⚡`,words:["hash map","dictionary","key","value","get","method"],quiz:{q:"The running prefix is 10 and k = 4. Which earlier prefix value marks the start of a subarray summing to 4?",options:["14","4","6"],answer:2,why:"We need current − earlier = k, so earlier = 10 − 4 = 6. 14 would give a sum of −4."}},{emoji:"🐍",title:"The one-pass solution in code",explain:{what:"The one-pass count: a running prefix plus a dictionary of prefix counts, seeded with {0: 1}, looking up prefix − k before recording prefix.",how:"For each element, add it to prefix, add seen.get(prefix − k, 0) to the total, then increase seen[prefix] by one. Return the total.",why:"It's the complete O(n) solution, and its two small details (the seed and the order) are exactly what interviewers probe."},body:`\`\`\`python
def subarray_sum_count(nums, k):
    seen = {0: 1}            # the empty prefix has occurred once
    prefix = 0
    total = 0
    for x in nums:
        prefix += x
        total += seen.get(prefix - k, 0)       # look up first
        seen[prefix] = seen.get(prefix, 0) + 1  # then record this prefix
    return total

print(subarray_sum_count([1, 2, 1, -1, 2], 3))   # 3
\`\`\`

Line by line:
- \`seen\` maps each prefix value to how many times it has occurred. It **starts** as \`{0: 1}\`, because before reading anything the running total is 0, and that counts as one earlier prefix (the empty prefix). Putting starting contents into a structure before the main loop is called a **seed**.
- \`prefix\` is the running total; \`total\` is the answer so far.
- For each element \`x\`:
  - extend the running prefix,
  - **look up**: how many earlier prefixes equal \`prefix - k\`? Each one marks the start of a subarray ending here with sum k, so add that many to \`total\`,
  - **then record**: add one to the count for the current prefix.
- Return the total.

Two details look tiny but are essential:
1. the **seed** \`{0: 1}\`,
2. the **order**: look up **before** recording.

Change either one, and the answer goes wrong. We'll prove both with examples shortly. First, a full trace to watch it work. 🔍`,words:["seed"],quiz:{q:"In `subarray_sum_count`, what does `seen.get(prefix - k, 0)` count?",options:["How many elements equal k","How many earlier prefixes equal prefix − k, which is how many subarrays ending here sum to k","The length of the current subarray"],answer:1,why:"Each earlier prefix equal to prefix − k is a start point whose subarray up to here sums to k. Adding that count adds those subarrays."}},{emoji:"🔍",title:"Worked example: [1, 2, 1, -1, 2] with k = 3",explain:{what:"A step-by-step trace of the prefix-plus-map count on [1, 2, 1, −1, 2] with k = 3.",how:"At each step, update prefix, look up prefix − 3 in seen and add its count to total, then record prefix. Three matches give the answer 3.",why:"Tracing confirms each match corresponds to a real subarray, and shows that two answers depended on the empty prefix 0, which motivates the seed."},body:`Let's trace every step. "need" is \`prefix − 3\`.

| Step | x | prefix | need = prefix − 3 | seen[need] | total | seen after |
|---|---|---|---|---|---|---|
| start | | 0 | | | 0 | {0:1} |
| 1 | 1 | 1 | −2 | 0 | 0 | {0:1, 1:1} |
| 2 | 2 | 3 | 0 | 1 | 1 | {0:1, 1:1, 3:1} |
| 3 | 1 | 4 | 1 | 1 | 2 | {0:1, 1:1, 3:1, 4:1} |
| 4 | −1 | 3 | 0 | 1 | 3 | {0:1, 1:1, 3:2, 4:1} |
| 5 | 2 | 5 | 2 | 0 | 3 | {0:1, 1:1, 3:2, 4:1, 5:1} |

Answer: **3**. Which subarrays did it find?

| Step | matched earlier prefix | subarray | check |
|---|---|---|---|
| 2 | 0 (the empty prefix) | indexes 0 to 1: \`[1, 2]\` | 1 + 2 = 3 ✅ |
| 3 | 1 (after index 0) | indexes 1 to 2: \`[2, 1]\` | 2 + 1 = 3 ✅ |
| 4 | 0 (the empty prefix) | indexes 0 to 3: \`[1, 2, 1, -1]\` | 1 + 2 + 1 − 1 = 3 ✅ |

How do we know where each subarray starts? A matched prefix that was recorded **after index i − 1** means the subarray starts at index i. The empty prefix (recorded before anything) means it starts at index 0.

Notice step 4: the prefix went back **down** to 3, thanks to the −1. A sliding window would have been confused; the map doesn't care. 😎

And notice something about steps 2 and 4: **two of the three answers matched the empty prefix 0.** Remember that. 👀`,words:[],quiz:{q:"At step 4 the prefix is 3 and need is 0. Why does seen[0] equal 1 there, not 2?",options:["Because prefix 0 has only ever been seen once: the seeded empty prefix","Because the map was reset","Because 0 is never recorded"],answer:0,why:"The running prefix never returned to 0 during the walk; the only 0 is the seed. (seen[3] is the entry that reached 2.)"}},{emoji:"🌱",title:"Why seed the map with {0: 1}?",explain:{what:"The seed {0: 1} records the empty prefix (total 0 before any element) as having occurred once.",how:"A subarray starting at index 0 has sum k when the current prefix minus 0 equals k, which needs prefix 0 in the map. Without the seed, every such subarray is missed: the example returns 1 instead of 3.",why:"Forgetting the seed is the most common mistake with this technique, and interviewers often ask about it directly."},body:`Two of the three answers started at **index 0**, and both were found by matching the prefix **0**. That 0 is the **empty prefix**: the total before any element. The dashboard reading at the starting line. 🏁

What if we forgot the seed and started with an empty map?

\`\`\`python
def no_seed(nums, k):
    seen, prefix, total = {}, 0, 0         # forgot the {0: 1} seed
    for x in nums:
        prefix += x
        total += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return total

print(no_seed([1, 2, 1, -1, 2], 3))   # 1  (wrong! the right answer is 3)
\`\`\`

Trace the difference:

| Step | prefix | need | with seed | without seed |
|---|---|---|---|---|
| 2 | 3 | 0 | seen[0] = 1, found \`[1, 2]\` | 0 isn't there: **missed** |
| 3 | 4 | 1 | found \`[2, 1]\` | found \`[2, 1]\` |
| 4 | 3 | 0 | seen[0] = 1, found \`[1, 2, 1, -1]\` | **missed** again |

Without the seed, **every subarray starting at index 0 is missed**, because finding one needs an earlier prefix of 0, and without the seed, 0 was never recorded. The function returns 1 instead of 3. 😱

The seed \`{0: 1}\` says: ***"I have passed the starting line once."*** That one entry lets the formula \`current prefix − earlier prefix = k\` work for stretches that start at the very beginning. No special case needed. ✅

(It's the same reason the prefix list itself starts with a 0: so ranges starting at index 0 need no special treatment.)`,words:[],quiz:{q:"For `nums = [3]` and `k = 3`, what does `no_seed` return, and what's correct?",options:["no_seed returns 0; the correct answer is 1","Both return 1","no_seed returns 1; the correct answer is 0"],answer:0,why:"The prefix becomes 3 and need is 0. Without the seed, 0 isn't in the map, so it counts nothing. With the seed it finds the subarray [3]."}},{emoji:"⚠️",title:"Why look up BEFORE recording?",explain:{what:"Looking up before recording ensures each position only pairs with earlier prefixes.",how:"If the current prefix is recorded first, then when k = 0 the lookup for prefix − 0 finds the entry just added, pairing the position with itself (an empty subarray), and every position overcounts by one.",why:"It's a subtle, testable mistake: the code looks almost identical but gives wrong answers for k = 0. Explaining the order shows real understanding."},body:`The current prefix stands for *"everything up to here"*. If you record it **before** looking up, the lookup can find the entry you **just** added.

When does that matter? When **k = 0**. Then the lookup is for \`prefix − 0\`, which is the current prefix itself. It finds itself, pairing this position with itself. That corresponds to an **empty** subarray (zero elements), which shouldn't count. So every position adds one too many.

\`\`\`python
def wrong_order(nums, k):
    seen, prefix, total = {0: 1}, 0, 0
    for x in nums:
        prefix += x
        seen[prefix] = seen.get(prefix, 0) + 1   # insert first (wrong)
        total += seen.get(prefix - k, 0)
    return total

print(wrong_order([1, 2], 0))   # 2, wrong: the right answer is 0
\`\`\`

Trace \`wrong_order([1, 2], 0)\`:

| Step | x | prefix | record first: seen after | lookup prefix − 0 | total |
|---|---|---|---|---|---|
| 1 | 1 | 1 | {0:1, 1:1} | seen[1] = 1 (itself!) | 1 |
| 2 | 2 | 3 | {0:1, 1:1, 3:1} | seen[3] = 1 (itself!) | 2 |

It claims 2 subarrays sum to 0. But \`[1]\`, \`[2]\` and \`[1, 2]\` sum to 1, 2 and 3. **None** sum to 0. 🙃

**Look up first, then record**, and a position can only pair with **earlier** prefixes, which is exactly what "a stretch that ends here and started before" means. Like checking your notebook of old dashboard readings *before* writing down the current one. 📓`,words:["empty subarray"],quiz:{q:"With insert-before-lookup, what does `wrong_order([5, 5, 5], 0)` return? (Correct answer: 0.)",options:["0","1","3"],answer:2,why:"Each of the three positions records its prefix (5, 10, 15) and then immediately finds it, adding 1 each time: 3. No subarray actually sums to 0."}},{emoji:"⚖️",title:"Cost, trade-off and variations",explain:{what:"The prefix-plus-map count costs O(n) time and O(n) space, and the same skeleton solves related puzzles by changing what the map stores.",how:"One O(1)-average lookup and update per element gives O(n) time; up to n + 1 prefixes stored gives O(n) space. Store first indexes for 'longest', or prefix % k for 'divisible by k'.",why:"Stating the memory-for-speed trade-off is expected in interviews, and recognising the variations means one idea solves a family of problems."},body:`**Time:** one pass over n elements. Each step does one lookup and one update in the dictionary, each O(1) on average. So **O(n) time**.

**Space:** the map can hold up to n + 1 different prefixes (the seed plus one per position). So **O(n) space**.

| | Brute force | Prefix + map |
|---|---|---|
| Time | O(n²) | O(n) |
| Extra space | O(1) | O(n) |
| n = 1 million | half a trillion steps | about a million steps |

That's a **trade-off**: giving up one thing (memory) to gain another (speed). Say it out loud:

> *"I traded O(n) memory to go from O(n²) to O(n) time."*

**Variations** use the same skeleton, changing what the map stores:

- **"Longest subarray with sum k":** store the **first index** where each prefix appeared, instead of a count. At each position, if \`prefix − k\` was seen, the subarray length is the current index minus that first index. Keep the biggest. (Never overwrite a first index: the earliest start gives the longest stretch.)
- **"Count subarrays whose sum is divisible by k":** store \`prefix % k\` instead of \`prefix\`. **\`%\`** is the remainder after division (**modulo**): \`17 % 5\` is 2. Two prefixes with the same remainder differ by a multiple of k, so the stretch between them is divisible by k. Handy detail: Python's \`%\` always gives a non-negative answer for positive k (\`-1 % 5\` is 4), so negative numbers need no special handling.

\`\`\`python
print(17 % 5)    # 2
print(-1 % 5)    # 4
\`\`\`

Same idea, three puzzles. 🧩`,words:["trade-off","%","modulo"],quiz:{q:"For 'subarrays with sum divisible by 5', two prefixes are 12 and 27. Is the stretch between them divisible by 5?",options:["No, because 12 and 27 aren't divisible by 5","Yes: 12 % 5 = 2 and 27 % 5 = 2 are equal, so the difference, 15, is divisible by 5","Only if k is negative"],answer:1,why:"Same remainder means the difference is a multiple of 5: 27 − 12 = 15. The prefixes themselves don't need to be divisible."}},{emoji:"🔗",title:"New puzzle: the longest run",explain:{what:"The longest consecutive run: find the most whole numbers that follow each other with no gaps, in a jumbled list. A number starts a run when its predecessor (the number one smaller) is absent.",how:"Sorting first then scanning works in O(n log n). Instead, put the numbers in a set for O(1)-average membership checks and use 'predecessor absent' to spot where runs begin.",why:"Spotting run starts without sorting is the idea that lets the set-based method run in O(n)."},body:`Second technique. **The puzzle:** given a jumbled list of integers, find the length of the longest **run** of **consecutive** values: whole numbers that follow each other with no gaps, like 4, 5, 6, 7.

For \`[100, 4, 200, 1, 3, 2]\`, the answer is **4**: the run 1, 2, 3, 4 (in any order in the list).

**The obvious approach:** sort the list, then scan for runs.

\`\`\`python
nums = [100, 4, 200, 1, 3, 2]
print(sorted(nums))   # [1, 2, 3, 4, 100, 200]
\`\`\`

**\`sorted()\`** returns a sorted copy. After sorting, runs sit next to each other and one scan finds them. But sorting costs **O(n log n)**.

Can we do it in **O(n)**, without sorting? Yes, with a **set**: a Python collection of unique items that can answer *"is x in here?"* in **O(1) on average**, using the same location-calculating trick as a dictionary (a set is like a dictionary with keys but no values).

\`\`\`python
s = set([100, 4, 200, 1, 3, 2])
print(3 in s)     # True
print(5 in s)     # False
\`\`\`

**\`in\`** asks *"is this in the set?"*; **\`True\`** and **\`False\`** are Python's yes and no.

The key idea uses one word. A number's **predecessor** is the number one smaller: the predecessor of 5 is 4.

> **A number starts a run exactly when its predecessor is NOT in the set.**

In our example: 1's predecessor 0 is absent, so 1 starts a run. 4's predecessor 3 is present, so 4 is in the middle of a run. 100 and 200 each start a (very short) run. 🏁`,words:["run","consecutive","sorted()","set","in","True","False","predecessor"],quiz:{q:"In the set {7, 8, 9, 20, 21}, which numbers start a run?",options:["7 and 20","7, 8 and 9","Only 7"],answer:0,why:"6 is absent, so 7 starts a run; 19 is absent, so 20 starts one. 8's predecessor 7 is present, so 8 is in the middle of a run."}},{emoji:"🐍",title:"Longest run in code",explain:{what:"A set-based solution: for each number with no predecessor in the set, walk upwards counting consecutive numbers, and keep the longest run.",how:"Build a set. For each x, skip it if x − 1 is present. Otherwise count x, x + 1, x + 2... with a while loop while they're in the set, and update the best length.",why:"It finds the longest run without sorting. The 'skip if predecessor present' check is what keeps the total work small."},body:`\`\`\`python
def longest_consecutive(nums):
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:            # x starts a run
            length = 1
            while x + length in s:
                length += 1
            best = max(best, length)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))   # 4
print(longest_consecutive([]))                        # 0
\`\`\`

Line by line:
- \`s = set(nums)\` builds the set: O(n), and it also removes any repeated values.
- \`best\` remembers the longest run so far.
- \`for x in s:\` visits each number in the set.
- **\`not in\`** asks *"is this missing?"*. If \`x - 1\` is **in** the set, x is in the middle of some run: skip it. That run will be counted from its true start.
- If \`x - 1\` is missing, x **starts** a run. Walk upwards: is x + 1 there? x + 2? A **while loop** repeats its indented lines **as long as** its condition is true, so it keeps counting while the next number exists.
- **\`max\`** picks the larger of two values, so \`best\` keeps the longest.
- An empty list never enters the loop, so the answer is 0.

At first glance, this looks like a loop inside a loop: a \`while\` inside a \`for\`. Isn't that O(n²)? 🤔 Let's trace it, and then count properly.`,words:["not in","while loop","max"],quiz:{q:"What does `longest_consecutive([10, 5, 11, 6, 12, 7, 13])` return?",options:["3","4","7"],answer:1,why:"Runs: 5, 6, 7 (length 3) and 10, 11, 12, 13 (length 4). The longest is 4."}},{emoji:"🔍",title:"Worked example: [100, 4, 200, 1, 3, 2]",explain:{what:"A full trace of longest_consecutive on [100, 4, 200, 1, 3, 2], counting every set lookup.",how:"Only 100, 200 and 1 start walks; 4, 3 and 2 are skipped because their predecessors exist. The walk from 1 visits 2, 3, 4 once each. Total: 6 predecessor checks + 6 walk lookups.",why:"Counting the lookups shows the work is about 2 per number, not n per number, which is the evidence for O(n) despite the nested loop."},body:`A set doesn't promise any particular order when you go through it, so we'll take the numbers in the order they appear in the list. The result is the same in any order.

| x | x − 1 in set? | Action | lookups in the walk | best |
|---|---|---|---|---|
| 100 | 99: no | start; 101 absent, length 1 | 1 | 1 |
| 4 | 3: yes | skip, not a start | 0 | 1 |
| 200 | 199: no | start; 201 absent, length 1 | 1 | 1 |
| 1 | 0: no | start; 2 yes, 3 yes, 4 yes, 5 no: length 4 | 4 | **4** |
| 3 | 2: yes | skip | 0 | 4 |
| 2 | 1: yes | skip | 0 | 4 |

Answer: **4**. 🎉

Now count the total work. Two kinds of lookup:

| Kind | How many |
|---|---|
| predecessor checks (\`x - 1 not in s\`) | 6: one per number |
| walk lookups (\`x + length in s\`) | 1 + 1 + 4 = 6 |
| **total** | **12** |

Six numbers, twelve lookups: about **2 per number**. Not 6 × 6 = 36.

Look at *which* numbers got walked over. 2, 3 and 4 were each visited **exactly once**, during the walk that started at 1. When the \`for\` loop later reached 4, 3 and 2 themselves, it **skipped** them instantly, because their predecessors were present.

So the walks **never overlap**. Each number is covered by one walk at most. That's the secret. 🤫`,words:[],quiz:{q:"For `[5, 4, 3, 2, 1]`, how many numbers start a walk?",options:["5","0","1"],answer:2,why:"Only 1 has no predecessor (0 is absent). Every other number's predecessor is present, so they're skipped. One walk covers the whole run."}},{emoji:"🤯",title:"Why it's O(n) despite the nested loop",explain:{what:"Why longest_consecutive is O(n): only run starts begin a walk, so each number is visited by at most one walk, bounding total work by about 3n lookups.",how:"Count total work, not loop limits: n predecessor checks, at most n walk steps across all walks, and at most n failed checks ending walks. Each lookup is O(1) on average.",why:"Interviewers often challenge 'isn't that O(n²)?'. The answer requires counting total work, and shows the predecessor check is what prevents the O(n²) recount."},body:`A \`while\` inside a \`for\` **looks** like O(n²). The trick is to stop multiplying loop limits and instead **count the total work**.

**1. Only run starts begin a walk.** A number starts a walk only if its predecessor is absent, so each run is walked **exactly once**, from its start.

**2. Every number belongs to exactly one run.** So every number is visited by **at most one** upward walk.

**3. Add it up.** Across *all* walks, the \`while\` body runs at most n times in total, plus one failed check at the end of each walk (at most n more). Add the n predecessor checks:

> at most about **n + n + n = 3n** set lookups, each O(1) on average: **O(n)**.

Our trace had 12 lookups for 6 numbers, well under 3 × 6 = 18. ✅

**Without the check, it really would be O(n²).** If every number started its own walk, one run of length n would be recounted from every member:

| start | walk length |
|---|---|
| 1 | n |
| 2 | n − 1 |
| 3 | n − 2 |
| ... | ... |
| n | 1 |

That's n + (n − 1) + ... + 1, about **n × n ÷ 2**: O(n²). The one line \`if x - 1 not in s\` is what makes it fast. 🔑

**And it beats sorting.** Sorting first costs O(n log n). At a billion numbers that's about 30 billion steps versus about 3 billion: roughly 10 times less work.

The lesson: when you see nested loops, ask ***"how many times, in total, does the inner loop body run?"*** Sometimes the answer is "n altogether", not "n each time". 🧠`,words:[],quiz:{q:"If you removed the `if x - 1 not in s` check, what would the cost be for one run of 1,000 consecutive numbers?",options:["About 500,000 lookups","About 1,000 lookups","About 3,000 lookups"],answer:0,why:"Every number would start its own walk: 1,000 + 999 + ... + 1 ≈ 1,000 × 1,000 ÷ 2 = 500,000. The check cuts it back to about 3,000."}},{emoji:"🗂️",title:"Wrong tool #1: when you need order",explain:{what:"A hash map has no useful order, so it's the wrong tool when you need sorted output, the smallest key, or the next larger key.",how:"Use a balanced binary search tree for order with frequent changes (O(log n) guaranteed), a heap for the repeated smallest or largest, or a sorted list with binary search for data that rarely changes.",why:"Recognising when order matters, and that Python's insertion order is not sorted order, shows you choose tools deliberately rather than by reflex."},body:`Hash maps and sets are so useful it's easy to reach for them by reflex. Naming their **limits**, unprompted, is a sign of maturity. 🧑‍🎓

A hash map places keys by a calculation that has **nothing to do with their size**. So it can't answer these without examining every key (O(n)) or sorting (O(n log n)):

- *"Give me the keys in sorted order."*
- *"What's the smallest key?"*
- *"What's the smallest key larger than 50?"*

If those questions are frequent, use an ordered structure instead:

| Need | Use | Cost |
|---|---|---|
| sorted order, smallest, next larger, with frequent changes | a **balanced binary search tree** | O(log n) each, guaranteed |
| just the repeated smallest (or largest) | a **heap** | O(1) to peek, O(log n) to add or remove |
| data that rarely changes | a sorted list plus **binary search** (Python's **\`bisect\`** module) | O(log n) to find |

- A **balanced binary search tree** keeps keys in order in a branching shape kept evenly balanced, so lookup, insert, smallest and next-larger are all O(log n). Python doesn't have one built in; Java has TreeMap, and Python has the downloadable \`sortedcontainers\` package.
- A **heap** always gives you the smallest (or largest) item quickly.
- **Binary search** finds a value in a sorted list by checking the middle and throwing away half each time.

**A subtle point about Python:** dictionaries **do** remember **insertion order** (the order you added things), guaranteed since Python 3.7. That's useful, for example in an **LRU cache** (a store of recently used items that throws out the least recently used one when it's full). But it's the order you **added** things, **not sorted order**. Use it deliberately, say so, and never treat it as a substitute for a sorted structure. 📋`,words:["balanced binary search tree","heap","binary search","bisect","insertion order","LRU cache"],quiz:{q:"You need 'what's the smallest score larger than 70?' many times while scores keep changing. Best tool?",options:["A dictionary, because it remembers insertion order","A set","A balanced binary search tree"],answer:2,why:"Next-larger needs order. A balanced tree answers it in O(log n) with frequent changes. Insertion order isn't sorted order, and a set has no order at all."}},{emoji:"💾",title:"Wrong tool #2: when the data won't fit",explain:{what:"A hash map must fit in memory. With billions of entries (around 100 gigabytes in Python) it won't, so you switch to disk-based or one-pass approaches.",how:"Estimate entries × bytes each and compare with memory. Then propose streaming (one pass, small summary), external sorting (equal keys end up adjacent), partitioning by key, or a database.",why:"Real data often dwarfs memory. Saying 'this won't fit' and naming alternatives shows you think beyond interview-sized inputs."},body:`A hash map lives in **memory**: the computer's fast working storage. Memory is measured in **bytes** (one byte is a tiny storage box, roughly one letter of text); a **gigabyte** is about a billion bytes.

A Python dictionary entry costs tens of bytes, plus the keys and values themselves. So:

> a billion entries × about 100 bytes ≈ **100 gigabytes**

A typical laptop has 8 to 64 gigabytes. It won't fit. 💥

When the interviewer mentions **billions of rows**, say it plainly:

> *"An in-memory map won't fit."*

Then offer alternatives that use the **disk** (the computer's large, slower, permanent storage, which holds files):

- **Streaming**: go through the data piece by piece, in one pass, keeping only a small summary in memory (a running total, a count). Like counting cars passing a junction without photographing every one. 🚗
- **External sort**: sort data too big for memory by sorting pieces that fit, writing them to disk, then combining them into one sorted file. Afterwards, equal keys sit **next to each other**, so one pass can count or group them.
- **Partitioning**: split the data into many smaller files by key (for example, by \`key % 100\`), so equal keys land in the same file and each file fits in memory.
- A **database**: a system that stores data on disk and answers questions about it, keeping lookup guides (indexes) so it doesn't need everything in memory.

| Data size | Sensible approach |
|---|---|
| fits easily in memory | hash map or set |
| far bigger than memory | stream, external sort, partitioning, or database |

The interviewer isn't expecting a full design. They want to hear you **notice** memory as a real limit and name a sensible direction. 🧭`,words:["memory","byte","gigabyte","disk","streaming","external sort","partitioning","database"],quiz:{q:"Why does an external sort help with counting how often each ID appears in 10 billion rows?",options:["After sorting, equal IDs sit next to each other, so one pass with a tiny counter finds each ID's count","It makes the IDs smaller","It removes duplicates automatically"],answer:0,why:"Once equal IDs are adjacent, you only need to count the current run as you stream through, so memory stays tiny."}},{emoji:"🛡️",title:"Wrong tool #3: when you need a guarantee",explain:{what:"A hash map is only O(1) on average; with many collisions (a poor slot calculation or adversarial input) operations become O(n). A balanced tree guarantees O(log n).",how:"Collisions force the map to check keys one by one. Python randomises its text slot calculation to resist attacks, but where a hard guarantee matters, a balanced tree's O(log n) worst case is safer.",why:"It shows you know where the average comes from and can choose 'never slow' over 'usually faster' when the situation demands it."},body:`A hash map's O(1) is an **average**. Inside, it calculates a slot for each key. If many keys land in the **same** slot (called a **collision**), it has to check them one by one. In the extreme, every key collides, and each operation becomes **O(n)**: no better than a plain list. 🐌

How could that happen?
- a poor slot calculation, or
- **adversarial input**: input chosen **deliberately** to make an algorithm slow. (An **algorithm** is a step-by-step method for solving a problem.) An attacker who knows exactly how slots are calculated can send thousands of keys that all collide, grinding a website to a halt.

Python **randomises** how it calculates slots for text each time a program starts, so attackers can't predict collisions. That's why quoting **O(1) average** is normal and accepted.

But sometimes you need a **guaranteed** bound, not an average one. For example: a website handling untrusted input under strict response-time limits, where a single slow request is unacceptable. Then a **balanced binary search tree** can be the safer choice:

| | Hash map | Balanced tree |
|---|---|---|
| typical lookup | O(1) | O(log n) |
| worst-case lookup | O(n) | O(log n), **guaranteed** |
| at a million keys, worst case | a million checks | about 20 checks |

At a million keys, the tree's guaranteed 20 steps beat the map's worst-case million, though the map wins on a typical day. 🎲 It's a choice between **usually faster** and **never slow**.

In an interview: *"I'd use a hash map for average O(1). If the keys could be adversarial and we need a hard guarantee, a balanced tree gives O(log n) worst case."*`,words:["collision","adversarial input","algorithm"],quiz:{q:"When would you prefer a balanced tree's O(log n) over a hash map's O(1) average?",options:["Never; O(1) is always better","When keys might be adversarial and you need a guaranteed bound on every operation","When the data is tiny"],answer:1,why:"The map's O(1) can collapse to O(n) under deliberate collisions. A balanced tree is never worse than O(log n), so it's safer when guarantees matter."}},{emoji:"🔢",title:"Wrong tool #4: decimal-number keys",explain:{what:"Floats (numbers with a decimal point) are stored approximately, so tiny errors make 'equal-looking' values different keys.",how:"0.1 + 0.2 is stored as 0.30000000000000004, so it doesn't match the key 0.3. Convert to integers first: pence instead of pounds, or scale and round.",why:"Float keys fail silently, returning 'not found' with no error. Knowing to convert them is a practical sign of experience."},body:`Numbers with a decimal point, like 0.1 or 3.75, are called **floats** (short for "floating-point numbers"). Computers store most of them **approximately**, because many decimals can't be written exactly in the computer's internal number format, just as 1 ÷ 3 can't be written exactly in decimals (0.3333...).

The famous example:

\`\`\`python
print(0.1 + 0.2)          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)   # False
\`\`\`

That tiny error makes \`0.1 + 0.2\` a **different key** from \`0.3\`:

\`\`\`python
d = {0.3: "found"}
print(0.1 + 0.2 in d)               # False: a slightly different float
print(round((0.1 + 0.2) * 100))     # 30, an integer key you can trust
\`\`\`

Line by line: the dictionary has the key \`0.3\`. Looking up \`0.1 + 0.2\` **fails**, because that sum isn't exactly 0.3. Scaling to a whole number of hundredths (× 100) and **rounding** (**\`round\`** gives the nearest whole number) gives 30, which is exact and safe as a key.

| Kind of key | Safe? | Fix |
|---|---|---|
| integers | ✅ exact | none needed |
| money as floats (£3.10) | ❌ | store pence as integers (310) |
| coordinates as floats | ❌ | scale and round, or use pairs of integers |

So if money or measurements are keys, **convert them to integers first**: pence instead of pounds, or scaled and rounded values. Otherwise lookups fail silently, which is the worst kind of failure: no crash, just wrong answers. 🫥`,words:["float","round"],quiz:{q:"You store prices as dictionary keys. What's the safe approach?",options:["Use floats like 3.10 directly",'Use strings like "3.1" and "3.10" interchangeably',"Store prices as whole numbers of pence, like 310"],answer:2,why:'Integers are exact, so equal prices always match. Floats can carry tiny errors, and "3.1" and "3.10" are different strings.'}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Forgetting the \`{0: 1}\` seed.** Subarrays starting at index 0 are missed. *Fix:* always seed with the empty prefix.
2. **Recording before looking up.** Overcounts when k is 0. *Fix:* look up \`prefix - k\` first, then record \`prefix\`.
3. **Reaching for a sliding window when numbers can be negative.** Sums don't only go up, so the window logic breaks. *Fix:* prefix plus map.
4. **Starting the upward walk from every number.** That makes longest-consecutive O(n²). *Fix:* only start where \`x - 1\` is absent.
5. **Looping over the list instead of the set** in longest-consecutive. If a run's start appears several times in the list, each copy triggers the same walk again. *Fix:* loop over the set.
6. **Multiplying loop limits instead of counting total work.** *Fix:* ask *"how many times, in total, does the inner loop body run?"*
7. **Relying on dictionary order as if it were sorted.** *Fix:* sort explicitly, or use an ordered structure.
8. **Using floats as keys.** *Fix:* integers, or rounded, scaled values.

A test plan to say out loud for the prefix-plus-map solution:

| Test | Example | What it checks |
|---|---|---|
| k = 0 | \`[1, -1]\`, k = 0 | the lookup-before-record order (answer 1) |
| negative numbers | \`[3, -3, 3]\`, k = 0 | totals going down (answer 2) |
| whole list sums to k | \`[1, 2]\`, k = 3 | the seed (answer 1) |
| nothing matches | \`[1, 1]\`, k = 5 | answer 0 |`,words:[],quiz:{q:"Which test would catch the 'record before lookup' mistake?",options:["`[1, -1]` with k = 0","`[1, 2]` with k = 3","`[5]` with k = 100"],answer:0,why:"The order only matters when k = 0, where a position could pair with itself. `[1, 2]` with k = 3 tests the seed instead."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Prefix-plus-map problems are popular because the brute force is obvious and the improvement needs a real insight. **Narrate it:**

> *"Any subarray's sum is the difference of two prefix sums, so at each position I only need to know how many earlier prefixes equal the current prefix minus k. I store prefix counts in a map, seeded with 0 for the empty prefix, and I look up before inserting so a position can't pair with itself. That's O(n) time and O(n) space instead of O(n²)."*

Then **test out loud**: k = 0, negative numbers, and a list whose whole sum is k.

**For longest consecutive**, expect: *"Isn't that O(n²) with the nested loop?"*

> *"Only run starts begin a walk, so each number is visited by at most one walk. Total work is about 3n lookups: O(n). That beats sorting first, which is O(n log n)."*

**Then volunteer the limits, unprompted:**

> *"This keeps a map of up to n prefixes in memory. If the data were too large, I'd need a different approach, for example streaming in chunks, or bounding the keys, such as working modulo k."*

**Follow-ups to expect:**

| Question | Answer |
|---|---|
| "Why \`{0: 1}\`?" | It's the empty prefix, so subarrays starting at index 0 are counted. |
| "What if you swap the two lines?" | k = 0 overcounts: each position pairs with itself. |
| "When wouldn't you use a hash map?" | Need order, data too big for memory, need guaranteed bounds, or float keys. |

Answering the *"when is this the wrong tool?"* question before it's asked is what separates good from great. 💪`,words:[],quiz:{q:"The interviewer asks: 'Give two situations where a hash map is the wrong tool.' Which answer is strongest?",options:[`"When the data is big, and when it's small."`,'"Hash maps are never wrong."',`"When I need sorted order or the next larger key, I'd use a balanced tree; when the data won't fit in memory, I'd stream, sort externally or use a database."`],answer:2,why:"It names two real limits (no order; must fit in memory) and gives the replacement for each, which is exactly what's being graded."}},{emoji:"🏁",title:"Recap: prefix maps, runs and limits",body:`Here's what you can now do:

- 🚗 A subarray sum is **\`prefix[j] − prefix[i]\`**. At each position, add the count of earlier prefixes equal to **\`prefix − k\`**.
- 🌱 **Seed with \`{0: 1}\`** (the empty prefix), so subarrays starting at index 0 are counted.
- ⚠️ **Look up before recording**, or k = 0 makes each position pair with itself.
- ⚖️ Prefix plus map: **O(n) time, O(n) space**, replacing the O(n²) double loop.
- 🔗 **Longest consecutive:** put everything in a set; walk upwards **only from numbers with no predecessor**. Each number is walked at most once: **O(n)**, beating O(n log n) sorting.
- 🗂️ A map has **no order**: for sorted output, smallest, or next larger, use a balanced tree, a heap or a sorted list.
- 💾 **Too big for memory:** stream, sort externally, split into smaller files by key, or use a database.
- 🛡️ **Need guaranteed bounds** (adversarial input): a balanced tree's **O(log n)** worst case versus the map's **O(1) average**.
- 📋 Dictionary **insertion order** is a feature to use deliberately, **not** sorted order. 🔢 Avoid **float** keys.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Why is the seed `{0: 1}` needed?",options:["To make the map faster","It represents the empty prefix, so subarrays that start at index 0 can be matched","To stop k = 0 overcounting"],answer:1,why:"A subarray starting at index 0 matches an earlier prefix of 0, which only exists because of the seed. The k = 0 overcount is fixed by the lookup order instead."}}],glossary:[{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"Values kept in a row, written with square brackets like [1, 2, 1]."},{term:"array",meaning:"Another name for a row of values stored side by side, like a Python list."},{term:"element",meaning:"One value in a list."},{term:"index",meaning:"An element's position number, counting from 0."},{term:"len",meaning:"A Python tool that gives how many elements a list has."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"n",meaning:"How many elements there are."},{term:"integer",meaning:"A whole number with no decimal part, such as 4, 0 or -3."},{term:"Big-O",meaning:"A label for how work grows as the input grows, written like O(1) or O(n)."},{term:"O(1)",meaning:"Work that stays the same however big the input is."},{term:"O(log n)",meaning:"Work that goes up by one step each time the input doubles."},{term:"O(n)",meaning:"Work that grows in step with the input."},{term:"O(n log n)",meaning:"n times log n: the usual cost of sorting."},{term:"sorting",meaning:"Putting items in order, smallest to largest."},{term:"O(n²)",meaning:"Work that grows like n times n."},{term:"average case",meaning:"The typical cost over normal inputs."},{term:"worst case",meaning:"The cost on the unluckiest possible input."},{term:"subarray",meaning:"A stretch of neighbouring elements of a list, with no gaps, such as indexes 1 to 3."},{term:"contiguous",meaning:"Sitting next to each other with no gaps."},{term:"prefix sum",meaning:"A running total: prefix[j] is the total of the first j elements, with prefix[0] = 0."},{term:"empty prefix",meaning:"The total of no elements, which is 0: the starting point before anything is added."},{term:"brute force",meaning:"The direct, try-everything solution. Correct but often slow."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def count_brute(nums, k):"},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for x in nums: that runs its indented lines once per item."},{term:"range()",meaning:"A Python tool that counts: range(a, b) gives a, a + 1, ... up to b − 1."},{term:"+=",meaning:"Shorthand for 'add to what's there': total += 1 adds one."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"nested loop",meaning:"A loop written inside another loop. Their step counts multiply."},{term:"sliding window",meaning:"A technique that keeps a stretch of a list and grows or shrinks it. It assumes sums only go up as the stretch grows, which fails with negative numbers."},{term:"hash map",meaning:"A structure storing key-value pairs that finds any key in O(1) on average by calculating where it lives. Python's dictionary is one."},{term:"dictionary",meaning:"Python's hash map, written with curly brackets like {0: 1}."},{term:"key",meaning:"What you look something up by in a dictionary, here a prefix value."},{term:"value",meaning:"What's stored with a key, here how many times that prefix appeared."},{term:"get",meaning:"The dictionary method that reads a key's value, or a default if it's missing: seen.get(7, 0)."},{term:"method",meaning:"A tool attached to a value and used with a dot, like seen.get(x, 0)."},{term:"seed",meaning:"The starting contents put into a structure before the main loop, like {0: 1}."},{term:"empty subarray",meaning:"A stretch of zero elements. It shouldn't be counted as an answer."},{term:"trade-off",meaning:"Giving up some of one thing to gain another, such as extra memory for speed."},{term:"%",meaning:"Python's remainder sign: 17 % 5 is 2. For a positive divisor the result is never negative."},{term:"modulo",meaning:"The remainder after division."},{term:"run",meaning:"A group of consecutive whole numbers, like 1, 2, 3, 4."},{term:"consecutive",meaning:"Following each other with no gaps, like 4, 5, 6, 7."},{term:"sorted()",meaning:"A Python tool that returns a sorted copy of a list."},{term:"set",meaning:"A Python collection of unique items that answers 'is x in here?' in O(1) on average."},{term:"in",meaning:"The Python word that asks 'is this in there?'."},{term:"True",meaning:"Python's word for 'yes' or 'true'."},{term:"False",meaning:"Python's word for 'no' or 'not true'."},{term:"predecessor",meaning:"The number one smaller. The predecessor of 5 is 4."},{term:"not in",meaning:"Python's way of asking 'is this missing?'."},{term:"while loop",meaning:"A loop that keeps repeating its indented lines as long as a condition is true."},{term:"max",meaning:"A Python tool that gives the larger of its inputs: max(3, 7) is 7."},{term:"balanced binary search tree",meaning:"An ordered, evenly balanced branching structure where lookup, insert, smallest and next-larger are all O(log n), guaranteed."},{term:"heap",meaning:"A structure that always gives the smallest (or largest) item in O(1), with O(log n) to add or remove."},{term:"binary search",meaning:"Finding a value in a sorted list by checking the middle and throwing away the half it can't be in."},{term:"bisect",meaning:"A Python module that does binary search on sorted lists."},{term:"insertion order",meaning:"The order in which items were added. Python dictionaries remember it, but it is not sorted order."},{term:"LRU cache",meaning:"A store of recently used items that throws out the least recently used one when full."},{term:"memory",meaning:"The computer's fast working storage, where it keeps data while a program runs."},{term:"byte",meaning:"One tiny storage box in memory, roughly enough for one letter of text."},{term:"gigabyte",meaning:"About a billion bytes."},{term:"disk",meaning:"The computer's large, slower, permanent storage, which keeps files even when the power is off."},{term:"streaming",meaning:"Going through data piece by piece in one pass, keeping only a small summary in memory."},{term:"external sort",meaning:"Sorting data too big for memory by sorting pieces on disk and combining them into one sorted file."},{term:"partitioning",meaning:"Splitting a large dataset into smaller files by key, so each fits in memory and equal keys stay together."},{term:"database",meaning:"A system that stores data on disk and answers questions about it without loading everything into memory."},{term:"collision",meaning:"When two different keys land in the same slot of a hash map, so extra checking is needed."},{term:"adversarial input",meaning:"Input chosen deliberately to make an algorithm slow, such as keys designed to collide."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"float",meaning:"A number with a decimal point, like 0.1. Most are stored approximately, so tiny errors can creep in."},{term:"round",meaning:"A Python tool that gives the nearest whole number: round(29.9999) is 30."}]};export{e as default};
