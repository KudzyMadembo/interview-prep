const e={id:"comp-processes-threads-async",unitId:"computing-basics",order:1,title:"Processes, threads, async and the GIL",summary:"A computer can make progress on several tasks at once using processes, threads or asyncio, and in Python the right choice depends on whether your program is waiting (I/O-bound) or calculating (CPU-bound). The Global Interpreter Lock (GIL) lets only one thread run Python code at a time, so threads help with waiting but not with calculating, where separate processes are needed. This lesson builds each idea from scratch with timed experiments, and shows why two threads updating one counter lose updates and how locks and queues fix it.",keyPoints:["A process is a running program with its own private memory; threads are separate paths of execution inside one process that share its memory.","Concurrency is dealing with many tasks in overlapping time (one cook, many pans); parallelism is literally doing several at the same instant (several cooks).","The GIL lets only one thread at a time run Python bytecode, so CPU-bound pure-Python work does not get faster with threads, and switching between them adds overhead.","A thread waiting on I/O (network, disk) releases the GIL, so threads do speed up I/O-bound work; C extensions such as NumPy can also release it during heavy work.","For CPU-bound pure Python use multiprocessing: each process has its own interpreter and its own GIL.","asyncio runs thousands of I/O waits on one thread with an event loop, but every library in the chain must be async and one blocking call freezes everything.","counter += 1 is read, add, write; threads can interleave between the steps and lose updates. Fix with a lock, or better, avoid shared mutable state by passing messages through a queue."],body:"",resources:[{title:"Real Python: What is the Python GIL?",url:"https://realpython.com/python-gil/",type:"article",free:!0},{title:"Python docs: concurrent.futures",url:"https://docs.python.org/3/library/concurrent.futures.html",type:"article",free:!0},{title:"Python docs: asyncio",url:"https://docs.python.org/3/library/asyncio.html",type:"article",free:!0},{title:"Real Python: Async IO in Python",url:"https://realpython.com/async-io-python/",type:"article",free:!0}],video:{youtubeId:"QlkXji08lno",title:"AsyncIO VS Threading VS Multiprocessing in Python",channel:"Indently"},check:[{q:"You parallelise a pure-Python hashing job with four threads and it gets slower. Explain why using the GIL, and what you would use instead.",rubric:["The GIL lets one thread run Python bytecode at a time, so CPU-bound threads do not run in parallel","Switching overhead makes it slower than single-threaded","Use multiprocessing: each process has its own interpreter and GIL","C extensions like NumPy can release the GIL, which is why threads sometimes help with them"]},{q:"Fetching 200 URLs takes 200 seconds sequentially. Why do threads speed this up despite the GIL, and when would you switch to asyncio?",rubric:["Waiting on a socket releases the GIL, so other threads run while one waits","I/O-bound work benefits from threads even in CPython","asyncio suits thousands of concurrent I/O operations with async libraries on a single thread","Distinguish concurrency (dealing with many things) from parallelism (doing many things at once)"]},{q:"Two threads increment a shared counter and the final value is wrong. Explain the race and two ways to design it away.",rubric:["Increment is read-modify-write and threads can interleave between the steps, losing updates","Protect the shared state with a lock","Better: avoid shared mutable state by passing immutable messages through a queue","Processes avoid accidental sharing because they have separate memory"]}],bites:[{emoji:"🍝",title:"One cook, twenty orders",body:`A kitchen has **one cook** and **twenty orders**.

If the cook makes each dish start to finish, standing and staring at the pasta while it boils before starting the next dish, the last customer waits forever. 😴

A good cook puts the pasta on, and *while it boils*, chops onions for the next dish, and *while those fry*, plates a salad. One person, many dishes in progress. Why does that work? Because most of the time spent on any one dish is **waiting**, and waiting can be overlapped.

But what if all twenty orders are *"chop a mountain of vegetables"*? Now there's nothing to overlap: every minute is real work. The only way to go faster is **more cooks**. 🔪🔪🔪

Computer **programs** (sets of instructions a computer follows, written as **code**) face exactly the same split:
- some spend most of their time **waiting**: for a web page to download, for a file to be read;
- others spend their time **calculating**: resizing photos, crunching numbers.

Choosing the wrong tool to speed them up is a classic mistake. And Python has a special twist, called the **GIL**, that makes the choice matter even more: pick the wrong tool for a number-crunching job and it gets *no faster at all*.

**By the end you'll be able to:**
- explain processes, threads and async in plain words,
- say what the GIL is and its two big consequences,
- choose the right tool by first asking *"is it waiting or calculating?"*,
- explain why two helpers adding to one counter get the wrong answer, and two ways to prevent it. 🧮`,words:["program","code"],quiz:{q:'All twenty orders are "chop a mountain of vegetables". What actually speeds the kitchen up?',options:["The cook juggling more dishes at once","A bigger pot","More cooks working at the same time"],answer:2,why:"Juggling only helps when there's waiting to overlap. Chopping is non-stop work, so the only way to finish sooner is more pairs of hands working at the same moment."}},{emoji:"🧠",title:"Inside the machine: CPU, cores and memory",explain:{what:"The CPU carries out instructions; it contains several cores, each able to work on one thing at a time; memory is the fast workspace programs use.",how:"The operating system's scheduler hands pieces of work to cores, swapping them in and out many times a second, so everything gets a turn.",why:"How many cores you have, and who's allowed to use them, decides whether work can truly happen at the same time, which is the whole question of this lesson."},body:`Before processes and threads, meet the hardware.

- The **CPU** (central processing unit) is the chip that carries out instructions, one tiny step at a time, billions of times a second.
- A **core** is one independent worker inside the CPU. A laptop typically has 4 to 12. Each core can follow **one** list of instructions at any instant. 👷 Cores are the cooks.
- **Memory** (also called RAM) is the computer's fast, short-term storage, where a running program keeps its values. It's the kitchen worktop.
- The **disk** is long-term storage, where files live even with the power off. It's the pantry: roomy but slower to reach.

Who decides which cook works on what? The **operating system** (often shortened to **OS**): the master program that runs the hardware, such as macOS, Windows or Linux. Part of it, the **scheduler**, is like a head chef: it decides which piece of work runs on which core, and for how long, constantly swapping things in and out.

\`\`\`text
          ┌──────────── CPU ────────────┐
          │ core 1  core 2  core 3  core 4 │   ← up to 4 things truly at once
          └──────────────┬──────────────┘
                         │
                 ┌───── memory ─────┐          ← fast worktop
                 └──────────────────┘
                         │
                 ┌────── disk ──────┐          ← slow pantry
                 └──────────────────┘
\`\`\`

Keep this picture in mind: **one core = one thing at a time.** Four cores means at most four things *genuinely* happening at the same instant. Everything else is taking turns.`,words:["CPU","core","memory","disk","operating system","OS","Windows","scheduler"],quiz:{q:"A laptop has 4 cores. At one single instant, how many instruction streams can genuinely be running?",options:["As many as you like","4","1"],answer:1,why:"Each core follows one list of instructions at a time, so 4 cores means at most 4 things truly running at the same instant. Anything more has to take turns."}},{emoji:"🏠",title:"Processes: kitchens with their own worktops",explain:{what:"A process is a running program with its own private memory.",how:"When a program starts, the operating system gives it a separate piece of memory and at least one thread. Other processes can't read or change that memory; to share data they must deliberately send copies.",why:"Isolation makes processes safe (a crash stays contained) but expensive: they take time and memory to start, and sharing data means copying it."},body:`A **program** is code sitting on the disk: a recipe book on a shelf. When you start it, it becomes a **process**: a program that is currently **running**, with its own private chunk of memory. 🏠

Picture each process as a separate kitchen with its own worktop. Another kitchen can't see or touch what's on yours.

\`\`\`text
Process A (its own memory)              Process B (its own memory)
+-------------------------------+       +-------------------------------+
|  memory: counter = 5, lists.. |       |  memory: completely separate  |
|                               |       |                               |
|  thread 1   thread 2   thread 3       |  thread 1                     |
|  (all three read and write    |       |                               |
|   the same memory above)      |       |                               |
+-------------------------------+       +-------------------------------+
   talk to each other only through connections set up on purpose
\`\`\`

(The "threads" inside are the next bite.)

What separate memory buys and costs:

| ✅ Good | ❌ Costly |
|---|---|
| **Safe**: one process crashing doesn't crash the other | **Slow to start**: a few milliseconds each |
| No accidental sharing: a process can't scribble on another's values | **Heavy**: tens of megabytes of memory each |
| | **Sharing is work**: data passed between processes must be **copied** across |

A **millisecond** is a thousandth of a second; a **megabyte** is about a million letters' worth of storage.

So processes are like separate restaurants: very safe, fully independent, but expensive to open, and passing a dish from one to another means carrying it down the street. 🚶`,words:["process","millisecond","megabyte"],quiz:{q:"Process A changes its variable `counter` to 99. What does process B see in its own `counter`?",options:["Its own value, unchanged, because processes have separate memory","99, because all processes share memory","An error"],answer:0,why:"Each process has a private worktop. A's change happens in A's memory only. To tell B, A would have to send the value on purpose."}},{emoji:"🧵",title:"Threads: cooks sharing one worktop",explain:{what:"A thread is one path of execution inside a process; a process can have several, and they share its memory.",how:"The OS scheduler runs threads on cores, pausing and resuming them with context switches so they take turns. Because they share memory, all threads see and can change the same values.",why:"Threads are cheap and share data for free, which makes them handy, but shared data can be corrupted when two threads change it at once."},body:`A **thread** is a single path of execution inside a process: one list of instructions being followed, step by step. Every process starts with one thread and can create more.

The key fact: **threads in the same process share its memory.** Several cooks, one worktop. 👩‍🍳👨‍🍳

| | Processes | Threads |
|---|---|---|
| Memory | each has its own | shared with the other threads in the same process |
| Starting one | slower, heavier | quick and light |
| Passing data | must copy it across | free: everyone sees the same values |
| Danger | low | two threads changing the same value can corrupt it |

Sharing is both the superpower and the danger. Passing data between threads costs nothing, because they all look at the same values. But if two threads change the same value at the same moment, updates can get lost. (We'll watch that happen near the end. 😬)

How do threads take turns? The OS scheduler runs a thread on a core for a short while, then pauses it, saves exactly where it was, and resumes another. That swap is called a **context switch**. It's fast, but not free: each one costs a little time, like a cook putting down one knife and picking up another.

With 4 cores and 10 threads, at most 4 threads run at any instant; the other 6 wait for their turn, and the scheduler keeps switching so everyone makes progress.`,words:["thread","context switch"],quiz:{q:"What's the main danger of threads that processes don't have?",options:["Threads are slower to start","Threads can't use the CPU","Threads share memory, so two of them can change the same value at once and lose updates"],answer:2,why:"Shared memory means shared values. Processes have separate memory, so they can't accidentally clobber each other's values."}},{emoji:"🤹",title:"Concurrency versus parallelism",explain:{what:"Concurrency means several tasks progress in overlapping time by taking turns; parallelism means tasks literally run at the same instant on different cores.",how:"Concurrency interleaves tasks on one worker, switching whenever one would wait. Parallelism splits tasks across several workers that run simultaneously.",why:"Waiting-heavy work speeds up with concurrency alone, but calculation-heavy work only speeds up with parallelism. Mixing them up leads to choosing the wrong tool."},body:`Two words that sound alike but mean different things, and interviewers love checking you know the difference.

- **Concurrency**: making progress on several tasks in *overlapping time*, even if only one is actually running at any instant. One cook juggling three pans. 🤹
- **Parallelism**: several tasks literally running *at the same instant*, on different cores. Three cooks, each at their own pan. 👩‍🍳👩‍🍳👩‍🍳

Picture time going left to right, with three tasks A, B and C:

\`\`\`text
Concurrency (one core, taking turns):
  core 1:  A A B B C C A A B B C C       (all three make progress, one at a time)

Parallelism (three cores):
  core 1:  A A A A A A
  core 2:  B B B B B B                   (all three at the same instant)
  core 3:  C C C C C C
\`\`\`

Which one helps depends on the work:

| Work | Does concurrency help? | Does parallelism help? |
|---|---|---|
| Mostly **waiting** (pasta boiling) | ✅ Yes! Overlap the waits | ✅ Yes, but you don't need it |
| Mostly **calculating** (chopping) | ❌ No, taking turns doesn't make chopping faster | ✅ Yes, the only real speed-up |

For calculation, concurrency without parallelism can even be **slower**: you do the same work plus the cost of switching between tasks.

A slogan worth remembering: *concurrency is about **dealing with** lots of things at once; parallelism is about **doing** lots of things at once.*`,words:["concurrency","parallelism"],quiz:{q:"One core switches between three downloads, so all three progress while each waits for the network. Is that concurrency or parallelism?",options:["Concurrency: they take turns on one core, overlapping in time","Parallelism: they run at the same instant","Neither"],answer:0,why:"Only one core is working, so nothing runs at the same instant. But the tasks overlap in time by taking turns: that's concurrency, and it's perfect for waiting."}},{emoji:"⏳",title:"Waiting or calculating? I/O-bound vs CPU-bound",explain:{what:"I/O-bound work spends most of its time waiting for things like the network or disk; CPU-bound work spends most of its time calculating.",how:"In an I/O-bound job, blocking calls leave the CPU idle while data arrives, so other work can fill the gaps. In a CPU-bound job the core is busy every moment, so the only speed-up is more cores.",why:"Classifying the work first tells you which tool will actually help, and that choice matters even more in Python because of the GIL."},body:`The first question to ask about any slow job: **is it waiting or calculating?**

**I/O** (input/output) means talking to anything outside the CPU and memory: the **network** (connections between computers, like the internet), the disk, a **database** (a program that stores lots of organised information), the keyboard.

| Kind | Spends most time... | Examples | Kitchen version |
|---|---|---|---|
| **I/O-bound** | waiting for I/O | fetching 200 web pages, reading files, asking a database | waiting for pasta to boil 🍝 |
| **CPU-bound** | calculating | resizing photos, counting prime numbers, **hashing** (turning data into a short fingerprint, a heavy calculation) | chopping a mountain of onions 🧅 |

Why does the CPU sit idle during I/O? Because fetching a web page from across the world takes, say, a tenth of a second, and in a tenth of a second a core could do hundreds of millions of steps. Your program just... waits.

That waiting is done by a **blocking call**: a function call that doesn't return until the thing it's waiting for is ready. Examples: \`time.sleep(1)\` (pause for one second on purpose) or reading from a **socket** (a program's end of a network connection) until data arrives.

The rule of thumb that the rest of this lesson builds:

| Job | Waiting can be overlapped? | Needs more cores? |
|---|---|---|
| I/O-bound | ✅ yes, so concurrency helps | not really |
| CPU-bound | ❌ nothing to overlap | ✅ yes: needs parallelism |`,words:["I/O","network","database","I/O-bound","CPU-bound","hashing","blocking call","socket"],quiz:{q:"A script downloads 500 files from the internet one by one. Which is it?",options:["CPU-bound","I/O-bound","Neither"],answer:1,why:"Almost all the time goes on waiting for the network to deliver data. The CPU is mostly idle, so the job is I/O-bound."}},{emoji:"🔪",title:"The GIL: one knife in the kitchen",explain:{what:"The GIL (Global Interpreter Lock) is a rule in CPython that only one thread at a time can run Python bytecode.",how:"The running thread holds the GIL and must hand it over every few milliseconds; it also releases it whenever it waits on I/O. Other threads wait for their turn to hold it.",why:"Because of it, threads can't calculate in parallel in Python (no speed-up for CPU-bound work), but they still overlap waiting (a big speed-up for I/O-bound work)."},body:`Now Python's special twist.

When you run Python code, it is first translated into simple instructions called **bytecode**. A program called the **interpreter** then carries those instructions out, one by one. The usual interpreter, the one you get from python.org, is called **CPython**.

CPython has a rule called the **GIL** (Global Interpreter Lock): **only one thread at a time may run Python bytecode.** It's a kitchen with **one knife**. 🔪 You can hire many cooks (threads), but only the one holding the knife can chop.

How does the knife get passed around?
1. CPython makes the running thread hand it over every few milliseconds, so others get a turn.
2. A thread also **lets go of it whenever it starts waiting** on I/O, because a thread waiting for the network isn't running any Python.

Why does such a rule exist? It made CPython's internal bookkeeping of memory simple and fast. The price is two big consequences:

| | Consequence | Why |
|---|---|---|
| 1️⃣ | **CPU-bound** Python with threads gets **no faster** (sometimes slower) | Threads take turns with the knife: concurrency, not parallelism, plus switching costs |
| 2️⃣ | **I/O-bound** Python with threads **does** get faster | A waiting thread drops the knife, so another thread can work |

Next, we'll prove both with real timings. ⏱️`,words:["bytecode","interpreter","CPython","GIL"],quiz:{q:"Four threads each run a pure-Python calculation on a 4-core laptop. How many are actually running Python at any instant?",options:["4, one per core","0","1, because only the thread holding the GIL can run Python"],answer:2,why:"The GIL is a single knife. However many threads and cores you have, only the holder runs Python bytecode; the rest wait their turn."}},{emoji:"🔢",title:"The test job: counting primes",explain:{what:"`count_primes` counts the prime numbers below a limit using nothing but arithmetic: a perfect CPU-bound test job.",how:"For each number n it attempts dividing by every d from 2 up to n's square root. If any remainder is 0, n isn't prime and the loop breaks early; otherwise the count goes up by one.",why:"It never waits on anything, so any speed-up must come from real parallel calculation, which is exactly what we want to test against the GIL."},body:'To prove consequence 1, we need a purely CPU-bound job. A **prime** is a whole number above 1 that only divides evenly by 1 and itself (2, 3, 5, 7, 11...). Counting the primes below 300,000 is pure calculation, no waiting.\n\n```python\ndef count_primes(limit: int) -> int:\n    count = 0\n    for n in range(2, limit):\n        is_prime = True\n        for d in range(2, int(n ** 0.5) + 1):\n            if n % d == 0:\n                is_prime = False\n                break\n        if is_prime:\n            count += 1\n    return count\n```\n\nFirst the Python words. A **function** is a named recipe, created with **`def`**; **`return`** hands the answer back. A **variable** is a name holding a value, like `count`. `: int` and `-> int` are labels saying the input and answer are whole numbers.\n\nLine by line:\n- `count = 0`: no primes found yet.\n- `for n in range(2, limit):` is a **for loop**: repeat the indented lines for every n from 2 up to (not including) `limit`. **`range`** produces that run of numbers.\n- `is_prime = True`: assume n is prime until proven otherwise (**`True`** and **`False`** are Python\'s yes and no).\n- The inner loop tests each divisor `d` from 2 up to the square root of n (`n ** 0.5`, where `**` means "to the power of"). Why stop there? If n had a divisor bigger than its square root, it would also have a matching one smaller than it, which we\'d already have found.\n- `n % d == 0`: **`%`** gives the remainder after dividing. Remainder 0 means d divides n evenly, so n isn\'t prime. **`break`** jumps out of the inner loop early.\n- If n survived every divisor, `count += 1` adds one to the count (**`+=`** means "add this on").\n\nQuick check by hand, `count_primes(20)`: the primes below 20 are 2, 3, 5, 7, 11, 13, 17, 19, so the answer is **8**. ✅ Below 300,000, the answer is **25,997**.',words:["prime","function","def","return","variable","loop","for loop","range","True","False","**","%","break","+="],quiz:{q:"Using the function's logic, is 21 prime?",options:["Yes, nothing divides it","No: when d = 3, 21 % 3 is 0","No: when d = 2, 21 % 2 is 0"],answer:1,why:"21 % 2 is 1 (not even), but 21 % 3 is 0 because 3 × 7 = 21. So the inner loop sets is_prime to False and breaks."}},{emoji:"⏱️",title:"The experiment: threads vs processes on calculation",explain:{what:"A timed experiment running the same CPU-bound job sequentially, with four threads, and with four processes.",how:"Threads share one GIL, so they take turns and the time doesn't drop. Processes each have their own interpreter and GIL, so they run on separate cores at the same time.",why:"It proves consequence 1: for CPU-bound pure Python, threads give no speed-up and processes give real parallelism. Use multiprocessing for calculation."},body:`Now run four copies of the job three ways:

\`\`\`python
import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

JOBS = [300_000] * 4

def timed(label, fn):
    start = time.perf_counter()
    result = fn()
    print(f"{label:<12} {time.perf_counter() - start:5.2f} s  {result}")

if __name__ == "__main__":
    timed("sequential", lambda: [count_primes(n) for n in JOBS])
    with ThreadPoolExecutor(max_workers=4) as pool:
        timed("4 threads", lambda: list(pool.map(count_primes, JOBS)))
    with ProcessPoolExecutor(max_workers=4) as pool:
        timed("4 processes", lambda: list(pool.map(count_primes, JOBS)))
\`\`\`

(It uses \`count_primes\` from the last bite.)
- \`JOBS\` is a **list** (an ordered collection in square brackets) holding four identical jobs.
- \`timed\` measures how long a piece of work takes: \`time.perf_counter()\` is a precise stopwatch. **\`print\`** shows the result.
- **\`lambda\`** writes a tiny unnamed function in one line, so \`timed\` can run it later.
- A **thread pool** is a fixed team of reusable threads you hand jobs to; a **process pool** is the same with processes. \`pool.map(count_primes, JOBS)\` runs \`count_primes\` on each job using the pool's workers.
- \`if __name__ == "__main__":\` means "only run this when the file is started directly". Process pools need it on macOS and Windows: each new process re-reads the file, and must not restart the experiment.

Real output on an 8-core laptop:

\`\`\`text
sequential    1.38 s  [25997, 25997, 25997, 25997]
4 threads     1.38 s  [25997, 25997, 25997, 25997]
4 processes   0.52 s  [25997, 25997, 25997, 25997]
\`\`\`

**4 threads: no faster at all!** 😮 The GIL let only one thread calculate at a time. On some machines threads are even a little *slower*, because of context-switch costs.

**4 processes: about 2.7 times faster** (1.38 ÷ 0.52 ≈ 2.7). Each process has **its own interpreter and its own GIL**: four kitchens, four knives, truly in parallel. Not a full 4 times, because starting processes and sending results back costs time.`,words:["list","print","lambda","thread pool","process pool"],quiz:{q:"A pure-Python hashing job takes 8 seconds. You run it with 4 threads. Roughly how long will it take?",options:["About 8 seconds, or a bit more","About 2 seconds","About 32 seconds"],answer:0,why:"Hashing in pure Python is CPU-bound, and the GIL makes the threads take turns. Same work, plus switching costs: around 8 seconds or slightly worse. A process pool could get close to 2."}},{emoji:"🌐",title:"Threads do help when you're waiting",explain:{what:"For I/O-bound work, a thread pool overlaps the waiting and gives a big speed-up even with the GIL.",how:"When a thread waits on the network (or sleeps), it releases the GIL, so another thread can start its own request. All the waits happen at the same time instead of one after another.",why:"It proves consequence 2: threads are the easy, effective tool for jobs that mostly wait, such as fetching many web pages."},body:`Consequence 2: I/O-bound work. Here \`time.sleep\` stands in for waiting on the network, and like a real network wait, it releases the GIL.

\`\`\`python
import time
from concurrent.futures import ThreadPoolExecutor

def fake_fetch(url: str) -> str:
    time.sleep(0.5)            # stands in for waiting on the network
    return f"<html for {url}>"

urls = [f"https://example.com/page/{i}" for i in range(20)]

start = time.perf_counter()
pages = [fake_fetch(u) for u in urls]
print(f"sequential: {time.perf_counter() - start:.2f} s for {len(pages)} pages")

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=20) as pool:
    pages = list(pool.map(fake_fetch, urls))
print(f"20 threads: {time.perf_counter() - start:.2f} s for {len(pages)} pages")
\`\`\`

- \`fake_fetch\` pretends to download a page: it waits half a second, then returns some text. The input is a **URL**: a web address like \`https://example.com/page/3\`.
- The \`urls = [...]\` line builds 20 different addresses.
- First we fetch them one after another; then with a pool of 20 threads. **\`len\`** counts the pages.

Real output:

\`\`\`text
sequential: 10.15 s for 20 pages
20 threads: 0.51 s for 20 pages
\`\`\`

| Way | Sum | Time |
|---|---|---|
| One after another | 20 × 0.5 s | 10 s |
| 20 threads | all 20 waits overlap | about 0.5 s 🚀 |

Each thread, while sleeping, drops the GIL, so the others can start their own waits. The time was **waiting**, and waiting overlaps.

Same reasoning for the classic interview case: fetching **200 URLs** at one second each takes **200 seconds** one by one. With a thread pool of, say, 50 threads, the waits overlap and the job finishes in about 200 ÷ 50 = 4 seconds.`,words:["URL","len"],quiz:{q:"Fetching 200 URLs at one second each, with a pool of 20 threads. Roughly how long?",options:["About 200 seconds","About 10 seconds","About 1 second"],answer:1,why:"Twenty waits overlap at a time, so 200 URLs take about 200 ÷ 20 = 10 rounds of one second each. Waiting releases the GIL, so the threads really do overlap."}},{emoji:"🧮",title:"The fine print: NumPy and the GIL-free future",explain:{what:"C extensions such as NumPy can release the GIL while doing heavy work in C, and Python 3.13 added an experimental free-threaded build without a GIL.",how:"The GIL only covers running Python bytecode. When a library hands the heavy work to its C code and releases the GIL, other threads can run Python at the same time.",why:"It explains why threads sometimes do speed up CPU-heavy work (when the work lives inside such a library) without contradicting the rule for pure Python."},body:`Two details that make you sound like you really know this.

**1. Some libraries release the GIL themselves.** A **library** is a collection of ready-made code you can use. Many popular Python libraries are actually written in **C**, a faster, lower-level programming language, with a thin Python layer on top. A **C extension** like this can let go of the GIL while it does heavy number-crunching inside its C code.

The famous example is **NumPy**, the best-known library for fast maths on big grids of numbers. When you ask NumPy to multiply two huge grids, the heavy work happens in C, and it can release the GIL while it runs.

| Where the heavy work happens | Do threads help with calculation? |
|---|---|
| Pure Python (like \`count_primes\`) | ❌ No: the GIL makes threads take turns |
| Inside a C extension that releases the GIL (like NumPy) | ✅ Often yes: the C code runs while other threads continue |

That's why you'll sometimes hear *"threads sped up my number-crunching"*, and it's not a contradiction. The work wasn't running Python bytecode, so the GIL didn't apply.

**2. The GIL may not last forever.** Python 3.13 introduced an optional, experimental **free-threaded** version of CPython with no GIL. The usual interpreter most people run still has it, so in interviews and in everyday code, assume the GIL is there.

The one-line summary: *the GIL only blocks threads while they're running Python bytecode*. Waiting on I/O, or crunching inside GIL-releasing C code, escapes it. 🗝️`,words:["library","C","C extension","NumPy","free-threaded"],quiz:{q:"Threads speed up a big NumPy calculation but not `count_primes`. Why?",options:["NumPy's heavy work runs in C code that can release the GIL; count_primes is pure Python bytecode","NumPy disables the CPU","count_primes is I/O-bound"],answer:0,why:"The GIL only blocks threads running Python bytecode. NumPy's C code can let go of it during heavy work, so threads overlap; pure Python can't."}},{emoji:"⚡",title:"asyncio: one thread, thousands of waits",explain:{what:"asyncio runs many coroutines on a single thread, overlapping their waits with an event loop.",how:"Each coroutine runs until it reaches an await on something slow; then it pauses and the event loop switches to another coroutine that's ready. When the wait finishes, the paused coroutine is resumed.",why:"One thread can juggle thousands of waits cheaply, far more than you'd want as separate threads, which suits servers with huge numbers of connections."},body:`Threads are fine for tens or hundreds of waits, but each thread costs memory and switching time. Ten thousand threads is wasteful. 🐘

**asyncio** is Python's tool for a different approach: **one thread**, many tasks, taking turns *politely*.
- You write your functions as **coroutines** using **\`async def\`**. A coroutine is a function that can **pause itself** and be resumed later.
- Inside, you write **\`await\`** in front of anything that would wait. At each \`await\`, the coroutine pauses and hands control back.
- The **event loop** is asyncio's scheduler: it runs one coroutine until it pauses at an \`await\`, then switches to another that's ready to continue.

Nothing is interrupted mid-step: coroutines only switch at \`await\`. Like a cook who only swaps dishes at natural pauses. 🍳

\`\`\`python
import asyncio
import time

async def fake_fetch(url: str) -> str:
    await asyncio.sleep(0.5)   # a non-blocking wait: hands control back to the loop
    return f"<html for {url}>"

async def main() -> None:
    urls = [f"https://example.com/page/{i}" for i in range(1000)]
    start = time.perf_counter()
    pages = await asyncio.gather(*(fake_fetch(u) for u in urls))
    print(f"asyncio: {time.perf_counter() - start:.2f} s for {len(pages)} pages, one thread")

asyncio.run(main())
\`\`\`

- \`async def fake_fetch\` makes a coroutine. \`await asyncio.sleep(0.5)\` pauses **only this coroutine**, not the whole thread.
- \`asyncio.gather(...)\` starts all 1,000 coroutines and waits until every one finishes. The \`*\` hands them over as separate inputs.
- \`asyncio.run(main())\` creates the event loop and runs \`main\` on it.

Real output:

\`\`\`text
asyncio: 0.52 s for 1000 pages, one thread
\`\`\`

A thousand half-second waits, overlapped on **one thread**, in about half a second. 🤯 That's why chat **servers** (computers running a program for many users at once) and web crawlers that hold thousands of connections open use asyncio.`,words:["asyncio","coroutine","async def","await","event loop","server"],quiz:{q:"When does an asyncio coroutine hand control to another coroutine?",options:["Only when it reaches an `await`","Every few milliseconds, whatever it's doing","Only when it finishes completely"],answer:0,why:"Coroutines switch politely, only at `await`. That's different from threads, which the operating system can pause at almost any moment."}},{emoji:"🧊",title:"asyncio's catch: one blocking call freezes everyone",explain:{what:"In asyncio, a blocking call inside any coroutine freezes the whole event loop, because there's only one thread and switching happens only at await.",how:"A blocking call like requests.get or time.sleep waits without awaiting, so the loop can't switch. Every other coroutine stalls until it returns. Async libraries, run_in_executor, or process pools avoid this.",why:"asyncio's efficiency depends on everyone cooperating. One careless blocking call turns a server that handles thousands of requests into one that handles one at a time."},body:"asyncio has a big catch. Because everything runs on **one thread**, and coroutines only switch at `await`, a single **blocking call** stops the whole show. 🧊\n\nScenario: an asyncio web server suddenly handles only one request at a time. A colleague added `requests.get(url)` inside a handler. `requests` is a popular library that fetches web pages over **HTTP** (the language web browsers and servers use to talk), but its calls are **blocking**: they wait without ever saying `await`.\n\nWhat happens, step by step:\n\n| Moment | Event loop's view |\n|---|---|\n| Request 1 arrives | its coroutine runs and calls `requests.get`, which blocks |\n| Requests 2 to 1,000 arrive | they're ready, but the one thread is stuck inside `requests.get` |\n| 1 second later | `requests.get` returns; finally the loop can switch |\n\nEveryone else **stalls** behind that one call. Same with a plain `time.sleep(1)`, or a normal (non-async) database library.\n\n**The rules for asyncio:**\n1. **Every function in the chain must be async** and use async libraries. For web requests that means an async HTTP library such as `httpx` or `aiohttp`, written `await client.get(url)`.\n2. **Never call blocking code** directly. If you must, move it off the loop with `loop.run_in_executor`, which runs it in a separate thread or process pool.\n3. **CPU-heavy work** doesn't belong on the loop either: while a coroutine calculates, nobody else gets a turn. Hand it to a process pool.\n\n**When to switch from threads to asyncio?** When you need **thousands** of simultaneous waits and **async libraries** exist for everything you call.",words:["HTTP"],quiz:{q:"Inside an asyncio coroutine, which line freezes every other coroutine?",options:["`await asyncio.sleep(1)`","`await client.get(url)` with an async library","`time.sleep(1)`"],answer:2,why:"`time.sleep` blocks the single thread without awaiting, so the event loop can't switch. `await asyncio.sleep(1)` pauses only that coroutine and lets the others run."}},{emoji:"🧭",title:"Choosing the right tool",explain:{what:"A guide for picking threads, asyncio or processes based on whether the work waits or calculates.",how:"Waiting work: thread pool for moderate numbers, asyncio for thousands with async libraries. Calculating work: process pool for pure Python, threads only if the heavy part is GIL-releasing C code.",why:"The right choice turns 200 seconds into a few; the wrong one gives no speed-up at all, or even a slow-down."},body:`First **classify the work**, then choose. This one table is worth memorising:

| Work | Example | Tool | Why |
|---|---|---|---|
| I/O-bound, tens to hundreds of waits, ordinary libraries | download 200 files | **thread pool** | waiting releases the GIL; easy to add to existing code |
| I/O-bound, thousands of waits, async libraries available | a chat server, a web crawler | **asyncio** | one thread, very cheap per task |
| CPU-bound, pure Python | hashing 10,000 files, a simulation | **process pool** (multiprocessing) | each process has its own GIL, so real parallelism |
| CPU-bound inside NumPy or similar | big grid maths | **threads may help** | the C code releases the GIL |

**Multiprocessing** is the general name for spreading work across several processes; in Python it's done with the \`multiprocessing\` library or \`ProcessPoolExecutor\`.

A decision flow:

\`\`\`text
Is the job mostly waiting?
 ├── yes → how many waits at once?
 │          ├── tens/hundreds          → thread pool
 │          └── thousands + async libs → asyncio
 └── no, calculating → where does the work run?
            ├── pure Python           → process pool
            └── GIL-releasing C code  → threads can work
\`\`\`

**Bonus reason to like processes:** they have separate memory, so they can't accidentally clobber each other's values. That makes them safer by design, as we're about to see. 🛡️`,words:["multiprocessing"],quiz:{q:"You need to resize 5,000 photos using a pure-Python routine. Which tool?",options:["asyncio","A process pool","A thread pool"],answer:1,why:"Resizing in pure Python is calculation (CPU-bound). The GIL makes threads take turns, and asyncio only overlaps waiting. A process pool gives each worker its own GIL, so they truly run in parallel."}},{emoji:"🏃",title:"Race conditions: why counter += 1 isn't safe",explain:{what:"A race condition is a bug where the result depends on the timing of threads; `counter += 1` is the classic example.",how:"The increment is really read, add, write. If another thread reads the same old value between one thread's read and write, both write the same result, and one update is lost.",why:"These bugs appear only with unlucky timing, so they slip through testing and surface in production, giving wrong counts or wrong balances."},body:`Threads share memory, so whenever two of them touch the same data, ask: *could someone else change this between my read and my write?*

The classic case is \`counter += 1\`. It **looks** like one step but is really **three**:
1. **read** the current value,
2. **add** one,
3. **write** the result back.

Another thread can run between those steps. Two threads, A and B, each do \`counter += 1\` once, starting from \`counter = 5\`. One possible order of events:

| Step | Thread A | Thread B | \`counter\` in memory |
|---|---|---|---|
| 1 | reads \`counter\`, gets 5 | | 5 |
| 2 | (paused by a switch) | reads \`counter\`, gets 5 | 5 |
| 3 | | adds 1, has 6 | 5 |
| 4 | | writes 6 | 6 |
| 5 | adds 1 to its 5, has 6 | | 6 |
| 6 | writes 6 | | 6 |

Two increments happened, but the counter went from 5 to **6**, not 7. 😱 Thread A's write overwrote B's. That's a **lost update**.

A **bug** (a mistake in code) like this, where the result depends on the unpredictable timing of threads, is called a **race condition**: the threads are "racing", and the answer depends on who wins.

Why is it so nasty? If the switch happens at a different moment (say A does all three steps before B starts), you get 7 and everything looks fine. So the code may pass a hundred test runs and then fail on a busy day with real users. 🎲

Same thing with money: two threads each doing \`balance = balance - 10\` from 100 can both read 100, both write 90, and the bank loses 10. 💸`,words:["bug","lost update","race condition"],quiz:{q:"Two threads each run `balance = balance - 10` once, from 100, and both read 100 before either writes. What's the final balance?",options:["80","90","100"],answer:1,why:"Both read 100, both compute 90, both write 90. One withdrawal is lost: the result is 90 when it should be 80."}},{emoji:"💥",title:"Watching updates vanish",explain:{what:"A real program where four threads increment a shared counter without protection and lose most of the updates.",how:"Each thread reads the counter, gets switched out, and later writes back its stale value plus one, overwriting increments made by other threads in between.",why:"Seeing 1016 instead of 4000 shows that race conditions aren't theoretical: shared values changed by several threads need protection or a different design."},body:`Here's a race happening for real. The \`time.sleep(0)\` invites a thread switch exactly between the read and the write, so the race shows up reliably:

\`\`\`python
import threading
import time

counter = 0

def unsafe_add(times: int) -> None:
    global counter
    for _ in range(times):
        value = counter        # 1. read
        time.sleep(0)          # (invites a thread switch right here, to make the race visible)
        counter = value + 1    # 2. add and write back

threads = [threading.Thread(target=unsafe_add, args=(1000,)) for _ in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print("without lock:", counter, "(expected 4000)")
\`\`\`

Line by line:
- \`counter = 0\` is one value shared by every thread.
- \`global counter\` lets the function change that shared value (instead of making its own private copy).
- The loop runs \`times\` times (\`_\` means *"I don't need the loop counter"*). Each time: read the counter into \`value\`, pause for a possible switch, then write \`value + 1\`.
- \`threading.Thread(target=unsafe_add, args=(1000,))\` creates a thread that will run \`unsafe_add(1000)\`. We make four.
- \`t.start()\` launches each thread. \`t.join()\` waits for each one to finish. Both are **methods**: actions that belong to a value, called with a dot.

Four threads, each adding 1 a thousand times, should give **4,000**. Real output from one run:

\`\`\`text
without lock: 1016 (expected 4000)
\`\`\`

Nearly **three quarters** of the updates vanished. 🫥 Another run printed 1000. The exact number changes from run to run, which is exactly what makes races so hard to catch.

What happened: all four threads kept reading the same old value, switching, then writing back "old + 1", overwriting each other's work over and over.`,words:["global","method"],quiz:{q:"Why does the result change from run to run (1016, then 1000)?",options:["Because the computer is broken","Because Python counts randomly","Because the exact timing of thread switches is unpredictable"],answer:2,why:"Which thread reads and writes when depends on the scheduler's timing, which varies every run. That's the definition of a race condition."}},{emoji:"🔒",title:"Fix 1: a lock",explain:{what:"A lock is a marker only one thread can hold at a time, used to protect shared values from simultaneous changes.",how:"`with lock:` makes a thread wait until the lock is free, take it, run the block, then release it. While one thread is inside, others wait outside, so read-add-write can't be interrupted by another writer.",why:"It makes the counter correct (4000), but threads now wait for each other, and careless use of several locks can cause deadlock."},body:`The first fix: make the read-add-write a section that **only one thread may be inside at a time**. The tool is a **lock**: a marker only one thread can hold at a time; others wait until it's released. Like the key to a single-person bathroom. 🔑🚻

\`\`\`python
import threading
import time

counter = 0
lock = threading.Lock()

def safe_add(times: int) -> None:
    global counter
    for _ in range(times):
        with lock:             # only one thread at a time inside this block
            value = counter
            time.sleep(0)
            counter = value + 1

threads = [threading.Thread(target=safe_add, args=(1000,)) for _ in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print("with lock:   ", counter)
\`\`\`

The only change: \`lock = threading.Lock()\` creates the lock, and **\`with lock:\`** takes it at the start of the indented block (waiting if another thread has it) and gives it back at the end, even if an error happens.

Now even if a switch happens mid-block, any other thread trying to enter **waits at the door**. Real output:

\`\`\`text
with lock:    4000
\`\`\`

Correct! ✅ The cost: threads queue for the lock, so they spend time waiting.

**Locks bring their own danger: deadlock.** 🔁 Thread A holds lock 1 and waits for lock 2. Thread B holds lock 2 and waits for lock 1. Both wait **forever**.

\`\`\`text
Thread A: has lock 1 ──wants──▶ lock 2
Thread B: has lock 2 ──wants──▶ lock 1      → nobody ever moves
\`\`\`

Avoid it by **always taking locks in the same order** everywhere (both threads take lock 1 first), or by holding only one lock at a time.`,words:["lock","with","deadlock"],quiz:{q:"Thread A holds lock 1 and waits for lock 2; thread B holds lock 2 and waits for lock 1. What's this called?",options:["A race condition","A deadlock","A context switch"],answer:1,why:"Each thread waits for something the other holds, so neither can ever continue. That's deadlock. Taking locks in the same order everywhere prevents it."}},{emoji:"📬",title:"Fix 2: don't share at all, send messages",explain:{what:"Instead of protecting shared values, avoid sharing them: workers receive jobs and send back results as messages through queues.",how:"A thread-safe queue lets one side put items and the other get them in order. Each worker reads a job, computes a new value and puts it on a results queue; no value is changed by two threads.",why:"With no shared mutable state there's no race and no lock to get wrong, so the design is correct by construction. Processes give the same guarantee through separate memory."},body:`Often the better fix is to **not share changeable values at all**. A value that can be changed after it's made is **mutable**; one that can't is **immutable** (numbers and text in Python are immutable). The dangerous combination is **shared mutable state**: changeable values that several threads touch.

Instead, give each thread its own work and have it **send results back as new values** through a **queue**: a line of items where one side puts items in and the other takes them out in order. Python's \`queue.Queue\` is built to be used safely from many threads at once. 📬

\`\`\`python
import queue
import threading

jobs = queue.Queue()
results = queue.Queue()

def worker() -> None:
    while True:
        n = jobs.get()             # waits until a job is available
        if n is None:              # None is our "no more work" signal
            break
        results.put(n * n)         # send back a new value; nothing shared is modified

workers = [threading.Thread(target=worker) for _ in range(4)]
for w in workers:
    w.start()
for n in range(1, 11):
    jobs.put(n)
for _ in workers:
    jobs.put(None)
for w in workers:
    w.join()

total = sum(results.get() for _ in range(10))
print("sum of squares 1..10:", total)
\`\`\`

- \`put\` adds an item to a queue; \`get\` takes the next one, **waiting** if it's empty.
- Each worker loops forever with a **while loop** (\`while True:\`), taking a number, squaring it and putting the answer on \`results\`. **\`None\`** (Python's "nothing" value) is our "stop" signal: we send one per worker.
- At the end, **\`sum\`** adds the ten results: 1 + 4 + 9 + ... + 100 = **385**. Real output: \`sum of squares 1..10: 385\`. ✅

No value is ever written by two threads, so there's **nothing to race on**. Sending immutable messages (numbers, text) is even safer: the receiver can't change them behind the sender's back.

**Processes** avoid accidental sharing by design: separate memory means a worker process *can't* clobber the parent's values. One more reason process pools are pleasant. 🛡️`,words:["mutable","immutable","shared mutable state","queue","while loop","None","sum"],quiz:{q:"Why can't the queue version lose updates like `counter += 1` did?",options:["Because queues are faster than locks","Because no value is changed by two threads: each worker only sends back new values","Because it uses four threads instead of two"],answer:1,why:"Lost updates need two threads changing the same value. Here workers never touch shared values; they pass messages through a queue built for many threads."}},{emoji:"🪤",title:"Traps beginners fall into",body:`1. **Using threads to speed up calculation in Python.** The GIL makes them take turns. Use a process pool.
2. **Assuming \`x += 1\` is one step.** It's read, add, write. Protect shared counters, or don't share them.
3. **Calling blocking code inside asyncio.** \`time.sleep\` or a non-async database library freezes every coroutine. Use \`await asyncio.sleep\` and async libraries.
4. **Creating one thread per item for 100,000 items.** Thousands of threads waste memory and switching time. Use a pool with a sensible number of workers.
5. **Forgetting \`if __name__ == "__main__":\`** with process pools, which makes each new process rerun your whole script.
6. **Taking locks in different orders** in different places, which invites deadlock.
7. **Confusing concurrency with parallelism.** Python threads give concurrency; only multiple processes (or GIL-releasing C code) give parallelism for Python code.
8. **Trusting a race-free test run.** Races depend on timing; passing a hundred times proves nothing. Reason about what's shared instead.`,quiz:{q:"A colleague runs 100,000 web requests by starting 100,000 threads. What's the better approach?",options:["Start 200,000 threads","Use a thread pool with a sensible number of workers, or asyncio for very many waits","Use a single thread with time.sleep"],answer:1,why:"Each thread costs memory and switching time. A pool reuses a fixed number of workers; for many thousands of waits, asyncio on one thread is cheaper still."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**When asked "how would you speed this up?"**, classify out loud first:
> *"Is it waiting or calculating? It's I/O-bound, so a thread pool, or asyncio if we need thousands of connections. If it were CPU-bound pure Python, I'd use multiprocessing, because of the GIL."*

**If asked about the GIL**, one sentence plus two consequences:
> *"Only one thread at a time runs Python bytecode in CPython. So CPU-bound threads don't run in parallel and can be slower because of switching, while I/O-bound threads do help, because waiting releases the GIL."*

Then mention that NumPy-style C extensions release it, and that each process has its own GIL.

**Follow-ups to expect:**

| Question | Strong answer |
|---|---|
| *"Why did four threads make my hashing job slower?"* | GIL plus switching overhead. Use a process pool. |
| *"Why do threads speed up fetching 200 URLs?"* | Waiting on a socket releases the GIL, so other threads run while one waits. |
| *"Thread versus coroutine?"* | The OS switches threads whenever it likes; coroutines switch only at \`await\`. |
| *"When asyncio over threads?"* | Thousands of waits, with async libraries throughout. |
| *"What's a race condition and how do you prevent it?"* | Lost read-modify-write updates. A lock, or better, no shared mutable state: queues and immutable messages. Or processes, which don't share memory. |

Whenever you mention threads in a design, say **what's shared and how it's protected**. That one habit signals real experience. 💪`,quiz:{q:`An interviewer asks: "Concurrency or parallelism, what's the difference?" Best answer?`,options:[`"They're the same thing."`,'"Concurrency is dealing with many tasks in overlapping time, even taking turns on one core; parallelism is doing several at the same instant on different cores."','"Parallelism is only for databases."'],answer:1,why:"It gives both definitions and the key difference (taking turns versus truly simultaneous). The kitchen picture, one cook juggling versus several cooks, makes it memorable."}},{emoji:"🏁",title:"Recap: the right cook for the job",body:`- 🏠 A **process** has private memory; 🧵 **threads** share their process's memory.
- 🤹 **Concurrency** overlaps tasks in time; **parallelism** runs them at the same instant on different cores.
- 🔪 The **GIL** lets one thread run Python bytecode at a time: **CPU-bound** threads gain nothing and pay switching costs; **I/O-bound** threads gain a lot, because waiting releases the GIL.
- 🧮 C extensions like **NumPy** can release the GIL during heavy work, so threads sometimes help there.
- 🧭 CPU-bound pure Python → **process pool** (each process has its own GIL). I/O-bound → **thread pool**, or **asyncio** for thousands of waits.
- ⚡ asyncio runs many coroutines on **one thread**; one **blocking call** stalls them all.
- 🏃 \`counter += 1\` is **read, add, write**; interleaving loses updates (a **race condition**).
- 🔒 Fix with a **lock**, or better 📬 avoid shared mutable state with **queues and immutable messages**; processes avoid accidental sharing by design.

Next up: the **✅ Check** step. Explain these in your own words and you're interview-ready! 🎉`,quiz:{q:"Last one! A job fetches 1,000 web pages, and async libraries are available. Best tool?",options:["A process pool","asyncio","One thread, one page at a time"],answer:1,why:"It's I/O-bound with lots of waits, and async libraries exist, so asyncio overlaps all the waiting on one cheap thread."}}],glossary:[{term:"program",meaning:"A set of instructions a computer follows. Stored on disk until you run it."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"CPU",meaning:"Central processing unit: the chip that carries out a program's instructions."},{term:"core",meaning:"One independent worker inside the CPU. Each core follows one list of instructions at a time."},{term:"memory",meaning:"The computer's fast, short-term storage (also called RAM), where running programs keep their values."},{term:"disk",meaning:"Long-term storage where files are kept even when the power is off. Much slower to reach than memory."},{term:"operating system",meaning:"The master program that runs the computer's hardware and other programs, such as macOS, Windows or Linux."},{term:"OS",meaning:"Short for operating system."},{term:"Windows",meaning:"Microsoft's operating system for personal computers."},{term:"scheduler",meaning:"The part of the operating system that decides which piece of work runs on which core, and for how long."},{term:"process",meaning:"A program that is currently running, with its own private memory that other processes can't touch."},{term:"millisecond",meaning:"One thousandth of a second."},{term:"megabyte",meaning:"A unit of storage, about a million letters' worth."},{term:"thread",meaning:"One path of execution inside a process. A process can have several threads, and they share its memory."},{term:"context switch",meaning:"The operating system pausing one thread, saving where it was, and resuming another. Costs a little time."},{term:"concurrency",meaning:"Making progress on several tasks in overlapping time, even if only one runs at any instant, like one cook juggling pans."},{term:"parallelism",meaning:"Several tasks literally running at the same instant on different cores, like several cooks."},{term:"I/O",meaning:"Input/output: talking to anything outside the CPU and memory, such as the network, the disk or a database."},{term:"network",meaning:"The connections that let computers talk to each other, such as the internet."},{term:"database",meaning:"A program that stores lots of information in an organised way so it can be searched and updated."},{term:"I/O-bound",meaning:"Describes a task that spends most of its time waiting for I/O, such as downloading web pages."},{term:"CPU-bound",meaning:"Describes a task that spends most of its time calculating, such as counting primes."},{term:"hashing",meaning:"Turning a piece of data into a short fingerprint using a heavy calculation. A typical CPU-bound job."},{term:"blocking call",meaning:"A function call that doesn't return until what it's waiting for is ready, such as time.sleep(1)."},{term:"socket",meaning:"A program's end of a network connection, used to send and receive data."},{term:"bytecode",meaning:"The simple instructions Python code is translated into before the interpreter carries them out."},{term:"interpreter",meaning:"The program that reads bytecode and carries out its instructions one by one."},{term:"CPython",meaning:"The usual Python interpreter, the one you get from python.org. It has the GIL."},{term:"GIL",meaning:"Global Interpreter Lock: CPython's rule that only one thread at a time may run Python bytecode."},{term:"prime",meaning:"A whole number above 1 that divides evenly only by 1 and itself, like 7 or 13."},{term:"function",meaning:"A named, reusable recipe of instructions. You create one with def and use it by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function."},{term:"return",meaning:"Inside a function, hands the answer back and ends the function."},{term:"variable",meaning:"A name that holds a value, like count, so you can use or change it later."},{term:"loop",meaning:"Code that repeats the same instructions again and again."},{term:"for loop",meaning:"Code that repeats its indented lines once for each item, as in for n in range(2, 20):"},{term:"range",meaning:"A Python tool that produces a run of whole numbers: range(2, 5) gives 2, 3, 4."},{term:"True",meaning:`Python's value for "yes".`},{term:"False",meaning:`Python's value for "no".`},{term:"**",meaning:`Python's "to the power of": 3 ** 2 is 9, and n ** 0.5 is the square root of n.`},{term:"%",meaning:"Python's remainder operator: 21 % 3 is 0 and 21 % 2 is 1."},{term:"break",meaning:"The Python word that jumps out of the loop it's in straight away."},{term:"+=",meaning:'Shorthand for "add this on": count += 1 means count = count + 1.'},{term:"list",meaning:"An ordered collection of values written in square brackets, like [300000, 300000]."},{term:"print",meaning:"A Python instruction that shows a value on the screen."},{term:"lambda",meaning:"A way to write a tiny unnamed function in one line, such as lambda: count_primes(10)."},{term:"thread pool",meaning:"A fixed team of reusable threads that you hand jobs to, instead of starting a new thread per job."},{term:"process pool",meaning:"A fixed team of reusable processes that you hand jobs to. Gives real parallelism for Python code."},{term:"URL",meaning:"A web address, such as https://example.com/page/3."},{term:"len",meaning:"A Python tool that counts the items in a list."},{term:"library",meaning:"A collection of ready-made code you can use in your own programs."},{term:"C",meaning:"A fast, lower-level programming language. Many Python libraries do their heavy work in C."},{term:"C extension",meaning:"A Python library whose heavy work is written in C. It can release the GIL while that C code runs."},{term:"NumPy",meaning:"A popular Python library for fast maths on big grids of numbers, with its heavy work done in C."},{term:"free-threaded",meaning:"An experimental version of CPython, introduced in Python 3.13, that has no GIL."},{term:"asyncio",meaning:"Python's built-in tool for running many coroutines on a single thread with an event loop."},{term:"coroutine",meaning:"A function written with async def that can pause itself at an await and be resumed later."},{term:"async def",meaning:"The Python words that create a coroutine instead of an ordinary function."},{term:"await",meaning:"Used inside a coroutine before something slow: it pauses the coroutine and lets the event loop run others."},{term:"event loop",meaning:"asyncio's scheduler: it runs one coroutine until it pauses at an await, then switches to another that's ready."},{term:"server",meaning:"A computer running a program that many users connect to at once, such as a website or chat service."},{term:"HTTP",meaning:"The set of rules web browsers and servers use to request and send web pages."},{term:"multiprocessing",meaning:"Spreading work across several processes to get real parallelism. Also the name of a Python library for it."},{term:"bug",meaning:"A mistake in code that makes a program do the wrong thing."},{term:"lost update",meaning:"When one thread's change overwrites another's, so an update disappears, like two increments giving +1."},{term:"race condition",meaning:"A bug where the result depends on the unpredictable timing of threads."},{term:"global",meaning:"A Python word letting a function change a variable defined outside it, at the top level of the file."},{term:"method",meaning:"A function that belongs to a value and is called with a dot, like t.start()."},{term:"lock",meaning:"A marker only one thread can hold at a time; others wait until it's released. Protects shared values."},{term:"with",meaning:"A Python word that sets something up for an indented block and always tidies up after, as in with lock:"},{term:"deadlock",meaning:"Two threads each holding something the other needs, so both wait forever."},{term:"mutable",meaning:"Able to be changed after it's created, like a list."},{term:"immutable",meaning:"Unable to be changed after it's created, like a number or a piece of text in Python."},{term:"shared mutable state",meaning:"Changeable values that several threads can touch. The root cause of race conditions."},{term:"queue",meaning:"A line of items: one side puts items in, the other takes them out in order. Python's queue.Queue is safe for many threads."},{term:"while loop",meaning:"Code that repeats as long as a condition stays true; while True: repeats until a break."},{term:"None",meaning:`Python's special value meaning "nothing". Here it's used as a stop signal.`},{term:"sum",meaning:"A Python tool that adds up all the numbers it's given."}]};export{e as default};
