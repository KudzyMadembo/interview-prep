const e={id:"con-test",unitId:"interview-conduct",order:3,title:"Test with cases that break it",summary:"Writing code is half the job; the other half is showing it works, especially on inputs that might break it. Good tests each probe a different way the code could fail, such as dividing by zero, an empty list or the wrong type, rather than repeating the easy case. Before you say 'done', trace your code line by line on the agreed example, decide deliberately what happens on bad input, and finish by stating time and space complexity.",keyPoints:["Mupiwa's division example: 50/2 and 100/4 test the same happy path; test zero, negatives, floats versus integers and non-numbers instead.","Users do not know your assumptions, so inputs you never pictured will arrive; each test case should probe a different way to break the code.","Keep a fixed edge-case checklist: normal, empty, one item, two items, duplicates, negatives and zero, very large, wrong type or missing.","Trace the code with real values, line by line, before declaring done; reading shows what you meant, tracing shows what the code does.","Off-by-one errors only show up when you track variable values step by step, and finding your own bug beats the interviewer finding it.","For bad or empty input, choose raise, return None or return a default based on what the caller can handle, say why, and apply it consistently.","End with the Evaluate step: state time and space complexity."],body:"",resources:[{title:"Tech Interview Handbook: Coding interview cheatsheet, after coding",url:"https://www.techinterviewhandbook.org/coding-interview-cheatsheet/#after-coding",type:"article",free:!0}],video:{youtubeId:"JDGMFwb5330",title:"How to Dry Run Code with Test Cases in a Coding Interview | AlgoCademy Podcast",channel:"Booly from AlgoCademy"},check:[{q:"You wrote a divide(a, b) function. Explain why testing it with 50/2 and 100/4 is weak, and which inputs you would use instead.",rubric:["Those two cases exercise the same happy path and share your assumptions, so they cannot find bugs","Test b equals 0, negative numbers, floats versus integers, and non-numeric or missing input","Users do not know your assumptions, so inputs will arrive that you did not picture","Each case should probe a different way the code could break"]},{q:"Why trace your code line by line on the agreed example before saying 'done', rather than just reading it over?",rubric:["Reading confirms what you meant; tracing with actual values shows what the code does","Off-by-one and pointer errors only appear when you track variable values step by step","It demonstrates verification to the interviewer, which is part of the grade","Finding your own bug is far better than having the interviewer find it"]},{q:"Your function receives an empty list. Explain how you decide between raising, returning None and returning a default, and why you must state the choice.",rubric:["The right behaviour depends on what the caller can handle, so make it a deliberate decision","Raising fails loudly and is good for programmer errors; returning None or a default suits expected empty cases","Pick one, justify it and apply it consistently","Stating it aloud shows you considered the edge rather than stumbled into a behaviour"]}],bites:[{emoji:"🪑",title:"The chair that passed every test (until it didn't)",body:`You build a chair. To test it, you sit on it gently. It holds! You sit on it gently again, the same way. Still holds. Done, right?

Then a visitor leans back on two legs. A child stands on it. Someone drops into it after a long day. **Crack.** 😬

Your second gentle sit told you nothing new. It pushed on the same joints in the same way as the first. Real testing means trying the things that might **break** it.

Mupiwa, the engineer whose advice this app is built on, makes the same point about a **program** (a set of instructions a computer follows) that divides two numbers. If you check it with 50 ÷ 2, then 100 ÷ 4, then 1,000 ÷ 400, you are, in his words, "covering the same space". The interesting questions are different: can it handle decimals? What about dividing by zero? What if someone types a word instead of a number? Real people will try all of these, because they don't know what you assumed.

A mistake hiding in a program is called a **bug** (legend says the name stuck after a real moth was found jammed inside an early computer 🦋). In a coding **interview**, finding your own bugs before the interviewer does is graded on purpose.

**In this lesson you'll learn to:**
- pick tests that can actually catch bugs,
- check your code by hand, line by line, the way interviewers love,
- decide on purpose what your code does with bad or empty input,
- and finish by saying how fast your code is.`,words:["program","bug","interview"],quiz:{q:"Why was the second gentle sit on the chair a weak test?",options:["It took too long","It pushed on the chair in exactly the same way as the first sit","Chairs can't be tested"],answer:1,why:"A test only teaches you something new if it tries a different way of breaking things. The second sit repeated the first, so it couldn't find any new weakness."}},{emoji:"🧪",title:"What exactly is a test?",explain:{what:"A test case is one chosen input together with the output you expect the code to give for it.",how:"You run the code on that input, then compare what actually comes out with what you expected. If they match the test passes; if not, you've found a bug.",why:"Code can look right and still be wrong. A test is the only way to see what it really does, and each test is a small experiment that could prove you wrong."},body:`First, some words. **Code** is instructions written for a computer in a **programming language**. This course uses one called **Python**, which reads almost like English.

A **function** is a small named machine inside a program: you give it some **input** (values that go in), it does its job, and it hands back an **output** (the result). Here is a tiny function that divides one number by another:

\`\`\`python
def divide(a, b):
    return a / b

print(divide(10, 4))   # shows: 2.5
\`\`\`

Line by line:
- \`def divide(a, b):\` means *"define (create) a function called divide that takes two inputs, which we'll call a and b"*. \`a\` and \`b\` are **variables**: names that hold a value, like labelled boxes.
- \`return a / b\` means *"work out a divided by b and hand it back"*. \`/\` is Python's division sign.
- \`print(...)\` shows something on the screen. Everything after \`#\` is a **comment**: a note for humans that the computer ignores.

A **test case** is one specific input plus the output you expect. *"divide(10, 4) should give 2.5"* is a test case. You run the code on the input and compare what comes out with what you expected. Match? Pass ✅. Different? You've found a bug ❌.

The most obvious test, the one with normal, friendly input where nothing unusual happens, is called the **happy path**. 50 ÷ 2 is a happy path. It's worth one test. The trouble starts when it's your *only* kind of test.`,words:["code","programming language","Python","function","input","output","def","variable","return","/","print","comment","test case","happy path"],quiz:{q:"For the function above, which is a complete test case?",options:["divide(10, 4) should give 2.5","divide(10, 4)","2.5"],answer:0,why:"A test case needs both parts: the input (divide(10, 4)) AND the output you expect (2.5). An input alone can't pass or fail, because there's nothing to compare against."}},{emoji:"🔁",title:"Why 50 ÷ 2 and 100 ÷ 4 are the same test",explain:{what:"An assumption is something your code quietly relies on without checking, like 'b is never zero'. A good test deliberately breaks one assumption.",how:"List the assumptions hiding in your easy example, then write one test for each where that assumption is false: a zero, a negative, a decimal, a word.",why:"Tests that share your assumptions all take the same happy path, so they cannot find a bug in those assumptions. Users don't know what you assumed, so they will send exactly those inputs."},body:`Here's the sneaky problem. When you write code, you carry around a set of **assumptions**: things your code relies on without checking. When you wrote \`divide\`, you were probably picturing two friendly positive whole numbers.

Now look at 50 ÷ 2, 100 ÷ 4 and 1,000 ÷ 400. What do they have in common?

| Test | Both numbers? | Positive? | Whole numbers? | b is not zero? |
|---|---|---|---|---|
| 50 ÷ 2 | yes | yes | yes | yes |
| 100 ÷ 4 | yes | yes | yes | yes |
| 1,000 ÷ 400 | yes | yes | yes | yes |

Every row says *"yes, my assumption holds"*. These tests travel down the **same happy path** and **share your assumptions**. So if one of your assumptions is wrong, none of them can notice. Ten tests like this are no better than one. It's like checking your spelling by asking yourself. 🙃

And here's why it matters: **users** (the real people who use your program) **don't know your assumptions**. They'll type a zero, a negative number, a decimal, or a word, because nobody told them not to. The inputs you never pictured are exactly the ones that will arrive.

So the golden rule is:

> **Each test case should probe a different way the code could break.**

A handy recipe: list your assumptions, then for **each** assumption write one test where it is **false**. A test that can't possibly fail can't possibly teach you anything.`,words:["assumption","user"],quiz:{q:"You've tested divide with 50 ÷ 2 and 100 ÷ 4. Which ONE extra test teaches you the most?",options:["200 ÷ 8","60 ÷ 3","7 ÷ 0"],answer:2,why:"200 ÷ 8 and 60 ÷ 3 are more friendly positive whole numbers: the same path again. 7 ÷ 0 breaks the assumption 'b is not zero', so it could reveal a brand-new problem."}},{emoji:"➗",title:"Seven ways to break divide",explain:{what:"A test plan for divide: seven inputs, each breaking a different assumption (zero, negatives, decimals, wrong type, missing value).",how:"Take each hidden assumption in '50 ÷ 2' (numbers, positive, whole, exact, non-zero) and write one input where it's false, plus the behaviour you want for it.",why:"Seven different probes can catch seven different bugs; seven copies of the happy path can catch at most one. Variety, not quantity, is what makes tests useful."},body:`Let's turn the golden rule into a real test plan for \`divide(a, b)\`. First, three kinds of value you'll meet:

- An **integer** is a whole number: 2, 0, −9.
- A **float** is a number with a decimal point: 2.5, 0.5, 3.0. (The name comes from the decimal point being allowed to "float" to any position.)
- A **string** is text, written in quote marks: \`"10"\` is the *text* ten, not the number.

Python also has a special value, **None**, meaning *"nothing here"*. And every value has a **type**: its kind (integer, float, string, and so on).

Now, one test per broken assumption:

| Test input | What it probes | Expected (once you decide) |
|---|---|---|
| \`divide(10, 4)\` | happy path, answer isn't whole | \`2.5\` |
| \`divide(7, 0)\` | dividing by zero | stop with a clear error |
| \`divide(-9, 3)\` | negative numbers | \`-3.0\` |
| \`divide(1.5, 0.5)\` | floats instead of integers | \`3.0\` |
| \`divide(0, 5)\` | zero on top | \`0.0\` |
| \`divide("10", 2)\` | wrong type (text) | stop with a clear error |
| \`divide(None, 2)\` | missing value | stop with a clear error |

Seven tests, **seven different ways** things could go wrong. 🎯 Compare that with ten tests like 50 ÷ 2, which all probe one single path.

Notice the right-hand column says *"once you decide"*. For a zero or a word, there's no obvious right answer: **you** have to choose what the code should do. An **error** is the computer's way of saying *"I can't do that"* and stopping. We'll see shortly how to choose between stopping with an error and other options.`,words:["integer","float","string","None","type","error"],quiz:{q:"Which input probes the 'both inputs are numbers' assumption?",options:["divide(-9, 3)","divide(1.5, 0.5)",'divide("10", 2)'],answer:2,why:'"10" in quote marks is a string (text), not a number. The other two are still numbers: one is negative, one is a float. They probe different assumptions.'}},{emoji:"🧊",title:"The // trap: why negatives belong on every list",explain:{what:"Floor division (//) divides and then rounds down, towards the more negative side, to a whole number.",how:"Python works out the exact answer, then moves left on the number line to the nearest whole number: 3.5 becomes 3, but −3.5 becomes −4.",why:"For positive numbers, rounding down looks like chopping off decimals, so happy-path tests can't tell them apart. Only a negative test catches code that expected chopping."},body:'Python has two division signs, and they behave differently:\n\n- `/` is **normal division**. It always gives a float: `7 / 2` is `3.5`, and even `6 / 2` is `3.0`.\n- `//` is **floor division**: divide, then round **down** to a whole number. `7 // 2` is `3`.\n\n"Round down" sounds harmless. But *down* means *towards the more negative side of the number line*, not *towards zero*. Watch:\n\n```text\n  -4      -3.5     -3            3      3.5      4\n ──┼───────●───────┼─── ... ─────┼───────●───────┼──\n   ↑ -7 // 2 lands here          ↑ 7 // 2 lands here\n   (down = left)                 (down = left)\n```\n\n- `7 / 2` is 3.5. Rounding down (left) gives **3**.\n- `-7 / 2` is −3.5. Rounding down (left) gives **−4**, not −3!\n\nMany people expect `//` to simply chop off the decimal part, which is called **truncation** (3.5 → 3, −3.5 → −3). For positive numbers, rounding down and chopping give the same answer, so you\'d never notice. Only a negative number reveals the difference.\n\n```python\nprint(7 // 2)    # shows: 3\nprint(-7 // 2)   # shows: -4\n```\n\nSo imagine you used `//` and only tested 50 // 2 and 100 // 4. Every test passes, and the bug sleeps peacefully until a negative number turns up in real use. 💤 A single test like `-7 // 2` wakes it up immediately. This is exactly why **negative numbers** belong on every test checklist.',words:["//","floor division","truncation"],quiz:{q:"What does Python print for `print(-9 // 2)`?",options:["-4","-5","-4.5"],answer:1,why:"−9 ÷ 2 is −4.5. Floor division rounds DOWN (towards more negative), which is −5. Answering −4 is the classic trap: that's chopping off the decimal, not rounding down."}},{emoji:"📋",title:"Your edge-case checklist",explain:{what:"An edge case is an input at the boundary of what's allowed, like an empty list, one item, zero, negatives, huge inputs or the wrong type.",how:"Keep a fixed eight-item checklist (normal, empty, one, two, duplicates, negatives and zero, very large, wrong type or missing). Say it aloud, then carefully test the two or three likeliest to break your code.",why:"Bugs cluster in edge cases, and nerves make you think only of friendly inputs. A memorised list works even when you're stressed."},body:`An **edge case** is an input at the very boundary of what's allowed: nothing at all, just one thing, zero, a gigantic amount. Edge cases are where bugs love to hide, like dust in the corners of a room. 🧹

Many interview problems take a **list**: a collection of items kept in order, written in Python with square brackets, like \`[3, 1, 4]\`. An **empty list**, \`[]\`, has no items at all.

Memorise this checklist and run through it for **every** problem:

| # | Check | Example | Why it breaks things |
|---|---|---|---|
| 1 | Normal case | the example you agreed | proves the basic idea |
| 2 | Empty input | \`[]\` or \`""\` | there may be no "first item" to look at |
| 3 | One item | \`[7]\` | code comparing neighbours has no neighbour |
| 4 | Two items | \`[7, 2]\` | smallest case where pairs exist |
| 5 | **Duplicates** (repeated values) | \`[5, 5, 5]\` | "the biggest" may not be unique |
| 6 | Negatives and zero | \`[-3, 0]\` | sign flips, division traps |
| 7 | Very large input | a million items | does it finish in time and fit in **memory** (the computer's working storage)? |
| 8 | Wrong type or missing | \`"abc"\`, \`None\` | your code expects numbers |

In a real 45-minute interview you won't test all eight in depth. Here's **how** to use it: say the list out loud quickly (it takes ten seconds and shows you're thorough), then pick the two or three items most likely to break *your* code and actually check those carefully.

Why a fixed list? Because under pressure your brain only suggests happy paths. A checklist doesn't get nervous. ✈️ Pilots use one for the same reason.`,words:["edge case","list","empty list","duplicate","memory"],quiz:{q:"Your code compares each item with the one next to it. Which checklist item is MOST likely to break it?",options:["One item","Duplicates","Very large input"],answer:0,why:"With one item there IS no neighbour, so code like 'item 0 versus item 1' asks for something that doesn't exist. Duplicates and large inputs matter too, but the single item hits this code's assumption directly."}},{emoji:"🚨",title:"When code says no: exceptions",explain:{what:"An exception is Python's 'something went wrong' signal, with a name like ValueError or TypeError. Raising one means creating it on purpose.",how:"When Python hits an impossible step, it creates an exception. If nothing handles it, the program crashes: it stops and prints the name and message. You can trigger one yourself with raise.",why:"Stopping loudly with a clear message makes a problem impossible to miss. Carrying on with a wrong answer hides the problem until it causes damage somewhere else."},body:'What actually happens when Python meets something impossible, like dividing by zero?\n\nIt creates an **exception**: Python\'s official "something went wrong" signal. Each exception has a name that says what kind of problem it was. Four you\'ll meet constantly:\n\n| Exception | What caused it | Example |\n|---|---|---|\n| `ZeroDivisionError` | dividing by zero | `7 / 0` |\n| `TypeError` | the wrong type of value | `"10" / 2` (text divided by a number) |\n| `ValueError` | right type, but an unacceptable value | `int("hello")` (turning the word *hello* into a number) |\n| `IndexError` | asking for a position that doesn\'t exist | item 5 of a 3-item list |\n\nThat last one needs one more word. Every item in a list has an **index**: its position number, counting from **0**. In `nums = [4, 1, 7]`, `nums[0]` is 4 and `nums[2]` is 7. Ask for `nums[5]` and you get an IndexError.\n\nIf nothing in the program deals with an exception, the program **crashes**: it stops dead and prints the exception\'s name and a message.\n\nYou can also create an exception **on purpose**. That\'s called **raising** one, and you write it with the word `raise`:\n\n```python\nraise ValueError("cannot divide by zero")\n```\n\nThis means *"stop right here and report a ValueError with this message"*.\n\nWhy would you *want* to crash? Because a loud, clear stop is often far better than quietly carrying on with a nonsense answer. A smoke alarm that screams is annoying; one that stays silent during a fire is a disaster. 🔥',words:["exception","ZeroDivisionError","TypeError","ValueError","IndexError","index","crash","raise"],quiz:{q:"`nums = [4, 1, 7]`. What happens with `nums[3]`?",options:["An IndexError, because the indexes only go 0, 1, 2","You get 7","You get None"],answer:0,why:"Counting starts at 0, so a 3-item list has indexes 0, 1 and 2. Index 3 doesn't exist, so Python raises an IndexError. Picking 7 is the 'counting from 1' trap."}},{emoji:"🤔",title:"Three ways to handle bad input",explain:{what:"Three options for empty or impossible input: raise an exception, return None, or return a default value.",how:"Ask what the caller can handle. Raise for programmer errors (input that should never arrive), return None when 'nothing found' is a normal outcome, return a default when the empty case has a natural answer like 0.",why:"Each choice tells the caller something different. Raising makes a mistake impossible to miss; None and defaults let normal empty cases flow on smoothly."},body:`Your function receives an empty list, or a zero it can't divide by. It has to do *something*. You have three options, and the right one depends on **what the caller can handle**. The **caller** is whichever piece of code used your function and is waiting for its answer.

**1. Raise an exception: fail loudly.** 🚨
Best for **programmer errors**: inputs that should never arrive if the caller used your function correctly, like dividing by zero or asking for the average of nothing. Python itself does this: \`statistics.mean\`, its built-in average tool, raises an error if you give it an empty list. There *is* no sensible average of no numbers, and quietly returning something would hide the caller's mistake.

**2. Return None: "nothing here".** 🤷
Best when "nothing found" is a **normal, expected outcome**. Looking up a member who doesn't exist isn't a mistake, it just happens. The caller checks \`if result is None:\` and carries on.

**3. Return a default value: a sensible fallback.** 🛟
Best when the empty case has a natural answer. The total of an empty shopping basket is 0. The longest word in an empty list could reasonably be \`""\` (empty text).

| Situation | Best choice | Why |
|---|---|---|
| average of \`[]\` | raise | no real answer; it's a caller mistake |
| find a member called "Zoe" who isn't there | return None | not finding someone is normal |
| total price of \`[]\` | return 0 | 0 genuinely is the total |

The question to ask yourself is always: *"what will the caller do next with my answer, and can they cope?"*`,words:["caller","programmer error","statistics.mean","default value"],quiz:{q:"A function looks up a phone number by name. The name isn't in the phone book, which happens all the time. Best choice?",options:["Raise an exception","Return 0","Return None"],answer:2,why:"Not finding a name is a normal, expected outcome, so None fits. Raising treats it like a mistake. Returning 0 is tempting but dangerous: 0 looks like a real phone number answer."}},{emoji:"🎙️",title:"Decide on purpose, then say it out loud",explain:{what:"Turning an accidental behaviour (a random crash) into a chosen one: decide, justify, stay consistent, and say it aloud.",how:"Check for the edge case at the start of the function, do your chosen thing (raise, None or default), use the same rule in every related function, and explain your reason in one sentence.",why:"An accidental crash is a bug even when it stops the program. A stated decision shows the interviewer you thought about the edge, which is exactly what they're grading."},body:`Here's the difference between a bug and a design choice. Both of these functions "fail" on an empty list:

\`\`\`python
def first_item(nums):
    return nums[0]

def first_item_checked(nums):
    if len(nums) == 0:
        raise ValueError("need at least one number")
    return nums[0]
\`\`\`

- The first one crashes with an **IndexError** because \`nums[0]\` doesn't exist. Nobody chose that; it was **forgotten**. That's a bug, even though it stops.
- The second one checks first. \`len(nums)\` counts the items in the list, and \`==\` means *"is equal to"*. If there are none, it raises a ValueError with a helpful message. Someone **decided** that. That's a design choice.

Three habits make your choice solid:

1. **Make it deliberate.** Base it on what the caller can handle, as in the last bite.
2. **Justify it in one sentence.** *"There's no meaningful answer, so the caller should find out immediately."*
3. **Apply it consistently.** If one function raises on empty input and its sister function returns None for the same situation, callers get confused and make mistakes. Pick a rule and stick to it.

Then **say it aloud** in the interview:

> *"For an empty list I'll raise a ValueError, because there's no meaningful answer and I'd rather the caller find out immediately."*

Why bother saying it? Because silently writing the check looks the same as getting lucky. Saying it shows the interviewer you **considered** the edge, rather than stumbling into whatever behaviour the code happened to have. 🧠`,words:["len","=="],quiz:{q:"Your function crashes with IndexError on an empty list because you wrote nums[0] without thinking. Is that acceptable 'raising'?",options:["Yes, it stops, so it's the same as raising","No, it's an accident; decide on a behaviour and code it deliberately","Yes, IndexError is always the right choice"],answer:1,why:"Stopping by accident isn't a decision. A deliberate check with a clear error (or None, or a default) chosen for the caller's needs is what turns it into a design choice."}},{emoji:"🛡️",title:"A divide that refuses bad input",explain:{what:"A version of divide that checks its inputs first and raises a clear, chosen exception for wrong types and for zero.",how:"Two if-checks run before the division: one raises TypeError if either input isn't an int or float, one raises ValueError if b is zero. Only good input reaches the final line.",why:"Every expected-behaviour decision from the test table is now written into the code, so bad input fails loudly and clearly instead of by accident."},body:'Let\'s build the careful version of `divide`, with every decision from our test table written into the code:\n\n```python\ndef divide(a, b):\n    if not isinstance(a, (int, float)) or not isinstance(b, (int, float)):\n        raise TypeError("a and b must be numbers")\n    if b == 0:\n        raise ValueError("cannot divide by zero")\n    return a / b\n```\n\nLine by line:\n\n- **Line 1** creates the function, as before.\n- **Line 2** is a guard at the door. `if` means *"only do the indented lines below when this is true"*. `isinstance(a, (int, float))` asks *"is a an integer or a float?"* (`int` is Python\'s name for integer). `not` flips true and false, and `or` means *"either one is enough"*. So the whole line reads: *"if a is not a number, or b is not a number..."*\n- **Line 3** then raises a TypeError with a clear message. This is how the `"10"` and `None` tests get a deliberate answer.\n- **Line 4** checks for zero. Remember, `==` means *"is equal to"* (a single `=` would mean *"store this value"*, which is different).\n- **Line 5** raises a ValueError. Python would raise ZeroDivisionError all by itself here, but checking explicitly lets **us** choose the error and the message, which documents the decision for the next reader.\n- **Line 6** is the happy path: if we got this far, the inputs are fine, so divide. `/` always returns a float.\n\nNotice the shape: **checks first, real work last**. The bad cases are turned away at the door, so the last line can relax and assume good input. 🚪',words:["if","isinstance","int","not","or"],quiz:{q:'What does the careful divide do with `divide("10", 2)`?',options:["Returns 5.0",'Raises a TypeError, because "10" is a string, not an int or float',"Raises a ValueError"],answer:1,why:`"10" is text, so isinstance says it's not a number and line 3 raises TypeError. ValueError is only for b being zero.`}},{emoji:"✅",title:"Turning the test table into automatic tests",explain:{what:"A test function that runs every row of the test table automatically, using assert for normal cases and try/except for the bad ones.",how:"Each assert checks one expected output. A for loop feeds each bad input to divide inside try; catching the right exception means pass, and the else part fails the test if no exception happened.",why:"Automatic tests can be rerun in a second after every change, so a fix that breaks something else is caught immediately instead of by a user."},body:`Now let's make the computer check all seven test cases for us:

\`\`\`python
def divide(a, b):
    if not isinstance(a, (int, float)) or not isinstance(b, (int, float)):
        raise TypeError("a and b must be numbers")
    if b == 0:
        raise ValueError("cannot divide by zero")
    return a / b


def test_divide():
    assert divide(10, 4) == 2.5
    assert divide(-9, 3) == -3.0
    assert divide(1.5, 0.5) == 3.0
    assert divide(0, 5) == 0.0
    for bad_args in [(7, 0), ("10", 2), (None, 2)]:
        try:
            divide(*bad_args)
        except (ValueError, TypeError):
            pass
        else:
            raise AssertionError(f"no error for {bad_args}")


test_divide()
\`\`\`

- \`assert\` means *"this had better be true"*. If it is, nothing happens. If not, Python raises an **AssertionError** and stops. Each \`assert\` line is one row of our table.
- A **loop** repeats instructions. \`for bad_args in [...]:\` is a **for loop**: it runs the indented lines once for each item in the list, here once for each pair of bad inputs.
- \`divide(*bad_args)\` uses **unpacking**: the \`*\` splits the pair \`(7, 0)\` into two separate inputs, as if we'd typed \`divide(7, 0)\`.
- \`try:\` means *"attempt this, but be ready for an exception"*. \`except (ValueError, TypeError):\` catches those two kinds, and \`pass\` means *"do nothing, carry on"*. Getting an error here is **good**: it's what we wanted!
- \`else:\` runs only if **no** exception happened. That would mean divide silently accepted bad input, so we raise an AssertionError ourselves: a failed test.
- The last line runs all the tests. **No output at all means everything passed.** 🎉 (Silence is golden.)`,words:["assert","AssertionError","loop","for loop","unpacking","try","except","pass","else"],quiz:{q:"Suppose divide forgot its zero check and returned something silly for divide(7, 0) instead of raising. Which line would report the failure?",options:["The `raise AssertionError(...)` line in the else part","The first assert line","`pass`"],answer:0,why:"With no exception, the except part is skipped and the else part runs, raising AssertionError: the test fails, as it should. `pass` only runs when the expected exception DID happen."}},{emoji:"👀",title:"Reading your code is not checking it",explain:{what:"Tracing (a dry run) means running your code by hand on a real example, writing down every variable's value after each line.",how:"Make a table with a column per variable. Step through the code line by line with actual numbers, filling in each row, and compare the final result with the answer you expected.",why:"Reading shows what you meant; tracing shows what the code does. Off-by-one and pointer errors only appear as wrong values in specific rows, and finding them yourself impresses interviewers."},body:`You've written some code. You read it over. It looks right. Done? 🙅

Here's the problem: when you read **your own** code, your brain quietly fills in what you **meant** to write. It's like proofreading your own essay: you read the word you intended, not the typo that's actually there.

The fix is to **trace** it (also called a **dry run**): run the code by hand, with real numbers, writing down the value of every variable after every line, in a table. No computer needed, just you and a pen. Reading shows what you *meant*. Tracing shows what the code *does*.

Tracing catches two very common kinds of bug that reading misses:

- **Off-by-one errors**: a repeat runs one time too many or too few, or a position is one place out. \`< 5\` versus \`<= 5\` looks almost identical on the page.
- **Pointer errors**: a **pointer** is a variable that remembers a position in a list, like a finger resting on one item. If the finger moves at the wrong moment, or one step too far, the code looks fine but reads the wrong item.

Both kinds only show up as a **wrong number in one specific row** of your trace. You'd never spot them by staring at the code.

Two more reasons to trace in an interview:
1. It **demonstrates verification** (checking that your code really works), and interviewers grade that as its own item.
2. There's a huge difference between *you* saying *"oh, my repeat stops one early, let me fix that"* and the interviewer asking *"are you sure this handles the last pair?"* The first looks like a careful engineer. The second looks like someone who'd let bugs slip through. 🕵️`,words:["trace","dry run","off-by-one error","pointer","verification"],quiz:{q:"Why does re-reading your own code often miss bugs?",options:["Because code is too long to read","Because computers hide bugs from people","Because your brain sees what you meant to write, not what's actually there"],answer:2,why:"Like proofreading your own essay, you read your intention. Tracing with actual values forces you to see what each line really does."}},{emoji:"🧩",title:"Worked example, part 1: the problem and the code",explain:{what:"The example problem: find the largest sum of two neighbouring numbers, with a first attempt at the code.",how:"A variable best starts as the first pair's sum; a for loop moves a pointer i along the list and keeps the bigger of best and nums[i] + nums[i + 1].",why:"It's a realistic, short problem where the code looks right on reading, which makes it perfect for showing what a trace catches."},body:`Let's watch a candidate do all of this. The problem: **return the largest sum of two neighbouring numbers in a list.**

They agree an example with the interviewer: \`[1, 2, 3, 9]\`. The neighbouring pairs are:
- 1 + 2 = 3
- 2 + 3 = 5
- 3 + 9 = **12** ← the biggest, so the answer is 12.

They write:

\`\`\`python
def max_adjacent_sum(nums):
    best = nums[0] + nums[1]
    for i in range(len(nums) - 2):
        best = max(best, nums[i] + nums[i + 1])
    return best
\`\`\`

What each line means:

- **Line 1** creates a function that takes a list called \`nums\`.
- **Line 2** creates a variable \`best\` holding the sum of the first pair (index 0 and index 1). It's "the best sum seen so far".
- **Line 3** is a for loop. \`range(k)\` produces the whole numbers 0, 1, 2, ..., up to **but not including** k. So \`i\` is a pointer that walks through positions. Here k is \`len(nums) - 2\`.
- **Line 4**: \`max(x, y)\` gives back whichever is bigger. So this line says *"if the pair starting at position i beats best, it becomes the new best"*. \`nums[i + 1]\` is the item just after position i: its neighbour.
- **Line 5** hands back the best sum.

Reading it over, it looks perfectly sensible. \`len(nums) - 2\`... yes, something about pairs, minus two, seems right? 🤔

Hold that thought. Before saying "done", the candidate says:

> *"Let me trace this on our example, [1, 2, 3, 9], where we expect 12."*

Announcing the trace **and** the expected answer tells the interviewer exactly what's being checked. Next bite: the trace.`,words:["range","max"],quiz:{q:"What numbers does `range(3)` produce?",options:["1, 2, 3","0, 1, 2, 3","0, 1, 2"],answer:2,why:"range(k) starts at 0 and stops just BEFORE k. So range(3) gives 0, 1, 2. Expecting 3 to be included is the most common range mistake, and the root of many off-by-one bugs."}},{emoji:"🐞",title:"Worked example, part 2: the trace catches a bug",explain:{what:"Tracing max_adjacent_sum on [1, 2, 3, 9] row by row, which reveals that it returns 5 instead of 12.",how:"Write each iteration's i, pair sum and best in a table. The table shows i only reaching 1, so the last pair (3 and 9) is never checked. Changing range(len(nums) - 2) to range(len(nums) - 1) fixes it.",why:"The bug was invisible on reading and obvious in one row of the trace. Catching it yourself shows the interviewer exactly the verification habit they're grading."},body:'`nums` is `[1, 2, 3, 9]`, so `len(nums)` is 4 and the loop is `range(4 - 2)`, which is `range(2)`: `i` takes the values 0, then 1. Each pass through a loop is called an **iteration**. The candidate fills in a table:\n\n| Step | i | nums[i] + nums[i + 1] | best |\n|---|---|---|---|\n| line 2: `best = nums[0] + nums[1]` | – | – | 1 + 2 = **3** |\n| iteration 1 | 0 | 1 + 2 = 3 | max(3, 3) = **3** |\n| iteration 2 | 1 | 2 + 3 = 5 | max(3, 5) = **5** |\n| loop ends (range(2) is used up) | | | **5** |\n\nThe function returns **5**. But we expected **12**! 🚨\n\n> *"That returns 5, but we expected 12. The loop never reached i = 2, which is the pair 3 and 9. `range(len(nums) - 2)` stops one too early."*\n\nWhy? The last pair starts at index 2 (items 3 and 9). For `i + 1` to still be a real index, the biggest allowed `i` is `len(nums) - 2`, which is 2. Since `range` stops *before* its number, the range must be `range(len(nums) - 1)`, which is `range(3)`: 0, 1, 2.\n\nThis is a textbook **off-by-one error**. On reading, `- 2` looked plausible. Only the trace, with a real wrong number (5) in a real row, exposed it.\n\nThe fixed line is `for i in range(len(nums) - 1):`. Re-trace:\n\n| i | pair sum | best |\n|---|---|---|\n| start | – | 3 |\n| 0 | 3 | 3 |\n| 1 | 5 | 5 |\n| 2 | 3 + 9 = 12 | **12** ✅ |\n\nReturns 12. Correct, and the candidate found the bug themselves, which is the best possible outcome. 🏆',words:["iteration"],quiz:{q:"For a list of 6 numbers, how many neighbouring pairs are there, and so how many times should the fixed loop run?",options:["6","5","4"],answer:1,why:"Pairs start at indexes 0, 1, 2, 3, 4: that's 5 pairs, which is len(nums) − 1. The buggy version, range(len(nums) − 2), would run only 4 times and skip the last pair."}},{emoji:"🧱",title:"Worked example, part 3: edges and negatives",explain:{what:"Handling the edge cases of max_adjacent_sum: rejecting lists that are too short on purpose, and checking negatives.",how:"A len(nums) < 2 check raises a ValueError deliberately. best starts at the first pair's real sum, and a trace on [−5, −1, −8] confirms the answer −6.",why:"Starting best at 0 would return 0 for all-negative lists, a wrong answer that only a negatives test reveals. Returning 0 for 'no pair' would also be ambiguous, since 0 can be a real sum."},body:`The happy path works. Now the candidate walks the checklist:

> *"With one item, \`nums[1]\` doesn't exist, so this raises an IndexError by accident. Same for an empty list. There's no pair to sum, so there's no meaningful answer. That would be a caller mistake, so I'll raise a ValueError with a clear message. I won't return 0, because 0 could be confused with a real sum, like −3 + 3."*

Notice the reasoning: an **accidental** crash is replaced by a **deliberate** one, with a specific reason for not using a default.

\`\`\`python
def max_adjacent_sum(nums):
    if len(nums) < 2:
        raise ValueError("need at least two numbers")
    best = nums[0] + nums[1]
    for i in range(len(nums) - 1):
        best = max(best, nums[i] + nums[i + 1])
    return best

print(max_adjacent_sum([1, 2, 3, 9]))   # shows: 12
print(max_adjacent_sum([-5, -1, -8]))   # shows: -6
\`\`\`

- Lines 2 and 3 are new: \`<\` means *"is less than"*, so lists with 0 or 1 items are turned away on purpose.
- \`best\` starts as the **first real pair's sum**, not 0. Why does that matter? Watch the negatives test:

| Step | i | pair sum | best |
|---|---|---|---|
| start | – | −5 + −1 = −6 | −6 |
| iteration 1 | 0 | −6 | max(−6, −6) = −6 |
| iteration 2 | 1 | −1 + −8 = −9 | max(−6, −9) = −6 |

Returns −6, correct. 🎯 If \`best\` had started at 0, then \`max(0, −6)\` would be 0, and the function would proudly return **0**: a sum that doesn't exist in the list at all! Every sum here is below zero, so starting at zero quietly breaks it.

> *"That's why I didn't start best at 0."*

The negatives test from our checklist just paid for itself.`,words:["<"],quiz:{q:"If best started at 0 instead of the first pair's sum, what would max_adjacent_sum([-5, -1, -8]) return?",options:["0","-6","-9"],answer:0,why:"max(0, −6) is 0 and max(0, −9) is 0, so best never changes from 0. The function returns 0, which isn't a real pair sum. That's why best must start with a real pair."}},{emoji:"📏",title:"Evaluate: say how fast it is",explain:{what:"The Evaluate step: saying how the running time (time complexity) and extra memory (space complexity) grow with the input size, in Big-O.",how:"Count how many times each part runs for n items. A loop over all pairs runs n − 1 times, so O(n) time; a fixed number of variables means O(1) extra space.",why:"It's the last graded step of the interview, and it proves you understand how your code behaves at a billion items, not just on the four-number example."},body:`A popular six-step interview recipe is called **UMPIRE**: **U**nderstand the problem, **M**atch it to a known pattern, **P**lan, **I**mplement (write the code), **R**eview (check it as if a bug exists, which is the tracing we just did) and **E**valuate. Evaluate means one thing: **state the time and space complexity**.

- **Time complexity**: how the number of steps grows as the input grows.
- **Space complexity**: how much *extra* memory your code needs as the input grows.

Both are written in **Big-O** notation, where **n** stands for *"how many items are in the input"*:

- **O(n)**, said "O of n": the work grows in step with n. Twice the items, twice the work.
- **O(1)**, said "O of one": the amount stays the same, however big n gets.

**How** do you work it out? Count. For \`max_adjacent_sum\`:

| Part | How many times? | Work each time |
|---|---|---|
| the length check and first pair | once | a few steps |
| the loop | n − 1 times | one addition, one max |

For \`[1, 2, 3, 9]\` (n = 4) the loop ran 3 times. In general it runs n − 1 times, which grows in step with n, so time is **O(n)**. Now scale it:

| n | loop runs |
|---|---|
| 1,000 | 999 |
| 1 million | 999,999 |
| 1 billion | 999,999,999: about a billion additions, which a computer does in a second or two |

Extra memory: just \`best\` and \`i\`, two variables, whether the list holds 4 numbers or 4 billion. So space is **O(1)**.

> *"The loop runs n − 1 times with constant work each time, so O(n) time. I only keep two variables, so O(1) extra space."*

That sentence closes the problem cleanly. 🎬`,words:["UMPIRE","time complexity","space complexity","Big-O","n","O(n)","O(1)"],quiz:{q:"A function loops once over a list of n numbers and keeps a single running total. What's its time and space?",options:["O(n) time, O(1) space","O(1) time, O(n) space","O(n) time, O(n) space"],answer:0,why:"The loop does n steps, so O(n) time. The only extra memory is one total, which doesn't grow with n, so O(1) space. Mixing these two up is the common slip."}},{emoji:"🪤",title:"Traps beginners fall into",body:`Everyone falls into at least one of these. Now you'll see them coming:

1. **Testing only the happy path.** It *feels* like testing, but it probes one assumption. **Why it happens:** the easy example is what's in your head. **Fix:** for each assumption, write one test that breaks it.
2. **Declaring "done" after re-reading.** **Why:** your eyes see your intent. **Fix:** always trace the agreed example in a table of variable values.
3. **Skipping steps in the trace.** Writing *"and so on"* past the last iteration skips exactly the place where off-by-one bugs hide. **Fix:** trace the **last** iteration in full, every time.
4. **Accidental edge behaviour.** Code that crashes with IndexError on \`[]\` wasn't designed; it was forgotten. **Fix:** decide, then code the decision.
5. **Returning a default that could be a real answer.** Returning 0 for "no pair" is ambiguous when 0 is a genuine sum. **Fix:** raise an exception or return None instead.
6. **Inconsistent choices.** Raising for empty input in one function and returning None in its sister function confuses callers. **Fix:** pick one rule for the whole program.
7. **Starting a "best so far" at 0.** Breaks on all-negative input, as we saw. **Fix:** start with a real item from the data.
8. **Forgetting complexity at the end.** It's the last graded step. **Fix:** say time **and** space, every time. ⏱️`,words:[],quiz:{q:"A teammate returns 0 when there's 'no pair to sum'. What's the problem?",options:["0 is too small a number","Functions can't return 0","0 could also be a genuine answer, like −3 + 3, so the caller can't tell the cases apart"],answer:2,why:"A fallback should never look like a real result. Since 0 can be a real pair sum, the caller can't know whether 0 means 'answer' or 'no answer'. Raise or return None instead."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Verification is graded.** The coding scorecards at Google and Meta list it as its own item, and Meta's guidance tells candidates to find their own bugs. In Meta's coding rounds you often **can't run your code at all**, so tracing by hand is the *only* way to check it. Microsoft tells candidates to test boundaries and error cases before declaring a solution done.

**What to say, in order:**

1. *"Let me trace this on our example before I call it done."* Then actually fill in the table.
2. *"Edge cases: empty input, I'll raise a ValueError because there's no meaningful answer; single element, same; negatives, let me check one quickly."*
3. *"Time is O(n) because the loop runs n − 1 times; space is O(1) because I only keep two variables."*

**Follow-ups to expect, and how to answer:**

- *"What other tests would you write?"* Walk the checklist: empty, one, two, duplicates, negatives and zero, very large, wrong type.
- *"Why raise instead of returning None?"* Programmer error versus expected outcome: an empty list here is a caller mistake, not a normal result.
- *"What if the input were huge?"* Connect to complexity: O(n) on a billion items is about a billion steps, which is fine.
- *"Is there any input that breaks this?"* Careful: this is often a **hint** that there's a bug. Don't defend; trace again. 🔍

**The mindset:** an interviewer isn't hoping for perfect first-draft code. They're watching whether you'd **notice** your own mistakes before a user does.`,words:[],quiz:{q:"The interviewer asks, 'Is there any input that breaks this?' What's the best response?",options:[`"No, it's correct."`,"Treat it as a likely hint and trace again on an edge case","Start rewriting the whole solution from scratch"],answer:1,why:"That question often means they've spotted something. Calmly tracing an edge case shows verification and usually finds the issue. Insisting it's correct without checking is the trap."}},{emoji:"🏁",title:"Recap: break it before they do",body:`Look at what you can do now:

- 🧪 A **test case** is an input plus the output you expect. A test is only useful if it **could fail**.
- 🔁 50 ÷ 2 and 100 ÷ 4 share the **same happy path and the same assumptions**, so they can't find bugs in those assumptions.
- ➗ For divide, test **zero, negatives, floats versus integers, and non-numbers or missing values**. Each case probes a **different** way to break the code.
- 👥 **Users don't know your assumptions**, so inputs you never pictured will arrive.
- 📋 Checklist: normal, empty, one item, two items, duplicates, negatives and zero, very large, wrong type or missing.
- 👀 **Reading shows what you meant; tracing shows what the code does.** Off-by-one and pointer errors only appear when you track values step by step, and finding your own bug beats the interviewer finding it.
- 🤔 For bad or empty input, choose **raise** (programmer errors), **None** (expected "nothing found") or a **default** (natural answer), based on what the **caller** can handle. Justify it, apply it consistently, and **say it aloud**.
- 📏 Finish with **time and space complexity**.

Next up: the **✅ Check** step. You'll explain three of these ideas in your own words. Go break some code (on purpose)! 🔨`,words:[],quiz:{q:"Which is the best summary of good testing?",options:["Run the agreed example ten times","Each test should try a different way the code could break","Only test inputs the user is likely to type"],answer:1,why:"Repeating the same kind of test can only find one kind of bug. Variety, especially in edge cases, is what catches the bugs users would otherwise find."}}],glossary:[{term:"program",meaning:"A set of instructions that a computer follows to do a job, like an app or a calculator."},{term:"bug",meaning:"A mistake in a program that makes it behave differently from what was intended."},{term:"interview",meaning:"Here: a technical job interview, where you solve problems out loud while an engineer watches and asks questions."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language this course uses. It reads almost like English."},{term:"function",meaning:"A named, reusable mini-machine inside a program: it takes inputs, does a job, and hands back an output."},{term:"input",meaning:"A value you give to a function or program for it to work on."},{term:"output",meaning:"The result a function or program gives back after doing its job."},{term:"def",meaning:"The Python word that starts creating a function, as in def divide(a, b):"},{term:"variable",meaning:"A name that holds a value, like a labelled box. In best = 3, the variable best holds 3."},{term:"return",meaning:"Inside a function, hands a result back to whoever used the function, and stops the function."},{term:"/",meaning:"Python's normal division sign. It always gives a number with a decimal point: 6 / 2 is 3.0."},{term:"print",meaning:"A Python instruction that shows something on the screen, like print(2.5)."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"test case",meaning:"One specific input together with the output you expect, such as divide(10, 4) should give 2.5."},{term:"happy path",meaning:"The normal, friendly kind of input where nothing unusual happens."},{term:"assumption",meaning:"Something your code relies on without checking, such as 'the list is not empty' or 'b is not zero'."},{term:"user",meaning:"A real person who uses a program, usually without knowing how it was written."},{term:"integer",meaning:"A whole number with no decimal part, such as 2, 0 or -9."},{term:"float",meaning:"A number with a decimal point, such as 2.5 or 3.0."},{term:"string",meaning:'Text in a program, written inside quote marks, like "hello" or "10".'},{term:"None",meaning:"Python's special value meaning 'nothing here' or 'no answer'."},{term:"type",meaning:"The kind of a value: whole number, decimal number, text, and so on."},{term:"error",meaning:"A message the computer gives when an instruction can't be carried out, usually stopping the program."},{term:"//",meaning:"Python's floor division: divide, then round down to a whole number. 7 // 2 is 3, and -7 // 2 is -4."},{term:"floor division",meaning:"Dividing and then rounding down, towards the more negative side, to a whole number."},{term:"truncation",meaning:"Chopping off the decimal part of a number, so 3.5 becomes 3 and -3.5 becomes -3."},{term:"edge case",meaning:"An input at the boundary of what's allowed, such as an empty list, one item, zero or a huge amount."},{term:"list",meaning:"A collection of items kept in order, written in Python with square brackets, like [3, 1, 4]."},{term:"empty list",meaning:"A list with no items in it at all, written []."},{term:"duplicate",meaning:"A value that appears more than once, like the 5s in [5, 5, 5]."},{term:"memory",meaning:"Where a computer keeps the information it is working on. It is large but not unlimited."},{term:"exception",meaning:"Python's official 'something went wrong' signal, with a name such as ValueError or TypeError."},{term:"ZeroDivisionError",meaning:"The exception Python raises when you try to divide by zero."},{term:"TypeError",meaning:"The exception for using the wrong kind of value, such as dividing text by a number."},{term:"ValueError",meaning:"The exception for a value of the right kind that still makes no sense, such as an empty list where numbers are needed."},{term:"IndexError",meaning:"The exception for asking for a list position that doesn't exist, like position 5 of a 3-item list."},{term:"index",meaning:"An item's position number in a list, counting from 0. In [4, 1, 7], the 7 is at index 2."},{term:"crash",meaning:"When a program stops suddenly because of an exception that nothing dealt with."},{term:"raise",meaning:'To create an exception on purpose, written raise ValueError("message"). It stops the function with that signal.'},{term:"caller",meaning:"The piece of code that used your function and receives its answer."},{term:"programmer error",meaning:"A mistake by whoever used a function, such as giving it an input it was never meant to receive."},{term:"statistics.mean",meaning:"Python's built-in tool for working out an average. It raises an error if given an empty list."},{term:"default value",meaning:"A sensible fallback answer, such as 0 for the total of an empty list."},{term:"len",meaning:"A Python tool that counts the items in a list: len([4, 1, 7]) is 3."},{term:"==",meaning:"Python's 'is equal to' check. It answers true or false; a single = stores a value instead."},{term:"if",meaning:"Python's word for 'only do the indented lines below when this condition is true'."},{term:"isinstance",meaning:"A Python tool that checks a value's kind: isinstance(5, int) is true because 5 is a whole number."},{term:"int",meaning:"Python's name for the integer (whole number) type."},{term:"not",meaning:"Python's word that flips true to false and false to true."},{term:"or",meaning:"Python's word meaning 'either one is enough': the whole check is true if at least one side is true."},{term:"assert",meaning:"A Python line that checks something is true. If it isn't, it stops with an AssertionError."},{term:"AssertionError",meaning:"The exception raised when an assert check turns out to be false, meaning a test failed."},{term:"loop",meaning:"Code that repeats the same instructions several times, usually once for each item in a list."},{term:"for loop",meaning:"A loop written as for item in items: that runs the indented lines once for every item, in order."},{term:"unpacking",meaning:"Using * to split a group of values into separate inputs: divide(*(7, 0)) is the same as divide(7, 0)."},{term:"try",meaning:"Python's word for 'attempt these lines, but be ready in case an exception happens'."},{term:"except",meaning:"Follows try and says what to do if a particular kind of exception happens."},{term:"pass",meaning:"Python's word for 'do nothing here'. It fills a spot where a line is required."},{term:"else",meaning:"After try and except, the else lines run only if no exception happened."},{term:"trace",meaning:"Running code by hand with real values, writing down each variable's value after each line."},{term:"dry run",meaning:"Another name for a trace: working through code on paper instead of running it on a computer."},{term:"off-by-one error",meaning:"A bug where a repeat runs one time too many or too few, or a position is one place out."},{term:"pointer",meaning:"A variable that remembers a position in a list, like a finger resting on one item."},{term:"verification",meaning:"Checking that your code really works, for example by tracing it and testing edge cases."},{term:"range",meaning:"A Python tool that produces whole numbers from 0 up to, but not including, a given number: range(3) gives 0, 1, 2."},{term:"max",meaning:"A Python tool that gives back the biggest of its inputs: max(3, 5) is 5."},{term:"iteration",meaning:"One pass through a loop. A loop over 3 items has 3 iterations."},{term:"<",meaning:"Python's 'is less than' check: 1 < 2 is true."},{term:"UMPIRE",meaning:"A six-step interview recipe: Understand, Match, Plan, Implement, Review, Evaluate."},{term:"time complexity",meaning:"How the number of steps a piece of code takes grows as the input gets bigger."},{term:"space complexity",meaning:"How much extra memory a piece of code needs as the input gets bigger."},{term:"Big-O",meaning:"A short way of writing how work grows with input size, such as O(1) or O(n)."},{term:"n",meaning:"Shorthand for 'how many items are in the input'. A list of 8 numbers has n = 8."},{term:"O(n)",meaning:"'Linear time': the work grows in step with the number of items. Twice the items, twice the work."},{term:"O(1)",meaning:"'Constant': the amount of work or memory stays the same, however many items there are."}]};export{e as default};
