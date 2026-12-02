const e={id:"oop-parking-lot",unitId:"oop-low-level-design",order:3,title:"Worked example: design a parking lot",summary:'"Design a parking lot" is the classic low-level design interview question: turn a vague real-world description into a handful of Python classes that work together. The method is always the same: clarify the requirements, list the nouns, give each job to the class that owns the data, put an interface where change is likely, write the core code, then walk a scenario and name the edge cases. This lesson builds the whole design step by step, runs it, and tests the pricing rule, so you can reuse the same moves for a library, a vending machine or a lift.',keyPoints:["Clarify first: vehicle types and spot sizes decide the fit rules; floors, entrances and the payment model decide which classes exist and whether concurrency matters. Agree the scope in one sentence.","Nouns become classes; verbs become methods on the class that owns the data those verbs need.","Enums for fixed sets (VehicleType, SpotSize); frozen dataclasses for plain records (Vehicle, Ticket); regular classes for things with changing state (Spot, Floor, ParkingLot).","Floor owns find_spot because it holds the spots; ParkingLot only orchestrates entry and exit across floors.","Sorting spots smallest-first saves large spots for trucks; it is a policy, so say it out loud.","Pricing sits behind a PricingStrategy interface that is injected into the lot, so a new rule is a new class and the lot is untouched (open/closed); each strategy is tested alone, including boundaries like exactly one hour.","Finish by walking one scenario end to end and naming edge cases: lot full, duplicate plate, unknown ticket, clock going backwards, two entrances at once."],body:"",resources:[{title:"Python docs: enum",url:"https://docs.python.org/3/library/enum.html",type:"article",free:!0},{title:"Python docs: dataclasses",url:"https://docs.python.org/3/library/dataclasses.html",type:"article",free:!0},{title:"Real Python: SOLID principles in Python",url:"https://realpython.com/solid-principles-python/",type:"article",free:!0}],video:{youtubeId:"NtMvNh0WFVM",title:"Amazon System Design Interview: Design Parking Garage",channel:"Aced (formerly Exponent)"},check:[{q:"Before writing any class for the parking lot, what do you ask the interviewer, and how do the answers change the design?",rubric:["Vehicle types and spot sizes, which determine the fit rules","Floors, entrances and payment model, which determine which classes exist and whether concurrency matters","Write the agreed scope in one sentence before coding","Explain that clarifying first prevents designing for requirements that do not exist"]},{q:"Explain why `Floor` owns `find_spot` rather than `ParkingLot`, and what sorting spots smallest-first achieves.",rubric:["The class that owns the data (the spots) does the work on it","Keeps ParkingLot focused on entry and exit orchestration across floors","Sorting smallest-first means a motorcycle takes a small spot and leaves large spots for trucks","Say this design decision aloud because it is a policy that could change"]},{q:"Pricing changes from hourly to a flat weekend rate. Why does a PricingStrategy interface mean you touch no existing class, and how would you test the new rule?",rubric:["The lot depends on the strategy abstraction, not a concrete formula","Add a new strategy class and inject it; the lot and ticket code are unchanged","Test the strategy in isolation with a ticket and exit time, including boundaries like exactly one hour","This is the open/closed principle applied where change is likely"]}],bites:[{emoji:"🅿️",title:"The barrier has one second to decide",body:`Picture a multi-storey car park on a busy Saturday. 🅿️ At the barrier, a machine must decide **in about a second** where your car can go:
- not in a motorcycle bay (too small),
- not in a bay that's already taken,
- and preferably **not** in the one big bay that the delivery truck behind you will need.

It prints a ticket with the time. When you leave, it works out how long you stayed and what you owe, using **today's** prices, which the manager changes every few months.

All of that is software. And somebody had to decide **which pieces** it's made of.

**"Design a parking lot"** is the most common **low-level design** interview question. Low-level design means designing the **classes and methods inside one program**. It's small enough for 45 minutes, yet it has every ingredient:

| Ingredient | In the car park |
|---|---|
| things with rules | spots (free or taken, sizes) |
| plain records | tickets, vehicles |
| fixed categories | motorcycle, car, truck |
| a rule that will change | pricing |
| unusual situations | the lot is full |

The interviewer isn't checking whether you know how car parks work. 🙅 They're watching **how you turn a vague request into clear jobs**, and whether the result would be **easy to change**.

**By the end you'll be able to:**
- run the usual six-step approach for any design question,
- explain why the \`Floor\` class owns the spot search,
- explain what "smallest spot first" achieves,
- and add a new price rule **without touching** existing classes, with tests to prove it.

The same moves work for "design a library", "a vending machine" or "a lift". Let's build it, one step at a time. 🛠️`,words:["low-level design"],quiz:{q:'What is the interviewer mainly watching in "design a parking lot"?',options:["Whether you know real car-park rules","How you turn a vague request into clear jobs that are easy to change","How fast you type"],answer:1,why:"The car park is just a vehicle for the skill: splitting a fuzzy problem into classes with clear responsibilities that are cheap to change."}},{emoji:"🐍",title:"Python and class refresher",explain:{what:"A quick refresher of the Python and class words used throughout the parking-lot design.",how:"Classes are blueprints, objects are built from them, attributes hold data and methods do jobs. Lists, dictionaries, a for loop, None and exceptions are the Python pieces the code relies on.",why:"The design is built entirely from these pieces, so knowing them means every line of the parking-lot code can be read without guessing."},body:'Quick refresher of the pieces this design uses. 🐍\n\n- A **class** is a blueprint for a kind of thing; an **object** (or **instance**) is one thing built from it. `Spot` is a class; spot "F1-S1" is an object.\n- An **attribute** is data stored on an object (`spot.size`); a **method** is a **function** (a named recipe of instructions) belonging to a class (`spot.fits(car)`). `__init__` is the **constructor** that sets up a new object, and `self` means "this particular object".\n- A **string** is text in quotes. A **list** is an ordered collection in square brackets `[...]`. A **dictionary** is a lookup table of key-value pairs in curly brackets `{key: value}`.\n- A **for loop** (`for spot in spots:`) runs its indented lines once per item.\n- **`None`** is Python\'s "nothing here" value.\n- A **type hint** like `: str` or `-> int` notes the kind of value expected. Python doesn\'t enforce it.\n- **Raising an exception** (`raise ValueError("...")`) stops the code with "something\'s wrong". An **exception** is that error signal.\n\n```python\nclass Spot:\n    def __init__(self, spot_id: str):\n        self.spot_id = spot_id\n        self.vehicle = None          # nothing parked yet\n\ns = Spot("F1-S1")\nprint(s.spot_id, s.vehicle)          # F1-S1 None\n```\n\nLine by line: the class sets up two attributes; a new spot starts empty (`None`); the last line prints `F1-S1 None`.\n\nAnd two design words:\n- An **interface** is a promise of which methods something has, without saying how they work. 🔌\n- A **responsibility** is a job a class is in charge of.\n\nThat\'s everything you need. Let\'s go. 🚀',words:["class","object","instance","attribute","method","function","constructor","string","list","dictionary","for loop","None","type hint","exception","interface","responsibility"],quiz:{q:'A new `Spot("F1-S1")` has `self.vehicle = None`. What does that mean?',options:["The spot is broken","The spot has no id","Nothing is parked there yet"],answer:2,why:`None is Python's "nothing here" value, so a spot whose vehicle is None is free.`}},{emoji:"🧭",title:"The six-step approach",explain:{what:"The six-step approach for low-level design: clarify, find nouns, assign jobs, choose interfaces, write core code, walk a scenario.",how:"Ask questions and agree the scope; turn nouns into classes; give each job to the class owning its data; put an interface where change is likely; code the core; trace an example and name unusual cases.",why:"A known sequence stops you jumping into code too early, and lets the interviewer see how you think, which is what they're assessing."},body:`Every low-level design question can be tackled with the **same six steps**. 🧭

| Step | What you do | In the car park |
|---|---|---|
| 1. Clarify | ask questions; agree the **scope** | which vehicles, floors, payment? |
| 2. Find nouns | each noun is a candidate class | lot, floor, spot, vehicle, ticket |
| 3. Give out jobs | each job goes to the class that owns the data | the floor searches its own spots |
| 4. Choose interfaces | put one where change is **likely** | pricing |
| 5. Write core code | the 2-3 classes that carry the logic | \`Spot.fits\`, \`Floor.find_spot\`, \`ParkingLot.enter\`/\`exit\` |
| 6. Walk a scenario | trace one example end to end; name unusual cases | a bike, a car, a truck arrive... |

Two words for step 1:
- A **requirement** is something the system **must** do, agreed with whoever asked for it.
- The **scope** is which requirements are **in**, and which are **deliberately left out**.

Low-level design is different from **system design**, the other big interview type, which is about how many computers and storage systems work together at large scale. Here we stay inside **one program**. 💻

Why a fixed approach? Because under interview pressure, it's very easy to jump straight into code and paint yourself into a corner. 🎨 A known sequence keeps you calm, and it shows the interviewer **how you think**, which is exactly what they're assessing.

The biggest mistake by far is skipping step 1. So that's where we start. 👉`,words:["requirement","scope","system design"],quiz:{q:"What is the first step of the approach?",options:["Clarify the requirements and agree the scope","Write the ParkingLot class","Draw the database"],answer:0,why:"Clarify first. Every later step depends on knowing what the system must (and must not) do."}},{emoji:"❓",title:"Step 1: ask before you draw",explain:{what:"Clarifying questions: which vehicles and spot sizes, how many floors and entrances, how payment works, and what's out of scope. Then a one-sentence scope.",how:"Vehicle types and spot sizes set the fit rules; floors, entrances and payment decide which classes exist and whether concurrency matters. Write the agreed scope as one sentence.",why:"Clarifying first stops you designing for requirements that don't exist or missing ones that do, and the scope sentence is an agreement to point back to later."},body:`Don't draw a single class until you've asked questions. **Each answer changes the design**:

| Question | Example answer | What it changes |
|---|---|---|
| Which vehicles? | motorcycle, car, truck | the list of vehicle types |
| Do spot sizes matter? | small, medium, large; a motorcycle fits anywhere, a car needs medium or large, a truck needs large | the spot sizes and the **fit rules** |
| Multiple floors? | yes | a \`Floor\` class exists |
| Multiple entrances? | two | **concurrency**: two barriers could grab the same spot |
| How is payment handled? | pay on exit, by time stayed; prices will change | a pricing rule that must be swappable |
| Reservations, electric charging, monthly passes? | not now | left **out** of scope |

Notice the two groups:
- **Vehicle types and spot sizes** decide the **fit rules** (which vehicle may park where).
- **Floors, entrances and the payment model** decide **which classes exist** and **whether concurrency matters**. **Concurrency** means several things happening at overlapping times, like two barriers serving cars at the same moment. ⏱️

Then write the agreed scope in **one sentence**, out loud or at the top of the whiteboard:

> *A multi-floor lot that gives each arriving vehicle the smallest free spot it fits, issues a ticket on entry, and charges on exit using a pricing rule that can be swapped.*

**Why bother?** Without it, you'll design for requirements that **don't exist** (reservations, valet parking) and run out of time, or miss one that **does** (trucks!). 🚚 The sentence is also an agreement you can point back to when the interviewer adds a twist later.`,words:["fit rule","concurrency"],quiz:{q:"The interviewer says there are two entrances. What does that change?",options:["Nothing","You need two ParkingLot classes","Concurrency matters: two barriers could grab the same spot at once"],answer:2,why:"Two entrances serving cars at overlapping times means concurrency, so you must think about two barriers picking the same free spot."}},{emoji:"🔤",title:"Step 2: nouns become classes, verbs become methods",explain:{what:"Turning the scope into classes: nouns become candidate classes, verbs become methods, and each method lives on the class that owns its data.",how:"List lot, floor, spot, vehicle, ticket and pricing rule; give each its data and jobs; draw who holds or uses whom, with pricing as a swappable interface.",why:"Putting each job with the data it needs keeps classes independent and focused, and the diagram guides both you and the interviewer while you code."},body:`Underline the **nouns** in the scope sentence: lot, floor, vehicle, spot, ticket, pricing rule. Each becomes a **candidate class**. The **verbs** (gives, issues, charges) become **methods**.

And the key rule for **where** each method goes:

> **A method lives on the class that owns the data it needs.** 🏠

| Class | Owns (its data) | Its jobs (methods) |
|---|---|---|
| \`ParkingLot\` | the floors, the pricing rule, the active tickets | \`enter\`, \`exit\` |
| \`Floor\` | its spots | find a free spot that fits |
| \`Spot\` | its size; what's parked there | "does this vehicle fit here?" |
| \`Vehicle\` | a plate and a type | (just data) |
| \`Ticket\` | which vehicle, which spot, when it entered | (just data) |
| \`PricingStrategy\` | the price rule | work out a fee from a ticket and an exit time |

Here's who holds or uses whom:

\`\`\`text
ParkingLot
 ├── holds many ──> Floor ── holds many ──> Spot ── may hold one ──> Vehicle
 ├── holds many ──> Ticket (active) ── refers to ──> Vehicle, spot_id
 └── uses one   ──> PricingStrategy  (interface)
                        ▲ implemented by HourlyPricing, WeekendFlatPricing, ...
\`\`\`

Read it top-down: the lot holds floors; each floor holds spots; each spot may hold one vehicle. The lot also keeps tickets for cars currently inside, and **uses** one pricing rule, which can be swapped for another. 🔄

Drawing this before coding takes two minutes and saves twenty. It's also the picture the interviewer will keep looking at while you code.`,words:["candidate class"],quiz:{q:"Which class should hold the method that finds a free spot on a floor?",options:["Vehicle","Ticket","Floor"],answer:2,why:"The floor owns its spots, and a method lives on the class that owns the data it needs. So Floor does the search."}},{emoji:"🔢",title:"Step 3a: fixed sets with Enum",explain:{what:"Enums for the fixed sets (vehicle types and spot sizes) and a FITS table saying which spot sizes each vehicle may use.",how:"VehicleType and SpotSize are Enum classes with numbered values; FITS is a dictionary mapping each vehicle type to a set of allowed spot sizes.",why:"Enums make typos impossible, the numbers give sizes an order for sorting, and keeping the fit rule in one table makes changing it a one-line edit."},body:`Some things come in a **fixed set**: vehicle types, spot sizes. For those, Python has **\`Enum\`** (short for enumeration): a fixed set of named values. Like a drop-down menu 📋: you can only pick an option that exists, so a typo like \`"cra"\` becomes impossible.

\`\`\`python
import math
from abc import ABC, abstractmethod
from dataclasses import dataclass
from datetime import datetime
from enum import Enum
from typing import Optional

class VehicleType(Enum):
    MOTORCYCLE = 1
    CAR = 2
    TRUCK = 3

class SpotSize(Enum):
    SMALL = 1
    MEDIUM = 2
    LARGE = 3

FITS = {
    VehicleType.MOTORCYCLE: {SpotSize.SMALL, SpotSize.MEDIUM, SpotSize.LARGE},
    VehicleType.CAR: {SpotSize.MEDIUM, SpotSize.LARGE},
    VehicleType.TRUCK: {SpotSize.LARGE},
}
\`\`\`

Block by block:
- The **\`import\`** lines bring in ready-made tools used throughout the design (rounding, interfaces, dataclasses, dates, enums).
- \`VehicleType\` and \`SpotSize\` are enums. You use them as \`VehicleType.CAR\` or \`SpotSize.SMALL\`.
- The numbers 1, 2, 3 give spot sizes a **natural order**, small to large. We'll use that later for sorting. 📏
- \`FITS\` is a dictionary from each vehicle type to the **set** of spot sizes it fits in. A **set** is an unordered collection with no repeats, written in curly brackets without colons, and it's quick to ask "is this in it?".

| Vehicle | Fits in |
|---|---|
| motorcycle | small, medium, large |
| car | medium, large |
| truck | large only |

Keeping the whole fit rule in **one table** means changing it is a one-line edit. Adding vans? One enum value and one \`FITS\` row. ✅`,words:["Enum","import","set"],quiz:{q:"The business adds vans that need large spots. What changes?",options:["Add VehicleType.VAN and one FITS row","Rewrite the Spot class","Add a new floor"],answer:0,why:"The fit rule lives in one table, so a new vehicle type is one enum value plus one row in FITS."}},{emoji:"🧾",title:"Step 3b: plain records as frozen dataclasses",explain:{what:"Vehicle and Ticket are frozen dataclasses: plain records of facts that can't be changed after creation.",how:"@dataclass(frozen=True) writes the constructor, printout and equality for the listed fields and blocks any later change. The ticket's lifecycle is tracked by the lot's active-tickets dictionary.",why:"Records like entry time must never be edited. The rule of thumb: enums for fixed sets, frozen dataclasses for records, regular classes for changing state."},body:"`Vehicle` and `Ticket` are **plain records**: bundles of facts that should never change once created.\n\n```python\n@dataclass(frozen=True)\nclass Vehicle:\n    plate: str\n    kind: VehicleType\n\n@dataclass(frozen=True)\nclass Ticket:\n    ticket_id: str\n    vehicle: Vehicle\n    spot_id: str\n    entered_at: datetime\n```\n\n- **`@dataclass`** is a **decorator** (a line starting with `@` that adds behaviour to what's below). It writes the constructor, a readable printout and an equality check for you, straight from the list of fields. A **dataclass** saves lots of boring code. ✨\n- **`frozen=True`** means it **can't be changed** after creation. A ticket's entry time must never be editable, or someone could shorten their stay! 🕵️\n- `datetime` is Python's type for a **moment in time**, like 9:00 on 1 December 2026.\n\n**\"Wait, don't tickets have a lifecycle?\"** Good question. 🤔 A ticket is active, then finished. In **this** design, that lifecycle lives in the **lot**: a ticket is active while it's in the lot's dictionary of active tickets, and finished once `exit` removes it. The ticket object itself is just a **receipt** of entry facts.\n\nIf tickets gained their own rules (pay at a machine, report lost), you'd switch `Ticket` to a regular class with methods guarding those rules.\n\n**The three choices, side by side:**\n\n| Kind of thing | Tool | Examples here |\n|---|---|---|\n| fixed set of options | `Enum` | `VehicleType`, `SpotSize` |\n| plain record, never changes | frozen dataclass | `Vehicle`, `Ticket` |\n| changing state with rules | regular class | `Spot`, `Floor`, `ParkingLot` |",words:["decorator","dataclass","frozen","datetime"],quiz:{q:"Why is `Ticket` frozen?",options:["So it prints nicely","Because dataclasses must be frozen","So entry facts like the entry time can never be edited after creation"],answer:2,why:"A ticket is a receipt of entry facts. Freezing it means nobody can, say, change the entry time to shorten their stay."}},{emoji:"🅿️",title:"Step 4a: the Spot class",explain:{what:"Spot is a regular class whose state changes: it holds an optional vehicle and answers whether a given vehicle fits.",how:"vehicle starts as None (free). is_free checks for None; fits returns True only if the spot is free and its size is in FITS for that vehicle's type.",why:"The spot owns its size and occupant, so it owns the fit question. Other classes just ask spot.fits(vehicle) without knowing the rules."},body:`\`Spot\` is a **regular class**, because its **state** (current data) changes: it starts free, then holds a vehicle, then is free again.

\`\`\`python
class Spot:
    def __init__(self, spot_id: str, size: SpotSize):
        self.spot_id = spot_id
        self.size = size
        self.vehicle: Optional[Vehicle] = None

    def is_free(self) -> bool:
        return self.vehicle is None

    def fits(self, v: Vehicle) -> bool:
        return self.is_free() and self.size in FITS[v.kind]
\`\`\`

Line by line:
- The constructor stores the spot's id and size.
- \`self.vehicle: Optional[Vehicle] = None\`: **\`Optional[Vehicle]\`** is a type hint meaning "a Vehicle **or** None". It starts as \`None\`, meaning free.
- \`is_free\` returns True if nothing is parked (\`is None\` checks for exactly None). \`bool\` means a True/False answer.
- \`fits\` combines **both** rules with \`and\`:
  1. the spot must be free, **and**
  2. its size must be **in** the set of sizes allowed for that vehicle's type (\`FITS[v.kind]\`).

| Spot | Vehicle | free? | size allowed? | \`fits\` |
|---|---|---|---|---|
| empty SMALL | car | ✅ | ❌ (car needs medium or large) | False |
| empty MEDIUM | car | ✅ | ✅ | True |
| MEDIUM with a car in it | car | ❌ | ✅ | False |
| empty LARGE | motorcycle | ✅ | ✅ | True |

Notice: the spot answers **"does this vehicle fit here?"** about **itself**. It owns its size and its occupant, so it owns that question. 🏠 Nobody else needs to know how the check works.`,words:["state","Optional"],quiz:{q:"An empty SMALL spot and a car. What does `fits` return?",options:["False, because a car needs medium or large","True","None"],answer:0,why:"The spot is free, but SMALL isn't in FITS for a car, so the and-check is False."}},{emoji:"🏢",title:"Step 4b: the Floor class",explain:{what:"Floor stores its spots sorted smallest-first and provides find_spot, get and free_count.",how:"sorted with a lambda orders spots by size number; find_spot returns the first spot that fits, or None; get finds a spot by id; free_count counts free spots.",why:"The floor holds the spots, so it does the searching, and the smallest-first order decides which spot each vehicle gets."},body:`A floor holds its spots and searches them.

\`\`\`python
class Floor:
    def __init__(self, name: str, spots: list):
        self.name = name
        self.spots = sorted(spots, key=lambda s: s.size.value)   # smallest first

    def find_spot(self, v: Vehicle) -> Optional[Spot]:
        for spot in self.spots:
            if spot.fits(v):
                return spot
        return None

    def get(self, spot_id: str) -> Optional[Spot]:
        for spot in self.spots:
            if spot.spot_id == spot_id:
                return spot
        return None

    def free_count(self) -> int:
        return sum(1 for s in self.spots if s.is_free())
\`\`\`

Line by line:
- \`sorted(spots, key=lambda s: s.size.value)\` returns a **new** list ordered by each spot's size number. A **\`lambda\`** is a tiny unnamed function: \`lambda s: s.size.value\` means "given a spot \`s\`, sort by \`s.size.value\`". So spots end up small (1), medium (2), large (3). 📏
- \`find_spot\` walks the sorted list and **returns the first spot that fits**. If none fits, it returns \`None\`.
- \`get\` finds a spot by its id (needed at exit time).
- \`free_count\` adds 1 for every free spot: handy for a "spaces available" sign. 🪧

For example, a floor given spots in the order LARGE, SMALL, MEDIUM stores them as SMALL, MEDIUM, LARGE. A motorcycle asking for a spot gets the SMALL one; a car (which can't use SMALL) gets the MEDIUM one; a truck gets the LARGE one.

Two big design questions hide in this little class:
1. **Why does \`Floor\` own \`find_spot\`, rather than \`ParkingLot\`?**
2. **Why sort smallest-first?**

Interviewers love both. Next two steps. 👉`,words:["lambda"],quiz:{q:"A floor is given spots LARGE, SMALL, MEDIUM. A car asks `find_spot`. Which spot does it get?",options:["LARGE (listed first)","SMALL","MEDIUM"],answer:2,why:"Spots are sorted to SMALL, MEDIUM, LARGE. SMALL doesn't fit a car, so the first fit is MEDIUM."}},{emoji:"🏠",title:"Why Floor owns find_spot",explain:{what:"Floor owns find_spot because it holds the spots: the class that owns the data does the work on it.",how:"The lot just calls floor.find_spot(vehicle) on each floor in turn, never touching floor.spots directly; how the floor stores and searches its spots stays inside Floor.",why:"If storage or the search policy changes, only Floor is edited, and ParkingLot stays focused on orchestrating entry and exit across floors."},body:`**The rule: the class that owns the data does the work on it.** The floor holds the spots, so the floor searches them. 🏠

What if \`ParkingLot\` searched instead, reaching into every floor's list of spots?

\`\`\`text
Bad:   ParkingLot ──reaches into──> floor.spots ──> loops, checks, sorts itself
Good:  ParkingLot ──asks──> floor.find_spot(vehicle) ──> Floor does the search
\`\`\`

The bad version has two problems:

**1. The lot would depend on how floors store spots.** Today a floor keeps one sorted list. Tomorrow, for speed, it might keep a **separate free-list for each size**. Or the policy might change to "nearest the exit first". With the bad design, **both** \`Floor\` and \`ParkingLot\` need editing. With the good design, **only \`Floor\`** changes; the lot still just calls \`find_spot\`. ✅

**2. The lot would get bloated.** \`ParkingLot\` has its own job: to **orchestrate** (coordinate) entry and exit **across floors** (asking each floor in turn, issuing tickets, charging). Like a conductor 🎼: they coordinate the orchestra but don't play every instrument. Pile the searching on top and the lot becomes the one giant class that does everything.

| | Lot searches spots itself | Floor owns \`find_spot\` |
|---|---|---|
| lot knows how spots are stored? | yes | no |
| change the search policy | edit lot **and** floor | edit floor only |
| lot's job | everything | entry and exit across floors |

**Say it like this in the interview:** *"The floor owns the spots, so it owns the search. That keeps the lot focused on orchestrating entry and exit across floors."* 🎤`,words:["orchestrate"],quiz:{q:"A floor switches to keeping a separate free-list per spot size. With `Floor` owning `find_spot`, what must change?",options:["Only Floor","Floor and ParkingLot","Every class"],answer:0,why:"The lot only calls find_spot, so it doesn't care how spots are stored. Only Floor changes."}},{emoji:"🚚",title:"Why sort smallest-first",explain:{what:"Smallest-first allocation: each vehicle gets the smallest free spot it fits, so large spots stay free for trucks.",how:"Floor sorts spots by size, so find_spot returns small before medium before large. A motorcycle takes a small spot instead of the only large one.",why:"It stops small vehicles blocking the only spots trucks can use. It's a business policy that could change, so say it aloud and point to where it lives."},body:`**Smallest-first** means each vehicle gets the **smallest free spot it fits**:
- a motorcycle takes a **small** spot before a medium or large one;
- a car takes a **medium** spot before a large one;
- which leaves **large spots free for trucks**, which can't use anything else. 🚚

What goes wrong without sorting? Suppose floor 1's spots are listed LARGE, SMALL, MEDIUM, and we take the first that fits:

| Arrival | Without sorting (first listed) | With smallest-first |
|---|---|---|
| motorcycle | takes **LARGE** 😬 | takes SMALL |
| car | takes MEDIUM | takes MEDIUM |
| truck | floor 1 has no large spot left → sent to floor 2 (or turned away) | takes LARGE ✅ |

One badly parked motorcycle can turn a truck away!

**But here's the subtle part.** Smallest-first is a **policy**: a **business choice**, not a fact of nature. The business might prefer something else, like "fill the spots nearest the exit first" so customers walk less. 🚶

So **say it out loud** in the interview. If you just silently sort, the interviewer may assume you never noticed it was a choice:

> *"I'm allocating smallest-fit first to save large spots for trucks. If the business prefers nearest-to-exit, that's the one line to change, or I could make it a strategy too."*

That one sentence shows three things: you understand the **trade-off**, you know it's **changeable**, and you know **exactly where** it lives in the code (the \`sorted\` line in \`Floor\`). 🎯`,words:["smallest-first","policy","trade-off"],quiz:{q:"Why should you say the smallest-first choice out loud?",options:["Interviewers can't read code","It's a policy the business might change, and naming it shows you understand the trade-off","Python requires it"],answer:1,why:"Smallest-first is a business choice, not a fact. Naming it shows you saw the trade-off and know where to change it."}},{emoji:"💷",title:"Step 5: an interface for pricing",explain:{what:"A PricingStrategy interface (the strategy pattern) and one concrete rule, HourlyPricing, which charges per started hour with a one-hour minimum.",how:"PricingStrategy is an abstract base class requiring fee(ticket, exited_at). HourlyPricing converts the stay to seconds, divides by 3600, rounds up with math.ceil and applies max(1, ...).",why:"Prices will change, so the formula sits behind an interface. A new rule becomes a new class, and the lot never needs editing."},body:`Prices **will** change: hourly today, a flat weekend rate next month, maybe discounts for electric cars. So the lot must **not** contain the price formula. It depends on an **abstraction** (a description of **what** is done, not **how**) instead.

This is the **strategy pattern**: putting a swappable rule behind an interface, so you can choose or replace the rule without editing the code that uses it. Like a till that accepts a price list: change the list, not the till. 🧾

\`\`\`python
class PricingStrategy(ABC):
    @abstractmethod
    def fee(self, ticket: Ticket, exited_at: datetime) -> int: ...   # cents

class HourlyPricing(PricingStrategy):
    def __init__(self, cents_per_hour: int):
        self.rate = cents_per_hour

    def fee(self, ticket: Ticket, exited_at: datetime) -> int:
        seconds = (exited_at - ticket.entered_at).total_seconds()
        hours = max(1, math.ceil(seconds / 3600))    # any part-hour counts as a full hour
        return hours * self.rate
\`\`\`

Line by line:
- \`PricingStrategy(ABC)\` is an **abstract base class**: a parent class that can't be used on its own and lists methods every child must provide. **\`@abstractmethod\`** says every pricing rule **must** have a \`fee\` method, returning **cents** (whole numbers, so money is exact).
- \`HourlyPricing(PricingStrategy)\` is one concrete rule. It stores its hourly rate.
- Subtracting two datetimes gives a **\`timedelta\`** (a length of time). \`.total_seconds()\` turns it into seconds.
- \`seconds / 3600\` gives hours as a decimal: 2.5 for two and a half hours.
- **\`math.ceil\`** rounds **up** to the next whole number: 2.5 → 3.
- **\`max(1, ...)\`** sets a minimum of one hour, even for a zero-minute stay.

| Stay | hours (decimal) | after ceil | after max | fee at 300/h |
|---|---|---|---|---|
| 0 min | 0 | 0 | 1 | 300 |
| 60 min | 1.0 | 1 | 1 | 300 |
| 61 min | 1.02 | 2 | 2 | 600 |
| 150 min | 2.5 | 3 | 3 | 900 |`,words:["abstraction","strategy pattern","abstract base class","abstractmethod","timedelta","math.ceil","max"],quiz:{q:"With `HourlyPricing(300)`, what's the fee for a 61-minute stay?",options:["600","300","305"],answer:0,why:"61 minutes is about 1.02 hours; math.ceil rounds up to 2, and 2 × 300 = 600. Any part-hour counts as a full hour."}},{emoji:"🚪",title:"Step 6a: the lot and its entry method",explain:{what:"ParkingLot receives its floors and pricing rule (dependency injection) and its enter method parks a vehicle and issues a ticket.",how:"enter refuses a plate that's already parked, asks each floor's find_spot in turn, parks in the first spot found, creates and stores a ticket, or raises RuntimeError if every floor is full.",why:"Injecting the pricing rule means the lot never contains a formula, and asking floors to search keeps the lot focused on orchestrating entry across floors."},body:`The \`ParkingLot\` ties everything together.

\`\`\`python
class ParkingLot:
    def __init__(self, floors: list, pricing: PricingStrategy):
        self.floors = floors
        self.pricing = pricing
        self.active: dict = {}          # ticket_id -> Ticket
        self._next_id = 1

    def enter(self, v: Vehicle, now: datetime) -> Ticket:
        if any(t.vehicle.plate == v.plate for t in self.active.values()):
            raise ValueError(f"{v.plate} is already parked")
        for floor in self.floors:
            spot = floor.find_spot(v)
            if spot is not None:
                spot.vehicle = v
                ticket = Ticket(f"T-{self._next_id}", v, spot.spot_id, now)
                self._next_id += 1
                self.active[ticket.ticket_id] = ticket
                return ticket
        raise RuntimeError("lot full for this vehicle type")
\`\`\`

The constructor:
- **receives** the floors and the pricing rule. The lot **never decides** which pricing rule to use: whoever builds the lot passes one in. That's **dependency injection**: giving an object the things it needs through its constructor, instead of it creating them. 🔌
- \`active\` is a dictionary from ticket id to ticket (cars currently inside). \`_next_id\` counts up so every ticket id is unique.

\`enter\`, step by step:
1. **Refuse a duplicate plate.** \`any(...)\` is True if **at least one** active ticket has the same plate. Then raise a \`ValueError\` (the exception for a bad value).
2. **Ask each floor in turn** for a spot with \`find_spot\`. Note: the lot asks; it doesn't search. 🏠
3. **On the first success:** park the vehicle in the spot, create a ticket (like \`T-1\`) stamped with the time \`now\`, add 1 to the counter (\`+= 1\`), store the ticket in \`active\`, and return it.
4. **If no floor had room**, raise a \`RuntimeError\` ("lot full for this vehicle type"), a general "something went wrong while running" exception.

Notice \`now\` is **passed in**, not read from the computer's clock. We'll see why that matters for tests. ⏰`,words:["dependency injection","any","ValueError","RuntimeError"],quiz:{q:"What does `enter` do if the same plate is already parked?",options:["Parks it again in a new spot","Ignores the request silently","Raises a ValueError"],answer:2,why:"The any(...) check finds an active ticket with that plate and raises ValueError: already parked."}},{emoji:"💳",title:"Step 6b: the exit method",explain:{what:"The exit method: look up the ticket, refuse unknown tickets and backwards times, get the fee from the pricing rule, free the spot, remove the ticket and return the fee.",how:"active.get returns None for unknown ids (then KeyError); now < entered_at raises ValueError; the injected pricing rule computes the fee before the spot is freed and the ticket deleted.",why:"Ordering the steps deliberately avoids freeing a spot without charging, and passing now in lets tests control time exactly."},body:`\`\`\`python
class ParkingLot:
    def __init__(self, floors: list, pricing: PricingStrategy):
        self.floors = floors
        self.pricing = pricing
        self.active: dict = {}          # ticket_id -> Ticket
        self._next_id = 1

    def enter(self, v: Vehicle, now: datetime) -> Ticket:
        if any(t.vehicle.plate == v.plate for t in self.active.values()):
            raise ValueError(f"{v.plate} is already parked")
        for floor in self.floors:
            spot = floor.find_spot(v)
            if spot is not None:
                spot.vehicle = v
                ticket = Ticket(f"T-{self._next_id}", v, spot.spot_id, now)
                self._next_id += 1
                self.active[ticket.ticket_id] = ticket
                return ticket
        raise RuntimeError("lot full for this vehicle type")

    def exit(self, ticket_id: str, now: datetime) -> int:
        ticket = self.active.get(ticket_id)
        if ticket is None:
            raise KeyError(f"unknown ticket {ticket_id}")
        if now < ticket.entered_at:
            raise ValueError("exit time is before entry time")
        fee = self.pricing.fee(ticket, now)
        self._find_spot(ticket.spot_id).vehicle = None
        del self.active[ticket_id]
        return fee

    def _find_spot(self, spot_id: str) -> Spot:
        for floor in self.floors:
            spot = floor.get(spot_id)
            if spot is not None:
                return spot
        raise KeyError(spot_id)
\`\`\`

(The top half is the same as the last step; \`exit\` and its helper \`_find_spot\` are new.)

\`exit\`, step by step:
1. **Look the ticket up.** \`.get(ticket_id)\` returns \`None\` instead of crashing if the id isn't there.
2. **Refuse unknown tickets** with a **\`KeyError\`** (the exception for "no such key").
3. **Refuse impossible times:** if \`now\` is **before** entry (a clock gone wrong), raise \`ValueError\`.
4. **Ask the pricing rule for the fee.** The lot doesn't know or care **which** rule it is. 💷
5. **Free the spot:** find it with \`_find_spot\` (the leading underscore means "internal helper") and set its vehicle back to \`None\`.
6. **Remove the ticket** from \`active\` (\`del\` deletes a dictionary entry) and **return the fee**.

**The order matters.** The fee is worked out **before** the spot is freed. If you freed the spot first and the fee step then failed, the car would be marked as gone with nothing charged. 😬

**Why pass \`now\` in?** If \`exit\` read the computer's clock itself, a test couldn't say "pretend it's 11:30". By passing the time in, a test can use any moment it likes: exactly one hour, a Saturday, even a time before entry. ⏰ Small choice, huge payoff for testing.`,words:["KeyError","del"],quiz:{q:"Why is `now` passed into `exit` instead of reading the computer's clock?",options:["So tests can use any time they like, such as exactly one hour after entry","It's faster","Python has no clock"],answer:0,why:"Passing time in lets a test choose the exact moment, which is essential for checking boundaries like exactly one hour."}},{emoji:"🗺️",title:"Worked example: a bike, a car and a truck",explain:{what:"A full scenario: a motorcycle, a car and a truck enter a two-floor lot, then the car exits after 2 hours 30 minutes.",how:"Trace each call: the floor sorts its spots; each vehicle gets the first free spot that fits; on exit, 9000 seconds becomes 2.5 hours, rounded up to 3, times 300 = 900 cents.",why:"Walking a scenario end to end proves the classes work together, and shows the smallest-first policy saving the large spot for the truck."},body:`A small lot: floor 1 has one large, one small and one medium spot (**listed in that order**); floor 2 has one large spot. Hourly pricing at 300 cents per hour.

\`\`\`python
floor1 = Floor("F1", [Spot("F1-L1", SpotSize.LARGE), Spot("F1-S1", SpotSize.SMALL),
                      Spot("F1-M1", SpotSize.MEDIUM)])
floor2 = Floor("F2", [Spot("F2-L1", SpotSize.LARGE)])
lot = ParkingLot([floor1, floor2], HourlyPricing(300))

bike = Vehicle("MC-1", VehicleType.MOTORCYCLE)
car = Vehicle("AB12 CDE", VehicleType.CAR)
truck = Vehicle("TR-9", VehicleType.TRUCK)

t1 = lot.enter(bike, datetime(2026, 12, 1, 8, 0))
t2 = lot.enter(car, datetime(2026, 12, 1, 9, 0))
t3 = lot.enter(truck, datetime(2026, 12, 1, 9, 15))
print([s.spot_id for s in floor1.spots])
print(t1.spot_id, t2.spot_id, t3.spot_id)
print("fee:", lot.exit(t2.ticket_id, datetime(2026, 12, 1, 11, 30)))
\`\`\`

Traced by hand:

| Step | Event | What happens | State afterwards |
|---|---|---|---|
| 1 | \`Floor("F1", ...)\` | spots sorted by size value: S (1), M (2), L (3) | F1 order: F1-S1, F1-M1, F1-L1 |
| 2 | bike enters 08:00 | F1-S1: free, SMALL in motorcycle set, fits | bike in F1-S1, ticket T-1 |
| 3 | car enters 09:00 | F1-S1 taken; F1-M1 free, MEDIUM allowed for car | car in F1-M1, ticket T-2 |
| 4 | truck enters 09:15 | F1-S1 taken, F1-M1 taken, F1-L1 free and LARGE | truck in F1-L1, ticket T-3; F1 full |
| 5 | car exits 11:30 | stayed 2h30 = 9000 s; 9000 / 3600 = 2.5; ceil gives 3; max(1, 3) = 3 | fee 3 × 300 = 900; F1-M1 free; T-2 removed |

Real output:

\`\`\`text
['F1-S1', 'F1-M1', 'F1-L1']
F1-S1 F1-M1 F1-L1
fee: 900
\`\`\`

**Look at step 2.** Without smallest-first sorting, the bike would have taken F1-L1 (listed first), and the truck at step 4 would have been sent to floor 2. 🚚 Sorting kept floor 1's large spot for the vehicle that needed it.`,quiz:{q:"In the trace, why does the car get F1-M1 rather than F1-S1?",options:["F1-M1 was listed first","F1-S1 is taken by the bike, and SMALL doesn't fit a car anyway","Cars always go to floor 1"],answer:1,why:"The bike took F1-S1, and SMALL isn't allowed for cars in FITS. The next spot in sorted order, F1-M1, is free and MEDIUM."}},{emoji:"🚧",title:"Edge cases, run for real",explain:{what:"Running the edge cases: a truck that has to use floor 2, a truck turned away when the lot is full, and a ticket used twice.",how:"enter raises RuntimeError when no floor has a fitting spot; exit raises KeyError for a ticket no longer active. try and except catch them so the messages can be shown.",why:"Naming and testing edge cases shows the design is robust, and interviewers expect you to list them before being asked."},body:'An **edge case** is an unusual situation at the limits, like a full lot. The design already handles several. Continuing the scenario:\n\n```python\ntruck2 = Vehicle("TR-10", VehicleType.TRUCK)\ntruck3 = Vehicle("TR-11", VehicleType.TRUCK)\nprint(lot.enter(truck2, datetime(2026, 12, 1, 12, 0)).spot_id)\ntry:\n    lot.enter(truck3, datetime(2026, 12, 1, 12, 5))\nexcept RuntimeError as e:\n    print("RuntimeError:", e)\ntry:\n    lot.exit(t2.ticket_id, datetime(2026, 12, 1, 13, 0))\nexcept KeyError as e:\n    print("KeyError:", e)\n```\n\nLine by line:\n- Two more trucks arrive. **`try:`** means "attempt these lines"; **`except ... as e:`** means "if that kind of exception happens, run these lines instead of crashing, and call it `e`".\n- The second truck finds floor 1 has no free large spot, so it goes to **F2-L1** (prints `F2-L1`).\n- The third truck finds **no** large spot anywhere: `RuntimeError: lot full for this vehicle type`. 🚫\n- Exiting ticket T-2 **again** (the car already left): `KeyError: \'unknown ticket T-2\'`. No double exits. ✅\n\n```text\nF2-L1\nRuntimeError: lot full for this vehicle type\nKeyError: \'unknown ticket T-2\'\n```\n\n| Edge case | Handled by | Result |\n|---|---|---|\n| lot full | `enter` | `RuntimeError` |\n| same plate entering twice | `enter` | `ValueError` |\n| unknown or reused ticket | `exit` | `KeyError` |\n| exit time before entry | `exit` | `ValueError` |\n\nNotice "lot full" only means full **for that vehicle type**: motorcycles could still park in the free medium spot. That\'s the fit rules doing their job. 🧩',words:["edge case","try","except"],quiz:{q:"What happens when the car's ticket T-2 is used to exit a second time?",options:["It charges again","The car is parked again","KeyError: unknown ticket T-2"],answer:2,why:"exit removed T-2 from active the first time, so the second lookup finds nothing and raises KeyError."}},{emoji:"🧪",title:"Step 7: a new price rule, test first",explain:{what:"Writing tests for a new weekend flat-rate rule before the class exists, and watching them fail.",how:"Two pytest functions build a WeekendFlatPricing with a 1000-cent flat rate and hourly weekdays, then assert a Saturday stay costs 1000 and a Tuesday 2h30 stay costs 900.",why:"A failing test first proves the test checks something real and pins down the rule exactly, including the weekday fallback, before any code is written."},body:`The business now wants a **flat £10.00** for anyone who arrives on a **Saturday or Sunday**, with hourly pricing on weekdays. 🗓️

We start by writing **tests** (small programs that check code behaves correctly) **before** the class exists. We use **pytest**, a popular Python tool that finds functions whose names start with \`test_\` and runs them. Inside, **\`assert\`** means "this must be true, or the test fails".

\`\`\`python
# test_weekend.py
from datetime import datetime
from parking import HourlyPricing, Ticket, Vehicle, VehicleType
from weekend import WeekendFlatPricing

CAR = Vehicle("AB12 CDE", VehicleType.CAR)

def test_saturday_is_flat_rate():
    pricing = WeekendFlatPricing(flat_cents=1000, weekday=HourlyPricing(300))
    ticket = Ticket("T-1", CAR, "F1-M1", datetime(2026, 12, 5, 9, 0))      # Saturday
    assert pricing.fee(ticket, datetime(2026, 12, 5, 18, 0)) == 1000

def test_weekday_falls_back_to_hourly():
    pricing = WeekendFlatPricing(flat_cents=1000, weekday=HourlyPricing(300))
    ticket = Ticket("T-1", CAR, "F1-M1", datetime(2026, 12, 1, 9, 0))      # Tuesday
    assert pricing.fee(ticket, datetime(2026, 12, 1, 11, 30)) == 900
\`\`\`

- The design code lives in a file called \`parking.py\`, so \`from parking import ...\` brings in its classes.
- Test 1: a Saturday 9:00 to 18:00 stay must cost exactly 1000 cents, however long.
- Test 2: a Tuesday 9:00 to 11:30 stay must fall back to hourly: 3 hours × 300 = 900.

Run before the new class exists (real output, trimmed):

\`\`\`text
E   ImportError: cannot import name 'WeekendFlatPricing' from 'weekend' (weekend.py)
=========================== short test summary info ============================
ERROR test_weekend.py
1 error in 0.05s
\`\`\`

It **fails**, which is exactly what we want: it proves the tests really check something, and they spell out the new rule precisely, including the weekday fallback. 🎯`,words:["test","pytest","assert"],quiz:{q:"Why is it good that the tests fail before `WeekendFlatPricing` exists?",options:["It proves the tests really check something, and the rule is pinned down before coding","It means pytest is broken","Failing tests run faster"],answer:0,why:"A test that passes before the code exists checks nothing. Failing first shows it's a real check of the new rule."}},{emoji:"🧩",title:"The new rule, and nothing else changes",explain:{what:"WeekendFlatPricing: a new pricing class that charges a flat rate for weekend arrivals and delegates to another rule on weekdays.",how:"It checks entered_at.weekday() >= 5 for Saturday or Sunday; otherwise it calls the weekday rule it holds. The lot is built with the new rule; no existing class is edited.",why:"Because the lot depends on the PricingStrategy abstraction, a new rule is new code injected at construction: the open/closed principle where change is likely."},body:`Now the new class, in a **new file**:

\`\`\`python
# weekend.py
from datetime import datetime
from parking import PricingStrategy, Ticket

class WeekendFlatPricing(PricingStrategy):
    def __init__(self, flat_cents: int, weekday: PricingStrategy):
        self.flat_cents = flat_cents
        self.weekday = weekday              # composition: reuse any weekday rule

    def fee(self, ticket: Ticket, exited_at: datetime) -> int:
        if ticket.entered_at.weekday() >= 5:     # 5 = Saturday, 6 = Sunday
            return self.flat_cents
        return self.weekday.fee(ticket, exited_at)
\`\`\`

Line by line:
- \`WeekendFlatPricing(PricingStrategy)\` is one more pricing rule behind the same interface.
- It stores the flat rate **and another pricing rule** for weekdays. Holding another object like this is **composition**. 🧱
- \`.weekday()\` returns 0 for Monday up to 6 for Sunday, so \`>= 5\` means "arrived at the weekend" → return the flat rate.
- Otherwise it hands the job to the weekday rule it was given. Passing a job on like this is **delegation**.

Running the tests now: \`2 passed\`. ✅

**What changed elsewhere? Nothing.** \`ParkingLot\`, \`Floor\`, \`Spot\` and \`Ticket\` weren't edited at all. The lot is simply **built** with the new rule:

\`\`\`python
lot = ParkingLot([floor1, floor2], WeekendFlatPricing(1000, HourlyPricing(300)))
\`\`\`

Why does this work? Because the lot depends on the **\`PricingStrategy\` abstraction**, not on a concrete formula. A new rule is **new code only**, injected at construction. That's the **open/closed principle**: open for **extension** (new rules welcome), closed for **modification** (no edits to working, tested code), applied exactly where change is likely. 🎯

| Change requested | Classes edited | Classes added |
|---|---|---|
| weekend flat rate | none | \`WeekendFlatPricing\` |`,words:["composition","delegation","open/closed principle"],quiz:{q:"Pricing changes to a weekend flat rate. Which existing classes must be edited?",options:["ParkingLot","ParkingLot and Ticket","None: a new strategy class is added and injected"],answer:2,why:"The lot depends only on the PricingStrategy interface. The new rule is a new class passed in when the lot is built."}},{emoji:"📏",title:"Testing at the boundaries",explain:{what:"Testing a pricing rule alone at its boundaries, the exact points where the fee changes, such as exactly one hour.",how:"pytest's parametrize runs one test per row: 0, 59, 60, 61 and 150 minutes, each with the expected fee, checking HourlyPricing(300) directly with a ticket and an exit time.",why:"Rounding mistakes hide at boundaries. Because pricing is its own class, each rule can be tested in isolation, without building a lot."},body:`Each pricing rule can be **tested alone, in isolation**: build a ticket, pick an exit time, check the fee. No lot, no floors needed. 🧪

Mistakes hide at the **boundaries**. A **boundary** is an exact point where the answer changes, like a stay of exactly one hour.

\`\`\`python
# test_pricing.py
from datetime import datetime, timedelta
import pytest
from parking import HourlyPricing, Ticket, Vehicle, VehicleType

ENTRY = datetime(2026, 12, 1, 9, 0)          # a Tuesday
CAR = Vehicle("AB12 CDE", VehicleType.CAR)

def ticket_at(entered: datetime) -> Ticket:
    return Ticket("T-1", CAR, "F1-M1", entered)

@pytest.mark.parametrize("minutes, expected", [
    (0, 300),      # minimum charge is one hour
    (59, 300),
    (60, 300),     # exactly one hour: still one hour
    (61, 600),     # one minute over: two hours
    (150, 900),    # 2h30 rounds up to 3 hours
])
def test_hourly_rounds_up(minutes, expected):
    pricing = HourlyPricing(300)
    exit_time = ENTRY + timedelta(minutes=minutes)
    assert pricing.fee(ticket_at(ENTRY), exit_time) == expected
\`\`\`

Line by line:
- \`ENTRY\` is a fixed entry time; \`ticket_at\` builds a ticket for it.
- **\`@pytest.mark.parametrize\`** runs the same test once **per row**, filling in \`minutes\` and \`expected\` from each pair.
- Each run adds the minutes to the entry time with \`timedelta(minutes=...)\`, asks \`HourlyPricing(300)\` for the fee, and checks it.

| Row | Why it's there |
|---|---|
| 0 min → 300 | the minimum one-hour charge |
| 59 min → 300 | just under an hour |
| **60 min → 300** | **exactly one hour**: must not round up to two |
| 61 min → 600 | just over: now two hours |
| 150 min → 900 | a typical part-hour stay |

Real result: \`5 passed\`. ✅ If someone "fixes" the rounding wrongly, the 60 or 61 row catches it immediately.`,words:["boundary","parametrize"],quiz:{q:'Which row checks the "exactly one hour" boundary?',options:["(0, 300)","(60, 300)","(150, 900)"],answer:1,why:"60 minutes is exactly one hour. It must cost 300, not round up to 600: the classic off-by-one place."}},{emoji:"🚦",title:"More edge cases: two entrances at once",explain:{what:"The full list of edge cases to name, especially the race condition when two entrances pick a spot at the same time.",how:"Both barriers check that F1-M1 is free before either parks, so both park there. A lock lets only one barrier allocate at a time; an atomic reserve-if-free step does the check and the parking as one action.",why:"Interviewers expect you to raise concurrency once you've learned there are two entrances, and to know the usual fixes: locking or an atomic reserve."},body:`After the scenario, walk these out loud, even if you don't code them all:

- **Lot full:** raise an error (as here) or return \`None\`. Say which, and why.
- **Same plate entering twice:** refused in \`enter\`.
- **Unknown or reused ticket at exit:** refused with \`KeyError\`.
- **Clock going backwards** (exit before entry): refused with \`ValueError\`.

And the big one: **two entrances at once.** 🚦

\`\`\`text
time   Barrier A                       Barrier B
 t1    find_spot -> F1-M1 is free
 t2                                    find_spot -> F1-M1 is free
 t3    park car A in F1-M1
 t4                                    park car B in F1-M1   <- two cars, one spot!
\`\`\`

Both barriers check F1-M1 **before** either has parked. Both see it free. Both park there. 💥 That's a **race condition**: a **bug** (a mistake that makes code behave wrongly) where the result depends on which one happens to go first.

**Fixes:**
- a **lock**: only one barrier may pick a spot at a time (per floor, or for the whole lot), like a single key to a room 🔑;
- or an **atomic** step: "reserve this spot **if it's still free**" done as one indivisible action, so nothing can sneak in between the check and the parking.

**Extensions worth offering:**
- reserved or electric-charging spots: another enum value and a \`fits\` rule;
- a "free spaces per floor" display: \`free_count\` already exists;
- saving state so it survives a restart: put storage behind its own interface.`,words:["race condition","bug","lock","atomic"],quiz:{q:"Two barriers both see F1-M1 free and both park there. What fixes this?",options:["Sort spots largest-first","Use frozen dataclasses",'A lock or an atomic "reserve if still free" step'],answer:2,why:"The problem is the gap between checking and parking. A lock or an atomic reserve closes that gap so only one barrier wins."}},{emoji:"🪤",title:"Traps beginners fall into",body:'1. **Coding before clarifying.** You build features nobody asked for (valet parking!) and miss the ones they did (trucks).\n2. **One giant `ParkingLot` class** that searches spots, computes fees and prints tickets. Give each job to the class that owns the data.\n3. **Putting the price formula inside `exit`.** Every price change then edits the lot. Put it behind a strategy and inject it.\n4. **Strings for categories** (`"car"`, `"Car"`, `"cra"`). Use enums, so typos are impossible.\n5. **Reading the computer\'s clock inside methods.** Pass `now` in, so tests can control time.\n6. **Freeing the spot before working out the fee**, then failing: the car is "gone" but nothing was charged. Order the steps deliberately.\n7. **Silent policies.** Smallest-first allocation is a choice. Say it, or the interviewer assumes you didn\'t notice.',quiz:{q:"A candidate writes `fee = hours * 300` directly inside `ParkingLot.exit`. What's the trap?",options:["Every price change means editing the lot; pricing should be an injected strategy","Nothing, it's simplest","Multiplication is slow"],answer:0,why:"A formula inside the lot couples it to today's prices. Behind a strategy, a new rule is new code and the lot stays untouched."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**A good 45-minute shape:** ⏱️

| Minutes | What you do |
|---|---|
| 0-5 | clarify; write the one-sentence scope |
| 5-10 | list classes and jobs; draw the holds/uses diagram |
| 10-35 | code the 2-3 classes that carry the logic: \`Spot.fits\`, \`Floor.find_spot\`, \`ParkingLot.enter\` and \`exit\` |
| 35-45 | walk one scenario end to end; list edge cases **before** you're asked |

Make **exactly one** thing pluggable, pricing, and say why.

**Phrases worth using:** 🎤
- *"The floor owns the spots, so it owns the search."*
- *"I sort smallest-first so trucks aren't blocked; that's a policy I'd confirm with the business."*
- *"Pricing is a strategy injected into the lot, so a weekend rate is a new class, and I can test it alone, including the exactly-one-hour boundary."*

**Expect follow-ups:**

| They ask | You answer |
|---|---|
| "Add a new vehicle type." | one enum value and one \`FITS\` row |
| "Two entrances?" | race condition; a lock or an atomic reserve |
| "How would you test it?" | pricing rules alone with boundary rows; the lot with a fixed-price fake and passed-in times |
| "Electric cars need charging spots?" | mark charging spots and update the fit rule; \`find_spot\`, \`enter\`, \`exit\` and pricing don't change. First ask: may they use ordinary spots when charging ones are full? |

**Reuse the skeleton:** "design a library" becomes \`Book\`, \`Copy\`, \`Member\`, \`Loan\`, and a \`FinePolicy\` strategy. Same six steps. 📚`,quiz:{q:'Asked "how would you test the lot?", which answer is strongest?',options:['"Run it and see."',`"Testing isn't needed for a design question."`,'"Test each pricing rule alone at its boundaries, and test the lot with a fixed-price fake and passed-in times."'],answer:2,why:"It uses the design's strengths: isolated strategies, boundary rows, an injected fake and controllable time."}},{emoji:"🏁",title:"Recap: the parking lot in one page",body:`- ❓ **Clarify first.** Vehicle types and spot sizes set the **fit rules**; floors, entrances and payment set **which classes exist** and whether **concurrency** matters. Write the scope in one sentence.
- 🔤 **Nouns become classes**; each method lives on **the class that owns the data** it uses.
- 🧰 **Enums** for fixed sets, **frozen dataclasses** for records, **regular classes** for changing state.
- 🏠 **\`Floor.find_spot\`** belongs to the floor because it holds the spots; the lot just **orchestrates** entry and exit across floors.
- 🚚 **Smallest-first** allocation saves large spots for trucks. It's a **policy**: say it aloud.
- 💷 **Pricing is an injected strategy.** New rules are new classes, the lot is untouched (**open/closed**), and each rule is tested alone at its **boundaries**, like exactly one hour.
- 🚦 End with a scenario walk and named **edge cases**, including the two-entrance **race condition**.

Next up: the **✅ Check** step. You'll explain three of these out loud. You've got this! 🎉`,quiz:{q:"Last one! Why does a `PricingStrategy` interface mean a new price rule touches no existing class?",options:["Because the lot depends on the abstraction, so the new rule is a new class injected at construction","Because prices never really change","Because Ticket stores the price"],answer:0,why:'The lot only knows "something with a fee method". A new rule is a new class passed in, so nothing old is edited.'}}],glossary:[{term:"low-level design",meaning:'Designing the classes and methods inside one program, as in "design a parking lot".'},{term:"class",meaning:"A blueprint for a kind of thing, describing its data and the actions it allows."},{term:"object",meaning:"One actual thing built from a class, with its own data."},{term:"instance",meaning:"Another word for an object: spot F1-S1 is an instance of the Spot class."},{term:"attribute",meaning:"A piece of data stored on an object, like spot.size."},{term:"method",meaning:"A function that belongs to a class, like spot.fits(car)."},{term:"function",meaning:"A named, reusable recipe of instructions that takes inputs and can hand back a result."},{term:"constructor",meaning:"The special method (__init__ in Python) that sets up a new object."},{term:"string",meaning:"A piece of text in a program, written in quotes."},{term:"list",meaning:"An ordered collection of items in Python, written in square brackets."},{term:"dictionary",meaning:"A Python lookup table of key-value pairs, written {key: value}."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item in a collection."},{term:"None",meaning:`Python's value meaning "nothing here".`},{term:"type hint",meaning:"A note in code saying what kind of value is expected, like : str. Python doesn't enforce it."},{term:"exception",meaning:"Python's signal that something went wrong. It stops the program unless it's caught."},{term:"interface",meaning:"A promise of which methods something has, without saying how they work."},{term:"responsibility",meaning:"A job a class is in charge of."},{term:"requirement",meaning:"Something the system must do, agreed with whoever asked for it."},{term:"scope",meaning:"Which requirements are in, and which are deliberately left out."},{term:"system design",meaning:"Designing how many computers and storage systems work together at large scale, rather than classes inside one program."},{term:"fit rule",meaning:"The rule saying which vehicle types may park in which spot sizes."},{term:"concurrency",meaning:"Several things happening at overlapping times, like two barriers serving cars at once."},{term:"candidate class",meaning:"A noun from the requirements that might become a class in the design."},{term:"Enum",meaning:"A Python class holding a fixed set of named values, like VehicleType.CAR."},{term:"import",meaning:"The Python word that brings in ready-made code from elsewhere."},{term:"set",meaning:'A Python collection with no repeats and no order, quick for checking "is this in it?".'},{term:"decorator",meaning:"A line starting with @ placed above a function or class to add behaviour to it."},{term:"dataclass",meaning:"A Python shortcut (@dataclass) that writes a class's constructor, printout and equality check for you."},{term:"frozen",meaning:"For a dataclass: it can't be changed after it's created."},{term:"datetime",meaning:"Python's type for a moment in time, like datetime(2026, 12, 1, 9, 0) for 9:00 on 1 December 2026."},{term:"state",meaning:"The current values of an object's attributes, such as whether a spot is free."},{term:"Optional",meaning:'A type hint meaning "this or None", like Optional[Spot].'},{term:"lambda",meaning:"A tiny unnamed function written in one line, like lambda s: s.size.value."},{term:"orchestrate",meaning:"Coordinate other parts to get a job done, without doing their work yourself."},{term:"smallest-first",meaning:"Giving each vehicle the smallest free spot it fits, so large spots stay free for trucks."},{term:"policy",meaning:"A business choice about how something should work, which could reasonably be changed."},{term:"trade-off",meaning:"A choice where gaining one benefit means giving up another."},{term:"abstraction",meaning:'Something that describes what is done without saying how, like "a pricing rule gives a fee".'},{term:"strategy pattern",meaning:"Putting a swappable rule behind an interface so it can be replaced without editing the code that uses it."},{term:"abstract base class",meaning:"A parent class that can't be used on its own and lists methods every child must provide."},{term:"abstractmethod",meaning:"A decorator marking a method that every subclass of an abstract base class must provide."},{term:"timedelta",meaning:"Python's type for a length of time, like timedelta(minutes=90)."},{term:"math.ceil",meaning:"Rounds a number up to the next whole number, so 2.5 becomes 3."},{term:"max",meaning:"Gives the largest of its inputs, so max(1, 0) is 1."},{term:"dependency injection",meaning:"Passing an object the things it needs through its constructor, instead of it creating them."},{term:"any",meaning:`Python's "is at least one of these true?" check.`},{term:"ValueError",meaning:"The kind of exception used for a bad value, like an exit time before the entry time."},{term:"RuntimeError",meaning:"A general kind of exception for something going wrong while the program runs."},{term:"KeyError",meaning:"The kind of exception for looking up something that isn't in a dictionary."},{term:"del",meaning:"The Python word that deletes something, such as an entry from a dictionary."},{term:"edge case",meaning:"An unusual situation at the limits, like a full lot or a ticket used twice."},{term:"try",meaning:"The Python word that starts a block of code which might raise an exception."},{term:"except",meaning:"The Python word that catches an exception from a try block, so the program can carry on."},{term:"test",meaning:"A small program that checks other code behaves correctly."},{term:"pytest",meaning:"A popular Python tool that finds and runs test functions whose names start with test_."},{term:"assert",meaning:'The Python word meaning "this must be true, or fail". Used in tests.'},{term:"composition",meaning:"Building an object out of other objects that it holds, like a pricing rule holding a weekday rule."},{term:"delegation",meaning:"Passing a job on to another object you hold."},{term:"open/closed principle",meaning:"Code should be open for extension (new classes) but closed for modification (no edits to working code)."},{term:"boundary",meaning:"An exact point where the answer changes, like a stay of exactly one hour."},{term:"parametrize",meaning:"A pytest feature that runs the same test once for each row of inputs and expected answers."},{term:"race condition",meaning:"A bug where the result depends on which of two overlapping actions happens to go first."},{term:"bug",meaning:"A mistake in code that makes it behave wrongly."},{term:"lock",meaning:"A guard letting only one action at a time into a piece of code, like a single key to a room."},{term:"atomic",meaning:"Done as one indivisible action, so nothing can happen in the middle of it."}]};export{e as default};
