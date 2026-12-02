const e={id:"algo-recursion",unitId:"backtracking",order:1,title:"Recursion and backtracking",summary:"Recursion is a function solving a problem by calling itself on a smaller piece of it, and backtracking is recursion that builds answers one choice at a time, trying an option, exploring everything that follows from it, and then undoing it to try the next. This lesson explains the base case, the call stack and why recursion depth is memory, then builds the choose, explore, un-choose template on subsets and permutations with the decision tree and call stack drawn out. It ends with how to state the (exponential) complexity honestly.",keyPoints:["Every recursive function needs a base case (when to stop and what to return) and a recursive step (how to shrink the problem). Write the base case first; without it the function calls itself until Python raises RecursionError.",`The base case's return value is the identity for the combine step: 0 for a sum, 1 for a product, an empty list for collecting items, True for an "all of them" check.`,"Each call that has started but not finished keeps a stack frame on the call stack, so the deepest chain of calls is the space cost: O(n) for a chain of n calls. Python's default limit is about 1,000 frames; go iterative (or raise the limit with sys.setrecursionlimit, carefully) for deeper inputs.","Backtracking template: choose (add an option to the partial solution), explore (recurse to extend it), un-choose (remove it so the next sibling option starts from the same state). It is a depth-first walk of the decision tree.","Forgetting un-choose leaks state from one branch into the next and produces wrong or duplicated answers. Recording path instead of path[:] stores the same list object over and over, which ends up empty.","Subsets: each of n elements is in or out, so 2^n leaves and O(n * 2^n) total including copying. Permutations: n, then n - 1, ... choices, so n! leaves and O(n * n!).","Backtracking is exponential because every level multiplies the number of branches. When the task is to list every answer, the output itself is that big, so no algorithm can do better."],body:"",resources:[{title:"NeetCode roadmap: Backtracking",url:"https://neetcode.io/roadmap",type:"practice",free:!0},{title:"Tech Interview Handbook: Recursion",url:"https://www.techinterviewhandbook.org/algorithms/recursion/",type:"article",free:!0}],video:{youtubeId:"Zq4upTEaQyM",title:"The Backtracking Blueprint: The Legendary 3 Keys To Backtracking Algorithms",channel:"Back To Back SWE"},check:[{q:"Explain the choose, explore, un-choose template in your own words and say why the un-choose step is essential.",rubric:["Choose adds an option to the current partial solution; explore recurses to extend it; un-choose removes the option so the next sibling choice starts from the same state.","Without un-choose, state from one branch leaks into the next, producing wrong or duplicated answers.","The pattern maps directly to a depth-first walk of the decision tree.","Record a copy of the path at a leaf, since the path list itself is mutated afterwards."]},{q:"Why do you state the base case before the recursive step, and what does recursion depth tell you about space complexity?",rubric:["The base case defines when recursion stops; without it the function recurses forever and overflows the stack.","Stating it first also clarifies the identity value for the combine step (0, empty list, True).","Each active call holds a stack frame, so maximum recursion depth is the space cost, O(n) for a chain of n calls.","Python's default recursion limit of around 1,000 means deep inputs need an iterative version or sys.setrecursionlimit."]},{q:"Why is backtracking usually exponential, and how should you state the complexity for generating all subsets versus all permutations?",rubric:["Each level of recursion branches on every remaining option, so the number of leaves grows multiplicatively with input size.","Subsets: every element is in or out, giving 2^n leaves; with O(n) to copy each one the output cost is O(n * 2^n).","Permutations: n choices then n-1 and so on, giving n! leaves and O(n * n!) output.","Say that the output size itself is exponential, so no algorithm that lists all answers can do better."]}],bites:[{emoji:"🧍",title:"The queue that counts itself",body:`You're standing in a long **queue** (a line of people waiting their turn) and want to know your position, but you can't see the front. So you tap the person ahead: *"What number are you?"* They don't know either, so they tap the person ahead of *them*... and so on, until the person at the very front says *"I'm number 1!"*

The answer then travels back: *"I'm 2"*, *"I'm 3"*... all the way to you. Nobody did anything clever. Each person asked a **slightly smaller version of the same question**, waited, and added one to the answer. That trick has a name: **recursion**. 🔁

Now a second puzzle. You're packing for a trip and want to see every possible bag you could take with a jacket, an umbrella and a book. You go item by item: *"jacket, yes or no?"* For each answer: *"umbrella, yes or no?"* And so on. When you reach the end, you write down the bag you built, then **go back and change your most recent decision** to see the other option. Going back and undoing a decision is called **backtracking**, and it's how interview puzzles like *"list every possible group"*, *"list every possible ordering"* and *"solve this Sudoku"* get answered.

**By the end of this lesson you'll be able to:**
- write a function that calls itself, with a correct stopping rule,
- explain why calling yourself too deeply eats memory and can crash a program,
- write the *choose, explore, un-choose* recipe from memory,
- draw the "tree of decisions" for these puzzles,
- and explain why they take an explosive amount of work. 💥`,words:["queue","recursion","backtracking"],quiz:{q:"In the queue story, what does each person do?",options:["Walks to the front and counts everyone","Asks the person ahead the same question, then adds one to their answer","Guesses a number"],answer:1,why:"Each person solves a smaller version of the same problem (the person ahead's position) and adds one. That's recursion: no one counts the whole queue."}},{emoji:"🧰",title:"Functions: recipes that hand back an answer",explain:{what:"A function is a named recipe of instructions that takes inputs and hands back an answer (its return value).",how:"You create it with def, and use it by writing its name with brackets. When one function calls another, the caller pauses until the other one returns, then continues with the answer.",why:"Recursion is just a function calling itself, so understanding 'call, pause, get the answer back, continue' is the whole foundation."},body:"Before recursion, we need one building block. **Code** is a set of instructions for a computer, written in a **programming language** (a set of words and rules the computer understands). We'll use **Python**, which reads almost like English.\n\nA **function** is a named, reusable recipe. You create it with the word **`def`** (short for \"define\"), give it inputs, and it hands back an answer with **`return`**:\n\n```python\ndef double(x):\n    return x * 2\n\nprint(double(5))   # shows: 10\n```\n\n- `def double(x):` creates a recipe named `double` that takes one input, called `x`.\n- `return x * 2` works out `x` times 2 and **hands it back**. What a function hands back is its **return value**. `return` also stops the function straight away.\n- `print(...)` shows something on the screen. Anything after `#` is a **comment**: a note for humans that the computer ignores.\n\nRunning a function is called a **function call**. Here's the key fact for this whole lesson:\n\n> When one function calls another, **the first one pauses** and waits until the second returns. Then it carries on from where it stopped, using the answer.\n\nThat's exactly the queue: you pause, waiting for the person ahead to answer, then you add one. ⏸️\n\nWe'll also use a **list**: items kept in order, written with square brackets, like `[4, 1, 3]`. Each item's position number is its **index**, counted from 0: in `[4, 1, 3]`, the 4 is at index 0, the 1 at index 1, the 3 at index 2. `len(nums)` gives the list's length (how many items), so `len([4, 1, 3])` is 3.",words:["code","programming language","Python","function","def","return","return value","print","comment","function call","list","index","len"],quiz:{q:"Function A calls function B. What does A do while B is running?",options:["Pauses and waits for B's return value","Keeps running and ignores B","Stops forever"],answer:0,why:"The caller pauses, then continues from the same spot once B hands back its answer. That pause-and-resume is what makes recursion work."}},{emoji:"🪆",title:"Recursion: a smaller copy of the same problem",explain:{what:"Recursion is a function solving a problem by calling itself on a smaller piece of that same problem.",how:"It has a base case (the smallest version, answered directly, which stops the calls) and a recursive step (shrink the problem, call itself on it, and combine the answer with a little work).",why:"Many problems are naturally 'a little work plus the same problem, smaller'. Recursion lets you write just that one step and trust the smaller calls to do the rest."},body:`**Recursion** is when a function calls **itself**, each time on a smaller version of the problem. Think of Russian nesting dolls 🪆: open one, and inside is a slightly smaller doll of the same shape, until you reach the tiny solid one that doesn't open.

Every recursive function has exactly two parts:

1. **The base case**: the smallest version of the problem, answered directly, **without** calling itself again. It's the tiny solid doll. It's what makes the recursion **stop**.
2. **The recursive step** (or recursive case): break the problem into a smaller one, call the function on that, then **combine** the answer with a little work of your own.

The queue, written in these terms:

| Part | In the queue |
|---|---|
| base case | "I'm at the front, so I'm number 1." |
| recursive step | "Ask the person ahead, then add 1 to their number." |
| combine | the "+ 1" |

Let's try it on something concrete: **adding up a list**. The sum of \`[4, 1, 3]\` is:

- 4 plus *the sum of the rest* \`[1, 3]\`,
- and the sum of \`[1, 3]\` is 1 plus *the sum of* \`[3]\`,
- and the sum of \`[3]\` is 3 plus *the sum of* \`[]\` (an empty list),
- and the sum of an empty list is... **0**. That's the base case: nothing left to add.

Now come back up: 3 + 0 = 3, then 1 + 3 = 4, then 4 + 4 = **8**. ✅

Notice the pattern: each step is the **same question** ("what's the sum from here on?") on a list one item shorter, so it's guaranteed to reach the empty list eventually.`,words:["base case","recursive step"],quiz:{q:"What is the job of the base case?",options:["To make the problem bigger","To answer the smallest version directly, so the calls stop","To print the answer"],answer:1,why:"The base case is the stopping point: it answers without calling the function again. Without it, the function would keep calling itself forever."}},{emoji:"➕",title:"sum_list, line by line",explain:{what:"A recursive Python function that adds up a list by adding one item to the sum of the rest.",how:"If the position i has run past the end, it returns 0 (base case). Otherwise it returns the item at i plus a call to itself starting at i + 1.",why:"Each call shrinks the problem by one item, so it must reach the base case. Passing a position instead of a chopped copy avoids copying the list on every call."},body:'Here\'s that adding-up idea as real Python:\n\n```python\ndef sum_list(nums, i=0):\n    if i == len(nums):          # base case: nothing left to add\n        return 0\n    return nums[i] + sum_list(nums, i + 1)   # recursive step\n\nprint(sum_list([4, 1, 3]))   # shows: 8\n```\n\nLine by line:\n- `def sum_list(nums, i=0):` creates the function. `nums` is the list; `i` is the position we\'re currently looking at. `i=0` gives `i` a **default value**: if you don\'t pass one, it starts at 0.\n- `if i == len(nums):` **`if`** runs the indented line below only when the test is true. **`==`** means "is equal to?" (one `=` would mean "store this", two means "compare"). When `i` equals the length, we\'ve gone past the last item: there\'s nothing left.\n- `return 0`: the sum of nothing is 0. Base case done.\n- `return nums[i] + sum_list(nums, i + 1)`: the sum from position `i` onward is the item at `i` **plus** the sum from `i + 1` onward. This line **calls itself** with `i` one bigger, so each call moves one step closer to the base case.\n\n**A neat detail:** we pass a position `i` instead of chopping the list with `nums[1:]` (which means "a copy of the list from index 1 onward"). Chopping would **copy** the list on every call, which wastes time. Moving a position number costs nothing.\n\nCheck it with `[4, 1, 3]`, which has length 3:\n\n| Call | i | i == 3? | Returns |\n|---|---|---|---|\n| sum_list(i=3) | 3 | yes | 0 |\n| sum_list(i=2) | 2 | no | 3 + 0 = 3 |\n| sum_list(i=1) | 1 | no | 1 + 3 = 4 |\n| sum_list(i=0) | 0 | no | 4 + 4 = 8 |\n\nRead the table from the bottom up to see the order the calls *start*, and top down to see the order they *finish*. 🎯',words:["default value","if","=="],quiz:{q:"What does `sum_list([5, 2])` return?",options:["5","0","7"],answer:2,why:"5 + sum_list from position 1 = 5 + (2 + 0) = 7. The base case's 0 is added at the very end, not returned on its own."}},{emoji:"🛑",title:"Base case first, and why it's 0",explain:{what:"The habit of writing the stopping rule before the recursive step, and choosing its value carefully.",how:"Ask 'what is the answer for an empty input?' and return that: 0 for a sum, 1 for a product, [] for collecting items, True for an 'all of them' check. That value is the identity for the combine step.",why:"The base case is what stops the calls (without it Python raises RecursionError), and every result is built on top of its value, so a wrong value spoils every answer."},body:`Professional tip: **write the base case first**, before anything else. Two reasons.

**Reason 1: it's what stops the recursion.** Forget it, or write one that's never reached, and every call makes another call, which makes another, which makes another... Python eventually gives up and stops the program with an **error** (the computer's way of saying *"I can't do that"*) called **\`RecursionError\`**: *maximum recursion depth exceeded*. It's like a queue with no front: everyone taps forward forever. 🔁😵

**Reason 2: it forces you to choose the identity value.** An **identity value** is a value that leaves the combine step unchanged:

| Combine step | Identity value | Because |
|---|---|---|
| adding (+) | 0 | x + 0 = x |
| multiplying (×) | 1 | x × 1 = x |
| joining lists | \`[]\` (empty list) | adding nothing changes nothing |
| "are ALL of them true?" | \`True\` | an empty list has no counter-examples |

The rest of the function relies on this value. Look at \`sum_list\`: every answer ends with *"... + 0"* at the very bottom. If the base case returned 1 instead of 0, every sum would be 1 too big. If it returned **\`None\`** (Python's word for "nothing"), Python would crash trying to add a number to nothing.

**\`True\`** is Python's word for "yes, this is true"; its opposite is \`False\`. Why is \`True\` right for *"are all numbers positive?"* on an empty list? Because there's no number in it that's negative. Nothing fails, so the answer is yes.

**How to find it every time:** ask *"what's the answer for an empty input?"* For a product: 1. For "collect all the even numbers into a list": \`[]\`. That answer **is** your base case.`,words:["error","RecursionError","identity value","None","True"],quiz:{q:"You write a recursive function for the PRODUCT of a list (multiply everything). What should the base case return?",options:["1","0","None"],answer:0,why:"1 is the identity for multiplying (x × 1 = x). Returning 0 is tempting because it's right for sums, but it would make every product 0."}},{emoji:"🍽️",title:"The call stack: a pile of paused calls",explain:{what:"The call stack is Python's pile of calls that have started but not finished; each entry is a stack frame.",how:"A new call is put on top; only the top one runs; when it returns, its frame is removed and the call underneath resumes with the answer.",why:"Every paused call keeps its frame (its variables and resume point) in memory, so the height of the pile is what recursion really costs in memory."},body:`How does Python remember all those paused calls? With the **call stack**: its record of every call that has started but not yet finished.

Picture a stack of plates. 🍽️ A new plate always goes on **top**, and you always take from the **top**. A new call goes on top of the stack; the top call is the one running; when it finishes, it's removed, and the one below carries on.

Each plate is a **stack frame**: one entry holding that call's **variables** (named boxes that store values, like \`i\` and \`nums\`) and the exact spot to resume from.

Here's \`sum_list([4, 1, 3])\`. Each call makes exactly one more call, so the **call tree** (a drawing of who calls whom) is a straight line:

\`\`\`text
sum_list(i=0)            returns 4 + 4 = 8
  └─ sum_list(i=1)       returns 1 + 3 = 4
       └─ sum_list(i=2)  returns 3 + 0 = 3
            └─ sum_list(i=3)   base case, returns 0
\`\`\`

And the stack over time (\`s(0)\` is short for \`sum_list(i=0)\`; top of the stack on the right):

| Moment | Call stack | What happens |
|---|---|---|
| 1 | s(0) | needs 4 + s(1), pauses |
| 2 | s(0), s(1) | needs 1 + s(2), pauses |
| 3 | s(0), s(1), s(2) | needs 3 + s(3), pauses |
| 4 | s(0), s(1), s(2), s(3) | base case: returns 0 |
| 5 | s(0), s(1), s(2) | gets 0, returns 3 |
| 6 | s(0), s(1) | gets 3, returns 4 |
| 7 | s(0) | gets 4, returns 8 |

At moment 4, **four plates** are piled up at once. That pile height is about to matter a lot. 👀`,words:["call stack","stack frame","variable","call tree"],quiz:{q:"During `sum_list([4, 1, 3])`, what's the most frames on the stack at once?",options:["1","4","8"],answer:1,why:"Calls for i = 0, 1, 2 and 3 are all unfinished at moment 4. In general a list of n numbers gives n + 1 frames."}},{emoji:"📏",title:"Depth is memory: meet Big-O",explain:{what:"Recursion depth is the number of unfinished calls (frames) on the call stack at the same moment; it sets the memory cost.",how:"Count the longest chain of calls waiting on each other. For sum_list on n items that's n + 1 frames, so the space complexity is O(n).",why:"Every paused call holds a frame in memory, so deep recursion uses memory even when the code builds no lists. Finished calls free their frame, so depth, not total calls, is what counts."},body:`A computer's **memory** is where it keeps information while working, like a long street of numbered storage boxes. Each stack frame takes some of those boxes.

The **recursion depth** is how many frames are on the call stack at once. For \`sum_list\` on a list of **n** items (**n** is shorthand for "how many items there are"), the depth is n + 1. So the deeper the recursion, the more memory it uses, *even though the code never builds a list of its own*.

Programmers describe growth like this with **Big-O**: a label for how work or memory grows as n grows, ignoring small fixed extras.

- **O(1)** ("O of one"): stays the same no matter how big n is.
- **O(n)** ("O of n"): grows in step with n. Double the items, double the amount.

Memory use described this way is called **space complexity**. So:

> **The maximum recursion depth is the space cost.** For \`sum_list\`, depth is n + 1, so space is **O(n)**.

(Why drop the "+ 1"? Big-O cares about the shape of growth. For a million items, a million and one plates is the same story as a million.)

| n | frames at deepest point |
|---|---|
| 3 | 4 |
| 1,000 | 1,001 |
| 1 million | 1,000,001 😬 |

**The question to always ask:** *"how deep can the chain of calls get?"*, not *"how many calls happen in total?"* A function can make millions of calls in total but only ever have a few paused at once (you'll see this in backtracking soon). Memory follows the **depth**, because finished calls hand their plate back.`,words:["memory","recursion depth","n","Big-O","O(1)","O(n)","space complexity"],quiz:{q:"A recursive function makes 1 million calls in total, but never has more than 20 unfinished at once. What sets its call-stack memory?",options:["The 1 million total calls","The maximum depth of 20","Neither, recursion uses no memory"],answer:1,why:"Finished calls hand back their frame, so memory follows the deepest pile at any one moment: 20 frames. Total calls affect time, not stack memory."}},{emoji:"💣",title:"When recursion goes too deep",explain:{what:"The problem of recursion depth hitting Python's limit of about 1,000 frames, and what to do about it.",how:"Check the deepest chain of calls. If it can exceed about 1,000, rewrite it as a loop (one frame, O(1) extra space), or raise the limit with sys.setrecursionlimit, carefully.",why:"Too many frames raises RecursionError, and raising the limit too far can crash the whole program because real stack memory runs out. Small depths, like a balanced tree's 20 levels, are safe."},body:'Python allows about **1,000** frames by default. Check it yourself:\n\n```python\nimport sys\nprint(sys.getrecursionlimit())     # shows: 1000\n# sum_list(list(range(5000)))      # would raise RecursionError\n```\n\n- **`import`** brings in an extra toolbox of ready-made code. **`sys`** is a built-in toolbox for talking to Python itself.\n- `sys.getrecursionlimit()` reports the maximum number of frames allowed.\n- `range(5000)` produces the numbers 0, 1, 2, ..., 4999, and `list(...)` turns them into a list. Summing it with `sum_list` needs about 5,001 frames: **crash**. 💥\n\n**Fix 1: go iterative.** **Iterative** means using a **loop** (code that repeats) instead of recursion. A **for loop** runs its indented lines once for each item:\n\n```python\ndef sum_loop(nums):\n    total = 0\n    for x in nums:\n        total += x\n    return total\n```\n\n`total = 0` starts a running total; `for x in nums:` visits each item in turn; `total += x` means "add x onto total". Only one frame, ever. Extra space: **O(1)**. 🎉\n\n**Fix 2: raise the limit** with `sys.setrecursionlimit(10_000)` (the `_` is just a readable comma). This is a patch, not a cure. The real limit is the memory the **operating system** (the master program that runs the computer, like macOS on a Mac) gives the call stack. Set the number too high and the program can crash outright, with no friendly error.\n\n**When is recursion totally fine?** When depth stays small. A **tree** is a branching structure, like a family tree, made of **nodes** (the individual items, each linked to the ones below it). A **balanced tree** of a million nodes, where every level is full, is only about 20 levels deep, because each level doubles the number of nodes. Twenty frames: no problem.\n\nIn an interview, say: *"Recursion depth is n here, so for large inputs I\'d convert it to a loop."* 🎤',words:["import","sys","range","iterative","loop","for loop","+=","operating system","tree","node","balanced tree"],quiz:{q:"You must sum a list of 50,000 numbers. Best plan?",options:["Use recursive sum_list as it is","Set the recursion limit to 10 million","Use a loop with a running total"],answer:2,why:"A loop uses one frame no matter how long the list is. Raising the limit hugely is tempting but risky: the real stack memory can run out and crash the program."}},{emoji:"🌳",title:"Backtracking: the tree of decisions",explain:{what:"A decision tree draws every sequence of choices: each level is one decision, each branch one option, each leaf a finished answer. Backtracking walks it.",how:"Walk depth-first: follow one branch all the way to a leaf, record the answer, then step back up, undoing the last choice, and try the next option.",why:"It turns 'list every possible answer' into a systematic walk that visits each answer exactly once, without needing to store the whole tree."},body:`Now for problems where each call makes **several** calls, one per option.

The puzzle: list every **subset** of \`[1, 2, 3]\`. A subset is any selection of the **elements** (items), order ignored. \`[1, 3]\` is a subset; so is \`[]\` (choosing nothing) and \`[1, 2, 3]\` (choosing everything).

The trick: decide about each element in turn, **include it or skip it**, just like jacket-yes-or-no. Draw every possible sequence of decisions as a **decision tree**:

\`\`\`text
                         start: path []
              include 1 /              \\ skip 1
                  [1]                      []
        inc 2 /       \\ skip 2     inc 2 /     \\ skip 2
          [1,2]        [1]            [2]        []
     inc 3/  \\skip  inc 3/ \\skip  inc 3/ \\skip inc 3/ \\skip
   [1,2,3]  [1,2]  [1,3]   [1]   [2,3]   [2]   [3]    []
\`\`\`

How to read it:
- Each **level** is one decision: level 1 decides about 1, level 2 about 2, level 3 about 3.
- Each **branch** (a line going down) is one option for that decision.
- Each **leaf** (a point at the bottom with no branches below) is a finished answer. There are 8 leaves: the 8 subsets.
- The list written at each point is the **partial solution**, also called the **path**: the answer built so far.

**Backtracking** means walking this tree **depth-first**: going all the way down one branch to a leaf before trying the next branch. Every time you step back **up** a level, you **undo** the decision you made going down, so you can try the other option from the same starting point. 🧗

It's like exploring a maze with a ball of wool: go as deep as you can, and when you hit a dead end, wind the wool back to the last junction and try the other way.`,words:["subset","element","decision tree","branch","leaf","partial solution","path","depth-first"],quiz:{q:"In the subsets tree for `[1, 2, 3]`, what does one leaf represent?",options:["One decision about one element","A finished subset, after deciding about every element","An error"],answer:1,why:"A leaf is reached only after all three decisions are made, so it's one complete subset. A single decision is one branch, not a leaf."}},{emoji:"🔧",title:"Choose, explore, un-choose",explain:{what:"The backtracking template: choose an option, explore everything that follows from it, then un-choose it.",how:"Choose adds an option to the partial solution (path.append); explore recurses to extend it; un-choose removes the option (path.pop) so the next sibling option starts from exactly the same state.",why:"One shared path can then be reused for every branch, and the walk is a depth-first tour of the decision tree that reaches every answer exactly once."},body:'Here\'s the famous backtracking recipe, written for subsets:\n\n```python\ndef subsets(nums):\n    result, path = [], []\n\n    def explore(i):\n        if i == len(nums):              # base case: every element decided\n            result.append(path[:])      # record a COPY of the path\n            return\n        path.append(nums[i])            # choose: include nums[i]\n        explore(i + 1)                  # explore everything after that choice\n        path.pop()                      # un-choose: undo the include\n        explore(i + 1)                  # explore the "skip nums[i]" branch\n\n    explore(0)\n    return result\n\nprint(subsets([1, 2, 3]))\n# [[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]\n```\n\nLine by line:\n- `result, path = [], []` makes two empty lists: `result` collects finished subsets; `path` is the **one** partial solution, built and rebuilt as we walk.\n- `def explore(i):` is an **inner function**: a function created inside another, so it can use `result`, `path` and `nums` directly. `explore(i)` means *"decide about element i and everything after it"*.\n- **Base case:** when `i` equals the length, all elements are decided: we\'re at a leaf. Record it and `return`.\n- `path.append(nums[i])` is **choose**. **`append`** adds an item to the end of a list.\n- `explore(i + 1)` is **explore**: go and decide about everything after, *with* `nums[i]` included.\n- `path.pop()` is **un-choose**. **`pop`** removes the last item of a list. Now `path` is exactly as it was before the choice.\n- The second `explore(i + 1)` explores the other option, **skipping** `nums[i]`, from that same restored state.\n- `path[:]` means *"a copy of path"*. More on why soon.\n\nRemember it as a three-beat rhythm: **choose → explore → un-choose**. 🥁',words:["inner function","append","pop"],quiz:{q:'Which line is the "un-choose" step in `subsets`?',options:["`path.append(nums[i])`","`path.pop()`","`explore(0)`"],answer:1,why:"`pop` removes the element we just added, restoring the path. `append` is the choose step, and `explore(0)` just starts the walk."}},{emoji:"🔍",title:"Worked example: tracing subsets([1, 2, 3])",explain:{what:"A step-by-step trace of the subsets template on [1, 2, 3], following the call stack and the path.",how:"At each step we note which explore calls are active, whether we chose, recorded or un-chose, and what path and result hold afterwards.",why:"It shows the two key facts: the stack never gets deeper than n + 1 (so space is O(n)), and un-choose restores the path so each sibling branch starts clean."},body:`Let's follow the call stack and \`path\` down to the first leaves and back. \`e(i)\` is short for \`explore(i)\`.

| Step | Call stack (top on right) | Action | path after | result after |
|---|---|---|---|---|
| 1 | e(0) | choose 1 | [1] | [] |
| 2 | e(0), e(1) | choose 2 | [1, 2] | [] |
| 3 | e(0), e(1), e(2) | choose 3 | [1, 2, 3] | [] |
| 4 | e(0), e(1), e(2), e(3) | leaf: record copy | [1, 2, 3] | [[1,2,3]] |
| 5 | e(0), e(1), e(2) | back; un-choose 3 | [1, 2] | same |
| 6 | e(0), e(1), e(2), e(3) | skip-3 branch reaches leaf: record | [1, 2] | [[1,2,3], [1,2]] |
| 7 | e(0), e(1) | e(2) finished; un-choose 2 | [1] | same |
| 8 | e(0), e(1), e(2) | skip-2 branch; choose 3 | [1, 3] | same |
| 9 | e(0), e(1), e(2), e(3) | leaf: record | [1, 3] | + [1, 3] |
| 10 | e(0), e(1), e(2) | un-choose 3; skip-3 leaf records [1] | [1] | + [1] |
| 11 | e(0) | un-choose 1, then the skip-1 half repeats the pattern | [] | ... |

The skip-1 half then records \`[2, 3]\`, \`[2]\`, \`[3]\` and \`[]\`, giving all 8, in exactly the order printed in the last bite.

**Two things to notice:** 👀

1. **The stack is never deeper than 4** (that's n + 1 for n = 3). So the recursion's space is **O(n)**, even though there are many calls in total (15 calls to \`explore\` for n = 3: 1 + 2 + 4 + 8).
2. **Every un-choose puts \`path\` back exactly as it was** when that level started. Look at step 7: after both branches below element 2 finish, \`path\` is back to \`[1]\`, so the skip-2 branch begins clean.

This *is* the depth-first walk of the decision tree, drawn as a table. Try tracing the skip-1 half yourself: it's the same pattern with 1 left out.`,words:[],quiz:{q:"Right after step 7, the path is [1]. Which branch is about to be explored?",options:["The branch that skips element 2","The branch that includes element 2","The branch that skips element 1"],answer:0,why:"Both 'include 2' sub-branches are finished and 2 has been un-chosen, so the next job at that level is the 'skip 2' option, starting from [1]."}},{emoji:"🧪",title:"What un-choose protects",explain:{what:"Un-choose undoes the choice you just explored, so the next option starts from the state the parent had.",how:"After explore returns, reverse every change choose made: pop what you appended, unmark what you marked. The path is then identical to before the choice.",why:"Without it, leftovers from one branch leak into the next sibling branch, producing wrong or duplicated answers, usually silently."},body:`Let's break the recipe on purpose. Delete the \`path.pop()\` line and run it on \`[1, 2, 3]\`:

\`\`\`text
[[1, 2, 3], [1, 2, 3], [1, 2, 3, 3], [1, 2, 3, 3], [1, 2, 3, 3, 2, 3], ...]
\`\`\`

A mess! 😱 What happened?

- The first leaf records \`[1, 2, 3]\` correctly.
- Then the **"skip 3"** branch runs. But nobody removed the 3, so it starts from a path that **still contains 3** and records \`[1, 2, 3]\` *again*.
- Later branches add more items on top of the leftovers: \`[1, 2, 3, 3]\`, \`[1, 2, 3, 3, 2, 3]\`...

The **state** (here, the contents of \`path\` at a given moment) from one branch has **leaked** into its **sibling**: the other branch that starts from the same point in the tree (like brothers and sisters with the same parent).

**The rule:** every branch must begin from the state its parent had. Un-choose is what guarantees that.

Think of a dressing room 👗: you try on the red jacket (choose), look in the mirror (explore), and then you **take it off** (un-choose) before trying the blue one. Skip that step and you're judging the blue jacket while still wearing the red one.

**And un-choose must undo everything choose changed.** If choose changes two things, un-choose must reverse both. Write them as matching pairs:

\`\`\`text
choose:     path.append(x)     -->   un-choose:  path.pop()
            mark x as used     -->               unmark x
\`\`\`

Forget one half of a pair and you get wrong or duplicated answers, often with no crash to warn you. 🕵️`,words:["state","sibling"],quiz:{q:'Without `path.pop()`, why does the "skip 3" branch record [1, 2, 3] again?',options:["Because Python sorts the path","Because the 3 chosen in the sibling branch was never removed","Because the base case is wrong"],answer:1,why:"The include-3 branch left its 3 in the path, so the skip-3 sibling starts with it already there. That's state leaking between siblings."}},{emoji:"📸",title:"Why record a copy: path[:]",explain:{what:"At a leaf you must store a copy of the path (path[:]), not the path list itself.",how:"path[:] builds a new list holding the same items, frozen at that moment. Storing path itself stores a link to the one list that backtracking keeps changing.",why:"Every un-choose eventually empties the shared list, so storing links gives a result full of empty lists. The copy costs O(n) per leaf, which is part of the expected total."},body:"One more sneaky trap. What if the base case recorded `path` itself instead of `path[:]`?\n\n```python\nresult.append(path)      # WRONG: stores the list itself\nresult.append(path[:])   # RIGHT: stores a snapshot copy\n```\n\nOutput with the wrong version:\n\n```text\n[[], [], [], [], [], [], [], []]\n```\n\nEight empty lists! 🤯 Why?\n\nIn Python, `result.append(path)` doesn't store *what's in* path right now. It stores **the list object itself**: a link to the one and only `path` list in memory. So all eight entries in `result` are links to the **same** list. Two names (or entries) that point at the same thing are called **aliases**, like one person with a nickname: change the person and both names see the change.\n\nBacktracking keeps changing that single list: append, pop, append, pop. By the end, every un-choose has emptied it. So all eight links point at one empty list.\n\n`path[:]` (or `list(path)`) makes a **new** list with the same items, frozen at the moment of recording, like taking a photo 📸 instead of pointing at the live scene.\n\n| Recorded | What's stored | Final result |\n|---|---|---|\n| `path` | a link to the one live list | 8 × the same list, now empty |\n| `path[:]` | a fresh copy at that moment | 8 different, correct subsets |\n\n**Cost of the copy:** copying a path of up to n items takes up to n steps, so **O(n) per leaf**. That's not wasted: it's already counted in the total cost we'll work out shortly.",words:["list object","alias"],quiz:{q:"Why does recording `path` (not `path[:]`) end with 8 empty lists?",options:["All 8 entries are links to the same list, which un-choose finally empties","Python deletes old lists automatically","The base case is never reached"],answer:0,why:"They're aliases of one live list. The base case is reached 8 times, but each time it stores the same link, and that list ends empty."}},{emoji:"🔀",title:"Permutations: a different tree",explain:{what:"A permutation is an arrangement of all the elements in some order; there are n! of them for n elements.",how:"At each level you choose which unused element goes next: n options at the first level, n − 1 at the second, down to 1. Multiply the branches: n × (n − 1) × ... × 1 = n!.",why:"It's the same backtracking idea on a different tree, and counting the branches per level tells you exactly how many answers (leaves) there are."},body:`New puzzle: list every **permutation** of \`[1, 2, 3]\`: every **arrangement** of all the elements in some order. \`[2, 1, 3]\` is one; \`[3, 2, 1]\` is another. Unlike subsets, **every** element must be used once, and **order matters**.

So the decision at each level isn't "in or out". It's ***"which unused element goes next?"***

\`\`\`text
                          []
           1 /            2 |            \\ 3
          [1]              [2]              [3]
        2/   \\3          1/   \\3          1/   \\2
     [1,2]  [1,3]     [2,1]  [2,3]     [3,1]  [3,2]
       |      |         |      |         |      |
   [1,2,3] [1,3,2]  [2,1,3] [2,3,1]  [3,1,2] [3,2,1]
\`\`\`

Count the branches at each level:

| Level | Elements still unused | Branches from each point |
|---|---|---|
| 1 | 3 | 3 |
| 2 | 2 | 2 |
| 3 | 1 | 1 |

Leaves = 3 × 2 × 1 = **6** permutations.

That "multiply down to 1" pattern has a name: **factorial**, written **n!** and said "n factorial". It means \`n × (n − 1) × ... × 2 × 1\`:

| n | n! |
|---|---|
| 1 | 1 |
| 2 | 2 × 1 = 2 |
| 3 | 3 × 2 × 1 = 6 |
| 4 | 4 × 3 × 2 × 1 = 24 |
| 5 | 120 |

Imagine arranging 5 friends in a photo line: 5 choices for the left spot, then 4, 3, 2, 1. That's 120 different photos. 📷 Factorials grow *alarmingly* fast, as you'll see.`,words:["permutation","factorial","n!"],quiz:{q:"How many permutations does `[a, b, c, d]` have?",options:["16","24","4"],answer:1,why:"4! = 4 × 3 × 2 × 1 = 24. 16 is 2^4, the number of subsets, which is a different tree."}},{emoji:"🧩",title:"Permutations in code",explain:{what:"The backtracking template applied to permutations, using a used list to track which elements are already placed.",how:"Loop over every element; skip used ones; choose (mark used, append), explore, then un-choose (pop, unmark). The base case records a copy when the path holds every element.",why:"Choose changes two pieces of state here, so un-choose must reverse both. Forgetting one silently loses most of the answers."},body:`Same three-beat recipe, new tree:

\`\`\`python
def permutations(nums):
    result, path = [], []
    used = [False] * len(nums)

    def explore():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True              # choose
            path.append(nums[i])
            explore()                   # explore
            path.pop()                  # un-choose
            used[i] = False

    explore()
    return result

print(permutations([1, 2, 3]))
# [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
\`\`\`

Line by line:
- \`used = [False] * len(nums)\` makes a list of \`False\` values, one per element: \`[False, False, False]\`. **\`False\`** is Python's word for "no". \`used[i]\` remembers whether the element at index \`i\` is already in the path.
- **Base case:** when the path holds every element, it's a finished arrangement. Record a copy.
- \`for i in range(len(nums)):\` goes through every index 0, 1, 2 in turn: these are the branches.
- \`if used[i]: continue\`: **\`continue\`** means *"skip the rest of this round of the loop and move to the next i"*. Already-used elements aren't offered again.
- **Choose:** mark it used *and* append it. Two changes.
- **Explore:** recurse to fill the next spot.
- **Un-choose:** pop it *and* unmark it, undoing both changes, in the opposite order.

**The classic bug** (a **bug** is a mistake in code that makes it behave wrongly): forgetting \`used[i] = False\`. After the first arrangement is built, all three elements stay marked used **forever**, so no other branch can choose anything. The function returns only \`[[1, 2, 3]]\`. Un-choose must undo **every** piece of state that choose changed. 🔁`,words:["False","continue","bug"],quiz:{q:"Someone's permutations code returns only `[[1, 2, 3]]`. Their un-choose is just `path.pop()`. What's missing?",options:["A second base case","Sorting the input first","`used[i] = False`, so elements become available again"],answer:2,why:"Choose marked the element used; un-choose never unmarked it. After the first leaf, everything is marked used, so no other branch can start."}},{emoji:"💥",title:"Why backtracking explodes",explain:{what:"Backtracking's cost: count the leaves of the decision tree and multiply by the work per leaf.",how:"Subsets: each element doubles the branches, so 2^n leaves, each copied in O(n): O(n × 2^n). Permutations: n × (n − 1) × ... × 1 = n! leaves, O(n × n!). Stack space is O(n).",why:"Every level multiplies the number of branches, so adding one element multiplies the work: that's exponential growth, and why inputs must stay small."},body:`How much work is all this? Count **leaves**, then the **work per leaf**.

**Subsets.** Each element **doubles** the number of branches (in or out):

| Elements decided | Points at that level |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 | 2 × 2 = 4 |
| 3 | 2 × 2 × 2 = 8 |
| n | 2 × 2 × ... × 2 (n twos) = **2^n** |

**2^n** means 2 multiplied by itself n times (\`2^3 = 8\`). At each leaf we copy a path of up to n items: O(n). So the total **time complexity** (how the running time grows) is **O(n × 2^n)**. The stack is only n deep, so space is O(n), plus the output itself.

**Permutations.** n branches, then n − 1, and so on: **n!** leaves, each copied in O(n), so **O(n × n!)** time and O(n) stack.

Growth like this, where adding *one* more element **multiplies** the work, is called **exponential**. Watch: 🤯

| n | 2^n subsets | n! permutations |
|---|---|---|
| 3 | 8 | 6 |
| 10 | 1,024 | 3,628,800 |
| 20 | 1,048,576 | about 2.4 billion billion |
| 30 | about 1.07 billion | about 2.7 × 10^32 |

(10^32 means 1 followed by 32 zeros.)

- Subsets of 20 elements: about a million lists. Fine.
- Subsets of 30: a **billion** lists, too many to hold in memory.
- Permutations of 10: already 3.6 million.
- Permutations of 20: at a billion per second, that would take about 77 years. 🐢

That's why interview inputs for these puzzles are tiny: n around 10 to 20.

**The general reason:** every level of recursion branches on every remaining option, so the number of leaves is the **product** of the branching at each level. Products grow multiplicatively, which is the definition of exponential.`,words:["2^n","time complexity","exponential"],quiz:{q:"Going from 20 to 21 elements, roughly what happens to the number of subsets?",options:["It doubles","It goes up by 1","It stays the same"],answer:0,why:"Each new element can be in or out, doubling the leaves: 2^21 = 2 × 2^20. Adding one is a tempting guess, but each element multiplies, it doesn't add."}},{emoji:"🛡️",title:"Defending the cost honestly",explain:{what:"The argument that O(n × 2^n) for subsets (and O(n × n!) for permutations) is as good as it gets when you must list every answer.",how:"Show the output itself has 2^n (or n!) answers of up to n items each, so just producing it takes that long; your approach spends O(n) per answer, matching that floor.",why:"It shows the interviewer you understand where the cost comes from, and that exponential here is forced by the question, not by a lazy approach."},body:`Exponential sounds terrible. So is backtracking a bad **algorithm** (a step-by-step recipe for solving a problem)? Not when the task is ***"list every answer"***. Here's the argument interviewers want to hear.

**Step 1: how big is the output?** The question asks for every subset, and there are 2^n of them. Just **writing them down** takes at least 2^n steps, whatever clever approach you use. You can't hand back a billion lists without doing a billion things.

**Step 2: compare.** Our approach does O(n) work per subset (mostly the copy), so O(n × 2^n). And the subsets themselves have up to n items each, so even *printing* them all costs about that much.

**Step 3: conclude.** The cost is the size of the output, so no algorithm that lists them all can do fundamentally better. It's **optimal**: the best possible, for this task.

The sentence to say, almost word for word:

> *"The output has 2^n subsets, so any algorithm that lists them all must do at least that much work. Mine does O(n) per subset for the copy, so O(n × 2^n), which is optimal for listing them."*

For permutations: *"n! leaves, O(n) to copy each, so O(n × n!), and the output itself is that big."*

**But watch out:** this defence only works when you must **list** every answer. If the question is *"how many subsets add up to 10?"* or *"what's the best one?"*, you don't need to write them all out, and there may be faster approaches (later topics). Don't hide behind "the output is huge" when nobody asked for the output. 🧐

**Analogy:** if a teacher asks you to write out every name in a phone book, nobody can do it in less time than writing the names. 📒`,words:["algorithm","optimal"],quiz:{q:"Why can't any method list all subsets of n items faster than about 2^n steps?",options:["Python is slow","There are 2^n subsets, and writing each one down takes at least a step","Recursion always costs 2^n"],answer:1,why:"The output alone has 2^n answers. Recursion isn't the reason: recursion can be cheap, like sum_list's O(n)."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Missing or unreachable base case.** Example: the base case checks `i == len(nums)` but each call adds 2 to `i`, so with an odd length `i` jumps right past it. The function never stops → `RecursionError`. *Fix:* write the base case first and check that every recursive call moves **towards** it.\n2. **Wrong identity value.** Returning `None` from a sum\'s base case crashes (you can\'t add a number to nothing); returning 1 makes every total one too big. *Fix:* ask *"what\'s the answer for an empty input?"*\n3. **Forgetting un-choose.** State leaks between sibling branches, giving wrong or duplicated answers. *Fix:* every line in choose needs a matching undo line after explore.\n4. **Appending `path` instead of `path[:]`.** All recorded answers are aliases of one list, which ends up empty. *Fix:* copy at the leaf.\n5. **Recursing on huge inputs.** A chain of 100,000 calls crashes at the default limit of about 1,000. *Fix:* check the maximum depth; switch to a loop if it can get big.\n6. **Calling the complexity "O(n)" because the code is short.** Ten lines of backtracking can be exponential. *Fix:* count the leaves of the decision tree, then multiply by the work per leaf.\n\nWhy do these happen? Recursion hides its work. The code looks tiny, but it quietly makes thousands of calls and keeps a pile of paused frames. The cure is always the same: **draw the tree, or trace a tiny example by hand.** 🖊️',words:[],quiz:{q:"A base case checks `i == len(nums)`, but each call passes `i + 2`. What happens with a list of length 3?",options:["It works fine","It returns 0 immediately","i goes 0, 2, 4, 6... and never equals 3, so it recurses until RecursionError"],answer:2,why:"i skips straight past 3, so the base case is never reached. Always check that every call moves exactly onto the stopping point, not past it."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**For a plain recursive function**, say three things out loud, in this order:
1. The base case: *"For an empty list, the sum is 0."*
2. The recursive step: *"Otherwise it's the first item plus the sum of the rest."*
3. The depth: *"This recurses n deep, so O(n) stack space. Python's limit is about 1,000, so for big inputs I'd use a loop."*

**For "list all subsets / permutations / combinations"** (a **combination** is a subset of a fixed size, like "every team of 2 from 4 people"), say:
> *"I'll use backtracking: choose, explore, un-choose. It's a depth-first walk of the decision tree."*

Then:
- Write \`# choose\`, \`# explore\`, \`# un-choose\` as comments in your code. It shows structure and helps you not forget a step.
- Explain *why* un-choose is there: *"it restores the state so the next option starts clean."*
- Explain the copy: *"I record \`path[:]\` because the path keeps changing."*

**State the cost from the tree:** *"2^n leaves, O(n) to copy each, so O(n × 2^n), and the output itself is that big, so you can't beat it."* For permutations: *"n! leaves, so O(n × n!)."*

**Follow-up questions to expect:**
- *"What's the space?"* → O(n) for the stack, plus the output.
- *"What if the input has **duplicates**?"* (repeated values, like \`[1, 2, 2]\`) → sort it and skip equal siblings: a later topic.
- *"Can you do it iteratively?"* → yes, for example by building the subsets up in a loop, but the output size is the same, so the cost is too. 💪`,words:["combination","duplicates"],quiz:{q:"An interviewer asks for the space complexity of your subsets solution. Best answer?",options:["O(2^n), because there are many calls","O(1), because there's only one path list","O(n) for the call stack and path, plus the output itself"],answer:2,why:"Memory follows the deepest chain of calls (n + 1 frames) and the path (up to n items). The output is separate and is 2^n lists. Total calls affect time, not stack space."}},{emoji:"🏁",title:"Recap: recursion and backtracking",body:`Look at what you can now do:

- 🪆 **Recursion** = a function calling itself on a smaller version of the problem. It needs a **base case** (stop) and a **recursive step** (shrink and combine).
- 🛑 **Write the base case first.** It stops the calls (no base case → \`RecursionError\`) and it returns the **identity value**: 0 for a sum, 1 for a product, \`[]\` for collecting, \`True\` for "all of them".
- 🍽️ Every unfinished call is a **frame** on the **call stack**, so the **maximum depth is the space cost**: O(n) for a chain of n calls. Python stops at about **1,000**; go iterative (or raise the limit carefully) for deeper inputs.
- 🔧 **Backtracking** = **choose, explore, un-choose**: a depth-first walk of the decision tree.
- 🧪 **Un-choose must undo everything choose changed**, or state leaks into sibling branches.
- 📸 Record **\`path[:]\`**, not \`path\`, or every answer becomes the same (empty) list.
- 💥 **Subsets:** 2^n leaves → O(n × 2^n). **Permutations:** n! leaves → O(n × n!). Every level multiplies the branches.
- 🛡️ When you must list every answer, the **output itself is that big**, so no algorithm can do better.

Next up: the **✅ Check**. You'll explain these ideas in your own words. You've got this! 🎉`,words:[],quiz:{q:"Which pairing is correct?",options:["Subsets: n! leaves. Permutations: 2^n leaves","Subsets: 2^n leaves. Permutations: n! leaves","Both have n leaves"],answer:1,why:"Each element is in or out for subsets (2 options each → 2^n), while permutations pick from n, then n − 1, ... (n!)."}}],glossary:[{term:"queue",meaning:"A line of people or things waiting their turn, where the first to arrive is served first."},{term:"recursion",meaning:"When a function solves a problem by calling itself on a smaller version of the same problem."},{term:"backtracking",meaning:"Building answers one choice at a time: try an option, explore everything that follows from it, then undo it and try the next option."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets, like sum_list([4, 1, 3])."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"return value",meaning:"The answer a function hands back to whoever called it."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"function call",meaning:"Running a function. The caller pauses until the function returns, then carries on using its answer."},{term:"list",meaning:"A collection of items kept in order, written in Python with square brackets, like [4, 1, 3]."},{term:"index",meaning:"An item's position number in a list, counting from 0. The first item is at index 0."},{term:"len",meaning:"A Python tool that tells you how many items are in a list: len([4, 1, 3]) is 3."},{term:"base case",meaning:"The smallest version of the problem, answered directly without another recursive call. It is what makes recursion stop."},{term:"recursive step",meaning:"The part of a recursive function that shrinks the problem, calls the function on the smaller piece, and combines the answer."},{term:"default value",meaning:"A value an input takes automatically if you do not give one, like i=0 in def sum_list(nums, i=0)."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"==",meaning:`Python's "is equal to?" test. One = stores a value; two == compare two values.`},{term:"error",meaning:"A message the computer gives when an instruction cannot be carried out. The program stops unless the error is handled."},{term:"RecursionError",meaning:"The error Python raises when too many calls are waiting on the call stack at once (about 1,000 by default)."},{term:"identity value",meaning:'A value that leaves the combine step unchanged: 0 for adding, 1 for multiplying, an empty list for joining lists, True for "all of them".'},{term:"None",meaning:`Python's word for "nothing" or "no answer".`},{term:"True",meaning:`Python's word for "yes, this holds". Its opposite is False.`},{term:"call stack",meaning:"Python's record of every function call that has started but not finished, piled like plates: new calls go on top and the top one finishes first."},{term:"stack frame",meaning:"One entry on the call stack, holding one call's variables and the spot to resume from."},{term:"variable",meaning:"A named box that stores a value, like i or total."},{term:"call tree",meaning:"A drawing of which function call makes which other calls."},{term:"memory",meaning:"Where a computer keeps information while it works, like a long street of numbered storage boxes."},{term:"recursion depth",meaning:"How many unfinished calls (frames) are on the call stack at the same moment."},{term:"n",meaning:'Shorthand for "how many items there are". A list of 8 things has n = 8.'},{term:"Big-O",meaning:"A way of describing how much work or memory a task needs as the input grows, written like O(1) or O(n)."},{term:"O(1)",meaning:'"Constant": the amount stays the same no matter how many items there are.'},{term:"O(n)",meaning:'"Linear": the amount grows in step with the number of items. Twice the items, twice the amount.'},{term:"space complexity",meaning:"How the memory a program needs grows as the input grows, described with Big-O."},{term:"import",meaning:"The Python word that brings in an extra toolbox of ready-made code, like import sys."},{term:"sys",meaning:"A built-in Python toolbox for talking to Python itself, for example to read or change the recursion limit."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(3) gives 0, 1, 2."},{term:"iterative",meaning:"Solved with a loop that repeats, rather than with a function calling itself."},{term:"loop",meaning:"Code that repeats the same instructions over and over, usually once for each item."},{term:"for loop",meaning:"A loop written as for x in items: that runs its indented lines once for every item, in order."},{term:"+=",meaning:'Shorthand for "add this onto what I already have": total += x means total = total + x.'},{term:"operating system",meaning:"The master program that runs a computer and shares out its memory, such as macOS on a Mac."},{term:"tree",meaning:"A branching structure, like a family tree: items connected from one top item downwards, each linking to the ones below it."},{term:"node",meaning:"One item in a tree, linked to the items directly below it."},{term:"balanced tree",meaning:"A tree where every level is filled, so it stays shallow: about 20 levels hold a million nodes."},{term:"subset",meaning:"Any selection of a collection's elements, ignoring order. [1, 3] and [] are both subsets of [1, 2, 3]."},{term:"element",meaning:"One item in a list or collection."},{term:"decision tree",meaning:"A drawing of every possible sequence of choices: each level is one decision, each branch one option, each leaf a finished answer."},{term:"branch",meaning:"One line going down in a tree drawing: one option for a decision."},{term:"leaf",meaning:"A point at the bottom of a tree with no branches below it. In a decision tree, a finished answer."},{term:"partial solution",meaning:"The answer built so far, before every decision has been made."},{term:"path",meaning:"The partial solution in backtracking: the list of choices made so far on the way down the tree."},{term:"depth-first",meaning:"Exploring a tree by going all the way down one branch before trying the next one."},{term:"inner function",meaning:"A function created inside another function, which can use the outer function's variables directly."},{term:"append",meaning:"Add an item to the end of a list: path.append(x)."},{term:"pop",meaning:"Remove the last item from a list: path.pop()."},{term:"state",meaning:"The current contents of the things a program is keeping track of, such as what is in the path right now."},{term:"sibling",meaning:"Another branch that starts from the same point in the tree, like brothers and sisters with the same parent."},{term:"list object",meaning:"The actual list stored in memory. Several names or entries can all link to the same one."},{term:"alias",meaning:"A second name or link for the very same thing in memory, so a change through one is seen through the other."},{term:"permutation",meaning:"An arrangement of all the elements in some order. [2, 1, 3] is a permutation of [1, 2, 3]."},{term:"factorial",meaning:"Multiplying a number by every whole number below it down to 1: 4 factorial is 4 × 3 × 2 × 1 = 24."},{term:"n!",meaning:'How factorial is written, said "n factorial": n × (n − 1) × ... × 2 × 1. 3! is 6.'},{term:"bug",meaning:"A mistake in code that makes a program behave wrongly."},{term:"False",meaning:`Python's word for "no, this does not hold". Its opposite is True.`},{term:"continue",meaning:"Inside a loop, skips the rest of this round and moves straight on to the next item."},{term:"2^n",meaning:"2 multiplied by itself n times. 2^3 is 8. The number of subsets of n elements."},{term:"time complexity",meaning:"How a program's running time grows as the input grows, described with Big-O."},{term:"exponential",meaning:"Growth where adding one more item multiplies the work, like 2^n. It becomes enormous very quickly."},{term:"algorithm",meaning:"A step-by-step method for solving a problem."},{term:"optimal",meaning:"The best possible: no method can do fundamentally better for this task."},{term:"combination",meaning:"A selection of a fixed number of elements where order does not matter, like every team of 2 from 4 people."},{term:"duplicates",meaning:"Repeated values in the input, like the two 2s in [1, 2, 2]."}]};export{e as default};
