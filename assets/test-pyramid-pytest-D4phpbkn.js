const e={id:"test-pyramid-pytest",unitId:"testing-debugging",order:1,title:"The testing pyramid and pytest basics",summary:"A test is a small program that runs your code with a known input and checks the answer, so a computer can catch mistakes for you every time you change something. Tests come in three layers (unit, integration, end-to-end), and the testing pyramid says to keep most of them at the fast, cheap bottom. This lesson teaches each layer, how to write and run tests with pytest, how parametrize and fixtures remove repetition, and which parts of a program to replace with fakes.",keyPoints:["A unit test checks one small piece of code in isolation and runs in milliseconds; an integration test checks pieces working together; an end-to-end test drives the whole product like a real user.","The pyramid: thousands of unit tests at the base, fewer integration tests, a handful of end-to-end tests at the top. An upside-down pyramid gives a slow, flaky suite nobody trusts.","pytest finds files named test_*.py and functions named test_*, and a plain assert is the whole checking language; pytest rewrites it so a failure shows both sides.","parametrize turns one test into many independent cases, so one failing input never hides the others; choose the inputs from edge cases such as zero and boundaries.","A fixture is setup code that pytest runs for you and hands to any test that names it as a parameter.","Replace the boundaries of your program (network, clock, database) with fakes or mocks; never fake the logic you are actually trying to test."],body:"",resources:[{title:"pytest documentation: Get started",url:"https://docs.pytest.org/en/stable/getting-started.html",type:"article",free:!0},{title:"pytest documentation: How to use fixtures",url:"https://docs.pytest.org/en/stable/how-to/fixtures.html",type:"article",free:!0},{title:"pytest documentation: How to parametrize",url:"https://docs.pytest.org/en/stable/how-to/parametrize.html",type:"article",free:!0},{title:"Real Python: Effective Python testing with pytest",url:"https://realpython.com/pytest-python-testing/",type:"article",free:!0}],video:{youtubeId:"EIV_ixKGPmc",title:"How to Write Great Unit Tests in Python",channel:"ArjanCodes"},check:[{q:"A team has 300 end-to-end browser tests and 20 unit tests. Explain what the pyramid predicts about this suite and how you would rebalance it.",rubric:["Inverted pyramid gives a slow, flaky suite that nobody trusts","Unit tests are fast, isolated and pinpoint the broken function; keep thousands of them at the base","Keep a handful of end-to-end tests for critical paths and move most checks down to unit or integration level","Integration tests catch what units cannot, such as wrong SQL column names"]},{q:"You need to test `to_base62` at 0, 61, 62 and 3843. Why is parametrize better than one test with four asserts, and how do you decide which values to include?",rubric:["Each parametrised case passes or fails independently, so one failure does not hide the others","Values come from edge-case thinking: zero, boundaries (61 and 62), and the largest value you care about","Readable table of expected outputs documents the behaviour","Plain assert plus pytest's rewriting shows both sides on failure"]},{q:"Your checkout function calls a payment API and reads the current time. What do you mock, what do you not mock, and why?",rubric:["Mock the boundaries: the network call and the clock","Do not mock the pricing logic you are testing, or the test proves nothing","Mocking boundaries keeps unit tests fast and deterministic","A fixture can supply the fake clock and payment client without copy-paste"]}],bites:[{emoji:"🍞",title:"The baker's dilemma",body:`You run a small bakery and you've just changed your bread recipe. Before you sell a single loaf, you **taste a slice**. Tasting is quick, cheap and catches most disasters (too much salt, raw in the middle).

But tasting can't tell you whether the delivery van gets the bread to the shop on time, or whether customers can actually pay for it at the till. For that you need bigger, slower checks: a trial delivery, and now and then a full trial day in the shop. A sensible baker tastes **every** batch, does a trial delivery **sometimes**, and runs a full trial day **rarely**.

Writing **software** (the programs that run on computers and phones) has exactly the same problem. A **program** is a list of instructions a computer follows, written as **code**: text in a special language the computer understands. Every time you change code, you risk breaking something that used to work. A mistake in code is called a **bug** 🐛. Checking everything by hand (opening the app, clicking around, typing things in) is slow and boring, so people skip it and bugs slip through.

**In this lesson you'll find out:**
- what a *test* is, and how a computer can check your work hundreds of times a second,
- the three layers of tests, and why most of them belong at the bottom of a pyramid,
- how to write and run tests with a tool called pytest, and how to read its red failures,
- two time-savers called *parametrize* and *fixtures*,
- and which parts of a program to swap for fakes (and which never to fake).

Interviewers use exactly these questions to tell apart people who have built real things from people who have only solved puzzles. Let's bake! 🥖`,words:["software","program","code","bug"],quiz:{q:"In the bakery story, which check should happen most often?",options:["A full trial day in the shop","Tasting a slice of every batch","A trial delivery"],answer:1,why:"Tasting is quick and cheap, so you can afford to do it every time. The big trial day is slow and expensive, so it happens rarely. Tests in software follow the same logic."}},{emoji:"🧪",title:"What is a test?",explain:{what:"A test is a small function that calls your code with a chosen input and checks the result with an assertion.",how:"You write `assert real_answer == expected_answer`. If it's true, nothing happens and the test passes. If it's false, Python raises an AssertionError and the test fails, telling you where.",why:"A computer can rerun hundreds of tests in under a second every time you change something, so mistakes get caught immediately instead of by a customer weeks later."},body:'A **test** is a tiny program whose only job is to run your real code with an input you chose, and check that the answer is what you expected. The computer runs it for you, in a blink, as often as you like.\n\nTo read one, you need four pieces of **Python** (the programming language used in this course; it reads almost like English):\n\n- A **function** is a named, reusable recipe of instructions. You create one with the word **`def`** (short for *define*), give it a name, and list its inputs in brackets.\n- **`return`** hands the function\'s answer back to whoever used it.\n- **`==`** asks *"are these two things equal?"* (one `=` stores a value; two `==` compare).\n- **`assert`** means *"this must be true right now"*. A statement like that is called an **assertion**.\n\n```python\ndef add_tip(bill):\n    return bill * 110 // 100\n\ndef test_add_tip():\n    assert add_tip(200) == 220\n```\n\nLine by line:\n1. `def add_tip(bill):` creates a function called `add_tip` that takes one input, `bill`.\n2. `return bill * 110 // 100` multiplies by 110 (`*` means multiply) and then divides by 100, dropping any remainder (`//` means *divide and drop the remainder*). So it adds a 10% tip: 200 × 110 = 22,000, and 22,000 // 100 = 220.\n3. `def test_add_tip():` creates the test: just another function.\n4. `assert add_tip(200) == 220` runs the real code with 200 and insists the answer is 220.\n\nIf the assertion is true, nothing happens: silence means *pass* ✅. If it\'s false, Python stops with an error called **`AssertionError`** and the test *fails* ❌. Think of `assert` as a smoke alarm: quiet when things are fine, loud when they\'re not.',words:["test","Python","function","def","return","==","assert","assertion","*","//","AssertionError"],quiz:{q:"`add_tip(200)` accidentally returns 210. What happens when `test_add_tip` runs?",options:["Nothing, because tests only run on Fridays","The test passes, because 210 is close to 220","The assertion is false, so Python raises AssertionError and the test fails"],answer:2,why:'`assert 210 == 220` is false, and a false assert always stops with an AssertionError. Tests don\'t do "close enough": the values must be exactly equal.'}},{emoji:"🍰",title:"Unit tests: tasting one slice",explain:{what:"A unit test checks one small piece of code (usually one function) on its own, with no network, no files and no database.",how:"It calls the function directly with a chosen input and asserts the result. Everything happens inside the computer's fast memory, so it finishes in about a millisecond.",why:"Fast tests can be run constantly, and because only one function was involved, a failure tells you exactly where the bug is. That's why they form the wide base of the pyramid."},body:`The first and smallest layer is the **unit test**. A "unit" is one small piece of code, usually a single function, tested **in isolation**: on its own, cut off from everything outside the program.

What counts as "outside"? Three big things:
- the **network**: computers talking to other computers over the internet,
- the **disk**: the long-term storage where files live,
- a **database**: a program that stores lots of information in an organised way, so it can be searched later (think of a giant, super-organised spreadsheet).

Each of those is slow compared with the computer's own **memory** (the fast, short-term workspace where a running program keeps its values). A unit test stays entirely in memory, so it runs in about a **millisecond** (one thousandth of a second).

That speed has two huge payoffs:

| Payoff | Why it happens |
|---|---|
| You can afford **thousands** of them | 2,000 tests × 1 millisecond = 2 seconds |
| A failure **points at one function** | The test only ran one function, so that's where the bug is |

\`test_add_tip\` from the last bite is a perfect unit test: it calls one function, touches nothing outside, and if it fails you know exactly which function to open.

What unit tests **can't** see: whether the pieces fit together. Tasting each ingredient doesn't prove the van turns up. That's the next layer's job. 🚚`,words:["unit test","in isolation","network","disk","database","memory","millisecond"],quiz:{q:"A test calls `add_tip(200)` and also saves the answer into the company database. Is it a pure unit test?",options:["Yes, because it calls only one function","No, because touching a database means it's no longer isolated","Yes, because databases are always fast"],answer:1,why:"A unit test stays in memory, cut off from the network, disk and database. The moment it talks to a real database, it's checking pieces working together: that's an integration test."}},{emoji:"🔗",title:"Integration tests: the trial delivery",explain:{what:"An integration test checks that real pieces work together, such as your code and a real test database.",how:"It runs your code for real against the other piece (for example, sending an actual SQL query to a database filled with sample data) and asserts on what comes back.",why:"Some bugs live in the gaps between pieces, like a misspelt column name. Unit tests can't see those gaps, so you need this layer, but it's slower, so you keep fewer of them."},body:`An **integration test** checks that two or more **real** pieces cooperate. The classic example: your code talking to a real (test-only) database.

Here's a bug only this layer catches. Databases are usually asked questions in **SQL** (said "sequel"), a language for asking a database things. One such question is called a **query**. A database keeps its data in **tables**, and each table has named **columns**, like the headings of a spreadsheet.

Imagine a **URL shortener**: a service that turns a long web address (a **URL**, like \`https://example.com/a-very-long-page\`) into a short code like \`aZ3\`. Your code asks the database:

\`\`\`sql
SELECT long_url FROM urls WHERE short_code = ?
\`\`\`

In plain words: *"from the table called \`urls\`, give me the \`long_url\` of the row whose \`short_code\` matches this code"* (the \`?\` is a slot where the actual code gets filled in).

But the real table's column is called \`code\`, not \`short_code\`. 😬

| Layer | Does it notice? | Why |
|---|---|---|
| Unit tests | ❌ No, all pass | No unit test ever talks to the database |
| Integration test | ✅ Yes | It runs the query against a real test database, which replies with an **error**: *"no such column: short_code"* |

An **error** is the computer's way of saying *"I can't do that"*; the program stops and reports what went wrong.

Integration tests are slower: a database has to start up and be filled with sample data, so each one may take a fraction of a second or more. So you write **fewer** of them: dozens to hundreds, not thousands.`,words:["integration test","SQL","query","table","column","URL shortener","URL","error"],quiz:{q:'Every unit test passes, but the app crashes with *"no such column: short_code"*. Which kind of test would have caught it first?',options:["An integration test that runs the query on a real test database","Another unit test of the same function","A test that checks the maths in `add_tip`"],answer:0,why:"The bug lives between your code and the database. Unit tests never touch the database, so only a test that sends the real query to a real (test) database can see the wrong column name."}},{emoji:"🛒",title:"End-to-end tests: the full trial day",explain:{what:"An end-to-end (E2E) test drives the whole product like a real user, for example clicking through a website to place an order.",how:"A script controls a real browser or app: it opens pages, types, clicks and checks what appears on screen, passing through every layer of the system.",why:"It's the only test that proves the whole thing works together, but it is slow, breaks on harmless changes and is often flaky, so you keep only a few, for the journeys that matter most."},body:`The top layer is the **end-to-end test**, often written **E2E**. It drives the whole finished product exactly as a person would. A typical one is a script that opens a **browser** (the app you use for websites, like Chrome or Safari), types a username, logs in, adds two items to a basket and pays.

It's the only kind of test that proves *"the product actually works for a human"*. So why not write only these? Three reasons:

1. **Slow.** Opening pages and waiting for them takes seconds per test, not milliseconds.
2. **Fragile.** Rename a button from "Buy" to "Pay now" and the script can't find it, even though nothing is really broken.
3. **Flaky.** A **flaky test** sometimes passes and sometimes fails *without any code change*, usually because it depends on timing, the network, or data left behind by an earlier test. E2E tests touch everything, so they are the flakiest layer of all. 🎲

A flaky test is worse than it sounds. If a test fails at random now and then, people learn to shrug and click "run again". Then the day it fails for a *real* reason, nobody believes it.

So keep a **handful** of E2E tests for the **critical paths**: the journeys that must never break, such as sign up, log in and pay. If one of those breaks, the business loses money, so it's worth a slow check.`,words:["end-to-end test","E2E","browser","flaky test","critical path"],quiz:{q:"A test fails on Monday, passes on Tuesday, fails on Wednesday, and nobody changed any code. What is it?",options:["A unit test","A flaky test","A fixture"],answer:1,why:"A flaky test changes its result without any code change, usually because it depends on timing, the network or leftover data. E2E tests are the most prone to it."}},{emoji:"🔺",title:"Why it's a pyramid: do the sums",explain:{what:"The testing pyramid says: thousands of unit tests at the bottom, fewer integration tests in the middle, a handful of E2E tests at the top.",how:"Each layer up is slower and flakier. Multiply the time per test by the number of tests, and the chance of a random failure by itself once per test, and you can see how fast the top layer gets expensive.",why:"A suite shaped like a pyramid runs in seconds and fails only for real reasons, so people actually run it and believe it."},body:`All of a project's tests together are called its **test suite**. Put each layer's cost next to how many you can afford, and a shape appears:

\`\`\`text
            /\\
           /  \\        End-to-end: a handful. Seconds each, flaky.
          /----\\
         /      \\      Integration: dozens to hundreds. Medium speed.
        /--------\\
       /          \\    Unit: thousands. Milliseconds each.
      /____________\\
\`\`\`

That's the **testing pyramid**. The shape isn't taste; it's arithmetic. Say a unit test takes 1 millisecond and an E2E test takes 5 seconds:

| Number of tests | All unit | All E2E |
|---|---|---|
| 300 | 0.3 seconds | 1,500 s = **25 minutes** |
| 2,000 | 2 seconds | about 2.8 hours |
| 1 million | about 17 minutes | about 58 days 🤯 |

Now flakiness. Suppose each E2E test has a 1-in-200 chance of failing for no real reason. So each one passes honestly with chance 199 ÷ 200 = 0.995. For a whole run to be clean, **every** test must pass, so you multiply 0.995 by itself once per test:

| E2E tests in the run | Chance the run is all green | Chance of at least one false red |
|---|---|---|
| 1 | 99.5% | 0.5% |
| 10 | 95% | 5% |
| 100 | 61% | 39% |
| 300 | 22% | **78%** |

With 300 E2E tests, about **4 runs out of 5** show at least one red result that means nothing. Unit tests, which never touch the network or the clock, don't suffer this at all.`,words:["test suite","testing pyramid"],quiz:{q:"Each E2E test takes 5 seconds. How long do 120 of them take?",options:["10 minutes","2 minutes","1 minute"],answer:0,why:"120 × 5 = 600 seconds, and 600 ÷ 60 = 10 minutes. The same number of 1-millisecond unit tests would take 0.12 seconds."}},{emoji:"🍦",title:"The ice-cream cone: an upside-down suite",explain:{what:"An inverted pyramid (ice-cream cone) is a suite with lots of slow E2E tests and very few unit tests.",how:"Because most checks run through the slow, flaky top layer, runs take ages, fail randomly and point at nothing specific. You fix it by moving each check down to the lowest layer that can catch it.",why:"A slow, flaky suite gets ignored, and an ignored suite catches nothing. Rebalancing makes the suite fast, trusted and precise again."},body:`Picture a team with **300 E2E browser tests and 20 unit tests**. That's the pyramid flipped over: wide at the top, thin at the bottom. People call it an **inverted pyramid**, or an ice-cream cone. 🍦

What the pyramid predicts, step by step:

1. **It's slow.** 300 × 5 seconds = 25 minutes per run. So people stop running it before they share their changes.
2. **It's flaky.** From the last bite, about 78% of runs show a random red. People learn to click "run again" and ignore red.
3. **Failures are vague.** When an E2E test fails, it only says *"checkout broke"*. Which of the 50 functions involved? Nobody knows, so fixing takes ages.
4. **Nobody trusts it.** A suite people ignore is a suite that lets real bugs sail through.

**How to rebalance it.** Go through the E2E tests one by one and ask: *what is this really checking?*

| If it really checks... | Move it to... | Because |
|---|---|---|
| A calculation or rule (a discount, a tax) | a **unit test** of that function | milliseconds, and it names the broken function |
| That your code and the database agree | an **integration test** | that's where wrong column names show up |
| A journey a customer must complete (sign up, log in, pay) | **keep it** as E2E | only E2E proves the whole path works |

Afterwards: a handful of E2E tests (say 5 to 10) for critical paths, a few dozen integration tests, and hundreds or thousands of unit tests at the base. 🔺`,words:["inverted pyramid"],quiz:{q:"One of the 300 E2E tests clicks through checkout just to confirm that a 10% Saturday discount is worked out correctly. Where should that check live?",options:["In a unit test of the function that calculates the discount","In two more E2E tests, to be safe","Nowhere: discounts don't need testing"],answer:0,why:'A calculation is pure logic, so a unit test can check it in a millisecond and, if it fails, it names the exact function. Keep E2E for whole journeys like "can a customer pay at all".'}},{emoji:"🔢",title:"Meet the code we'll test: base 62",explain:{what:"`to_base62` turns a whole number into a short code using 62 characters as digits, the same idea as normal counting but with 62 symbols instead of 10.",how:"It repeatedly divides by 62 with divmod: the remainder picks the next character (added to the front), and the whole-number part becomes the new n, until n reaches 0.",why:"It's small enough to understand fully, but it has real edge cases (zero, 61 versus 62), which makes it perfect for learning to test."},body:'To practise, we need some real code. Remember the URL shortener? It turns a row number from the database (say 125) into a short code. It uses **62 characters**: 10 digits, 26 lowercase letters and 26 uppercase letters.\n\nThis is just like ordinary counting, called *base 10*: each position holds one of 10 digits, and when you pass 9 you carry into the next position. In **base 62**, each position holds one of 62 characters, so you carry when you pass 61. For example, 125 = **2** × 62 + **1**, so 125 becomes the character for 2 followed by the character for 1: `"21"`.\n\n```python\nALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"\n\ndef to_base62(n: int) -> str:\n    if n < 0:\n        raise ValueError("negative numbers have no short code")\n    out = ""\n    while n > 0:\n        n, r = divmod(n, 62)\n        out = ALPHABET[r] + out\n    return out\n```\n\nLine by line:\n- `ALPHABET` is a **variable** (a name that holds a value) storing a **string** (a piece of text) of the 62 "digits" in order. Each character has an **index**, its position counting from 0, so `ALPHABET[0]` is `"0"` and `ALPHABET[61]` is `"Z"`.\n- `n: int` and `-> str` are labels: the input should be an **integer** (a whole number) and the answer will be a string.\n- `if n < 0:` checks for negative input. **`raise ValueError(...)`** stops the function and reports an error of the kind called `ValueError` (*"this value isn\'t allowed"*).\n- `out = ""` starts with an empty string.\n- `while n > 0:` is a **while loop**: repeat the indented lines as long as `n` is above 0.\n- **`divmod(n, 62)`** gives two numbers at once: how many whole 62s fit into `n`, and the **remainder** (what\'s left over). `n, r = ...` stores them in `n` and `r`.\n- `out = ALPHABET[r] + out` puts the remainder\'s character on the **front** of the answer.\n\nTrace for 125: `divmod(125, 62)` is (2, 1), so out = `"1"`, n = 2. Then `divmod(2, 62)` is (0, 2), so out = `"21"`, n = 0, and the loop stops. ✅\n\nThis version has a hidden bug. Can you spot it? Our tests will. 🕵️',words:["base 62","variable","string","index","integer","raise","ValueError","while loop","divmod","remainder"],quiz:{q:"Using `divmod`, what is `divmod(130, 62)`?",options:["(2, 6)","(2, 0)","(6, 2)"],answer:0,why:"Two whole 62s fit into 130 (2 × 62 = 124), and 130 − 124 = 6 is left over. So divmod gives (2, 6): whole part first, remainder second."}},{emoji:"📂",title:"How pytest finds your tests",explain:{what:"pytest is a tool that finds and runs Python tests automatically.",how:"It scans for files named test_*.py, runs every function in them whose name starts with test_, and reports which passed and which failed. `pytest.raises` lets you check that bad input causes the right error.",why:"Because it works by naming conventions, writing a test is just writing a function with a good name, so there's no excuse not to."},body:`**pytest** is the most popular Python tool for finding and running tests. You install it once and then just type \`pytest\` in a **terminal** (an app where you type commands to the computer as text).

pytest works by **naming conventions** (agreed habits), so there's almost nothing to set up:
- it looks for **files** whose names start with \`test_\` (or end in \`_test.py\`),
- inside them, it runs every function whose name starts with \`test_\`.

That's it. No list to register, no special setup. Our code lives in a file called \`shorten.py\`, and the tests go in a separate file, \`test_shorten.py\`:

\`\`\`python
# test_shorten.py
import pytest
from shorten import to_base62

def test_single_digit():
    assert to_base62(7) == "7"

def test_two_digits():
    assert to_base62(125) == "21"

def test_zero():
    assert to_base62(0) == "0"

def test_negative_raises():
    with pytest.raises(ValueError):
        to_base62(-1)
\`\`\`

Line by line:
- **\`import pytest\`** brings in the pytest tool so we can use its extras.
- \`from shorten import to_base62\` brings the function we're testing in from \`shorten.py\`.
- The first three tests each call the function once and assert the answer. 125 = 2 × 62 + 1, so it should be \`"21"\`.
- \`test_negative_raises\` checks that **bad input is refused**. **\`with pytest.raises(ValueError):\`** means *"the code indented inside this block must raise a ValueError"*. If it does, the test passes. If it quietly returns something instead, the test fails.

Notice the names. \`test_negative_raises\` tells you what behaviour broke without reading the code. A name like \`test_1\` tells you nothing. 🏷️`,words:["pytest","terminal","naming convention","file","import","pytest.raises"],quiz:{q:"Which function will pytest run automatically?",options:["`def check_zero():` in `checks.py`","`def zero_test():` in `test_shorten.py`","`def test_zero():` in `test_shorten.py`"],answer:2,why:"pytest needs both: a file named `test_*.py` and a function named `test_*`. `zero_test` has the word in the wrong place, and `checks.py` isn't a test file."}},{emoji:"🔴",title:"Reading a red result",explain:{what:"pytest's failure report tells you which test failed, on which line, and what each side of the assert actually was.",how:"When pytest reads a test file it rewrites every assert so that, if it fails, it can print the value of both sides. The report then shows dots and Fs, a > at the failing line, and E lines with the actual versus expected values.",why:`Seeing "got '' but expected '0'" usually tells you the bug immediately, and it means a plain assert is all you ever need to write.`},body:"We run `pytest -q`. The `-q` is a **flag**: an extra option typed after a command that changes how it behaves (here: *quiet*, less decoration). Real output:\n\n```text\n..F.                                                                     [100%]\n=================================== FAILURES ===================================\n__________________________________ test_zero ___________________________________\n\n    def test_zero():\n>       assert to_base62(0) == \"0\"\nE       AssertionError: assert '' == '0'\nE\nE         - 0\n\ntest_shorten.py:11: AssertionError\n=========================== short test summary info ============================\nFAILED test_shorten.py::test_zero - AssertionError: assert '' == '0'\n1 failed, 3 passed in 0.01s\n```\n\nHow to read it, top to bottom:\n\n| Part | Meaning |\n|---|---|\n| `..F.` | One character per test, in order. `.` = passed, `F` = failed. So test number 3 failed. |\n| `>` | Points at the exact line that failed. |\n| Lines starting `E` | The explanation. The left side, `to_base62(0)`, actually gave `''` (an **empty string**: text with nothing in it). The right side expected `'0'`. |\n| `test_shorten.py:11` | File name and line number. |\n| Last line | The score: 1 failed, 3 passed, in 0.01 seconds. |\n\nHere's the clever part. 🧠 We wrote a *plain* `assert`, yet pytest shows **both sides**: what we got and what we expected. That's because pytest **rewrites** your `assert` lines when it reads in the test file, adding hidden code that remembers each side's value so it can print them on failure. This is called **assert rewriting**.\n\nThat's why pytest needs no special checking commands like `assertEqual` (which older tools use). **A plain `assert` is the whole checking language.**",words:["flag","empty string","assert rewriting"],quiz:{q:"pytest prints `.F..`. What does that tell you?",options:["The first test failed","Four tests ran and the second one failed","Only one test ran"],answer:1,why:"There's one character per test, in order: `.` passed, `F` failed. Four characters means four tests, and the F is in second place."}},{emoji:"🔧",title:"Fix it, then watch it go green",explain:{what:'The fix adds a special case so that 0 returns "0" before the loop runs.',how:'With n = 0 the condition `n > 0` is false at once, so the original loop never ran and returned an empty string. Checking `if n == 0` first returns ALPHABET[0], which is "0".',why:"Seeing the test fail before the fix, and pass after, proves the test really detects this bug. A test you've never seen fail could be checking nothing."},body:`The report said \`to_base62(0)\` gave an empty string. Why? Trace it: \`n\` is 0, so \`while n > 0\` is false straight away. The loop body never runs, and the function returns \`out\`, which is still \`""\`. 🤦

Fix: handle zero **before** the loop.

\`\`\`python
ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

def to_base62(n: int) -> str:
    if n < 0:
        raise ValueError("negative numbers have no short code")
    if n == 0:
        return ALPHABET[0]
    out = ""
    while n > 0:
        n, r = divmod(n, 62)
        out = ALPHABET[r] + out
    return out
\`\`\`

The only new lines are \`if n == 0:\` and \`return ALPHABET[0]\`: if the input is zero, hand back \`"0"\` immediately, before the loop gets a chance to skip. Run pytest again:

\`\`\`text
....                                                                     [100%]
4 passed in 0.01s
\`\`\`

Four dots, all green. 🟢

Notice the order things happened in: we **saw the test fail first**, then fixed the code, then saw it pass. That matters. A test that has never failed might be checking the wrong thing (for example, comparing a value with itself) and would pass whatever the code did. Watching it go red once proves it can catch something.

Three handy flags to remember:

| Flag | What it does |
|---|---|
| \`-x\` | stop at the first failure |
| \`-k zero\` | run only tests with "zero" in their name |
| \`--lf\` | rerun only the tests that failed last time ("last failed") |`,quiz:{q:"Why is it useful to see a new test fail at least once?",options:["It proves the test is able to catch a problem, not just pass no matter what","Failing tests run faster","pytest refuses to run tests that have never failed"],answer:0,why:"A test that passes from the very start might be asserting something that's always true. Seeing it go red, then green after the fix, proves it really checks the behaviour."}},{emoji:"🙈",title:"One failure hides the rest",explain:{what:"Putting several unrelated checks in one test means the first failing assert hides all the ones after it.",how:"An assert that fails raises an error, and an error stops the function at that line. Any asserts below it never run, so their results are unknown.",why:"You lose information: you can't tell whether one input is broken or all of them, so finding and fixing bugs takes more rounds."},body:`Now we want to check four known values: 0, 61, 62 and 3843. The obvious idea is one test with four asserts. Here it is, run against the **buggy** version (before our fix):

\`\`\`python
# test_many_asserts.py
from shorten import to_base62

def test_known_values():
    assert to_base62(0) == "0"
    assert to_base62(61) == "Z"
    assert to_base62(62) == "10"
    assert to_base62(3843) == "ZZ"
\`\`\`

\`\`\`text
F                                                                        [100%]
...
FAILED test_many_asserts.py::test_known_values - AssertionError: assert '' ==...
1 failed in 0.01s
\`\`\`

One \`F\`. But what do we actually know?

| Check | Result |
|---|---|
| 0 | ❌ failed |
| 61 | ❓ never ran |
| 62 | ❓ never ran |
| 3843 | ❓ never ran |

A failing \`assert\` **stops the function immediately**, like a fire alarm that empties the building. The first assert failed, so the other three lines were never reached. Are 61, 62 and 3843 right? No idea. **One failure hides the others.**

That's a real problem when you're hunting bugs. Maybe 62 is broken too, and you only find out after fixing zero and running everything again. With ten values, you could need ten rounds of fix-and-rerun to see the full picture. 🐢

We want each value to be its **own** test that passes or fails independently. That's exactly what the next tool does.`,quiz:{q:"A test has five asserts and the second one fails. How many of the five were actually checked?",options:["Five","One","Two"],answer:2,why:"The first assert ran and passed, the second ran and failed, and the failure stopped the function. Asserts three, four and five never ran."}},{emoji:"📋",title:"parametrize: one test, many independent cases",explain:{what:"`@pytest.mark.parametrize` runs one test function once per row of inputs, as separate tests.",how:`You name the inputs ("n, expected") and list the rows. pytest creates one test per row, fills in the values and reports each row's pass or fail separately.`,why:"A failure in one row can't hide the others, so you see the full picture in one run, and the rows form a readable table of what the function should do."},body:`pytest's fix is called **parametrize** (from *parameter*, an input a function receives). You write the test once and give pytest a table of inputs. pytest then creates **one separate test per row**.

It uses a **decorator**: a line starting with \`@\` placed just above a function, which tells a tool to treat that function specially.

\`\`\`python
# test_param.py
import pytest
from shorten import to_base62

@pytest.mark.parametrize("n, expected", [
    (0, "0"),        # zero: the smallest input
    (61, "Z"),       # last value that fits in one character
    (62, "10"),      # first value that needs two characters
    (3843, "ZZ"),    # largest two-character value (62 * 62 - 1)
])
def test_known_values(n, expected):
    assert to_base62(n) == expected
\`\`\`

Line by line:
- \`@pytest.mark.parametrize(...)\` is the decorator.
- Its first piece, \`"n, expected"\`, names the two inputs the test will receive.
- Then comes a list (square brackets) of four **rows**. Each row, like \`(0, "0")\`, is one pair: a value for \`n\` and the answer we expect.
- \`def test_known_values(n, expected):\` is the test. pytest calls it **four times**, filling in \`n\` and \`expected\` from each row in turn.

Against the buggy code, \`pytest -v\` (*verbose*: one line per test) shows:

\`\`\`text
test_param.py::test_known_values[0-0] FAILED                             [ 25%]
test_param.py::test_known_values[61-Z] PASSED                            [ 50%]
test_param.py::test_known_values[62-10] PASSED                           [ 75%]
test_param.py::test_known_values[3843-ZZ] PASSED                         [100%]
\`\`\`

Now we can see at a glance that **only zero is broken**. Each case passes or fails on its own. 🎯

Bonus: the list of rows reads like a **table of expected behaviour**. Someone new can look at it and learn what the function does, without reading its code. The test doubles as documentation.`,words:["parametrize","parameter","decorator"],quiz:{q:"A parametrize list has 6 rows and rows 2 and 5 are wrong. How many FAILED lines will pytest show?",options:["1, because it stops at the first failure","2, one for each broken row","6, because they share a function"],answer:1,why:"Each row is its own independent test. Rows 2 and 5 fail; the other four still run and pass. That's the whole point of parametrize."}},{emoji:"🎯",title:"Choosing the rows: hunt the edges",explain:{what:"Edge cases are inputs at the extremes or at the points where behaviour changes: zero, boundaries, the largest value, and invalid input.",how:"For each place where the code's behaviour switches (one character to two), test the value just before and just after. Add zero, the biggest value you promise, and something invalid.",why:"Most bugs, especially off-by-one mistakes, live exactly at these points. Random middle values almost never trigger them."},body:`Which values go in the table? Not random ones. Bugs gather at the extremes, so pick inputs where the code's behaviour changes. An input at the extreme or the changeover point is called an **edge case**.

Here's how each of our four rows was chosen:

| Row | Why it's there |
|---|---|
| **0** | Zero and empty inputs are the smallest possible case. A **loop** (code that repeats) often skips them. (This row found our bug!) |
| **61** | A **boundary value**: the *last* number that fits in one character (\`"Z"\`) |
| **62** | The *first* number that needs two characters (\`"10"\`) |
| **3843** | The largest value we care about: the biggest two-character code |

Where does 3843 come from? Two characters can each be one of 62 symbols, so there are 62 × 62 = 3,844 different two-character codes. Counting from 0, the last one is 3,844 − 1 = **3,843**, which is \`"ZZ"\`.

Why are boundaries so popular with bugs? Because of the **off-by-one** mistake: being one too many or one too few, like writing \`>\` where you meant \`>=\`. If the code put the changeover between 62 and 63 instead of 61 and 62, a random value like 1,000 would never notice. The pair **61 / 62** catches it immediately.

Finally, **invalid input** (things the function should refuse, like −1) gets its own test with \`pytest.raises\`, as we did earlier.

A good checklist for any function:
1. zero / empty,
2. one either side of every boundary,
3. the biggest value you promise to handle,
4. invalid input.`,words:["loop","edge case","boundary value","off-by-one"],quiz:{q:"With 62 symbols, what's the smallest number that needs THREE characters?",options:["3,843","3,844","186"],answer:1,why:"Two characters cover 62 × 62 = 3,844 codes: 0 to 3,843. So 3,844 is the first that needs a third character. A good test would include both 3,843 and 3,844."}},{emoji:"🧭",title:"Worked example: watch pytest run",explain:{what:"A step-by-step trace of pytest discovering and running the parametrized test against the fixed code.",how:"pytest finds the file, rewrites its asserts, expands the decorator into four tests, then runs each one: the function loops through divmod until n is 0, and each assert compares the result with the expected value.",why:"Tracing it by hand shows that the four rows cover different paths through the code, which is exactly what good test inputs should do."},body:'Let\'s trace exactly what happens when you type `pytest -q` in a folder holding the **fixed** `shorten.py` and `test_param.py`.\n\n| Step | What pytest does | State afterwards |\n|---|---|---|\n| 1 | Scans the folder for files named `test_*.py` | Finds `test_param.py` |\n| 2 | Reads in the file, rewriting each `assert` so it can report both sides | `test_known_values` is ready |\n| 3 | Sees the parametrize decorator with 4 rows | Creates 4 tests: `[0-0]`, `[61-Z]`, `[62-10]`, `[3843-ZZ]` |\n| 4 | Runs `[0-0]`: `to_base62(0)` hits `if n == 0` and returns `"0"` | `"0" == "0"`, prints `.` |\n| 5 | Runs `[61-Z]`: loop once, `divmod(61, 62)` is (0, 61), out = `"Z"`, n = 0 | `"Z" == "Z"`, prints `.` |\n| 6 | Runs `[62-10]`: first pass `divmod(62, 62)` is (1, 0), out = `"0"`, n = 1 | loop continues |\n| 7 | Second pass `divmod(1, 62)` is (0, 1), out = `"1" + "0"` = `"10"`, n = 0 | `"10" == "10"`, prints `.` |\n| 8 | Runs `[3843-ZZ]`: `divmod(3843, 62)` is (61, 61), out = `"Z"`, n = 61 | loop continues |\n| 9 | `divmod(61, 62)` is (0, 61), out = `"ZZ"`, n = 0 | `"ZZ" == "ZZ"`, prints `.` |\n| 10 | Prints the summary | `4 passed in 0.00s` |\n\nCheck step 8 yourself: 61 × 62 = 3,782, and 3,843 − 3,782 = 61. So 3843 is "61 sixty-twos and 61 left over", and both 61s become `"Z"`. ✅\n\nNotice how each row exercised a *different path* through the code: row 0 used the special case, row 61 looped once, rows 62 and 3843 looped twice. That\'s the sign of well-chosen rows: together they visit every corner of the function.',quiz:{q:"In step 6, why does the loop continue after the first pass?",options:["Because n became 1, and 1 > 0 is still true","Because out is empty","Because 62 is a boundary value"],answer:0,why:'`divmod(62, 62)` is (1, 0), so n becomes 1. The loop repeats while n > 0, so it runs once more and produces `"10"`.'}},{emoji:"🍽️",title:"Fixtures: the waiter who sets the table",explain:{what:"A fixture is a function marked `@pytest.fixture` that builds something tests need and hands it to them.",how:"A test asks for a fixture by using its name as a parameter. pytest runs the fixture, passes in the result, and by default does this freshly for every test. With yield, code after the yield runs as cleanup.",why:"Shared setup is written once instead of copy-pasted, and every test starts from a clean slate, so tests can't break each other."},body:"Often several tests need the same starting ingredients. Copying that setup into every test is tedious, and copies drift apart. pytest's answer is the **fixture**: a function that prepares something a test needs and hands it over. Like a waiter who sets a fresh table before each guest sits down. 🍽️\n\n```python\nimport pytest\n\n@pytest.fixture\ndef basket():\n    return [1000, 500]       # two items, prices in cents\n\ndef test_basket_has_two_items(basket):\n    assert len(basket) == 2\n\ndef test_adding_changes_only_this_copy(basket):\n    basket.append(250)\n    assert sum(basket) == 1750\n```\n\nLine by line:\n- `@pytest.fixture` is a decorator saying *\"this function is a fixture\"*.\n- `basket()` returns a **list** (an ordered collection, written in square brackets) of two prices in cents.\n- `def test_basket_has_two_items(basket):` asks for the fixture simply by **naming it as a parameter**. pytest sees the name `basket`, runs the fixture, and passes in what it returned. **`len`** counts the items: 2.\n- The second test calls `basket.append(250)`. `append` is a **method**: a function that belongs to a value and is called with a dot. It adds 250 to the end of the list. **`sum`** adds everything up: 1000 + 500 + 250 = 1750.\n\nKey detail: pytest runs the fixture **fresh for every test**. The second test's `append` doesn't leak into the first test, because each one got its own brand-new list. Tests that share leftovers become flaky; fresh fixtures prevent that.\n\nTwo extras:\n- If setup needs **cleanup** afterwards (closing a file, deleting a test database), write **`yield`** instead of `return`. The code after the `yield` line runs once the test finishes.\n- Fixtures used across many test files go in a file called **`conftest.py`**, which pytest reads in automatically.",words:["fixture","list","len","method","append","sum","yield","conftest.py"],quiz:{q:"Test A appends an item to the `basket` fixture. Test B runs next and checks `len(basket)`. What does test B see?",options:["2, because each test gets a fresh basket","3, because test A's item is still there","0, because fixtures are emptied"],answer:0,why:"pytest calls the fixture again for each test, so test B gets a brand-new `[1000, 500]`. Test A's change can't leak across."}},{emoji:"🌍",title:"Boundaries: where your code meets the world",explain:{what:"A boundary is where your code touches the outside world: network, clock, disk, database, payment company. The logic is the rules you wrote, like the discount.",how:"You pass the boundaries into the function as inputs (dependency injection). In tests you pass in fakes for the boundaries, while the logic runs for real.",why:"Faking boundaries makes tests fast, free and deterministic. Faking the logic would mean testing the fake instead of your code, so the test would prove nothing."},body:`Now a function that touches the outside world. A shop's \`checkout\` gives **10% off on Saturdays**, so it reads the current time, and it charges a payment company over the network. A service your code talks to through an agreed set of requests is called an **API**: a payment company's API is its "menu" of things your code can ask it to do, like "charge this card".

\`\`\`python
# checkout.py
from datetime import datetime

def price_in_cents(items: list[int], now: datetime) -> int:
    # Pure pricing rule: 10% off every Saturday
    total = sum(items)
    if now.weekday() == 5:          # Monday is 0, so Saturday is 5
        total = total * 90 // 100
    return total

def checkout(items, clock, payments) -> str:
    total = price_in_cents(items, clock.now())
    return payments.charge(total)
\`\`\`

- \`datetime\` is Python's tool for dates and times. \`now.weekday()\` gives the day as a number: Monday 0 ... Saturday 5.
- \`price_in_cents\` is the **logic**: pure arithmetic. 1500 cents on a Saturday becomes 1500 × 90 // 100 = 1350.
- \`checkout\` is the glue: it asks a \`clock\` for the time, works out the price, and asks \`payments\` to charge it.

The places where code touches the outside world (the network, the clock, the disk, a database, a payment company) are its **boundaries**.

Notice \`checkout\` *receives* the clock and payments as inputs instead of creating them inside. Handing a function the things it depends on is called **dependency injection**, and it's what makes testing easy: in a test, we can hand it fakes. 🎭

Why fake them? The real clock makes the test **non-deterministic** (giving different results on different runs): a Saturday-discount test would pass only on Saturdays! A test should be **deterministic**: same input, same result, every time. And the real payment API is slow, might be down, and would charge **real money**. 💸

But **keep the logic real.** If you also faked \`price_in_cents\` to return 1350, the test would pass even if the real discount code were completely wrong. It would prove nothing.`,words:["API","datetime","logic","boundary","dependency injection","deterministic","non-deterministic"],quiz:{q:"You're unit-testing `checkout`. Which should you replace with a fake?",options:["`price_in_cents`, so the test is simpler","Nothing: use the real payment company","The clock and the payment object, but not `price_in_cents`"],answer:2,why:"The clock and payments are boundaries: slow, unpredictable or costly. `price_in_cents` is the logic you're actually checking, so faking it would make the test meaningless."}},{emoji:"🎭",title:"Building fakes: stunt doubles for the clock and the bank",explain:{what:"A fake is a hand-written stand-in for a boundary that behaves the same from the outside but does something simple and predictable.",how:"FakeClock has a now() method that always returns a fixed time; FakePayments has a charge() method that records the amount in a list instead of contacting a bank. Fixtures build them and hand them to the tests.",why:"Because the fakes are fixed and in memory, the tests are fast and deterministic, while the real discount logic still runs and gets checked."},body:`A **fake** is a simple working stand-in you write yourself, like a clock that always says 2 p.m. on a Saturday. Fakes and mocks (next bite) are both **test doubles**: stunt doubles that take the dangerous or unpredictable role so the star (your logic) can be filmed safely. 🎬

To build them we use a **class**: a blueprint for making **objects**, where an object is a bundle of data plus the methods that work on it.

\`\`\`python
# test_checkout.py
from datetime import datetime
import pytest
from checkout import checkout

class FakeClock:
    def __init__(self, fixed: datetime):
        self.fixed = fixed
    def now(self) -> datetime:
        return self.fixed

class FakePayments:
    def __init__(self):
        self.charged = []          # remembers every amount we were asked to charge
    def charge(self, cents: int) -> str:
        self.charged.append(cents)
        return "fake-receipt-1"

@pytest.fixture
def payments():
    return FakePayments()

@pytest.fixture
def saturday():
    return FakeClock(datetime(2026, 11, 28, 14, 0))   # 28 Nov 2026 is a Saturday

def test_saturday_discount_is_charged(saturday, payments):
    receipt = checkout([1000, 500], saturday, payments)
    assert payments.charged == [1350]
    assert receipt == "fake-receipt-1"

def test_weekday_full_price(payments):
    tuesday = FakeClock(datetime(2026, 12, 1, 9, 0))
    checkout([1000, 500], tuesday, payments)
    assert payments.charged == [1500]
\`\`\`

Block by block:
- \`class FakeClock:\` defines the blueprint. **\`__init__\`** is the setup method that runs when an object is made; **\`self\`** means *"this particular object"*, so \`self.fixed = fixed\` stores the time inside it. Its \`now()\` method has the same name as a real clock's, but always returns that stored time.
- \`FakePayments\` has a \`charge()\` method just like a real payment object's, but instead of calling the bank it writes the amount into the list \`self.charged\` and returns a made-up receipt.
- Two fixtures build fresh fakes for each test.
- Test 1: 1000 + 500 = 1500 cents, Saturday, 10% off → **1350**. We assert that exactly 1350 was sent to payments.
- Test 2: Tuesday, so full price: **1500**.

Result: \`2 passed in 0.00s\`. Under a millisecond, the same answer every day of the week, and no bank was harmed. 🏦`,words:["fake","test double","class","object","__init__","self"],quiz:{q:"In `test_weekday_full_price`, why is the expected charge 1500, not 1350?",options:["Because FakePayments always adds 150","Because 1 Dec 2026 is a Tuesday, so no Saturday discount applies","Because the fake clock is broken"],answer:1,why:"The fake clock returns a Tuesday, so `weekday()` is 1, not 5. The discount rule doesn't fire, and the full 1000 + 500 = 1500 is charged."}},{emoji:"🤖",title:"Ready-made mocks (and where each test sits)",explain:{what:"A mock is a stand-in built by a library (Python's unittest.mock) that accepts any call and records how it was called.",how:"You create Mock(), set return_value for the methods your code will call, run your code, then ask the mock questions like assert_called_once_with(1350).",why:"It saves writing fake classes by hand and lets you check not just the result but that the boundary was called correctly, such as charging exactly 1350 once."},body:`Writing a fake class can be more work than it's worth. Python comes with a ready-made library, **\`unittest.mock\`**, that builds stand-ins for you. A **mock** is a stand-in made by a library that accepts any method call and **records how it was called**, so you can check that afterwards.

\`\`\`python
from unittest.mock import Mock
from datetime import datetime

def price_in_cents(items, now):
    total = sum(items)
    return total * 90 // 100 if now.weekday() == 5 else total

def checkout(items, clock, payments):
    return payments.charge(price_in_cents(items, clock.now()))

clock = Mock()
clock.now.return_value = datetime(2026, 11, 28, 14, 0)
payments = Mock()
payments.charge.return_value = "r-1"

assert checkout([1000, 500], clock, payments) == "r-1"
payments.charge.assert_called_once_with(1350)
print("mock checks passed")
\`\`\`

- \`Mock()\` makes a stand-in that will happily accept any call.
- \`clock.now.return_value = ...\` means *"when \`now()\` is called, give back this Saturday"*.
- \`payments.charge.return_value = "r-1"\` makes \`charge\` return a fake receipt.
- **\`assert_called_once_with(1350)\`** checks that \`charge\` was called exactly once, with 1350. Running this prints \`mock checks passed\`.

pytest also has a built-in fixture called **\`monkeypatch\`** that temporarily replaces a function or setting inside your code for the length of one test, then puts it back.

**Where would each test sit in a real shop?**

\`\`\`text
End-to-end (1 test):   open the site, add two items, pay with a test card, see "Thank you".
Integration (2 tests): save an order to a real test database and read it back;
                       call the payment company's practice API once with a test key.
Unit (many tests):     to_base62 on 0, 61, 62, 3843, -1; price_in_cents on a Saturday,
                       a weekday, an empty basket; checkout with FakeClock and FakePayments.
\`\`\`

A pyramid! 🔺`,words:["unittest.mock","mock","assert_called_once_with","monkeypatch"],quiz:{q:"What does `payments.charge.assert_called_once_with(1350)` check?",options:["That charge returned 1350","That 1350 is a Saturday","That charge was called exactly one time, with 1350 as its input"],answer:2,why:'Mocks record their calls. This line checks the recording: one call, and the amount passed in was 1350. The return value was set separately to "r-1".'}},{emoji:"🪤",title:"Traps beginners fall into",body:"Everyone falls into at least one of these:\n\n1. **Writing only end-to-end tests.** It *feels* thorough, but it builds the slow, flaky ice-cream cone. Push each check down to the lowest layer that can catch it.\n2. **Never seeing a test fail.** A test that passes first time may be asserting the wrong thing. Break the code on purpose once, or write the test before the fix (as we did with `test_zero`).\n3. **Many asserts on unrelated inputs in one test.** The first failure hides the rest. Use `parametrize`.\n4. **Mocking the thing you're testing.** If the pricing function is replaced by a mock, you're testing the mock, not your code. Fake only the boundaries: network, clock, disk, database, randomness.\n5. **Tests that depend on each other.** One test leaves data behind and the next relies on it, so running them in a different order breaks things. Use fixtures so every test starts fresh.\n6. **Logic inside tests.** Loops and `if`s in a test can have their own bugs, and then who tests the tests? Keep each test straight: set up the inputs, call the code, assert.\n7. **Vague names** like `test_1`. The name should say which behaviour broke: `test_negative_raises`.\n8. **Choosing inputs at random.** 17 and 500 rarely find bugs. Zero, both sides of every boundary and the biggest value do.",quiz:{q:"A test replaces `price_in_cents` with a mock that always returns 1350, then asserts that 1350 was charged. What's wrong?",options:["It's too slow","It only tests the mock, so it would pass even if the real discount code were broken","Nothing, it's a perfect unit test"],answer:1,why:"The logic under test has been swapped for a fake answer, so the test can't fail for a real discount bug. Mock the boundaries (clock, payments), never the logic you're checking."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**After any coding question**, don't stop at *"I think it works"*. Say:
> *"I'd test this with pytest: a normal case, the boundaries and the failure case."*

Then write two or three lines, like \`assert to_base62(0) == "0"\` and \`assert to_base62(62) == "10"\`. A normal, everything-goes-right case is often called the **happy path**.

**If asked "how would you test this feature?"**, place tests on the pyramid out loud:
> *"Unit tests for the pricing rule, using parametrize over the boundary dates. An integration test for the database code against a test database, because that's where wrong column names show up. One end-to-end test for the checkout journey."*

Mention **fixtures** and **parametrize** by name: it shows you've really used pytest.

**Follow-ups to expect, with short answers:**

| Question | What to say |
|---|---|
| *"What do you mock?"* | The boundaries: network, clock, database. Never the logic under test, or the test proves nothing. |
| *"Why not just test end to end?"* | Slow, flaky, and a failure doesn't say which function broke. |
| *"Why parametrize instead of several asserts?"* | Each case passes or fails on its own, so one failure can't hide the others, and the rows document the behaviour. |
| *"How do you make code easier to test?"* | Pass dependencies like the clock in as inputs (dependency injection). |
| *"What do you do about a flaky test?"* | Find the hidden dependency on time, order or the network and remove it, rather than rerunning until green. |

Interviewers love candidates who think about testing without being asked. It's a strong signal you've shipped real code. 💪`,words:["happy path"],quiz:{q:'An interviewer asks: "Why not just write end-to-end tests for everything?" Best answer?',options:[`"They're slow and flaky, and a failure doesn't tell you which function broke, so most checks belong in unit tests."`,'"End-to-end tests are always wrong."',`"Because pytest can't run them."`],answer:0,why:"It names the real costs (time, flakiness, vague failures) and points to the fix (push checks down the pyramid). The other answers are false."}},{emoji:"🏁",title:"Recap: you can test like a pro",body:`Look how far you've come:

- 🧪 A **test** runs your code with a chosen input and **asserts** the expected result. Silence means pass; an AssertionError means fail.
- 🍰 **Unit tests** check one function in isolation: milliseconds each, and a failure points at the broken function. Keep **thousands**.
- 🔗 **Integration tests** check real pieces together and catch gaps like a **wrong SQL column name**. Keep fewer.
- 🛒 **End-to-end tests** prove the product works for a person but are slow and **flaky**. Keep a handful for **critical paths**.
- 🍦 An **inverted pyramid** (300 E2E, 20 unit) is slow and flaky, so **nobody trusts it**. Rebalance by moving each check to the lowest layer that can catch it.
- 📂 pytest runs every \`test_*\` function in every \`test_*.py\` file. A **plain assert** is enough, because pytest **rewrites** it to show both sides on failure.
- 📋 **parametrize** makes each row its own test, so **one failure never hides another**, and the rows document the behaviour.
- 🎯 Choose rows from **edge cases**: zero, both sides of each boundary (61 and 62), the largest value (3843), plus invalid input.
- 🍽️ **Fixtures** build shared setup and hand a fresh copy to any test that names them.
- 🎭 **Fake the boundaries** (clock, network, database) to keep tests fast and deterministic. **Never fake the logic** you're testing.

Next up: the **✅ Check** step. You'll explain three of these ideas in your own words. You've got this! 🎉`,quiz:{q:"Last one! Your checkout function calls a payment API and reads the clock. Which plan is right?",options:["Use the real API and real clock so it's realistic","Mock everything, including the pricing logic","Fake the clock and the payment API (perhaps via fixtures), keep the pricing logic real"],answer:2,why:"Faking the boundaries makes the test fast and deterministic; keeping the logic real means the test actually checks your code. Fixtures supply the fakes without copy-paste."}}],glossary:[{term:"software",meaning:"The programs that run on computers and phones, such as apps and websites."},{term:"program",meaning:"A list of instructions that a computer follows, one after another."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"bug",meaning:"A mistake in code that makes a program do the wrong thing."},{term:"test",meaning:"A small program that runs your real code with a chosen input and checks the answer is what you expected."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function, as in def add_tip(bill):"},{term:"return",meaning:"Inside a function, hands the answer back to whoever used the function and stops the function."},{term:"==",meaning:"Python's way of asking whether two things are equal. One = stores a value; two == compare."},{term:"assert",meaning:'The Python word meaning "this must be true here". If it is false, Python stops with an AssertionError.'},{term:"assertion",meaning:"A statement that something must be true at a certain point, written in Python with assert."},{term:"*",meaning:"Python's multiplication sign: 3 * 4 is 12."},{term:"//",meaning:`Python's "divide and drop the remainder": 22000 // 100 is 220, and 9 // 2 is 4.`},{term:"AssertionError",meaning:"The error Python raises when an assert is false. In a test, it means the test failed."},{term:"unit test",meaning:"A test of one small piece of code, usually one function, on its own, with no network, files or database. Runs in about a millisecond."},{term:"in isolation",meaning:"On its own, cut off from everything else, so nothing outside can affect the result."},{term:"network",meaning:"The connections that let computers talk to each other, such as the internet. Slow and unreliable compared with memory."},{term:"disk",meaning:"A computer's long-term storage, where files are kept even when the power is off."},{term:"database",meaning:"A program that stores lots of information in an organised way so it can be searched and updated, like a giant spreadsheet."},{term:"memory",meaning:"The fast, short-term workspace where a running program keeps its values. Much quicker to reach than the disk or network."},{term:"millisecond",meaning:"One thousandth of a second."},{term:"integration test",meaning:"A test that checks two or more real pieces working together, such as your code and a real test database."},{term:"SQL",meaning:'Structured Query Language (said "sequel"): the language used to ask a database for information or change it.'},{term:"query",meaning:"A question or command sent to a database, usually written in SQL."},{term:"table",meaning:"Where a database keeps one kind of data, in rows and named columns, like one sheet of a spreadsheet."},{term:"column",meaning:"One named field in a database table, like a heading in a spreadsheet (for example long_url)."},{term:"URL shortener",meaning:"A service that turns a long web address into a short code that leads to the same page."},{term:"URL",meaning:"A web address, such as https://example.com/page."},{term:"error",meaning:`The computer's way of saying "I can't do that": the program stops and reports what went wrong.`},{term:"end-to-end test",meaning:"A test that drives the whole finished product the way a person would, for example clicking through a website to buy something."},{term:"E2E",meaning:"Short for end-to-end, as in an E2E test."},{term:"browser",meaning:"The app you use to visit websites, such as Chrome, Safari or Firefox."},{term:"flaky test",meaning:"A test that sometimes passes and sometimes fails with no change to the code, usually because it depends on timing, the network or leftover data."},{term:"critical path",meaning:"A journey through the product that must never break, such as signing up, logging in or paying."},{term:"test suite",meaning:"All of a project's tests together."},{term:"testing pyramid",meaning:"The rule of thumb: many fast unit tests at the bottom, fewer integration tests in the middle, a handful of end-to-end tests at the top."},{term:"inverted pyramid",meaning:"A test suite shaped upside down, with many slow end-to-end tests and few unit tests. Also called an ice-cream cone; slow and flaky."},{term:"base 62",meaning:"Writing numbers with 62 different symbols per position (digits plus lowercase and uppercase letters), instead of the usual 10."},{term:"variable",meaning:"A name that holds a value, like ALPHABET or out, so you can use or change it later."},{term:"string",meaning:'A piece of text in code, written inside quotes, such as "hello".'},{term:"index",meaning:"A position number inside a string or list, counting from 0. ALPHABET[0] is the first character."},{term:"integer",meaning:"A whole number with no fractional part, like 7, 0 or -3. Python calls the type int."},{term:"raise",meaning:"To stop a function on purpose and report an error, as in raise ValueError(...)."},{term:"ValueError",meaning:`A kind of Python error meaning "this value isn't allowed here", such as a negative number where only positive ones make sense.`},{term:"while loop",meaning:"Code that repeats its indented lines over and over as long as a condition stays true, like while n > 0:"},{term:"divmod",meaning:"A Python tool that divides and gives two answers at once: how many whole times it fits, and what's left over. divmod(125, 62) is (2, 1)."},{term:"remainder",meaning:"What's left over after dividing as many whole times as possible. 125 divided by 62 is 2, remainder 1."},{term:"pytest",meaning:"The most popular Python tool for finding and running tests. You run it by typing pytest in a terminal."},{term:"terminal",meaning:"An app where you type commands for the computer to run, as text."},{term:"naming convention",meaning:"An agreed habit for naming things, which tools rely on. pytest looks for names starting with test_."},{term:"file",meaning:"A named document stored on the disk, such as shorten.py."},{term:"import",meaning:"The Python word that brings in code from another file or library so you can use it."},{term:"pytest.raises",meaning:"A pytest tool used as with pytest.raises(ValueError): to check that the indented code raises that error."},{term:"flag",meaning:"An extra option typed after a command to change how it behaves, such as -q for quiet."},{term:"empty string",meaning:`Text with nothing in it, written "" or ''.`},{term:"assert rewriting",meaning:"pytest quietly changing your assert lines when it reads a test file, so a failure can show the values on both sides."},{term:"parametrize",meaning:"A pytest decorator that runs one test function once for each row of inputs, as separate tests."},{term:"parameter",meaning:"A named input that a function receives, like bill in def add_tip(bill)."},{term:"decorator",meaning:"A line starting with @ just above a function that tells a tool to treat the function specially, such as @pytest.fixture."},{term:"loop",meaning:"Code that repeats the same instructions again and again, for example while a condition is true."},{term:"edge case",meaning:"An input at an extreme or at a point where behaviour changes, such as zero, a boundary value or the largest input. Bugs gather there."},{term:"boundary value",meaning:"A value right at a changeover point, like 61 (last one-character code) and 62 (first two-character code)."},{term:"off-by-one",meaning:"A mistake where a count or limit is one too many or one too few, like using > where you meant >=."},{term:"fixture",meaning:"A pytest function, marked @pytest.fixture, that prepares something tests need and hands it to any test that names it as a parameter."},{term:"list",meaning:"An ordered collection of values in square brackets, like [1000, 500]."},{term:"len",meaning:"A Python tool that counts the items in a list: len([1000, 500]) is 2."},{term:"method",meaning:"A function that belongs to a value and is called with a dot, like basket.append(250)."},{term:"append",meaning:"A list method that adds an item to the end of the list."},{term:"sum",meaning:"A Python tool that adds up all the numbers in a list: sum([1000, 500]) is 1500."},{term:"yield",meaning:"Used in a fixture instead of return: it hands the value to the test, and code after it runs as cleanup once the test ends."},{term:"conftest.py",meaning:"A specially named file where you put fixtures shared by many test files. pytest reads it automatically."},{term:"API",meaning:"Application Programming Interface: the agreed set of requests one program can send to another, like a payment company's menu of actions."},{term:"datetime",meaning:"Python's built-in tool for working with dates and times."},{term:"logic",meaning:'The rules your own code carries out, such as "10% off on Saturdays". This is what tests should check for real.'},{term:"boundary",meaning:"A place where your code touches the outside world: the network, the clock, the disk, a database or a payment company."},{term:"dependency injection",meaning:"Handing a function the things it relies on (like a clock) as inputs, instead of letting it create them, so tests can pass in fakes."},{term:"deterministic",meaning:"Giving the same result every time for the same input. Good tests are deterministic."},{term:"non-deterministic",meaning:"Able to give different results on different runs, for example because it depends on today's date."},{term:"fake",meaning:"A simple, hand-written stand-in for a boundary, such as a clock that always returns the same time."},{term:"test double",meaning:"Any stand-in used in a test in place of a real boundary. Fakes and mocks are both test doubles."},{term:"class",meaning:"A blueprint for making objects that share the same methods, written with the word class."},{term:"object",meaning:"A bundle of data plus the methods that work on it, made from a class."},{term:"__init__",meaning:"The setup method of a class. It runs automatically when a new object is made."},{term:"self",meaning:`Inside a class's methods, the name for "this particular object", used to store and read its data.`},{term:"unittest.mock",meaning:"Python's built-in library for making mocks."},{term:"mock",meaning:"A stand-in made by a library that accepts any call and records how it was called, so the test can check it afterwards."},{term:"assert_called_once_with",meaning:"A mock method that checks the mock was called exactly once, with the given inputs."},{term:"monkeypatch",meaning:"A built-in pytest fixture that temporarily replaces a function or setting during one test and puts it back afterwards."},{term:"happy path",meaning:"The normal case where everything goes right, as opposed to edge cases and errors."}]};export{e as default};
