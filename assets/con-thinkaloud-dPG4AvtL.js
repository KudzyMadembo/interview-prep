const e={id:"con-thinkaloud",unitId:"interview-conduct",order:2,title:"Think aloud and name trade-offs",summary:"In a coding interview your reasoning is what gets graded, because most problems have several valid solutions. State a simple brute-force solution and its cost first, then improve it, and say out loud why you pick one approach over another. When you are stuck, keep narrating what you are considering, because silence gives the interviewer nothing to score and hides the moment where a hint would help.",keyPoints:["Mupiwa: there is no single right answer in computer science, so the interviewer grades how you reason, not only the final code.","State the brute force and its complexity first: it puts a working answer on the table and gives you a baseline to beat.","Name trade-offs in one breath: 'a hash set is O(n) time and O(n) extra space; sorting is O(n log n) time and about O(1) extra space'.","Tie the choice to the constraints you clarified (input size, memory limits), then say which you pick and why in one sentence.","Silence longer than about 30 seconds reads as no progress; narrate the option you are weighing instead.","Saying where you are stuck invites a hint; hints are a normal part of the interview, so take them and say thank you."],body:"",resources:[{title:"Tech Interview Handbook: Coding interview techniques",url:"https://www.techinterviewhandbook.org/coding-interview-techniques/",type:"article",free:!0},{title:"Design Gurus: Mastering the UMPIRE strategy",url:"https://www.designgurus.io/blog/mastering-the-umpire-interview-strategy-in-coding-a-step-by-step-guide",type:"article",free:!0}],video:{youtubeId:"VspnuqbUFak",title:"Thinking Out Loud: How Explaining Your Thought Process Can Boost Your Coding Interview Performance",channel:"Booly from AlgoCademy"},check:[{q:"Why should you state the brute-force solution and its complexity before jumping to the optimised one?",rubric:["It guarantees you have a working answer on the table even if the optimisation stalls","It gives you a baseline to improve and a complexity to compare against","It shows the interviewer your reasoning path rather than a memorised answer","Interviewers grade reasoning, and there is often no single right answer"]},{q:"You are stuck and have been silent for a while. Explain why silence is costly and give an example of what you would say instead.",rubric:["The interviewer cannot grade what they cannot hear, so silence reads as no progress","Narrate the options you are weighing, for example 'I am considering whether sorting first would help'","Naming the stuck point invites a hint, which is a normal part of the interview","Thirty seconds of silence is roughly the limit before it becomes a problem"]},{q:"Walk through how you would present a choice between a hash map solution and a sort-based solution aloud, including how you decide.",rubric:["Name both options with their costs: hash map O(n) time with O(n) space; sorting O(n log n) time with O(1) extra space","Tie the decision to the constraints given, such as input size or memory limits","Say which one you pick and why in one sentence","If the interviewer hints toward one, take the hint graciously"]}],bites:[{emoji:"📝",title:"Show your working",body:`Picture two students sitting a maths exam. 🧮 Both get the right final answer.

- Student 1 wrote **only the answer**.
- Student 2 **showed every step**.

Now imagine both made a tiny slip and got the answer **wrong**. Student 2 still earns most of the marks, because the examiner can see the approach was sound and the slip was small. Student 1 gets **zero**. 😬

Programming job interviews work like Student 2's exam, except the "working" is **spoken out loud**. 🗣️

Mupiwa, the engineer whose advice this app is built on, explained why: "there's no one solution in computer science". Unlike arithmetic, where 7 × 3 is always 21, the same problem can usually be solved several different ways, each with different costs. The interviewer may even have a **different** solution in mind from yours. So what they grade is whether you can explain why your choice is reasonable: in his words, "why you're picking A over B".

**By the end of this lesson you'll be able to:**
- explain why you should say the slow, obvious solution **first**,
- present a choice between two approaches the way an experienced engineer would: costs, constraints, decision,
- and keep talking usefully when you're stuck, instead of freezing. 🧊

Every term is explained as it appears. Let's go! 🚀`,words:[],quiz:{q:"Why does Student 2 earn marks even with a wrong final answer?",options:["The examiner felt sorry for them","The examiner could see the approach was sound and the slip was small","Long answers always score higher"],answer:1,why:"Visible working lets the examiner credit good reasoning. Interviews work the same way, with your spoken reasoning as the working."}},{emoji:"🎤",title:"What's actually being graded",explain:{what:"Interviewers score communication and problem solving as well as code, using a rubric. Thinking aloud means saying your reasoning as you work.",how:"Narrate what you're considering, why, and what it costs, rather than describing your typing.",why:"Problems usually have several valid solutions, so the interviewer grades your reasoning. Silence leaves those rubric rows empty even if your code is perfect."},body:`A **coding interview** is a session, usually 35 to 60 minutes, where an engineer (the **interviewer**) gives you a programming problem and watches you solve it, in a shared online editor, **while you talk**.

The interviewer marks you against a **rubric**: a list of things they score. At Google, Meta and Microsoft, rubrics all include communication and problem solving as scored items, alongside the code itself:

| Rubric item | What they're looking for |
|---|---|
| communication | can I follow your thinking? |
| problem solving | do you reason from simple to better, and justify choices? |
| code | is it correct and clear? |
| testing | did you check it? |

Here's the uncomfortable truth: if you sit in silence for twenty minutes and then produce perfect code, the interviewer's notes for the first two rows are **nearly empty**. 📄 They can't tell whether you reasoned your way there or remembered it from a practice website.

So this lesson's core habit is to **think aloud**: say what you're thinking while you solve the problem, so the interviewer can follow your reasoning.

Thinking aloud is **not** narrating your typing (*"now I type a for"*). It's narrating your **reasons**: *what* you're considering, *why*, and *what it costs*. 🧠

Meta's own interview guidance tells candidates to think out loud and get a working solution before improving it. Microsoft interview guides list diving into code without discussing trade-offs (what each choice costs) as a common reason strong coders are rejected. 😮`,words:["coding interview","interviewer","rubric","think aloud"],quiz:{q:"Which is real 'thinking aloud'?",options:[`"Now I'm typing the word for."`,"Humming while you type",`"I'll check each value against a set, because that makes each check one step instead of a loop."`],answer:2,why:"Thinking aloud explains reasons and costs. Describing keystrokes adds nothing the interviewer can't already see."}},{emoji:"📋",title:"The running problem: any duplicates?",explain:{what:"The running problem: return True if any value in a list appears more than once, otherwise False.",how:"Check examples: [3, 1, 4, 1, 5] gives True, [1, 2, 3] gives False, and an empty list gives False.",why:"It has three correct solutions with different costs, which makes it perfect for practising how to compare and choose out loud."},body:`We'll use one classic problem throughout:

> ***Given a list of numbers, return True if any value appears twice.***

The words:

- **Python** is the programming language we use; it reads almost like English.
- A **list** holds items in order, in square brackets: \`[3, 1, 4, 1, 5]\`. Each item is an **element**; its position is its **index**, counting from 0.
- A **duplicate** is a value that appears more than once, like the two 1s above.
- **True** and **False** are Python's yes and no.
- A **function** is a named, reusable recipe: it takes inputs and **returns** (hands back) an answer.

So the function should give:

| Input | Output | Why |
|---|---|---|
| \`[3, 1, 4, 1, 5]\` | True | 1 appears twice |
| \`[1, 2, 3]\` | False | all different |
| \`[]\` (empty) | False | nothing to repeat |

We'll solve it **three different ways**, each perfectly correct, each with a different cost. That's the point: there's **no single right answer**, so what matters is choosing well and saying why. 🎯

We'll call them:
- **Option A**: compare every pair 🐢
- **Option B**: remember what you've seen 🧺
- **Option C**: sort first, so duplicates become neighbours 🔀

First we need a way to talk about cost.`,words:["Python","list","element","index","duplicate","True","False","function","return"],quiz:{q:"What should the function return for `[7, 7]`?",options:["False","7","True"],answer:2,why:"7 appears twice, so there's a duplicate. The function answers yes or no, not which value repeats."}},{emoji:"📏",title:"Two costs: time and memory",explain:{what:"Time complexity is how the step count grows with n; space complexity is how much extra memory grows. Both are written in Big-O.",how:"Label each: O(1) fixed, O(n) in step, O(n log n) slightly more than n, O(n²) n times n. log n is how many halvings take n to 1.",why:"The fastest option often uses the most memory, so stating both costs is what lets you compare options honestly."},body:`Every approach has **two** costs, and you should always give both:

- **Time complexity**: how the number of basic steps grows as the input grows.
- **Space complexity**: how much **extra memory** (the computer's fast working storage) it needs as the input grows, beyond the input itself.

We write both with **Big-O** (said "big oh"), a shorthand for how work grows. **n** is the number of items.

| Label | Meaning | n = 1,000 | n = 1 million |
|---|---|---|---|
| **O(1)** | a fixed amount, whatever n is | 1 | 1 |
| **O(n)** | grows in step with n | 1,000 | 1 million |
| **O(n log n)** | a little more than n | about 10,000 | about 20 million |
| **O(n²)** | grows like n × n: double n, **four times** the work | 1 million | 1 trillion |

**What's log n?** It's how many times you can halve n before reaching 1. For a thousand it's about 10, for a million about 20, for a billion about 30. So O(n log n) is "n, times a small number". 🤏

Why both costs? Because the fastest approach often uses the **most memory**, and memory can run out. An answer that gives only time is half an answer. ✋

> ✅ *"This is O(n) time and O(n) extra space."*
>
> ❌ *"This is O(n)."* (O(n) what?)`,words:["time complexity","space complexity","memory","Big-O","n","O(1)","O(n)","O(n log n)","O(n²)","log n"],quiz:{q:"An approach is O(n²). The input doubles from 1,000 to 2,000 items. What happens to the work?",options:["It roughly quadruples","It doubles","It stays the same"],answer:0,why:"n × n goes from 1,000 × 1,000 = 1 million to 2,000 × 2,000 = 4 million: four times the work."}},{emoji:"🔨",title:"Start with brute force, out loud",explain:{what:"Brute force is the direct, try-everything solution. State it and its cost in one or two sentences before improving it.",how:"Say 'the brute force is ___, which is O(___); let me see if I can do better', then optimise. Only code it if asked or stuck.",why:"It secures a working fallback, sets a baseline to beat, shows your reasoning rather than memory, and gives the interviewer reasoning to grade."},body:`**Brute force** is the most direct solution: usually trying every possibility. It's often slow, but easy to get right.

Many candidates think saying a slow solution makes them look weak. 😰 **The opposite is true.** Saying:

> *"The brute force would be to compare every pair, which is O(n²). Let me see if I can do better."*

does **four** useful things:

**1. It guarantees a working answer is on the table.** 🛟 If your clever idea stalls, you can still code the brute force and get credit for a correct solution. A correct slow answer beats an incomplete fast one.

**2. It gives you a baseline to improve on.** 📐 A **baseline** is a starting point to compare against. "Better" only means something relative to something. Once you've said O(n²), you can say *"the set version is O(n), a big improvement"*.

**3. It shows your reasoning path, not a memorised answer.** 🧭 If you jump straight to the perfect solution, the interviewer can't tell whether you reasoned your way there or recognised the problem from a practice website. Interviewers have become more alert to memorised answers, and many now change the wording or add limits to test real understanding.

**4. It matches what's graded.** 🎯 Because there's often no single right answer, the interviewer scores **reasoning**. A visible path from simple to better is reasoning they can write down.

**But keep it short.** Say the brute force in one or two sentences. **Don't code it** unless the interviewer asks, or you can't find anything better. Then **optimise**: improve it so it uses less time or memory.`,words:["brute force","baseline","optimise"],quiz:{q:"Why does stating the brute force first help if your better idea later stalls?",options:["It doesn't; it wastes time","The interviewer will write the better one for you","You still have a correct solution you can code, so you get credit for a working answer"],answer:2,why:"A correct slow answer beats an incomplete fast one. The brute force is your safety net."}},{emoji:"🐢",title:"Option A: compare every pair",explain:{what:"Option A compares every pair of items: O(n²) time, O(1) extra space.",how:"An outer loop picks i, an inner loop picks every later j, and it returns True on any match. That's n × (n − 1) ÷ 2 comparisons.",why:"It's the brute force: simple and memory-free, and its cost is the baseline the other options must beat."},body:`For each item, compare it with every item **after** it.

\`\`\`python
def has_duplicate_pairs(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

print(has_duplicate_pairs([3, 1, 4, 1, 5]))   # True
print(has_duplicate_pairs([1, 2, 3]))         # False
\`\`\`

The words: **\`def\`** starts a function. A **for loop** repeats its indented lines once for each value. The tool \`range()\` counts: \`range(a, b)\` gives a up to b − 1, and **\`len\`** gives the number of elements. **\`if\`** runs its line only when the condition is true; **\`==\`** asks "equal?". A loop inside a loop is a **nested loop**.

Line by line:
- The outer loop picks each position \`i\` in turn.
- The inner loop picks every **later** position \`j\`. Starting at \`i + 1\` avoids comparing an item with itself, and avoids checking each pair twice.
- If a pair matches, \`return True\` stops immediately.
- \`return False\` runs only when **every** pair was checked with no match.

**Cost.** We count **comparisons**. The first item is compared with n − 1 others, the second with n − 2, and so on down to 0:

> (n − 1) + (n − 2) + ... + 1 = **n × (n − 1) ÷ 2**

That grows like n², so **O(n²) time**. It stores nothing extra: **O(1) space**. 🧘

| n | comparisons, about n × n ÷ 2 |
|---|---|
| 1,000 | about 500,000: a fraction of a second ✅ |
| 1 million | about 500 billion: hours ❌ |`,words:["def","for loop","range()","len","if","==","nested loop","comparison"],quiz:{q:"How many comparisons does Option A make for 5 items with no duplicates?",options:["10","5","25"],answer:0,why:"5 × 4 ÷ 2 = 10: that's 4 + 3 + 2 + 1. Each pair is checked once."}},{emoji:"🧺",title:"Option B: remember what you've seen",explain:{what:"Option B walks the list once, keeping a set of values seen so far: O(n) time, O(n) extra space.",how:"For each value, check if it's in the set (about one step on average). If so, return True; otherwise add it. If the loop ends, return False.",why:"It's dramatically faster than comparing pairs, but it costs memory proportional to n, which matters for huge inputs."},body:`What makes pairs expensive? We keep **re-checking** values we've already looked at. 🔁 So: **remember them**.

A **set** is a Python collection of unique values that answers *"have I seen this?"* in roughly **one step on average**. It does this by computing a number from the value, called a **hash**, which tells it where to look, instead of searching. A set used this way is often called a **hash set**. (A **hash map** is the same idea storing pairs: a key you look up, and a value stored with it.)

\`\`\`python
def has_duplicate_set(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

print(has_duplicate_set([3, 1, 4, 1, 5]))   # True
print(has_duplicate_set([]))                # False
\`\`\`

Line by line:
- \`seen = set()\` creates an empty set to remember values.
- \`for x in nums:\` visits each value once.
- **\`in\`** asks "is it in there?". If \`x\` is already in \`seen\`, we've found the duplicate: return True.
- **\`.add(x)\`** records the value for later checks.
- \`return False\`: every value was seen exactly once.

**Cost.** We count **set operations**: one check and at most one add per item, so about 2n steps: **O(n) time**. 🚀 But the set may end up holding **every** item (when there are no duplicates), so **O(n) extra space**.

The "one step on average" is the **average case**: the typical cost over normal inputs. That's the accepted way to quote set speed.

We've traded memory for speed. Hold that thought. ⚖️`,words:["set","hash","hash set","hash map","in","add","average case"],quiz:{q:"Why does Option B need O(n) extra space?",options:["Because if there are no duplicates, every value gets added to the set","Because sets are always large","Because it sorts the list"],answer:0,why:"In the worst case, nothing repeats, so all n values end up stored in `seen`."}},{emoji:"🔀",title:"Option C: sort first",explain:{what:"Option C sorts the list so equal values become neighbours, then compares each item with the previous one: O(n log n) time, about O(1) extra space.",how:"Call nums.sort() to sort in place, then loop from index 1 comparing nums[i] with nums[i − 1]. Mention that it changes the caller's list.",why:"It's the memory-light alternative to the set, which makes it the right choice when memory is tight and modifying the input is allowed."},body:`**Sorting** means rearranging items into order, smallest to largest. Here's the trick: **after sorting, equal values sit next to each other.** So one pass comparing each item with its **neighbour** finds any duplicate. 👫

\`\`\`python
def has_duplicate_sort(nums):
    nums.sort()
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            return True
    return False

data = [3, 1, 4, 1, 5]
print(has_duplicate_sort(data))   # True
print(data)                       # [1, 1, 3, 4, 5]  <- the caller's list changed!
\`\`\`

Line by line:
- **\`nums.sort()\`** sorts the list **in place**: it rearranges the original list rather than making a copy.
- \`for i in range(1, len(nums)):\` starts at index 1, so \`i - 1\` is always a valid position.
- \`if nums[i] == nums[i - 1]:\` compares each item with the one before it.
- \`return False\`: no neighbours were equal, so no duplicates.

⚠️ Look at the last line of output: the caller's list **changed**. That's a **side effect**: a change the function makes outside its own answer. Say it out loud, because the interviewer may care: *"Note this sorts your list in place."*

**Cost.** Good general sorting takes **O(n log n)** time; the walk is O(n). The sorting is the bigger part, so **O(n log n) time** overall.

Because sorting in place reuses the original list, the extra memory is usually described as **O(1)** in interviews. (Strictly, Python's built-in sort uses some temporary memory internally. Mentioning that if asked shows depth. 🤓)

So Option C is **slower than B** but uses **almost no extra memory**. Now we have a real choice.`,words:["sorting","sort()","in place","side effect"],quiz:{q:"What's the side effect of `has_duplicate_sort`?",options:["It prints the list","It deletes duplicates","It rearranges the caller's original list into sorted order"],answer:2,why:"nums.sort() works in place, so the list passed in comes back sorted. The caller may not expect that, so say it out loud."}},{emoji:"📊",title:"What the costs mean at real sizes",explain:{what:"Real-size numbers for the three options: at a million items pairs are far too slow; at a billion, the set may not fit in memory.",how:"Compare n × n ÷ 2, n and n × log n at a thousand, a million and a billion, and check memory: a billion-value set needs tens of gigabytes.",why:"It shows why no option wins everywhere. B is faster, C is lighter, so the choice depends on constraints: a trade-off."},body:`Counting the main operation for each option:

| n | A: pairs, about n × n ÷ 2 | B: set, about n checks | C: sort, about n × log n |
|---|---|---|---|
| 1,000 | about 500,000 | about 1,000 | about 10,000 |
| 1 million | about 500 billion | about 1 million | about 20 million |
| 1 billion | about 500 million billion | about 1 billion | about 30 billion |

Read it row by row:

- **A thousand items:** all three finish instantly. Pick whichever is clearest. 😌
- **A million items:** A's 500 billion comparisons take minutes to hours. B and C finish in well under a second. A is out. ❌
- **A billion items:** A is hopeless. And now **memory** matters. B must hold up to a billion values in a set. In Python that takes **tens of gigabytes** (a gigabyte is about a billion bytes, the basic unit of computer storage), which may not fit on the machine. 💥 C does more steps than B, but may be the **only one that fits**.

| Option | Time | Extra space |
|---|---|---|
| A: pairs | O(n²) | O(1) |
| B: set | O(n) | O(n) |
| C: sort | O(n log n) | about O(1), in place |

So **neither B nor C wins everywhere**. B is faster; C is lighter. Which one you pick depends on the situation. 🤔

That's exactly what a **trade-off** is: a choice where gaining one thing (speed) costs you another (memory, or simplicity). And it's why the interviewer can't simply mark one answer "right": they're marking **how you choose**.`,words:["gigabyte","byte","trade-off"],quiz:{q:"At a billion items with limited memory, why might Option C beat Option B?",options:["B's set could need tens of gigabytes and not fit, while C sorts in place with little extra memory","C is faster","B doesn't work on large lists"],answer:0,why:"B is faster in steps, but a solution that doesn't fit in memory can't run at all. C trades extra time for fitting."}},{emoji:"⚖️",title:"Presenting a choice out loud",explain:{what:"Present options as a trade-off: name each, give time and space costs, connect to the constraints, then decide.",how:"Say both options with both costs in one breath (hash set O(n)/O(n); sort O(n log n)/about O(1) in place), then ask or recall the deciding constraint.",why:"It shows you know the costs and that the right choice depends on the situation, which is the reasoning interviewers grade."},body:`Once you have two or more approaches, present them as a trade-off. The pattern has four parts:

1. **Name** each option.
2. Give each its **time cost and its space cost**.
3. **Connect to the constraints.** A **constraint** is a limit given in the problem, such as *"up to 10 million items"* or *"use as little memory as possible"*.
4. **Decide**, in one sentence.

Here's what it sounds like for a hash map (or set) versus sorting, in one breath:

> *"There are two good options. A hash set is O(n) time and O(n) extra space, because it may store every value. Sorting is O(n log n) time and about O(1) extra space if I sort in place, though it changes your list. Is memory a concern, and can I modify the input?"*

Notice what that does:

| Part | In the example |
|---|---|
| names both options | "a hash set", "sorting" |
| time **and** space for each | O(n) / O(n); O(n log n) / about O(1) |
| explains a cost | "because it may store every value" |
| flags a side effect | "though it changes your list" |
| asks about the deciding constraints | "is memory a concern, can I modify the input?" |

If you already asked about constraints earlier (while clarifying the problem), you can skip the question and go straight to deciding. If you didn't, ask now. 🙋

**Don't stop at the list.** Laying out trade-offs and then waiting for the interviewer to choose looks indecisive. The next step is always a decision. 👉`,words:["constraint"],quiz:{q:"Which presentation is strongest?",options:[`"I'll use a set."`,'"Set is O(n), sorting is O(n log n)."','"Set: O(n) time, O(n) space. Sorting: O(n log n) time, about O(1) space in place. Is memory a concern?"'],answer:2,why:"It gives both options both costs and asks about the constraint that decides between them. Listing only time costs leaves the comparison half done."}},{emoji:"🎯",title:"Decide, and say why in one sentence",explain:{what:"Finish with a one-sentence decision that names the option and the constraint that justifies it.",how:"Use the shape 'Given ___, I'll pick ___ because ___', citing input size, memory limits or whether you may modify the input.",why:"Citing a constraint turns a preference into a reasoned decision, which is exactly what the problem-solving row of the rubric rewards."},body:`After laying out the options, **make a decision in one sentence that cites a constraint**:

> *"There's no memory limit and the list is up to a million items, so I'll use the hash set: O(n) time, and the extra memory is fine."*

> *"You said memory is tight and I may modify the list, so I'll sort in place and compare neighbours: O(n log n) time but almost no extra memory."*

The constraint is what turns your choice from a **preference** into a **reasoned decision**. 🧠

| ❌ Preference | ✅ Reasoned decision |
|---|---|
| "I like sets." | "Memory is fine and speed matters at a million items, so the set." |
| "Sorting is cleaner." | "Memory is tight and I may modify the input, so sort in place." |
| "Whichever you prefer." | (always pick one and give the reason) |

Which constraints usually decide it?

| If the interviewer says... | Lean towards... |
|---|---|
| "memory is fine", "it's large" | the hash set: fastest |
| "memory is tight", "you may modify it" | sort in place |
| "don't modify the input" | the hash set (or sort a copy, which costs O(n) memory) |
| "only a few hundred items" | whichever is clearest; speed barely matters |

The **one-sentence** part matters too. A long, wandering justification sounds unsure. *"Given X, I'll pick Y because Z"* sounds like an engineer who has made this kind of call before. 😎`,words:[],quiz:{q:"The interviewer says: 'Memory is very limited, and it's fine to change the list.' Which one-sentence decision fits?",options:[`"I'll use the hash set because it's fastest."`,`"Since memory is tight and I may modify the list, I'll sort in place and compare neighbours: O(n log n) time, about O(1) extra space."`,'"Either works."'],answer:1,why:"It picks the option that fits both constraints and says why, in one sentence. The set would use O(n) memory, which was ruled out."}},{emoji:"💡",title:"Hints are gifts: take them",explain:{what:"A hint is the interviewer's nudge towards a better path. Take it, show you understand what it changes, and say thanks.",how:"Acknowledge it, restate what it changes in your approach, switch if it points elsewhere, and thank them. Don't argue for your original choice.",why:"Hints are normal, and adapting to one shows the listening and collaboration skills interviewers score."},body:`A **hint** is a nudge from the interviewer, such as *"what if the list were sorted?"* or *"what if you couldn't use extra memory?"*.

Hints are a **normal part of the interview**. Interviewers want you to succeed and usually have hints ready. 🎁

If the interviewer nudges you, that's **information** about which option they want to see. Compare:

| ❌ Arguing | ✅ Adapting |
|---|---|
| *"Well, I still think the set is better because it's faster..."* | *"Good point. Then sorting in place is better, since it needs almost no extra memory. Thanks."* |

Arguing for your original choice after a clear hint **costs** you. Switching shows you **listen and adapt**, which is exactly the collaboration signal they're scoring. 🤝 Real engineering is a team sport: someone who takes feedback well is someone people want to work with.

A good hint-taking sentence does three things:

1. **acknowledges** it: *"Ah, good point"*,
2. **shows you understood** what changes: *"so if I keep a set of seen values, the check becomes one step"*,
3. **says thanks**: *"thank you"*.

Taking a hint well is a **positive** signal, not a failure. You don't lose the interview by needing a nudge; you lose it by ignoring one. 🧭`,words:["hint"],quiz:{q:"You chose the hash set. The interviewer asks, 'What if you couldn't use extra memory?' Best response?",options:[`"Good point: then I'd sort in place and compare neighbours, O(n log n) time and about O(1) extra space. Thanks."`,`"The set is still faster, so I'd keep it."`,"Stay silent and keep coding"],answer:0,why:"The question is a hint that memory matters. Switching to the in-place sort, explaining why, and saying thanks is the graceful response."}},{emoji:"🤐",title:"Why silence is costly",explain:{what:"Long silence is costly: the interviewer can't grade unheard reasoning, can't target a hint, and the silence gets harder to break.",how:"Treat about thirty seconds of silence as an alarm. When it goes off, say what you're considering, even if unfinished.",why:"Narrating keeps the rubric notes filling up and shows exactly where a hint would help, turning a stuck moment into visible progress."},body:`Everyone gets stuck. 😵‍💫 What separates candidates is what happens **next**. Going silent is costly for three reasons.

**1. The interviewer can't grade what they can't hear.** 📝 They're writing notes on your reasoning. Ninety seconds of silence leaves a **blank page**, which reads as **no progress**, even if you were thinking brilliantly.

**2. Silence hides the moment a hint would help.** 🙈 Interviewers often have hints ready. But if they don't know **where** you're stuck, they can't give the right one. They might even assume you're fine and wait.

**3. It gets harder the longer it lasts.** ⏳ The longer the silence, the more awkward it feels to break, and the more pressure builds. As a rough guide, once you've been quiet for **about thirty seconds**, it starts to become a problem.

So use **thirty seconds** as your alarm. ⏰ When it goes off, say **what you're considering**, even if it's unfinished:

| Silent seconds | What the interviewer sees |
|---|---|
| 0 to 10 | normal thinking pause, fine 👍 |
| 10 to 30 | getting long; a good moment to speak |
| 30+ | reads as stuck with no progress ⚠️ |

Short pauses are fine and natural. *"Let me think for a moment"* is a perfectly good sentence. It's the **long, unexplained** silence that hurts. 🔇`,words:[],quiz:{q:"Why does silence make it harder for the interviewer to help you?",options:["They aren't allowed to help","Silence is against the rules","They don't know where you're stuck, so they can't choose the right hint"],answer:2,why:"A hint has to target your actual sticking point. If you don't say what it is, the interviewer has to guess, or waits."}},{emoji:"🗣️",title:"What to say when you're stuck",explain:{what:"When stuck, narrate the option you're weighing and why it might help, instead of going silent or narrating keystrokes.",how:"Say 'I'm considering ___ because ___' or 'I'm stuck on ___'. Explain reasons, not typing. When a hint comes, restate what it changes and say thanks.",why:"It keeps your reasoning visible, shows where a hint would help, and turns a stuck moment into a demonstration of problem solving."},body:`Instead of silence, **narrate the option you're weighing**. Any honest sentence about your actual thinking works:

- *"I'm considering whether sorting first would help here, because then equal values would sit next to each other."*
- *"I have a brute force. I'm trying to see if I can avoid checking every pair, maybe by remembering values I've seen."*
- *"I'm stuck on how to handle the empty list. Let me try it on the example."*

Notice the shape: **what** you're considering, plus **why** it might help. 🧩

**Naming the stuck point is not admitting failure.** It invites a hint, and hints are a normal part of the interview. Compare:

| ❌ Unhelpful | ✅ Helpful |
|---|---|
| (silence) | *"I'm stuck on avoiding the nested loop."* |
| *"Hmm... hmm..."* | *"I'm weighing a set against sorting."* |
| *"I don't know."* | *"I don't see it yet. I'll try the example by hand to look for a pattern."* |
| *"Now I'm typing a for loop."* | *"I loop once so each value is checked against the set."* |

The last row is a common trap: **narrating keystrokes** instead of reasoning. *"Now I type a for loop"* tells the interviewer nothing they can't already see. Say **why** instead.

And when a hint arrives, take it well:

> *"Ah, so if I keep a set of seen values, the check becomes one step. Thank you."*

That one sentence is itself a positive signal. 🌟`,words:[],quiz:{q:"You've been quiet for 40 seconds trying to avoid a nested loop. What should you say?",options:[`"I'm trying to avoid comparing every pair. One idea is remembering seen values in a set so each check is one step."`,`"Sorry, I'm slow today."`,"Nothing; keep thinking until you have the full answer"],answer:0,why:"It names the stuck point and the idea being weighed, giving the interviewer something to grade and a clear place to hint."}},{emoji:"🎬",title:"Worked example: thinking aloud, live",explain:{what:"A model think-aloud: brute force with cost, the reasoning that leads to a better idea, two options with costs, a constraint question, then a one-sentence decision.",how:"State O(n²) with a concrete number, narrate 'I keep re-checking, so remember values', compare set and sort on time and space, ask about memory and modifying, then decide.",why:"Seeing the full sequence shows how every rubric point (working answer, baseline, trade-off, constraint, decision) fits into about a minute of talk."},body:`A candidate has already clarified the problem: the list holds integers (whole numbers), can be empty, and has up to a million items. Commentary in italics.

> **Candidate:** The brute force way is to compare every pair. That's about n squared over 2 comparisons, so O(n²) time and no extra memory. For a million items that's roughly 500 billion comparisons, which is too slow, so I want something better.

*Brute force and its cost, in fifteen seconds, with a number that justifies moving on. Working answer secured; baseline set.* ✅

> **Candidate:** I'm thinking about what makes pairs expensive. I keep re-checking values I've already looked at. If I could remember them... *(a few seconds)* ...I could use a set. As I walk through, I check whether the current value is already in it.

*The candidate narrates the reasoning that **leads to** the idea ("I keep re-checking"), rather than announcing an answer. That's the path the interviewer wants to record.* 🧭

> **Candidate:** There's also a sort-based option: sort, then duplicates sit next to each other, so one pass comparing neighbours finds them. So, two options. The set is O(n) time but O(n) extra space, because in the worst case it stores every value. Sorting is O(n log n) time, and if I sort in place it needs about O(1) extra space, though it modifies your list. Is memory a concern, and is it okay to modify the input?

*Both options, both costs, the side effect, and a question that ties the decision to constraints.* ⚖️

> **Interviewer:** Memory is fine. Don't modify the input.
>
> **Candidate:** Then the set is the better choice: faster, uses memory we can afford, and leaves your list alone. I'll go with that.

*A one-sentence decision citing **two** constraints. This is the exact shape graders look for.* 🎯`,words:["integer"],quiz:{q:"Why did the candidate choose the set over sorting?",options:["Sets are always better","Memory was fine and the input mustn't be modified, so the faster, non-modifying option won","Sorting doesn't find duplicates"],answer:1,why:"Both constraints pointed the same way: memory allowed O(n) space, and in-place sorting would have changed the caller's list."}},{emoji:"🔍",title:"Trace: checking out loud",explain:{what:"Trace the chosen code on the agreed example out loud, step by step, including the empty-list case.",how:"Track x, whether it's in seen, the action and the set's contents. For [3, 1, 4, 1, 5] it returns True at step 4; an empty list returns False.",why:"Tracing aloud fills the testing part of the rubric and often lets you catch your own mistakes before the interviewer does."},body:`The candidate codes \`has_duplicate_set\` and traces it on the example \`[3, 1, 4, 1, 5]\`, saying each step aloud:

| Step | x | Is x in seen? | Action | seen after step |
|---|---|---|---|---|
| 1 | 3 | no | add 3 | {3} |
| 2 | 1 | no | add 1 | {3, 1} |
| 3 | 4 | no | add 4 | {3, 1, 4} |
| 4 | 1 | **yes** | return True | {3, 1, 4} |

The function returns **True** at step 4 and **never even looks at the 5**. Stopping early like that is a nice bonus worth mentioning. 🏁

Then the candidate adds:

> *"On an empty list the loop doesn't run and we return False, which is right, because there's nothing to duplicate."*

\`\`\`python
def has_duplicate_set(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

print(has_duplicate_set([3, 1, 4, 1, 5]))   # True
print(has_duplicate_set([1, 2, 3]))         # False
print(has_duplicate_set([]))                # False
\`\`\`

**Why trace out loud?** Because it's thinking aloud applied to **testing**. The interviewer hears you checking each step against the expected result, which fills the testing row of the rubric. And if there's a mistake, you'll often catch it yourself, mid-sentence, which looks far better than the interviewer catching it. 🕵️

Tracing also shows you understand **why** the code works, not just that it does. 💡`,words:[],quiz:{q:"For `[2, 7, 9, 7]`, at which step does `has_duplicate_set` return True?",options:["Step 4","Step 2","Step 3"],answer:0,why:"Steps 1 to 3 add 2, 7 and 9. At step 4, 7 is already in seen, so it returns True."}},{emoji:"🧗",title:"A stuck moment, handled well",explain:{what:"When a twist rules out every fast option, narrate each idea and why it fails, name the stuck point, ask a useful question, and conclude with a clear trade-off.",how:"Restate the new limits, test ideas aloud ('a copy is O(n) memory'), say 'I'm stuck on ___', ask if the values have a usable property, then state the honest answer.",why:"It shows a stuck moment can still score well when reasoning stays visible, and that sometimes brute force is the correct answer under tight constraints."},body:`Now the interviewer adds a twist:

> **Interviewer:** What if you have only **constant** extra memory, and still can't modify the list?

(*Constant* memory means O(1): a fixed amount, however big the list.) Watch how the candidate handles being stuck:

> **Candidate:** Okay, so no set, and no sorting in place. I'm considering whether I could sort a copy... no, a copy is O(n) memory. *(a few seconds)* I'm stuck on how to do better than pairs without memory. Is there something about the values I could use, like a limited range?
>
> **Interviewer:** Assume nothing about the values.
>
> **Candidate:** Then I think the brute force is the honest answer: O(n²) time, O(1) space. That's the trade-off: we pay in time because we can't pay in memory.

Commentary, line by line:

| What they did | Why it's strong |
|---|---|
| restated the new limits | shows they understood the twist |
| tried an idea and said why it failed | *"a copy is O(n) memory"*: reasoning made visible |
| named the stuck point | *"I'm stuck on..."* invites a hint |
| asked a question that could unlock one | *"a limited range?"* |
| concluded with a clear trade-off | *"we pay in time because we can't pay in memory"* |

**Even without a clever answer, this is a strong performance**, because the reasoning was fully visible. 🌟 The candidate didn't freeze, didn't bluff, and ended with a crisp, correct statement of the trade-off.

Sometimes the right answer **is** the brute force, under tight enough constraints. Saying so clearly, with the reason, scores well. 💪`,words:["constant"],quiz:{q:"With O(1) extra memory and no modifying the list, why is brute force the honest answer here?",options:["Because brute force is always best","Because the list is too short","Because the set needs O(n) memory and sorting needs to change the list or copy it, so only pair comparison fits"],answer:2,why:"Both faster options are ruled out by the constraints. Pair comparison uses O(1) space, paying in time instead."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these:

1. **Hiding the brute force because it feels embarrassing.** 🙈 In fact it secures a fallback and a baseline. *Fix:* say it in one sentence, then move on.
2. **Coding the brute force fully when a better idea is obvious.** The opposite error: it wastes time. *Fix:* state it, don't write it, unless you're stuck.
3. **Giving only time complexity.** Many candidates forget memory. *Fix:* every option gets **both** a time and a space cost.
4. **Comparing options without deciding.** Listing trade-offs and waiting for the interviewer to choose looks indecisive. *Fix:* always finish with *"so I'll pick X because Y"*.
5. **Long silences.** They happen because you're concentrating. ⏰ *Fix:* set a mental thirty-second alarm and say what you're considering when it goes off.
6. **Defending your choice after a hint.** A hint is information. *Fix:* switch, and say thanks.
7. **Narrating keystrokes instead of reasoning.** *"Now I type a for loop"* adds nothing. *Fix:* say why: *"I loop once so each value is checked against the set."*
8. **Forgetting side effects.** Sorting in place changes the caller's list. *Fix:* mention it whenever you modify the input.

A one-card summary of the talk track:

| Moment | Say |
|---|---|
| start | "The brute force would be ___, which is O(___). I think I can improve it by ___." |
| options | "Option one is ___ time and ___ space; option two is ___ time and ___ space." |
| decide | "Given ___, I'll pick ___." |
| stuck | "I'm considering ___." |
| hint | "Good point, so ___. Thanks." |`,words:[],quiz:{q:"A candidate says 'The set is O(n) and sorting is O(n log n), so the set.' What's missing?",options:["The space costs, and the constraint that justifies the choice","Nothing","The code"],answer:0,why:"Without space costs the comparison is half done, and without a constraint the decision is just a preference."}},{emoji:"🎤",title:"How this shows up in interviews",body:`Thinking aloud is scored under communication and problem solving on every major company's rubric. Meta's guidance explicitly says to think out loud and get a working solution before optimising; Microsoft guides name diving into code without discussing trade-offs as a common reason strong coders get rejected. 📋

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| "Can you do it with less memory?" | Move towards sorting in place: O(n log n) time, about O(1) extra space. Mention it changes the input. |
| "What if the input doesn't fit in memory?" | Work through it in pieces, or sort it on disk (the computer's large, slower storage) so duplicates end up next to each other, then make one pass. |
| "Why not the other option?" | Repeat the trade-off **and the constraint that decided it**. |
| "What's the space complexity of your sort?" | In place is usually treated as O(1) extra; Python's sort does use some temporary memory internally. |

**Try this one yourself:** *"Return True if two numbers in the list add up to a target."* Three sentences:

> *"The brute force checks every pair and checks its sum: about n squared over 2 checks, so O(n²) time and O(1) space."*
>
> *"Better: walk once keeping a set of numbers seen so far; for each number, check whether target minus that number is in the set. That's O(n) time and O(n) extra space. Alternatively, sort and check from both ends: O(n log n) time, about O(1) extra space if I may sort in place."*
>
> *"Since memory isn't a concern and the list can be large, I'll use the set for the O(n) time."*

Brute force, better option with both costs, decision tied to a constraint. That's the whole skill in three sentences. 💪`,words:["disk"],quiz:{q:"The interviewer asks, 'Why didn't you sort instead?' Strongest reply?",options:[`"I don't like sorting."`,'"Sorting is wrong for this problem."','"Sorting is O(n log n) time with about O(1) extra space, but you said memory is fine and not to modify the list, so the O(n) set fits better."'],answer:2,why:"It restates the trade-off and the constraints that decided it. Sorting isn't wrong, just less suitable here."}},{emoji:"🏁",title:"Recap: think aloud, name trade-offs",body:`Here's what you can now do:

- 📝 **Your reasoning is graded**, because problems usually have several valid solutions. Show your working, out loud.
- 🔨 **State the brute force and its cost first**: it's a working fallback, a baseline to beat, and it shows your reasoning path rather than a memorised answer.
- 📏 **Give every option a time cost and a space cost.** Derive them by counting the main operation.
- 🧺 **Hash set:** O(n) time, O(n) space. 🔀 **Sorting:** O(n log n) time, about O(1) extra space if in place (and it changes the input).
- 🎯 **Decide in one sentence** that cites a constraint, such as input size or memory: *"Given ___, I'll pick ___."*
- ⏰ **After about thirty seconds of silence, say what you're considering.** Silence can't be graded and hides where a hint would help.
- 💡 **Take hints graciously** and adapt. That's collaboration, and it's scored.
- 🗣️ Narrate **reasons**, not keystrokes.

Next up: the **✅ Check** step. You'll explain these ideas in your own words, and the coach will tell you what you nailed and what to polish. You've got this! 🎉`,words:[],quiz:{q:"Last one! Which opening is best?",options:["Start typing the cleverest solution immediately",`"The brute force compares every pair, O(n²) time and O(1) space. I think I can do better by remembering values I've seen."`,'"Give me a few minutes of quiet, please."'],answer:1,why:"It puts a working answer and a baseline on the table and shows where your reasoning is heading, all in two sentences."}}],glossary:[{term:"coding interview",meaning:"A 35 to 60 minute session where an engineer gives you a programming problem and watches you solve it while you talk."},{term:"interviewer",meaning:"The engineer who sets the problem, gives hints and scores you."},{term:"rubric",meaning:"The list of things an interviewer scores, such as communication, problem solving, code and testing."},{term:"think aloud",meaning:"Say what you're thinking while you solve a problem, so the interviewer can follow your reasoning."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"list",meaning:"Items kept in order in square brackets, like [3, 1, 4]."},{term:"element",meaning:"One item in a list."},{term:"index",meaning:"An element's position number in a list, counting from 0."},{term:"duplicate",meaning:"A value that appears more than once in a list."},{term:"True",meaning:"Python's word for 'yes'."},{term:"False",meaning:"Python's word for 'no'."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and hands back an answer."},{term:"return",meaning:"Inside a function, hands the answer back and stops the function."},{term:"time complexity",meaning:"How the number of basic steps a program takes grows as the input grows."},{term:"space complexity",meaning:"How much extra memory a program needs as the input grows, beyond the input itself."},{term:"memory",meaning:"The computer's fast working storage, where a program keeps its data while it runs."},{term:"Big-O",meaning:"Shorthand for how work grows with the input, written like O(n)."},{term:"n",meaning:"The number of items in the input."},{term:"O(1)",meaning:"A fixed amount of work or memory, however big the input is."},{term:"O(n)",meaning:"Work or memory that grows in step with the number of items."},{term:"O(n log n)",meaning:"n times log n: a little more than n. The usual cost of good sorting."},{term:"O(n²)",meaning:"Work that grows like n times n: double the input, four times the work."},{term:"log n",meaning:"How many times you can halve n before reaching 1: about 30 for a billion."},{term:"brute force",meaning:"The most direct solution, usually trying every possibility. Often slow but easy to get right."},{term:"baseline",meaning:"A starting point you compare improvements against."},{term:"optimise",meaning:"Improve a working solution so it uses less time or memory."},{term:"def",meaning:"The Python word that starts defining a function."},{term:"for loop",meaning:"A loop that runs its indented lines once for each value, like for x in nums:"},{term:"range()",meaning:"A Python tool that counts: range(a, b) gives a up to b − 1."},{term:"len",meaning:"A Python tool that gives how many elements a list has."},{term:"if",meaning:"A Python line that runs its indented code only when a condition is true."},{term:"==",meaning:"Python's 'are these equal?' check."},{term:"nested loop",meaning:"A loop written inside another loop. Their step counts multiply."},{term:"comparison",meaning:"One check of two values against each other."},{term:"set",meaning:"A Python collection of unique values that answers 'is this in here?' in about one step on average."},{term:"hash",meaning:"A number computed from a value that tells a set or hash map where to look for it."},{term:"hash set",meaning:"A set that uses hashes to check membership in about one step on average. Python's set is one."},{term:"hash map",meaning:"Like a hash set, but storing pairs: a key to look up and a value stored with it."},{term:"integer",meaning:"A whole number with no decimal part, such as 4, 0 or -3."},{term:"in",meaning:"The Python word that asks 'is this in there?'."},{term:"add",meaning:"The set tool that puts a value into a set: seen.add(x)."},{term:"average case",meaning:"The typical cost over normal inputs."},{term:"sorting",meaning:"Rearranging items into order, smallest to largest."},{term:"sort()",meaning:"The list tool that sorts a list in place: nums.sort()."},{term:"in place",meaning:"Changing the original data directly rather than making a copy, so little extra memory is used."},{term:"side effect",meaning:"A change a function makes outside its own answer, such as rearranging the caller's list."},{term:"gigabyte",meaning:"About a billion bytes."},{term:"byte",meaning:"The basic unit of computer storage, roughly enough for one letter of text."},{term:"trade-off",meaning:"A choice where gaining one thing, such as speed, costs another, such as memory."},{term:"constraint",meaning:"A limit given in the problem, such as 'up to 10 million items' or 'use little memory'."},{term:"hint",meaning:"A nudge from the interviewer, such as 'what if the list were sorted?'."},{term:"constant",meaning:"Here, a fixed amount that doesn't grow with the input: O(1)."},{term:"disk",meaning:"The computer's large, slower, permanent storage, which holds files."}]};export{e as default};
