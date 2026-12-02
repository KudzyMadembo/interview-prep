const e={id:"debugging-method",unitId:"testing-debugging",order:3,title:"Debugging method: stack traces, bisecting and logging",summary:"Debugging is a procedure, not a mood: reproduce the bug, read the evidence, form one guess, test it with the cheapest experiment, and narrow the search by halving. This lesson teaches you to read a Python traceback from the bottom up, walk up the call stack to where the data first went wrong, use breakpoint() and pytest --pdb to inspect a program while it is paused, bisect inputs and commit history, and log with levels and context. You finish every fix with a regression test.",keyPoints:["Reproduce first, ideally as a failing test; a bug you cannot trigger on demand you cannot prove fixed.","Read a traceback bottom-up: the last line is the error, the frame just above it is where it happened, the frames above that are how the program got there.","The line that crashes is often not the line that is wrong; walk up the frames to where the data first became wrong.","One hypothesis at a time: change one thing, observe, then decide.","Bisecting halves the search space each step, so 10,000 rows need about 14 checks and a billion need about 30; git bisect does the same over commits.","breakpoint() pauses the program so you can inspect live variables and move up and down the stack; pytest --pdb opens the debugger exactly where a test fails.","Logging with levels and context (ids, counts) is the lasting replacement for print statements in real code."],body:"",resources:[{title:"Python tutorial: Errors and exceptions",url:"https://docs.python.org/3/tutorial/errors.html",type:"article",free:!0},{title:"Python docs: pdb, the Python debugger",url:"https://docs.python.org/3/library/pdb.html",type:"article",free:!0},{title:"Python Logging HOWTO",url:"https://docs.python.org/3/howto/logging.html",type:"article",free:!0},{title:"git-bisect documentation",url:"https://git-scm.com/docs/git-bisect",type:"article",free:!0}],video:{youtubeId:"J8uAiZJMfzQ",title:"Debugging Like A Pro",channel:"ByteByteGo"},check:[{q:"Read this aloud: a traceback ending in ZeroDivisionError at pricing.py line 12 inside checkout, called from main. Where do you look first and why is the fix probably not on line 12?",rubric:["Read bottom-up: the last line is the error, the frame above it is where it happened","len(prices) being zero means the cart was empty, so the real question is why the caller passed empty data","Walk up the frames to where the data first became wrong","Fix the cause and add validation or a regression test"]},{q:"A 10,000-row import fails somewhere. Describe how you would bisect it and what the same idea looks like applied to commit history.",rubric:["Split the input in half, test each half, and repeat on the failing half until one row remains","Halving gives logarithmic steps instead of inspecting every row","git bisect applies the same halving to commits between a known-good and known-bad version","Form one hypothesis per step and change one thing at a time"]},{q:"Explain when you would use breakpoint() over print statements, and what pytest --pdb gives you.",rubric:["breakpoint() drops you into pdb to inspect live variables and move up and down the stack","Prints require guessing in advance what to show and re-running","pytest --pdb opens the debugger at the exact point a test fails","Logging with levels and context is the durable alternative for production code"]}],bites:[{emoji:"💡",title:"The lights just went out",body:`The lights go out in one room of your house. You *could* start pulling up floorboards at random. 🔨

Or you could do what an electrician does:
1. Check the other rooms. Is it the whole house, or one circuit?
2. Look at the fuse box: read the evidence.
3. Form **one** guess: *"the bulb has blown."*
4. Test it cheaply: swap the bulb.
5. Wrong? **Halve** the problem: is it the switch, or the wiring?

An electrician is fast not because they're lucky, but because they follow the same steps every time.

Fixing software works the same way. **Code** is the instructions programmers write for a computer. A **bug** is a mistake in code that makes the program do the wrong thing, and to **debug** is to find and fix them. That job is called **debugging**. 🐛

Beginners change three things at once, run the program again, and hope. When it starts working, they don't know which change fixed it (and may have added a new bug). Experienced engineers follow a **procedure**, and each tool speeds up one step of it.

**By the end of this lesson you'll be able to:**
- read Python's crash report and know exactly where to look first,
- explain why the line that crashes is usually *not* the line that's wrong,
- pause a running program and inspect it live,
- find one bad row in 10,000 with about **14** checks (and in a billion with about 30!),
- and write log messages that will actually help someone at 3 a.m. 🌙`,words:["code","bug","debug","debugging"],quiz:{q:"A beginner changes three things at once and the bug disappears. What's the problem?",options:["Nothing, the bug is gone","They don't know which change fixed it, and one of the others may have added a new bug","Changing three things is always slower than one"],answer:1,why:"With three changes, you can't tell which one mattered. Change one thing at a time and every result teaches you something."}},{emoji:"🧭",title:"The seven-step procedure",explain:{what:"A fixed sequence of steps for finding any bug: reproduce, read the evidence, form one hypothesis, run the cheapest experiment, narrow, fix and prove, ask why.",how:"Each step feeds the next: a reliable reproduction gives evidence, evidence suggests one testable guess, a small experiment confirms or rules it out, and halving shrinks the search when you're wrong.",why:"Following the same steps every time beats luck. You never waste time on vague guesses, and every experiment tells you something definite."},body:`Debugging is a procedure, not a mood. Here are the seven steps; the rest of the lesson gives you a tool for each.

| Step | What you do | Electrician version |
|---|---|---|
| 1. **Reproduce** | Make the bug happen again *on demand*, with known inputs and steps | "Show me when it goes dark" |
| 2. **Read the evidence** | The error message, the crash report, the logs | Look at the fuse box |
| 3. **One hypothesis** | One specific, testable guess about the cause | "The bulb has blown" |
| 4. **Cheapest experiment** | The quickest check that confirms or rules out that one guess | Swap the bulb |
| 5. **Narrow** | Wrong guess? Cut the search space in half and repeat | Switch or wiring? |
| 6. **Fix and prove** | Fix the cause, show the bug is gone, check nothing else broke | Lights on, every room |
| 7. **Ask why** | What wrong assumption let it happen? Add a check that would catch it earlier | Why did the fuse blow? |

Two words to pin down:
- To **reproduce** a bug is to make it happen again whenever you like, like a mechanic asking you to make the strange noise again. A bug you can't trigger on demand is a bug you can't prove you've fixed.
- A **hypothesis** is one specific guess you can test, like *"the list is empty when it reaches line 2"*. Not *"something's wrong with the data"*: that's too vague to test.

The best way to reproduce is as a **test**: a small extra program that runs your code with the bad input and checks the answer. It fails now; after your fix, it should pass, which is your proof. ✅

**Golden rule for step 4:** change **one** thing at a time. Otherwise you can't tell which change mattered.`,words:["reproduce","hypothesis","test"],quiz:{q:"Which of these is a good hypothesis?",options:['"The prices list is empty when `average_price` is called"','"Something is wrong with the code"','"Computers are unreliable"'],answer:0,why:`A hypothesis must be specific enough to test with one quick experiment. You can check whether the list is empty in seconds; "something is wrong" can't be checked at all.`}},{emoji:"🍽️",title:"Functions calling functions: the call stack",explain:{what:"The call stack is Python's pile of functions that are currently running, each waiting for the one it called to finish.",how:"Every function call puts a new frame (which function, which line, its values) on top of the pile; every return takes the top frame off. Only functions still waiting are on the pile.",why:"Python's crash report is a snapshot of this pile at the moment of the crash, so understanding it tells you how the program got to the failing line."},body:"To read Python's crash reports, you need to know how a program keeps track of what it's doing.\n\nA **function** is a named recipe of instructions. In **Python** (the programming language this course uses) you create one with **`def`** and hand back an answer with **`return`**.\n\n```python\ndef tax(price):\n    return price // 10\n\ndef total(price):\n    return price + tax(price)\n\ndef main():\n    print(total(200))\n\nmain()\n```\n\n`//` divides and drops the remainder; **`print`** shows a value on the screen. Here `main` uses `total`, and `total` uses `tax`. Using a function is a **function call**, and whoever makes the call is the **caller**: `main` is the caller of `total`, and `total` is the caller of `tax`.\n\nWhile `tax` is working, `total` and `main` are **paused, waiting** for an answer. Python keeps track with the **call stack**: picture a pile of plates. 🍽️ Each call puts a plate on top; each `return` takes the top plate off. Each plate is called a **frame**, and it records which function is running, which line it's on, and its own values.\n\nTrace it:\n\n| Moment | Pile of frames (top = newest) |\n|---|---|\n| `main()` is called | main |\n| main calls `total(200)` | total ← main |\n| total calls `tax(200)` | tax ← total ← main |\n| tax returns 20 | total ← main |\n| total returns 220 | main |\n| main prints 220 and ends | (empty) |\n\nKey insight 🔑: once a function returns, its frame is **gone** from the pile. Remember that; it'll matter soon.",words:["function","Python","def","return","//","print","function call","caller","call stack","frame"],quiz:{q:"While `tax` is running in the example, which frames are on the call stack?",options:["Only tax","tax, total and main","main and tax"],answer:1,why:"`main` called `total`, which called `tax`. Both callers are paused, waiting for answers, so all three frames are on the pile, with tax on top."}},{emoji:"💥",title:"Exceptions: how errors travel",explain:{what:"An exception is Python's error report: it stops the function where something went wrong and travels back up through the callers.",how:"When an error happens, Python raises an exception. Each function on the call stack stops in turn unless some code catches it. If none does, the program crashes and prints a report.",why:"Because the exception passes through every waiting function, the crash report can list all of them, showing exactly how the program reached the error."},body:"When something goes wrong while a program runs (dividing by zero, say), Python creates an **exception**: an error report that stops the current function. Creating one is called **raising** it.\n\nAn exception doesn't just stop one function. It **travels back down the pile of plates**: it stops the function where it happened, then that function's caller, then *its* caller, and so on, unless some code along the way **catches** it (deals with it on purpose). If nobody catches it, the program crashes.\n\n```python\ndef tax(price):\n    return price // 0      # oops: dividing by zero\n\ndef total(price):\n    return price + tax(price)\n\ntotal(200)\n```\n\nWhat happens:\n\n| Step | Event |\n|---|---|\n| 1 | `total(200)` is called; it calls `tax(200)` |\n| 2 | `tax` attempts `200 // 0` and raises a **`ZeroDivisionError`** (Python's error for dividing by zero) |\n| 3 | `tax` stops; the error travels to `total`, which doesn't catch it, so `total` stops too |\n| 4 | Nobody catches it, so the program crashes and Python prints a report |\n\nThat report is the subject of the next bite, and it's the single most useful piece of evidence you'll ever get. 📜\n\nCommon exceptions you'll meet: `ZeroDivisionError`, **`ValueError`** (*\"this value isn't allowed\"*, such as turning `\"12O\"` into a number), and **`IndexError`** (asking a list for a position that doesn't exist).",words:["exception","raise","catch","ZeroDivisionError","ValueError","IndexError"],quiz:{q:"`main` calls `a`, which calls `b`. `b` raises an exception and nothing catches it. What happens?",options:["Only `b` stops; `a` and `main` carry on","`b`, then `a`, then `main` all stop, and the program crashes","Python fixes the error automatically"],answer:1,why:"An uncaught exception travels back through every caller, stopping each in turn, until it reaches the top and the program crashes with a report."}},{emoji:"🍎",title:"The suspect: a three-file price program",explain:{what:"A three-file program that reads price lines, keeps the valid prices, and averages them.",how:"`load_prices` splits each line at the comma and keeps the price if `isdigit()` says it's all digits; `average_price` divides the sum by the count; `main` connects them.",why:"It's small enough to understand completely, yet its bug shows the most important debugging lesson: where a program crashes is not always where it's wrong."},body:'Here\'s a small program spread across three **files** (named documents saved on the computer). It reads price lines like `"apple, 120"` and works out the average.\n\n```python\n# cart.py\ndef load_prices(lines):\n    prices = []\n    for line in lines:\n        name, cents = line.split(",")\n        if cents.isdigit():\n            prices.append(int(cents))\n    return prices\n```\n\n```python\n# pricing.py\ndef average_price(prices):\n    return sum(prices) / len(prices)\n```\n\n```python\n# app.py\nfrom cart import load_prices\nfrom pricing import average_price\n\ndef main():\n    lines = ["apple, 120", "bread, 250"]\n    prices = load_prices(lines)\n    print("average:", average_price(prices))\n\nmain()\n```\n\nLine by line, `cart.py`:\n- `prices = []` makes an empty **list** (an ordered collection in square brackets) and stores it in a **variable** (a name that holds a value) called `prices`.\n- `for line in lines:` is a **for loop**: it repeats the indented lines once for each item.\n- Each line is a **string** (a piece of text). `line.split(",")` cuts it at the comma: `"apple, 120"` becomes `"apple"` and `" 120"`. `.split` is a **method**: a function that belongs to a value and is called with a dot.\n- `cents.isdigit()` answers **`True`** if every character is a digit, otherwise **`False`**.\n- If so, `int(cents)` turns the text into a whole number (an **integer**) and **`append`** adds it to the end of the list.\n\n`pricing.py`: **`sum`** adds the list up and **`len`** counts its items; `/` divides.\n\n`app.py`: **`import`** brings in functions from the other files. `main` passes in two lines, gets the prices, and prints the average.\n\nExpected output: the average of 120 and 250, which is **185**. Actual output: a crash. 💥 Let\'s read the evidence.',words:["file","list","variable","for loop","string","method","True","False","integer","append","sum","len","import"],quiz:{q:'What does `"bread, 250".split(",")` give?',options:['`"bread"` and `"250"`','`"bread"` and `" 250"` (with a space at the front)','`"bread, 250"`'],answer:1,why:"split cuts exactly at the comma and keeps everything else, including the space after the comma. That little space is about to matter a lot. 👀"}},{emoji:"📜",title:"Reading a traceback from the bottom up",explain:{what:"A traceback is Python's printed snapshot of the call stack at the moment an uncaught exception crashed the program.",how:"It lists frames oldest first and newest last, then the error. Read it bottom-up: the last line says what went wrong, the frame above says where, and the frames above that say how the program got there.",why:"It turns a crash into precise evidence (file, line, function and error type), which is step 2 of the procedure: read the evidence."},body:`Running \`python app.py\` prints this (folder names shortened):

\`\`\`text
Traceback (most recent call last):
  File "app.py", line 9, in <module>
    main()
  File "app.py", line 7, in main
    print("average:", average_price(prices))
                      ^^^^^^^^^^^^^^^^^^^^^
  File "pricing.py", line 2, in average_price
    return sum(prices) / len(prices)
           ~~~~~~~~~~~~^~~~~~~~~~~~~
ZeroDivisionError: division by zero
\`\`\`

This is a **traceback** (also called a **stack trace**): Python's report of the call stack at the moment of the crash. Each \`File ..., line ..., in ...\` pair is one frame: oldest at the top, newest at the bottom. *"Most recent call last"* says exactly that.

**Read it from the bottom up:**

| Read | It says | Meaning |
|---|---|---|
| 1st: last line | \`ZeroDivisionError: division by zero\` | **What** went wrong |
| 2nd: frame just above | \`pricing.py\`, line 2, in \`average_price\` | **Where** it happened. The \`^\` marker points at the exact division |
| 3rd: frames above that | \`<module>\` called \`main\` (line 9); \`main\` called \`average_price\` (line 7) | **How** the program got there |

\`<module>\` means *"the top level of the file"*: the code that isn't inside any function, here the final \`main()\` line.

Why bottom-up? The top is the oldest call, usually just *"the program started"*, which is never interesting. The bottom is where the action is. Beginners read from the top, get lost in setup code, and miss the one line that matters. 🎯

One more tip: if you see two tracebacks joined by *"During handling of the above exception, another exception occurred"*, the **first** one is usually the real cause; the second happened while trying to cope with it.`,words:["traceback","stack trace","<module>"],quiz:{q:"In a traceback, where do you find the line where the error actually happened?",options:["The first frame at the top",'In the heading "Traceback (most recent call last)"',"The frame just above the final error line"],answer:2,why:"Frames are listed oldest first, so the newest frame (where the error was raised) sits at the bottom, directly above the error message."}},{emoji:"🕵️",title:"The crash site is innocent",explain:{what:"The line that crashes is often just where bad data was used, not where it was created.",how:"Ask what the error implies about the data (division by zero means an empty list), then walk up the frames to the caller that supplied it, and keep going, even into functions that already returned, until you find where the data first went wrong.",why:"Fixing the crash line only hides the symptom. Finding where the data went wrong fixes the cause, so the bug can't pop up somewhere else later."},body:'The evidence says: division by zero in `pricing.py` line 2. So should we fix line 2? 🤔\n\nThink about what division by zero *means*. `sum(prices) / len(prices)` divides by `len(prices)`. That was 0. So **the list was empty**. Is line 2 wrong? Not really: it does exactly what it says. The real question is:\n\n> **Why did the caller pass an empty list?**\n\nSo we **walk up the frames** to find where the data first went wrong:\n\n| Frame | What we learn |\n|---|---|\n| `average_price` (crash site) | `prices` is empty. Innocent: it was handed bad data |\n| `main` (one frame up) | got `prices` from `load_prices(lines)`, and `lines` has two lines in it |\n| `load_prices` | **not in the traceback at all!** |\n\nWhy is `load_prices` missing? Remember the plates: it had already **finished and returned** before the crash, so its frame was gone. 🍽️ That\'s very common: the function that *made* the bad data is often long gone by the time something trips over it.\n\nHypothesis: *"`load_prices` returned an empty list."* Look closely: `"apple, 120".split(",")` gives `" 120"`, with a **leading space**. A space isn\'t a digit, so `" 120".isdigit()` is `False`, and every price is **silently skipped**.\n\nThe crash happened in `pricing.py`. The bug lives in `cart.py`. 🎭\n\nThis is the most important idea in the lesson. Wrapping the division in an error-catcher would hide the symptom and leave the real bug in place. **The crash is where bad data was used; the bug is where it was made.**',quiz:{q:"Why doesn't `load_prices` appear in the traceback?",options:["Because it had already returned, so its frame was off the call stack when the crash happened","Because it's in a different file","Because tracebacks only show two frames"],answer:0,why:"A traceback shows only the frames still on the pile at the moment of the crash. `load_prices` finished earlier and handed back its (empty) list, so its frame was gone."}},{emoji:"⏸️",title:"Pause the program: breakpoint() and pdb",explain:{what:"`breakpoint()` pauses your program at that line and opens pdb, Python's debugger, so you can inspect it live.",how:"When execution reaches the line, Python stops and shows a (Pdb) prompt. You type commands like `p prices` to see any value or expression, then continue, step, or quit.",why:"Unlike print statements, you don't have to guess in advance what to look at or rerun the program for each new question, so confirming a hypothesis takes one run."},body:`To confirm the hypothesis, you *could* add \`print\` lines. But you'd have to guess in advance what to print, run again, guess again... 🔁

A **debugger** is better: a tool that **pauses** a running program so you can look at its values, run it one line at a time and move between frames. Python's built-in debugger is called **pdb**. You mark where to pause with a **breakpoint**, by writing **\`breakpoint()\`** on that line:

\`\`\`python
# app.py with a breakpoint
from cart import load_prices
from pricing import average_price

def main():
    lines = ["apple, 120", "bread, 250"]
    prices = load_prices(lines)
    breakpoint()
    print("average:", average_price(prices))

main()
\`\`\`

When Python reaches \`breakpoint()\`, it stops and shows a **prompt**, \`(Pdb)\`: a marker where it waits for you to type a command. A real session (you type what comes after \`(Pdb)\`):

\`\`\`text
> app.py(8)main()
-> print("average:", average_price(prices))
(Pdb) p lines
['apple, 120', 'bread, 250']
(Pdb) p prices
[]
(Pdb) p lines[0].split(",")
['apple', ' 120']
(Pdb) p " 120".isdigit()
False
\`\`\`

Reading it:
- The first two lines say where we're paused: \`app.py\`, line 8, in \`main\`, about to run the print.
- \`p\` means *"print the value of this"*. \`lines[0]\` means the first item of the list (positions count from 0).
- Four commands confirm the whole story: the input has two lines ✅, the result is empty ✅, splitting leaves a leading space ✅, and \`isdigit\` rejects it ✅.

With print statements, that would have been several edit-and-rerun rounds. With the debugger: one run, four questions. 🎯`,words:["debugger","pdb","breakpoint","breakpoint()","prompt"],quiz:{q:"At the `(Pdb)` prompt, what does `p prices` do?",options:["Prints the current value of `prices`","Pauses the program","Deletes `prices`"],answer:0,why:'`p` means print the value of an expression. You can ask about any variable or even run small expressions like `p " 120".isdigit()`.'}},{emoji:"🎛️",title:"Driving the debugger (and when to use it)",explain:{what:"pdb commands let you print values, step through lines, and climb up and down the call stack while the program is paused.",how:"Use p to print, n and s to step over or into lines, c to continue, w to show the stack, and u and d to move between a function's frame and its caller's.",why:"Moving between frames lets you follow bad data upwards to where it was made, which print statements can't do without editing and rerunning."},body:"The pdb commands worth memorising (each is the first letter of its name):\n\n| Command | Meaning |\n|---|---|\n| `p expr` | **p**rint the value of an expression |\n| `pp expr` | **p**retty-**p**rint: nicer layout for big lists |\n| `n` | run the **n**ext line, without going inside functions it calls |\n| `s` | **s**tep *into* the function called on this line |\n| `c` | **c**ontinue running until the next breakpoint or the end |\n| `l` | **l**ist the code around the current line |\n| `w` | **w**here am I? Show the call stack |\n| `u` / `d` | move **u**p to the caller's frame / **d**own again |\n| `q` | **q**uit |\n\n`u` and `d` are the superpower. 🦸 They let you climb to the caller's frame and inspect *its* values: exactly the \"walk up the frames\" move from earlier, done live.\n\n**Which tool when?**\n\n| Situation | Best tool | Why |\n|---|---|---|\n| A quick five-minute look, and you know exactly what to check | `print` | Simple, no setup |\n| You don't know yet what to look at | `breakpoint()` | Ask any question, no rerun |\n| The interesting data is in a caller's frame | `breakpoint()` + `u` | Prints can't climb the stack |\n| Rerunning is slow (a long job) | `breakpoint()` | One run instead of many |\n| Code running for real users | **logging** (coming up) | Nobody can sit at a debugger on a live system |\n\nThe core trade-off: **prints make you guess in advance** what to show, then rerun for every new guess. The debugger lets you ask anything, while the program is paused. ⏸️",quiz:{q:"You're paused inside `average_price` and want to see the values in the function that called it. Which command?",options:["`c`","`u`","`q`"],answer:1,why:"`u` moves up one frame to the caller, where you can `p` its values. `c` would just continue running, and `q` would quit."}},{emoji:"🧪",title:"pytest --pdb: debug the exact moment a test fails",explain:{what:"`pytest --pdb` runs your tests and, when one fails, opens the debugger right at the failing line.",how:"pytest catches the failure, then starts pdb in the frame where it happened, with all values still in place. You can print them, climb with u, and try experiments.",why:"You inspect the exact moment of failure without adding breakpoint() lines or recreating the input by hand, so one run can confirm or kill a hypothesis."},body:'**pytest** is the most popular Python tool for running tests. Add the **flag** `--pdb` (an extra option typed after a command) and pytest opens the debugger **at the exact point a test fails**, with every value from that moment still alive. This is called **post-mortem debugging** ("after death"): you inspect the program right where it crashed.\n\nSay we have a test that calls `average_price(load_prices(...))`. Running `pytest --pdb`:\n\n```text\nE       ZeroDivisionError: division by zero\n\npricing.py:2: ZeroDivisionError\n>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> entering PDB >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>\n> pricing.py(2)average_price()\n-> return sum(prices) / len(prices)\n(Pdb) p prices\n[]\n(Pdb) u\n> test_pricing2.py(6)test_average_of_loaded_prices()\n-> assert average_price(prices) == 185\n(Pdb) p load_prices(["apple,120"])\n[120]\n```\n\nStep by step:\n1. The test failed with ZeroDivisionError, so pytest dropped us into pdb **inside** `average_price`, on the crashing line.\n2. `p prices` → `[]`: empty, as suspected.\n3. `u` climbs one frame, into the test itself.\n4. Experiment: try `load_prices` on a line **without** a space after the comma. Result: `[120]`. It works! 🎉\n\nOne experiment confirmed the hypothesis: the space is the culprit. No editing, no rerunning, no `breakpoint()` lines to remember to delete.\n\nWhy is this so handy? Tests often fail on inputs that are awkward to recreate by hand. `--pdb` hands you the exact failing moment on a plate. 🍽️',words:["pytest","flag","--pdb","post-mortem debugging"],quiz:{q:"What does `pytest --pdb` give you that a normal pytest run doesn't?",options:["Faster tests","A debugger session opened at the exact point a test fails, with its values still alive","Automatic bug fixes"],answer:1,why:"Normal pytest just reports the failure. With `--pdb`, you're dropped into pdb right there and can inspect everything, including callers' frames with `u`."}},{emoji:"🔧",title:"Fix the cause, prove it with a test",explain:{what:"Fix the real cause (the stray space), add loud checks for bad data, and prove the fix with a test that failed before and passes after.",how:"Write a test reproducing the bug and see it fail. Then strip spaces, raise a clear ValueError for malformed lines and empty lists, and rerun: the test passes and stays as a regression test.",why:"A fix without a failing-then-passing test is a hope, not a proof. Loud checks make future bad data fail at the point it enters, with a message that names the problem."},body:`Before changing any code, write a test that **reproduces** the bug:

\`\`\`python
# test_pricing.py
from cart import load_prices

def test_prices_with_space_after_comma_are_loaded():
    assert load_prices(["apple, 120", "bread, 250"]) == [120, 250]
\`\`\`

**\`assert\`** means *"this must be true"*; if it's false, the test fails. Real output before the fix:

\`\`\`text
>       assert load_prices(["apple, 120", "bread, 250"]) == [120, 250]
E       assert [] == [120, 250]
1 failed in 0.01s
\`\`\`

Red, for the right reason: we got \`[]\`. Now fix the **cause**, and make bad data fail **loudly** instead of silently:

\`\`\`python
# cart.py (fixed)
def load_prices(lines):
    prices = []
    for line in lines:
        name, cents = line.split(",")
        cents = cents.strip()            # " 120" becomes "120"
        if not cents.isdigit():
            raise ValueError(f"bad price in line {line!r}")
        prices.append(int(cents))
    return prices
\`\`\`

\`\`\`python
# pricing.py (fixed)
def average_price(prices):
    if not prices:
        raise ValueError("no prices to average")
    return sum(prices) / len(prices)
\`\`\`

- **\`strip()\`** removes spaces from both ends of a string. That's the actual fix.
- \`raise ValueError(...)\` replaces the silent skip. A malformed line now produces an error that **names the line** (the \`f"...{line!r}"\` text slots the line in, with quotes), instead of vanishing and causing a confusing crash two functions later.
- \`if not prices:\` is true when the list is empty. If that ever happens again, the message says what's actually wrong (*"no prices to average"*), not *"division by zero"*.

Run the tests: \`2 passed\`. 🟢 The test stays in the suite forever as a **regression test**: a test that stops a fixed bug from ever coming back.

Step 7, *ask why*: the root cause was **silently skipping bad data**. The fix adds a loud check where bad data enters. 📣`,words:["assert","strip","regression test"],quiz:{q:'Why is `raise ValueError(f"bad price in line {line!r}")` better than silently skipping bad lines?',options:["It makes the program faster","It fails right where bad data enters, with a message naming the exact line","It fixes the bad line automatically"],answer:1,why:"Silent skipping let the empty list travel on and crash two functions later with a misleading message. Failing loudly at the entry point puts the error next to its cause."}},{emoji:"✂️",title:"Bisecting: the higher-or-lower trick",explain:{what:"Bisecting finds a problem by repeatedly cutting the search space in half and keeping the half that still contains it.",how:"Test the first half. If it shows the problem, keep it; otherwise keep the other half. Repeat on what's left until a single item remains.",why:"Each check halves the work left, so even huge searches take only a handful of checks: about 14 for 10,000 rows."},body:`Sometimes there's no helpful traceback, or the problem is buried in a mountain of data. Then you **bisect**: split the search space in half, check which half contains the problem, throw the other half away, and repeat.

You know this game. 🎮 *"I'm thinking of a number from 1 to 100. Higher or lower?"* The smart player always guesses the **middle**:

| Guess | Answer | Still possible |
|---|---|---|
| 50 | lower | 1 to 49 (49 numbers) |
| 25 | higher | 26 to 49 (24) |
| 37 | lower | 26 to 36 (11) |
| 31 | higher | 32 to 36 (5) |
| 34 | lower | 32 to 33 (2) |
| 32 | correct! 🎉 | |

Six guesses, out of 100 possibilities. Every guess throws away **half** of what's left.

Debugging version: a **10,000-row** import (a job that reads in 10,000 lines of data) crashes somewhere, and the error doesn't say which row. Checking rows one at a time could take 10,000 checks. Instead:

1. Run the import on rows 0 to 4,999. Does it fail?
2. If yes, the bad row is in that half. If no, it's in rows 5,000 to 9,999.
3. Repeat on the half that's still suspect, until **one row** is left.

That takes about **14** checks instead of 10,000. 🤯

**Two rules that make halving work:**
- Each check must mean **only** *"the problem is or isn't in this half"*. So change nothing else between runs: one hypothesis per step.
- It assumes **one** bad row. If there might be several, find one, fix or remove it, and bisect again.`,words:["bisect"],quiz:{q:"You bisect 10,000 rows. After the first check, how many rows are still suspect?",options:["9,999","5,000","100"],answer:1,why:"One check rules out a whole half. 10,000 ÷ 2 = 5,000 rows are left, then 2,500, then 1,250, and so on."}},{emoji:"🔎",title:"Worked example: find the bad row in code",explain:{what:"A short script that bisects 10,000 rows to find the one with a bad price.",how:"Two markers, lo and hi, surround the suspect range. Each round it tests the left half with try/except: if that half fails, hi moves to the middle; if not, lo does. It stops when one row is left.",why:"Writing the halving as code makes it automatic and repeatable, and it's the same idea git bisect and the guessing game use."},body:'Here\'s a script that bisects automatically:\n\n```python\ndef import_rows(rows):\n    for row in rows:\n        name, cents = row.split(",")\n        int(cents)                      # raises ValueError on a bad number\n\nrows = [f"item{i},{i * 10}" for i in range(10_000)]\nrows[6203] = "item6203,12O"             # letter O instead of zero\n\ndef fails(chunk):\n    try:\n        import_rows(chunk)\n        return False\n    except ValueError:\n        return True\n\ndef find_bad_row(rows):\n    lo, hi = 0, len(rows)               # the bad row is somewhere in rows[lo:hi]\n    step = 0\n    while hi - lo > 1:\n        mid = (lo + hi) // 2\n        step += 1\n        if fails(rows[lo:mid]):\n            hi = mid                    # bad row is in the left half\n        else:\n            lo = mid                    # left half is clean, so it is on the right\n        print(f"step {step:2}: now searching rows {lo}..{hi - 1}")\n    return lo\n\nbad = find_bad_row(rows)\nprint("bad row:", bad, repr(rows[bad]))\n```\n\nBlock by block:\n- `import_rows` stands in for the real importer: `int(cents)` raises ValueError if the price isn\'t a number.\n- The `rows = [...]` line builds 10,000 good rows (`"item0,0"`, `"item1,10"`...); `range(10_000)` counts 0 to 9,999. Then we plant one bad row at position 6,203: `12O` has a **letter O**. 😈\n- `fails(chunk)` uses **`try`** / **`except`**: *"try this; if a ValueError happens, catch it here instead of crashing"*. It answers True if that chunk blew up.\n- `find_bad_row` keeps two markers, `lo` and `hi`, with the promise *"the bad row is somewhere from lo up to, but not including, hi"*.\n- A **while loop** repeats while more than one row is left. `mid` is the halfway point.\n- `rows[lo:mid]` is a **slice**: the rows from position `lo` up to (not including) `mid`, the left half.\n- Left half fails? The bad row is there, so `hi` moves down to `mid`. Otherwise, it\'s on the right, so `lo` moves up to `mid`.\n- The `print(f"...")` line uses an **f-string**: text with values slotted in where the curly brackets are.',words:["try","except","while loop","slice","f-string"],quiz:{q:"Suppose `lo = 5000`, `hi = 7500`, and the left half `rows[5000:6250]` fails. What happens?",options:["`lo` becomes 6250","`hi` becomes 6250","The search restarts from 0"],answer:1,why:"The bad row is in the left half, so we keep it by moving `hi` down to the middle, 6250. The range is now 5000 to 6249."}},{emoji:"📉",title:"Counting the checks: why 14, and why 30 for a billion",explain:{what:"The number of bisecting checks equals how many times you can halve n before reaching 1, called log2(n).",how:"Each check halves the suspect range: 10,000 → 5,000 → ... → 1 takes 14 halvings. Since 2 multiplied by itself 30 times is about a billion, a billion rows need only about 30 checks.",why:"This O(log n) growth means bisecting stays fast however big the data gets. Doubling the input adds just one check, instead of doubling the work."},body:`Real output of the script:

\`\`\`text
step  1: now searching rows 5000..9999
step  2: now searching rows 5000..7499
step  3: now searching rows 5000..6249
step  4: now searching rows 5625..6249
step  5: now searching rows 5937..6249
step  6: now searching rows 6093..6249
step  7: now searching rows 6171..6249
step  8: now searching rows 6171..6209
step  9: now searching rows 6190..6209
step 10: now searching rows 6200..6209
step 11: now searching rows 6200..6204
step 12: now searching rows 6202..6204
step 13: now searching rows 6203..6204
step 14: now searching rows 6203..6203
bad row: 6203 'item6203,12O'
\`\`\`

Step 1 tested rows 0 to 4,999: clean, so the bad row is in 5,000 to 9,999. Step 2 tested 5,000 to 7,499: failed, so we kept that half. The suspect range shrinks: 10,000 → 5,000 → 2,500 → 1,250 → 625 → 313 → 157 → 79 → 39 → 20 → 10 → 5 → 3 → 2 → 1. **Fourteen checks.** ✅

What we're counting: calls to \`fails\`. Each one halves what's left, so the number of checks is *how many times you can halve n before reaching 1*. Mathematicians call that the **logarithm** (base 2) of n, written \`log2(n)\`. Programmers describe how work grows with **Big-O** notation, and work that grows like a logarithm is **O(log n)**:

| Rows (n) | One by one | Bisecting |
|---|---|---|
| 1,000 | up to 1,000 checks | about 10 |
| 10,000 | up to 10,000 | about 14 |
| 1 million | up to 1 million | about 20 |
| 1 billion | up to 1 billion | about **30** 🤯 |

Doubling the data adds just **one** more check.

Small print: each check here also re-imports up to half the rows, so the total rows processed is about 2 × n in the worst case (5,000 + 2,500 + 1,250 + ... adds up to just under 10,000). Still far less than re-reading everything 14 times.

The same halving works elsewhere too. **Bisect the code path**: skip half the steps of a long job; does the bug survive? And **bisect history**, which is next.`,words:["logarithm","Big-O","O(log n)"],quiz:{q:"Roughly how many bisecting checks to find one bad record among 1,000,000?",options:["About 20","About 1,000","About 500,000"],answer:0,why:"Halve a million about 20 times and you reach 1 (2 multiplied by itself 20 times is 1,048,576). Doubling to 2 million would need just one more check."}},{emoji:"🕰️",title:"git bisect: halving the history",explain:{what:"git bisect applies halving to a project's history to find the first commit that introduced a bug.",how:"You mark one known-good and one known-bad commit. Git switches to the middle commit; you test it and say good or bad; Git halves the range and repeats until one commit is left. `git bisect run` automates the testing.",why:"Instead of reading dozens of changes, you test about log2(n) of them, and you end up looking at exactly the change that broke things."},body:`Your tests passed last Tuesday and fail today, and **40 changes** were saved in between. Which one broke things?

**Git** is a tool that records the history of a project's code, a kind of **version control** (keeping every past version so you can go back). Each saved snapshot is a **commit**, identified by a short code like \`a1b2c3d\`. **\`git bisect\`** does the higher-or-lower game over commits:

\`\`\`text
git bisect start
git bisect bad HEAD              # the current version is broken
git bisect good a1b2c3d          # last Tuesday's commit was fine
# Git checks out a commit in the middle. Run your test, then tell Git:
git bisect good                  # or: git bisect bad
# ...repeat until Git prints "<commit> is the first bad commit"
git bisect reset                 # return to where you started
\`\`\`

\`HEAD\` means *"the commit you're on right now"*. You give Git one known-good and one known-bad commit; it switches your code to the commit halfway between, you test it and report back.

Traced by hand, numbering the commits 1 to 40, with the bug arriving in commit 27 (Git's exact middle choice can differ by one):

| Step | Still suspect | Git picks | Test | You type |
|---|---|---|---|---|
| 1 | 1 to 40 | 20 | passes | \`git bisect good\` |
| 2 | 21 to 40 | 30 | fails | \`git bisect bad\` |
| 3 | 21 to 30 | 25 | passes | \`git bisect good\` |
| 4 | 26 to 30 | 28 | fails | \`git bisect bad\` |
| 5 | 26 to 28 | 27 | fails | \`git bisect bad\` |
| 6 | 26 to 27 | 26 | passes | \`git bisect good\` |

Only commit 27 is left: **six** tests instead of forty, because \`log2(40)\` is a little over 5. 🎯

Got a command that reports success or failure? \`git bisect run pytest -x tests/test_pricing.py\` runs the whole search **automatically** while you get a coffee. ☕`,words:["Git","version control","commit","git bisect","HEAD"],quiz:{q:"There are 1,000 commits between a good and a bad version. About how many tests will git bisect need?",options:["About 10","About 500","1,000"],answer:0,why:"Halve 1,000 about 10 times and you reach 1 (2 multiplied by itself 10 times is 1,024). Same maths as the rows."}},{emoji:"📝",title:"Logging: evidence that's there before you need it",explain:{what:"Logging records timestamped, levelled messages about what a program does, so evidence exists before anyone knows there's a bug.",how:"You set a minimum level and a format once. Then the code calls log.info, log.warning, log.exception and so on at important points; messages below the minimum level are hidden.",why:"You can't debug a live system by adding prints after it crashed. Logs with levels give lasting evidence, and you can turn detail up or down without editing code."},body:`\`print\` is fine for a five-minute investigation, but wrong for code that real users rely on. You can't add prints to a **server** (a computer that runs a program for other people, all day) that crashed an hour ago. The evidence must already exist.

**Logging** means recording timestamped messages about what a program is doing, using Python's **\`logging\`** tool. Each message has a **log level** saying how important it is:

| Level | Use it for |
|---|---|
| \`DEBUG\` | fine detail, normally hidden |
| \`INFO\` | normal events ("checkout started") |
| \`WARNING\` | something odd but survivable |
| \`ERROR\` | something failed |
| \`CRITICAL\` | the program can't continue |

\`\`\`python
import logging

logging.basicConfig(level=logging.INFO,
                    format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger("checkout")

def checkout(cart_id, prices):
    log.info("checkout start cart=%s items=%d", cart_id, len(prices))
    if not prices:
        log.warning("empty cart at checkout cart=%s", cart_id)
        return 0
    log.debug("prices=%s", prices)          # hidden unless level is DEBUG
    try:
        return sum(prices) // len(prices)
    except TypeError:
        log.exception("bad price data cart=%s", cart_id)
        raise

checkout("c-81", [120, 250])
checkout("c-82", [])
\`\`\`

- \`basicConfig\` sets the minimum level shown (INFO, so DEBUG lines are hidden) and the layout: time, level, name, message.
- \`getLogger("checkout")\` makes a named logger, so you can tell which part of the program wrote each line.
- \`log.info(...)\`: a normal event. \`%s\` and \`%d\` are slots filled by the values after the message (\`%d\` for whole numbers).
- \`log.warning\`: odd but survivable.
- \`log.exception\`, used inside \`except\`, records the message **plus the full traceback**; \`raise\` then passes the error on so it isn't swallowed.

Real output:

\`\`\`text
2026-12-02 05:50:39,616 INFO checkout: checkout start cart=c-81 items=2
2026-12-02 05:50:39,616 INFO checkout: checkout start cart=c-82 items=0
2026-12-02 05:50:39,616 WARNING checkout: empty cart at checkout cart=c-82
\`\`\`

No DEBUG line, because the level is INFO. Turn the level down to DEBUG and you see more, without changing any other code. 🎚️`,words:["server","logging","log level"],quiz:{q:"The level is set to INFO. Which of these messages will NOT appear?",options:["`log.warning(...)`","`log.info(...)`","`log.debug(...)`"],answer:2,why:"INFO is the minimum shown, and DEBUG is below it, so debug messages are hidden. INFO, WARNING, ERROR and CRITICAL all appear."}},{emoji:"🌙",title:"Log lines that help at 3 a.m.",explain:{what:"Useful log lines carry context (ids, counts, values) and are written at key points like requests, outside calls and decisions.",how:"Use log.exception inside except blocks to keep the traceback, put identifying values in the message, re-raise errors instead of hiding them, and tag lines with a request id in larger systems.",why:"When something breaks in production you can't pause it or add prints. Good logs let someone find the exact failing case quickly, even at 3 a.m."},body:`A log is only useful if someone half-asleep can act on it. Two habits make the difference.

**1. Include context.** Ids, counts, the value that mattered.

| Bad | Good |
|---|---|
| \`error\` | \`empty cart at checkout cart=c-82\` |
| \`failed\` | \`charge failed order=o-991 amount_cents=1350\` |

"error" alone is noise. The good versions say **where to look**.

**2. Log at the key points of your code, not every line.** Log when a request arrives, when you call another service, when a decision is made. If you log every line, the important messages drown.

Bonus for big systems: put a **request id** (a unique label for one user's request) on every line, so you can follow one request across many programs.

Here's the classic rewrite. Before:

\`\`\`python
try:
    client.charge(amount_cents)
except ConnectionError:
    print("failed")
\`\`\`

After:

\`\`\`python
import logging
log = logging.getLogger("payments")

def charge(order_id, amount_cents, client):
    try:
        return client.charge(amount_cents)
    except ConnectionError:
        log.exception("charge failed order=%s amount_cents=%d", order_id, amount_cents)
        raise
\`\`\`

What improved:
- \`log.exception\` records at ERROR level **plus the full traceback**, so the evidence is kept.
- The message includes the **order id and amount**, so someone can find the exact case.
- \`raise\` passes the error on instead of hiding it. The "before" version printed a word and carried on as if nothing happened. 🙈

**So when do you use which?** \`print\`: quick local look. \`breakpoint()\` / \`pytest --pdb\`: digging into a bug you can reproduce. **Logging**: the lasting replacement for prints in real code, especially in **production** (the live system real users are using).`,words:["request id","production"],quiz:{q:"Which log line is most useful?",options:['`log.error("oops")`','`print("failed")`','`log.exception("charge failed order=%s amount_cents=%d", order_id, amount_cents)`'],answer:2,why:"It records the error level and full traceback, plus the order id and amount, so someone can find and reproduce the exact case. The others give no context."}},{emoji:"🪤",title:"Traps beginners fall into",body:"1. **Fixing the line that crashed.** Wrapping the division in `try`/`except` hides the symptom; the empty list came from somewhere else. Walk up the frames.\n2. **Reading the traceback from the top.** The top is the oldest call. Start at the bottom.\n3. **Changing several things at once.** If it starts working, you don't know why, and you may have added a new bug. One hypothesis, one change.\n4. **Fixing without reproducing.** If you can't make it fail, you can't show your fix worked. Get a failing test first.\n5. **Silently skipping bad data**, like the original `isdigit` check. The error then surfaces far from its cause. Fail loudly where bad data enters.\n6. **A bare `except:` that catches everything.** Written with no error type after it, it swallows *every* error, and the evidence with it. Catch specific exceptions and log them with `log.exception`.\n7. **Leaving `breakpoint()` in saved code.** A server will freeze, waiting for a debugger nobody is attached to. ⏳\n8. **Bisecting while changing other things.** Each check must mean only \"it's in this half or not\". Keep everything else fixed.",quiz:{q:`A colleague "fixes" a ZeroDivisionError by wrapping the division in try/except and returning 0. What's wrong?`,options:["It hides the symptom, while the real cause (why the list was empty) is still there","Nothing, the crash is gone","try/except makes code slower"],answer:0,why:"The crash was only where bad data was used. The empty list was made somewhere else, and it will cause wrong answers elsewhere. Walk up the frames and fix the cause."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**If your code fails during a live interview**, don't panic or guess. Narrate the procedure calmly:
> *"Let me read the error. IndexError on line 8, so \`right\` went past the end of the list. My loop condition is \`<=\`; it should be \`<\`."*

Interviewers score methodical narrowing far above a lucky guess. 🧘

**If asked "how do you debug a production issue?"**, walk through the steps:
1. **Reproduce**: find the request in the logs by its id and replay it as a failing test.
2. **Read** the traceback bottom-up and walk up to where the data went wrong.
3. Form **one hypothesis** and test it with the cheapest experiment.
4. **Bisect** if the cause is unclear: the input, the code path, or commits with \`git bisect\`.
5. **Fix the cause**, and add a **regression test**.

Mention \`breakpoint()\` and \`pytest --pdb\` as tools you actually use.

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| *"Why isn't the fix on the crashing line?"* | The crash is where bad data was **used**; the bug is where it was **made**. |
| *"How many steps does bisecting take?"* | About \`log2(n)\`: 14 for 10,000 rows, 30 for a billion. |
| *"Print or debugger?"* | Prints make me guess in advance and rerun; the debugger lets me inspect anything live and move up the stack. |
| *"What about production?"* | Logging with levels and context, since you can't pause a live system. |`,quiz:{q:"Your code crashes in an interview. What's the strongest first move?",options:["Rewrite the whole solution from scratch","Read the error out loud, locate the line, and form one hypothesis about the cause",'Say "it worked on my laptop"'],answer:1,why:"Interviewers want to see the procedure: read the evidence, one hypothesis, one change. Calm, methodical narrowing beats frantic rewriting."}},{emoji:"🏁",title:"Recap: you're a bug detective now",body:`- 🧭 **Procedure:** reproduce, read the evidence, one hypothesis, cheapest experiment, narrow by halving, fix and prove with a test, ask why.
- 📜 **Read tracebacks bottom-up:** the last line is *what*, the frame above is *where*, the rest is *how you got there*.
- 🕵️ **The crash site is often innocent.** Walk up the frames to where the data first went wrong, even into functions that have already returned.
- ⏸️ **\`breakpoint()\`** pauses the program so you can inspect live values and climb the stack with \`u\`. Prints make you guess in advance and rerun.
- 🧪 **\`pytest --pdb\`** opens the debugger exactly where a test fails.
- ✂️ **Bisecting** halves the search each step: about 14 checks for 10,000 rows, 30 for a billion. **\`git bisect\`** does the same over commits.
- 📝 **Log** with levels and context at the key points; it's the lasting replacement for prints in production.
- 🩹 Every fix ends with a **regression test** that failed before and passes after.

Next up: the **✅ Check** step, where you'll explain these ideas in your own words. Happy hunting! 🔦`,quiz:{q:"Last one! A traceback ends in ZeroDivisionError inside `average_price`. What's the best next question?",options:['"How do I stop line 2 from dividing?"','"Why did the caller pass an empty list?"','"Should I restart the computer?"'],answer:1,why:"Division by zero means the list was empty. The real bug is wherever that empty list came from, so walk up the frames to find out."}}],glossary:[{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"bug",meaning:"A mistake in code that makes a program do something other than what was intended."},{term:"debug",meaning:"To find and fix bugs in code. DEBUG is also the name of the most detailed log level."},{term:"debugging",meaning:"The job of finding out why a program misbehaves and fixing it."},{term:"reproduce",meaning:"To make a bug happen again on demand, with known inputs and steps."},{term:"hypothesis",meaning:'One specific, testable guess about the cause of a bug, such as "the list is empty here".'},{term:"test",meaning:"A small program that runs your code with a chosen input and checks that the answer is what you expected."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"def",meaning:"The Python word that starts creating a function, as in def tax(price):"},{term:"return",meaning:"Inside a function, hands the answer back to the caller and ends the function."},{term:"//",meaning:`Python's "divide and drop the remainder": 200 // 10 is 20, and 9 // 2 is 4.`},{term:"print",meaning:"A Python instruction that shows a value on the screen."},{term:"function call",meaning:"Using a function by writing its name with brackets, like total(200)."},{term:"caller",meaning:"The function that called another one. If main runs total(200), main is the caller."},{term:"call stack",meaning:"The pile of functions currently running, each waiting for the one it called to finish. New calls go on top."},{term:"frame",meaning:"One entry on the call stack: which function is running, which line it's on, and its values."},{term:"exception",meaning:"Python's error report. When something goes wrong, an exception stops the function and travels back through its callers."},{term:"raise",meaning:"To create an exception, stopping the current function. Python does it on errors; you can too, with raise."},{term:"catch",meaning:"To deal with an exception on purpose so it stops travelling and the program doesn't crash."},{term:"ZeroDivisionError",meaning:"The exception Python raises when you try to divide by zero."},{term:"ValueError",meaning:`The exception Python raises for a value that isn't allowed, such as turning "12O" into a number.`},{term:"IndexError",meaning:"The exception Python raises when you ask a list for a position that doesn't exist."},{term:"file",meaning:"A named document saved on the computer, such as cart.py."},{term:"list",meaning:"An ordered collection of values written in square brackets, like [120, 250]."},{term:"variable",meaning:"A name that holds a value, like prices, so you can use it later."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item in a list."},{term:"string",meaning:'A piece of text in code, written inside quotes, such as "apple, 120".'},{term:"method",meaning:'A function that belongs to a value and is called with a dot, like line.split(",").'},{term:"True",meaning:`Python's value meaning "yes, this is true".`},{term:"False",meaning:`Python's value meaning "no, this is not true".`},{term:"integer",meaning:'A whole number, like 120. int("120") turns text into an integer.'},{term:"append",meaning:"A list method that adds an item to the end of the list."},{term:"sum",meaning:"A Python tool that adds up all the numbers in a list."},{term:"len",meaning:"A Python tool that counts the items in a list. len([]) is 0."},{term:"import",meaning:"The Python word that brings in functions from another file so you can use them."},{term:"traceback",meaning:"The report Python prints when an exception isn't caught: the frames on the call stack (oldest first) and then the error."},{term:"stack trace",meaning:"Another name for a traceback."},{term:"<module>",meaning:"In a traceback, the top level of a file: code that isn't inside any function."},{term:"debugger",meaning:"A tool that pauses a running program so you can inspect its values, step line by line and move between frames."},{term:"pdb",meaning:"Python's built-in debugger. Its prompt is (Pdb)."},{term:"breakpoint",meaning:"A marked line where the debugger pauses the program."},{term:"breakpoint()",meaning:"The Python line that pauses the program at that point and opens pdb."},{term:"prompt",meaning:"A marker where a tool waits for you to type a command, such as (Pdb)."},{term:"pytest",meaning:"The most popular Python tool for finding and running tests."},{term:"flag",meaning:"An extra option typed after a command to change how it behaves, such as --pdb."},{term:"--pdb",meaning:"A pytest flag that opens the debugger at the exact point a test fails."},{term:"post-mortem debugging",meaning:"Opening the debugger after a crash, at the frame where it crashed, to see what the values were."},{term:"assert",meaning:`The Python word meaning "this must be true here". If it's false, the test fails.`},{term:"strip",meaning:'A string method that removes spaces from both ends: " 120".strip() is "120".'},{term:"regression test",meaning:"A test that reproduces a fixed bug, so the bug can never come back unnoticed."},{term:"bisect",meaning:"To find a problem by repeatedly cutting the search space in half and keeping the half that contains it."},{term:"try",meaning:"The Python word that starts a block of code whose errors you want to catch."},{term:"except",meaning:"The Python word that catches a chosen kind of exception raised inside the try block and says what to do instead."},{term:"while loop",meaning:"Code that repeats as long as a condition stays true, like while hi - lo > 1:"},{term:"slice",meaning:"A piece of a list taken by positions: rows[0:5000] is the items from position 0 up to, not including, 5000."},{term:"f-string",meaning:'Text written as f"..." where values in curly brackets are filled in.'},{term:"logarithm",meaning:"How many times you multiply a base (here 2) to reach a number; equivalently how many halvings take n down to 1. log2 of 1,024 is 10."},{term:"Big-O",meaning:"A way of describing how the work grows as the input grows, written like O(n) or O(log n)."},{term:"O(log n)",meaning:"Work that grows like the logarithm of n: each step halves what's left, so a billion items need about 30 steps."},{term:"Git",meaning:"A tool that records the full history of a project's code, so you can see and return to any past version."},{term:"version control",meaning:"Keeping a record of every saved version of your code, so you can compare them or go back."},{term:"commit",meaning:"One saved snapshot of a project's code in Git, with a short identifying code like a1b2c3d."},{term:"git bisect",meaning:"A Git command that halves the commits between a known-good and a known-bad version to find the first bad one."},{term:"HEAD",meaning:"In Git, the commit you currently have open."},{term:"server",meaning:"A computer that runs a program for other people, often all day, such as a shop's website."},{term:"logging",meaning:"Recording timestamped messages about what a program is doing, using Python's logging tool."},{term:"log level",meaning:"How important a log message is: DEBUG, INFO, WARNING, ERROR or CRITICAL."},{term:"request id",meaning:"A unique label attached to one user's request, written on every log line so the request can be followed."},{term:"production",meaning:"The live system that real users are using, as opposed to your own computer."}]};export{e as default};
