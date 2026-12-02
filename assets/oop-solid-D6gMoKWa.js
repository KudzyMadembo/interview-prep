const e={id:"oop-solid",unitId:"oop-low-level-design",order:2,title:"SOLID in plain words",summary:`SOLID is five design principles that are really five ways of saying "make change cheap and safe". Each one names a smell you can spot in code and a fix you can apply: split classes that do several jobs, add features with new code instead of edits, only inherit when the child keeps the parent's promises, keep interfaces small, and pass dependencies in. This lesson shows each with Python that grows step by step, so you can use them naturally in a design interview rather than recite the acronym.`,keyPoints:['Single responsibility: a class should have one reason to change; a class whose description needs "and", or whose methods use separate groups of attributes, is doing several jobs.',"Open/closed: add new behaviour by adding new code (a new class), not by editing a growing if/elif chain that already works and is tested.","Liskov substitution: a subclass must work anywhere its parent does; Square inheriting from Rectangle breaks this because setting the width also changes the height.","Interface segregation: many small interfaces beat one big one, so no class is forced to fake methods it cannot support.","Dependency inversion: high-level code depends on an abstraction, and the concrete thing is passed in (dependency injection), which lets tests pass in fakes.",'Smells to name: "and" in a class description, isinstance checks in callers, overrides that raise NotImplementedError, objects constructed inside constructors.'],body:"",resources:[{title:"Real Python: SOLID principles in Python",url:"https://realpython.com/solid-principles-python/",type:"article",free:!0},{title:"Python docs: typing.Protocol",url:"https://docs.python.org/3/library/typing.html#typing.Protocol",type:"article",free:!0},{title:"Python docs: abc",url:"https://docs.python.org/3/library/abc.html",type:"article",free:!0}],video:{youtubeId:"pTB30aXS77U",title:"Uncle Bob’s SOLID Principles Made Easy 🍀 - In Python!",channel:"ArjanCodes"},check:[{q:"A `Report` class fetches data, computes totals and renders a PDF. Name the principle it violates, the smell that reveals it, and how you would split it.",rubric:["Single responsibility: it has three reasons to change (schema, business rule, layout)","Smell: a description with 'and', or methods using disjoint subsets of attributes","Split into repository (fetch), calculator (totals) and renderer (layout)","Each piece becomes small and testable in isolation"]},{q:"Walk through why `Square` inheriting from `Rectangle` breaks Liskov substitution, and what you would do instead.",rubric:["Code that sets width on a Rectangle expects height to stay unchanged; Square must change both","The subclass breaks the parent's promise, so callers get surprising results","Fix: do not inherit; give both a Shape interface or make shapes immutable","Smell to watch for: isinstance checks in callers or overrides that raise NotImplementedError"]},{q:"Your area function has a growing if/elif chain on shape type. Explain which principle this violates, the fix, and why the fix also helps testing.",rubric:["Open/closed: adding a shape forces editing working code","Fix with polymorphism: each shape implements its own area method behind a Shape interface","Adding a triangle becomes new code, not a modification of tested code","Depending on the abstraction also lets you inject test doubles (dependency inversion)"]}],bites:[{emoji:"🍳",title:"One cook doing every job",body:`Picture a tiny restaurant where **one person** takes orders, cooks, washes up and does the accounts. 🍳

On a quiet night, it works. But watch what happens when things change:
- the menu changes, and the person who **also** does the accounts must be retrained;
- the dishwasher breaks, and suddenly **nobody takes orders**;
- you want to hire help, but every job is tangled up with every other.

**Every change touches everything.** A restaurant that grows splits the jobs between people, agrees simple ways for them to hand work over, and can then replace one person without retraining the rest.

Code has exactly the same problem as it grows:
- a class doing five jobs is scary to edit, because fixing one job can break the other four;
- a long chain of "if this kind... else if that kind..." must be edited and re-checked every time a new kind appears;
- a child class that quietly behaves differently from its parent causes mistakes in code that never even mentioned it.

**SOLID** is a set of five **principles** (rules of thumb, not laws), collected by the engineer Robert C. Martin. Each one names **one pain** and **one fix**. All five boil down to: *make change cheap and safe.*

| Letter | Principle | In one breath |
|---|---|---|
| S | Single responsibility | one job per class |
| O | Open/closed | add features with new code, not edits |
| L | Liskov substitution | a child must keep its parent's promises |
| I | Interface segregation | small interfaces, not one giant one |
| D | Dependency inversion | pass the things you need in |

Interviewers don't want the acronym recited. They want to see you **notice a warning sign** and **apply the fix** where it pays off. Let's learn each one as "warning sign + fix". 🔍`,words:["SOLID","principle"],quiz:{q:"What do all five SOLID principles have in common?",options:["They make code run faster","They make change cheap and safe","They reduce the number of classes"],answer:1,why:"Each principle names a pain that makes code hard or risky to change, plus a fix that makes the next change cheaper and safer."}},{emoji:"🐍",title:"Python refresher",explain:{what:"The basic Python pieces this lesson uses: variables, lists, dictionaries, strings, functions, type hints, a for loop, comments and f-strings.",how:"A list holds items in order; a dictionary maps labels to values; a function is a named recipe that returns a result; a for loop repeats lines once per item.",why:"Every SOLID example is built from these pieces, so knowing them lets you follow each line without guessing."},body:'You\'ll read lots of short Python **code** in this lesson. Here are the pieces it uses.\n\n```python\nrows = [{"region": "North", "cents": 120}, {"region": "South", "cents": 45}]\n\ndef double(n: int) -> int:\n    return n * 2\n\nfor r in rows:\n    print(r["region"], double(r["cents"]))   # North 240, then South 90\n```\n\nLine by line:\n- `rows = [...]` makes a **variable** (a named box) holding a **list**: an ordered collection in square brackets. Each item here is a **dictionary**: a lookup table of label-value pairs in curly brackets. Text in quotes, like `"North"`, is a **string**.\n- `def double(...)` creates a **function**: a named, reusable recipe. `n` is its input.\n- `: int` and `-> int` are **type hints**: notes saying what kind of value goes in and comes out (`int` means a whole number, `float` a number with a decimal point, `str` a string). Python doesn\'t enforce them.\n- `return n * 2` hands the answer back. `*` multiplies.\n- `for r in rows:` is a **for loop**: it runs the indented lines once for each item, calling the current one `r`.\n- `r["region"]` looks up the value stored under the label `"region"`.\n- `print(...)` shows things on the screen. Anything after `#` is a **comment** for humans.\n\nTwo more you\'ll meet:\n- `**` means "to the power of": `3 ** 2` is 9.\n- An **f-string**, written `f"..."`, is text where `{...}` gets filled in with a real value: `f"Sales {month}"` becomes `Sales 2026-11`.\n\nThat\'s all the Python you need. 🎉',words:["code","variable","list","dictionary","string","function","type hint","for loop","comment","f-string"],quiz:{q:"What does `for r in rows:` do?",options:["Deletes every row","Counts the rows","Runs the indented lines once for each item in rows, calling it r"],answer:2,why:"A for loop goes through a collection one item at a time, running its indented lines with r set to the current item."}},{emoji:"📐",title:"Class words you'll need",explain:{what:"The class vocabulary SOLID uses: class, object, method, attribute, constructor, inheritance, override, interface and abstraction.",how:"A class is a blueprint and objects are built from it; inheritance makes a child class a kind of its parent, which can override methods; an interface promises methods without saying how they work.",why:"Each SOLID principle is about how classes are split, extended, inherited and connected, so these words appear in every one."},body:`SOLID is about **classes**, so here's a quick refresher.

- A **class** is a **blueprint** for a kind of thing. An **object** is one thing built from it. 📐
- A **method** is a function that belongs to a class, used like \`thing.area()\`. An **attribute** is data stored on an object, like \`thing.width\`.
- \`__init__\` is the **constructor**: the special method that sets up a new object. Inside methods, \`self\` means "this particular object".
- **Inheritance**: \`class Child(Parent):\` makes Child a special kind of Parent. The child (the **subclass**) gets all of the parent's methods, and can **override** (replace) some of them with its own version.

\`\`\`python
class Animal:
    def speak(self) -> str:
        return "..."

class Dog(Animal):              # Dog inherits from Animal
    def speak(self) -> str:     # override: replaces the parent's version
        return "Woof"

print(Dog().speak())            # Woof
\`\`\`

Two bigger ideas, which SOLID leans on heavily:

- An **interface** is a **promise of which methods** an object has, without saying how they work. Like a wall socket: any plug of the right shape will do. 🔌
- An **abstraction** describes **what** is done, not **how**. *"A payment method can charge money"* is an abstraction. *"Charge this Visa card through this bank"* is a concrete detail.

| Word | Everyday picture |
|---|---|
| class | a design drawing |
| object | one machine built from it |
| inheritance | "a dog is a kind of animal" |
| override | the dog's own way of speaking |
| interface | a socket shape |
| abstraction | "something that can charge money" |`,words:["class","object","method","attribute","constructor","inheritance","subclass","override","interface","abstraction"],quiz:{q:"In `class Dog(Animal)`, Dog writes its own `speak`. What is that called?",options:["Overriding","Deleting","Importing"],answer:0,why:"When a subclass provides its own version of a parent's method, it overrides it. Dog().speak() now returns Woof."}},{emoji:"🧭",title:"Why change hurts: the key ideas",explain:{what:"The ideas behind SOLID: responsibilities, reasons to change, coupling, dependencies, tests and code smells.",how:"A reason to change is an outside change that forces an edit; coupling means code depends on other code's details; a code smell is a visible warning sign of a design problem.",why:"SOLID principles are smell-plus-fix pairs that reduce coupling and reasons to change, so learning the smells is how you spot where each principle applies."},body:`Before the five letters, a few words that explain **why** code gets painful to change.

- A **responsibility** is a **job** a class is in charge of: fetching data, adding up money, drawing a page.
- A **reason to change** is a kind of **outside change** that would force you to edit a class: a new **database** (the organised store where a program keeps its data long-term), a new money rule from the business, a new page design.
- **Coupling** is how much one piece of code **depends on the details** of another. Tightly coupled code breaks together, like the restaurant where a broken dishwasher stops the orders. 🔗
- A **dependency** is anything a class **needs** to do its job, such as a database or a clock.
- A **bug** is a mistake in code that makes it behave wrongly.
- A **test** is a small program that checks other code does what it should. Code that's easy to test is easy to change safely.
- A **code smell** is a visible pattern in code that **suggests** a design problem, the way a smell in a kitchen suggests something has gone off. 👃 It's not proof of a problem; it's a reason to look closer.

Each SOLID principle is really a **smell + fix** pair:

| Letter | Smell (warning sign) | Fix |
|---|---|---|
| S | "and" in the class's description | split into one class per job |
| O | a growing if / else-if chain on "kind" | one class per kind, behind an interface |
| L | callers checking the exact class; child methods that refuse to work | don't inherit; use siblings or unchangeable objects |
| I | classes forced to fake methods they can't do | many small interfaces |
| D | objects built inside the constructor | pass them in |

Keep this table handy. 📋 The rest of the lesson fills in every row.`,words:["responsibility","reason to change","database","coupling","dependency","bug","test","code smell"],quiz:{q:"What is a code smell?",options:["A visible pattern in code that suggests a design problem","A syntax error","Code that runs slowly"],answer:0,why:"Like a smell in a kitchen, it's a hint something has gone off: worth investigating, not proof by itself."}},{emoji:"📊",title:"S: a class doing three jobs",explain:{what:"A Report class that fetches sales rows, totals them by region and renders a text page, all in one class.",how:"fetch filters rows by month with a list comprehension; totals adds each row's cents to its region's running total; render lays the totals out as lines of text.",why:"It's the classic single responsibility example: it works, but it mixes three jobs that change for three different reasons."},body:`**S** stands for the **single responsibility principle**: *a class should have one reason to change.*

Here's a \`Report\` class that does three jobs:

\`\`\`python
class Report:
    def __init__(self, db_rows: list[dict]):
        self.db_rows = db_rows        # used only by fetch
        self.width = 24               # used only by render

    def fetch(self, month: str) -> list[dict]:
        return [r for r in self.db_rows if r["month"] == month]

    def totals(self, rows: list[dict]) -> dict[str, int]:
        out: dict[str, int] = {}
        for r in rows:
            out[r["region"]] = out.get(r["region"], 0) + r["cents"]
        return out

    def render(self, month: str, totals: dict[str, int]) -> str:
        lines = [f" Sales {month} ".center(self.width, "=")]
        for region, cents in sorted(totals.items()):
            lines.append(f"{region:<12}{cents / 100:>12.2f}")
        return "\\n".join(lines)
\`\`\`

What each method does:
- \`fetch\` picks out the sales rows for one month. In real life they'd come from a database. The \`[r for r in ... if ...]\` form is a **list comprehension**: "make a new list of every row \`r\` whose month matches".
- \`totals\` adds up money per region: a **business rule** (a rule set by the business, not by programmers). \`out.get(region, 0)\` means "the total so far, or 0 if this region hasn't appeared yet".
- \`render\` lays out the page as text. In real life it might draw a **PDF** (a printable document file). It's explained fully in a later step.

It works! So what's wrong? Three different kinds of news would each force someone to edit this one class. Next step. 👉`,words:["single responsibility principle","list comprehension","business rule","PDF"],quiz:{q:'What does `[r for r in self.db_rows if r["month"] == month]` produce?',options:["The number of rows","The first row","A new list of only the rows for that month"],answer:2,why:"A list comprehension builds a new list: here every row r whose month matches the one asked for."}},{emoji:"🔎",title:"S: three reasons to change, two smells",explain:{what:'How to spot a single responsibility problem: list the reasons to change, then apply the "and" test and the attribute test.',how:'Report changes for the schema, the business rule and the layout. Its description needs "and", and its methods use separate groups of attributes.',why:"Three reasons to change in one class means every edit risks breaking unrelated jobs and nothing can be tested alone. The smells point straight to the split."},body:`\`Report\` has **three reasons to change**:

| Who asks for a change | Example | Method that must be edited |
|---|---|---|
| the database team | a column is renamed in the **schema** (the database's layout of tables and columns) | \`fetch\` |
| the business | "refunds must now be subtracted" | \`totals\` |
| the design team | "add a logo to the page" | \`render\` |

Each edit happens in the **same class**, so each risks breaking the other two jobs. 😬 And you can't test the money rule without building something that looks like a database first.

**Two smells give it away:**

1. **The "and" test.** Describe the class in one sentence: *"it fetches the data **and** computes totals **and** renders the page."* An "and" in the description means more than one job.
2. **The attribute test.** Look at which attributes each method uses:

| Method | Uses \`db_rows\`? | Uses \`width\`? |
|---|---|---|
| \`fetch\` | ✅ | ❌ |
| \`totals\` | ❌ | ❌ |
| \`render\` | ❌ | ✅ |

The methods use **separate groups** of attributes (some use none at all). Methods that share nothing are really **separate classes sharing a name**.

The fix: split it into three, one per reason to change, plus a small coordinator:
- a **repository** (fetching),
- a **calculator** (totals),
- a **renderer** (layout).`,words:["schema"],quiz:{q:"Which is a smell of a single responsibility problem?",options:["Its methods use completely separate groups of its attributes","The class has a docstring","It has a constructor"],answer:0,why:"When methods share no attributes, they're really separate jobs that happen to live in one class."}},{emoji:"✂️",title:"S: the split",explain:{what:"Report split into a repository (fetch), a calculator (totals), a renderer (layout) and a small coordinator that holds the three.",how:"Each class has one docstring-stated reason to change. MonthlyReport is given the three helpers in its constructor and calls them in order.",why:"A schema change now touches only the repository, a rule change only the calculator and a layout change only the renderer, so edits can't break unrelated jobs."},body:`Here's \`Report\` split by reason to change:

\`\`\`python
class SalesRepository:
    """Knows where sales come from. Changes when the storage changes."""
    def __init__(self, rows: list[dict]):
        self._rows = rows                      # stands in for a real database

    def for_month(self, month: str) -> list[dict]:
        return [r for r in self._rows if r["month"] == month]

class SalesCalculator:
    """Knows the business rules. Changes when the rules change."""
    def totals_by_region(self, rows: list[dict]) -> dict[str, int]:
        totals: dict[str, int] = {}
        for r in rows:
            totals[r["region"]] = totals.get(r["region"], 0) + r["cents"]
        return totals

class TextRenderer:
    """Knows the layout. Changes when the layout changes."""
    def __init__(self, width: int = 24):
        self.width = width

    def render(self, title: str, totals: dict[str, int]) -> str:
        lines = [title.center(self.width, "=")]
        for region, cents in sorted(totals.items()):
            lines.append(f"{region:<12}{cents / 100:>12.2f}")
        return "\\n".join(lines)

class MonthlyReport:
    """Coordinates the three. Holds them; does no real work itself."""
    def __init__(self, repo, calculator, renderer):
        self.repo = repo
        self.calculator = calculator
        self.renderer = renderer

    def build(self, month: str) -> str:
        rows = self.repo.for_month(month)
        totals = self.calculator.totals_by_region(rows)
        return self.renderer.render(f" Sales {month} ", totals)
\`\`\`

- Each class starts with a **docstring**: the text in triple quotes, saying its **single reason to change**.
- \`SalesRepository\` is a **repository**: a class whose only job is to fetch and store data, hiding **where** it lives.
- \`SalesCalculator\` holds the money rule.
- \`TextRenderer.render\` centres the title with \`=\` signs to \`width\` characters, then adds one line per region in alphabetical order: \`:<12\` pads the name on the left side to 12 characters; \`:>12.2f\` pushes the amount right in 12 characters with 2 decimals. \`"\\n".join(lines)\` glues the lines together with line breaks.
- \`MonthlyReport\` receives the three helpers in its constructor and calls them in order: fetch, total, render. It does no real work itself. 🎼`,words:["docstring","repository"],quiz:{q:"The business says refunds must be subtracted. Which class changes?",options:["SalesRepository","TextRenderer","SalesCalculator"],answer:2,why:"Refunds are a business rule, and the business rules live only in SalesCalculator. The other classes stay untouched."}},{emoji:"🧾",title:"S: running it, and the payoff",explain:{what:"Running the split report on four sample rows, and testing the calculator on its own.",how:"The repository keeps November's rows, the calculator totals North to 15000 and South to 4550 cents, and the renderer prints them in pounds. A test calls the calculator directly with a hand-written list.",why:"Each piece can now be understood and tested in isolation, so the business rule can be checked without any database."},body:`Let's use the split version:

\`\`\`python
rows = [
    {"month": "2026-11", "region": "North", "cents": 12000},
    {"month": "2026-11", "region": "South", "cents": 4550},
    {"month": "2026-11", "region": "North", "cents": 3000},
    {"month": "2026-10", "region": "North", "cents": 99999},
]
report = MonthlyReport(SalesRepository(rows), SalesCalculator(), TextRenderer())
print(report.build("2026-11"))
\`\`\`

Step by step:
1. \`for_month("2026-11")\` keeps the first three rows (the October row is dropped).
2. \`totals_by_region\` gives North 12000 + 3000 = 15000 cents, and South 4550 cents.
3. \`render\` turns cents into pounds (divide by 100) and lays it out:

\`\`\`text
==== Sales 2026-11 =====
North             150.00
South              45.50
\`\`\`

Who holds whom:

\`\`\`text
MonthlyReport
 ├── holds ──> SalesRepository   (fetch:  changes when storage changes)
 ├── holds ──> SalesCalculator   (totals: changes when business rules change)
 └── holds ──> TextRenderer      (layout: changes when the page design changes)
\`\`\`

**The payoff:** each piece is small, understandable in a minute, and **testable in isolation** (on its own, without the others). Testing the refund rule now means calling \`SalesCalculator().totals_by_region([...])\` with a hand-written list. **No database needed.** ✅

\`\`\`python
calc = SalesCalculator()
assert calc.totals_by_region([{"region": "East", "cents": 5}, {"region": "East", "cents": 7}]) == {"East": 12}
print("calculator works alone")
\`\`\`

(**\`assert\`** means "this must be true, or stop with an error". It's the heart of most tests.)`,words:["isolation","assert"],quiz:{q:"Why can `SalesCalculator` be tested without a database?",options:["It has its own database","Tests never need data","It only receives a plain list of rows; fetching is another class's job"],answer:2,why:"After the split, the calculator just adds up whatever rows it's given. A test can hand it a short list written by hand."}},{emoji:"🪜",title:"O: the growing if/elif chain",explain:{what:"The open/closed principle: add new behaviour by adding code, not by editing code that already works. Its smell is a growing if/elif chain on a kind field.",how:"The area function checks the shape's kind with if and elif. Each new shape forces another elif edit to this tested function, and to every copy of the chain.",why:"Editing working code risks breaking old cases, forces re-testing everything, and the same edit must be repeated everywhere the chain was copied."},body:`**O** stands for the **open/closed principle**: *you should be able to add new behaviour without editing code that already works.* "Open" for **extension** (adding new things), "closed" for **modification** (editing old things).

The smell is a growing chain of checks on a "kind" field:

\`\`\`python
def area(shape: dict) -> float:
    if shape["kind"] == "circle":
        return 3.14159 * shape["r"] ** 2
    elif shape["kind"] == "square":
        return shape["side"] ** 2
    raise ValueError(f"unknown shape {shape['kind']}")
\`\`\`

Line by line:
- Each shape is a dictionary with a \`"kind"\` label.
- **\`if\`** runs its indented line only when the check is true. **\`elif\`** means "else, if this other check is true". So: if it's a circle, return π × r²; else if it's a square, return side².
- If no check matched, **\`raise\`** a **\`ValueError\`**: an **exception**, Python's way of stopping with "something's wrong here".

Now the business wants triangles. 🔺 You must:
1. **open** this function, which already works and has passing tests;
2. add another \`elif\`;
3. re-test circles and squares too, in case you broke them.

Worse, the same chain tends to be **copied** into \`perimeter\`, \`draw\`, \`describe\`... each needing the same edit. Forget one, and you have a bug that only shows up for triangles. 😩

| New shape arrives | Functions to edit | Old cases to re-test |
|---|---|---|
| triangle | \`area\`, \`perimeter\`, \`draw\`... | circle, square, everywhere |

Every new kind means editing working code. That's exactly what "closed for modification" forbids.`,words:["open/closed principle","extension","modification","elif","raise","ValueError","exception"],quiz:{q:"Your area function has an if/elif per shape. A triangle is needed. Why is that a problem?",options:["Triangles can't be calculated","You must edit working, tested code (and every copy of the chain)","Python only allows two elifs"],answer:1,why:"Adding a case means modifying code that already works, risking old cases. Open/closed says new behaviour should be new code."}},{emoji:"🎭",title:"O: the fix is polymorphism",explain:{what:"Polymorphism: many kinds of object answering the same method call in their own way, here every shape providing its own area.",how:"A Shape abstract base class requires an area method; Circle and SquareShape each implement it; total_area just calls s.area() on each shape without checking its kind.",why:"Each shape's knowledge lives in that shape, and the code that uses shapes never needs to know every kind, so it never needs editing when a kind is added."},body:`The fix is **polymorphism**: many kinds of object answering the **same method call**, each in its own way. Like pressing "play" on a music player or a phone: same button, different machinery. ▶️

Move each shape's area **into the shape itself**, behind a common interface:

\`\`\`python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...

class Circle(Shape):
    def __init__(self, r: float):
        self.r = r

    def area(self) -> float:
        return 3.14159 * self.r ** 2

class SquareShape(Shape):
    def __init__(self, side: float):
        self.side = side

    def area(self) -> float:
        return self.side ** 2

def total_area(shapes: list[Shape]) -> float:
    return sum(s.area() for s in shapes)
\`\`\`

Line by line:
- \`from abc import ABC, abstractmethod\` brings in Python's tools for interfaces.
- \`class Shape(ABC)\` is an **abstract base class**: a parent class that can't be built on its own and lists methods every child must provide.
- **\`@abstractmethod\`** above \`area\` says "every subclass **must** write its own \`area\`". The \`...\` means "no code here".
- \`Circle(Shape)\` and \`SquareShape(Shape)\` each inherit from \`Shape\` and write \`area\` their own way.
- \`total_area\` adds up \`s.area()\` for every shape in the list, using \`sum\`. It **never asks which kind** a shape is. It just trusts each one to know its own area. 🤝

Compare the two designs:

| | if/elif version | polymorphism version |
|---|---|---|
| where the circle formula lives | inside \`area()\` | inside \`Circle\` |
| who knows about every shape | one big function | nobody needs to |
| adding a shape | edit the function | write a new class |`,words:["polymorphism","abstract base class","abstractmethod"],quiz:{q:"In `total_area`, how does the code know how to compute a circle's area?",options:["It calls s.area(), and the Circle object computes its own","It checks if the shape is a circle","It looks up a formula table"],answer:0,why:"That's polymorphism: the same call, s.area(), and each kind of shape answers in its own way."}},{emoji:"🔺",title:"O: adding a triangle is new code only",explain:{what:"Adding a triangle under the polymorphic design: one new class, and no existing code edited.",how:"Write Triangle(Shape) with its own area. total_area of a circle of radius 1, a square of side 2 and a 3-by-4 triangle gives 3.14159 + 4 + 6 = 13.14159.",why:"Because no tested code was modified, nothing old can have broken: only the new class needs testing. That's open for extension, closed for modification."},body:`Now the business wants triangles. Here is **everything** we write:

\`\`\`python
class Triangle(Shape):
    def __init__(self, base: float, height: float):
        self.base = base
        self.height = height

    def area(self) -> float:
        return self.base * self.height / 2

print(total_area([Circle(1), SquareShape(2), Triangle(3, 4)]))
\`\`\`

Line by line:
- \`Triangle(Shape)\` is a new class, inheriting the \`Shape\` promise.
- Its constructor stores the base and height.
- Its \`area\` returns base × height ÷ 2.
- The last line adds up three shapes:

| Shape | area |
|---|---|
| \`Circle(1)\` | 3.14159 × 1² = 3.14159 |
| \`SquareShape(2)\` | 2² = 4 |
| \`Triangle(3, 4)\` | 3 × 4 ÷ 2 = 6 |
| **total** | **13.14159** |

It prints \`13.14159\`. ✅

Now count what we **didn't** touch: \`Circle\`, \`SquareShape\` and \`total_area\`. Not one character changed. So their tests **can't** have been broken. That's the whole principle in one picture:

\`\`\`text
Before (if/elif):  edit area()       -> re-test circle, square, triangle
                   edit perimeter()  -> re-test circle, square, triangle
After (polymorphism): add class Triangle(Shape) with area()
                      -> test only Triangle; Circle, SquareShape, total_area untouched
\`\`\`

**Open** for extension: new shapes are welcome. **Closed** for modification: no edits to working code. 🔒

One honest note: if the if/elif has only two cases and no third is likely, it's fine. The smell is a chain that **keeps growing**.`,quiz:{q:"After adding `Triangle`, which existing code had to be edited?",options:["total_area","Circle and SquareShape","None of it"],answer:2,why:"Adding a shape is new code only. Circle, SquareShape and total_area stay exactly as they were, so their tests still pass."}},{emoji:"🧸",title:"O's testing bonus: fakes",explain:{what:"A test double (or fake) is a simple stand-in object used in a test; FixedArea is a fake shape with a fixed area.",how:"Because total_area only needs things with an area method, a test passes FixedArea(2) and FixedArea(5) and asserts the total is 7.",why:"The test checks only the summing logic, with no geometry involved, so a failure points straight at total_area. Depending on the abstraction is what makes this possible."},body:`There's a bonus. Because \`total_area\` depends only on the \`Shape\` **abstraction** (not on circles or squares), a test can hand it a **fake** shape.

A **test double** (also called a **fake**) is a simple stand-in object used in a test in place of the real thing. 🧸

\`\`\`python
class FixedArea(Shape):
    def __init__(self, value: float):
        self.value = value

    def area(self) -> float:
        return self.value

assert total_area([FixedArea(2), FixedArea(5)]) == 7
assert total_area([]) == 0
print("total_area works with fakes")
\`\`\`

Line by line:
- \`FixedArea\` is a shape whose area is just whatever number you give it. No geometry at all.
- \`total_area([FixedArea(2), FixedArea(5)]) == 7\`: the sum of 2 and 5 must be 7. If \`total_area\` added wrongly, this \`assert\` would stop with an error.
- \`total_area([]) == 0\`: an empty list must give 0. (\`sum\` of nothing is 0.)
- If both pass, it prints \`total_area works with fakes\`. ✅

Why is that useful? The test checks **only the summing logic**. If it fails, you know the bug is in \`total_area\`, not in some circle formula. And in real systems the "real thing" might be slow or risky to use in a test, like a payment service that charges real money. 💳

This is a sneak preview of **D** (dependency inversion): **depend on an abstraction, and you can swap in test doubles.** We'll come back to it.`,words:["test double","fake"],quiz:{q:"Why can `FixedArea` be passed to `total_area`?",options:["total_area only relies on the Shape abstraction: anything with area() works","FixedArea is a kind of Circle","Tests are allowed to skip type hints"],answer:0,why:"total_area just calls s.area(). Any Shape with an area method fits, including a fake with a fixed answer."}},{emoji:"🟥",title:"L: Rectangle and Square",explain:{what:"The Liskov substitution principle: code that works with a parent class must keep working when handed any subclass. The classic test case is Square inheriting from Rectangle.",how:"Rectangle lets width and height change independently. Square calls super().__init__(side, side) and overrides both setters so that changing one side changes both.",why:"Each class looks correct alone, which is why this trap is so common: the problem only appears when a Square is used where a Rectangle was expected."},body:`**L** stands for the **Liskov substitution principle**, named after the computer scientist Barbara Liskov: *if code works with a parent class, it must keep working when handed **any** subclass.* A child must be able to **substitute** (stand in) for its parent.

The famous failure. In maths, a square **is** a rectangle. So it's tempting to write:

\`\`\`python
class Rectangle:
    def __init__(self, width: float, height: float):
        self.width = width
        self.height = height

    def set_width(self, w: float) -> None:
        self.width = w

    def set_height(self, h: float) -> None:
        self.height = h

    def area(self) -> float:
        return self.width * self.height

class Square(Rectangle):
    def __init__(self, side: float):
        super().__init__(side, side)

    def set_width(self, w: float) -> None:     # a square must stay square...
        self.width = w
        self.height = w

    def set_height(self, h: float) -> None:
        self.width = h
        self.height = h
\`\`\`

Line by line:
- \`Rectangle\` stores a width and height, and lets you change each **independently** with \`set_width\` and \`set_height\`. Its area is width × height.
- \`Square(Rectangle)\` inherits from it. Its constructor calls **\`super().__init__(side, side)\`**: \`super()\` means "the parent class", so this runs Rectangle's constructor with the side used for both.
- Square **overrides** both setters so that changing **one** side changes **both**. Otherwise it would stop being a square!

Each class, on its own, is perfectly correct. 🤔 Rectangle behaves like a rectangle. Square stays square.

So where's the problem? It appears only when some **other** code, written for rectangles, is handed a square. Next step. 👉`,words:["Liskov substitution principle","substitute","super()"],quiz:{q:"Why does `Square` override `set_width` to change the height too?",options:["To make it faster","Because Rectangle has no height","So it stays a square when one side changes"],answer:2,why:"If only the width changed, the square would stop being square. So Square changes both sides together."}},{emoji:"💥",title:"L: the broken promise",explain:{what:"Passing a Square to code written for Rectangles gives a wrong answer, because Square breaks Rectangle's promise that setting the width leaves the height alone.",how:"widen_banner sets the width to 10 and returns the area. A 4-by-3 rectangle gives 30 as expected; a 3-by-3 square becomes 10 by 10 and gives 100.",why:"A subclass that breaks its parent's promise causes surprising bugs in callers that never mentioned the subclass, so it fails the Liskov test."},body:`Now some code written for **rectangles**:

\`\`\`python
def widen_banner(r: Rectangle) -> float:
    """Make the banner 10 wide, keep its height, return the new area."""
    r.set_width(10)
    return r.area()

print(widen_banner(Rectangle(4, 3)))   # expect 10 * 3 = 30
print(widen_banner(Square(3)))         # caller still expects 10 * 3 = 30
\`\`\`

\`\`\`text
30
100
\`\`\`

Line by line:
- \`widen_banner\` takes any \`Rectangle\` (the type hint says so), sets the width to 10, and returns the area.
- It relies on a **promise** Rectangle makes: *"setting the width leaves the height alone."*
- With \`Rectangle(4, 3)\`: becomes 10 × 3. Area **30**. ✅
- With \`Square(3)\`: a square **is** a Rectangle as far as Python's concerned, so it's accepted. But \`set_width(10)\` also sets the height to 10. Area **100**. 💥

| | before | after \`set_width(10)\` | area | caller expected |
|---|---|---|---|---|
| Rectangle(4, 3) | 4 × 3 | 10 × 3 | 30 | 30 ✅ |
| Square(3) | 3 × 3 | 10 × 10 | 100 | 30 ❌ |

The subclass **broke the parent's promise**. The **caller** (the code using the object) gets a surprising result, even though it **never mentioned squares**. Imagine this inside a page-layout program: a banner suddenly ten times taller, and nobody can see why from reading \`widen_banner\`. 😱

That's the Liskov test: *"can the child be used **anywhere** the parent is expected, with no surprises?"* Square can't. So **Square must not inherit from Rectangle**, no matter what maths says.`,words:["caller","promise"],quiz:{q:"`widen_banner(Square(3))` returns 100. What promise did Square break?",options:["That setting the width leaves the height unchanged","That area is always positive","That squares have four sides"],answer:0,why:"Code written for rectangles expects width and height to change independently. A square can't keep that promise, so callers get surprises."}},{emoji:"🛠️",title:"L: the fixes",explain:{what:"Two fixes for the Square problem: make Rectangle and Square siblings under a Shape interface, or make shapes immutable.",how:"Siblings share an interface without inheriting from each other. A frozen dataclass Rect has no setters; with_width returns a new Rect instead of changing the old one.",why:"Either way, nobody can rely on a resizing promise that a square can't keep, so callers never get surprises. Inheritance should depend on substitutability, not on maths."},body:`The fix is **not to inherit**. Two good options:

**Option 1: make them siblings.** 👫 Both \`Rectangle\` and \`Square\` implement a shared \`Shape\` interface (like \`SquareShape\` did earlier), but neither inherits from the other. Now nobody can pass a square where a **resizable rectangle** is expected, because a square isn't a Rectangle any more.

\`\`\`text
        Shape  (promises: area)
        /    \\
 Rectangle   Square       <- siblings, not parent and child
\`\`\`

**Option 2: make shapes immutable.** Something **immutable** can't be changed after it's created. With no setters, there's no "setting the width leaves the height alone" promise to break. "Resizing" returns a **new** object instead.

\`\`\`python
from dataclasses import dataclass

@dataclass(frozen=True)
class Rect:
    width: float
    height: float

    def with_width(self, w: float) -> "Rect":
        return Rect(w, self.height)

print(Rect(4, 3).with_width(10))
\`\`\`

Line by line:
- **\`@dataclass(frozen=True)\`**: a **dataclass** is a Python shortcut that writes the constructor and a readable printout for you from the listed fields. \`frozen=True\` makes it immutable. ❄️
- \`width\` and \`height\` are its two fields.
- \`with_width\` doesn't change anything. It builds and returns a **new** \`Rect\` with the new width and the old height.
- It prints \`Rect(width=10, height=3)\`. The original \`Rect(4, 3)\` is unchanged.

A square could then be a \`Rect\` with equal sides, and "widening" it simply gives a new, non-square rectangle. No promise broken, no surprise. ✅

**The real test for inheritance isn't "is it true in maths?" It's "can the child stand in for the parent everywhere?"**`,words:["sibling","immutable","dataclass"],quiz:{q:"How does making shapes immutable fix the Liskov problem?",options:["It makes shapes faster","It turns squares into circles","With no setters there's no width-changing promise to break; resizing returns a new object"],answer:2,why:"The broken promise was about what set_width does. If shapes can't be changed, that promise doesn't exist, and with_width just builds a new shape."}},{emoji:"🐧",title:"L: smells to watch for",explain:{what:"Two Liskov smells: callers using isinstance to special-case a subclass, and overrides that raise NotImplementedError.",how:"isinstance checks show callers working around a child that doesn't fit; Penguin.fly raising NotImplementedError shows a child refusing its parent's promise.",why:"Both mean the subclass can't stand in for its parent. The fix is to stop inheriting, or shrink the parent's promise and split out a smaller interface."},body:`Two smells warn you of a Liskov problem before anything goes wrong. 👃

**Smell 1: callers checking the exact class.**

\`\`\`python
def resize(r: Rectangle) -> None:
    if isinstance(r, Square):        # workaround for a subclass that doesn't fit
        r.set_width(10)
    else:
        r.set_width(10)
        r.set_height(5)
\`\`\`

**\`isinstance(r, Square)\`** asks *"is \`r\` a Square, or a subclass of Square?"* If callers keep asking which exact kind they were given, the subclass **isn't really substituting**: they're working around it.

**Smell 2: overrides that refuse to work.**

\`\`\`python
class Bird:
    def fly(self) -> str:
        return "flapping"

class Penguin(Bird):
    def fly(self) -> str:
        raise NotImplementedError("penguins can't fly")
\`\`\`

**\`NotImplementedError\`** is an exception that means *"this method isn't provided"*. Any code that calls \`bird.fly()\` on every \`Bird\` will crash when handed a penguin. 🐧 The child is **refusing part of its parent's promise**.

**The redesign:** let \`Bird\` promise only what **all** birds do (eat, lay eggs). Put flying in a **separate, small interface** that only flying birds provide. Code that needs flight asks for "a flyer", not "a bird".

| Smell | What it means | Fix |
|---|---|---|
| callers use \`isinstance\` to special-case a subclass | it doesn't truly substitute | don't inherit; siblings under an interface |
| override raises \`NotImplementedError\` | child refuses a parent promise | shrink the parent; split out a smaller interface |

That last fix, *"split out a smaller interface"*, is the next letter. 👉`,words:["isinstance","NotImplementedError"],quiz:{q:"`Penguin(Bird)` overrides `fly()` to raise `NotImplementedError`. What's the best redesign?",options:["Bird promises only what all birds do; flying goes in a separate small interface","Make Penguin fly anyway","Add isinstance checks before every fly() call"],answer:0,why:"The parent promised too much. Shrink Bird's promise and give flying its own interface that only flying birds provide."}},{emoji:"🖨️",title:"I: small interfaces",explain:{what:"The interface segregation principle: many small interfaces instead of one big one, so no class has to fake methods it can't support.",how:"Printer and Scanner are separate Protocols. BasicPrinter provides only print_page, and print_receipt asks only for a Printer.",why:"Classes never have to write error-raising fake methods (a Liskov smell), and code asks for exactly what it needs."},body:`**I** stands for the **interface segregation principle**: *don't force a class to provide methods it doesn't need.* "Segregation" just means "separating".

Imagine one big \`Machine\` interface with \`print_page\`, \`scan\` and \`fax\`. A cheap printer can only print, so it's forced to write a \`fax\` that raises an error. That's also the Liskov smell you just met! 🙈

The fix: **many small interfaces**, and each device provides only the ones it supports.

\`\`\`python
from typing import Protocol

class Printer(Protocol):
    def print_page(self, text: str) -> None: ...

class Scanner(Protocol):
    def scan(self) -> str: ...

class BasicPrinter:
    def print_page(self, text: str) -> None:
        print("printing:", text)

def print_receipt(p: Printer) -> None:
    p.print_page("Thank you")

print_receipt(BasicPrinter())
\`\`\`

Line by line:
- A **\`Protocol\`** is Python's lightweight way to write an interface: it describes the methods needed, and **any** object with those methods fits, with no inheritance required. (A separate checking tool such as mypy confirms the fit before the program runs.)
- \`Printer\` needs only \`print_page\`; \`Scanner\` needs only \`scan\`.
- \`BasicPrinter\` can only print. It doesn't pretend to scan or fax.
- \`print_receipt\` asks for a \`Printer\`, because printing is all it needs.
- It prints \`printing: Thank you\`. ✅

| | one fat \`Machine\` interface | small \`Printer\`, \`Scanner\`, \`Fax\` |
|---|---|---|
| cheap printer must write | print, scan, fax (two fake) | print only |
| code asking for printing gets | a promise of three things | exactly what it needs |

In Python, small Protocols make this principle almost free. 🎁`,words:["interface segregation principle","Protocol"],quiz:{q:"A cheap printer must implement a `Machine` interface with `print_page`, `scan` and `fax`. What does interface segregation suggest?",options:["Make fax raise an error","Split Machine into small Printer, Scanner and Fax interfaces","Buy a better printer"],answer:1,why:"Small interfaces let each device provide only what it can actually do, so nobody fakes methods."}},{emoji:"🔌",title:"D: pass your dependencies in",explain:{what:"Dependency inversion: depend on an abstraction and pass the concrete thing in. Dependency injection means giving a class its dependencies through the constructor.",how:"HardWiredService builds a PostgresOrders inside, so it's stuck with it. OrderService receives any object with save, so real code passes the database store and tests pass InMemoryOrders.",why:"Injected code can be tested with fakes and switched to another database without edits. It has the biggest interview payoff because it makes a design visibly testable."},body:`**D** stands for the **dependency inversion principle**: *high-level code should depend on abstractions, and the concrete thing should be **passed in** rather than created inside.*

Compare two order services:

\`\`\`python
class PostgresOrders:
    def save(self, order: dict) -> None:
        raise RuntimeError("would connect to a real database")

class HardWiredService:
    def __init__(self):
        self.repo = PostgresOrders()          # creates its own dependency

class InMemoryOrders:
    def __init__(self):
        self.saved: list[dict] = []

    def save(self, order: dict) -> None:
        self.saved.append(order)

class OrderService:
    def __init__(self, repo):                 # dependency is injected
        self.repo = repo

    def place(self, order: dict) -> None:
        if order["cents"] <= 0:
            raise ValueError("order must cost something")
        self.repo.save(order)

repo = InMemoryOrders()
OrderService(repo).place({"id": 1, "cents": 500})
print(repo.saved)
\`\`\`

- \`PostgresOrders\` stands for a real database store (Postgres is a popular database). Here it just raises an error to show "this would need a real database".
- \`HardWiredService\` **builds** a \`PostgresOrders\` inside its own constructor. Every test of it needs a real database, and switching databases means editing it. 🔒
- \`InMemoryOrders\` keeps orders in a plain list in memory: fast, simple, perfect for tests.
- \`OrderService\` **receives** its store as a constructor input. It works with **any** object that has a \`save\` method. It checks the order costs something, then saves it.
- The last lines print \`[{'id': 1, 'cents': 500}]\`. ✅

This habit is **dependency injection**: passing a dependency in instead of creating it inside. Like a lamp with a plug 🔌: you choose the socket, rather than the lamp being wired into the wall. In real use you pass the real database store; in a test you pass \`InMemoryOrders\`.`,words:["dependency inversion principle","dependency injection"],quiz:{q:"Why is `HardWiredService` hard to test?",options:["It has no methods","It uses a dictionary","It creates a real database store inside its constructor, so a test can't swap in a fake"],answer:2,why:"Objects built inside the constructor can't be replaced. Passing the store in (dependency injection) lets a test hand over InMemoryOrders."}},{emoji:"🗺️",title:"Worked example: tracing the Liskov failure",explain:{what:"A step-by-step trace of widen_banner on a Rectangle and a Square, then each fix checked, plus the cost of adding a triangle in both shape designs.",how:"Follow width and height after each line: the rectangle goes 4,3 to 10,3 (area 30); the square goes 3,3 to 10,10 (area 100). The immutable fix returns a new 10-by-3 Rect instead.",why:"Tracing shows the exact step where substitution fails (set_width), and why each fix removes the surprise. It's how you'd explain it on a whiteboard."},body:"Let's trace the Square problem by hand, step by step, to see **exactly** where the promise breaks. 🔍\n\n`widen_banner` runs two lines: `r.set_width(10)` then `return r.area()`. We follow both objects side by side:\n\n| Step | Code | Rectangle(4, 3): width, height | Square(3): width, height |\n|---|---|---|---|\n| 1 | object created | 4, 3 | 3, 3 |\n| 2 | `r.set_width(10)` runs | 10, 3 (only width changes) | 10, 10 (override changes both) |\n| 3 | `r.area()` | 10 × 3 = 30 | 10 × 10 = 100 |\n| 4 | caller expected 10 × old height | 30, matches ✅ | 30, **does not match** ❌ |\n\n**Step 2 is where substitution fails:** the same call does something the caller was never promised.\n\nNow check each fix against the same steps:\n\n| Fix | What happens at step 2 | Result |\n|---|---|---|\n| siblings under `Shape` | `widen_banner` asks for a `Rectangle`, and a `Square` isn't one, so a type checker flags the call and a square is never passed in | no surprise |\n| immutable `Rect` | there is no `set_width`; `Rect(3, 3).with_width(10)` returns a **new** `Rect(10, 3)` | area 30, as expected ✅ |\n\nAnd the open/closed refactor, as \"what must change to add a triangle?\":\n\n| Design | Edit existing code? | What to re-test |\n|---|---|---|\n| if/elif chain | yes: `area`, `perimeter`, ... | every shape |\n| polymorphism | no: add `Triangle(Shape)` | only `Triangle` |\n\nNotice the pattern in both examples: **good design shrinks the blast radius of a change.** ✅",quiz:{q:"At which step of the trace does the Square break the caller's expectation?",options:["When set_width(10) also changes the height","When it's created","When print is called"],answer:0,why:"Step 2: set_width on a square changes both sides, which the caller was never promised. Everything after follows from that."}},{emoji:"⚖️",title:"Using SOLID without preaching",explain:{what:"Using SOLID naturally in interviews by stating concrete benefits, and knowing when not to apply it.",how:"Explain each design choice by its benefit first (easier to add variants, easier to test), then name the principle. Add abstractions only for real variants or real testing needs.",why:"Interviewers reward judgement, not recitation: over-applying SOLID creates a maze of tiny classes, which a good interviewer will probe just as hard."},body:`In a 45-minute design interview, you won't mention all five letters. If you're doing well, you'll **naturally**:
- keep each class to one job (**S**),
- put an interface where a new variant is likely (**O** and **D**),
- avoid inheritance unless it truly substitutes (**L**),
- keep interfaces small (**I**).

When asked *"why an interface here?"*, give the **concrete benefit first**, then the name if it helps:

> *"So adding a new fee rule doesn't touch the parking-lot code, and so I can test with a fixed fee. That's open/closed plus dependency inversion."*

**Equally, know when to stop.** 🛑 Over-applying SOLID produces a maze of tiny classes that are hard to follow, and a good interviewer will probe that too.

| Situation | Apply SOLID? |
|---|---|
| a real second variant exists or is clearly coming (a new payment type) | yes: add the interface |
| you need to test something in isolation (payments, email) | yes: inject it |
| a one-off script | no: keep it simple |
| an interface with one implementation and no test need | no: extra code for no benefit |
| a two-case if/else that isn't growing | no: it's fine |

**The rule:** add an abstraction when there's a **real** second variant or a **real** need to test in isolation. Not "just in case". 🎯`,quiz:{q:"When should you NOT add an interface?",options:["When a second payment type is coming next month","For a one-off script with a single implementation and no test need","When you need to fake a payment service in tests"],answer:1,why:"An interface with one implementation and no test need is extra code for no benefit. Add abstractions when there's a real variant or testing need."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Reciting definitions without smells.** *"Single responsibility means one responsibility"* explains nothing. Give the smell ("and" in the description; methods using separate attributes) and the fix (split by reason to change).
2. **Inheriting because the real world says "is a".** A square is a rectangle in maths, but \`Square(Rectangle)\` breaks the code's promises. The test is **substitutability**, not the dictionary definition.
3. **Splitting too far.** One class per function isn't single responsibility; it's confetti. 🎊 Group by **reason to change**.
4. **Interfaces with one implementation and no prospect of a second.** Extra code for no benefit, unless it exists to allow a test fake.
5. **Creating dependencies inside constructors.** \`self.db = PostgresDatabase()\` makes testing painful. Pass it in.
6. **Adding another \`elif\` "just this once".** That's exactly how the chain grows. When a third case appears, consider polymorphism.`,quiz:{q:"A teammate writes `self.db = PostgresDatabase()` inside a constructor. What's the trap?",options:["Nothing, it's fine","It breaks Liskov substitution","The class creates its own dependency, so tests can't pass in a fake (dependency inversion broken)"],answer:2,why:"Building dependencies inside makes them impossible to swap. Pass the database in through the constructor instead."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Design first, name principles second.** When you make a choice that embodies one, state the benefit, then the name:

> *"I'm injecting the pricing strategy so we can add weekend rates without editing the lot. That's open/closed plus dependency inversion."*

If asked to define SOLID cold, give each letter as **one sentence of smell plus fix**, using the classic examples:

| Letter | Example to use |
|---|---|
| S | the \`Report\` that fetches **and** totals **and** renders → repository, calculator, renderer |
| O | the if/elif area function → shapes with their own \`area\` |
| L | Rectangle and Square → siblings or immutable shapes |
| I | the fat printer interface → small Protocols |
| D | the hard-wired database → an injected store |

**Likely follow-ups:**
- *"Why is \`Square(Rectangle)\` wrong if a square is a rectangle?"* Setting the width must leave the height alone for rectangles. A square can't keep that promise, so callers get surprises. Make them siblings under \`Shape\`, or make shapes immutable.
- *"How does the polymorphic version help testing?"* Callers depend on the abstraction, so a test can pass a fake shape. Adding a triangle is new code, so old tests stay valid.
- *"When would you not apply SOLID?"* Small scripts, one-off code, a single implementation with no test need.

**Practice:** a \`UserManager\` validates sign-up forms, saves users and sends welcome emails. 🤔 Answer: single responsibility. Three reasons to change (validation rules, storage, email). Split into \`SignupValidator\`, \`UserRepository\` and \`WelcomeMailer\`, held by a small \`SignupService\` that receives all three through its constructor, so the mailer can be faked in tests.`,quiz:{q:'Asked "how does polymorphism help testing?", which answer is strongest?',options:[`"Callers depend on the Shape abstraction, so a test can pass a fake shape, and new shapes don't touch tested code."`,'"It makes code shorter."','"Polymorphism removes the need for tests."'],answer:0,why:"It names the mechanism (depending on an abstraction), the testing benefit (fakes) and the open/closed benefit (no edits to tested code)."}},{emoji:"🚚",title:"Practice: spot the principle",explain:{what:"A practice problem: a shipping_cost if/elif chain that needs a new same-day option, solved with one class per shipping method.",how:"Name the smell (growing if/elif, open/closed), move each option into a ShippingMethod subclass with its own cost, and pass the chosen method into checkout_total.",why:"Adding same-day becomes new code only, each rule is tested on its own, and checkout can be tested with a fake method, which is dependency inversion."},body:`Time to try it yourself. 🚚 A \`shipping_cost(order)\` function looks like this:

\`\`\`python
def shipping_cost(order: dict) -> int:
    if order["method"] == "regular":
        return 300
    elif order["method"] == "express":
        return 900
    elif order["method"] == "pickup":
        return 0
    raise ValueError("unknown method")
\`\`\`

The business now wants **same-day delivery**. What would you change?

**Step 1: name the smell.** A growing if/elif chain on a "kind" field. Adding same-day means editing a working, tested function. That's the **open/closed** principle.

**Step 2: apply the fix.** Make each method a class behind one interface:

\`\`\`python
from abc import ABC, abstractmethod

class ShippingMethod(ABC):
    @abstractmethod
    def cost(self, order: dict) -> int: ...

class Regular(ShippingMethod):
    def cost(self, order: dict) -> int:
        return 300

class SameDay(ShippingMethod):              # new code only
    def cost(self, order: dict) -> int:
        return 1500

def checkout_total(order: dict, method: ShippingMethod) -> int:
    return order["cents"] + method.cost(order)

print(checkout_total({"cents": 2000}, SameDay()))   # 3500
\`\`\`

- \`ShippingMethod\` is the interface; each method provides its own \`cost\`.
- \`SameDay\` is **new code**. Nothing that already worked was edited.
- \`checkout_total\` adds the order's price to the shipping cost: 2000 + 1500 = 3500.

**Step 3: explain the testing win.** \`checkout_total\` **receives** its shipping method, so a test can pass a fake method that returns a fixed cost, and check the adding logic alone. That's **dependency inversion**. ✅`,quiz:{q:`In the fixed design, what's needed to add a "next-week" option?`,options:["Edit checkout_total","Add an elif to shipping_cost","Write a new NextWeek(ShippingMethod) class"],answer:2,why:"Each option is its own class behind the interface, so a new option is just a new class. Nothing tested gets edited."}},{emoji:"🏁",title:"Recap: SOLID as smell + fix",body:`Here's everything, one line per idea:

- 🍳 **S, single responsibility:** one reason to change per class. Smell: "and" in the description, or methods using separate attributes. Fix: split (repository, calculator, renderer), each testable in isolation.
- 🪜 **O, open/closed:** add features with new classes, not edits to a working if/elif chain. Fix: **polymorphism** behind a \`Shape\` interface; adding a triangle is new code only.
- 🟥 **L, Liskov substitution:** a subclass must work wherever its parent does. \`Square(Rectangle)\` fails because setting the width changes the height. Fix: siblings under \`Shape\`, or immutable shapes.
- 🐧 **Liskov smells:** \`isinstance\` checks in callers; overrides that raise \`NotImplementedError\`.
- 🖨️ **I, interface segregation:** small, focused interfaces so no class fakes methods it can't support.
- 🔌 **D, dependency inversion:** depend on abstractions and **inject** the concrete thing, so tests can pass fakes.
- ⚖️ Use the principles to explain **concrete benefits**, and don't over-apply them.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! Which principle does `Square(Rectangle)` break?",options:["Liskov substitution","Single responsibility","Interface segregation"],answer:0,why:"A square can't keep the rectangle's promise that setting the width leaves the height alone, so it can't substitute for its parent."}}],glossary:[{term:"SOLID",meaning:"Five design principles (single responsibility, open/closed, Liskov, interface segregation, dependency inversion) for code that's cheap and safe to change."},{term:"principle",meaning:"A rule of thumb that guides decisions, not a strict law."},{term:"code",meaning:"Instructions for a computer, written in a programming language like Python."},{term:"variable",meaning:"A named box in a program that holds a value."},{term:"list",meaning:"An ordered collection of items in Python, written in square brackets, like [1, 2, 3]."},{term:"dictionary",meaning:'A Python lookup table of label-value pairs in curly brackets, like {"region": "North"}.'},{term:"string",meaning:"A piece of text in a program, written in quotes."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and can hand back a result."},{term:"type hint",meaning:"A note in code saying what kind of value is expected, like : int. Python doesn't enforce it."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item in a collection."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with # and is ignored."},{term:"f-string",meaning:'Text written f"..." in which anything in curly brackets is filled in with a real value.'},{term:"class",meaning:"A blueprint for a kind of thing, describing its data and the actions it allows."},{term:"object",meaning:"One actual thing built from a class, with its own data."},{term:"method",meaning:"A function that belongs to a class, used like thing.area()."},{term:"attribute",meaning:"A piece of data stored on an object, like thing.width."},{term:"constructor",meaning:"The special method (__init__ in Python) that sets up a new object."},{term:"inheritance",meaning:"Making a new class a special kind of an existing one, so it gets the parent's methods."},{term:"subclass",meaning:"The child class in inheritance: a special kind of its parent class."},{term:"override",meaning:"When a subclass replaces one of its parent's methods with its own version."},{term:"interface",meaning:"A promise of which methods an object has, without saying how they work."},{term:"abstraction",meaning:'Something that describes what is done without saying how, like "a payment method can charge".'},{term:"responsibility",meaning:"A job a class is in charge of, such as fetching data or drawing a page."},{term:"reason to change",meaning:"A kind of outside change, such as a new rule or page design, that would force you to edit a class."},{term:"database",meaning:"An organised store where a program keeps its data long-term."},{term:"coupling",meaning:"How much one piece of code depends on the details of another. Tightly coupled code breaks together."},{term:"dependency",meaning:"Anything a class needs to do its job, such as a database or a clock."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"test",meaning:"A small program that checks other code does what it should."},{term:"code smell",meaning:"A visible pattern in code that suggests a design problem, though it isn't proof of one."},{term:"single responsibility principle",meaning:"The S in SOLID: a class should have only one reason to change."},{term:"list comprehension",meaning:'A compact Python way to build a list, like [r for r in rows if r["month"] == m].'},{term:"business rule",meaning:'A rule set by the business rather than by programmers, like "subtract refunds from totals".'},{term:"PDF",meaning:"A common file format for printable documents."},{term:"schema",meaning:"A database's layout: which tables and columns it has and what they're called."},{term:"docstring",meaning:"Text in triple quotes at the start of a class or function, describing what it's for."},{term:"repository",meaning:"A class whose only job is to fetch and store data, hiding where the data actually lives."},{term:"isolation",meaning:"Testing one piece on its own, without needing the other pieces or a real database."},{term:"assert",meaning:'The Python word meaning "this must be true, or stop with an error". Used in tests.'},{term:"open/closed principle",meaning:"The O in SOLID: code should be open for extension but closed for modification."},{term:"extension",meaning:"Adding new behaviour, ideally by writing new code such as a new class."},{term:"modification",meaning:"Editing code that already exists and works."},{term:"elif",meaning:`Python's "else, if this other check is true", used in a chain after an if.`},{term:"raise",meaning:"Trigger an exception on purpose, stopping the current code because something is wrong."},{term:"ValueError",meaning:"The kind of exception used for a bad value."},{term:"exception",meaning:"Python's signal that something went wrong. It stops the program unless it's caught."},{term:"polymorphism",meaning:"Many kinds of object answering the same method call, each in its own way, like shape.area()."},{term:"abstract base class",meaning:"A parent class that can't be built on its own and lists methods every subclass must provide."},{term:"abstractmethod",meaning:"A decorator marking a method that every subclass of an abstract base class must provide."},{term:"test double",meaning:"A simple stand-in object used in a test in place of a real dependency."},{term:"fake",meaning:"Another name for a test double: a simple stand-in used in tests."},{term:"Liskov substitution principle",meaning:"The L in SOLID: code that works with a parent class must keep working with any subclass."},{term:"substitute",meaning:"Stand in for something else without anyone noticing a difference."},{term:"super()",meaning:"Python's way of reaching the parent class, as in super().__init__(side, side)."},{term:"caller",meaning:"The code that uses an object or calls a function."},{term:"promise",meaning:'Behaviour that code using a class is entitled to rely on, like "setting the width leaves the height alone".'},{term:"sibling",meaning:"Two classes that share an interface or parent but don't inherit from each other."},{term:"immutable",meaning:"Can't be changed after it's created."},{term:"dataclass",meaning:"A Python shortcut (@dataclass) that writes a class's constructor and printout from its listed fields."},{term:"isinstance",meaning:'A Python tool asking "is this object of this class, or a subclass of it?"'},{term:"NotImplementedError",meaning:`An exception raised to say "this method isn't provided".`},{term:"interface segregation principle",meaning:"The I in SOLID: prefer many small interfaces so no class must provide methods it doesn't need."},{term:"Protocol",meaning:"A Python way to write an interface that any object with the right methods fits, without inheritance."},{term:"dependency inversion principle",meaning:"The D in SOLID: high-level code depends on abstractions, and concrete things are passed in."},{term:"dependency injection",meaning:"Passing a dependency into a class, usually through its constructor, instead of creating it inside."}]};export{e as default};
