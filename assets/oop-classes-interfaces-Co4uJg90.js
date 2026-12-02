const e={id:"oop-classes-interfaces",unitId:"oop-low-level-design",order:1,title:"Classes, interfaces and composition in Python",summary:'Object-oriented design means deciding what the "things" in a problem are, what each one is responsible for, and how they work together. In Python you express those decisions with classes, dataclasses, abstract base classes and Protocols, and you connect objects either by inheritance (is-a) or composition (has-a). This lesson builds a small parking example step by step so you can say which tool fits which job and why.',keyPoints:["A class is a blueprint that bundles data (attributes) with the actions allowed on it (methods); an object is one thing built from that blueprint.","Use a regular class with private state and intent-named methods when a rule (invariant) must always hold; this is encapsulation.","Use a frozen dataclass for a plain value with no identity or rules, such as a licence plate; frozen makes it unchangeable and hashable, so it can be a dictionary key.",'An interface says "anything that can do these operations will do". abc.ABC with @abstractmethod enforces it when an object is created and requires inheritance; typing.Protocol checks the shape only, with no inheritance needed.',"Inheritance (is-a) is right only when the subclass truly is a kind of the parent and can be used anywhere the parent is.","Composition (has-a) means one object holds another and delegates work to it; it makes swapping parts, for example a fake engine in a test, easy."],body:"",resources:[{title:"Python tutorial: Classes",url:"https://docs.python.org/3/tutorial/classes.html",type:"article",free:!0},{title:"Python docs: abc, abstract base classes",url:"https://docs.python.org/3/library/abc.html",type:"article",free:!0},{title:"Python docs: dataclasses",url:"https://docs.python.org/3/library/dataclasses.html",type:"article",free:!0},{title:"Real Python: Implementing an interface in Python",url:"https://realpython.com/python-interface/",type:"article",free:!0}],video:{youtubeId:"xvb5hGLoK0A",title:"Protocol Or ABC In Python - When to Use Which One?",channel:"ArjanCodes"},check:[{q:"You are modelling a parking ticket and a licence plate. Which becomes a frozen dataclass and which a regular class, and what rule decides it?",rubric:["Licence plate is a value object with no identity or rules, so a frozen dataclass fits and is hashable","Ticket has identity, lifecycle and invariants, so a regular class with methods that protect state","Rule: dataclass for plain records, a class when there is a rule that must always hold about the data","Encapsulation means callers use intent-revealing methods rather than poking attributes"]},{q:"Explain when you would reach for abc.ABC with abstractmethod versus typing.Protocol in Python, with a one-line example of each situation.",rubric:["ABC enforces the interface at instantiation time and suits code where you own all implementations and want early errors","Protocol is structural typing: anything with the right methods qualifies, suiting third-party or duck-typed objects","Both express 'anything that can do these operations will do'","Mention that ABC requires inheritance while Protocol does not"]},{q:"A junior proposes `class ElectricCar(Car)` and `class Car(Engine)`. Which inheritance is wrong and how would composition fix it?",rubric:["Car is not an Engine, so Car(Engine) fails the is-a test; a car has an engine","Composition: Car holds an Engine instance and delegates to it","Inheritance is only right when the subtype truly is a supertype and can be substituted","Composition makes swapping the engine implementation easy, for example for tests"]}],bites:[{emoji:"🚗",title:"The car park notebook",body:`Imagine running a car park with a paper notebook. 📓 Each line records a car's number plate, when it arrived, and whether it has paid.

Anyone with a pen can scribble in that notebook:
- cross out "unpaid" without taking any money 💸,
- change the arrival time so the stay looks shorter,
- write a plate in lowercase on one page and uppercase on another, so the same car looks like two.

Nothing stops nonsense getting in. And you only find out much later, when the totals don't add up. 😬

Computer programs have exactly this problem when their data is kept loosely, where any part of the program can change anything.

**Object-oriented programming**, usually shortened to **OOP**, is a way of organising a program around **things**: a ticket, a number plate, a way of paying. Each thing keeps its own data and only allows **sensible** changes to it.

Think of a **ticket machine** instead of a notebook. 🎫 You can't write on its insides. You can only press the buttons it offers, and each button checks the rules first.

**In this lesson you'll learn to:**
- explain what classes and objects are,
- protect an object's rules so nobody can break them by accident,
- choose between a "regular class" and a "frozen dataclass",
- describe the two ways Python writes an "interface", and when to use each,
- and spot inheritance that should have been composition.

These are the building blocks of every "design a parking lot" style interview question. Let's build a small car park, one step at a time. 🅿️`,words:["object-oriented programming","OOP"],quiz:{q:"What does a ticket machine do that a notebook doesn't?",options:["Stores more data","Only lets you change things through buttons that check the rules","Works without electricity"],answer:1,why:"The machine's buttons check rules before changing anything, so nonsense can't get in. That's the idea behind OOP: data changed only through checked actions."}},{emoji:"🐍",title:"Python in two minutes",explain:{what:"The pieces of Python this lesson uses: variables, strings, True and False, dictionaries, print and comments.",how:"A variable stores a value under a name; a dictionary stores key-value pairs looked up with square brackets; print shows things on screen; # starts a comment.",why:"Every later example is built from these few pieces, so knowing them means you never have to guess what a line does."},body:'We\'ll write small pieces of **code**: instructions for a computer, written in a **programming language**. Ours is **Python**, which reads almost like English. Here\'s everything you need to start.\n\n```python\nplate = "AB12 CDE"          # a piece of text\nhour = 9                    # a whole number\npaid = False                # yes/no: False means no\nticket = {"plate": plate, "paid": paid}\nprint(ticket["plate"])      # shows: AB12 CDE\n```\n\nLine by line:\n- `plate = "AB12 CDE"` makes a **variable**: a named box holding a value. Text in quotes is called a **string**.\n- `hour = 9` stores a whole number.\n- `paid = False`: Python\'s yes/no values are **True** and **False**.\n- The fourth line makes a **dictionary**: a lookup table of pairs, each a **key** (a label, like `"plate"`) and a value (like `"AB12 CDE"`), written in curly brackets `{}`.\n- `ticket["plate"]` looks up the value stored under the key `"plate"`.\n- `print(...)` shows something on the screen.\n- Anything after `#` is a **comment**: a note for humans that Python ignores.\n\nTwo more tiny things you\'ll see:\n- `=` means "store this value in this box". `==` means "are these equal?" (a question, answering True or False).\n- Indented lines (pushed in with spaces) belong to the line above them that ends in `:`.\n\nThat\'s enough Python to follow the whole lesson. 🎉',words:["code","programming language","Python","variable","string","True","dictionary","key","print","comment","=="],quiz:{q:'In `ticket = {"plate": "AB12 CDE", "paid": False}`, what does `ticket["paid"]` give?',options:['"AB12 CDE"',"False",'"paid"'],answer:1,why:'Square brackets look up the value stored under a key. The key "paid" holds the value False.'}},{emoji:"📓",title:"The problem with a plain dictionary",explain:{what:"Storing a ticket as a plain dictionary, and why that can't protect its rules.",how:"Any line of code can overwrite any value in a dictionary, such as setting status to exited without paying, and nothing checks it.",why:"Every rule then has to be remembered everywhere the data is touched. One slip anywhere corrupts the data silently, which is what OOP is designed to prevent."},body:`Let's store a parking ticket as a dictionary:

\`\`\`python
ticket = {"id": "T-1", "plate": "AB12 CDE", "entered_hour": 9, "status": "parked"}

# Any code, anywhere, can do this:
ticket["status"] = "exited"          # left without paying
ticket["entered_hour"] = 23          # changed the arrival time
print(ticket)
\`\`\`

Line by line:
- Line 1 makes the ticket: id T-1, plate AB12 CDE, arrived at 9 o'clock, currently parked.
- \`ticket["status"] = "exited"\` overwrites the status. The car "left", but nobody paid! 💸
- \`ticket["entered_hour"] = 23\` rewrites history: now it looks like the car arrived at 11 pm.
- \`print(ticket)\` shows the damaged ticket. No error, no warning.

The dictionary **holds** the data fine. But it can't **protect** it. Every rule:
- "you must pay before leaving",
- "payment must be more than zero",
- "the arrival time never changes",

has to be remembered by **every** piece of code that touches the dictionary. A big program might have hundreds of such places, written by different people over years. Miss the rule once, anywhere, and the data is wrong. 😱

This is the notebook-and-pen problem. What we want is the ticket machine: a ticket that **refuses** bad changes itself. That's what a class gives us.`,quiz:{q:`Why can't a dictionary enforce "pay before leaving"?`,options:["Any code can set any value directly; nothing checks the rule","Dictionaries can't hold text","Dictionaries are too slow"],answer:0,why:"A dictionary just stores whatever you put in it. The rule would have to be checked by every piece of code that changes it, and one forgotten check breaks it."}},{emoji:"📐",title:"Classes and objects",explain:{what:"A class is a blueprint for a kind of thing; an object (or instance) is one thing built from it; an attribute is a piece of data stored on an object.",how:"You write the class once, then build as many objects from it as you like. Each object keeps its own attributes, read with a dot, like ticket.plate.",why:"Rules written once in the class apply to every object built from it, so you don't have to remember them everywhere."},body:`A **class** is a **blueprint** for a kind of thing. It describes what data each thing has and what actions it supports. Like the design drawing for a ticket machine. 📐

An **object** is one actual thing built from a class. Ten ticket machines built from one drawing are **ten objects of one class**. Another word for an object is an **instance** ("this ticket is an instance of the Ticket class").

\`\`\`text
class Ticket  (the blueprint)
   |
   +--> object: ticket T-1  (plate AB12 CDE, arrived 9)
   +--> object: ticket T-2  (plate XY34 ZZZ, arrived 10)
   +--> object: ticket T-3  (plate AB12 CDE, arrived 14)
\`\`\`

Each object has its **own** data. Changing T-1 doesn't touch T-2.

A piece of data stored on an object is called an **attribute**. You read it with a dot: \`ticket.plate\` means "the plate attribute of this ticket". 🔍

| Everyday | OOP word | Example |
|---|---|---|
| design drawing | class | \`Ticket\` |
| one machine built from it | object / instance | ticket T-1 |
| a fact about that machine | attribute | \`ticket.plate\` |

Why bother with blueprints? Because you write the rules **once**, in the class, and **every** object built from it follows them automatically. Fix a rule in the blueprint and every ticket gets the fix. 🛠️`,words:["class","object","instance","attribute"],quiz:{q:"A car park has 500 tickets, all made from one `Ticket` class. How many classes and how many objects?",options:["500 classes, 1 object","1 class, 500 objects","500 classes, 500 objects"],answer:1,why:"One blueprint (class), many things built from it (objects). Each ticket is an instance of the same class."}},{emoji:"🏗️",title:"Building an object: __init__ and self",explain:{what:"__init__ is the constructor: the method Python runs automatically to set up a new object. self means the particular object being worked on.",how:'Calling Ticket("T-1", "AB12 CDE", 9) creates an empty object, passes it as self along with the three values, and __init__ stores them as attributes.',why:"It guarantees every ticket starts life with all its data filled in and a sensible starting status, instead of relying on whoever creates it."},body:'Here\'s a first `Ticket` class:\n\n```python\nclass Ticket:\n    def __init__(self, ticket_id: str, plate: str, entered_hour: int):\n        self.ticket_id = ticket_id\n        self.plate = plate\n        self.entered_hour = entered_hour\n        self.status = "parked"\n\nt = Ticket("T-1", "AB12 CDE", 9)\nprint(t.plate, t.status)\n```\n\nLine by line:\n- `class Ticket:` starts the blueprint. Everything indented below belongs to it.\n- `def __init__(...)`: `def` creates a **function**, a named, reusable recipe of instructions. A function written **inside** a class is called a **method**: an action belonging to an object. `__init__` (said "dunder init", for the double underscores) is a special method Python runs **automatically** when you build a new object, to set up its starting data. It\'s often called the **constructor**. 🏗️\n- The names in brackets are the method\'s **parameters**: the inputs it expects.\n- **`self`** is always the first parameter of a method. It means "the particular object being worked on". Here, the brand-new ticket.\n- `: str` and `: int` are **type hints**: notes saying what kind of value is expected (`str` = a string, `int` = a whole number). Python doesn\'t enforce them; they help readers and checking tools.\n- Each `self.something = ...` stores an attribute on the new object. Every new ticket starts with `status` set to `"parked"`.\n- `t = Ticket("T-1", "AB12 CDE", 9)`: Python makes an empty object, passes it in as `self`, passes your three values as the other parameters, runs `__init__`, and hands you the finished object.\n- The last line prints `AB12 CDE parked`.\n\nTidier than a dictionary! But nothing is protected yet: `t.status = "exited"` still works. 😐',words:["function","def","method","__init__","constructor","parameter","self","type hint"],quiz:{q:'When you write `Ticket("T-2", "XY34 ZZZ", 10)`, what is `self` inside `__init__`?',options:["The class Ticket",'The string "T-2"',"The new ticket object being built"],answer:2,why:"self is the particular object being set up. The other values arrive as the other parameters and get stored on self."}},{emoji:"📏",title:"State and invariants",explain:{what:"State is the current values of an object's attributes; an invariant is a rule about that state that must always be true.",how:"List the rules (status only moves parked → paid → exited, payments are positive, no paying twice) and treat them as the only allowed changes.",why:"Invariants tell you exactly what a class must protect, so the rules live in one place in code instead of in everyone's memory."},body:`Two more words before we protect anything.

An object's **state** is the current values of its attributes. Ticket T-1's state right now might be: plate AB12 CDE, arrived at 9, status "parked", paid 0.

An **invariant** is a rule about an object's state that must **always** be true. 📏 For our ticket:

| Invariant | Breaking it would mean... |
|---|---|
| status only moves parked → paid → exited | a car leaving without paying |
| a payment must be more than zero | "paying" £0 or a negative amount |
| you can't pay twice | charging someone double |
| the arrival hour never changes | rewriting history to cut the fee |

The ticket's life as a little map:

\`\`\`text
  parked --pay(amount > 0)--> paid --leave()--> exited
     |                          |
     +--leave()? REFUSED        +--pay()? REFUSED
\`\`\`

The arrows are the **only** allowed moves. Everything else must be refused.

Why name invariants? Because they tell you **exactly** what the class must protect. With the dictionary, these rules lived in people's heads. Now we'll write them **inside** the class, in one place, so they're checked every single time, by code that can't forget. 🧠

In the interview, saying *"the invariant is that a ticket can't exit before it's paid"* shows you know **why** the class exists, not just how to write one.`,words:["state","invariant"],quiz:{q:"Which of these is an invariant for a parking ticket?",options:["A ticket can't be marked exited before it's paid","The plate is printed in blue","Tickets are stored in a list"],answer:0,why:`An invariant is a rule about the object's state that must always hold. "No exit before payment" is exactly such a rule.`}},{emoji:"🔒",title:"Encapsulation, part 1: hiding the status",explain:{what:"Encapsulation means keeping state private and allowing changes only through methods that check the rules. A property makes a value readable but not writable from outside.",how:"Store the status as self._status (the underscore means internal), and expose it through an @property method that only returns it, with no way to set it.",why:"Callers can see the status but can't overwrite it, so the only way to change it will be through methods that enforce the invariants."},body:`**Encapsulation** means keeping an object's state **private** and letting other code change it **only** through methods that enforce the invariants. The ticket machine's buttons, not a pen on its insides. 🔒

Step one: hide the status and make it read-only.

\`\`\`python
class Ticket:
    def __init__(self, ticket_id: str, plate: str, entered_hour: int):
        self.ticket_id = ticket_id
        self.plate = plate
        self.entered_hour = entered_hour
        self._status = "parked"          # parked -> paid -> exited
        self._paid_cents = 0

    @property
    def status(self) -> str:
        return self._status
\`\`\`

What's new:
- \`self._status\`: the **leading underscore** is Python's way of saying *"internal: don't touch from outside"*. Python doesn't physically block it, but every Python programmer reads it as a "staff only" sign. 🚪
- \`self._paid_cents = 0\`: money stored in pence (cents), as a whole number, to avoid rounding errors.
- \`@property\` is a **decorator**: a line starting with \`@\` that adds extra behaviour to the method below it. A **property** lets callers **read** \`t.status\` as if it were a plain attribute, while really running the \`status\` method.
- \`-> str\` is a type hint for what the method gives back. **\`return\`** hands that value back.
- There's no matching way to **set** it, so \`t.status = "exited"\` now raises an error. **Read-only from outside.** ✅

Anyone using the class (a **caller**) can still **see** the status. They just can't **change** it directly. So how does the status ever change? Through buttons. Next bite. 👉`,words:["encapsulation","leading underscore","decorator","property","return","caller"],quiz:{q:'After this change, what happens if outside code writes `t.status = "exited"`?',options:["It works as before","It raises an error, because the property has no way to set it","It deletes the ticket"],answer:1,why:"status is now a read-only property. Reading works; assigning raises an error, so nobody can skip the rules by setting it directly."}},{emoji:"🎛️",title:"Encapsulation, part 2: the buttons",explain:{what:"pay and leave are intent-named methods that check the rules before changing the ticket's state, raising an exception if a rule would be broken.",how:"Each method checks the current status (and the amount) with if; on a problem it raises ValueError, which stops before anything changes; otherwise it updates the private state.",why:"All the rules live in one place and run every time, so no caller can break them by accident. Callers express intent instead of editing attributes."},body:`Now add the "buttons": methods whose names say what the caller **intends**.

\`\`\`python
class Ticket:
    def __init__(self, ticket_id: str, plate: str, entered_hour: int):
        self.ticket_id = ticket_id
        self.plate = plate
        self.entered_hour = entered_hour
        self._status = "parked"
        self._paid_cents = 0

    @property
    def status(self) -> str:
        return self._status

    def pay(self, amount_cents: int) -> None:
        if self._status != "parked":
            raise ValueError(f"cannot pay a ticket that is {self._status}")
        if amount_cents <= 0:
            raise ValueError("payment must be positive")
        self._paid_cents = amount_cents
        self._status = "paid"

    def leave(self) -> None:
        if self._status != "paid":
            raise ValueError("pay before leaving")
        self._status = "exited"
\`\`\`

(The top part is unchanged from the last bite; \`pay\` and \`leave\` are the new buttons.)

Line by line:
- \`def pay(self, amount_cents: int) -> None:\` the pay button. **\`None\`** is Python's "nothing", so \`-> None\` means it doesn't hand anything back.
- \`if self._status != "parked":\` **\`if\`** runs the indented line only when the condition is true. \`!=\` means "is not equal to". So: "if the ticket isn't parked..."
- \`raise ValueError(...)\`: **raise** an **exception**, Python's way of saying *"stop, something's wrong"*. It halts the method immediately, so **nothing changes**. \`ValueError\` is the kind of exception for a bad value. The \`f"..."\` is an **f-string**: text where \`{self._status}\` is filled in with the real value.
- \`if amount_cents <= 0:\` (\`<=\` means "less than or equal to"): refuse zero or negative payments.
- Only if both checks pass: record the money and move to \`"paid"\`.
- \`leave\` refuses unless paid, then moves to \`"exited"\`.

The invariant now lives in **one place**. No caller can break it by accident. That's encapsulation: **callers use intent-revealing methods** (\`pay\`, \`leave\`) instead of poking attributes, and **the class guards its own rules**. 🛡️`,words:["None","if","!=","raise","exception","ValueError","f-string"],quiz:{q:"A ticket is parked. Someone calls `t.pay(0)`. What happens?",options:["Status becomes paid with 0 pence","The ticket is deleted","A ValueError is raised and the state doesn't change"],answer:2,why:'The status check passes, but amount_cents <= 0 is true, so it raises "payment must be positive" before changing anything.'}},{emoji:"🧪",title:"Trying the buttons",explain:{what:"Using the Ticket class: a wrong-order call is refused and caught; the right order succeeds.",how:"try runs code that might raise an exception; except catches a ValueError and prints why it was refused, so the program continues. Then pay and leave succeed in order.",why:"It shows encapsulation working: every bad request is refused and the state stays correct, where the dictionary silently accepted everything."},body:'Let\'s press the buttons in the wrong order and the right order:\n\n```python\nt = Ticket("T-1", "AB12 CDE", 9)\ntry:\n    t.leave()\nexcept ValueError as e:\n    print("refused:", e)\nt.pay(300)\nt.leave()\nprint(t.status)\n```\n\nLine by line:\n- Build ticket T-1. It starts `"parked"`.\n- **`try:`** means "attempt the indented lines, and be ready for an exception". **`except ValueError as e:`** means "if a ValueError is raised, run these lines instead of crashing, and call the exception `e`".\n- `t.leave()` before paying: `leave` raises "pay before leaving". The `except` catches it and prints `refused: pay before leaving`. The program carries on. 😌\n- `t.pay(300)`: parked and 300 > 0, so the status becomes `"paid"`.\n- `t.leave()`: paid, so the status becomes `"exited"`.\n- `print(t.status)` shows `exited`.\n\nOutput:\n\n```text\nrefused: pay before leaving\nexited\n```\n\nCompare with the dictionary version:\n\n| Attempt | Dictionary | Ticket class |\n|---|---|---|\n| leave without paying | silently allowed 💸 | refused ✅ |\n| pay £0 | silently allowed | refused ✅ |\n| pay twice | silently allowed | refused ✅ |\n| overwrite the status | silently allowed | error ✅ |\n\nSame data, completely different safety. That\'s what the extra lines bought us.',words:["try","except"],quiz:{q:"What does `except ValueError as e:` do?",options:["Causes a ValueError","Catches a ValueError raised in the try block, so the program continues","Deletes the variable e"],answer:1,why:"except handles an exception raised inside try. Instead of crashing, the program runs the except block, here printing why the action was refused."}},{emoji:"💷",title:"Value objects and entities",explain:{what:"A value object is defined only by its value and never changes (a number plate); an entity has its own identity and a lifecycle (a ticket).",how:"Ask: are two with the same data the same thing? Does it change over time? Does it have rules? Yes-no-no means value object; no-yes-yes means entity.",why:"They need different tools: entities need guarded classes with methods; value objects just need to hold a value, compare by value and never change."},body:`Not every "thing" in a program is like a ticket. Compare two kinds.

A **value object** is defined **only by its value**, with no identity of its own. Two number plates reading "AB12 CDE" **are** the same plate, just as two £5 notes are interchangeable: you don't care **which** one you get. 💷 Value objects never change: a "changed" plate is simply a different plate.

An **entity** has its own **identity** (it's *this particular* one) and a **lifecycle** (it changes over time, through stages). Two tickets for the same car on different days are **different tickets**, even if every field happened to match. 🎫

| Question | Value object (plate) | Entity (ticket) |
|---|---|---|
| Two with identical data are...? | the same thing | still two different things |
| Does it change over time? | never | yes: parked → paid → exited |
| Rules to protect? | none really | yes, invariants |
| Examples | number plate, money amount, a map position | ticket, booking, bank account |

Why does this matter? Because the two kinds want **different tools**:
- entities need the full protection we just built: private state, intent-named methods;
- value objects need almost nothing: just hold a value, compare by value, and never change.

Writing a whole guarded class for a plate would be busywork. Python has a shortcut for exactly this case. 👉`,words:["value object","entity","identity","lifecycle"],quiz:{q:"Two `Money` objects both say £50.00. Are they interchangeable?",options:["Yes: money is a value object, defined by its value","No: each one has its own identity","Only if created at the same time"],answer:0,why:"Like two £5 notes, two £50.00 amounts are equal by value with no identity of their own. That makes money a value object."}},{emoji:"🧊",title:"Dataclasses: equal by value",explain:{what:"A dataclass is a Python shortcut that writes the constructor, a readable printout and value-based equality for you from a list of fields.",how:"Put @dataclass above a class listing its fields (text: str). Then == compares values, while is checks whether two names point to the very same object.",why:"Value objects only need to hold data and compare by value, so a dataclass gives you that in three lines instead of a hand-written class."},body:'A **dataclass** is a Python shortcut that writes the boring parts of a class for you: the constructor, a readable printout, and an equality check.\n\n```python\nfrom dataclasses import dataclass, FrozenInstanceError\n\n@dataclass(frozen=True)\nclass LicencePlate:\n    text: str\n\na = LicencePlate("AB12 CDE")\nb = LicencePlate("AB12 CDE")\nprint(a)             # LicencePlate(text=\'AB12 CDE\')\nprint(a == b)        # True: same value\nprint(a is b)        # False: two separate objects\n```\n\nLine by line:\n- `from dataclasses import dataclass, FrozenInstanceError` brings in two tools from Python\'s built-in `dataclasses` toolbox. (**`import`** means "bring in ready-made code".)\n- `@dataclass(frozen=True)` is a decorator. It reads the list of fields below (`text: str`) and **writes** `__init__`, a printout and `==` for you. (`frozen=True` comes next bite.)\n- `a` and `b` are two separate objects with the same text.\n- `print(a)` shows a readable `LicencePlate(text=\'AB12 CDE\')`, generated for free.\n- `a == b` is **True**: `==` asks "do they have the **same value**?" They do. ✅\n- `a is b` is **False**: **`is`** asks "are these the **very same object** in memory?" They\'re two separate objects that happen to be equal.\n\n| Question | Operator | a and b |\n|---|---|---|\n| same value? | `==` | True |\n| same object? | `is` | False |\n\nLike two identical £5 notes: equal in value (`==`), but two different pieces of paper (`is` is False). That\'s exactly how a value object should behave. 💷💷',words:["dataclass","import","is"],quiz:{q:'`a = LicencePlate("X1")` and `b = LicencePlate("X1")`. What are `a == b` and `a is b`?',options:["True and True","False and False","True and False"],answer:2,why:`== compares values (both "X1", so True). is asks if they're the same object; they were built separately, so False.`}},{emoji:"❄️",title:"Frozen and hashable, and the decision rule",explain:{what:"Frozen means the object can't be changed after creation (immutable). That also makes it hashable, so it can be a dictionary key.",how:"A dictionary turns each key into a hash number to file and find it. Only unchangeable things are safe keys, so frozen dataclasses qualify and plain ones don't.",why:"Decision rule: frozen dataclass for plain values with no rules (plates, money); a regular class with private state and methods when there's identity, a lifecycle and rules to protect."},body:`\`frozen=True\` makes the object **unchangeable** after creation. Something that can't be changed is **immutable**; something that can is **mutable**.

\`\`\`python
arrivals = {a: 9}    # usable as a dictionary key
print(arrivals[b])   # 9: b finds a's entry because they are equal
try:
    a.text = "ZZ99 ZZZ"
except FrozenInstanceError as e:
    print("FrozenInstanceError:", e)
\`\`\`

- Trying to change \`a.text\` raises \`FrozenInstanceError: cannot assign to field 'text'\`. Frozen solid. ❄️
- And a bonus: frozen makes the plate **hashable**, so it can be a **dictionary key**.

What's hashable? To find keys quickly, a dictionary turns each key into a fixed number called a **hash**, like a filing-cabinet drawer number. 🗄️ It files the entry in that drawer, and later looks in the same drawer. Only things that **never change** are safe: if a key changed after filing, its number would change, and the dictionary would look in the wrong drawer. So Python only lets **hashable** (unchangeable) things be keys. A plain, non-frozen dataclass is **not** hashable for exactly this reason.

\`arrivals[b]\` finds the entry stored under \`a\`, because \`a\` and \`b\` are equal and so get the same hash. ✅

**The decision rule:**

| The thing is... | Use | Example |
|---|---|---|
| a plain record or value, no rules, never changes | **frozen dataclass** | licence plate, money, coordinates |
| has identity, a lifecycle, and rules that must always hold | **regular class** with private state and methods | ticket, booking |

So: plate = frozen dataclass; ticket = regular class. And now the ticket can hold a \`LicencePlate\` instead of a raw string, so plates are compared the same way everywhere. 🎯`,words:["immutable","mutable","hashable","hash"],quiz:{q:"Why can't a mutable object safely be a dictionary key?",options:["If it changed after being filed, its hash would change and the dictionary would look in the wrong place","It takes too much memory","Dictionaries only accept strings"],answer:0,why:"The dictionary files each key by its hash. A key that changes would get a new hash, so it could never be found again. Only unchangeable (hashable) things are allowed."}},{emoji:"🔌",title:"Interfaces: anything that fits will do",explain:{what:"An interface is a promise of which methods something has, without saying how they work: anything that can do these operations will do.",how:'Checkout asks only for "something with charge(amount)"; card, voucher or phone payments each provide their own charge method and can be swapped in.',why:"New payment types can be added without changing checkout, checkout stays simple, and fakes can stand in during tests."},body:`The car park accepts several ways to pay: card, voucher, and later perhaps phone payments. The checkout code shouldn't care **which**. It only needs *"something that can charge an amount"*.

That promise is an **interface**: a promise of **which methods** something has, without saying **how** they work. Like a wall socket 🔌: it doesn't care whether you plug in a kettle or a lamp, as long as the plug is the right shape.

\`\`\`text
checkout  ---needs--->  "something with charge(amount)"   <- the interface
                              ^          ^          ^
                              |          |          |
                         CardPayment  VoucherPay  PhonePay   <- anything that fits
\`\`\`

Why is this so useful?
- **Add new payment types without touching checkout.** Next year's phone payment just has to provide \`charge\`. Checkout's code doesn't change at all. 🎉
- **Checkout stays simple.** No \`if card... elif voucher... elif phone...\` chains that grow forever.
- **Easy to test.** A fake payment with a \`charge\` method can stand in during tests.

The key sentence to remember: an interface means **"anything that can do these operations will do."**

Python has **two** ways to write an interface down:
1. an **abstract base class** (ABC), which Python enforces when you build an object;
2. a **Protocol**, which checks only the shape and is checked by a separate tool.

They suit different situations. Let's meet both. 👉`,words:["interface"],quiz:{q:'A new "pay by phone" option arrives. With checkout written against a payment interface, what changes in checkout?',options:["Nothing: the new option just provides a charge method","A new if-branch for phones","Checkout must be rewritten"],answer:0,why:"Checkout only relies on the interface. Any new class with a matching charge method plugs straight in."}},{emoji:"🏛️",title:"Interface 1: the abstract base class",explain:{what:"An abstract base class (ABC) is a parent class that lists methods every subclass must provide; Python refuses to build an object that's missing one.",how:"Inherit from ABC and mark required methods with @abstractmethod. Subclasses inherit from it; building one without every required method raises a TypeError at creation time.",why:"Mistakes are caught early, when the object is created, rather than in the middle of real work. It suits code where you own all the implementations, but it requires inheritance."},body:`First, a word: **inheritance** means defining a new class as a **special kind** of an existing one, so it gets the parent's attributes and methods. The new one is the **subclass** (child); the existing one is the **superclass** (parent). Written \`class Child(Parent):\`.

An **abstract base class (ABC)** is a parent class that can't be used on its own. It exists to **list the methods every subclass must provide**.

\`\`\`python
from abc import ABC, abstractmethod

class PaymentMethod(ABC):
    @abstractmethod
    def charge(self, amount_cents: int) -> str: ...

class CardPayment(PaymentMethod):
    def charge(self, amount_cents: int) -> str:
        return f"card charged {amount_cents}"

class VoucherPayment(PaymentMethod):
    def redeem(self, amount_cents: int) -> str:    # wrong name: forgot charge
        return "voucher used"

print(CardPayment().charge(500))
for cls in (PaymentMethod, VoucherPayment):
    try:
        cls()
    except TypeError as e:
        print("TypeError:", e)
\`\`\`

- \`class PaymentMethod(ABC)\` marks it abstract. **\`@abstractmethod\`** on \`charge\` says "every subclass **must** provide this". The \`...\` body means "no code here".
- \`CardPayment(PaymentMethod)\` inherits and provides \`charge\`, so it can be built and used: prints \`card charged 500\`.
- \`VoucherPayment\` forgot \`charge\` (it wrote \`redeem\` instead). 🙈
- The **for loop** attempts to build each of the two classes in turn. Python **refuses** both, raising a **TypeError** (the exception for "wrong kind of thing"):

\`\`\`text
TypeError: Can't instantiate abstract class PaymentMethod without an implementation for abstract method 'charge'
TypeError: Can't instantiate abstract class VoucherPayment without an implementation for abstract method 'charge'
\`\`\`

(Older Python versions word it slightly differently.) **Instantiate** just means "build an object from".

The mistake is caught **early**, the moment the object is created, not later in the middle of a customer's payment. ✅ Note that it needs **inheritance**: a class only counts as a \`PaymentMethod\` if it says \`(PaymentMethod)\` in its definition.`,words:["inheritance","subclass","superclass","abstract base class","abstractmethod","for loop","TypeError","instantiate"],quiz:{q:"`VoucherPayment` inherits from `PaymentMethod` but has no `charge` method. When is the mistake caught?",options:["When a customer attempts to pay with it","Never","As soon as you try to create a VoucherPayment object"],answer:2,why:"An ABC checks for every abstract method when an object is built, so VoucherPayment() raises a TypeError straight away."}},{emoji:"🦆",title:"Interface 2: the Protocol",explain:{what:"A Protocol describes the methods an object must have and accepts anything with that shape, with no inheritance needed (structural or duck typing).",how:"Define a Protocol class listing the method; any class with a matching method fits. A type checker like mypy reports mismatches before the program runs; Python itself doesn't check.",why:"It lets you accept objects from libraries you can't edit, as long as they have the right methods, while mypy still catches mistakes early."},body:`Sometimes the object you want to accept comes from a **library** (ready-made code written by someone else) that **you can't edit**. You can't make its class inherit from your ABC. 😕

Python's second way to write an interface, **\`typing.Protocol\`**, checks only the **shape**: does the object have a \`charge\` method that looks right? This is called **structural typing**: the formal version of **duck typing** (*"if it walks like a duck and quacks like a duck, treat it as a duck"* 🦆).

\`\`\`python
from typing import Protocol

class Chargeable(Protocol):
    def charge(self, amount_cents: int) -> str: ...

class GiftCard:                      # imagine this came from a library you cannot edit
    def charge(self, amount_cents: int) -> str:
        return f"gift card charged {amount_cents}"

class Coupon:
    def redeem(self) -> str:
        return "coupon used"

def checkout(total_cents: int, payer: Chargeable) -> str:
    return payer.charge(total_cents)

print(checkout(500, GiftCard()))
\`\`\`

- \`Chargeable(Protocol)\` describes the required shape: a \`charge\` method.
- \`GiftCard\` **never mentions** \`Chargeable\`, yet it fits, because it has a matching \`charge\`. No inheritance needed! ✅ This prints \`gift card charged 500\`.
- \`checkout(..., payer: Chargeable)\` says "I accept anything Chargeable".

**Who checks it?** Not Python itself. A **type checker** does: a tool such as **mypy** that reads your code **without running it** and reports type mistakes. Add a call \`checkout(500, Coupon())\` and mypy reports, before the program ever runs:

\`\`\`text
proto.py:18: error: Argument 2 to "checkout" has incompatible type "Coupon"; expected "Chargeable"  [arg-type]
\`\`\`

Without mypy, Python only fails when that line actually runs: \`AttributeError: 'Coupon' object has no attribute 'charge'\` (an **AttributeError** is the exception for "this object doesn't have that").`,words:["library","Protocol","structural typing","duck typing","type checker","mypy","AttributeError"],quiz:{q:"`GiftCard` has a `charge` method but never mentions `Chargeable`. Does it satisfy the Protocol?",options:["No, it must inherit from Chargeable","Only if it's frozen","Yes, because a Protocol checks only the shape"],answer:2,why:"Protocols use structural typing: anything with the right methods qualifies, no inheritance required."}},{emoji:"⚖️",title:"ABC or Protocol?",explain:{what:"Choosing between an ABC and a Protocol for an interface.",how:"ABC: implementations inherit, and Python checks at creation time. Protocol: any class with the right shape fits, and mypy checks before running. If you can't edit the implementing classes, use a Protocol.",why:'Both mean "anything that can do these operations will do", but ABCs give early errors for code you own while Protocols accept third-party objects without inheritance.'},body:`Both express the same idea: **anything that can do these operations will do**. They differ in **who checks**, **when**, and whether **inheritance** is required.

| | ABC (\`abc.ABC\` + \`@abstractmethod\`) | Protocol (\`typing.Protocol\`) |
|---|---|---|
| how a class qualifies | must **inherit** from it | just needs the right **shape** |
| who checks | Python itself | a type checker (mypy) |
| when | when an object is **created** | before the program runs (if you run mypy) |
| works with library classes you can't edit? | no | **yes** |
| best when | you **own all** the implementations and want early errors | you want flexibility, including third-party or duck-typed objects |

**One-line examples of each situation:**
- **ABC:** *"Our own \`CardPayment\`, \`VoucherPayment\` and \`PhonePayment\` all inherit from \`PaymentMethod\`, so forgetting \`charge\` fails the moment one is created."* 🏛️
- **Protocol:** *"Our checkout must accept a payment object from a library we can't modify, so we describe \`charge(amount_cents) -> str\` as a Protocol, and mypy confirms it fits."* 🦆

Step by step, how to choose:
1. Do you control every class that will implement this? If **no** → **Protocol**.
2. If yes: do you want Python itself to refuse incomplete classes at creation time? If yes → **ABC**.
3. Using mypy anyway and want maximum flexibility? → **Protocol** works too.

**A common trap:** expecting a Protocol to be checked when the program runs. It isn't; Python ignores it. Run the type checker. ⚠️`,quiz:{q:"Your code must accept a payment object from a library you can't modify. Which do you use?",options:["ABC, because it gives earlier errors","Protocol, because the library class can't be made to inherit from your ABC","Neither, use a dictionary"],answer:1,why:"An ABC only accepts classes that inherit from it, and you can't edit the library. A Protocol accepts anything with the right methods, checked by mypy."}},{emoji:"🧬",title:"Inheritance and the is-a test",explain:{what:`The is-a test checks whether inheritance makes sense: say "a child is a parent" out loud and see if it's true.`,how:'ElectricCar(Car) passes ("an electric car is a car"). Car(Engine) fails ("a car is an engine" is false); isinstance(car, Engine) would wrongly return True.',why:"Inheritance is only right when the subclass truly is a kind of the superclass and can be used anywhere it's expected. Otherwise code accepts nonsense and parts can't be swapped."},body:`Inheritance says **"is a kind of"**. \`class ElectricCar(Car)\` claims an electric car is a car, and can be used **anywhere** a car is expected.

The **is-a test**: say it out loud. *"An electric car is a car."* True. ✅ Inheritance can be right here, as long as the child keeps all the parent's promises.

Now a junior proposes \`class Car(Engine)\`. Say it: *"A car is an engine."* **False.** ❌ A car **has** an engine. The code would still run, but look what it claims:

\`\`\`python
class Engine:
    def __init__(self, horsepower: int):
        self.horsepower = horsepower

    def start(self) -> str:
        return "engine running"

class BadCar(Engine):                    # claims: a car IS an engine
    pass

car = BadCar(150)
print(isinstance(car, Engine))           # True: Python now thinks a car is an engine
\`\`\`

- \`Engine\` has a horsepower attribute and a \`start\` method.
- \`BadCar(Engine)\` inherits everything; **\`pass\`** means "nothing extra to add".
- **\`isinstance(car, Engine)\`** asks "is this object an Engine, or a kind of Engine?" It prints **True**. 😬

Why is that bad?
- Any code expecting an engine, say \`install_in_boat(engine)\`, would happily accept a **whole car**. 🚗🚤
- You can't give a car a different engine without writing a new class.
- The car inherits engine-only methods that make no sense for a car.

| Claim | Is-a test | Verdict |
|---|---|---|
| \`ElectricCar(Car)\` | "an electric car is a car" ✅ | inheritance can fit |
| \`Car(Engine)\` | "a car is an engine" ❌ | wrong: a car **has** an engine |

So what's the right way to say "has"? 👉`,words:["is-a test","pass","isinstance"],quiz:{q:"Which inheritance fails the is-a test?",options:["`class Car(Engine)`","`class ElectricCar(Car)`","`class CardPayment(PaymentMethod)`"],answer:0,why:'"A car is an engine" is false; a car has an engine. The other two are true is-a relationships.'}},{emoji:"🧱",title:"Composition and delegation",explain:{what:"Composition means an object holds other objects as attributes (has-a); delegation means it passes jobs on to them.",how:"Car stores the engine it's given in self.engine, and Car.start simply calls self.engine.start(). Any object with a start method can be the engine.",why:"Parts become swappable by passing a different object, without new subclasses, and the code only claims what's true: a car has an engine."},body:`**Composition** means building an object out of other objects that it holds as attributes: *"a car **has** an engine"*. And **delegation** means passing a job on to an object you hold. 🧱

\`\`\`python
class Car:
    def __init__(self, engine):
        self.engine = engine             # has-a: the car holds an engine

    def start(self) -> str:
        return self.engine.start()       # delegation: pass the job on

class ElectricMotor:
    def start(self) -> str:
        return "motor humming"

print(Car(Engine(150)).start())          # engine running
print(Car(ElectricMotor()).start())      # motor humming
\`\`\`

Line by line:
- \`Car.__init__\` stores **whatever engine it's given** in \`self.engine\`. That's the has-a relationship.
- \`Car.start\` doesn't know how to start anything itself. It **asks its engine**: \`self.engine.start()\`. That's delegation. Like a manager passing a task to the right specialist. 👔➡️🔧
- \`ElectricMotor\` is a completely different class that also has a \`start\` method.
- \`Car(Engine(150)).start()\` builds an engine, puts it in a car, starts the car: \`engine running\`.
- \`Car(ElectricMotor()).start()\` builds the **same** \`Car\` class with a motor instead: \`motor humming\`.

Look what happened: **swapping the engine is just passing a different object in**. We didn't need an \`ElectricCar\` subclass at all! 🎉

| | Inheritance \`Car(Engine)\` | Composition \`Car(engine)\` |
|---|---|---|
| relationship claimed | car **is** an engine ❌ | car **has** an engine ✅ |
| swap the engine | new class needed | pass a different object |
| car accepted where an engine is expected | yes (wrong!) | no |

**Rule of thumb:** reach for composition first. Use inheritance only for a true is-a where the child can stand in for the parent, or to implement an interface (as \`CardPayment(PaymentMethod)\` did).`,words:["composition","delegation","has-a"],quiz:{q:"How does composition let a car switch from a petrol engine to an electric motor?",options:["By writing a new ElectricCar subclass","By passing a different engine object into Car","By editing the Engine class"],answer:1,why:"The car holds whatever engine it's given and delegates to it. Pass an ElectricMotor in and the same Car class works."}},{emoji:"🧸",title:"Composition makes testing easy",explain:{what:"A fake is a simple stand-in part used in a test; composition lets you hand one to an object in place of the real part.",how:"Give the Car a FakeEngine that records whether start was called, call car.start(), then assert the fake was started.",why:"Real parts (payments, engines, outside services) are slow or risky in tests. Composition provides a slot to swap in a fake; inheritance bakes the real part in."},body:`A **test** is a small program that checks other code does what it should. Composition makes tests wonderfully easy, because you can hand an object a **fake**: a simple stand-in part that records what happened. 🧸

\`\`\`python
class FakeEngine:
    def __init__(self):
        self.started = False

    def start(self) -> str:
        self.started = True
        return "fake start"

fake = FakeEngine()
car = Car(fake)
car.start()
assert fake.started
print("car delegated to its engine")
\`\`\`

Line by line:
- \`FakeEngine\` has a \`started\` attribute, initially False, and a \`start\` method that sets it to True. No real engine, no noise, no fuel. ⛽❌
- Build the fake and give it to a real \`Car\`.
- \`car.start()\`: the car delegates to its engine, which is our fake, so \`fake.started\` becomes True.
- **\`assert fake.started\`**: \`assert\` means "this must be true, or stop with an error". If the car had **not** delegated, the test would fail right here.
- Otherwise it prints \`car delegated to its engine\`. ✅

Why does this matter so much? Real parts are often slow, expensive or risky to use in tests: a real payment service would charge real money! 💳 With composition, a test can swap in a fake payment that just records "charge 500 was called".

With inheritance (\`BadCar(Engine)\`), the engine is **baked in**. There's no slot to put a fake into. You'd have to test with the real thing.

So composition gives you two wins at once: honest design (**has-a**) and easy testing (**swappable parts**). 🏆`,words:["test","fake","assert"],quiz:{q:"Why is `Car(Engine)` (inheritance) harder to test than `Car(engine)` (composition)?",options:["Inheritance is slower","Tests can't use classes","The engine is baked into the class, so there's no slot to swap in a fake"],answer:2,why:"With composition the engine is passed in, so a test can pass a fake. With inheritance the engine is part of the class itself."}},{emoji:"🗺️",title:"Worked example: the whole design, and one ticket's life",explain:{what:"The complete small design (Ticket, LicencePlate, payment interface, Car with an engine) and a step-by-step trace of one ticket's life.",how:"Follow each call to pay and leave, checking the rules and recording the state after each step; bad requests raise an exception and leave the state unchanged.",why:"It shows every tool doing its job together, and proves the invariants hold: three bad requests refused, state never corrupted."},body:'Here\'s everything we built, as a map of who holds or uses whom:\n\n```text\nTicket (regular class: identity, lifecycle, rules)\n ├── holds one ──> LicencePlate   (frozen dataclass: value object, hashable)\n └── state: _status  parked -> paid -> exited, changed only by pay() and leave()\n\ncheckout(total, payer)\n └── uses one ──> PaymentMethod / Chargeable   (interface)\n                    ▲ implemented by CardPayment, GiftCard, ...\n\nCar\n └── holds one ──> engine   (composition; Engine, ElectricMotor or FakeEngine)\n```\n\nAnd a trace of one ticket through its life, showing the state after each call:\n\n| Step | Call | Check performed | `_status` after | `_paid_cents` after |\n|---|---|---|---|---|\n| 1 | `Ticket("T-1", LicencePlate("AB12 CDE"), 9)` | none; `__init__` sets defaults | `"parked"` | 0 |\n| 2 | `t.leave()` | is status `"paid"`? No, so raise "pay before leaving" | `"parked"` (unchanged) | 0 |\n| 3 | `t.pay(0)` | status is `"parked"`, fine; is amount > 0? No, so raise | `"parked"` (unchanged) | 0 |\n| 4 | `t.pay(300)` | status `"parked"` and 300 > 0, both fine | `"paid"` | 300 |\n| 5 | `t.pay(300)` again | status is `"paid"`, not `"parked"`, so raise "cannot pay a ticket that is paid" | `"paid"` (unchanged) | 300 |\n| 6 | `t.leave()` | status is `"paid"`, fine | `"exited"` | 300 |\n\nNotice rows 2, 3 and 5: **each bad request was refused and the state did not change**. With the dictionary from the start of the lesson, all three would have silently corrupted the data. 🛡️\n\nEach tool did one job:\n- **regular class + encapsulation** guarded the ticket\'s rules;\n- **frozen dataclass** made the plate a safe, comparable value;\n- **interfaces** let checkout accept any payment type;\n- **composition** made the car\'s engine swappable and testable.',quiz:{q:"In the trace, why did step 5 (`t.pay(300)` again) fail?",options:['The status was already "paid", not "parked"',"The amount was too small","The plate was wrong"],answer:0,why:'pay only works on a parked ticket. After step 4 the status was paid, so paying again raised "cannot pay a ticket that is paid".'}},{emoji:"🧰",title:"Other tools worth knowing",explain:{what:"Extra class tools: @classmethod for alternative constructors, @staticmethod for helpers, __str__ and __repr__ for printouts, __eq__ and __hash__ for equality, and Enum for fixed named values.",how:"Decorate methods with @classmethod or @staticmethod; define __str__ or __repr__ to control printing; list allowed values in an Enum class and refer to them by name.",why:"They make classes clearer and safer; an Enum in particular turns silent string typos into immediate errors."},body:'A few more Python class tools that come up in interviews. You don\'t need them all today, but you should recognise them. 🧰\n\n| Tool | What it does | Example |\n|---|---|---|\n| **`@classmethod`** | an alternative way to build an object, often cleaning input first | `LicencePlate.from_messy("ab12cde")` → `LicencePlate("AB12 CDE")` |\n| **`@staticmethod`** | a helper function that lives in the class but needs neither the object nor the class | `Ticket.hours_between(9, 13)` → 4 |\n| `__str__` | the friendly printout for users | `"Ticket T-1 (paid)"` |\n| **`__repr__`** | the detailed printout for developers | `"Ticket(id=\'T-1\', status=\'paid\')"` |\n| `__eq__` and `__hash__` | how `==` and the hash number work for your class | if you write `__eq__` yourself, write `__hash__` too (dataclasses do this for you) |\n| **`Enum`** | a fixed set of named values | `Status.PARKED`, `Status.PAID`, `Status.EXITED` |\n\nWhy is **Enum** worth a special mention? Our ticket used strings like `"parked"`. A typo such as `"parkd"` wouldn\'t raise any error; it would just quietly never match. 😶 With an Enum, `Status.PARKD` fails immediately, because that name doesn\'t exist. Small change, real safety. ✅\n\n```python\nfrom enum import Enum\n\nclass Status(Enum):\n    PARKED = "parked"\n    PAID = "paid"\n    EXITED = "exited"\n\nprint(Status.PAID)        # Status.PAID\n```\n\nLine by line: `class Status(Enum)` creates a fixed set of named values; each line inside names one value. `Status.PAID` refers to one of them, and `print` shows `Status.PAID`. A misspelt name would raise an AttributeError straight away.',words:["@classmethod","@staticmethod","__repr__","Enum"],quiz:{q:'Why might `Status.PARKED` (an Enum) be safer than the string `"parked"`?',options:["Enums use less memory","Strings can't be compared","A misspelt Enum name fails immediately, while a misspelt string silently never matches"],answer:2,why:`"parkd" is a perfectly valid string, so the typo goes unnoticed. Status.PARKD doesn't exist, so Python raises an error at once.`}},{emoji:"🪤",title:"Traps beginners fall into",body:"1. **Classes that are just bags of public attributes.** If every attribute can be set from outside, the class protects nothing: it's the dictionary with extra typing. Fix: keep state private (leading underscore, read-only properties) and expose intent-named methods.\n2. **Getters and setters for everything.** A `set_status()` that accepts any value is the dictionary again. Fix: name methods after **actions** (`pay`, `leave`), not fields, and check the rules inside them.\n3. **Using a mutable object as a dictionary key.** It could change and get lost. That's why a plain (non-frozen) dataclass isn't hashable. Fix: freeze value objects.\n4. **Inheriting just to reuse code.** `Car(Engine)` reuses the engine's code but claims something false, and drags in engine-only methods. Fix: ask the is-a question out loud; prefer composition.\n5. **Expecting Protocols to be checked when the program runs.** They're checked by mypy, not Python. Fix: run the type checker.\n6. **Making everything abstract.** An interface with one implementation and no likely second one is extra code for nothing. Fix: add interfaces where variation is real (payment methods, pricing rules).",quiz:{q:"A class has `set_status(value)` that accepts any string. What's the problem?",options:["Nothing, it's encapsulated","It lets callers set any status, skipping the rules, just like the dictionary","Strings can't be statuses"],answer:1,why:"A setter that accepts anything gives no protection. Intent-named methods like pay() and leave() check the rules before changing state."}},{emoji:"🎤",title:"How this shows up in interviews",body:`In a **low-level design** question ("design a parking lot", "design a library system"), list the **nouns**, then sort each one out loud:

> *"The licence plate is a value object, so a frozen dataclass, which also lets me use it as a dictionary key. The ticket has an identity and a lifecycle with rules, so it's a regular class with private state and methods like \`pay\` and \`leave\`. Payment is a role several things can play, so it's an interface."*

Then explain **why**: *"I'm making payment an interface so I can add a new payment type without changing the checkout code."*

**Write a little real Python** rather than only drawing boxes. It shows you can build what you describe. ✍️

**Follow-ups to expect:**

| They ask | You answer |
|---|---|
| "ABC or Protocol?" | ABC when you own the implementations and want errors at creation time; it needs inheritance. Protocol for structural typing, including third-party classes, checked by mypy. |
| "Why not inherit?" | apply the is-a test; prefer has-a with delegation, which also lets you swap in a fake in tests |
| "What is encapsulation?" | state is private; callers express intent through methods that enforce the invariants |
| "Dataclass or class?" | dataclass for plain records with no rules; a class when a rule must always hold |
| "\`Car(Engine)\`?" | fails the is-a test; a car has an engine, so hold it and delegate |`,quiz:{q:'Asked "what is encapsulation?", which answer is strongest?',options:['"Keeping state private so callers can only change it through intent-named methods that enforce the invariants."','"Putting code in classes."','"Using underscores."'],answer:0,why:"It names the private state, the intent-revealing methods and the invariants they protect: the whole idea, not just the syntax."}},{emoji:"🏁",title:"Recap: your OOP toolkit",body:`Look at everything you can now explain:

- 📐 A **class** is a blueprint bundling **attributes** (data) and **methods** (actions); an **object** is one **instance** built from it.
- 🏗️ **\`__init__\`** is the constructor; **\`self\`** is the particular object a method is working on.
- 🔒 **Encapsulation:** private state (leading underscore, read-only **properties**) and **intent-named methods** (\`pay\`, \`leave\`) that enforce the **invariants**.
- 💷 **Value objects** with no identity or rules (a licence plate) are **frozen dataclasses**: immutable and **hashable**, so they can be dictionary keys.
- 🎫 **Entities** with identity, a lifecycle and rules (a ticket) are **regular classes**.
- 🔌 An **interface** means "anything that can do these operations will do". **ABC** enforces it at creation time and **needs inheritance**; **Protocol** checks shape only, **no inheritance**, and needs a type checker like mypy.
- 🧬 **Inheritance** only for a true **is-a**, where the child can stand in for the parent. \`Car(Engine)\` fails.
- 🧱 **Composition** (has-a plus **delegation**) is the default: it makes parts swappable, including **fakes** in tests.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! A plate and a ticket: which is a frozen dataclass?",options:["The ticket","Both","The plate"],answer:2,why:"The plate is a value object with no identity or rules, so a frozen dataclass. The ticket has identity, a lifecycle and invariants, so a regular class."}}],glossary:[{term:"object-oriented programming",meaning:"A way of organising a program around things (objects) that keep their own data and only allow sensible changes to it."},{term:"OOP",meaning:"Short for object-oriented programming."},{term:"code",meaning:"Instructions for a computer, written in a programming language."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow."},{term:"Python",meaning:"The programming language used here. It reads almost like English."},{term:"variable",meaning:'A named box in a program that holds a value, like plate = "AB12 CDE".'},{term:"string",meaning:'A piece of text in a program, written in quotes, like "parked".'},{term:"True",meaning:"Python's yes value. Its opposite, the no value, is False."},{term:"dictionary",meaning:'A Python lookup table of key-value pairs, written with curly brackets, like {"plate": "AB12 CDE"}.'},{term:"key",meaning:"The label used to store and look up a value in a dictionary."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with # and is ignored."},{term:"==",meaning:`Python's "are these equal in value?" question, answering True or False.`},{term:"class",meaning:"A blueprint for a kind of thing, describing its data and the actions it allows."},{term:"object",meaning:"One actual thing built from a class, with its own data."},{term:"instance",meaning:"Another word for an object: ticket T-1 is an instance of the Ticket class."},{term:"attribute",meaning:"A piece of data stored on an object, read with a dot, like ticket.plate."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and can hand back a result."},{term:"def",meaning:"The Python word that starts creating a function or method."},{term:"method",meaning:"A function written inside a class; an action that belongs to an object, like ticket.pay(300)."},{term:"__init__",meaning:"The special method Python runs automatically when a new object is built, to set up its starting data."},{term:"constructor",meaning:"The method that sets up a new object. In Python, __init__."},{term:"parameter",meaning:"A named input a function or method expects, listed in its brackets."},{term:"self",meaning:"The first parameter of every method: the particular object the method is working on."},{term:"type hint",meaning:"A note in code saying what kind of value is expected, like : str. Python doesn't enforce it."},{term:"state",meaning:"The current values of an object's attributes."},{term:"invariant",meaning:`A rule about an object's state that must always be true, like "no exit before payment".`},{term:"encapsulation",meaning:"Keeping an object's state private and allowing changes only through methods that enforce its rules."},{term:"leading underscore",meaning:`A _ at the start of a name, like _status, meaning "internal: don't touch from outside".`},{term:"decorator",meaning:"A line starting with @ placed above a function or class to add extra behaviour to it."},{term:"property",meaning:"A method that can be read like a plain attribute, such as t.status. Without a setter, it's read-only."},{term:"return",meaning:"Inside a function, hands a value back to whoever used it and stops the function."},{term:"caller",meaning:"The code that uses a class or calls a function."},{term:"None",meaning:`Python's value meaning "nothing".`},{term:"if",meaning:'The Python word for "only do the indented lines when this is true".'},{term:"!=",meaning:`Python's "is not equal to".`},{term:"raise",meaning:"Trigger an exception on purpose, stopping the current method because something is wrong."},{term:"exception",meaning:"Python's signal that something went wrong. It stops the program unless it's caught."},{term:"ValueError",meaning:"The kind of exception used for a bad value, like a payment of zero."},{term:"f-string",meaning:'Text written f"..." in which anything in curly brackets is filled in with a real value.'},{term:"try",meaning:"The Python word that starts a block of code which might raise an exception."},{term:"except",meaning:"The Python word that catches an exception raised in a try block, so the program can carry on."},{term:"value object",meaning:"A thing defined only by its value, with no identity of its own, like a number plate or an amount of money."},{term:"entity",meaning:"A thing with its own identity and a lifecycle, like a ticket or a booking."},{term:"identity",meaning:"Being one particular thing, distinct from others even if their data matches."},{term:"lifecycle",meaning:"The stages something moves through over time, like parked, paid, exited."},{term:"dataclass",meaning:"A Python shortcut (@dataclass) that writes a class's constructor, printout and equality check for you."},{term:"import",meaning:"The Python word that brings in ready-made code, like from dataclasses import dataclass."},{term:"is",meaning:`Python's "are these the very same object?" question, different from == which compares values.`},{term:"immutable",meaning:"Can't be changed after it's created."},{term:"mutable",meaning:"Can be changed after it's created."},{term:"hashable",meaning:"Safe to use as a dictionary key: Python can give it a fixed hash number because it never changes."},{term:"hash",meaning:"A fixed number worked out from a value, used like a drawer number to file and find dictionary keys quickly."},{term:"interface",meaning:"A promise of which methods something has, without saying how they work: anything that can do these operations will do."},{term:"inheritance",meaning:"Defining a new class as a special kind of an existing one, so it gets the parent's attributes and methods."},{term:"subclass",meaning:"The new, more specific class in inheritance; the child."},{term:"superclass",meaning:"The existing, more general class in inheritance; the parent."},{term:"abstract base class",meaning:"A parent class (ABC) that can't be used on its own and lists methods every subclass must provide."},{term:"abstractmethod",meaning:"A decorator marking a method that every subclass of an abstract base class must provide."},{term:"for loop",meaning:"Code that repeats the indented lines once for each item in a group."},{term:"TypeError",meaning:"The kind of exception for using the wrong kind of thing, such as building an incomplete abstract class."},{term:"instantiate",meaning:"Build an object from a class."},{term:"library",meaning:"Ready-made code written by someone else that your program can use."},{term:"Protocol",meaning:"A Python way to describe the methods an object must have, checked by shape rather than by inheritance."},{term:"structural typing",meaning:"Deciding whether something fits by its shape (its methods), not by which class it inherits from."},{term:"duck typing",meaning:'"If it walks like a duck and quacks like a duck, treat it as a duck": judging objects by what they can do.'},{term:"type checker",meaning:"A tool that reads code without running it and reports mistakes like passing the wrong kind of object."},{term:"mypy",meaning:"A popular type checker for Python."},{term:"AttributeError",meaning:"The kind of exception raised when an object doesn't have the attribute or method you asked for."},{term:"is-a test",meaning:'Saying "a child is a parent" out loud to check whether inheritance makes sense.'},{term:"pass",meaning:'The Python word meaning "nothing to do here".'},{term:"isinstance",meaning:'A Python tool asking "is this object of this class, or a kind of it?"'},{term:"composition",meaning:"Building an object out of other objects that it holds as attributes: a car has an engine."},{term:"delegation",meaning:"Passing a job on to an object you hold, like car.start() calling self.engine.start()."},{term:"has-a",meaning:"The relationship where one object holds another as a part, expressed with composition."},{term:"test",meaning:"A small program that checks other code does what it should."},{term:"fake",meaning:"A simple stand-in part used in tests, often recording what happened to it."},{term:"assert",meaning:'The Python word meaning "this must be true, or stop with an error". Used in tests.'},{term:"@classmethod",meaning:'A decorator for a method that builds objects in another way, like LicencePlate.from_messy("ab12cde").'},{term:"@staticmethod",meaning:"A decorator for a helper function that lives in a class but needs neither the object nor the class."},{term:"__repr__",meaning:"A special method that controls the detailed printout of an object, for developers."},{term:"Enum",meaning:"A Python class holding a fixed set of named values, like Status.PARKED."}]};export{e as default};
