const e={id:"test-tdd-breaking-tests",unitId:"testing-debugging",order:2,title:"TDD and writing tests that break things",summary:"Test-driven development (TDD) is a short repeating rhythm: write a test that fails, write the smallest code that makes it pass, then tidy up while the tests stay green. The deeper skill is choosing tests that would actually catch a bug: empty input, one item, boundaries, negatives, huge input and malformed input. This lesson walks through a full TDD cycle with real pytest output, hunts bugs in an `average` function, and shows why tests should check behaviour rather than internal details.",keyPoints:["Red, green, refactor: write a failing test, run it and see it fail for the right reason, write the smallest code that passes, then clean up with all tests green.","A test you have never seen fail proves nothing: it may be missing its assert or checking the wrong thing.","TDD leaves you with a regression suite and a known-good state to return to after every few minutes of work.","Breaking cases to try on any function: empty, one, boundaries, duplicates, negatives, huge, malformed, ordering, time.","Test the observable contract (return values, raised errors, visible state), not which internal helpers were called; then refactoring cannot break the tests.","Property-based thinking states a rule that must hold for every input, such as min <= average <= max, and checks it on many generated inputs.","When you fix a bug, first write a test that reproduces it, watch it fail, then fix it."],body:"",resources:[{title:"pytest documentation",url:"https://docs.pytest.org/en/stable/",type:"article",free:!0},{title:"Hypothesis documentation (property-based testing)",url:"https://hypothesis.readthedocs.io/en/latest/",type:"article",free:!0},{title:"Real Python: Effective Python testing with pytest",url:"https://realpython.com/pytest-python-testing/",type:"article",free:!0}],video:{youtubeId:"B1j6k2j2eJg",title:"Test-Driven Development In Python // The Power of Red-Green-Refactor",channel:"ArjanCodes"},check:[{q:"Explain why a test you have never seen fail proves nothing, and how the red step guards against it.",rubric:["A test that passes immediately may be testing nothing or asserting the wrong thing","Red requires running the test first and seeing it fail for the right reason (missing feature, not a typo)","Then write the smallest code to pass, then refactor with the suite green","This gives a regression suite and a known-good state to return to"]},{q:"Take `average(numbers)`. List the breaking cases you would write before implementation and say what each one is hunting for.",rubric:["Empty list: division by zero","Single element: off-by-one errors","Negative numbers and huge lists: sign handling and performance or recursion limits","Malformed input such as strings or None: type handling and clear errors"]},{q:"A colleague's test asserts that an internal helper was called twice. Explain why this is fragile and how you would rewrite it around behaviour.",rubric:["Tests of implementation details break on refactors that preserve behaviour","Assert on the observable contract: the output or state change the caller sees","Property-based thinking: what must always be true for any input","Tests should let you refactor with confidence rather than lock in structure"]}],bites:[{emoji:"🔔",title:"The silent smoke alarm",body:`You fit a smoke alarm to the ceiling. It stays silent, and you feel safe. 😌

But wait: silence means nothing unless you've pressed the **test button** at least once and heard it scream. An alarm with a flat battery is *also* silent. From the outside, a working alarm and a dead one look exactly the same.

Programmers have the same problem. They write **code** (instructions for a computer) and then write **tests**: small extra programs that run the code and check the answer. A test that has only ever passed might be working perfectly... or it might be checking nothing at all. You can't tell which.

The second problem is *what* to test. Most people check one typical input ("the average of 2, 4 and 6 is 4"), see it pass, and move on. But a **bug** (a mistake in code) loves the unusual inputs: an empty list, a single item, a negative number, a million items, some text where a number was expected. A test suite that only checks the typical case is decoration. 🎀

**In this lesson you'll learn to:**
- work in the *red, green, refactor* rhythm, a habit called test-driven development,
- explain why a test you've never seen fail proves nothing,
- list the "breaking cases" for any function and say what each one hunts for,
- spot fragile tests that check the wrong things, and fix them,
- and state rules that must hold for *every* input, then let the computer try hundreds.

Every word gets explained the first time it appears. Let's press the test button! 🔴`,words:["code","test","bug"],quiz:{q:"Why is a smoke alarm that has never beeped not reassuring?",options:["Because a dead alarm is also silent, so silence alone proves nothing","Because alarms are always broken","Because beeping wastes battery"],answer:0,why:"A working alarm and a dead one both stay quiet on a normal day. Only pressing the test button and hearing it scream proves it can warn you. Tests are exactly the same."}},{emoji:"🧪",title:"Tests in two minutes",explain:{what:"A test is a small function that runs your code with a chosen input and checks the result with assert. pytest is the tool that runs them.",how:"pytest finds files and functions named test_..., runs each one, and reports a dot (green, passed) or an F (red, failed). An assert that's false makes the test fail.",why:"Red and green are the signals you'll steer by in TDD: you'll deliberately make a test red, then make it green."},body:'Let\'s make sure the basic pieces are clear. This course uses **Python**, a programming language that reads almost like English.\n\n- A **function** is a named recipe of instructions. You create one with **`def`** (short for *define*), and it can hand an answer back with **`return`**.\n- **`==`** asks *"are these equal?"* (one `=` stores a value; two compare).\n- **`assert`** means *"this must be true right now"*. If it\'s false, Python stops with an error and the test fails. A line like that is an **assertion**.\n\n```python\ndef double(x):\n    return x * 2\n\ndef test_double():\n    assert double(4) == 8\n```\n\nLine by line: `def double(x):` creates a function that takes one input, `x`. `return x * 2` hands back x times 2 (`*` means multiply). `def test_double():` creates a test, which is just another function. `assert double(4) == 8` runs the real code and insists the answer is 8.\n\nThe tool that runs tests is **pytest**. It finds every **file** (a named document saved on the computer) whose name starts with `test_`, runs every function inside whose name starts with `test_`, and prints one character per test: `.` for passed, `F` for failed.\n\nMost tools colour a failure **red** and a pass **green**, so programmers just say *"the test is red"* or *"we\'re green"*. 🔴🟢 Those two colours are the heartbeat of this lesson.',words:["Python","function","def","return","==","assert","assertion","*","pytest","file","red","green"],quiz:{q:"pytest prints `..F`. What happened?",options:["Three tests ran; the first two passed and the third failed","One test ran three times","All three tests failed"],answer:0,why:"One character per test, in order: `.` is a pass, `F` is a failure. So tests one and two are green and test three is red."}},{emoji:"🔁",title:"Red, green, refactor: the TDD rhythm",explain:{what:"TDD is a way of working where each small feature starts with a failing test: red, then green, then refactor.",how:"Red: write a test and watch it fail for the right reason. Green: write the least code that passes. Refactor: tidy the code while all tests stay green. Repeat for the next behaviour.",why:"Seeing red proves the test can catch a problem; the smallest code keeps every line covered by a test; refactoring while green proves the cleanup didn't change behaviour."},body:`**Test-driven development**, shortened to **TDD**, means writing the test *before* the code, in tiny cycles of three steps. Each cycle takes a few minutes. 🔄

**1. Red.** Write a test for the next small piece of behaviour you want. Run it. It **must fail**, and fail **for the right reason**: because the feature doesn't exist yet, not because you mistyped something in the test.

**2. Green.** Write the **smallest** amount of code that makes the test pass. "Smallest" is deliberate. If simply returning \`0\` passes, that's fine for now. The next test will force you to write the real logic.

**3. Refactor.** To **refactor** is to change the inside of code to make it cleaner without changing what it does from the outside. Like reorganising a kitchen drawer: everything's still there, just easier to find. You only do this while everything is green. Then run the tests again: still green means you changed the shape without changing the behaviour.

\`\`\`text
      ┌──────────────┐
      │  RED         │  write a failing test, see it fail for the right reason
      └──────┬───────┘
             ▼
      ┌──────────────┐
      │  GREEN       │  smallest code that passes
      └──────┬───────┘
             ▼
      ┌──────────────┐
      │  REFACTOR    │  tidy up, tests stay green
      └──────┬───────┘
             └──────► back to RED for the next behaviour
\`\`\`

Why such small steps? Because when something breaks, it broke in the last few minutes of work, which is easy to find. Big leaps mean big searches. 🔍`,words:["test-driven development","TDD","refactor"],quiz:{q:"You're in the refactor step and a test turns red. What does that tell you?",options:["Your tidy-up changed the behaviour, so undo or fix it","The test is flaky, so ignore it","It's time to write a new feature"],answer:0,why:"Refactoring should change only the inside, never the behaviour. Everything was green before you started, so the new red was caused by the tidy-up."}},{emoji:"🙊",title:"The test that can never fail",explain:{what:"A test with no real check (like a missing assert) passes no matter what the code does.",how:"Without assert, the comparison `cart.total() == 370` is worked out as False and thrown away, so nothing ever fails. Running the test before the code exists exposes it, because you expect red and get green.",why:"Only a test that has been seen to fail is proven able to catch a bug. The red step is the test button on the smoke alarm."},body:`Why insist on seeing red first? Here's a real mistake. Someone tests a shopping cart and forgets one word:

\`\`\`python
# test_cart.py (broken test)
from cart import Cart

def test_total_of_two_items():
    cart = Cart()
    cart.total() == 370          # forgot the word assert
\`\`\`

A few new words to read this:
- **\`import\`** brings in code from another file. \`from cart import Cart\` means *"from the file cart.py, bring in \`Cart\`"*.
- \`Cart\` is a **class**: a blueprint for making things. \`Cart()\` makes one actual cart, which is called an **object**: a bundle of data plus actions.
- An action that belongs to an object is a **method**, called with a dot: \`cart.total()\` asks this cart for its total.

Now run it against a cart whose \`total()\` is broken and always returns 0:

\`\`\`text
.                                                                        [100%]
1 passed in 0.00s
\`\`\`

**It passes.** 😱 The line \`cart.total() == 370\` works out to **\`False\`** (Python's word for *"not true"*), and then... nothing. Without \`assert\`, nobody checks it. The answer is thrown away. This test will pass forever, whatever the cart does.

If the author had run the test *before* building the cart and expected red, a suspicious green would have given the mistake away at once.

That's what the red step guards against. A test that has never failed might:
- assert nothing at all (like this one),
- assert the wrong thing (comparing a value with itself),
- or test a different function from the one you meant.

A test you've never seen fail **proves nothing**. 🔔`,words:["import","class","object","method","False"],quiz:{q:"`def test_tip(): add_tip(100) == 110` passes even though `add_tip` is broken. Why?",options:["pytest skips tests with numbers in them","There's no `assert`, so the comparison is worked out and thrown away","Because 100 is a boundary value"],answer:1,why:"Without `assert`, the line computes True or False and nothing checks it. The fix is `assert add_tip(100) == 110`, then break the code once to see it go red."}},{emoji:"🎯",title:"Red for the right reason",explain:{what:'"Fail for the right reason" means the red message must describe the missing feature, not a mistake inside the test.',how:"After running a new test, read the failure message. If it complains about the behaviour you haven't built yet, it's the right red. If it complains about a typo or a wrong name in the test, fix the test first.",why:"A test that's red because of its own typo can go green for a silly reason, fooling you into believing a feature works."},body:`Seeing red isn't enough. You must read **why** it's red.

Imagine you write a test that calls \`cart.totl()\` by accident (a typo). pytest goes red with a message like:

\`\`\`text
AttributeError: 'Cart' object has no attribute 'totl'. Did you mean: 'total'?
\`\`\`

An **attribute** is any named thing attached to an object, such as a method or a stored value. An **\`AttributeError\`** is the error Python raises when you ask an object for an attribute it doesn't have.

This test is red, but for the **wrong reason**: the test itself is broken, not the feature. If you now "fix" the code until it goes green, you might be fixing your typo by accident and believing you built a feature.

| Failure message | Red for the right reason? |
|---|---|
| \`'Cart' object has no attribute 'total'\` when you haven't written \`total\` yet | ✅ Yes: the feature is missing |
| \`'Cart' object has no attribute 'totl'\` | ❌ No: typo in the test |
| \`assert 0 == 370\` when total isn't written properly yet | ✅ Yes: the behaviour is wrong |
| \`cannot import name 'Crat'\` | ❌ No: typo in the test |

**The habit:** every time a test goes red, read the message and ask: *"Does this describe the missing behaviour I'm about to build?"* If yes, carry on. If no, fix the test first. 🧐`,words:["attribute","AttributeError"],quiz:{q:"Your new test fails with `NameError: name 'Cratt' is not defined`. What should you do?",options:["Start writing the feature: it's red, so we're ready","Fix the typo in the test, then check it fails for the right reason","Delete the test"],answer:1,why:"The test is red because of its own typo, not because the feature is missing. Fix the typo, rerun, and make sure the new message describes the missing behaviour."}},{emoji:"🔴",title:"Cycle 1, red: an empty cart totals zero",explain:{what:"The first TDD cycle starts with a test for the simplest behaviour: an empty cart's total is 0.",how:'We write the test and an empty Cart class, run pytest, and read the failure: "Cart object has no attribute total". That message describes the missing feature.',why:"Starting with the simplest behaviour gets the cycle moving, and reading the message confirms the red is the right kind before writing any real code."},body:`Let's build a tiny shopping cart, TDD style. First, a design choice: prices are whole numbers of **cents** (1.20 is stored as 120). Why? Computers store numbers with decimal points slightly inaccurately. Try this in Python:

\`\`\`python
print(0.1 + 0.2)   # shows: 0.30000000000000004
\`\`\`

\`print\` shows a value on the screen. That tiny error is harmless in science but unacceptable for money. A whole number (an **integer**) is always exact, so we count in cents. 💰

The first behaviour: *an empty cart totals 0.* We write the test, plus an empty class so the import works:

\`\`\`python
# test_cart.py
from cart import Cart

def test_empty_cart_total_is_zero():
    assert Cart().total() == 0
\`\`\`

\`\`\`python
# cart.py
class Cart:
    pass
\`\`\`

\`class Cart:\` starts the blueprint and **\`pass\`** means *"nothing here yet"*. Running \`pytest -q\` (the \`-q\` asks for quiet output):

\`\`\`text
F                                                                        [100%]
=================================== FAILURES ===================================
________________________ test_empty_cart_total_is_zero _________________________

    def test_empty_cart_total_is_zero():
>       assert Cart().total() == 0
               ^^^^^^^^^^^^
E       AttributeError: 'Cart' object has no attribute 'total'

test_cart.py:4: AttributeError
=========================== short test summary info ============================
FAILED test_cart.py::test_empty_cart_total_is_zero - AttributeError: 'Cart' o...
1 failed in 0.01s
\`\`\`

The \`>\` points at the failing line; lines starting \`E\` explain why. Is this red for the right reason? **Yes**: the cart has no \`total\` yet. That *is* the missing feature, not a typo. ✅ On to green.`,words:["cents","print","integer","pass"],quiz:{q:"Why store prices as whole cents (120) instead of 1.20?",options:["Because cents look nicer","Because decimals are stored slightly inaccurately (0.1 + 0.2 isn't exactly 0.3), and money must be exact","Because Python can't print decimals"],answer:1,why:"Numbers with decimal points carry tiny rounding errors. Whole numbers are exact, so counting in cents keeps every total perfectly correct."}},{emoji:"🟢",title:"Cycle 1, green: the shameless cheat",explain:{what:"In the green step you write the least code that makes the current test pass, even a hard-coded answer.",how:"The test only checks an empty cart, so `return 0` is enough. The next test (a cart with items) will fail against this cheat and force the real logic.",why:"Writing only what tests demand means every line of real code is covered by a test, so nothing untested sneaks in."},body:`Now the **smallest** code that passes:

\`\`\`python
# cart.py
class Cart:
    def total(self):
        return 0
\`\`\`

Line by line:
- \`def total(self):\` adds a method called \`total\` to the class. **\`self\`** is the particular cart the method is being called on (Python passes it in automatically).
- \`return 0\` always answers 0.

Run pytest: \`1 passed in 0.00s\`. Green! 🟢

Wait... always returning 0? Isn't that cheating? **Yes, and it's allowed.** 😈 The rule of the green step is: write only what the current test demands. The current test only demands that an *empty* cart is 0.

Why would anyone work like this? Two reasons:

1. **Every line of code is forced by a test.** If you write the whole feature at once, some of it isn't covered by any test, so a bug there would go unnoticed.
2. **The next test will expose the cheat.** As soon as we test a cart with items in it, \`return 0\` will fail, and we'll be *forced* to write real logic, with a test already waiting to check it.

Think of it like a stubborn negotiation: the code gives away only what the tests make it give. 🤝`,words:["self"],quiz:{q:"In the green step, why is `return 0` acceptable for now?",options:["Because 0 is always the right total","Because the only test so far is the empty cart, and the next test will force real logic","Because refactoring will fix it automatically"],answer:1,why:'Green means "pass the current tests with the least code". The next test, a cart with items, fails against `return 0`, so the real logic arrives with a test already guarding it.'}},{emoji:"🛒",title:"Cycle 2: two items expose the cheat",explain:{what:"The second cycle adds a test with real items, which fails against the `return 0` cheat and forces a real total.",how:"The test needs an add method, so it goes red. We add __init__ to give each cart a list, add to append (name, cents) pairs, and total to loop through and add up the cents.",why:"Each test pulls in exactly the code it needs, so by the end every piece of the cart is backed by a test that fails if it breaks."},body:`**Red.** A new test that the cheat can't survive:

\`\`\`python
def test_total_of_two_items():
    cart = Cart()
    cart.add("apple", 120)
    cart.add("bread", 250)
    assert cart.total() == 370
\`\`\`

\`cart = Cart()\` makes a cart and stores it in a **variable** (a name that holds a value) called \`cart\`. Then we add an apple (120 cents) and bread (250 cents) and expect 370.

\`\`\`text
.F                                                                       [100%]
...
E       AttributeError: 'Cart' object has no attribute 'add'
...
1 failed, 1 passed in 0.01s
\`\`\`

The first test still passes (\`.\`). The new one fails because \`add\` is missing. Right reason again. ✅

**Green.** Now real logic appears:

\`\`\`python
# cart.py
class Cart:
    def __init__(self):
        self.items = []

    def add(self, name, cents):
        self.items.append((name, cents))

    def total(self):
        result = 0
        for name, cents in self.items:
            result += cents
        return result
\`\`\`

- **\`__init__\`** is the setup method Python runs automatically when you make a new cart. It gives each cart its own empty **list** (an ordered collection, written with square brackets) called \`self.items\`.
- \`add\` uses **\`append\`**, which adds something to the end of a list. Here it adds a pair like \`("apple", 120)\`.
- \`total\` starts \`result\` at 0, then a **for loop** (code that repeats once for each item in a list) goes through every pair. **\`+=\`** means *"add this on"*, so \`result += cents\` adds each price.

Trace: result = 0 → + 120 = 120 → + 250 = **370**. ✅ Output: \`2 passed in 0.00s\`.`,words:["variable","__init__","list","append","loop","for loop","+="],quiz:{q:"A cart has items costing 120, 250 and 30 cents. Trace `total()`: what's `result` after the second time round the loop?",options:["400","370","120"],answer:1,why:"Start at 0. First pass: 0 + 120 = 120. Second pass: 120 + 250 = 370. (The third pass would make 400.)"}},{emoji:"🧹",title:"Cycle 2, refactor: tidy while green",explain:{what:"Refactoring is changing the inside of code to make it cleaner while keeping its behaviour identical.",how:"With all tests green, we replace the loop with sum(cents for _name, cents in self.items), then rerun the tests. Still green means behaviour is unchanged.",why:"Tests turn tidying from a gamble into a safe routine. Refactoring only while green means any new red is clearly caused by the tidy-up."},body:`Both tests are green. Now we may tidy up. The loop in \`total\` works, but Python has a built-in tool, **\`sum\`**, that adds up numbers for us:

\`\`\`python
# cart.py (refactored)
class Cart:
    def __init__(self):
        self.items = []

    def add(self, name, cents):
        self.items.append((name, cents))

    def total(self):
        return sum(cents for _name, cents in self.items)
\`\`\`

Only \`total\` changed. Read the new line from the inside out:
- \`for _name, cents in self.items\` goes through each \`(name, cents)\` pair, just like the old loop.
- \`cents for ...\` means *"take the \`cents\` part of each pair"*.
- \`sum(...)\` adds all those cents together.
- \`_name\` starts with an underscore: a programmer's signal for *"I'm deliberately ignoring this value"*.

Run the tests: \`2 passed in 0.00s\`. 🟢

That green result is the whole point. We changed **how** total works, but we **know** we didn't change **what** it does, because the tests said so. Without tests, every tidy-up is a gamble. With them, it's routine.

**The golden rule of refactoring:** only refactor while everything is green. If you tidy up while a test is red, and then a new failure appears, you can't tell whether it came from the tidy-up or from the original problem. One change at a time. 🧘`,words:["sum"],quiz:{q:"Why only refactor while all tests are green?",options:["So that any new failure is clearly caused by the refactor","Because pytest refuses to run red tests","Because refactoring makes tests faster"],answer:0,why:"If you start from all-green, a red result after tidying can only come from the tidy-up. Start from red and you can't tell which change caused what."}},{emoji:"💎",title:"Why bother? Three payoffs",explain:{what:"TDD's payoffs are a regression suite, a recent known-good state, and code designed to be easy to use and test.",how:"Every behaviour gets a test as it's built, so the suite grows automatically. Being green every few minutes means any break is in your latest small change. Writing tests first exposes hidden dependencies like the clock early.",why:"These payoffs make change safe and bugs cheap to find, which is what lets teams move fast without breaking things."},body:`TDD sounds slow. Here's what it buys you.

**1. A regression suite for free.** A **regression** is something that used to work and is now broken because of a later change (the software "went backwards"). Because every behaviour you built has a test, any later change that breaks one turns red immediately. That collection of tests is your **regression suite**. 🛡️

**2. A known-good state.** Every few minutes, everything was green. That's a **known-good state**: a point where you *know* the code worked. So if something breaks now, the cause is in the last few minutes of work, not somewhere in the last week.

| Working style | When a bug appears, where could it be? |
|---|---|
| Test after a week of coding | Anywhere in a week of changes 😩 |
| TDD, green every 5 minutes | In the last 5 minutes of changes 😎 |

**3. Better design.** Writing the test first forces you to use your code from the caller's side before it exists. If a function is hard to test because it secretly reads the clock or a **database** (a program that stores lots of organised information), you feel the pain immediately and fix the design: for example by passing the clock in as an input, so a test can hand it a fake clock.

Is TDD required for everything? No. A throwaway script or a quick experiment doesn't need it. But "how do you make sure your code is correct?" is a very common interview question, and describing this cycle with a small example is a complete answer.`,words:["regression","regression suite","known-good state","database"],quiz:{q:"Using TDD, all tests were green 4 minutes ago and now one is red. Where is the bug most likely?",options:["Somewhere in last month's code","In the test framework","In the changes made in the last 4 minutes"],answer:2,why:"That's the known-good state at work: everything passed 4 minutes ago, so the cause must be in what changed since then."}},{emoji:"🧨",title:"The breaking-case checklist",explain:{what:"A checklist of inputs that commonly break code: empty, one, boundaries, duplicates, negatives, huge, malformed, ordering and time.",how:"For each row, invent a matching input for your function and write down what you expect to happen. Each row targets a specific kind of mistake, such as division by zero for empty input.",why:"Bugs gather at unusual inputs, not typical ones. A checklist means you don't rely on luck or memory to find them."},body:'Skill number two: choosing inputs that **expose bugs**. An input at the extreme or unusual end of what\'s allowed is called an **edge case**, and bugs cluster there like potholes at the edge of a road. 🕳️\n\nRun through this checklist for any function:\n\n| Breaking case | Example input | What it hunts for |\n|---|---|---|\n| Empty | `[]`, `""`, `0`, `None` | Division by zero; loops that never run |\n| One | `[5]` | **Off-by-one** errors: skipping the first or last item |\n| Boundaries | the largest and smallest allowed values, and one past each | `<` written where `<=` was meant |\n| Duplicates | `[5, 5]` | Code that assumed all values differ |\n| Negatives | `[-1, 1]` | Sign handling, values cancelling out |\n| Huge | a million items | Slowness, running out of memory, recursion limits |\n| Malformed | `None`, `"123"`, `[1, "2", 3]` | Wrong types; is the error clear or confusing? |\n| Ordering | unsorted or reversed input | Code that assumed sorted data |\n| Time | midnight, 29 February | Date arithmetic mistakes |\n\nSome words from that table:\n- **`None`** is Python\'s value for *"nothing here"*.\n- An **off-by-one** error is a count or position that is wrong by exactly one.\n- The **type** of a value is what kind of thing it is: whole number, decimal number, text...\n- **Memory** is the computer\'s fast short-term workspace, where a running program keeps its values. It isn\'t infinite.\n- A **recursive function** is one that calls *itself* to handle a smaller piece of the problem. Python allows only about **1,000** calls nested inside each other (the **recursion limit**). So a recursive function that calls itself once per item crashes with a **`RecursionError`** on a list of a million items. The "huge" case catches that, and it catches code that is simply too slow.\n\nTip: you don\'t need *every* row for every function. Ask which ones make sense, but always at least consider each one. ✅',words:["edge case","None","off-by-one","type","memory","recursive function","recursion limit","RecursionError"],quiz:{q:"Which breaking case is best at catching a loop that accidentally skips the first item?",options:["A huge list","A single-element list","A list of duplicates"],answer:1,why:`With one item, skipping the first item means skipping everything, so the answer is obviously wrong. That's why "one" is the classic off-by-one hunter.`}},{emoji:"🐛",title:"Worked example: a buggy average",explain:{what:"A step-by-step hunt for bugs in an `average` function using the breaking-case checklist.",how:"First write down the contract (empty raises ValueError, non-numbers raise TypeError). Then trace the code by hand on breaking inputs: range starts at 1, so the first item is skipped, and an empty list divides 0 by 0.",why:"Tracing tiny edge cases by hand finds bugs that typical inputs hide, and the contract tells you what the right answer should be."},body:`Let's use the checklist on \`average(numbers)\`, which should return the **mean**: the sum of the numbers divided by how many there are.

Before writing code, decide the **contract**: what the function promises its callers. Ours: an empty list raises a **\`ValueError\`** (Python's error for *"this value isn't allowed"*) with a clear message, because there's no sensible average of nothing; anything that isn't a list of numbers raises a **\`TypeError\`** (Python's error for *"wrong kind of value"*).

Here's a first attempt with a classic bug hidden in it:

\`\`\`python
# stats.py (buggy)
def average(numbers):
    total = 0
    for i in range(1, len(numbers)):
        total += numbers[i]
    return total / len(numbers)
\`\`\`

- **\`len(numbers)\`** counts the items.
- **\`range(1, len(numbers))\`** produces the positions 1, 2, ... up to the last one. Each position is called an **index**, and Python counts from 0.
- \`numbers[i]\` reads the item at index \`i\`. \`/\` is division.

Spot it? The range starts at **1**, so index 0, the **first item, is never added**. Let's trace three inputs by hand:

\`\`\`text
average([5])
  len = 1, range(1, 1) is empty, loop never runs
  total = 0
  return 0 / 1 = 0.0            expected 5   -> wrong

average([2, 4])
  len = 2, range(1, 2) gives i = 1
  i = 1: total = 0 + numbers[1] = 0 + 4 = 4
  return 4 / 2 = 2.0            expected 3   -> wrong

average([])
  len = 0, range(1, 0) is empty, loop never runs
  return 0 / 0                  -> ZeroDivisionError
\`\`\`

A **\`ZeroDivisionError\`** is what Python raises when you divide by zero. Notice that "one" and "empty" exposed the bug instantly, while a typical input like \`[2, 4, 6]\` gives 10 ÷ 3 = 3.33 instead of 4, which is wrong but easy to miss if you didn't work it out. 🕵️`,words:["mean","contract","ValueError","TypeError","len","range","index","ZeroDivisionError"],quiz:{q:"With the buggy code, what does `average([10, 20, 30])` return?",options:["20.0","16.666...","25.0"],answer:1,why:"Index 0 (the 10) is skipped, so total = 20 + 30 = 50, and 50 ÷ 3 = 16.666... The right answer is 60 ÷ 3 = 20."}},{emoji:"🧪",title:"Writing one test per breaking case",explain:{what:"A set of small tests for average, one per breaking case, each named after what it checks.",how:'Ordinary asserts check the single, pair, negatives and huge cases; pytest.raises checks that the empty list raises a ValueError mentioning "empty"; parametrize repeats the malformed test for three bad inputs.',why:"Separate, well-named tests each fail on their own, so one run shows exactly which kinds of input are broken."},body:`Now the tests, written **before** the fix, one per breaking case and each named for what it hunts:

\`\`\`python
# test_average.py
import pytest
from stats import average

def test_empty_list_is_rejected_clearly():
    with pytest.raises(ValueError, match="empty"):
        average([])

def test_single_element():
    assert average([5]) == 5

def test_two_elements():
    assert average([2, 4]) == 3

def test_negatives_cancel_out():
    assert average([-1, 1]) == 0

def test_million_items():
    assert average([7] * 1_000_000) == 7

@pytest.mark.parametrize("bad", [None, "123", [1, "2", 3]])
def test_malformed_input_raises_type_error(bad):
    with pytest.raises(TypeError):
        average(bad)
\`\`\`

New pieces:
- **\`pytest.raises\`**, used as \`with pytest.raises(ValueError, match="empty"):\`, means *"the indented code must raise a ValueError whose message contains the word empty"*. If it raises something else, or nothing, the test fails.
- \`[7] * 1_000_000\` builds a list of a million sevens. The underscores in \`1_000_000\` are just for readability.
- **\`@pytest.mark.parametrize\`** is a **decorator** (a line starting with \`@\` that tells a tool to treat the function below specially). It runs the last test **three times**, once for each malformed input, filling in \`bad\` each time.

Count the tests: 5 ordinary ones + 3 from parametrize = **10**.

Each test name reads like a sentence describing behaviour. When one fails, the name alone tells you what broke. 🏷️`,words:["pytest.raises","@pytest.mark.parametrize","decorator"],quiz:{q:"How many separate tests does pytest run from this file?",options:["6","10","8"],answer:1,why:"There are 6 test functions, but parametrize turns the last one into 3 tests (one per bad input). So 5 + 3 = 10."}},{emoji:"📖",title:"What each red line told us",explain:{what:"Reading the failure report case by case to see what each breaking input revealed.",how:"Each red test shows what it got versus what it expected. Lining them up shows the same pattern (the first item is missing) plus a separate problem (empty input crashes instead of raising a clear error).",why:"Several small failures pointing the same way make the bug obvious, and the passing malformed tests remind you to also care about how clear an error message is."},body:`Real output against the buggy version (trimmed to the key lines):

\`\`\`text
FFFFF.....                                                               [100%]
...
E       ZeroDivisionError: division by zero
...
E       assert 0.0 == 5
E        +  where 0.0 = average([5])
...
E       assert 2.0 == 3
E        +  where 2.0 = average([2, 4])
...
E       assert 0.5 == 0
E        +  where 0.5 = average([-1, 1])
...
E       assert 6.999993 == 7
E        +  where 6.999993 = average(([7] * 1000000))
...
5 failed, 5 passed in 0.04s
\`\`\`

Five red, five green. Read each failure like a detective's clue: 🔎

| Test | Got | What it reveals |
|---|---|---|
| empty | \`ZeroDivisionError\` | No clear \`ValueError\` as promised; it crashed dividing 0 by 0 |
| single | 0.0 instead of 5 | The first item was skipped: the off-by-one |
| two | 2.0 instead of 3 | Same bug: only the 4 was counted |
| negatives | 0.5 instead of 0 | The −1 at index 0 was skipped, leaving 1 ÷ 2 |
| million | 6.999993 instead of 7 | One seven out of a million was missed |

That last one is sneaky. 🤯 Check the sum: 999,999 sevens = 6,999,993, divided by 1,000,000 = 6.999993. A human glancing at "6.999993" might shrug "close enough", but the test doesn't shrug.

The three malformed cases **passed**, by luck: adding text to a number raises a \`TypeError\` anyway, and \`len(None)\` raises one too. But the message would be confusing, like *"unsupported operand type(s) for +=: 'int' and 'str'"*. Our contract wants a *clear* error, so the fix will check types on purpose.`,quiz:{q:"The negatives test got 0.5 for `average([-1, 1])`. Where does 0.5 come from?",options:["The −1 was skipped, so total = 1 and 1 ÷ 2 = 0.5","−1 + 1 = 0.5","Python rounds negatives up"],answer:0,why:"The loop starts at index 1, so only the 1 is added. The division still uses the full length, 2. So 1 ÷ 2 = 0.5."}},{emoji:"🔧",title:"The fix: check first, then sum",explain:{what:"The fixed average validates its input, raises clear errors for bad input, and computes sum ÷ length.",how:"It rejects None and strings with TypeError, rejects an empty list with ValueError, checks every item is an int or float, then returns sum(numbers) / len(numbers), which can't skip items.",why:"Validating first turns confusing crashes into clear messages that match the contract, and using sum removes the hand-written loop where the off-by-one lived."},body:'The fix: check the input first, then use `sum`, which can\'t skip items.\n\n```python\n# stats.py (fixed)\ndef average(numbers):\n    if numbers is None or isinstance(numbers, str):\n        raise TypeError("average() needs a list of numbers")\n    if len(numbers) == 0:\n        raise ValueError("cannot average an empty list")\n    for x in numbers:\n        if not isinstance(x, (int, float)):\n            raise TypeError(f"not a number: {x!r}")\n    return sum(numbers) / len(numbers)\n```\n\nLine by line:\n1. **`isinstance(numbers, str)`** asks *"is this value text (a **string**)?"* We reject `None` and strings with a clear TypeError. Why strings? A string has a length, so `"123"` would otherwise sneak past the length check. **`raise`** stops the function and reports the error.\n2. An empty list gets the ValueError our contract promised, with the word "empty" in its message.\n3. The loop checks each item is an `int` (an **integer**, a whole number) or a **`float`** (a number with a decimal point). If not, it raises a TypeError that names the bad item.\n4. `f"not a number: {x!r}"` is an **f-string**: text with values slotted in where the curly brackets are. The `!r` shows the value with its quotes, so `\'2\'` is visibly text, not the number 2.\n5. Finally, `sum(numbers) / len(numbers)`: the real mean.\n\nOutput:\n\n```text\n..........                                                               [100%]\n10 passed in 0.03s\n```\n\nAll ten green. 🟢 And every one of those tests stays in the suite forever, guarding against this bug ever coming back.',words:["isinstance","string","raise","float","f-string"],quiz:{q:"Why does the fix check `isinstance(numbers, str)` explicitly?",options:["Because strings are always empty",'Because a string has a length, so `"123"` would otherwise slip past the empty-list check',"Because `sum` only works on strings"],answer:1,why:'`len("123")` is 3, so without this line a string would get past the emptiness check and fail later with a confusing message. Checking first gives a clear TypeError.'}},{emoji:"🧱",title:"Contract versus implementation",explain:{what:"The contract is what a function promises callers (outputs, errors, visible changes); implementation details are how it does it inside.",how:"The fragile test patches the helper with a mock and counts its calls, so it checks the inside structure while the real formatting never runs.",why:"Tests tied to internals miss real bugs (the output is never checked) and break when code is tidied, which makes people afraid to improve the code."},body:`Here's a function that builds a receipt, and a test a colleague wrote for it:

\`\`\`python
# report.py
def _format_line(name, cents):
    return f"{name}: {cents / 100:.2f}"

def receipt(items):
    lines = [_format_line(name, cents) for name, cents in items]
    return "\\n".join(lines)
\`\`\`

\`_format_line\` turns \`("apple", 120)\` into \`"apple: 1.20"\` (the \`:.2f\` means *"show exactly 2 decimal places"*). \`receipt\` formats every item and **joins** the lines into one piece of text, with \`"\\n"\` (a line break) between them.

\`\`\`python
# test_receipt_fragile.py
from unittest.mock import patch
import report

def test_receipt_calls_helper_twice():
    with patch("report._format_line", return_value="x") as helper:
        report.receipt([("apple", 120), ("bread", 250)])
    assert helper.call_count == 2
\`\`\`

**\`patch\`** temporarily swaps a function for a **mock**: a stand-in that returns whatever you tell it (here \`"x"\`) and records how it was called. The test asserts the helper was called twice.

Two words to separate:
- The **contract** is what callers can see: given these items, you get this text back (or this error).
- An **implementation detail** is anything about *how* it works inside that callers can't see: which helper it uses, how many times, in what order.

This test checks an implementation detail. That's bad in two ways:
1. **It checks nothing a customer cares about.** The real formatting never runs (it's swapped for \`"x"\`), so a broken price format would still pass. 🙈
2. **It locks in the structure.** Any tidy-up that removes the helper will break the test, even if the receipt text is identical. (Next bite, we'll watch that happen.)`,words:["join","patch","mock","implementation detail"],quiz:{q:'The fragile test patches `_format_line` to return "x". If the real price formatting were broken, would the test notice?',options:["Yes, because it checks the receipt text","Yes, because patch checks the format","No, because the real formatting never runs and the output is never checked"],answer:2,why:"With the helper swapped for a mock, the real formatting code is skipped entirely, and the test only counts calls. A formatting bug sails straight through."}},{emoji:"💥",title:"The refactor that breaks a fragile test",explain:{what:"A refactor that keeps behaviour identical breaks the fragile test, while tests of the observable output keep passing.",how:"Deleting the helper makes `patch` fail because the thing it tried to swap no longer exists. The rewritten tests only compare the returned text, so they don't care how it's produced.",why:"Tests should go red when behaviour changes, not when structure changes. That's what lets you improve code without fear."},body:`Someone tidies \`receipt\` into a single line and deletes the helper. Same output, letter for letter:

\`\`\`python
# report.py (refactored, same behaviour)
def receipt(items):
    return "\\n".join(f"{name}: {cents / 100:.2f}" for name, cents in items)
\`\`\`

The fragile test now fails with:

\`\`\`text
AttributeError: <module 'report' ...> does not have the attribute '_format_line'
\`\`\`

But **nothing a caller can see has changed**! The test went red for a harmless tidy-up. Tests like this make refactoring scary, which is the exact opposite of their job. 😤

**The rewrite** asserts on the observable contract: the text the caller gets back.

\`\`\`python
# test_receipt_behaviour.py
from report import receipt

def test_receipt_lists_each_item_with_price():
    text = receipt([("apple", 120), ("bread", 250)])
    assert text == "apple: 1.20\\nbread: 2.50"

def test_empty_receipt_is_empty_string():
    assert receipt([]) == ""
\`\`\`

| | Fragile test | Behaviour test |
|---|---|---|
| After the harmless refactor | ❌ red (false alarm) | ✅ green |
| If prices print as "1.2" instead of "1.20" | ✅ green (misses the bug!) | ❌ red (catches it) |

The behaviour tests pass before *and* after the refactor, and fail if the format breaks. That's exactly backwards from the fragile test, and exactly right. 🎯

**The rule:** assert on return values, raised errors and state a caller can see. Fake only the outside world (network, clock, database), never your own helpers. Good tests let you change the inside of code without fear; they go red only when behaviour changes.`,quiz:{q:"Which assertion tests the contract of `receipt`?",options:["`assert helper.call_count == 2`",'`assert receipt([("tea", 300)]) == "tea: 3.00"`','`assert hasattr(report, "_format_line")`'],answer:1,why:"Only this one checks what a caller actually gets back. The others check internal structure, which can change without the receipt changing at all."}},{emoji:"🎲",title:"Property-based thinking: rules for every input",explain:{what:"A property is a rule that must hold for every valid input, such as min ≤ average ≤ max.",how:"Instead of hand-picking inputs, you generate many (here 500 random lists from a fixed seed) and assert the rule on each. Any input that breaks the rule is a bug.",why:"Properties find bugs you didn't think to look for, and they describe what the function means rather than locking in its internal structure."},body:`Instead of choosing inputs one by one, ask: *what must **always** be true, for **any** valid input?*

For \`average\`, the result can never be below the smallest number or above the largest. That rule is a **property**. And you can check it on hundreds of generated lists:

\`\`\`python
# test_average_property.py
import random
from stats import average

def test_average_lies_between_min_and_max():
    rng = random.Random(42)          # fixed seed: the same "random" lists on every run
    for _ in range(500):
        size = rng.randint(1, 50)
        numbers = [rng.randint(-1000, 1000) for _ in range(size)]
        assert min(numbers) <= average(numbers) <= max(numbers)
\`\`\`

Line by line:
- **\`random\`** is Python's tool for random numbers. \`random.Random(42)\` makes a random-number maker with a fixed **seed** (42): a starting value that makes it produce the *same* sequence every run, so the test stays repeatable.
- \`for _ in range(500):\` repeats 500 times (\`_\` means *"I don't need the counter"*).
- \`rng.randint(1, 50)\` picks a whole number from 1 to 50 for the list's size; the next line fills a list with that many numbers between −1000 and 1000.
- \`min\` and \`max\` give the smallest and largest. The assert checks the property.

Against the **buggy** average, it fails on the sixth list it makes, a one-item list:

\`\`\`text
E           assert 393 <= 0.0
E            +  where 393 = min([393])
E            +  and   0.0 = average([393])
1 failed in 0.01s
\`\`\`

It **found the single-element bug by itself**, without us thinking of it. 🤯 A library called **Hypothesis** does this properly: it generates cleverer inputs and **shrinks** a failure down to the smallest example.

More useful properties: decoding an encoded value gives back the original (\`decode(encode(x)) == x\`); sorting twice equals sorting once; adding an item raises a cart's total by exactly that item's price.`,words:["property","random","seed","Hypothesis"],quiz:{q:"Why use a fixed seed like `random.Random(42)` in a test?",options:['So the "random" lists are the same every run, and a failure can be repeated',"So the numbers are truly unpredictable","Because 42 makes lists shorter"],answer:0,why:"A test must be repeatable. A fixed seed produces the same sequence every run, so if it fails once you can rerun it and see the same failure."}},{emoji:"🩹",title:"Every bug fix starts with a red test",explain:{what:"A regression test reproduces a reported bug so that, once fixed, it can never silently return.",how:"Before touching the code, write a test that triggers the bug and watch it fail. Then fix the code and watch it pass. The test stays in the suite permanently.",why:"Seeing red proves the test catches this exact bug; keeping it means anyone who reintroduces the bug is warned instantly, long before a user is."},body:`A user reports: *"\`average([5])\` says 0!"* The tempting move is to open the code and fix it straight away. Don't. 🛑

**The habit:**
1. **Write a test that reproduces the bug** first: \`assert average([5]) == 5\`.
2. **Run it and watch it fail** (red). Now you know the test really catches this bug, and you've confirmed you understand the problem.
3. **Fix the code.**
4. **Run it and watch it pass** (green).

That test is called a **regression test**: a test that stops a fixed bug from ever coming back. It stays in the suite forever. If someone, months later, "simplifies" the loop back to \`range(1, ...)\`, the test turns red before the bug reaches a user.

| Without a regression test | With one |
|---|---|
| Bug fixed today | Bug fixed today |
| Someone reintroduces it in 6 months | Someone reintroduces it in 6 months |
| A user finds it again 😩 | The test goes red in seconds 😎 |

It also **documents** what went wrong: the test name, like \`test_single_element\`, tells the next reader *"this once broke"*.

Even if you never use TDD for brand-new code, use it for bug fixes. It's the same red-green rhythm in miniature, and it's the single highest-value test you can write, because you *know* this bug happens in real life. 🎯`,words:["regression test"],quiz:{q:"A bug is reported. What's the right first step?",options:["Fix the code, then write a test if there's time","Write a test that reproduces the bug and watch it fail","Add a comment explaining the bug"],answer:1,why:"Red first: a failing test proves you've reproduced the bug and that the test can catch it. Then fix, see green, and the test guards against the bug forever."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Skipping the red step.** Writing the test after the code and seeing it pass first time. You don't know if it *can* fail. Break the code on purpose once, or write the test first.
2. **Not reading why it went red.** A typo in the test also gives red. Check the failure message describes the missing feature.
3. **Writing too much code in the green step.** Writing the whole feature at once means some of it is untested. Write only what the current test demands.
4. **Only testing the happy path.** The **happy path** is the normal case where everything goes right, like one typical input. Run through the breaking-case table every time.
5. **Testing implementation details.** Asserting which helpers were called, or how many times. These break on harmless refactors and miss real bugs. Assert on what the caller sees.
6. **Mocking your own code.** If you need to mock one of your own pieces to test another, the two are probably too tangled together. Pass the outside-world things (clock, network) in as inputs instead.
7. **Refactoring while red.** Tidy only when everything passes, otherwise you can't tell whether a new failure came from the tidy-up.
8. **Fixing a bug without a test.** It'll be back. Write the failing test first.`,words:["happy path"],quiz:{q:"A test passed the very first time you ran it, after you'd already written the code. What should you do?",options:["Nothing: green is green","Break the code on purpose once to check the test goes red","Delete it and write a longer one"],answer:1,why:"A test never seen failing might check nothing. Temporarily breaking the code proves it can catch a problem. Then put the code back and enjoy a green you can trust."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**After writing a solution**, don't say *"I think that works."* Say:
> *"Let me try to break it."*

Then walk through **empty, one element, a boundary, duplicates, negatives and a huge input** out loud, tracing your code on each. If you find a bug, fix it calmly. Finding your own bug scores better than pretending there's none. 💪

**If asked "how do you make sure your code is correct?" or "do you use TDD?"**, describe red-green-refactor with a two-line example, explain that you always watch a new test fail before trusting it, and add that every bug you fix gets a regression test first.

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| *"Why must the test fail first?"* | A test never seen failing may assert nothing, like the missing-\`assert\` example. Red must fail for the right reason: the missing feature, not a typo. |
| *"What would you test for \`average\`?"* | Empty for division by zero, one item for off-by-one, negatives for sign handling, a huge list for speed and recursion limits, malformed input for clear type errors. |
| *"What makes a test fragile?"* | Coupling to internal details, like how many times a helper was called, instead of the contract. It breaks on harmless refactors. |
| *"How would you rewrite it?"* | Assert on the output or state change the caller sees, and add properties that must always hold. |
| *"What is property-based testing?"* | State a rule for all inputs and check it on many generated ones. |`,quiz:{q:`An interviewer asks: "What's wrong with asserting that a helper was called twice?" Best answer?`,options:[`"Nothing, it's very precise."`,'"Helpers should be called three times."',`"It tests how the code works inside, not what it returns, so it breaks on harmless refactors and can miss real bugs. I'd assert on the output instead."`],answer:2,why:"It names both problems (fragile to refactors, blind to real bugs) and the fix (test the observable contract). That's exactly the understanding interviewers listen for."}},{emoji:"🏁",title:"Recap: red, green, refactor, break it",body:`Here's what you now know:

- 🔁 **TDD** is **red, green, refactor**: a failing test, the smallest code that passes, then tidy up with everything green.
- 🙊 A test you've **never seen fail proves nothing**: it might have no \`assert\` or check the wrong thing.
- 🎯 Red must fail **for the right reason**: the missing feature, not a typo in the test. Read the message.
- 💎 TDD gives you a **regression suite** and a **known-good state** a few minutes back, so bugs are easy to locate.
- 🧨 Breaking cases: **empty** (division by zero), **one** (off-by-one), **boundaries**, **duplicates**, **negatives** (signs), **huge** (speed, recursion limits), **malformed** (clear type errors).
- 🧱 Test the **contract** (outputs, errors, visible state), not **implementation details** like which helpers ran. Then refactors can't break your tests.
- 🎲 **Properties** such as \`min <= average <= max\` check a rule across many inputs and find bugs you didn't think of.
- 🩹 Every **bug fix** starts with a failing test that reproduces it.

Next up: the **✅ Check** step, where you'll explain these ideas in your own words. Go break some code! 🎉`,quiz:{q:"Last one! Which order is TDD?",options:["Green, refactor, red","Write all the code, then all the tests","Red, green, refactor"],answer:2,why:"First a failing test (red), then the smallest code that passes (green), then tidy up while everything stays green (refactor). Repeat."}}],glossary:[{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"test",meaning:"A small program that runs your code with a chosen input and checks the answer is what you expected."},{term:"bug",meaning:"A mistake in code that makes a program do the wrong thing."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function, as in def double(x):"},{term:"return",meaning:"Inside a function, hands the answer back to whoever used it and stops the function."},{term:"==",meaning:"Python's way of asking whether two things are equal. One = stores a value; two == compare."},{term:"assert",meaning:`The Python word meaning "this must be true here". If it's false, Python stops with an error and the test fails.`},{term:"assertion",meaning:"A statement that something must be true at a certain point, written with assert."},{term:"*",meaning:"Python's multiplication sign: 4 * 2 is 8. With a list, [7] * 3 makes [7, 7, 7]."},{term:"pytest",meaning:"The most popular Python tool for finding and running tests. It runs functions named test_ in files named test_."},{term:"file",meaning:"A named document saved on the computer, such as cart.py."},{term:"red",meaning:"Programmer shorthand for a failing test, because tools usually show failures in red."},{term:"green",meaning:"Programmer shorthand for a passing test, because tools usually show passes in green."},{term:"test-driven development",meaning:"A way of working where you write each test before the code it checks, in short red, green, refactor cycles."},{term:"TDD",meaning:"Short for test-driven development."},{term:"refactor",meaning:"To change the inside of code to make it cleaner without changing what it does from the outside."},{term:"import",meaning:"The Python word that brings in code from another file so you can use it."},{term:"class",meaning:"A blueprint for making objects, written with the word class. Cart is a class."},{term:"object",meaning:"One actual thing made from a class, bundling data and actions together. Cart() makes a cart object."},{term:"method",meaning:"A function that belongs to an object and is called with a dot, like cart.total()."},{term:"False",meaning:`Python's value meaning "not true". Its opposite is True.`},{term:"attribute",meaning:"Any named thing attached to an object, such as a method or a stored value."},{term:"AttributeError",meaning:"The error Python raises when you ask an object for an attribute it doesn't have, often because of a typo."},{term:"cents",meaning:"Hundredths of a currency unit. Storing 1.20 as 120 cents keeps money exact."},{term:"print",meaning:"A Python instruction that shows a value on the screen."},{term:"integer",meaning:"A whole number with no decimal part, like 120 or -3. Python calls the type int. Always stored exactly."},{term:"pass",meaning:'A Python word meaning "do nothing here", used as a placeholder.'},{term:"self",meaning:"Inside a method, the name for the particular object the method was called on."},{term:"variable",meaning:"A name that holds a value, like cart or total, so you can use it later."},{term:"__init__",meaning:"The setup method of a class. Python runs it automatically when a new object is made."},{term:"list",meaning:"An ordered collection of values written in square brackets, like [2, 4]."},{term:"append",meaning:"A list method that adds an item to the end of the list."},{term:"loop",meaning:"Code that repeats the same instructions again and again, for example once per item in a list."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item in a list, as in for x in numbers:"},{term:"+=",meaning:'Shorthand for "add this on": result += cents means result = result + cents.'},{term:"sum",meaning:"A Python tool that adds up all the numbers it's given: sum([2, 4]) is 6."},{term:"regression",meaning:"Something that used to work and is now broken because of a later change."},{term:"regression suite",meaning:"The collection of tests that catches regressions, so changes can't silently break old behaviour."},{term:"known-good state",meaning:"A recent moment when you know everything worked because all the tests passed."},{term:"database",meaning:"A program that stores lots of information in an organised way so it can be searched and updated."},{term:"edge case",meaning:"An input at the extreme or unusual end of what's allowed, such as an empty list. Bugs cluster there."},{term:"None",meaning:`Python's special value meaning "nothing here" or "no value".`},{term:"off-by-one",meaning:"A mistake where a count or position is wrong by exactly one, such as skipping the first item."},{term:"type",meaning:"What kind of thing a value is, such as a whole number, a decimal number or text."},{term:"memory",meaning:"The computer's fast, short-term workspace where a running program keeps its values. It has a limited size."},{term:"recursive function",meaning:"A function that calls itself to handle a smaller piece of the same problem."},{term:"recursion limit",meaning:"The most calls Python lets pile up inside each other, about 1,000 by default."},{term:"RecursionError",meaning:"The error Python raises when a recursive function goes past the recursion limit."},{term:"mean",meaning:"The ordinary average: add all the numbers up and divide by how many there are."},{term:"contract",meaning:"What a function promises its callers: for these inputs it returns this, or raises this error. Not how it does it."},{term:"ValueError",meaning:`A Python error meaning "this value isn't allowed", such as averaging an empty list.`},{term:"TypeError",meaning:'A Python error meaning "this is the wrong kind of value", such as text where a number was expected.'},{term:"len",meaning:"A Python tool that counts the items in a list or the characters in a string."},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(1, 4) gives 1, 2, 3 (it stops before the end number)."},{term:"index",meaning:"An item's position in a list, counting from 0. numbers[0] is the first item."},{term:"ZeroDivisionError",meaning:"The error Python raises when you try to divide by zero."},{term:"pytest.raises",meaning:"A pytest tool used as with pytest.raises(SomeError): to check the indented code raises that error."},{term:"@pytest.mark.parametrize",meaning:"A pytest decorator that runs one test several times, once for each input in a list, as separate tests."},{term:"decorator",meaning:"A line starting with @ just above a function that tells a tool to treat the function specially."},{term:"isinstance",meaning:'A Python tool that checks what type a value is: isinstance("hi", str) is True.'},{term:"string",meaning:'A piece of text in code, written inside quotes, such as "123". Python calls the type str.'},{term:"raise",meaning:'To stop a function on purpose and report an error, as in raise ValueError("...").'},{term:"float",meaning:"A number with a decimal point, such as 2.5. Stored with tiny rounding errors."},{term:"f-string",meaning:'Text written as f"..." where values inside curly brackets are filled in, like f"total: {t}".'},{term:"join",meaning:'A tool that glues a list of strings into one, putting the given text between them: "\\n".join(lines).'},{term:"patch",meaning:"A tool from Python's unittest.mock library that temporarily swaps a function for a mock during a test."},{term:"mock",meaning:"A stand-in object made by a library that returns what you tell it and records how it was called."},{term:"implementation detail",meaning:"Anything about how a function works inside, such as which helpers it calls, that callers can't see."},{term:"property",meaning:'A rule that must hold for every valid input, such as "the average is never below the smallest number".'},{term:"random",meaning:"Python's built-in tool for making random numbers."},{term:"seed",meaning:"A starting value for a random-number maker. The same seed always gives the same sequence, so tests stay repeatable."},{term:"Hypothesis",meaning:"A Python library for property-based testing that generates many inputs and shrinks failures to the smallest example."},{term:"regression test",meaning:"A test that reproduces a fixed bug, so the bug can never come back unnoticed."},{term:"happy path",meaning:"The normal case where everything goes right, as opposed to edge cases and errors."}]};export{e as default};
