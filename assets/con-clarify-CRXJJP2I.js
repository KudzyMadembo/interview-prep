const e={id:"con-clarify",unitId:"interview-conduct",order:1,title:"Clarify before you code",summary:"The most common way to fail a coding interview is to solve a problem you were not asked. Before writing code, restate the problem in your own words, ask a short list of clarifying questions about input size, ordering, duplicates, empty input and what to return on failure, and agree on one small example with the interviewer. Each answer can change which algorithm is right, and the agreed example becomes your first test.",keyPoints:["Restate the problem in your own words and wait for the interviewer to confirm; it catches misunderstandings while they cost seconds, not twenty minutes of code.","Ask about input size, whether the data is sorted, duplicates, negative or unusual values, empty input, and what to return when there is no answer.","Each answer changes the solution: sorted input allows binary search (about 30 steps for a billion items) instead of a scan (a billion steps).","Agree on what happens with duplicates and failure (-1, None or an exception) before coding, not after.","Work one small but non-trivial example by hand with the interviewer; it defines correct, becomes your test case and often reveals the pattern.","For design prompts, clarify users, regions and the one feature in scope, as in Mupiwa's 'build something like Facebook' example."],body:"",resources:[{title:"CodePath: UMPIRE interview strategy",url:"https://github.com/codepath/compsci_guides/wiki/UMPIRE-Interview-Strategy",type:"article",free:!0,note:"Understand, Match, Plan, Implement, Review, Evaluate."},{title:"Tech Interview Handbook: Coding interview cheatsheet",url:"https://www.techinterviewhandbook.org/coding-interview-cheatsheet/",type:"article",free:!0,note:"Best practices before, during and after the interview."}],video:{youtubeId:"uQdy914JRKQ",title:"How to Crack a Google Coding Interview - An Ex-Googler’s Guide",channel:"CS Dojo"},check:[{q:"Why does restating the problem in your own words before coding reduce your risk, and what signal does it send to the interviewer?",rubric:["It exposes misunderstandings while they are cheap to fix, before you have written code based on them","The interviewer's nod confirms you are solving the problem they asked","It shows a habit of checking requirements, which is how real engineering work starts","It also buys a moment to think before committing to an approach"]},{q:"List the clarifying questions you would ask for 'return the index of a target in an array' and explain how each answer could change your algorithm.",rubric:["Is the array sorted? Sorted allows binary search at O(log n) instead of a scan","Are there duplicates, and which index should be returned if so?","How large is the input and can it be empty? This affects whether O(n) is acceptable and what edge cases exist","What should be returned on failure: -1, None or an exception?"]},{q:"Explain why working through one small example by hand with the interviewer is worth the time, and what makes a good example.",rubric:["It makes the expected output concrete so both of you agree on what correct means","The same example becomes your test case when tracing the code later","A good example is small enough to trace by hand but not trivial, ideally touching one edge such as a duplicate or boundary","It often reveals the pattern or structure the solution needs"]}],bites:[{emoji:"🚕",title:"The taxi to the wrong station",body:`You jump into a taxi and say *"to the station, please"*. Before you can say **which** station, the driver pulls away, fast and sure of themselves, weaving brilliantly through traffic. 🏎️

Twenty minutes later you arrive... at the **wrong station**.

Nobody cares how well they drove. They drove brilliantly to the wrong place. 🤦

That is exactly what happens in programming job interviews when someone hears a question and starts typing straight away. Mupiwa, the engineer whose advice this app is built on, put it plainly: people "just ask the question and then they jump on to solving it", and normally they end up solving something else.

**The fix is cheap and takes about two minutes.** Before writing anything:

1. 🔁 **say the problem back** in your own words,
2. ❓ ask a **handful of questions** that remove doubt,
3. ✍️ work **one small example** by hand, together with the person interviewing you.

This is **not** stalling. Interviewers at Google, Meta and Microsoft explicitly score communication and understanding of the problem, and Microsoft's own advice to candidates says to clarify and plan before coding. **Clarifying is part of the answer.**

**By the end of this lesson you'll be able to:**
- restate a problem cleanly, and explain why that lowers your risk,
- ask the questions that matter, and say how each answer changes your plan,
- and pick a good example to agree on before you start.

Every term is explained as it appears. Let's go! 🚀`,words:[],quiz:{q:"What went wrong with the taxi driver?",options:["They drove too slowly","They solved the wrong problem: they never checked which station","They took a longer route"],answer:1,why:"The driving was excellent. The failure was skipping one quick question at the start, which is exactly the interview mistake this lesson fixes."}},{emoji:"🎤",title:"What a coding interview looks like",explain:{what:"A coding interview is a 35 to 60 minute session where an interviewer gives you a problem, usually 'write a function', and watches you solve it while you talk.",how:"You're marked against a rubric covering problem understanding, communication, the solution, and code and testing.",why:"Understanding and communication are scored directly, and they're decided early, so how you open the interview matters as much as the code."},body:`A **coding interview** is a session, usually 35 to 60 minutes, where an engineer (the **interviewer**) gives you a programming problem and watches you solve it, usually in a shared online editor (a web page where you both see the same text), **while you talk**.

The problem usually asks you to write a **function**: a named, reusable recipe that receives some data and hands back an answer. The words:

- **Input**: the data the function receives.
- **Output**: what it hands back.
- **Target**: in a search problem, the value being searched for.

For example: *"Given a list of numbers and a target, return the position of the target."* Input: a list and a target. Output: a position.

You're scored on more than whether the code works. Interview **rubrics** (the checklists interviewers mark you against) typically include:

| Scored on | What it means |
|---|---|
| problem understanding | did you work out what was actually asked? |
| communication | could the interviewer follow your thinking? |
| solution | does your approach work, and how fast is it? |
| code and testing | is it clear, and did you check it? |

The first two rows are **won or lost in the first two minutes**, before any code exists. That's what this lesson is about. ⏱️

One more thing to know: interviewers often make the problem **slightly vague on purpose**. They don't announce *"now you may ask questions"*. They watch whether you **notice** what's missing. 👀`,words:["coding interview","interviewer","function","input","output","target","rubric"],quiz:{q:"Interviewers often give a slightly vague problem. Why?",options:["By accident; they're busy","To make the problem impossible","To see whether you notice what's missing and ask"],answer:2,why:"Noticing gaps and asking about them is part of what's scored, so a deliberately vague question tests exactly that."}},{emoji:"📋",title:"Lists, indexes, sorted and duplicates",explain:{what:"A list (array) holds elements in order, each at an index from 0. Sorted means in order; a duplicate is a repeated value; an edge case is an unusual boundary input.",how:"Read `items[0]` for the first element and `len(items)` for the count. Look for edge cases like an empty list, one element, or a missing target.",why:"Whether a list is sorted, whether it has duplicates, and which edge cases exist are exactly what your clarifying questions will ask about."},body:`Our running example uses a few words you'll need throughout.

We write code in **Python**, a programming language that reads almost like English. A **list** is an ordered collection of items in square brackets. Computer people also call it an **array**. Each item is an **element**, and its position is its **index**, counting from **0**:

\`\`\`python
items = [7, 2, 9]
print(items[0])    # 7
print(items[2])    # 9
print(len(items))  # 3
\`\`\`

\`print\` shows something on screen; **\`len\`** gives how many elements there are; text after \`#\` is a **comment**, a note for humans that the computer ignores.

Two properties will matter enormously:

- **Sorted**: arranged in order, usually smallest to largest, like \`[1, 3, 5, 8]\`.
- **Duplicate**: a value that appears more than once, like the two 3s in \`[1, 3, 3, 5]\`.

And one kind of input deserves its own name. An **edge case** is an unusual input at the boundary of what the problem allows:

| Edge case | Example |
|---|---|
| empty list | \`[]\` |
| one element | \`[5]\` |
| target not present | looking for 4 in \`[1, 3, 5]\` |
| target at the very start or end | looking for 1 in \`[1, 3, 5]\` |

Edge cases are where most **bugs** (mistakes in code that make it behave wrongly) live. 🐛 A lot of clarifying is really just finding the edge cases **before** they find you.`,words:["Python","list","array","element","index","print","len","comment","sorted","duplicate","edge case","bug"],quiz:{q:"Which of these is NOT an edge case for 'find the target in a list'?",options:["An empty list","The target missing from the list","A list of five numbers with the target in the middle"],answer:2,why:"A normal-sized list with the target comfortably in the middle is the ordinary case. Empty lists and missing targets sit at the boundaries."}},{emoji:"🔁",title:"Step 1: say it back",explain:{what:"Restating means saying the problem back in your own words (input, output, an example) and waiting for the interviewer to confirm.",how:"Use the template: 'I'm given ___, I return ___; for example ___ gives ___. Is that right?' Then wait for a yes or a correction.",why:"Your brain fills gaps with silent assumptions. Saying them out loud lets the interviewer catch the wrong ones before they turn into wrong code."},body:`When you hear a problem, your brain quietly fills gaps with **assumptions** without telling you. 🧠

*"Find the target in the array"* sounds complete. But you've silently assumed:
- it contains numbers,
- it isn't empty,
- the target appears exactly once,
- you should return its **index** (not True or False, not the value).

Any of those could be wrong.

So step 1 is to **restate** (or **paraphrase**) the problem: say it back in your own words, including what goes in and what comes out, so the interviewer can confirm or correct you.

A simple template:

> *"So, just to check I have it: I'm given ___, and I need to return ___. For example, if the input is ___, the answer would be ___. Is that right?"*

Filled in:

> *"So I get a list of integers and one target integer, and I return the position where the target appears, counting from zero. For example, in [4, 7, 1] with target 7, I'd return 1. Is that right?"*

(An **integer** is a whole number like 4, 0 or −3.)

Notice what that restatement does: it names the **input**, the **output**, the **counting convention** (from zero) and gives a **tiny example**. The interviewer can confirm with one word: *"Yes."* ✅

Then — and this matters — **wait** for that confirmation before moving on. A restatement nobody confirms is just talking. 🗣️`,words:["assumption","restate","paraphrase","integer"],quiz:{q:"Which restatement is strongest?",options:['"Okay, got it, let me start."','"So I return where the target is."',`"I get a list of integers and a target; I return the target's index counting from 0, e.g. [4, 7, 1] with 7 gives 1. Right?"`],answer:2,why:"It names input, output, the counting rule and gives an example the interviewer can confirm in one word. The others leave the assumptions hidden."}},{emoji:"💡",title:"Why restating is worth it: four reasons",explain:{what:"Restating catches misunderstandings early, gets the interviewer to confirm the task, shows you check requirements, and gives you time to think.",how:"Each misunderstanding costs more the later it's found: seconds at the restatement, the whole interview at testing. A confirmed restatement means a shared task.",why:"It's the cheapest risk reduction in the interview, and it shows the habit real teams want: understanding the request before building."},body:`Restating takes ten seconds. Here's what it buys you.

**1. It exposes misunderstandings while they're cheap to fix.** 💸 If you misheard *"return the index"* as *"return True or False"*, correcting it now costs ten seconds. Discovering it after twenty minutes of code costs the interview. The earlier a misunderstanding is caught, the cheaper it is, and that's true in real engineering too.

| When the misunderstanding is caught | Cost |
|---|---|
| during the restatement | ten seconds |
| halfway through coding | rewrite, and lost time |
| when the interviewer tests your code | probably the interview |

**2. The interviewer's nod confirms you're solving *their* problem.** ✅ Once they say *"yes, exactly"*, you both share one definition of the task. If they say *"not quite"*, you just got free information.

**3. It shows a habit of checking requirements.** 🧑‍💼 Real engineering work starts by understanding what's being asked: a feature request, a **ticket** (a written task in a team's to-do system), or a bug report. An interviewer watching you restate sees someone who **won't waste a week building the wrong feature**. That's the signal you're sending.

**4. It buys you a moment to think.** 🤔 While you restate, your mind is already sorting the problem. It's a natural, professional pause instead of an awkward silence.

So restating **lowers your risk** (reasons 1 and 2) and **sends a good signal** (reason 3), and it **gives you thinking time** for free (reason 4). Not bad for ten seconds. 😎`,words:["ticket"],quiz:{q:"What signal does restating send to an interviewer?",options:["That you check requirements before building, like a good engineer on a real team","That you're unsure of yourself","That you've seen the question before"],answer:0,why:"Real work starts with understanding the request. Restating shows that habit, which predicts you won't build the wrong feature."}},{emoji:"❓",title:"Step 2: clarifying questions",explain:{what:"Clarifying questions remove ambiguity before you solve: sorted? duplicates? size and empty? value types? what to return if not found?",how:"Ask only those whose answers would change your code, and say out loud how each answer changes your plan.",why:"Each answer can change which approach is right. Saying how shows the question had a purpose, not just a checklist."},body:`A **clarifying question** removes doubt from the problem before you solve it, such as *"is the list sorted?"*.

Our running example: ***"return the index of a target value in an array."***

The questions worth asking:

| Question | Why it matters |
|---|---|
| Is the array sorted? | decides between a slow and a very fast search |
| Are there duplicates? If so, which index? | changes the code |
| How large is the input? Can it be empty? | decides how fast you need to be, and names an edge case |
| What kinds of values? Anything unusual? | negatives or decimals can change some problems |
| What do I return if the target isn't there? | you must agree on it before coding |

**The key rule:** the point isn't to recite every question every time. It's to ask the ones **whose answer would change what you write**. 🎯

That's also how you should **say** them. Don't just ask and nod; say out loud how the answer changes your plan:

> *"Sorted? Great, that means I can use binary search instead of checking every element."*

That one sentence turns a question from a ritual into evidence of thinking. 🧠

Over the next few parts we'll take the questions one at a time and see **exactly** how each answer changes the solution. To compare speeds fairly, we first need a way to measure them.`,words:["clarifying question"],quiz:{q:"Which clarifying question is LEAST useful for 'return the index of the target'?",options:["Is the array sorted?","What should I return if the target isn't there?","What colour should the output be?"],answer:2,why:"The colour of the output doesn't change your code at all. Sorting and not-found behaviour change it directly."}},{emoji:"📏",title:"Big-O: measuring how work grows",explain:{what:"Big-O labels how work grows with the number of items n. O(n) doubles when n doubles; O(log n) adds one step when n doubles.",how:"log n is how many times you can halve n to reach 1: about 30 for a billion. Count comparisons in the worst case to measure a search.",why:"It lets you say precisely how much an answer like 'yes, it's sorted' improves your solution."},body:`**Big-O** (said "big oh") is a label for *how the work grows as the input grows*. We use **n** for the number of items.

| Label | Meaning | Double the items... |
|---|---|---|
| **O(n)** | work grows in step with n | ...double the work |
| **O(log n)** | work goes up by **one step** each time n doubles | ...one more step |

**What's log?** Here, **log n** means *how many times you can halve n until you reach 1*. Start at 8: halve to 4, then 2, then 1. That's 3 halvings, so log of 8 is 3. 🔪

| n | halvings to reach 1 (log n) |
|---|---|
| 8 | 3 |
| 1,024 | 10 |
| about 1 million | 20 |
| about 1 billion | 30 |

Notice how slowly log n grows. A thousand times more items adds only 10 steps! 🐢

To measure a search, we count **comparisons**: how many times we check an element against the target. We look at the **worst case**: the unluckiest possible input, such as the target being last or missing entirely.

With that ruler in hand, let's see what the first question is worth.`,words:["Big-O","n","O(n)","O(log n)","log","comparison","worst case"],quiz:{q:"Roughly what is log n for n = 1,000,000?",options:["20","1,000","500,000"],answer:0,why:"2 to the 20th is about a million, so a million can be halved about 20 times before reaching 1."}},{emoji:"🔎",title:"Question 1: is it sorted?",explain:{what:"A linear scan checks elements one at a time (O(n)); binary search halves a sorted range each comparison (O(log n)).",how:"Ask 'is it sorted?'. If yes, check the middle, keep the half that could hold the target, and repeat: about 30 comparisons for a billion items.",why:"One answer turns a billion-step search into about thirty steps, which is why this question comes first."},body:`**This is the biggest question.** 🏆

**If the array is NOT sorted**, you have no choice but to look at elements one by one from the start: a **linear scan**. In the worst case (target last or missing) you compare with **every** element: n comparisons, **O(n)**.

**If it IS sorted**, you can use **binary search**:
1. look at the **middle** element,
2. if the target is smaller, it can only be in the **left** half, so throw away the right half (and vice versa),
3. repeat on what's left.

Each comparison **halves** the range: n, then n ÷ 2, then n ÷ 4... until one element remains. The number of halvings is log n, so binary search is **O(log n)**. It **only works on sorted data**: in an unsorted list, "smaller than the middle" tells you nothing about which half the target is in. 📖 (It's like finding a name in a phone book: you open the middle and know which half to keep, because the names are in order.)

What that means at real sizes:

| n | Linear scan, worst case | Binary search, worst case |
|---|---|---|
| 1,000 | 1,000 comparisons | about 10 |
| 1 million | 1,000,000 | about 20 |
| 1 billion | 1,000,000,000 | about 30 |

At a thousand items nobody notices. At a billion, it's **a billion steps versus thirty**, decided by **one question**. 🤯

What to say:

> *"Is the array sorted? ... Ascending? Great, then I'll use binary search, O(log n), instead of a linear scan, O(n)."*`,words:["linear scan","binary search"],quiz:{q:"Why can't you use binary search on an unsorted list?",options:["Because it would be too slow","Because knowing the target is smaller than the middle tells you nothing about which half it's in","Because unsorted lists have no middle"],answer:1,why:"Binary search throws away a half based on order. Without order, the target could be in either half, so discarding one could lose it."}},{emoji:"👯",title:"Question 2: duplicates, and which one?",explain:{what:"Duplicates raise the question of which matching index to return: the first, the last, or any.",how:"Ask whether duplicates can occur and which index is wanted. For 'first', binary search must keep searching left after finding a match.",why:"A plain binary search can land on any copy, so without asking you might be right on some inputs and wrong on others."},body:`If the array is \`[1, 3, 3, 5]\` and the target is 3, is the answer **1**, **2**, or **either**? 🤷

It matters, because the code differs:

| The interviewer wants... | What changes |
|---|---|
| any matching index | a plain binary search is fine: stop at the first match it lands on |
| the **first** occurrence | after a match, **keep searching to the left** for an earlier copy |
| the **last** occurrence | after a match, keep searching to the right |

A plain binary search might land on **either** 3, depending on where the middle falls. So if the interviewer wants the first one and you didn't ask, your answer can be **wrong on some inputs and right on others**. That's the worst kind of mistake: it can pass your test and fail theirs. 😬

For a linear scan from the left, *"first occurrence"* happens automatically: the scan stops at the first match it meets.

What to say:

> *"Can there be duplicates? ... Then which index do you want: the first, the last, or any?"*
>
> *"The first. Okay, I'll use a version of binary search that keeps going left after a match."*

That second sentence is the important one. You asked, and you **showed how the answer changes the code**. ✅`,words:[],quiz:{q:"The array is `[2, 4, 4, 4, 9]`, target 4, and the interviewer wants the first occurrence. What's the answer?",options:["1","2","3"],answer:0,why:"The 4s are at indexes 1, 2 and 3; the first is index 1. A plain binary search would land on index 2 first, the middle."}},{emoji:"📦",title:"Question 3: how big, and can it be empty?",explain:{what:"The size of the input decides which speed is acceptable; 'can it be empty?' names an edge case you must handle.",how:"Small inputs mean clarity matters most; huge ones mean O(n) may be too slow. An empty list has no middle and no first element, so check for it.",why:"Without the size you can't judge whether your approach is fast enough, and without asking about empty input your code may crash."},body:`**Size tells you how fast you need to be.** ⏱️

| Interviewer says | What it tells you |
|---|---|
| "at most 100 items" | even a slow approach finishes instantly. They probably care more about clean, clear code |
| "up to a few million" | O(n) is fine for one search; O(log n) is better if it's sorted |
| "up to a billion" | O(n) might be too slow if you search often. You need something better |

At roughly a billion simple steps per second, a single linear scan over a billion items takes about a second. Fine once, painful a million times. 🐌

So the size answer decides whether O(n) is **acceptable**, or whether you must find something faster.

**"Can it be empty?"** names an edge case you **must** handle. An empty list has **no middle element**, so code that assumes one will crash. Code that reads \`items[0]\` without checking will crash too. 💥

There's a bonus question for truly huge inputs: *"Does it fit in **memory**?"* Memory is the computer's fast working storage. If the data is too big for it, you can't hold it all at once and must work through it in pieces. You won't usually need to go that far, but it's a good follow-up to be ready for.

What to say:

> *"How large can the array be, and can it be empty?"*`,words:["memory"],quiz:{q:"The interviewer says 'at most 50 items'. What does that suggest?",options:["You must find an O(log n) approach","The input must be sorted","Speed barely matters; write clear, correct code"],answer:2,why:"With 50 items any reasonable approach finishes instantly, so the interviewer is likely judging clarity and correctness more than speed."}},{emoji:"🔢",title:"Question 4: what kinds of values?",explain:{what:"Ask what kinds of values appear: integers only, floats, strings, negatives or zeros.",how:"For searching it rarely matters, but for problems like the largest product, negatives change the answer: two big negatives multiply to a big positive.",why:"Unusual values are a common source of wrong answers, and one question rules them in or out before you code."},body:`Are the values **integers only**, or could there be:

- **floats**: numbers with a decimal point, like 2.5,
- **strings**: pieces of text, like \`"cat"\`,
- **negative numbers**, or zeros?

For a **search**, this rarely matters: comparing with the target works the same for all of them. 🙂

But for other problems it can change **everything**. Take *"find the largest product of two numbers in a list"*:

| List | Your first guess: the two biggest | Actual best |
|---|---|---|
| \`[1, 5, 3, 4]\` | 5 × 4 = 20 | 20 ✅ |
| \`[-10, -9, 1, 2]\` | 2 × 1 = 2 | −10 × −9 = **90** 😮 |

Two negatives multiply to a positive, so the two **smallest** numbers can win. If you never asked *"can there be negatives?"*, you'd write code that's wrong on the second list.

\`\`\`python
nums = [-10, -9, 1, 2]
s = sorted(nums)
print(max(s[0] * s[1], s[-1] * s[-2]))   # 90
\`\`\`

(\`sorted\` gives a sorted copy; \`s[-1]\` is the last element and \`s[-2]\` the second-to-last; \`max\` picks the larger value.)

So this question is cheap insurance: *"Integers only? Can they be negative?"* Ask it when the answer could flip your approach. 🔄`,words:["float","string","negative number"],quiz:{q:"For 'largest product of two numbers', why ask about negatives?",options:["Two negatives multiply to a positive, so the two smallest numbers might give the biggest product","Negatives can't be multiplied","Negatives make the list unsorted"],answer:0,why:"−10 × −9 = 90 beats 2 × 1 = 2. Without asking, you'd only try the two largest numbers and get it wrong."}},{emoji:"🚫",title:"Question 5: what if it's not there?",explain:{what:"Agree what happens when the target is missing: return −1 (a sentinel value), return None, or raise an exception like ValueError.",how:"Ask before coding. −1 can't be a real index, so it's a safe sentinel; Python's list.index raises ValueError instead.",why:"None of the three is universally right. Agreeing first means your code matches what the interviewer will test."},body:`What should the function return if the target **isn't in the list**? There are three common choices:

| Choice | What it is | Catch |
|---|---|---|
| return **−1** | a **sentinel value**: a special return value meaning "not found" | the caller must remember to check for −1 |
| return **None** | Python's value for "nothing" | the caller must check for it too |
| raise an **exception** | Python's way of signalling an error, such as **ValueError** | if nothing handles it, the program stops |

Why −1 as a sentinel? Because it can **never** be a real index (indexes start at 0), so it can't be confused with a real answer. 🎯

Python's own \`list.index\` takes the third route:

\`\`\`python
items = [4, 7, 1]
print(items.index(7))   # 1
try:
    items.index(5)
except ValueError:
    print("raised ValueError: 5 is not in the list")
\`\`\`

Line by line: \`items.index(7)\` finds 7 at index 1. Looking for 5 **raises** a ValueError. The \`try\` / \`except ValueError\` lines catch that exception so the program can carry on and print a message instead of stopping.

**None of these is "correct" in general.** What matters is that **you and the interviewer agree**, and that your code does **exactly** what you agreed. Agree **before** coding, not after. 🤝

What to say:

> *"If the target isn't present, should I return −1, None, or raise an error?"*`,words:["sentinel value","None","exception","ValueError"],quiz:{q:"Why is −1 a safe 'not found' value for an index search?",options:["Because −1 is the smallest integer","Because Python requires it","Because real indexes start at 0, so −1 can never be mistaken for a real position"],answer:2,why:"A sentinel must be impossible as a real answer. Indexes are 0 or more, so −1 always means 'not found'."}},{emoji:"🐍",title:"Code for the unsorted answer",explain:{what:"A linear scan function that returns the first index of the target, or −1 if it's missing.",how:"Loop over every index; if the element equals the target, return that index. If the loop ends, return −1. An empty list skips straight to −1.",why:"It's the correct answer when the list is unsorted, and it already satisfies the agreed duplicate and not-found rules."},body:`If the interviewer says *"not sorted"*, you write a linear scan. Here it is, returning −1 when the target is missing, because that's what we agreed:

\`\`\`python
def find_index_unsorted(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1

print(find_index_unsorted([4, 7, 1, 7], 7))   # 1
print(find_index_unsorted([4, 7, 1], 5))      # -1
print(find_index_unsorted([], 5))             # -1
\`\`\`

The words:
- **\`def\`** starts defining a function; **\`return\`** hands back the answer and stops the function.
- A **for loop** repeats its indented lines once for each value. The tool \`range()\` counts: \`range(len(items))\` gives 0, 1, 2... up to the last index.
- **\`if\`** runs its indented line only when its condition is true; **\`==\`** asks "are these equal?".

Line by line:
- \`for i in range(len(items)):\` walks through every index from 0 to the last.
- \`if items[i] == target:\` compares the element at that position with the target.
- \`return i\` stops **immediately** and returns the index where it matched. Because we scan from the left, this is automatically the **first** occurrence (index 1, not 3, in the first example). 👯
- \`return -1\` runs only if the loop finishes without finding the target. It's the agreed "not found" value.

**The empty case is handled for free:** on an empty list, the loop runs zero times and we reach \`return -1\` straight away. ✅

Cost: O(n) comparisons in the worst case.`,words:["def","return","for loop","range()","if","=="],quiz:{q:"What does `find_index_unsorted([3, 3, 3], 3)` return?",options:["0","2","-1"],answer:0,why:"The scan starts at index 0, finds a 3 immediately and returns 0, the first occurrence."}},{emoji:"🐍",title:"Code for the sorted, first-match answer",explain:{what:"A binary search that returns the first index of the target in a sorted list, or −1.",how:"Keep a range lo to hi; check the middle. On a match, record it and keep searching left; otherwise discard the half that can't hold the target. Stop when the range is empty.",why:"It shows how three answers (sorted, duplicates wanted first, −1 if missing) each shape specific lines of code."},body:'If it\'s sorted and may have duplicates, and the interviewer wants the **first** match:\n\n```python\ndef find_first_index_sorted(items, target):\n    lo, hi = 0, len(items) - 1\n    answer = -1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if items[mid] == target:\n            answer = mid\n            hi = mid - 1\n        elif items[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return answer\n\nprint(find_first_index_sorted([1, 3, 3, 5, 8, 9], 3))   # 1\nprint(find_first_index_sorted([1, 3, 3, 5, 8, 9], 4))   # -1\nprint(find_first_index_sorted([], 3))                    # -1\n```\n\nNew words: a **variable** is a named box holding a value (`lo`, `hi`, `answer`). A **while loop** repeats **as long as** its condition is true. **`elif`** means "otherwise, if"; **`else`** means "in all other cases". **`//`** divides and drops any remainder, so `5 // 2` is 2.\n\nLine by line:\n- `lo, hi = 0, len(items) - 1`: the search range is the whole list. `lo` is the leftmost index still possible, `hi` the rightmost. For an empty list `hi` is −1, so the loop never runs and we return −1. ✅\n- `answer = -1`: the best match so far; starts as "not found".\n- `while lo <= hi:` keep going while the range still holds at least one index.\n- `mid = (lo + hi) // 2` picks the middle index.\n- **Match:** record it in `answer`, but **don\'t stop**. There might be an earlier copy, so `hi = mid - 1` keeps searching the left half. 👈 **This line exists only because you asked about duplicates.**\n- **Middle too small:** the target must be to the right, so `lo = mid + 1` discards the left half.\n- **Middle too big:** `hi = mid - 1` discards the right half.\n- `return answer`: the leftmost match, or −1.\n\nEvery line maps to an answer you got from a clarifying question. 🧩',words:["variable","while loop","elif","else","//"],quiz:{q:"In `find_first_index_sorted`, what would happen if you replaced `hi = mid - 1` (after a match) with `return mid`?",options:["It would still always return the first occurrence","It would return whichever copy it landed on first, which may not be the first occurrence","It would crash"],answer:1,why:"On [1, 3, 3, 5, 8, 9] it would land on index 2 and stop, returning 2 instead of 1. Continuing left is what finds the first copy."}},{emoji:"✍️",title:"Step 3: work one example together",explain:{what:"Work one small, non-trivial example by hand with the interviewer before coding.",how:"Pick five to seven items touching an edge (a duplicate, a boundary, a missing target), agree the answer, and reuse it to trace your finished code.",why:"It defines correct for both of you, gives you a ready-made test, and often reveals the approach the problem needs."},body:`After your questions, propose a small example and **work it out by hand with the interviewer** before coding. It feels slow, but it pays for itself four ways.

**1. It makes the expected output concrete.** 🎯 *"Return the first index of the target"* is abstract. *"For \`[1, 3, 3, 5, 8]\` and target 3, return 1"* is concrete. Now you **both agree on what correct means**.

**2. It becomes your test case later.** 🧪 A **test case** is an input with a known correct answer, used to check code. When you finish coding, you **trace** your code on this exact input (follow it line by line by hand, tracking each value) and check you get the agreed answer. No need to invent a test under pressure.

**3. A good example is small but not trivial.** ⚖️

| Example | Verdict | Why |
|---|---|---|
| \`[1, 2, 3]\`, target 2 | ❌ too easy | tests nothing interesting |
| \`[5]\`, target 5 | ❌ too easy | any reasonable code returns 0 |
| 200 random numbers | ❌ too big | impossible to trace by hand |
| \`[1, 3, 3, 5, 8]\`, target 3 | ✅ | small, and tests the duplicate rule |

Aim for **five to seven** items, touching **at least one edge**: a duplicate, a target at the boundary, or a missing target. Add *"and target 4 would give −1"* to cover not-found as well.

**4. It often reveals the pattern the solution needs.** 🔍 Working by hand, you notice what your head is actually doing. Maybe you're skipping half the list each time: that's binary search. Or you keep remembering values you've seen: that suggests a **hash map** (a lookup table that finds any stored value almost instantly).`,words:["test case","trace","hash map"],quiz:{q:"Why is `[5]` with target 5 a weak agreed example?",options:["Nearly any code returns 0 for it, so it tests nothing: no duplicates, no missing target, no halving","It's too long to trace","Because 5 is odd"],answer:0,why:"A good example exercises the tricky rules. Something like [2, 4, 4, 6, 9] with target 4 (answer 1) tests the first-occurrence rule."}},{emoji:"🎬",title:"Worked example: the opening, live",explain:{what:"A model opening: restate, ask five purposeful questions, agree an example, then note the agreements in a comment.",how:"Each question either changes the approach (sorted means binary search; duplicates mean keep going left) or names an edge case (empty, not found).",why:"Seeing the whole sequence shows how fast it is (under two minutes) and how each answer feeds directly into the code."},body:`Here's a candidate handling the first two minutes well. Commentary in italics.

> **Interviewer:** Given an array of integers and a target, return the index of the target.
>
> **Candidate:** Okay. So I get a list of integers and one integer target, and I return the position where the target appears, counting from zero. For example, in [4, 7, 1] with target 7, I'd return 1. Is that right?

*The restatement names input, output, the counting rule and a tiny example. Confirmable in one word.*

> **Interviewer:** Yes.
>
> **Candidate:** A few questions before I start. Is the array sorted?
>
> **Interviewer:** Yes, ascending.
>
> **Candidate:** Great, that means I can use binary search rather than scanning every element: O(log n) instead of O(n). Can there be duplicates?

*Saying how the answer changes the plan shows the question wasn't a ritual.*

> **Interviewer:** There can.
>
> **Candidate:** Then which index do you want if the target appears more than once: first, last, or any?
>
> **Interviewer:** The first.
>
> **Candidate:** Okay, I'll use a version of binary search that keeps going left after a match. How large can the array be, and can it be empty?
>
> **Interviewer:** Up to a few million. Yes, it can be empty.
>
> **Candidate:** And if the target isn't present: −1, None, or raise an error?
>
> **Interviewer:** −1 is fine.

*Five questions in about forty-five seconds, each one changing the plan or naming an edge case.*

> **Candidate:** Let me check an example. Say [1, 3, 3, 5, 8, 9] with target 3. The 3s are at indexes 1 and 2, so I return 1. If the target were 4, I'd return −1. Does that match what you expect?
>
> **Interviewer:** Yes.

*Six items: small enough to trace, and it covers duplicates and not-found. It's now the test case.* 🏆

A great habit at this point: type the agreements as a comment at the top of the shared editor, so you can't forget them under pressure:

\`\`\`python
# sorted ascending, may have duplicates, return first index, -1 if missing
\`\`\``,words:[],quiz:{q:"Why does the candidate pick [1, 3, 3, 5, 8, 9] with target 3, and mention target 4?",options:["To show off","It's small enough to trace, tests the first-of-duplicates rule, and target 4 covers not-found","Because the interviewer said to"],answer:1,why:"One small example plus a one-line variant covers both tricky agreements, and becomes the test case after coding."}},{emoji:"🔍",title:"Trace: checking the code on the agreed example",explain:{what:"Tracing the binary search on the agreed example [1, 3, 3, 5, 8, 9]: target 3 gives 1, target 4 gives −1.",how:"Track lo, hi, mid and answer each step. For target 3, the first match is at index 2, then continuing left finds index 1. For 4, lo and hi cross with no match.",why:"It proves the code matches the agreement, and shows that without the duplicates question you'd have returned 2 and been marked wrong."},body:`After coding \`find_first_index_sorted\`, the candidate traces it on the agreed example: \`items = [1, 3, 3, 5, 8, 9]\`, \`target = 3\`.

\`\`\`text
index:  0  1  2  3  4  5
items: [1, 3, 3, 5, 8, 9]
\`\`\`

| Step | lo | hi | mid | items[mid] | Decision | answer |
|---|---|---|---|---|---|---|
| start | 0 | 5 | – | – | – | −1 |
| 1 | 0 | 5 | 2 | 3 | equal: record 2, search left, hi = 1 | 2 |
| 2 | 0 | 1 | 0 | 1 | 1 < 3: go right, lo = 1 | 2 |
| 3 | 1 | 1 | 1 | 3 | equal: record 1, search left, hi = 0 | 1 |
| end | 1 | 0 | – | – | lo > hi: stop | **1** |

Returns **1**, matching the agreed answer. ✅

Look at step 1: it **found a 3 at index 2** first, because index 2 is the middle. A candidate who never asked about duplicates would likely have stopped there and returned **2**, and been marked **wrong**. The clarifying question is what saved them. 🦸

Now trace target **4**:

| Step | lo | hi | mid | items[mid] | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 5 | 2 | 3 | 3 < 4: lo = 3 |
| 2 | 3 | 5 | 4 | 8 | 8 > 4: hi = 3 |
| 3 | 3 | 3 | 3 | 5 | 5 > 4: hi = 2 |
| end | 3 | 2 | – | – | lo > hi: stop, answer still −1 |

\`lo\` and \`hi\` cross without a match, so \`answer\` stays **−1**, exactly as agreed. ✅

Three comparisons each time for six items. The example from minute two has become the proof in minute twenty. 🧪`,words:[],quiz:{q:"In the trace for target 3, why didn't the search stop at step 1 when it found a 3?",options:["Because index 2 is out of range","Because 3 isn't the target","Because the 3 at index 2 might not be the first copy, so it kept searching left"],answer:2,why:"The agreement was 'first occurrence'. After a match the code records it and keeps looking left, which finds index 1 at step 3."}},{emoji:"🌍",title:"Clarifying big, vague design questions",explain:{what:"For a system design prompt, clarify how many users, which regions, and which single feature is in scope.",how:"Ask about users (one server or many), regions (where servers live, how quickly pages appear far away), and pick one feature to design.",why:"Big prompts are deliberately impossible as stated. Narrowing the scope turns them into something you can design well in the time."},body:`The same habit works for much bigger questions. A **system design prompt** is an interview question about building a **whole system** rather than one function, such as *"design a photo-sharing website"*.

Mupiwa's example: someone asks you to *"create a website that operates like Facebook"*. 😳 You cannot build that from one sentence. The questions he suggested:

| Question | Why it matters |
|---|---|
| 👥 **How many users are we expecting?** | A thousand users fit on one **server** (a computer that runs a website and answers requests from users' browsers). A billion users need many servers in many places. |
| 🗺️ **Which regions?** Worldwide, or one country first? | Decides where servers live, and how quickly pages appear for distant users. |
| 🎯 **Which feature?** | Facebook is thousands of features. Maybe the interviewer only wants *"upload a picture and show it to friends"*. |

The third question is the most powerful. **Picking one feature turns an impossible question into a manageable one.** 🪄

Compare the two openings:

| ❌ Weak | ✅ Strong |
|---|---|
| *"OK, so we need a database, and a news feed, and messaging, and..."* | *"How many users, in which regions? And which feature should we focus on: uploading photos, the feed, messaging?"* |

The habit is identical to the coding version: **restate, ask the questions whose answers change the design, and agree a concrete scope** before building anything. (A **database**, by the way, is a system that stores data and answers questions about it.)`,words:["system design prompt","server","region","database"],quiz:{q:"For 'build something like Facebook', which question shrinks the problem the most?",options:["What programming language should I use?","Which feature should we focus on?","Should the logo be blue?"],answer:1,why:"Facebook is thousands of features. Agreeing on one, like photo uploads, turns an impossible task into a manageable one."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Starting to code within seconds.** 🏃 It happens because silence feels bad and typing feels like progress. *Fix:* make the restatement a fixed ritual. You **always** restate first, however simple the problem looks.
2. **Asking questions but ignoring the answers.** Some candidates recite a list of questions, then write the same linear scan regardless. *Fix:* say how each answer affects your plan: *"sorted, so binary search"*.
3. **Asking too many questions.** Twenty questions on a simple problem looks like stalling. 🐢 *Fix:* ask the ones whose answers would change your code.
4. **Choosing a trivial example.** \`[1, 2, 3]\` with target 2 can't reveal a bug. *Fix:* pick one with a duplicate, a boundary or a missing target.
5. **Not writing the agreements down.** Under pressure you **will** forget. *Fix:* type a one-line comment at the top of the editor.
6. **Agreeing on the not-found value, then returning something else.** Saying "−1" and then writing code that returns None is a fail on the agreement. *Fix:* check your return lines against your comment.
7. **Forgetting to wait for confirmation.** A restatement followed straight away by typing is just a monologue. *Fix:* end with *"Is that right?"* and pause.

A quick checklist to keep in your head:

| ✅ | Before coding |
|---|---|
| 1 | restated, and confirmed |
| 2 | sorted? duplicates? size and empty? values? not found? |
| 3 | said how each answer changes the plan |
| 4 | agreed a small, non-trivial example |
| 5 | wrote the agreements as a comment |`,words:[],quiz:{q:"A candidate asks 'Is it sorted?', hears 'yes', then writes a linear scan anyway. Which trap is this?",options:["Asking too many questions","Choosing a trivial example","Asking questions but ignoring the answers"],answer:2,why:"The answer 'sorted' should have changed the plan to binary search. Asking without acting on it wastes the question."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Clarifying is graded **directly**: rubrics at Google, Meta and Microsoft include communication and problem understanding. Interviewers have also started **changing the wording** of well-known questions and **adding constraints**, to catch memorised answers. So careful listening is worth more than ever. 👂

**A script for the first two minutes:**

> *"Let me restate it to make sure I understand..."* (your restatement) *"...is that right?"*
>
> *"A few quick questions..."* (your list, saying how each answer changes the plan)
>
> *"Let me check an example with you..."* (your example)
>
> *"Okay, I'll describe the approach and its speed before I code."*

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| "What if I said it's **not** sorted?" | Switch to a linear scan. Or, if we'll search the same list many times, sort it once and then use binary search for each search. |
| "What if it's too big to fit in memory?" | We can't hold it all at once, so we'd work through it in pieces. |
| "Why did you ask about duplicates?" | Because it changes which index binary search returns: without the rule, it might return any copy. |
| "Why did you restate it?" | To catch misunderstandings while they're cheap, and confirm I'm solving your problem. |

Notice that every strong answer **links a question to a consequence**. That's the whole skill: not *"I ask questions"*, but *"I ask the questions whose answers change what I build"*. 💪`,words:[],quiz:{q:"The interviewer asks, 'Why did you ask about duplicates?' Strongest answer?",options:[`"It's on my checklist."`,'"Because with duplicates, binary search could return any copy, so I needed to know whether you wanted the first, last or any."','"To use up time."'],answer:1,why:"It links the question to its consequence for the code, which is exactly the reasoning interviewers are grading."}},{emoji:"🏁",title:"Recap: clarify before you code",body:`Here's what you can now do:

- 🚕 **Don't drive to the wrong station.** Skilled code that solves the wrong problem scores nothing.
- 🔁 **Restate** the problem (input, output, an example) and **wait for a yes**. It catches misunderstandings while they're cheap, confirms you're solving *their* problem, shows you check requirements, and buys thinking time.
- ❓ **Ask the questions whose answers change your code:**
  - **sorted?** Sorted allows binary search: about **30** comparisons for a billion items instead of a billion, **O(log n)** versus **O(n)**,
  - **duplicates?** Which index: first, last or any?
  - **how big, and can it be empty?** Decides whether O(n) is acceptable, and names edge cases,
  - **what values?** Negatives can flip answers,
  - **not found?** −1, None, or an exception: agree **before** coding.
- 🗣️ **Say how each answer changes your plan.**
- ✍️ **Work one small, non-trivial example** together: it defines correct, becomes your test case, and often reveals the pattern.
- 📝 Write the agreements as a comment.
- 🌍 For design prompts: **users, regions, one feature**.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which list of clarifying questions best fits 'return the index of a target in an array'?",options:["Sorted? Duplicates, and which index? How big, can it be empty? What to return if missing?","What language? What editor? How long do I have?","Is it a hard question? Have others solved it?"],answer:0,why:"Each of those answers changes the code: binary search or scan, which copy, speed and edge cases, and the not-found value."}}],glossary:[{term:"coding interview",meaning:"A 35 to 60 minute session where an engineer gives you a programming problem and watches you solve it while you talk."},{term:"interviewer",meaning:"The engineer who sets the problem, answers your questions and scores you."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"input",meaning:"The data a function receives."},{term:"output",meaning:"What a function hands back."},{term:"target",meaning:"In a search problem, the value being searched for."},{term:"rubric",meaning:"The checklist an interviewer marks you against, such as communication and problem understanding."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"An ordered collection of items in square brackets, like [7, 2, 9]."},{term:"array",meaning:"Another name for an ordered row of items, like a Python list."},{term:"element",meaning:"One item in a list."},{term:"index",meaning:"An element's position number in a list, counting from 0."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"len",meaning:"A Python tool that gives how many elements a list has."},{term:"comment",meaning:"A note for humans in code, starting with #, which the computer ignores."},{term:"sorted",meaning:"Arranged in order, usually smallest to largest. sorted() also returns a sorted copy of a list."},{term:"duplicate",meaning:"A value that appears more than once in a list."},{term:"edge case",meaning:"An unusual input at the boundary of what's allowed, like an empty list or a missing target."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"assumption",meaning:"Something you take to be true without checking it."},{term:"restate",meaning:"Say the problem back in your own words, including input and output, so it can be confirmed."},{term:"paraphrase",meaning:"Another word for restating something in your own words."},{term:"integer",meaning:"A whole number with no decimal part, such as 4, 0 or -3."},{term:"ticket",meaning:"A written task in a team's to-do system, such as a feature request or bug report."},{term:"clarifying question",meaning:"A question that removes doubt from a problem before you solve it, like 'is the list sorted?'."},{term:"Big-O",meaning:"A label for how the work grows as the input grows, written like O(n)."},{term:"n",meaning:"The number of items in the input."},{term:"O(n)",meaning:"Work that grows in step with the number of items: double the items, double the work."},{term:"O(log n)",meaning:"Work that goes up by one step each time the number of items doubles."},{term:"log",meaning:"Here, how many times you can halve a number until you reach 1. log of 8 is 3."},{term:"comparison",meaning:"One check of an element against the target."},{term:"worst case",meaning:"The cost on the unluckiest possible input, such as the target being last or missing."},{term:"linear scan",meaning:"Checking items one at a time from the start until you find the target. O(n)."},{term:"binary search",meaning:"Searching a sorted list by checking the middle and throwing away the half that can't hold the target. O(log n)."},{term:"memory",meaning:"The computer's fast working storage, where a program keeps its data while it runs."},{term:"float",meaning:"A number with a decimal point, like 2.5."},{term:"string",meaning:'A piece of text in code, written in quotes like "cat".'},{term:"negative number",meaning:"A number below zero, like -10."},{term:"sentinel value",meaning:"A special return value, such as -1, that means 'not found' and can never be a real answer."},{term:"None",meaning:"Python's value meaning 'nothing'."},{term:"exception",meaning:"Python's way of signalling an error. If nothing handles it, the program stops."},{term:"ValueError",meaning:"A kind of Python exception raised when a value is wrong, for example when list.index can't find an item."},{term:"def",meaning:"The Python word that starts defining a function."},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"for loop",meaning:"A loop that runs its indented lines once for each value, like for i in range(3):"},{term:"range()",meaning:"A Python tool that counts: range(len(items)) gives 0, 1, 2 up to the last index."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"==",meaning:"Python's 'are these equal?' check."},{term:"variable",meaning:"A named box in code that holds a value, like lo or answer."},{term:"while loop",meaning:"A loop that keeps repeating its indented lines as long as a condition is true."},{term:"elif",meaning:"Python's 'otherwise, if': checked only when the earlier if was false."},{term:"else",meaning:"Python's 'in all other cases' part, after if and elif."},{term:"//",meaning:"Python's whole-number division, which drops any remainder: 5 // 2 is 2."},{term:"test case",meaning:"An input with a known correct answer, used to check that code works."},{term:"trace",meaning:"Follow code line by line by hand, tracking each value, to check what it does."},{term:"hash map",meaning:"A lookup table that finds any stored value almost instantly. Python has one built in."},{term:"system design prompt",meaning:"An interview question about building a whole system, like a photo-sharing website, rather than one function."},{term:"server",meaning:"A computer that runs a website and answers requests from users' browsers."},{term:"region",meaning:"A part of the world, like Europe or one country, where users or servers are located."},{term:"database",meaning:"A system that stores data and answers questions about it."}]};export{e as default};
