const e={id:"algo-bigo",unitId:"big-o-analysis",order:1,title:"Big-O fundamentals",summary:"Big-O notation describes how the work an algorithm does grows as its input grows, keeping only the part that dominates for large inputs. This lesson builds it from scratch: counting steps, adding sequential sections, multiplying nested loops, dropping constants and smaller terms, and seeing why halving gives log n. It ends with the difference between O(log n) and O(n log n) and why you should always say whether you mean best, average or worst case.",keyPoints:["Big-O counts how the number of basic steps grows with the input size n, ignoring constant factors and smaller terms.","Common classes from fastest to slowest: O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n), O(n!).","Sections that run one after another add (O(n) + O(n^2)); loops nested inside each other multiply (n times n is O(n^2)).","Keep only the dominant term: 3n^2 + 10n + 5 is O(n^2), because for large n the n^2 part swamps the rest.","Halving the remaining work each step means n / 2^k is left after k steps, so it ends after about log2(n) steps; doubling n adds just one step.","O(log n) is a handful of steps even for a billion items; O(n log n) touches every item and is the typical cost of sorting, n times bigger.","Best, average and worst cases can differ (quicksort is O(n log n) on average, O(n^2) in the worst case), so say which one you are quoting."],body:"",resources:[{title:"Big-O Cheat Sheet",url:"https://www.bigocheatsheet.com/",type:"article",free:!0,note:"The standard reference chart."},{title:"freeCodeCamp: Big-O cheat sheet and time complexity chart",url:"https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/",type:"article",free:!0,note:"Beginner walkthrough with code examples."},{title:"MIT 6.006 Introduction to Algorithms (OpenCourseWare)",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",type:"course",free:!0,note:"Lectures 1 and 2 cover asymptotic analysis properly."},{title:"Abdul Bari: Algorithms playlist",url:"https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O",type:"video",free:!0,note:"Clear whiteboard explanations of analysis and classic algorithms."}],video:{youtubeId:"D6xkbGLQesk",title:"Introduction to Big O Notation and Time Complexity (Data Structures & Algorithms #7)",channel:"CS Dojo"},check:[{q:"A function runs a loop over n items, then a separate nested double loop over the same n items. Explain how you derive its Big-O and why the first loop disappears from the answer.",rubric:["Sequential sections add: O(n) plus O(n^2)","Nested loops over the same input multiply: n times n gives O(n^2)","Big-O keeps only the dominant term as n grows, so the O(n) part is dropped","Constants and lower-order terms are discarded because they do not change the growth rate"]},{q:"Explain intuitively why an algorithm that halves its input each step is O(log n), and give an example of such an algorithm.",rubric:["Each step cuts the remaining problem in half, so after k steps only n over 2^k remains","It stops when that reaches 1, meaning k is about log base 2 of n","Binary search on a sorted array or descending a balanced tree are examples","Doubling n adds only one more step, which is why log n grows so slowly"]},{q:"What is the difference between O(n log n) and O(log n), and why would you say which case, best, average or worst, you are quoting?",rubric:["O(log n) is a handful of steps even for huge n; O(n log n) still touches every element at least once, roughly a sort","O(n log n) is n times larger than O(log n), so they are not interchangeable","Best, average and worst can differ for the same algorithm, such as quicksort being O(n log n) average but O(n^2) worst","Stating which case you mean avoids overclaiming and shows you understand where the bound comes from"]}],bites:[{emoji:"🏎️",title:"Two programs walk into a race",body:`Two friends each write a **program** (a set of instructions for a computer) that finds a name in a list of names. You test both on your laptop with 100 names. Both answer instantly. A draw! 🤝

Then the list grows to **100 million** names. One program still answers in the blink of an eye. The other takes **an hour**. 😱

What happened? The difference was there all along; it was just invisible at small sizes. Like two routes to school that both take a minute when you live next door, but one of them goes through every street in town.

So timing code on one machine is a poor way to compare approaches. The time depends on the computer, on what else it's doing, and above all on the size of the test. The question we really care about is:

> **As the input gets bigger, how fast does the work grow?**

Does doubling the input double the work? Quadruple it? Barely change it? There's a shorthand for answering exactly that, called **Big-O**, and in a programming job **interview** you'll be asked for it after every single solution you write.

**By the end of this lesson you'll be able to:**
- count the steps in a piece of code and turn the count into a Big-O label,
- explain why code that runs one part after another *adds*, while loops inside loops *multiply*,
- explain why "keep halving" gives the super-slow-growing "log n",
- tell O(log n) apart from O(n log n),
- and say whether you mean the best, average or worst case.

Every term gets explained. Let's go! 🚀`,words:["program","Big-O","interview"],quiz:{q:"Two programs both finish instantly on 100 names. What can you conclude?",options:["They are equally fast for any size of list","Nothing much yet: the difference may only show up on big inputs","The shorter program is faster"],answer:1,why:"Small tests hide how work grows. An approach that does a million times more work on a big input can still look instant on 100 items."}},{emoji:"⏱️",title:"Why not just use a stopwatch?",explain:{what:"Instead of timing code, we count steps: small actions (an addition, a comparison) whose cost doesn't depend on the input size n.",how:"Count how many steps an algorithm does for an input of size n, then watch how that count changes as n grows. That pattern is the growth rate.",why:"Seconds change with the computer and the test; the growth rate doesn't. It's the fair way to compare approaches and to predict what happens at a million or a billion items."},body:`First, some words. An **algorithm** is a step-by-step way of solving a problem, like a recipe. "Check each name from the top until you find it" is an algorithm. A program is an algorithm written down for a computer.

Why not just time algorithms with a stopwatch? Because the time depends on:

- **the computer**: a new laptop might be five times faster than an old one,
- **what else is running**: music, a browser with 40 tabs...
- **the size of the test**: the big one, as the race showed.

So instead of seconds, we count **steps**. A **step** (also called a *basic operation*) is one small action whose cost does **not** depend on the size of the input: one addition, one comparison like "is this 7?", reading one item from a list.

The size of the input gets a letter: **n**. Usually it means *how many items are in the list* (or how many characters in a piece of text).

Then we ask how the step count changes as n grows. That pattern is called the **growth rate**.

| n names | Algorithm A steps | Algorithm B steps |
|---|---|---|
| 100 | 100 | 7 |
| 1,000 | 1,000 | 10 |
| 1 million | 1 million | 20 |

On 100 names both are instant. But A's steps grow in step with n, while B's barely move. That growth rate is the thing that never changes from computer to computer, and it's what Big-O describes. 🔭`,words:["algorithm","step","n","growth rate"],quiz:{q:"Which of these counts as one 'step'?",options:["Checking whether one number equals 7","Adding up a whole list","Sorting a list"],answer:0,why:"A step is a small action whose cost doesn't depend on n. One comparison qualifies. Adding up a whole list takes n steps, so it's many steps, not one."}},{emoji:"🐍",title:"Counting steps in real code",explain:{what:"Counting steps means going line by line and asking 'how many times does this run for an input of n items?'",how:"Lines outside a loop run once. Lines inside a for loop over n items run n times. Add them all up: `total` does n + 2 steps.",why:"The count reveals the shape of the growth. The exact numbers (+ 2, or how many machine actions one line takes) change with details; the shape doesn't."},body:'Let\'s count steps in some actual **code** (instructions written in a programming language). We\'ll use **Python**, a language that reads almost like English.\n\n```python\ndef total(nums):\n    s = 0\n    for x in nums:\n        s += x\n    return s\n\nprint(total([4, 1, 5]))   # shows: 10\n```\n\nWhat each part means:\n- A **function** is a named, reusable recipe. **`def`** starts one. `total(nums)` takes a **list** (an ordered collection, written `[4, 1, 5]`) and calls it `nums`.\n- `s = 0` creates a **variable** (a named box holding a value) called `s`, starting at 0.\n- A **loop** repeats lines of code. `for x in nums:` is a **for loop**: it runs the indented line once for each item, calling the item `x`.\n- **`+=`** means *"add to what\'s already there"*: `s += x` is `s = s + x`.\n- **`return`** hands the answer back. `print(...)` shows something on screen, and text after `#` is a **comment**: a note the computer ignores.\n\nNow count the steps for a list of n items:\n\n| Line | Runs how often? | Steps |\n|---|---|---|\n| `s = 0` | once | 1 |\n| `s += x` | once per item | n |\n| `return s` | once | 1 |\n| **total** | | **n + 2** |\n\nFor 3 items: 5 steps. For 10 items: 12. For a million: 1,000,002.\n\nNotice two things. The **+ 2** stops mattering once n is big. And whether `s += x` is "really" one step or three tiny machine actions depends on the computer. What does **not** depend on anything is the *shape*: **double n, double the work**. 📏',words:["code","Python","function","def","list","variable","loop","for loop","+=","return","print","comment"],quiz:{q:"How many steps does `total` take on a list of 50 items, by our count?",options:["50","52","100"],answer:1,why:"One step for `s = 0`, one per item for the loop (50), and one for `return`: 50 + 2 = **52**. The extra 2 is exactly the part Big-O will soon throw away."}},{emoji:"📐",title:"Meet Big-O: keep the shape, drop the rest",explain:{what:"Big-O is a label for how an algorithm's step count grows with n, keeping only the shape. O(n) is linear growth; O(1) is constant.",how:"Count the steps, then drop the parts that don't matter for big n: n + 2 becomes O(n). If the count never depends on n, it's O(1).",why:"The shape is what predicts behaviour at a million or a billion items, and it's the same on every computer. That's why interviewers ask for it every time."},body:`**Big-O** (said "big oh") is a label for the growth rate. It's written **O(something)** and read *"order of something"* or *"big O of something"*. It keeps only the part of the step count that matters for big n, and throws the rest away.

For \`total\`, the count was n + 2. The shape is *"grows in step with n"*, so we write **O(n)**. Shapes like this are called **Big-O classes**. This one has a name: **linear**, because if you plot it, it's a straight line.

The simplest label is **O(1)**: the work stays the **same** however big n gets. That's called **constant**. Reading one item from a list by its position is O(1): it takes the same single step for a list of 10 or 10 billion.

| n | O(1) steps | O(n) steps |
|---|---|---|
| 10 | 1 | 10 |
| 1,000 | 1 | 1,000 |
| 1 million | 1 | 1 million |
| 1 billion | 1 | 1 billion |

Big-O works like describing a journey as *"about an hour per 100 km"* instead of *"62 minutes 14 seconds"*. You lose detail you don't need, and keep the part that predicts a long trip.

**This is the whole idea of Big-O:** count the steps, then throw away everything that doesn't affect the shape for big n. Coming up next: the two exact rules for the throwing-away. ✂️`,words:["O(n)","Big-O classes","linear","O(1)","constant"],quiz:{q:"A function always does exactly 7 steps, whatever the input size. What's its Big-O?",options:["O(7)","O(n)","O(1)"],answer:2,why:"The count never changes with n, so it's constant: **O(1)**. We don't write O(7); constants are dropped, and every fixed count is O(1)."}},{emoji:"✂️",title:"Rule 1: drop the constant factors",explain:{what:"A constant factor is a fixed multiplier, like the 3 in 3n. Big-O drops it: 3n is O(n).",how:"Check what happens when n doubles. n and 3n both double, so they have the same shape. Only the shape goes into the Big-O.",why:"Constant factors reflect the machine or coding style, which change; the scaling behaviour doesn't. Dropping them makes the label describe the algorithm, not the computer."},body:`A **constant factor** is a fixed multiplier, like the 3 in **3 × n**. Big-O drops it. Why? Watch what happens when n doubles:

| n | n | 3 × n |
|---|---|---|
| 1,000 | 1,000 | 3,000 |
| 2,000 | 2,000 | 6,000 |
| 4,000 | 4,000 | 12,000 |

Both columns **double** every time n doubles. They have exactly the **same shape**, so both are **O(n)**.

The constant tells you about the machine or the coding style (do you do three small things per item, or one?), not about how the algorithm *scales*. A faster computer might shrink the 3 to a 1. It can never change "doubles when n doubles" into "stays flat".

Here's a function that does 3 things per item:

\`\`\`python
def stats(nums):
    s, big, small = 0, nums[0], nums[0]
    for x in nums:
        s += x
        big = max(big, x)
        small = min(small, x)
    return s, big, small

print(stats([4, 1, 5]))   # shows: (10, 5, 1)
\`\`\`

Line 2 sets up three variables at once: a running total and the biggest and smallest so far (starting from \`nums[0]\`, the first item; positions are counted from 0). **\`max\`** picks the larger of two values and **\`min\`** the smaller. Inside the loop, three steps per item: about **3n** steps in total. Drop the 3: **O(n)**, the same class as \`total\`. 🙌

So "O(3n)" or "O(2n + 5)" are never final answers. Always tidy them to O(n).`,words:["constant factor","max","min"],quiz:{q:"A function does 5n + 100 steps. What is its Big-O?",options:["O(5n)","O(n)","O(100)"],answer:1,why:"Drop the constant multiplier 5 and the fixed + 100: what's left is **O(n)**. O(5n) is the same class, just not tidied up."}},{emoji:"👑",title:"Rule 2: keep only the dominant term",explain:{what:"The dominant term is the part of the step count that grows fastest; Big-O keeps only it. Slower parts (lower-order terms) are dropped.",how:"Compare the terms for growing n. In 3n² + 10n + 5 the 3n² share heads to 100%. Drop 10n and 5, then drop the constant 3, giving O(n²).",why:"For large inputs the smaller terms make no visible difference to the total, so including them adds clutter without changing the prediction."},body:`Suppose a function does **3n² + 10n + 5** steps. Here **n²** (said "n squared") means n × n.

A count like that is a sum of **terms** (the parts being added). The **dominant term** is the one that grows fastest, so for large n it dominates. Every slower-growing part is a **lower-order term**. Let's see how much each part contributes:

| n | 3n² | 10n | 5 | share from 3n² |
|---|---|---|---|---|
| 10 | 300 | 100 | 5 | 74% |
| 1,000 | 3,000,000 | 10,000 | 5 | 99.7% |
| 1,000,000 | 3 trillion | 10 million | 5 | 99.9997% |

At n = 10 the smaller terms still matter a little. By a million, the n² term is **practically everything**. 🐘 The lower-order terms 10n and 5 don't change the growth rate, so we drop them. Then Rule 1 drops the constant 3.

> 3n² + 10n + 5 → 3n² → **O(n²)**

Work that grows like n × n is labelled **O(n²)** and called **quadratic** (from the Latin for "square"). Double n and the work goes up **four** times, because 2n × 2n = 4 × n × n.

Think of a bill: a £3,000,000 house plus a £10,000 car plus a £5 sandwich. Asked roughly what you spent, you'd say "about three million". The sandwich doesn't change the story. 🥪`,words:["n²","dominant term","lower-order term","O(n²)","quadratic"],quiz:{q:"What is the Big-O of n² + 500n + 2,000?",options:["O(n²)","O(n² + n)","O(500n)"],answer:0,why:"n² grows fastest, so it dominates for large n. 500n and 2,000 are lower-order terms and get dropped. O(n² + n) is the same class, just not simplified."}},{emoji:"➕",title:"Sequential sections add",explain:{what:"Sequential sections are pieces of code that run one after another. Their step counts add.",how:"Check the indentation: two loops at the same level run one after the other, so n + n = 2n steps, which is O(n).",why:"Beginners often multiply loops just because there are two of them. Two separate loops over the same list are still linear, which can be the difference between a right and wrong answer."},body:`Real code is built from sections. When one piece of code runs **and then** another, they're **sequential**: one after the other, like doing the washing and then the ironing. Their step counts **add**.

\`\`\`python
def two_loops(nums):
    count = 0
    for x in nums:      # first loop: n steps
        count += 1
    for x in nums:      # second loop: another n steps
        count += 1
    return count

print(two_loops([7, 8, 9]))   # shows: 6
\`\`\`

Look at the **indentation** (how far a line is pushed in from the left). In Python, indentation shows what belongs inside what. Here the second \`for\` sits at the same level as the first, so it starts **after** the first loop has completely finished.

The count is n + n = **2n**. Drop the constant 2: **O(n)**.

| n | first loop | second loop | total |
|---|---|---|---|
| 3 | 3 | 3 | 6 |
| 1,000 | 1,000 | 1,000 | 2,000 |
| 1 million | 1 million | 1 million | 2 million |

Doubling n doubles the total: still linear. Ten loops in a row would be 10n, still O(n). 🧺

The same rule works for different kinds of sections: an O(n) section followed by an O(n²) section is **O(n) + O(n²)**. Hold that thought; we'll simplify it very soon.`,words:["sequential","indentation"],quiz:{q:"A function has three separate loops, one after another, each over the same n items. What's its Big-O?",options:["O(n³)","O(n)","O(3)"],answer:1,why:"Separate loops add: n + n + n = 3n, and dropping the 3 gives **O(n)**. O(n³) would need three loops *nested* inside each other."}},{emoji:"✖️",title:"Nested loops multiply",explain:{what:"A nested loop is a loop inside another loop. Its step counts multiply.",how:"For each of the n outer passes, the inner loop runs all n times, so the line inside runs n × n times: O(n²). With different lists a and b it's a × b.",why:"Nested loops are the most common source of slow code. Spotting the multiplication tells you a million-item input means a trillion steps."},body:`A **nested loop** is a loop written *inside* another loop's body (indented under it). For **each** pass of the outer loop, the **whole** inner loop runs. Their counts **multiply**.

Think of a handshake party: for each of n guests, you go round all n guests. That's n × n handshakes, not n + n.

\`\`\`python
def pairs(nums):
    count = 0
    for x in nums:          # outer loop: n times
        for y in nums:      #   inner loop: n times for EACH x
            count += 1
    return count

print(pairs([7, 8, 9]))     # shows: 9
\`\`\`

Trace it for \`[7, 8, 9]\`:

| x (outer) | y values the inner loop visits | count after |
|---|---|---|
| 7 | 7, 8, 9 | 3 |
| 8 | 7, 8, 9 | 6 |
| 9 | 7, 8, 9 | 9 |

3 outer passes × 3 inner steps = **9**. For n items: **n × n = n²**, so **O(n²)**, quadratic.

| n | nested steps (n × n) |
|---|---|
| 10 | 100 |
| 1,000 | 1 million |
| 1 million | 1 trillion 😬 |

The question that never fails: ***"for each pass of the outer loop, how many times does the inner one run?"*** Multiply that by the number of outer passes.

One subtlety: if the inner loop is over a *different* list, say \`a\` outside and \`b\` inside, the cost is **a × b**, written **O(a × b)**, not O(n²). Name each size separately.`,words:["nested loop","O(a × b)"],quiz:{q:"An outer loop runs over 1,000 customers; inside it, a loop runs over 50 products. How many times does the innermost line run?",options:["1,050","1 million","50,000"],answer:2,why:"Nested loops multiply: 1,000 × 50 = **50,000**. That's O(a × b) with two different sizes, not O(n²). 1,050 is what you'd get by adding, which is the rule for sequential loops."}},{emoji:"🧪",title:"Adding and multiplying together",explain:{what:"A function with a single loop followed by a nested double loop, counted with both rules at once.",how:"Section A (one loop) costs n. Section B (loop inside loop) costs n × n because nested loops multiply. The sections run one after the other, so they add: n + n².",why:"Real code mixes both patterns. Predicting the exact output (2, 6, 12, 110, 1,001,000) shows the rules are precise, not vague rules of thumb."},body:`Now combine both rules in one function. Section A is a single loop; section B is a loop inside a loop. Section B starts after A finishes.

\`\`\`python
def example(nums):
    count = 0
    for x in nums:              # section A: runs n times
        count += 1
    for x in nums:              # section B: outer loop, n times
        for y in nums:          #   inner loop, n times per outer step
            count += 1
    return count

for n in [1, 2, 3, 10, 1000]:
    print(n, example(list(range(n))))
\`\`\`

\`count\` records how many times the innermost lines run, so the function returns its own step count. The last two lines test it: the tool \`range()\` counts: \`range(n)\` gives 0, 1, 2, ... up to n − 1, and \`list(...)\` turns that into a list, so \`list(range(3))\` is \`[0, 1, 2]\`. For each n we print n next to its count:

\`\`\`text
1 2
2 6
3 12
10 110
1000 1001000
\`\`\`

Let's predict before we look. Section A gives n. Section B gives n × n. Sequential sections add:

> **n + n²**

| n | n (section A) | n² (section B) | total | matches output? |
|---|---|---|---|---|
| 1 | 1 | 1 | 2 | ✅ |
| 2 | 2 | 4 | 6 | ✅ |
| 3 | 3 | 9 | 12 | ✅ |
| 10 | 10 | 100 | 110 | ✅ |
| 1,000 | 1,000 | 1,000,000 | 1,001,000 | ✅ |

The formula predicts every single line. Counting steps isn't guesswork; it's arithmetic. 🧮`,words:["range()"],quiz:{q:"Using the formula n + n², what would `example` return for n = 4?",options:["20","16","8"],answer:0,why:"Section A gives 4, section B gives 4 × 4 = 16, and they add: 4 + 16 = **20**. 16 forgets section A; 8 adds the loops in B instead of multiplying them."}},{emoji:"🔍",title:"Worked example: why the first loop disappears",explain:{what:"A full hand trace of `example` for n = 3, then the step-by-step Big-O derivation.",how:"Count each phase: A gives n, B gives n × n. Add the sequential sections (n + n²), then keep the dominant term n² and drop the lower-order n.",why:"Explaining that the first loop vanishes because it's a shrinking share of the total, not because it's free, is exactly what an interviewer wants to hear."},body:`Let's trace \`example([0, 1, 2])\` step by step, so n = 3.

| Phase | x | y | count after |
|---|---|---|---|
| A | 0 | | 1 |
| A | 1 | | 2 |
| A | 2 | | 3 |
| B | 0 | 0 | 4 |
| B | 0 | 1 | 5 |
| B | 0 | 2 | 6 |
| B | 1 | 0 | 7 |
| B | 1 | 1 | 8 |
| B | 1 | 2 | 9 |
| B | 2 | 0 | 10 |
| B | 2 | 1 | 11 |
| B | 2 | 2 | 12 |

Section A contributed **3** (that's n). Section B contributed **9** (that's n × n).

Now derive the Big-O, saying each rule out loud:

1. **Sequential sections add:** A then B gives O(n) + O(n²), a count of n + n².
2. **Nested loops multiply:** inside B, n outer passes × n inner steps = n².
3. **Keep the dominant term:** n² grows fastest; the n from section A is a lower-order term.
4. **Drop constants and lower-order terms:** they don't change the growth rate.

Answer: **O(n²)**.

So why does the first loop "disappear"? Not because it's free. At n = 1,000 it still does 1,000 steps. But the total is 1,001,000, so section A is **one tenth of one percent** of the work. And as n grows, that share only shrinks:

| n | section A share of total |
|---|---|
| 10 | 10 ÷ 110 ≈ 9% |
| 1,000 | 1,000 ÷ 1,001,000 ≈ 0.1% |
| 1 million | about 0.0001% |

It doesn't change how the total **grows**, and Big-O only describes growth. 🫥`,words:[],quiz:{q:"At n = 100, what share of `example`'s total steps comes from section A?",options:["About 1%","About 50%","About 10%"],answer:0,why:"Section A is 100 steps; the total is 100 + 100 × 100 = 10,100. 100 ÷ 10,100 is about 1%, and it keeps shrinking as n grows."}},{emoji:"🔪",title:"Halving: where log n comes from",explain:{what:"O(log n) is the cost of algorithms that halve the remaining work every step, like binary search. log n is how many times you can halve n before reaching 1.",how:"After k halvings, n ÷ 2ᵏ items remain. That reaches 1 when 2ᵏ = n, so k = log n. For n = 16 that's 4 steps.",why:"Doubling n adds only one more halving, so even huge inputs need only a handful of steps. That's why sorted data and halving tricks are so valuable."},body:`Some algorithms throw away **half** of what's left at every step. The classic is **binary search**, which works on a **sorted** list (arranged in order, smallest to largest). Look at the middle item. Is your target bigger? Then it can't be in the left half: throw that half away. Smaller? Throw away the right half. Repeat. It's the higher/lower guessing game. 🎯

How many steps until only one item remains? Let's count:

| after this many steps | items remaining |
|---|---|
| 0 | n |
| 1 | n ÷ 2 |
| 2 | n ÷ 4 |
| 3 | n ÷ 8 |
| k | n ÷ 2ᵏ |

Here **2ᵏ** (written \`2**k\` in Python, "2 to the power k") means 2 multiplied by itself k times: 2³ = 2 × 2 × 2 = 8.

We stop when the remaining count reaches 1, which happens when **2ᵏ = n**. The number k that makes that true has a name: the **logarithm** (base 2) of n, written **log n**. In plain words: ***log n is how many times you can halve n before you reach 1.***

Trace for n = 16:

| step | items remaining |
|---|---|
| 0 | 16 |
| 1 | 8 |
| 2 | 4 |
| 3 | 2 |
| 4 | 1 |

Four halvings, and indeed 2⁴ = 16, so log 16 = 4. Now **double** to n = 32: one extra halving (32 → 16) and then the same four steps. **5 steps. Doubling n adds just one step.** 🤯

That's why **O(log n)**, called **logarithmic**, grows so slowly.`,words:["binary search","sorted","2ᵏ","logarithm","log n","O(log n)","logarithmic"],quiz:{q:"Binary search on a sorted list of 64 items needs at most about how many halvings?",options:["32","6","8"],answer:1,why:"64 → 32 → 16 → 8 → 4 → 2 → 1 is 6 halvings, because 2⁶ = 64. 32 would be the cost of halving just once and then checking items one by one."}},{emoji:"🐍",title:"Watching log n grow (barely)",explain:{what:"A small function that counts how many halvings it takes to get from n down to 1, showing how slowly log n grows.",how:"A while loop repeats `n = n // 2` until n is 1, counting each pass. The counts come out as 4, 5, 9, 19 and 29.",why:"Seeing a billion items take only 29 halvings makes O(log n) feel real, and explains why binary search and a balanced tree are so fast."},body:`Let's make the computer count halvings for us:

\`\`\`python
def halvings(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps

for n in [16, 32, 1000, 1_000_000, 1_000_000_000]:
    print(n, halvings(n))
\`\`\`

Line by line:
- A **while loop** keeps repeating as long as its condition is true. Here: *while more than one item is left*.
- **\`//\`** is whole-number division: divide and drop any remainder, so 7 // 2 is 3.
- Each pass halves n and adds one to \`steps\`. When n reaches 1, we return the count.
- In Python you can write \`1_000_000\` for a million; the underscores are just for readability.

The output:

\`\`\`text
16 4
32 5
1000 9
1000000 19
1000000000 29
\`\`\`

(Whole-number division rounds down at every step, so the counts land a fraction under the exact logarithm, which is about 10, 20 and 30 for the last three.)

| n | steps |
|---|---|
| a thousand | 9 |
| a million | 19 |
| a billion | 29 |

Going from a thousand to a billion items, **a million times more data**, adds only **20 steps**. 🤯

The same thinking applies to a **balanced tree**: a way of storing data that fans out like a family tree, kept evenly shaped. Every step down from the top picks one of two directions, halving what's left, so reaching any item takes about log n steps.`,words:["while loop","//","balanced tree"],quiz:{q:"Roughly how many halvings does it take to get from 2 billion down to 1?",options:["About 60","About 31","About 1 billion"],answer:1,why:"A billion takes about 30 halvings; doubling n adds just one step, so 2 billion takes about 31. Doubling the halvings to 60 is the instinct log n proves wrong."}},{emoji:"🪜",title:"The ladder of common classes",explain:{what:"The common Big-O classes from fastest to slowest: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!).",how:"Each class has a typical source: one item by position, halving, one loop, sorting, pairs, every subset, every ordering. The table shows their step counts at a thousand, a million and a billion.",why:"Knowing the ladder lets you place any solution instantly and predict whether it survives big inputs. Interview follow-ups like 'can you do better?' mean 'can you move up a rung?'."},body:`Here are the Big-O classes you'll meet, from fastest to slowest, with roughly how many steps each needs:

| Class | Name | n = 1,000 | n = 1 million | n = 1 billion |
|---|---|---|---|---|
| O(1) | constant | 1 | 1 | 1 |
| O(log n) | logarithmic | 10 | 20 | 30 |
| O(n) | linear | 1,000 | 1 million | 1 billion |
| O(n log n) | linearithmic | 10,000 | 20 million | 30 billion |
| O(n²) | quadratic | 1 million | 1 trillion | a billion billion |
| O(2ⁿ) | exponential | 2¹⁰⁰⁰ | hopeless | hopeless |
| O(n!) | factorial | hopeless | hopeless | hopeless |

Two new ones at the bottom:

- **O(2ⁿ)**, **exponential**: the work *doubles* every time n grows by **one**. This is the cost of trying every **subset** (every possible selection of items: for 3 items there are 2³ = 8, from "none" to "all three").
- **O(n!)**, **factorial**: **n!** ("n factorial") means 1 × 2 × 3 × ... × n, the number of ways to put n items in order. 10! is already 3,628,800. This is the cost of trying every ordering.

And **O(n log n)** ("n log n", sometimes called **linearithmic**) is n multiplied by log n: about 20 million for a million items.

Example of each, from top to bottom: reading one item by position (1); binary search (log n); one loop (n); sorting (n log n); comparing every pair (n²); trying every subset (2ⁿ); trying every ordering (n!).

Climbing down even one rung can turn "instant" into "never". 🧗`,words:["O(n log n)","linearithmic","O(2ⁿ)","exponential","subset","O(n!)","factorial"],quiz:{q:"Which class describes trying every possible ordering of n items?",options:["O(2ⁿ)","O(n²)","O(n!)"],answer:2,why:"There are n! orderings (n choices for first, n − 1 for second, ...). Trying every subset is O(2ⁿ), a different, slightly less terrible problem."}},{emoji:"⏰",title:"From steps to seconds",explain:{what:"A rough conversion from step counts to real time: about a billion simple steps per second.",how:"Divide the step count by a billion to get seconds: 30 billion steps is about 30 seconds, a trillion about 15 minutes, a billion billion about 30 years.",why:"It turns abstract labels into something you can feel: at a billion items, O(n²) takes decades while O(n log n) takes seconds, which is why choosing the right class matters."},body:`Steps are great for comparing, but how long is "a trillion steps" in real life? A typical computer does very roughly **a billion simple steps per second**. So we can convert:

| Steps | Time at a billion per second |
|---|---|
| 1 billion | about 1 second |
| 30 billion | about 30 seconds |
| 1 trillion | about 15 minutes |
| a billion billion | about 30 years |

Now combine that with the ladder, for a billion items:

| Class | Steps for n = 1 billion | Time |
|---|---|---|
| O(log n) | 30 | instant |
| O(n) | 1 billion | about a second |
| O(n log n) | 30 billion | about half a minute |
| O(n²) | a billion billion | about 30 years ⏳ |

And exponential? It only works for tiny n. 2⁴⁰ is already about a trillion steps (a quarter of an hour or so), and **2⁵⁰** is about a thousand times more: roughly two weeks. Add just 10 more items to the input and you've gone from "a coffee break" to "a holiday". 🏖️

This is why interviewers care so much. The difference between O(n²) and O(n log n) isn't a few percent. At a billion items it's **30 years versus 30 seconds**. 🤯

These conversions are rough (some steps are slower than others), but rough is exactly right for deciding whether an approach is even possible.`,words:[],quiz:{q:"At a billion simple steps per second, about how long do 60 billion steps take?",options:["About a minute","About a second","About an hour"],answer:0,why:"60 billion ÷ 1 billion per second = 60 seconds, so about **a minute**. An hour would be 3,600 billion steps."}},{emoji:"🆚",title:"O(log n) versus O(n log n)",explain:{what:"O(log n) checks only a handful of items (about 30 for a billion); O(n log n) touches every item and does about log n work each, the typical cost of sorting.",how:"O(n log n) = n × log n, so it's n times bigger than O(log n). Sorting must look at every element, so it can never be below O(n).",why:"Mixing them up ('sorting is log n') is a common interview red flag. Knowing they differ by a factor of n shows you understand where each comes from."},body:`These two look alike on paper. They are **wildly** different.

**O(log n)** never even *looks at* most of the input. Binary search on a billion sorted items checks about **30** of them. It can only skip so much because the data was already organised (sorted, or in a balanced tree) in advance.

**O(n log n)** is **n times** log n. It touches **every** element at least once, and does about log n work for each. This is the cost of a good general-purpose **sort** (putting a list in order). Python's ready-made **\`sorted()\`** tool does on the order of 30 billion steps for a billion items.

| n | O(log n) | O(n log n) |
|---|---|---|
| 1,000 | 10 | 10,000 |
| 1 million | 20 | 20 million |
| 1 billion | 30 | 30 billion |

At a million items: **20 steps versus 20 million**. That's n times bigger, so they're **not interchangeable**.

Why can't sorting be O(log n)? Because to put a list in order you must at least **look at every element** once. That's already n steps, so no sort can ever beat O(n). Saying *"sorting is log n"* in an interview is a red flag. 🚩

A handy picture: O(log n) is finding a word in a paper **dictionary** by flipping to the middle and halving. O(n log n) is *writing* the dictionary: every word has to be put in its place.

A combined example: *"sort, then binary search once"* costs n log n + log n. The dominant term is n log n, so the whole thing is **O(n log n)**, not O(log n).`,words:["sort","sorted()","dictionary"],quiz:{q:"A solution sorts a list, then does one binary search. What's its Big-O?",options:["O(log n)","O(n log n)","O(n² log n)"],answer:1,why:"Sequential sections add: n log n (sort) + log n (search). The dominant term is n log n. The fast search doesn't undo the cost of the sort that made it possible."}},{emoji:"🎲",title:"Best, average and worst case",explain:{what:"Best, average and worst case are the step counts on the luckiest, a typical, and the unluckiest input of a given size.",how:"Imagine which inputs make the algorithm finish fastest and slowest. For linear search: target first gives 1 check; target missing gives n checks; on average about n ÷ 2.",why:"The cases can differ wildly, so a Big-O without a case can mislead. Leading with the worst case is the safe, honest default."},body:`The same algorithm can take very different numbers of steps on different inputs **of the same size**. So we name three cases:

- **Best case**: the step count on the luckiest possible input.
- **Average case**: the step count on a typical input.
- **Worst case**: the step count on the unluckiest possible input.

Take **linear search**: checking a list item by item from the start until you find the target.

\`\`\`python
def find(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1

print(find([8, 3, 5, 1], 8))   # shows: 0 (found at once)
print(find([8, 3, 5, 1], 9))   # shows: -1 (not there)
\`\`\`

\`len(nums)\` is the number of items, \`nums[i]\` reads the item at position i, and **\`if\`** runs its line only when the condition is true. \`==\` asks *"are these equal?"*. Returning −1 means *"not found"*.

| Case | Input | Checks for n items | Big-O |
|---|---|---|---|
| best | target is first | 1 | O(1) |
| average | target somewhere random | about n ÷ 2 | O(n) |
| worst | target last or missing | n | O(n) |

The average, n ÷ 2, is still O(n): the ÷ 2 is a constant factor.

Quoting the best case as *the* answer is true and useless: *"linear search is O(1) if the item is first"* tells nobody anything. Lead with the **worst** case and mention the average if it differs. Like a weather forecast: "it might be sunny" isn't helpful when you're deciding on an umbrella. ☂️`,words:["best case","average case","worst case","linear search","len","if"],quiz:{q:"Linear search through 1,000 items for a value that isn't there takes how many checks?",options:["1","500","1,000"],answer:2,why:"A missing value is the worst case: you can't say 'not here' until you've checked every item, so 1,000 checks. 500 is the rough average when the value is present."}},{emoji:"🥧",title:"Quicksort: same algorithm, two faces",explain:{what:"Quicksort sorts by picking a pivot and splitting the rest into smaller and larger groups. It's O(n log n) on average and O(n²) in the worst case.",how:"Good pivots split roughly in half: about log n levels × n work each. Terrible pivots (like the smallest of already-sorted data) peel off one item per split: (n − 1) + (n − 2) + ... ≈ n × n ÷ 2.",why:"It's the classic proof that one algorithm can have different Big-Os for different cases. Naming the case avoids overclaiming and shows you know where the number comes from."},body:`**Quicksort** is a famous sorting algorithm with a dramatic difference between its cases.

How it works: pick one element as the **pivot** (the item everything else gets compared against). Split the rest into two groups: smaller than the pivot, and larger. Then sort each group the same way, again and again, until the groups are tiny.

**Average case:** with reasonable pivots, the groups are roughly halves. Halving gives about log n levels of splitting, and each level touches all n items:

> n per level × log n levels = **O(n log n)** on average.

**Worst case:** with consistently terrible pivots, for example always picking the **smallest** element of data that's already sorted, the "smaller" group is empty every time. Each split removes only **one** element (the pivot):

| Split | items left to sort | comparisons |
|---|---|---|
| 1 | n | n − 1 |
| 2 | n − 1 | n − 2 |
| 3 | n − 2 | n − 3 |
| ... until 1 left | | |

Total: (n − 1) + (n − 2) + ... + 1, which is about **n × n ÷ 2**, so **O(n²)** in the worst case. 😬

So the honest sentence is: ***"Quicksort is O(n log n) on average but O(n²) in the worst case."*** Saying which case you mean **avoids overclaiming** and shows you understand **where the bound comes from**.

One convention to know: when people say just "O(n)" with no case, they usually mean the **worst** case, except for a **hash table** (a lookup structure that finds items by a computed position, like Python's dictionary), where "O(1)" by convention means the **average** case.`,words:["quicksort","pivot","hash table"],quiz:{q:"Why does quicksort become O(n²) with always-the-smallest pivots on sorted data?",options:["Because each split only removes one element, so there are about n levels of nearly n work each","Because sorted data can't be split at all","Because the pivot is compared with itself n times"],answer:0,why:"Each split leaves n − 1, then n − 2 items, and so on: about n levels instead of log n. Adding up the work gives roughly n × n ÷ 2. The data can be split; it's just split badly."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Watch out for these. Everyone falls into at least one:

1. **Adding nested loops instead of multiplying.** A loop inside a loop is n × n, not n + n. *Fix:* ask *"for each pass of the outer loop, how many times does the inner one run?"*

2. **Multiplying sequential loops.** Two loops one after the other are n + n = O(n), not O(n²). *Fix:* check the indentation; only code **inside** a loop multiplies.

3. **Keeping constants and lower terms**, as in "O(2n + 5)". *Fix:* drop them: O(n).

4. **Assuming two loops are over the same n.** A loop over \`a\` with a loop over \`b\` inside is O(a × b). *Fix:* name each size.

5. **Hiding loops inside built-ins.** A **built-in** is a tool that comes ready-made with Python. Many secretly loop over the whole list: \`x in some_list\`, \`min(nums)\`, \`sum(nums)\`, \`nums.index(x)\`. Inside your own loop, they multiply!

\`\`\`python
def has_duplicate(nums):
    for x in nums:                      # n times...
        if nums.count(x) > 1:           # ...and .count scans all n each time
            return True
    return False
\`\`\`

This looks like one loop, but \`.count(x)\` walks the entire list every time: **O(n²)**. 🕵️

6. **Calling sorting O(log n).** Sorting must look at every element, so it can't be below O(n); general sorting is O(n log n).

7. **Quoting the best case as the answer.** *Fix:* lead with the worst case; mention the average if it differs.`,words:["built-in"],quiz:{q:"`for x in nums: if x in other_list: ...`, where both lists have n items. What's the Big-O?",options:["O(n), because there's only one loop","O(n²), because `in` scans other_list for each x","O(log n), because `in` is fast"],answer:1,why:"`x in other_list` checks items one by one, up to n of them. Doing that for each of n values of x multiplies: n × n. The hidden loop is the trap."}},{emoji:"🎤",title:"How this shows up in interviews",body:`After **every** solution you'll hear *"what's the time complexity?"* and usually *"and the space?"*. **Time complexity** is the Big-O of the number of steps; **space complexity** is the Big-O of the extra memory your solution needs.

**Answer in three parts: the class, the reason, and the case.**

> *"It's O(n²) in the worst case, because for each of the n elements the inner loop scans all n elements. The first loop is O(n), but that's a lower-order term, so it drops out."*

**For halving algorithms:**

> *"Each step halves the search range, so after k steps n ÷ 2ᵏ items remain. That hits 1 when k is about log n, so it's O(log n). Doubling the input adds just one more step."*

**For anything with sorting:** name the sort's O(n log n) and add it to the rest.

**Follow-ups to expect:**
- *"Can you do better?"* Often this means moving from O(n²) to O(n log n) by sorting first, or to O(n) with a **hash map** (another name for a hash table, like Python's dictionary).
- *"What happens at a billion items?"* Use the ladder and the steps-to-seconds table: 30 years versus 30 seconds.
- *"Is that the worst case?"* Be ready to describe the exact input that triggers it, like already-sorted data for a naive quicksort.

Interviewers aren't checking that you've memorised labels. They're checking that you can **derive** them and **explain** them. 💪`,words:["time complexity","space complexity","hash map"],quiz:{q:"Which answer to 'what's the complexity?' is strongest?",options:[`"It's fast."`,'"O(n²)."','"O(n²) worst case, because for each of n items the inner loop scans all n; the earlier O(n) loop is a lower-order term."'],answer:2,why:"It gives the class, the reason and the case. A bare 'O(n²)' may be right, but it doesn't show you understand where it comes from."}},{emoji:"🏁",title:"Recap: Big-O in your pocket",body:`Look how far you've come:

- 📐 **Big-O** describes how the number of steps grows with n, ignoring constant factors and smaller terms.
- 🪜 Fastest to slowest: **O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!)**.
- ➕ **Sequential sections add**: O(n) + O(n²). ✖️ **Nested loops multiply**: n × n = O(n²).
- 👑 **Keep the dominant term**: 3n² + 10n + 5 is **O(n²)**, because for big n the n² part swamps the rest.
- 🔪 **Halving** leaves n ÷ 2ᵏ after k steps, so it ends after about **log n** steps. **Doubling n adds one step.** Binary search and walking down a balanced tree are examples.
- 🆚 **O(log n)** is about 30 steps for a billion items. **O(n log n)** touches every item, like sorting, and is **n times bigger**.
- 🎲 **Best, average and worst** can differ (quicksort: O(n log n) average, O(n²) worst). **Say which you're quoting.**
- 🕵️ Built-ins like \`in\`, \`min\`, \`sum\` and \`.count\` hide loops; count them.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! A function runs one loop over n items, then a separate nested double loop over the same n items. Its Big-O is...",options:["O(n) + O(n²), which simplifies to O(n²)","O(n³), because there are three loops","O(n), because the first loop comes first"],answer:0,why:"Sequential sections add, nested loops multiply, and the dominant term n² wins. Three loops only give n³ when all three are nested inside each other."}}],glossary:[{term:"program",meaning:"A set of instructions for a computer to carry out."},{term:"Big-O",meaning:"A label for how an algorithm's number of steps grows as the input grows, keeping only the fastest-growing part. Written like O(n)."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"algorithm",meaning:"A step-by-step way of solving a problem, like a recipe."},{term:"step",meaning:"One small action whose cost does not depend on the input size, such as one addition or one comparison."},{term:"n",meaning:"The size of the input, usually how many items are in a list."},{term:"growth rate",meaning:"How an algorithm's step count changes as the input size n grows."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"def",meaning:"The Python word that starts creating a function, as in def total(nums):"},{term:"list",meaning:"An ordered collection of values, written with square brackets like [4, 1, 5]."},{term:"variable",meaning:"A named box that holds a value, like s = 0."},{term:"loop",meaning:"Code that repeats the same instructions, usually once for each item."},{term:"for loop",meaning:"A loop written like for x in nums: that runs the indented lines once for each item, in order."},{term:"+=",meaning:"Shorthand for 'add to what's already there'. s += x means s = s + x."},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"O(n)",meaning:"Linear growth: the steps grow in step with n. Twice the input, twice the work."},{term:"Big-O classes",meaning:"Families of algorithms whose step counts grow with the same shape, such as all the O(n) ones."},{term:"linear",meaning:"Another word for O(n): plotted on a graph, the work is a straight line."},{term:"O(1)",meaning:"Constant growth: the number of steps stays the same however big the input is."},{term:"constant",meaning:"Another word for O(1): the work does not change as the input grows."},{term:"constant factor",meaning:"A fixed multiplier, like the 3 in 3n. Big-O drops it because it doesn't change the shape of growth."},{term:"max",meaning:"A Python tool that gives the larger of its inputs: max(3, 7) is 7."},{term:"min",meaning:"A Python tool that gives the smaller of its inputs: min(3, 7) is 3."},{term:"n²",meaning:"n multiplied by itself, said 'n squared'. For n = 10 it's 100."},{term:"dominant term",meaning:"The fastest-growing part of a step count, which takes over for large n. In 3n² + 10n it's 3n²."},{term:"lower-order term",meaning:"A slower-growing part of a step count, such as the 10n in 3n² + 10n. Big-O drops it."},{term:"O(n²)",meaning:"Quadratic growth: the steps grow like n times n, so doubling n quadruples the work."},{term:"quadratic",meaning:"Another word for O(n²): growth like n times n."},{term:"sequential",meaning:"Running one after another. Sequential sections of code add their step counts."},{term:"indentation",meaning:"How far a line is pushed in from the left. In Python it shows which lines belong inside a loop or function."},{term:"nested loop",meaning:"A loop written inside another loop's body. Their step counts multiply."},{term:"O(a × b)",meaning:"Work for a loop over a items with a loop over b items nested inside: a times b steps."},{term:"range()",meaning:"A Python tool that counts: range(n) gives 0, 1, 2, ... up to n − 1."},{term:"binary search",meaning:"Finding a value in a sorted list by checking the middle and throwing away the half that can't hold it, again and again."},{term:"sorted",meaning:"Arranged in order, smallest to largest."},{term:"2ᵏ",meaning:"2 multiplied by itself k times, said '2 to the power k'. 2³ is 8. In Python, 2**k."},{term:"logarithm",meaning:"The answer to 'how many times do I halve n to reach 1?' (base 2). The logarithm of 8 is 3."},{term:"log n",meaning:"Short for the logarithm of n: about 10 for a thousand, 20 for a million, 30 for a billion."},{term:"O(log n)",meaning:"Logarithmic growth: the steps grow very slowly, because each step halves what's left."},{term:"logarithmic",meaning:"Another word for O(log n): doubling the input adds only one step."},{term:"while loop",meaning:"A loop that keeps repeating its indented lines as long as a condition is true."},{term:"//",meaning:"Python's whole-number division: divide and drop the remainder, so 7 // 2 is 3."},{term:"balanced tree",meaning:"A way of storing data that fans out like a family tree, kept evenly shaped so reaching any item takes about log n steps."},{term:"O(n log n)",meaning:"n multiplied by log n: the cost of good sorting. About 20 million steps for a million items."},{term:"linearithmic",meaning:"Another word for O(n log n)."},{term:"O(2ⁿ)",meaning:"Exponential growth: the work doubles every time the input grows by one item."},{term:"exponential",meaning:"Another word for O(2ⁿ): growth by repeated doubling. Only workable for tiny inputs."},{term:"subset",meaning:"Any selection of items from a collection, from none to all. Three items have 8 subsets."},{term:"O(n!)",meaning:"Factorial growth: the cost of trying every possible ordering of n items."},{term:"factorial",meaning:"n! means 1 × 2 × 3 × ... × n, the number of ways to put n items in order. 10! is 3,628,800."},{term:"sort",meaning:"Put a list in order. Good general-purpose sorting takes O(n log n) steps."},{term:"dictionary",meaning:"A book pairing each word with its meaning. In Python, a dictionary is a collection pairing each key with a value, found quickly by key."},{term:"sorted()",meaning:"Python's ready-made tool that returns a sorted copy of a list: sorted([3, 1, 2]) gives [1, 2, 3]."},{term:"best case",meaning:"The number of steps on the luckiest possible input of a given size."},{term:"average case",meaning:"The number of steps on a typical input of a given size."},{term:"worst case",meaning:"The number of steps on the unluckiest possible input of a given size. The safe default to quote."},{term:"linear search",meaning:"Checking a list item by item from the start until you find the target. O(n) in the worst case."},{term:"len",meaning:"A Python tool that gives how many items a list has: len([8, 3]) is 2."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"quicksort",meaning:"A famous sorting algorithm that picks a pivot and splits the rest into smaller and larger groups. O(n log n) on average, O(n²) worst case."},{term:"pivot",meaning:"In quicksort, the item the others are compared against to split them into smaller and larger groups."},{term:"hash table",meaning:"A lookup structure that finds items by working out their position from the item itself, like Python's dictionary. Lookups are O(1) on average."},{term:"built-in",meaning:"A tool that comes ready-made with Python, like len, min, sum or sorted. Many secretly loop over the whole list."},{term:"time complexity",meaning:"The Big-O of how many steps a solution takes as the input grows."},{term:"space complexity",meaning:"The Big-O of how much extra memory a solution needs as the input grows."},{term:"hash map",meaning:"Another name for a hash table, such as Python's dictionary."}]};export{e as default};
