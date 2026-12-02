const e={id:"comp-memory-gc",unitId:"computing-basics",order:2,title:"Memory: stack versus heap, references and garbage collection",summary:"A running program keeps its data in two regions of memory: the stack, which holds one small frame per active function call and is cleaned up automatically on return, and the heap, where every Python object lives for as long as something refers to it. Python variables are names that refer to heap objects, which explains why a function can change a caller's list, why `is` differs from `==`, and why deep recursion crashes. CPython frees objects by reference counting, with a cycle collector for objects that point at each other, and leaks still happen when something keeps a reference you forgot about.",keyPoints:["The stack holds a frame per active function call (its local names and where to return); frames are freed automatically on return, and depth is limited (Python stops at about 1,000).","Every Python object lives on the heap; a variable is a name holding a reference to an object, not a box holding the value.","Python passes object references: mutating the object inside a function is visible to the caller, rebinding the parameter name is not.","`==` compares values; `is` compares identity (the very same object).","CPython counts references to each object and frees it the moment the count reaches zero, so most memory is reclaimed immediately and predictably.","Reference counting cannot free cycles (objects pointing at each other); the cyclic garbage collector scans container objects in generations to find and free them.","Leaks in Python are objects kept reachable by mistake: ever-growing caches, mutable default arguments, forgotten callbacks; tracemalloc shows which line allocated the memory.","Fix RecursionError on big inputs by rewriting with a loop and, if needed, an explicit list used as a stack, which lives on the heap."],body:"",resources:[{title:"Real Python: Memory management in Python",url:"https://realpython.com/python-memory-management/",type:"article",free:!0},{title:"Python docs: gc, garbage collector interface",url:"https://docs.python.org/3/library/gc.html",type:"article",free:!0},{title:"Python docs: tracemalloc",url:"https://docs.python.org/3/library/tracemalloc.html",type:"article",free:!0}],video:{youtubeId:"3Kqal7QaCCM",title:"How the Garbage Collector Works in Java, Python, and Go!",channel:"ByteByteGo"},check:[{q:"A function appends to a list argument and then rebinds the parameter to a new list. What does the caller see afterwards and why?",rubric:["The caller sees the appended element because both names reference the same heap object","Rebinding the parameter only changes the local name, not the caller's variable","Python passes object references, not copies and not variable aliases","Mutating versus rebinding is the key distinction"]},{q:"Explain how reference counting frees most objects immediately, what it cannot free, and what CPython does about that.",rubric:["Each object tracks how many references point to it and is freed when the count hits zero","Two objects referencing each other keep counts above zero even when unreachable","The cyclic garbage collector scans container objects in generations to find such cycles","Most deallocation is deterministic and cheap because of refcounting"]},{q:"A recursive solution raises RecursionError on a million-element list. Connect this to stack versus heap and explain the fix.",rubric:["Each call pushes a frame on the stack, which has limited depth (about 1,000 in Python by default)","Heap-allocated objects like lists are not limited that way","Rewrite iteratively using a loop and an explicit list or stack on the heap","Mention that stack frames are freed automatically on return while heap objects rely on reference counting"]}],bites:[{emoji:"🗂️",title:"The office with an in-tray and a filing room",body:`Picture a busy office. 🏢

On each desk there's an **in-tray** where people stack the task they're working on right now. When someone gets interrupted by a sub-task, they put a new sheet on top; when they finish it, they throw that sheet away and carry on with the one underneath. The tray is quick and tidy, but **small**: stack too many sheets and it overflows.

The real documents live in a big **filing room** down the hall. The sheets in the tray don't *contain* the documents; they just say *"see cabinet 4, drawer 2"*. A document stays in the filing room as long as **at least one sheet anywhere** refers to it, and a clerk regularly removes documents nobody refers to any more. 🧹

That's almost exactly how a **program** (a set of instructions a computer follows) uses memory when it's written in **Python** (the programming language this course uses):
- the in-tray is the **stack**,
- the filing room is the **heap**,
- the "see cabinet 4" notes are **references**,
- and the clerk is the **garbage collector**.

Not knowing this causes real **bugs** (mistakes in code): a function that "mysteriously" changes your list, a solution that crashes on big inputs, a program whose memory grows until it's shut down.

**By the end you'll be able to:**
- explain stack versus heap,
- say exactly what happens when a function changes or replaces a list it was given,
- explain \`is\` versus \`==\`,
- describe how Python frees memory, and how memory still leaks,
- and fix a crash caused by too-deep "calling itself". 🪜`,words:["program","Python","bug"],quiz:{q:"In the office story, when does a document get removed from the filing room?",options:["After one day","Whenever the in-tray is emptied","When no sheet anywhere refers to it any more"],answer:2,why:"A document stays as long as something refers to it. Once nothing does, the clerk can safely remove it. Python treats its data exactly the same way."}},{emoji:"🧠",title:"Memory: a street of numbered boxes",explain:{what:"Memory is the computer's fast working storage: a huge row of numbered boxes (bytes), each with an address.",how:"When a program needs space it allocates some boxes; when it's done it frees them so they can be reused. Python does the freeing for you automatically.",why:"Memory is limited, so how and when it's freed decides whether a program runs smoothly or slowly eats everything until it's shut down."},body:`A computer's **memory** (also called RAM) is its fast working storage, where a running program keeps everything it's using right now. Picture an incredibly long street of tiny boxes, billions of them. 🏘️

- Each box holds one **byte**: a small unit of data, roughly enough for one letter.
- Each box has a number, like a house number. That number is its **address**.

\`\`\`text
address:  1000  1001  1002  1003  1004  ...
         [  ]  [  ]  [  ]  [  ]  [  ]  ...
\`\`\`

Programs constantly need space for new data and later stop needing it. Two words for that:
- To **allocate** memory is to reserve some boxes for a piece of data ("these 64 boxes are now this list's").
- To **free** memory is to give those boxes back so they can be reused.

Why does freeing matter? Memory is limited. A program that keeps allocating and never frees will eventually use all of it and be shut down, like an office that never throws anything away until the doors won't close. 🚪

Who does the freeing? In some languages, you do it by hand. In Python, it happens **automatically**. This lesson explains how, and the ways it can still go wrong.

Python's memory is split into two regions with very different rules: the **stack** and the **heap**. To understand the stack, we first need to see how functions run.`,words:["memory","byte","address","allocate","free"],quiz:{q:'What does it mean to "free" memory?',options:["To give the boxes back so they can be reused","To make memory faster","To delete the whole program"],answer:0,why:"Allocating reserves boxes for some data; freeing hands them back. Without freeing, a long-running program would run out of memory."}},{emoji:"📞",title:"Functions, calls and frames",explain:{what:"A frame is the record of one active function call: its local names, its inputs, and where to return to.",how:"Each call creates a frame; while the function runs it uses that frame's names; when it returns, the frame disappears and the caller carries on.",why:"Frames explain why local names vanish after a function ends, and they're what fill up the stack when functions call other functions deeply."},body:"A **function** is a named recipe of instructions. You create one with **`def`** and it can hand an answer back with **`return`**. Running a function is a **function call**.\n\n```python\ndef double(n):\n    result = n * 2\n    return result\n\ndef main():\n    x = double(21)\n    print(x)\n\nmain()\n```\n\n`*` means multiply and **`print`** shows a value on the screen. `main` calls `double(21)`; while `double` works, `main` is **paused**, waiting for the answer.\n\nEach running function needs somewhere to keep its own values. A **variable** (or **name**) is a label that refers to a value, like `n`, `result` or `x`. Names that belong to one function call are its **local** names: `double` has `n` and `result`; `main` has `x`.\n\nPython keeps each call's information in a **frame**: a little record holding\n1. that call's local names,\n2. its inputs,\n3. where to go back to when it returns.\n\nTrace it:\n\n| Moment | Frames that exist |\n|---|---|\n| `main()` starts | main (x not set yet) |\n| main calls `double(21)` | main, double (n = 21) |\n| double sets result = 42 | main, double (n = 21, result = 42) |\n| double returns 42 | main (x = 42); double's frame is **gone** |\n| main prints 42 and ends | none |\n\nNotice: when `double` returns, its frame, with `n` and `result`, simply **disappears**. Nobody has to clean it up. Where do these frames live? On the stack. 🥞",words:["function","def","return","function call","*","print","variable","name","local","frame"],quiz:{q:"After `double(21)` returns 42, what happens to its local name `result`?",options:["It stays in memory forever","It disappears along with double's frame","It moves into main's frame"],answer:1,why:"Local names live in the call's frame, and the frame vanishes when the function returns. Only the returned value, 42, is handed back to main."}},{emoji:"🥞",title:"The stack: fast, tidy and small",explain:{what:"The stack is a small region of memory holding one frame per active function call, used last-on, first-off.",how:"A call pushes a frame on top; a return pops it off, freeing all its local names instantly. Python limits how tall the pile can get to about 1,000 frames.",why:"Stack memory is fast and cleans itself up, but its limited depth is why deeply self-calling code crashes with RecursionError."},body:`The **stack** (also called the **call stack**) is the region of memory that holds frames. It's used like a pile of pancakes: **last on, first off**. 🥞
- Calling a function **pushes** a new frame on top.
- Returning **pops** the top frame off.

\`\`\`text
main calls a, a calls b:          b returns:          a returns:
  ┌───────┐
  │   b   │  ← top
  ├───────┤                        ┌───────┐
  │   a   │                        │   a   │
  ├───────┤                        ├───────┤           ┌───────┐
  │ main  │                        │ main  │           │ main  │
  └───────┘                        └───────┘           └───────┘
\`\`\`

Why is this design brilliant?
- **Allocating is trivially fast**: the next frame always goes on top, so there's no searching for space.
- **Freeing is automatic**: when a function returns, its frame and every local name in it vanish. No bookkeeping at all. ✨

The catch is **size**. The stack is small: the **operating system** (the master program running the computer, like macOS or Linux) gives it just a few **megabytes** (a megabyte is about a million bytes). On top of that, CPython, the usual Python **interpreter** (the program that runs your Python code), adds its own safety limit: about **1,000** frames piled up at once. Go past it and Python stops with a **\`RecursionError\`** rather than letting the program crash outright.

When would anyone need 1,000 frames? When a function calls itself over and over, which we'll meet later. 🪜 For everyday code, a pile 10 or 20 frames tall is normal.`,words:["stack","call stack","push","pop","operating system","megabyte","CPython","interpreter","RecursionError"],quiz:{q:"What happens to a function's frame when the function returns?",options:["It's popped off the stack and freed automatically","It waits for the garbage collector","It moves to the heap"],answer:0,why:"Stack frames are freed the instant the call returns: no bookkeeping needed. That's what makes the stack so fast and tidy."}},{emoji:"🏛️",title:"The heap: the big filing room",explain:{what:"The heap is a large region of memory where objects are created and kept for as long as something needs them.",how:"Objects are placed wherever there's room and stay until it's safe to free them. In Python every value is an object on the heap, and stack frames only hold names that point to them.",why:"The heap isn't limited by call depth, so big data lives happily there, but deciding when to free it needs a system: in Python, the interpreter's automatic memory management."},body:`The **heap** is the other region: a large area of memory where data can be created and kept **for as long as it's needed**, in no particular order. It's the filing room. 🗄️

| | Stack | Heap |
|---|---|---|
| Holds | frames (local names) | the actual data |
| Order | strict last-on, first-off | any order |
| Size | small (about 1,000 Python frames) | large: as much memory as the machine has |
| Allocating | instant | more work: find a free spot |
| Freeing | automatic on return | someone must decide when it's no longer needed |

That last row is the tricky part. A piece of heap data might be used by one function, returned to another, stored in a list, and used again an hour later. So **when is it safe to free?**

Different languages answer differently:
- In **C** (a fast, lower-level programming language), *you* free heap memory by hand. Forget, and memory leaks; free too early, and the program uses boxes that now belong to something else and crashes.
- In **Python**, the interpreter decides for you, using a technique we'll explore soon.

In Python, **every value lives on the heap**: numbers, text, lists, functions, everything. Each such value is called an **object**. The stack holds only *names*, and each name points to an object on the heap.

So in the office story: the in-tray sheets (frames) don't hold documents, only notes saying where the documents (objects) are. 📝`,words:["heap","C","object"],quiz:{q:"In Python, where does the list `[1, 2, 3]` itself live?",options:["On the heap; the frame only holds a name pointing to it","On the stack, inside the frame","On the disk"],answer:0,why:"Every Python value is an object on the heap. A frame holds names, and each name points to an object."}},{emoji:"🏷️",title:"Names are labels, not boxes",explain:{what:"A Python variable is a name holding a reference to an object on the heap, not a box holding the value itself.",how:"Assigning `b = a` copies the reference, not the object, so both names point to the same object. Changing the object through either name is visible through both.",why:`This explains why changing a list through one name "mysteriously" changes it everywhere, and it's the key to understanding function arguments.`},body:"Here's the idea that unlocks this whole lesson. A Python name doesn't *contain* a value. It holds a **reference**: an \"address card\" saying where on the heap the object is. (Another word for a reference is a **pointer**.) Several names can hold references to the **same** object. 🏷️🏷️→📦\n\n```python\na = [1, 2, 3]\nb = a          # b refers to the same list object, nothing is copied\nb.append(4)\nprint(a)\n```\n\nA **list** is an ordered collection in square brackets, and **`append`** adds an item to its end. `append` is a **method**: an action that belongs to an object, called with a dot.\n\nWhat does `print(a)` show? Let's draw it:\n\n```text\nSTACK (names)          HEAP (objects)\n  a  ──────┐\n           ├──────────> [1, 2, 3, 4]\n  b  ──────┘\n```\n\n`b = a` did **not** copy the list. It stuck a second label on the same object. So appending through `b` is visible through `a`. Output: `[1, 2, 3, 4]` 😮\n\nIf you actually want a separate copy, ask for one: `b = a.copy()` or `b = list(a)`. Then there are two lists on the heap, and changing one doesn't touch the other.\n\nThis \"labels, not boxes\" model explains a lot of Python surprises. Keep the drawing above in your head: **names on one side, objects on the other, arrows between them.**",words:["reference","pointer","list","append","method"],quiz:{q:"`x = [5]`, then `y = x`, then `y.append(6)`. What is `x`?",options:["[5]","[6]","[5, 6]"],answer:2,why:"`y = x` makes both names point to one list. Appending through `y` changes that shared list, so `x` shows `[5, 6]` too."}},{emoji:"🪞",title:"`is` versus `==`: same object or same value?",explain:{what:"`==` compares values; `is` compares identity, meaning whether two names refer to the very same object.",how:"`a is b` is True only if both names point to one object (same id). `a == c` is True whenever the contents are equal, even for two separate objects.",why:"Mixing them up causes subtle bugs. Use == for values, and is only for identity checks like `x is None`."},body:'Two different questions you can ask about two names:\n\n- **`==`**: *"do these have the same **value**?"* (equal contents)\n- **`is`**: *"are these the very same **object**?"* (same thing on the heap)\n\nWhich object something is, is called its **identity**. Python\'s **`id(x)`** gives a number unique to that object while it exists, like a serial number.\n\n```python\na = [1, 2, 3, 4]\nb = a\nc = [1, 2, 3, 4]\nprint(a is b, id(a) == id(b))\nprint(a == c, a is c)\n```\n\n```text\nTrue True\nTrue False\n```\n\n```text\n  a ──┐\n      ├──> list #1: [1, 2, 3, 4]\n  b ──┘\n  c ─────> list #2: [1, 2, 3, 4]     (same values, different object)\n```\n\n- `a is b` is **`True`**: one object, two labels (same `id`).\n- `a == c` is True (same values), but `a is c` is **`False`**: two separate lists that happen to look alike. Like identical twins: equal in looks, different people. 👯\n\n**Rule:** use `==` to compare values. Use `is` only to ask "same object?", which in everyday code means one thing: `x is None` (**`None`** is Python\'s special "nothing here" value, and there\'s only ever one of it).\n\nTrap: Python reuses some small numbers and short pieces of text behind the scenes, so `is` can *appear* to work for them. Never rely on it; it breaks for bigger values.',words:["==","is","identity","id","True","False","None"],quiz:{q:"`p = [0]` and `q = [0]`. What are `p == q` and `p is q`?",options:["True and False","False and False","True and True"],answer:0,why:"They hold equal values, so `==` is True. But they're two separately created lists, two objects, so `is` is False."}},{emoji:"🔀",title:"Mutating versus rebinding inside a function",explain:{what:"Inside a function, mutating an argument changes the shared object, but rebinding the parameter name only changes the local name.",how:"Python passes the caller's reference into the function, so both names point to one object. Mutations affect that object, visible to both; assigning a new object to the local name just moves the local arrow.",why:"This is exactly why a function can change your list but can't replace it. Knowing mutate versus rebind predicts what the caller sees."},body:`One of the most common interview questions on this topic:

\`\`\`python
def add_and_replace(xs):
    xs.append(9)       # mutates the shared object: the caller sees this
    xs = [0]           # rebinds the local name only: the caller does not see this
    xs.append(1)

basket = [1, 2]
add_and_replace(basket)
print(basket)
\`\`\`

Output: **\`[1, 2, 9]\`**. Here's memory at each moment (\`<module>\` means the top level of the file, outside any function):

\`\`\`text
1. Just after the call starts
   STACK                                   HEAP
   frame <module>:  basket ─────┐
                                ├────────> list object #1: [1, 2]
   frame add_and_replace: xs ───┘

2. After xs.append(9)    (the object itself changed)
   frame <module>:  basket ─────┐
                                ├────────> list object #1: [1, 2, 9]
   frame add_and_replace: xs ───┘

3. After xs = [0] and xs.append(1)   (only the local name moved)
   frame <module>:  basket ──────────────> list object #1: [1, 2, 9]
   frame add_and_replace: xs ────────────> list object #2: [0, 1]

4. After return: the frame is popped; list #2 has no references left and is freed.
\`\`\`

Two words make it click:
- To **mutate** is to change the object itself (\`xs.append(9)\`). Everyone pointing at it sees the change.
- To **rebind** is to point a name at a *different* object (\`xs = [0]\`). Only that one name moves.

When \`basket\` is passed in, Python copies the **reference**, not the list. This is called **passing by object reference**. It's not a copy of the value (or the append wouldn't be visible), and it's not a link to the caller's *name* (or the rebinding would be visible).`,words:["mutate","rebind","passing by object reference"],quiz:{q:"`def f(xs): xs = [7]` then `nums = [1]; f(nums)`. What is `nums`?",options:["[1]","[7]","[1, 7]"],answer:0,why:"`xs = [7]` only rebinds the local name to a new list. The caller's `nums` still points to the original, unchanged `[1]`."}},{emoji:"🧊",title:"Mutable and immutable objects",explain:{what:"Mutable objects (lists, dictionaries) can be changed in place; immutable ones (integers, strings) never change after creation.",how:`"Changing" an immutable value, like n += 1, actually makes a new object and rebinds the name. So a function can't affect a caller's integer, only its own local name.`,why:"Knowing which objects are mutable tells you which changes a caller will see, and how to design functions that return results instead."},body:'Can every object be mutated? No.\n\n- A **mutable** object can be changed in place: lists, a **dictionary** (a collection of key → value pairs like `{"name": "Ana"}`), and most objects you make yourself.\n- An **immutable** object can never change once created: **integers** (whole numbers), **strings** (pieces of text), and a few others. 🧊\n\nSo what does `n += 1` do when `n` is an integer? (**`+=`** means "add this on".) The number 5 can\'t turn into 6. Instead, Python creates (or finds) the object 6 and **rebinds** `n` to it.\n\nThat means a function can **never** change a caller\'s integer:\n\n```python\ndef bump(n):\n    n += 1          # rebinds the local name n to a new integer\n\nscore = 5\nbump(score)\nprint(score)        # still 5\n```\n\n| Inside the function you... | Caller sees it? |\n|---|---|\n| mutate a mutable object (`xs.append`, `xs.clear()`) | ✅ Yes |\n| rebind the name (`xs = [...]`, `n += 1` on a number) | ❌ No |\n\nWant a function to change a caller\'s number? **Return** the new value and let the caller rebind: `score = bump(score)`.\n\nWant a function to *replace* a caller\'s list contents? Either mutate it (`xs[:] = new_items` swaps all the contents in place, or use `append`/`clear`), or return the new list. 📤',words:["mutable","immutable","dictionary","integer","string","+="],quiz:{q:"`def reset(scores): scores.clear(); scores = [100]` then `game = [10, 20]; reset(game)`. What's `game`?",options:["[100]","[10, 20]","[]"],answer:2,why:"`scores.clear()` mutates the shared list, emptying it, and the caller sees that. `scores = [100]` only rebinds the local name, so `game` stays the emptied list."}},{emoji:"🔢",title:"Reference counting: keeping score",explain:{what:"Reference counting means Python tracks how many references point to each object and frees it the moment that number hits zero.",how:"Every new name, list slot or dictionary entry pointing at an object adds one; deleting or rebinding one subtracts one. At zero the object is unreachable, so it's freed right away.",why:"Most memory is reclaimed immediately and predictably, without long pauses, which is why Python programs usually don't need you to think about freeing."},body:"Now: how does Python decide when to free a heap object? Its main tool is beautifully simple.\n\nCPython keeps a **reference count** on every object: how many references currently point at it (names, slots in lists, entries in dictionaries...). When the count drops to **zero**, nothing can reach the object any more, so CPython frees it **on the spot**.\n\n```python\nimport sys\nx = []\nprint(sys.getrefcount(x))   # 2: the name x, plus the temporary reference held by the call itself\ny = x\nprint(sys.getrefcount(x))   # 3: x, y, and the call\ndel y\nprint(sys.getrefcount(x))   # back to 2\n```\n\n- **`import`** brings in a ready-made tool; `sys` is a built-in toolbox about Python itself.\n- `sys.getrefcount(x)` reports the count. It's always **one higher** than you'd expect, because handing `x` to the function creates a temporary extra reference.\n- **`del y`** removes the name `y`, so the count drops.\n\nOutput on Python 3.9: `2`, `3`, `2`. (Newer versions sometimes report different numbers, but the up-and-down pattern is the same.)\n\nTrace the count by hand:\n\n| Line | References to the list | Count (without the call's extra one) |\n|---|---|---|\n| `x = []` | x | 1 |\n| `y = x` | x, y | 2 |\n| `del y` | x | 1 |\n| (if we also did `del x`) | none | **0 → freed immediately** 🗑️ |\n\nThat's the whole trick: keep score, free at zero.",words:["reference count","import","del"],quiz:{q:"`a = [1]; b = a; c = a; del b`. How many names now refer to the list?",options:["1","3","2"],answer:2,why:"a, b and c made three references; `del b` removed one. That leaves a and c: two references, so the list stays alive."}},{emoji:"👋",title:"Watching an object get freed",explain:{what:"A demonstration that CPython frees an object the instant its reference count reaches zero.",how:"When `make` returns, its frame is popped, so the only reference to the Noisy object disappears. The count hits zero and Python calls __del__ and frees it before the next line runs.",why:"It shows that freeing is deterministic and immediate: stack frames go on return, and heap objects follow as soon as nothing refers to them."},body:`Let's *see* the moment an object is freed. We need a **class**: a blueprint for making your own kind of object.

\`\`\`python
class Noisy:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print(f"  freeing {self.name}")

def make():
    temp = Noisy("temp")
    print("  inside make")

print("calling make")
make()
print("make returned")
\`\`\`

- \`class Noisy:\` defines the blueprint.
- **\`__init__\`** is a special method that runs when a new object is made. **\`self\`** means "this particular object", so \`self.name = name\` stores the name inside it.
- **\`__del__\`** is a special method Python calls just before it destroys an object. Ours prints a goodbye.
- The \`f"..."\` text is an **f-string**: the value inside the curly brackets gets slotted in.
- \`make()\` creates a Noisy object, gives it the local name \`temp\`, prints, and ends.

Real output:

\`\`\`text
calling make
  inside make
  freeing temp
make returned
\`\`\`

Step by step: \`make\` returns → its frame is popped → the name \`temp\` vanishes → the object's count drops to **zero** → it's freed **immediately**, *before* the next line, \`print("make returned")\`, runs. ⏱️

This makes most freeing in CPython **deterministic**: you can predict exactly when it happens. And cheap: no big clean-up pauses. A list made inside a function is gone the moment the function returns, unless it was returned or stored somewhere longer-lived.

Notice the teamwork: the **stack** frame was freed by popping; the **heap** object was freed by reference counting. 🤝`,words:["class","__init__","self","__del__","f-string","deterministic"],quiz:{q:'In the example, why does "freeing temp" print before "make returned"?',options:["Because the object's count hit zero the moment make's frame was popped, so it was freed immediately","Because print is slow","Because the garbage collector runs every second"],answer:0,why:"Reference counting frees at zero right away. The frame (holding the only reference) is popped as `make` returns, so the object goes before the next line."}},{emoji:"🔁",title:"The blind spot: reference cycles",explain:{what:"A reference cycle is a group of objects that refer to each other, so their counts never reach zero even when nothing else can reach them.",how:"After the outside names are deleted, each object still holds a reference to the other, keeping both counts at 1. Reference counting alone can't free them; a separate cycle collector has to find them.",why:"Without a second mechanism, every cycle would leak memory forever, which is why CPython adds the cyclic garbage collector."},body:`Reference counting has one blind spot. Two objects that refer to **each other** keep each other's count at 1 or more forever, even when nothing else can reach them. It's like two people each holding the other's phone number: both are "remembered", even if the rest of the world forgot them. 📞↔️📞 That's a **reference cycle**.

\`\`\`python
import gc

class Node:
    def __init__(self, name):
        self.name = name
        self.other = None

    def __del__(self):
        print(f"  freeing {self.name}")

gc.disable()                 # switch off the automatic cycle collector for this demo
p = Node("p")
q = Node("q")
p.other = q                  # p refers to q
q.other = p                  # q refers to p: a cycle
del p, q
print("after del: nothing freed yet")
gc.collect()                 # run the cycle collector by hand
print("after gc.collect()")
gc.enable()
\`\`\`

Each \`Node\` has an **attribute** (a named value stored on an object) called \`other\`. Then:

| Step | References to p's object | References to q's object |
|---|---|---|
| after \`p.other = q\`, \`q.other = p\` | name p + q.other = 2 | name q + p.other = 2 |
| after \`del p, q\` | q.other = **1** | p.other = **1** |

No name refers to either, so the program can never reach them again. But each count is stuck at 1, so reference counting frees **nothing**.

Real output:

\`\`\`text
after del: nothing freed yet
  freeing p
  freeing q
after gc.collect()
\`\`\`

Only when we ran \`gc.collect()\` were they freed. That's CPython's second tool, the cycle collector, which we'd switched off for the demo with \`gc.disable()\`. Next bite: how it works. ♻️`,words:["reference cycle","attribute"],quiz:{q:"After `del p, q`, what's each Node's reference count?",options:["0, so they're freed","1, because each is still referred to by the other's `other` attribute","2, because names never go away"],answer:1,why:"The names are gone, but p's object is still referenced by q.other and vice versa. Counts stuck at 1 means reference counting can't free them."}},{emoji:"♻️",title:"The cycle collector and its generations",explain:{what:"The cyclic garbage collector finds groups of container objects that only refer to each other and frees them.",how:"Periodically it examines containers (lists, dictionaries, class objects), works out which are unreachable from the rest of the program, and frees them. It checks young objects often and older generations rarely.",why:"It fills reference counting's blind spot so cycles don't leak, while generations keep the cost low because most objects die young."},body:`Objects nothing can reach any more are called **garbage**, and automatically finding and freeing them is **garbage collection** (GC). CPython's reference counting handles most garbage; for cycles it has a **cyclic garbage collector**, found in the **\`gc\`** tool.

**How it works:** every so often it looks at **container objects**: things that can hold references to other objects, such as lists, dictionaries and objects made from your classes. (A plain number can't refer to anything, so it can never be part of a cycle and is skipped.) It works out which containers are reachable **only from each other**, and not from any name the program can still use, and frees them.

**Generations, to keep it cheap.** Scanning everything constantly would be slow. So objects are sorted into **generations** by age:

| Generation | Who's in it | How often checked |
|---|---|---|
| Youngest | newly created objects | often |
| Middle | survived a check or two | less often |
| Oldest | long-lived survivors | rarely |

Why? Because **most objects die young**: a temporary list made inside a function is gone moments later. Checking new objects often catches most cycles; long-lived survivors are probably meant to stay, so checking them rarely saves work. 👶👨👴

Normally it runs automatically. \`gc.collect()\` forces a pass right now.

**How other programming languages do it:**
- **Java** and **Go** use only a "tracing" collector: nothing is freed immediately; instead, the collector periodically finds and frees all unreachable objects, sometimes causing brief pauses.
- **C** and **C++**: you free memory yourself. Fast, but easy to leak or crash.
- **Rust** checks who "owns" each piece of memory before the program even runs.`,words:["garbage","garbage collection","cyclic garbage collector","gc","container object","generation"],quiz:{q:"Why does the collector check new objects more often than old ones?",options:["Because old objects can't form cycles","Because most objects die young, so checking new ones often finds most garbage cheaply","Because new objects are bigger"],answer:1,why:"Temporary objects come and go quickly. Checking the young generation often catches most cycles, while long-lived survivors are checked rarely to save effort."}},{emoji:"🕳️",title:"Memory leaks, part 1: the sneaky default",explain:{what:"A memory leak in Python is an object kept reachable by mistake; a mutable default argument is a classic source.",how:"A default like `tags=[]` is created once when the function is defined and reused by every call, so it keeps every item ever added. Using None as the default and creating a list inside gives each call a fresh one.",why:"Garbage collection can't free what's still reachable, so forgotten references make memory grow without limit in long-running programs."},body:`If Python frees memory automatically, can it still **leak**? Yes. A **memory leak** is memory a program no longer needs but never releases, so usage keeps growing. 📈

The garbage collector only frees what's **unreachable**. A Python leak is an object that's still reachable, by a path you forgot about.

**Leak source 1: mutable default arguments.** A default value is created **once**, when \`def\` runs, and shared by every call:

\`\`\`python
def add_tag(tag, tags=[]):       # the default list is created ONCE, when def runs
    tags.append(tag)
    return tags

print(add_tag("a"))
print(add_tag("b"))              # surprise: the same list again

def add_tag_fixed(tag, tags=None):
    if tags is None:
        tags = []                # a fresh list on every call
    tags.append(tag)
    return tags

print(add_tag_fixed("a"), add_tag_fixed("b"))
\`\`\`

Real output:

\`\`\`text
['a']
['a', 'b']
['a'] ['b']
\`\`\`

Trace the first version:

| Call | The single shared default list |
|---|---|
| (def runs) | \`[]\` created once and attached to the function |
| \`add_tag("a")\` | \`['a']\` |
| \`add_tag("b")\` | \`['a', 'b']\` 😱 |
| a million calls later | a million tags, never freed |

That list is attached to the function, which lives as long as the program, so it's reachable forever and keeps growing.

**The fix:** use \`None\` as the default and create a fresh list **inside** the function (\`if tags is None: tags = []\`). Now each call gets its own new list, which is freed when nobody needs it. ✅`,words:["memory leak","mutable default argument"],quiz:{q:'`def log(msg, history=[]): history.append(msg); return history`. After calling `log("x")` three times, what does the third call return?',options:["['x']","['x', 'x', 'x']","[]"],answer:1,why:"The default list is created once and shared, so each call appends to the same list. By the third call it holds three items."}},{emoji:"📈",title:"Memory leaks, part 2: caches that never forget",explain:{what:"An unbounded cache is a leak because everything in it stays reachable for the life of the program; tracemalloc shows which line is growing.",how:"tracemalloc records allocations. You take a snapshot, run the suspicious code, take another, and compare: the top line is where memory grew. Then you cap the cache (lru_cache with a maxsize) or expire entries.",why:"Garbage collection can't help with reachable objects. Measuring tells you exactly which line to fix, instead of guessing or calling gc.collect() in vain."},body:`**Leak source 2: caches that grow forever.** A **cache** is a store of results you've already worked out, kept so you don't redo the work. Handy, but a cache kept at the top level of a file lives as long as the program, and so does everything in it.

**\`tracemalloc\`**, a tool that comes with Python, shows which line allocated the memory:

\`\`\`python
import tracemalloc

_cache = {}

def lookup(user_id):
    if user_id not in _cache:
        _cache[user_id] = f"profile-{user_id}-" * 50     # pretend this was expensive
    return _cache[user_id]

tracemalloc.start()
before = tracemalloc.take_snapshot()
for uid in range(20_000):
    lookup(uid)
after = tracemalloc.take_snapshot()
for stat in after.compare_to(before, "lineno")[:2]:
    print(stat)
\`\`\`

- \`_cache = {}\` is an empty dictionary used as the cache. \`lookup\` builds a long piece of text for a user the first time, stores it, and reuses it after that.
- \`tracemalloc.start()\` begins recording allocations; \`take_snapshot()\` photographs the current state.
- A **for loop** (repeat for each item) looks up 20,000 users.
- \`compare_to(before, "lineno")\` lists which lines of code gained the most memory between the two photos; \`[:2]\` keeps the top two.

Saved as \`leak2.py\`, real output:

\`\`\`text
leak2.py:7: size=14.3 MiB (+14.3 MiB), count=20001 (+20001), average=751 B
leak2.py:12: size=540 KiB (+540 KiB), count=19743 (+19743), average=28 B
\`\`\`

**Line 7**, the cache line, grew by about **14 MiB** (MiB is a megabyte-sized unit) for 20,000 users, and it will keep growing with every new user. 🎯 Fix: cap it, for example with \`functools.lru_cache(maxsize=10_000)\`, which throws away the least recently used entries, or expire entries after a time limit.

**More leak sources:** a **callback** (a function you hand to some long-lived part of a program to be run later) keeps alive everything it refers to until you unregister it. And files and network connections should be closed with \`with open(...) as f:\` so they're released at the end of the block, instead of whenever the object happens to be freed.`,words:["cache","tracemalloc","for loop","callback"],quiz:{q:"Memory keeps growing and `gc.collect()` doesn't help. What's the most likely cause?",options:["The garbage collector is broken","Python can't free lists","Something still refers to the objects, like an ever-growing cache"],answer:2,why:"The collector frees only unreachable objects. If memory keeps growing despite collecting, the objects are still reachable. Find the reference with tracemalloc and remove or cap it."}},{emoji:"🪶",title:"Making objects smaller with __slots__",explain:{what:"`__slots__` tells Python an object will only have a fixed set of attributes, so it can skip the per-object dictionary.",how:'Without slots, each object carries its own dictionary for attributes. With `__slots__ = ("x", "y")`, Python reserves exactly two slots instead, using noticeably less memory per object.',why:"When a program holds millions of small objects, the per-object savings add up to hundreds of megabytes, which can decide whether it fits in memory at all."},body:`Sometimes the problem isn't a leak but **millions of small objects**. A normal object made from your class stores its attributes in its own private dictionary, which costs extra memory. Declaring **\`__slots__\`** replaces that dictionary with a fixed set of slots.

\`\`\`python
import tracemalloc

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

class SlimPoint:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x = x
        self.y = y

def measure(cls):
    tracemalloc.start()
    points = [cls(i, i) for i in range(100_000)]
    size, _peak = tracemalloc.get_traced_memory()
    tracemalloc.stop()
    return size // len(points)

print("Point:    ", measure(Point), "bytes each")
print("SlimPoint:", measure(SlimPoint), "bytes each")
\`\`\`

- \`Point\` is a normal class with attributes \`x\` and \`y\`.
- \`SlimPoint\` is identical except for \`__slots__ = ("x", "y")\`, which says *"objects of this class will only ever have x and y"*.
- \`measure\` makes 100,000 points, asks tracemalloc how much memory is in use, and divides by the number of points (**\`len\`** counts items; \`//\` divides and drops the remainder).

Results:

| Python version | Point | SlimPoint |
|---|---|---|
| 3.9 | about 187 bytes each | about 83 bytes each |
| 3.12 | 119 bytes each | 87 bytes each |

(Newer Pythons made ordinary objects' dictionaries smaller, so the gap is narrower.)

At 100,000 points on Python 3.9, that's about 10 MB saved; at 10 million points, about 1 GB. 🤯 The trade-off: you can't add new attributes to a slotted object on the fly. For big data, **NumPy** (a library that stores raw numbers in compact blocks instead of full Python objects) goes even further, which is the real reason data work uses it.`,words:["__slots__","len","//","NumPy"],quiz:{q:"On Python 3.9, roughly how much memory does `__slots__` save across 1,000,000 points (187 vs 83 bytes each)?",options:["About 104 MB","About 104 bytes","About 1 MB"],answer:0,why:"187 − 83 = 104 bytes saved per point. 104 × 1,000,000 = 104,000,000 bytes, which is about 104 MB."}},{emoji:"🪜",title:"Recursion: when the stack runs out",explain:{what:"A recursive function calls itself on a smaller piece of the problem; each call adds a frame to the stack.",how:"Frames pile up until the base case returns, then unwind. For a list of n items this needs n frames at once, and Python stops at about 1,000 with a RecursionError. A loop does the same work in one frame.",why:"Big inputs crash recursive code even though the data fits easily on the heap. Knowing why tells you the fix: turn the recursion into a loop."},body:`**Recursion** means a function that calls **itself** to handle a smaller piece of the problem. Such a function is called a **recursive** function. Every recursive call pushes another frame on the stack, and the frames pile up until the simplest case, the **base case**, is reached and they start returning.

\`\`\`python
import sys

def total_recursive(xs, i=0):
    if i == len(xs):
        return 0
    return xs[i] + total_recursive(xs, i + 1)

def total_iterative(xs):
    running = 0
    for x in xs:
        running += x
    return running

print(sys.getrecursionlimit())
big = list(range(1_000_000))
try:
    total_recursive(big)
except RecursionError as e:
    print("RecursionError:", e)
print(total_iterative(big))
\`\`\`

- \`total_recursive\` says: *"the total from position i onward is the item at i, plus the total from i + 1 onward"*. \`xs[i]\` reads the item at **index** i (its position, counting from 0). The base case: past the end, the total is 0.
- \`total_iterative\` does the same with a loop and one running total.
- \`sys.getrecursionlimit()\` shows the frame limit. \`range(1_000_000)\` produces 0 to 999,999.
- **\`try\`** / **\`except\`** means *"try this; if a RecursionError happens, run the except part instead of crashing"*.

Real output on Python 3.9 (newer versions shorten the message):

\`\`\`text
1000
RecursionError: maximum recursion depth exceeded while calling a Python object
499999500000
\`\`\`

The recursive version needs **one frame per item**: a million frames, against a limit of 1,000. 💥 But the list itself was **fine**: it lives on the heap, limited only by the machine's memory. The loop uses **one** frame however long the list is, and gets the right answer.

**Stack limits depth; the heap doesn't.** That's the whole story of RecursionError.`,words:["recursion","recursive","base case","index","try","except"],quiz:{q:"Why does the million-item list itself cause no problem, while the recursion crashes?",options:["The list is on the heap, which isn't depth-limited; the recursion needs a million stack frames, far past the ~1,000 limit","Lists are always small","Python deletes big lists"],answer:0,why:"Heap objects are limited only by total memory. Stack depth is capped at about 1,000 Python frames, and each recursive call uses one."}},{emoji:"🧭",title:"Worked example: watch the stack grow and shrink",explain:{what:"A hand trace of the recursive sum, showing frames being pushed until the base case and popped as results return.",how:"Each call pushes a frame and waits; the base case returns 0; then each frame adds its item and returns, being popped. For n items the stack reaches n + 1 frames.",why:"It shows why recursion costs O(n) stack space and fails on big inputs, and how stack frames and heap objects are freed by different mechanisms."},body:`Trace \`total_recursive([3, 5, 7])\` and watch the stack. Write \`t(i=0)\` for the call with i = 0:

| Step | What happens | Frames on the stack (top last) |
|---|---|---|
| 1 | call with i=0 | t(0) |
| 2 | i=0 isn't 3, so compute \`3 + t(1)\`; call | t(0), t(1) |
| 3 | i=1: compute \`5 + t(2)\`; call | t(0), t(1), t(2) |
| 4 | i=2: compute \`7 + t(3)\`; call | t(0), t(1), t(2), t(3) |
| 5 | i=3 equals the length, return 0; pop | t(0), t(1), t(2) |
| 6 | t(2) returns 7 + 0 = 7; pop | t(0), t(1) |
| 7 | t(1) returns 5 + 7 = 12; pop | t(0) |
| 8 | t(0) returns 3 + 12 = **15**; pop | (empty) |

Maximum depth: **4 frames for 3 items**. Depth grows with the number of items, n.

Programmers describe how a cost grows using **Big-O** notation. Stack use that grows in step with n is written **O(n)** ("order n"). So this recursion costs O(n) stack space:

| Items (n) | Frames needed | Result |
|---|---|---|
| 3 | 4 | fine |
| 1,000 | 1,001 | right at the limit 😬 |
| 1 million | 1,000,001 | RecursionError |
| 1 billion | 1,000,000,001 | hopeless |

Meanwhile, look at who frees what:
- Each **frame** was freed automatically the instant its call returned (steps 5 to 8).
- The list \`[3, 5, 7]\` on the **heap** stayed alive the whole time, because the caller still referred to it. It'll be freed by **reference counting** only when the last reference goes.

Stack frames: freed on return. Heap objects: freed when nothing refers to them. 🤝`,words:["Big-O","O(n)"],quiz:{q:"How many frames are on the stack at the deepest point of `total_recursive([1, 2, 3, 4, 5])`?",options:["5","6","1"],answer:1,why:"One frame for each of i = 0, 1, 2, 3, 4, plus the base-case call with i = 5: six frames in total."}},{emoji:"🧱",title:"The fix: a loop and an explicit stack",explain:{what:"An explicit stack is an ordinary list used as a to-do pile, replacing recursive calls with a loop.",how:"Start with the root in the list. While the list isn't empty, pop a node, count it, and extend the list with its children. Every pending piece of work is a list item on the heap instead of a frame on the stack.",why:"Heap memory isn't depth-limited, so the same method handles 100,000 levels (or millions) without RecursionError, using one stack frame."},body:`For a flat list, the fix is easy: use a loop, like \`total_iterative\`. But what about recursion over a branching structure?

A **tree** is data shaped like a family tree: each **node** (one item in the structure) can have **children** below it. Counting nodes is naturally recursive: count me, then count each child's subtree. But a tree 100,000 levels deep would need 100,000 frames. 💥

The fix: an **explicit stack**. Use a plain Python list, which lives on the **heap**, to remember the work still to do, and a loop instead of calls:

\`\`\`python
def count_nodes_iterative(root):
    stack = [root]                 # an explicit stack, stored on the heap
    count = 0
    while stack:
        node = stack.pop()
        count += 1
        stack.extend(node["children"])
    return count

deep = {"name": "n0", "children": []}
current = deep
for i in range(1, 100_000):
    child = {"name": f"n{i}", "children": []}
    current["children"].append(child)
    current = child
print(count_nodes_iterative(deep))
\`\`\`

- Each node is a dictionary with a name and a list of children.
- \`stack = [root]\`: the to-do pile starts with the top node.
- A **while loop** repeats as long as the pile isn't empty (\`while stack:\`).
- **\`pop\`** takes the last item off the list (last on, first off, like the call stack!). We count it, then **\`extend\`** adds all its children to the pile, to visit later.
- The bottom part builds a chain 100,000 levels deep (each node has one child), which a recursive counter can't handle.

Output: \`100000\`. ✅

Small trace on a tiny tree (A has children B and C):

| Step | Pile before | Take | Count | Pile after |
|---|---|---|---|---|
| 1 | [A] | A | 1 | [B, C] |
| 2 | [B, C] | C | 2 | [B] |
| 3 | [B] | B | 3 | [] |

Same logic as recursion, but the "frames" are list items on the heap, limited only by memory, not by 1,000. 🎉`,words:["tree","node","explicit stack","while loop","extend"],quiz:{q:"Why doesn't `count_nodes_iterative` hit the recursion limit?",options:["It makes only one function call; pending work is stored in a list on the heap","Python raises the limit automatically","Because the tree is small"],answer:0,why:"The work still to do lives in an ordinary list on the heap, which can grow as large as memory allows. The stack only ever holds one frame."}},{emoji:"🪤",title:"Traps beginners fall into",body:"1. **Thinking `b = a` copies a list.** It adds a second name for the same object. Copy with `a.copy()` or `list(a)`.\n2. **Expecting `xs = [...]` inside a function to change the caller's list.** It only rebinds the local name. Mutate (`xs[:] = ...`, `xs.append`) or return the new list.\n3. **Using `is` to compare values** like numbers or text. It may work for small values by accident. Use `==`.\n4. **Mutable default arguments** (`def f(items=[])`). Use `None` and create the list inside.\n5. **Unbounded caches.** Use `lru_cache(maxsize=...)` or expiry.\n6. **Recursing over input of unknown size.** Python isn't built for deep recursion; use a loop or an explicit stack. Raising the limit with `sys.setrecursionlimit` risks crashing the whole program.\n7. **Calling `gc.collect()` to \"fix\" a leak.** If objects are still reachable, the collector can't free them. Find the reference with `tracemalloc`.\n8. **Thinking `del x` always frees the object.** It only removes one name. If other references exist (or a cycle is waiting for the collector), the object lives on.",quiz:{q:"`del x` runs, but the object x referred to isn't freed. Which is a possible reason?",options:["`del` never works in Python","Another name or list still refers to the object, or it's in a cycle","The object was too small"],answer:1,why:"`del` removes one reference. The object is freed only when its count reaches zero, or by the cycle collector if it's in a cycle."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**"Stack versus heap?"** Give the two-sentence version and tie it to a consequence:
> *"The stack holds a frame per active call, freed automatically on return, with limited depth, which is why deep recursion raises RecursionError. The heap holds every Python object for as long as something references it."*

**"Why did my function change the caller's list?"** Draw two names pointing at one object and say **"mutating versus rebinding"**: Python passes object references, so mutations are visible to the caller but rebinding the parameter isn't.

**"How does Python free memory?"**
> *"Reference counting frees most objects the moment their count reaches zero, which is cheap and predictable. A cyclic garbage collector, working in generations, catches reference cycles that counting can't."*

Then name one leak, such as an unbounded cache or a mutable default.

**For questions about cost:** a recursive solution costs **O(depth)** stack space even if it creates nothing else.

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| *"What does \`is\` compare?"* | Identity: whether two names refer to the same object. |
| *"Can Python leak memory?"* | Yes: objects still reachable by mistake. |
| *"How would you find a leak?"* | \`tracemalloc\` snapshots, comparing which lines grew. |
| *"Why might \`del x\` not free the object?"* | Other references exist, or it's in a cycle waiting for the collector. |
| *"How do you fix RecursionError on big input?"* | Rewrite with a loop and, if needed, an explicit list used as a stack on the heap. |`,quiz:{q:"An interviewer asks how CPython frees memory. Which answer is most complete?",options:['"It never frees memory."','"Only a garbage collector that pauses the program."','"Reference counting frees objects at zero immediately; a generational cycle collector frees reference cycles."'],answer:2,why:"It names both mechanisms and what each handles. Bonus points for adding that leaks still happen through forgotten references."}},{emoji:"🏁",title:"Recap: in-trays, filing rooms and clerks",body:`- 🥞 **Stack:** one frame per active call, freed automatically on return, limited depth (about 1,000 in Python).
- 🏛️ **Heap:** every Python object lives here; **names hold references** to objects.
- 🔀 Arguments are passed **by object reference**: **mutations** are visible to the caller, **rebinding** isn't.
- 🪞 \`==\` compares **values**; \`is\` compares **identity**.
- 🔢 **Reference counting** frees an object the moment its count reaches zero: predictable and cheap.
- 🔁 **Cycles** keep counts above zero; the **generational cyclic collector** finds and frees them.
- 🕳️ **Leaks** are forgotten references: growing caches, mutable defaults, callbacks. Find them with **\`tracemalloc\`**.
- 🧱 Replace deep **recursion** with a **loop** or an **explicit stack** on the heap.

Next up: the **✅ Check** step. Explain these in your own words and you've nailed one of the classic computer-science interview topics! 🎉`,quiz:{q:"Last one! A recursive solution crashes with RecursionError on a million-item list. Best fix?",options:["Rewrite it with a loop (and an explicit list as a stack if needed)","Call gc.collect() first","Use `is` instead of `==`"],answer:0,why:"Each recursive call uses a stack frame, and the stack is depth-limited. A loop uses one frame, and pending work in a heap list isn't depth-limited."}}],glossary:[{term:"program",meaning:"A set of instructions a computer follows."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"bug",meaning:"A mistake in code that makes a program do the wrong thing."},{term:"memory",meaning:"The computer's fast working storage (also called RAM), where a running program keeps everything it's using."},{term:"byte",meaning:"One tiny storage box in memory, roughly enough for one letter."},{term:"address",meaning:"The number of a box in memory, like a house number on a street."},{term:"allocate",meaning:"To reserve some memory for a piece of data."},{term:"free",meaning:"To give memory back so it can be reused."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function."},{term:"return",meaning:"Inside a function, hands the answer back to the caller and ends the function."},{term:"function call",meaning:"Running a function, like double(21). The caller pauses until it returns."},{term:"*",meaning:"Python's multiplication sign: 21 * 2 is 42."},{term:"print",meaning:"A Python instruction that shows a value on the screen."},{term:"variable",meaning:"A name that refers to a value so you can use it later. Also just called a name."},{term:"name",meaning:"In Python, a label (like x or basket) that holds a reference to an object."},{term:"local",meaning:"Belonging to one function call. Local names exist only while that call is running."},{term:"frame",meaning:"The record of one active function call: its local names, its inputs and where to return to."},{term:"stack",meaning:"The region of memory holding frames, used last-on, first-off. Fast and self-cleaning, but limited in depth."},{term:"call stack",meaning:"Another name for the stack: the pile of frames for the functions currently running."},{term:"push",meaning:"To put a new item on top of a stack, as when a function is called."},{term:"pop",meaning:"To take the top item off a stack. In Python, list.pop() removes and returns the last item."},{term:"operating system",meaning:"The master program that runs the computer and other programs, such as macOS, Windows or Linux."},{term:"megabyte",meaning:"About a million bytes of storage. Written MB; MiB is a nearly identical unit."},{term:"CPython",meaning:"The usual Python interpreter, the one from python.org."},{term:"interpreter",meaning:"The program that reads your Python code and carries it out."},{term:"RecursionError",meaning:"The error Python raises when too many frames pile up on the stack, about 1,000 by default."},{term:"heap",meaning:"The large region of memory where Python objects live for as long as something refers to them."},{term:"C",meaning:"A fast, lower-level programming language where you allocate and free heap memory by hand."},{term:"object",meaning:"Any value in Python, such as a number, text, a list or a function. Every object lives on the heap."},{term:"reference",meaning:'An "address card" a name holds, saying where on the heap its object is. Several names can refer to one object.'},{term:"pointer",meaning:"Another word for a reference: something that says where in memory a piece of data is."},{term:"list",meaning:"An ordered, changeable collection of values written in square brackets, like [1, 2, 3]."},{term:"append",meaning:"A list method that adds an item to the end of the list."},{term:"method",meaning:"An action that belongs to an object and is called with a dot, like xs.append(9)."},{term:"==",meaning:`Python's "same value?" comparison: [1] == [1] is True.`},{term:"is",meaning:`Python's "same object?" comparison: True only if both names refer to the very same object.`},{term:"identity",meaning:"Which object something is, as opposed to what value it holds."},{term:"id",meaning:"A Python tool giving a number unique to an object while it exists, like a serial number."},{term:"True",meaning:`Python's value for "yes".`},{term:"False",meaning:`Python's value for "no".`},{term:"None",meaning:`Python's special value meaning "nothing here". There's only ever one None object.`},{term:"mutate",meaning:"To change an object itself, such as appending to a list. Everyone referring to it sees the change."},{term:"rebind",meaning:"To point a name at a different object, such as xs = [0]. Only that name changes."},{term:"passing by object reference",meaning:"How Python hands arguments to functions: the function gets a reference to the same object, not a copy."},{term:"mutable",meaning:"Able to be changed in place after creation, like a list or dictionary."},{term:"immutable",meaning:"Unable to change after creation, like a number or a piece of text in Python."},{term:"dictionary",meaning:'A collection of key-to-value pairs written in curly brackets, like {"name": "Ana"}.'},{term:"integer",meaning:"A whole number, like 5 or -3. Immutable in Python."},{term:"string",meaning:"A piece of text in code, written in quotes. Immutable in Python."},{term:"+=",meaning:'Shorthand for "add this on": n += 1 means n = n + 1.'},{term:"reference count",meaning:"How many references currently point at an object. At zero, CPython frees it immediately."},{term:"import",meaning:"The Python word that brings in a ready-made tool, such as import sys."},{term:"del",meaning:"The Python word that removes a name (and so one reference to an object)."},{term:"class",meaning:"A blueprint for making your own kind of object."},{term:"__init__",meaning:"A special method that runs automatically when a new object is made from a class."},{term:"self",meaning:`Inside a class's methods, the name for "this particular object".`},{term:"__del__",meaning:"A special method Python calls just before it destroys an object."},{term:"f-string",meaning:'Text written as f"..." where values in curly brackets are filled in.'},{term:"deterministic",meaning:"Happening at a predictable moment every time, like CPython freeing an object as soon as its count hits zero."},{term:"reference cycle",meaning:"Two or more objects that refer to each other, so their counts never reach zero on their own."},{term:"attribute",meaning:"A named value stored on an object, like p.other or self.name."},{term:"garbage",meaning:"Objects that nothing in the program can reach any more."},{term:"garbage collection",meaning:"Automatically finding and freeing garbage. Often shortened to GC."},{term:"cyclic garbage collector",meaning:"CPython's second memory tool: it finds groups of objects that only refer to each other and frees them."},{term:"gc",meaning:"Python's built-in tool for controlling the cyclic garbage collector, with gc.collect(), gc.disable() and gc.enable()."},{term:"container object",meaning:"An object that can hold references to others, such as a list, dictionary or class object. Only these can form cycles."},{term:"generation",meaning:"An age group of objects in the cycle collector. Young generations are checked often, old ones rarely."},{term:"memory leak",meaning:"Memory a program no longer needs but never releases, so usage keeps growing."},{term:"mutable default argument",meaning:"A changeable default value like tags=[] in a def. It's created once and shared by every call."},{term:"cache",meaning:"A store of results already worked out, kept so you don't have to redo the work."},{term:"tracemalloc",meaning:"A tool that comes with Python which records memory allocations and shows which lines of code used the most."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item, as in for uid in range(20000):"},{term:"callback",meaning:"A function you hand to another part of a program to be run later, such as when an event happens."},{term:"__slots__",meaning:"A class setting that fixes which attributes objects can have, saving memory by skipping each object's dictionary."},{term:"len",meaning:"A Python tool that counts the items in a list."},{term:"//",meaning:`Python's "divide and drop the remainder": 7 // 2 is 3.`},{term:"NumPy",meaning:"A popular Python library that stores numbers in compact blocks, using far less memory than lists of Python objects."},{term:"recursion",meaning:"Solving a problem by having a function call itself on a smaller piece of it."},{term:"recursive",meaning:"Describes a function that calls itself."},{term:"base case",meaning:"The simplest case in a recursive function, answered directly without another call, so the calls stop."},{term:"index",meaning:"An item's position in a list, counting from 0. xs[0] is the first item."},{term:"try",meaning:"The Python word that starts a block whose errors you want to catch."},{term:"except",meaning:"The Python word that says what to do if a chosen error happens inside the try block."},{term:"Big-O",meaning:"A way of describing how a cost grows as the input grows, written like O(n)."},{term:"O(n)",meaning:"A cost that grows in step with the input size n: twice the items, twice the cost."},{term:"tree",meaning:"Data shaped like a family tree: each item can have several children below it."},{term:"node",meaning:"One item in a tree or similar structure, often with links to other items."},{term:"explicit stack",meaning:"An ordinary list used as a to-do pile in a loop, replacing recursive calls. It lives on the heap."},{term:"while loop",meaning:"Code that repeats as long as a condition stays true, like while stack:"},{term:"extend",meaning:"A list method that adds every item from another list to the end."}]};export{e as default};
